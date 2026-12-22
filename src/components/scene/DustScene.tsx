"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { sceneState } from "@/lib/gsap";
import { linearStage, restingStage, seeded } from "@/lib/scene";
import { SceneCanvas, useFit } from "./SceneCanvas";
import type { StorySceneProps } from "./ScrollStory";

/**
 * One cloud of chalk dust that takes the shape of each chapter of the story:
 * a graduation cap, a blackboard, a laptop and a neural network.
 */

type Placed = [geometry: THREE.BufferGeometry, position?: [number, number, number], rotation?: [number, number, number]];

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

function merge(parts: Placed[]) {
  const ready = parts.map(([geometry, position = [0, 0, 0], rotation = [0, 0, 0]]) => {
    const g = geometry.toNonIndexed();
    g.deleteAttribute("uv");
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...position), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)), new THREE.Vector3(1, 1, 1)));
    geometry.dispose();
    return g;
  });
  return mergeGeometries(ready);
}

/** Random points on the surface of a group of shapes. */
function onSurface(parts: Placed[], count: number, random: () => number) {
  const geometry = merge(parts);
  const sampler = new MeshSurfaceSampler(new THREE.Mesh(geometry));
  // Missing from the published types, but part of the class
  (sampler as unknown as { setRandomGenerator(f: () => number): void }).setRandomGenerator(random);
  sampler.build();
  const p = new THREE.Vector3();
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    sampler.sample(p);
    out.push(p.x, p.y, p.z);
  }
  geometry.dispose();
  return out;
}

/** Random points inside the strokes of a text, centred on (x, y). */
function onText(text: string, width: number, at: [number, number, number], count: number, random: () => number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 200;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.font = "700 150px ui-monospace, Consolas, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 104, 500);
  const { data } = ctx.getImageData(0, 0, 512, 200);
  const ink: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) ink.push((i - 3) / 4);
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const pixel = ink[Math.floor(random() * ink.length)] ?? 0;
    const x = (pixel % 512) + random();
    const y = Math.floor(pixel / 512) + random();
    out.push(at[0] + (x / 512 - 0.5) * width, at[1] - (y / 200 - 0.5) * width * (200 / 512), at[2] + (random() - 0.5) * 0.05);
  }
  return out;
}

function cap(n: number, random: () => number) {
  const tilt: [number, number, number] = [0.42, Math.PI / 4, 0];
  const points = onSurface(
    [
      [box(2.5, 0.1, 2.5), [0, 0.35, 0], [0, Math.PI / 4, 0]],
      [new THREE.CylinderGeometry(0.88, 0.98, 0.75, 40, 1, true), [0, -0.1, 0]],
      [new THREE.SphereGeometry(0.1, 16, 12), [0, 0.45, 0]],
      [new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), [0.75, 0.43, 0], [0, 0, Math.PI / 2]],
      [new THREE.CylinderGeometry(0.035, 0.035, 0.95, 8), [1.5, -0.03, 0]],
      [new THREE.ConeGeometry(0.16, 0.45, 14), [1.5, -0.65, 0]],
    ],
    n,
    random,
  );
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt[0], 0.35, 0.12));
  const v = new THREE.Vector3();
  for (let i = 0; i < points.length; i += 3) {
    v.set(points[i], points[i + 1], points[i + 2]).applyMatrix4(m);
    points[i] = v.x;
    points[i + 1] = v.y;
    points[i + 2] = v.z;
  }
  return points;
}

function easel(n: number, random: () => number) {
  const text = Math.floor(n * 0.34);
  return [
    ...onText("1+1=10", 2.35, [0, 0.45, 0.06], text, random),
    ...onSurface(
      [
        [box(3, 0.12, 0.1), [0, 1.35, 0]],
        [box(3, 0.12, 0.1), [0, -0.45, 0]],
        [box(0.12, 1.8, 0.1), [-1.5, 0.45, 0]],
        [box(0.12, 1.8, 0.1), [1.5, 0.45, 0]],
        [box(0.1, 1.55, 0.1), [-1.05, -1.15, 0.12], [0, 0, -0.16]],
        [box(0.1, 1.55, 0.1), [1.05, -1.15, 0.12], [0, 0, 0.16]],
        [box(0.1, 1.7, 0.1), [0, -1.05, -0.5], [0.4, 0, 0]],
        [box(1.2, 0.06, 0.18), [0, -0.58, 0.14]],
      ],
      n - text,
      random,
    ),
  ];
}

function laptop(n: number, random: () => number) {
  const text = Math.floor(n * 0.36);
  return [
    ...onText("</>", 1.9, [0, 0.45, 0.02], text, random),
    ...onSurface(
      [
        [box(3, 0.08, 0.08), [0, 1.4, 0]],
        [box(3, 0.08, 0.08), [0, -0.5, 0]],
        [box(0.08, 1.9, 0.08), [-1.5, 0.45, 0]],
        [box(0.08, 1.9, 0.08), [1.5, 0.45, 0]],
        [box(3.3, 0.09, 1.7), [0, -0.68, 0.85]],
      ],
      n - text,
      random,
    ),
  ];
}

function network(n: number, random: () => number) {
  const layers = [4, 6, 6, 3];
  const nodes = layers.map((count, l) =>
    Array.from({ length: count }, (_, i) => new THREE.Vector3((l - 1.5) * 1.25, (i - (count - 1) / 2) * 0.62, Math.sin(i * 1.7 + l) * 0.45)),
  );
  const all = nodes.flat();
  const out: number[] = [];
  const p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    if (random() < 0.5) {
      const c = all[Math.floor(random() * all.length)];
      p.set(random() - 0.5, random() - 0.5, random() - 0.5).normalize().multiplyScalar(0.15).add(c);
    } else {
      const l = Math.floor(random() * (nodes.length - 1));
      const from = nodes[l][Math.floor(random() * nodes[l].length)];
      const to = nodes[l + 1][Math.floor(random() * nodes[l + 1].length)];
      p.lerpVectors(from, to, random());
    }
    out.push(p.x, p.y, p.z);
  }
  return out;
}

const vertex = /* glsl */ `
  attribute vec3 aSecond;
  attribute vec3 aThird;
  attribute vec3 aFourth;
  attribute float aRand;
  uniform float uStage;
  uniform float uTime;
  uniform float uForm;
  uniform float uSize;
  uniform vec2 uPointer;
  varying float vTone;
  varying float vFly;

  float leg(float from) {
    return smoothstep(0.0, 1.0, clamp((uStage - from) * 1.7 - aRand * 0.7, 0.0, 1.0));
  }

  void main() {
    float a = leg(0.0);
    float b = leg(1.0);
    float c = leg(2.0);
    vec3 pos = mix(mix(mix(position, aSecond, a), aThird, b), aFourth, c);
    float fly = 4.0 * max(a * (1.0 - a), max(b * (1.0 - b), c * (1.0 - c)));

    vec3 drift = vec3(
      sin(uTime * 0.7 + aRand * 43.0 + pos.y * 1.6),
      cos(uTime * 0.6 + aRand * 31.0 + pos.x * 1.6),
      sin(uTime * 0.8 + aRand * 57.0));
    pos += drift * (0.012 + fly * (0.25 + aRand * 1.1));

    // Dust gathers from the whole room the first time it is seen
    vec3 far = drift * (3.0 + aRand * 5.0);
    pos = mix(far, pos, smoothstep(0.0, 1.0, clamp(uForm * 1.6 - aRand * 0.6, 0.0, 1.0)));

    // A finger through the dust
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec2 away = world.xy - uPointer;
    float push = exp(-dot(away, away) * 5.0);
    world.xy += normalize(away + 0.0001) * push * 0.42;
    world.z += push * 0.5;

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * (0.55 + fract(aRand * 91.7) * 0.9) * (1.0 + fly * 0.5) / -view.z;
    vTone = fract(aRand * 17.3);
    vFly = max(fly, push);
  }
`;

const fragment = /* glsl */ `
  varying float vTone;
  varying float vFly;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 chalk = vec3(0.925, 0.91, 0.863);
    vec3 lamp = vec3(0.949, 0.71, 0.29);
    vec3 green = vec3(0.498, 0.784, 0.663);
    vec3 color = vTone > 0.86 ? lamp : (vTone > 0.76 ? green : chalk);
    color = mix(color, lamp, vFly * 0.55);
    gl_FragColor = vec4(color, smoothstep(0.5, 0.15, d) * 0.85);
  }
`;

function Dust({ progress, small }: { progress: StorySceneProps["progress"]; small: boolean }) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const fit = useFit(1.05);

  const geometry = useMemo(() => {
    const n = small ? 6500 : 13000;
    const random = seeded(42);
    const g = new THREE.BufferGeometry();
    const set = (name: string, values: number[], size: number) => g.setAttribute(name, new THREE.Float32BufferAttribute(values, size));
    set("position", cap(n, random), 3);
    set("aSecond", easel(n, random), 3);
    set("aThird", laptop(n, random), 3);
    set("aFourth", network(n, random), 3);
    set("aRand", Array.from({ length: n }, random), 1);
    return g;
  }, [small]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uStage: { value: 0 },
      uTime: { value: 0 },
      uForm: { value: 0 },
      uSize: { value: 30 },
      uPointer: { value: new THREE.Vector2(99, 99) },
    }),
    [],
  );

  useFrame(({ camera, viewport, size, gl }, delta) => {
    const m = material.current;
    const p = points.current;
    if (!m || !p) return;
    const dt = Math.min(delta, 0.05);
    const u = m.uniforms;
    const stage = restingStage(linearStage(progress.value, 4));
    u.uStage.value = THREE.MathUtils.damp(u.uStage.value, stage, 6, dt);
    u.uTime.value += dt;
    u.uForm.value = Math.min(1, u.uForm.value + dt / 2.4);
    u.uSize.value = (size.height / 34) * gl.getPixelRatio();
    p.rotation.y = Math.sin(u.uTime.value * 0.35) * 0.28 + sceneState.pointerX * 0.22;
    p.rotation.x = sceneState.pointerY * 0.1;
    camera.position.z = 7.4 * fit;
    // The picture is shifted beside the text, so the pointer is shifted the same way
    const v = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const view = (camera as THREE.PerspectiveCamera).view;
    const sx = view ? view.offsetX / size.width : 0;
    const sy = view ? view.offsetY / size.height : 0;
    // Until the pointer moves there is nothing to push the dust away
    if (sceneState.pointerX === 0 && sceneState.pointerY === 0) u.uPointer.value.set(99, 99);
    else u.uPointer.value.set((sceneState.pointerX / 2 + sx) * v.width, (-sceneState.pointerY / 2 - sy) * v.height);
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} />
    </points>
  );
}

export default function DustScene({ progress, rtl, env }: StorySceneProps) {
  return (
    <SceneCanvas rtl={rtl} position={[0, 0, 7.4]}>
      <Dust progress={progress} small={env.small} />
    </SceneCanvas>
  );
}
