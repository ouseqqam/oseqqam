"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/gsap";
import { seeded } from "@/lib/scene";

const SIDE = 640;

type Pen = CanvasRenderingContext2D;
const path = (ctx: Pen, points: [number, number][], close = false) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
  ctx.stroke();
};
const box = (ctx: Pen, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
};
/** Slanted strokes, the way a teacher shades with the side of the chalk. */
const shade = (ctx: Pen, outline: [number, number][], gap = 15) => {
  ctx.save();
  ctx.beginPath();
  outline.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  ctx.lineWidth = 6;
  ctx.globalAlpha = 0.6;
  for (let x = -SIDE; x < SIDE * 2; x += gap) path(ctx, [[x, SIDE], [x + SIDE * 0.7, 0]]);
  ctx.restore();
};

/** What the lecture is about, one drawing after the other: teaching, web, mobile, AI. */
const SKETCHES: ((ctx: Pen) => void)[] = [
  (ctx) => {
    const top: [number, number][] = [[320, 130], [590, 240], [320, 350], [50, 240]];
    shade(ctx, top, 18);
    path(ctx, top, true);
    ctx.beginPath();
    ctx.moveTo(165, 300);
    ctx.lineTo(165, 430);
    ctx.bezierCurveTo(230, 510, 410, 510, 475, 430);
    ctx.lineTo(475, 300);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(320, 240);
    ctx.bezierCurveTo(430, 262, 545, 262, 545, 300);
    ctx.lineTo(545, 430);
    ctx.stroke();
    path(ctx, [[545, 430], [522, 505], [568, 505], [545, 430], [545, 505]]);
  },
  (ctx) => {
    box(ctx, 110, 130, 420, 285, 22);
    path(ctx, [[60, 480], [110, 418], [530, 418], [580, 480]], true);
    shade(ctx, [[60, 480], [110, 418], [530, 418], [580, 480]], 20);
    ctx.lineWidth = 20;
    path(ctx, [[255, 215], [190, 272], [255, 330]]);
    path(ctx, [[385, 215], [450, 272], [385, 330]]);
    path(ctx, [[345, 195], [295, 350]]);
  },
  (ctx) => {
    box(ctx, 195, 60, 270, 510, 38);
    path(ctx, [[295, 92], [365, 92]]);
    box(ctx, 228, 135, 150, 54, 22);
    box(ctx, 282, 212, 150, 54, 22);
    shade(ctx, [[282, 212], [432, 212], [432, 266], [282, 266]], 13);
    ctx.beginPath();
    ctx.arc(330, 375, 48, Math.PI * 0.86, Math.PI * 2.14);
    ctx.lineTo(330, 478);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(330, 372, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([16, 18]);
    path(ctx, [[232, 520], [330, 500], [428, 520]]);
    ctx.setLineDash([]);
  },
  (ctx) => {
    const layers = [[190, 320, 450], [125, 255, 385, 515], [235, 405]].map((ys, i) => ys.map((y): [number, number] => [130 + i * 190, y]));
    ctx.lineWidth = 7;
    ctx.globalAlpha = 0.7;
    layers.slice(1).forEach((layer, l) => layer.forEach((to) => layers[l].forEach((from) => path(ctx, [from, to]))));
    ctx.globalAlpha = 1;
    ctx.lineWidth = 13;
    layers.flat().forEach(([x, y], i) => {
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 1 ? "#cfcfcf" : "#000";
      ctx.fill();
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(585, 90);
    for (const [cx, cy, x, y] of [[590, 135, 632, 140], [590, 145, 585, 190], [580, 145, 538, 140], [580, 135, 585, 90]]) ctx.quadraticCurveTo(cx, cy, x, y);
    ctx.stroke();
  },
];

function draw(sketch: (ctx: Pen) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, SIDE, SIDE);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 15;
  ctx.lineCap = ctx.lineJoin = "round";
  sketch(ctx);
  return canvas;
}

const dustVertex = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uForm;
  uniform float uKick;
  uniform float uScale;
  uniform vec2 uPointer;
  varying float vAlpha;
  void main() {
    // Every grain leaves the air at its own moment and curls onto the board
    float k = clamp(uForm * 1.7 - aRandom.x * 0.7, 0.0, 1.0);
    k = 1.0 - pow(1.0 - k, 3.0);
    vec3 p = mix(aFrom, position, k);
    float curl = (1.0 - k) * 1.4;
    float t = uTime * 0.6 + aRandom.y * 6.283;
    p += vec3(sin(t + p.y * 1.3), cos(t * 0.9 + p.x), sin(t * 0.7)) * curl * 0.35;

    // The pointer brushes the dust away, a click blows on it
    vec2 away = p.xy - uPointer;
    float near = exp(-dot(away, away) * 11.0) * k;
    vec2 dir = normalize(away + 0.0001);
    p.xy += (dir * 0.2 + vec2(-dir.y, dir.x) * 0.14) * near * (0.5 + aRandom.z);
    p.z += near * (0.12 + aRandom.w * 0.3);
    vec3 burst = vec3(aRandom.y - 0.5, aRandom.z - 0.35, aRandom.w * 0.9);
    p += burst * uKick * (0.4 + aRandom.x);

    // A few grains keep falling to the ledge
    float falls = step(0.94, aRandom.w) * k;
    float drop = fract(uTime * 0.07 + aRandom.y);
    p.y -= falls * drop * drop * 1.5;
    p.x += falls * sin(uTime + aRandom.y * 20.0) * 0.03 * drop;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.0, (0.005 + aRandom.z * 0.008) * uScale / -mv.z);
    vAlpha = (0.45 + aRandom.x * 0.5) * mix(0.55, 1.0, k) * (1.0 - falls * drop);
  }
`;
const dustFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(vec3(0.86, 0.84, 0.77), vAlpha * smoothstep(0.5, 0.3, d));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const drawingVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vPos;
  void main() { vUv = uv; vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const drawingFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uKick;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec2 vPos;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    float chalk = texture2D(uMap, vUv).r;
    // Grain of the slate and the slant of the strokes
    float grain = mix(0.5, 1.0, hash(floor(vUv * vec2(420.0, 564.0))));
    float stroke = 0.82 + 0.18 * sin((vUv.x * 0.8 + vUv.y) * 420.0);
    float order = hash(floor(vUv * 90.0)) * 0.35 + (1.0 - vUv.y) * 0.65;
    float drawn = smoothstep(order - 0.02, order + 0.12, uReveal * 1.15);
    vec2 away = vPos - uPointer;
    float rubbed = 1.0 - 0.85 * exp(-dot(away, away) * 11.0);
    gl_FragColor = vec4(vec3(0.9, 0.88, 0.8), chalk * grain * stroke * drawn * rubbed * (1.0 - min(0.9, uKick)) * 0.92);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/** Places grains on the lines of every drawing, and somewhere in the air before the first one. */
function buildDust(canvases: HTMLCanvasElement[], count: number, size: number) {
  const random = seeded(31);
  const targets = canvases.map((canvas) => {
    const pixels = canvas.getContext("2d")!.getImageData(0, 0, SIDE, SIDE).data;
    const lit: number[] = [];
    for (let i = 0; i < SIDE * SIDE; i++) if (pixels[i * 4] > 90) lit.push(i);
    const target = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const at = lit[Math.floor(random() * lit.length)];
      target.set([(((at % SIDE) + random()) / SIDE - 0.5) * size, (0.5 - (Math.floor(at / SIDE) + random()) / SIDE) * size, 0.004 + random() * 0.03], i * 3);
    }
    return target;
  });
  const from = new Float32Array(count * 3);
  const noise = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    from.set([(random() - 0.62) * 9, (random() - 0.4) * 4.5, 0.4 + random() * 5], i * 3);
    noise.set([random(), random(), random(), random()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(targets[0].slice(), 3));
  g.setAttribute("aFrom", new THREE.BufferAttribute(from, 3));
  g.setAttribute("aRandom", new THREE.BufferAttribute(noise, 4));
  return { geometry: g, targets };
}

type Props = { position: [number, number, number]; size: number; still: boolean; kickRef: RefObject<number> };

/** Seconds one drawing takes: the dust settles, the drawing stays, then it is wiped for the next. */
const HOLD = 8;

/** Chalk dust floats in from the hall and draws the subjects of the class on the blackboard, one by one. */
export function ChalkSketch({ position, size: side, still, kickRef }: Props) {
  const size = useThree((s) => s.size);
  const group = useRef<THREE.Group>(null);
  const dust = useRef<THREE.ShaderMaterial>(null);
  const drawing = useRef<THREE.ShaderMaterial>(null);
  const kick = useRef(0);
  const turn = useRef({ index: 0, time: 0 });
  const tmp = useRef({ ray: new THREE.Raycaster(), plane: new THREE.Plane(new THREE.Vector3(0, 0, 1)), hit: new THREE.Vector3(), ndc: new THREE.Vector2() });

  const { maps, geometry, targets } = useMemo(
    () => {
      const canvases = SKETCHES.map(draw);
      return { maps: canvases.map((canvas) => new THREE.CanvasTexture(canvas)), ...buildDust(canvases, size.width < 768 ? 4000 : 8000, side) };
    },
    // Built once: a resize must not restart the drawing
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [side],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      maps.forEach((map) => map.dispose());
    },
    [geometry, maps],
  );
  const cloud = useRef<THREE.Points>(null);

  const uniforms = useMemo(() => {
    const pointer = { value: new THREE.Vector2(99, 99) };
    return {
      dust: { uTime: { value: 0 }, uForm: { value: still ? 1 : 0 }, uKick: { value: 0 }, uScale: { value: 1 }, uPointer: pointer },
      drawing: { uMap: { value: maps[0] }, uReveal: { value: still ? 1 : 0 }, uKick: { value: 0 }, uPointer: pointer },
    };
  }, [maps, still]);

  useFrame(({ camera, gl }, delta) => {
    const a = dust.current?.uniforms;
    const b = drawing.current?.uniforms;
    if (!a || !b || !group.current) return;
    const dt = Math.min(delta, 0.05);
    a.uScale.value = (size.height * gl.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2)));
    if (still) return;
    a.uTime.value += dt;
    if (sceneState.introStarted) {
      const now = turn.current;
      now.time += dt;
      a.uForm.value = Math.min(1, a.uForm.value + dt / 2.8);
      const wiping = now.time > HOLD - 0.7;
      if (wiping) b.uReveal.value = Math.max(0, b.uReveal.value - dt / 0.55);
      else if (a.uForm.value > 0.5) b.uReveal.value = Math.min(1, b.uReveal.value + dt / 1.8);
      if (now.time > HOLD && cloud.current) {
        // The grains of this drawing fly off to become the next one
        const from = cloud.current.geometry.getAttribute("aFrom") as THREE.BufferAttribute;
        const to = cloud.current.geometry.getAttribute("position") as THREE.BufferAttribute;
        const next = (now.index + 1) % targets.length;
        from.copyArray(targets[now.index]);
        to.copyArray(targets[next]);
        from.needsUpdate = to.needsUpdate = true;
        b.uMap.value = maps[next];
        a.uForm.value = 0;
        b.uReveal.value = 0;
        turn.current = { index: next, time: 0 };
      }
    }
    // A throw blows the dust off; it settles again on its own
    if (kickRef.current > 0) {
      kick.current = Math.max(kick.current, kickRef.current);
      kickRef.current = 0;
    }
    kick.current = Math.max(0, kick.current - dt * 0.6);
    const blown = Math.sin(Math.min(1, kick.current) * Math.PI) * 0.75;
    a.uKick.value = blown;
    b.uKick.value = blown * 1.2;

    const { ray, plane, hit, ndc } = tmp.current;
    if (sceneState.pointerX === 0 && sceneState.pointerY === 0) return;
    group.current.getWorldPosition(hit);
    plane.constant = -hit.z;
    ray.setFromCamera(ndc.set(sceneState.pointerX, -sceneState.pointerY), camera);
    if (ray.ray.intersectPlane(plane, hit)) {
      group.current.worldToLocal(hit);
      a.uPointer.value.x = THREE.MathUtils.damp(a.uPointer.value.x, hit.x, 9, dt);
      a.uPointer.value.y = THREE.MathUtils.damp(a.uPointer.value.y, hit.y, 9, dt);
    }
  });

  return (
    <group ref={group} position={position}>
      <mesh>
        <planeGeometry args={[side, side]} />
        <shaderMaterial ref={drawing} uniforms={uniforms.drawing} vertexShader={drawingVertex} fragmentShader={drawingFragment} transparent depthWrite={false} />
      </mesh>
      <points ref={cloud} geometry={geometry} frustumCulled={false}>
        <shaderMaterial ref={dust} uniforms={uniforms.dust} vertexShader={dustVertex} fragmentShader={dustFragment} transparent depthWrite={false} />
      </points>
    </group>
  );
}
