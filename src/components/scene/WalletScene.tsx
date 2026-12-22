"use client";

import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Content } from "@/content";
import { sceneState } from "@/lib/gsap";
import { clamp01, linearStage, restingStage, seeded, smooth } from "@/lib/scene";
import { createScreen, drawReceiver, drawSender, SCREEN_H, SCREEN_W, type PhoneText } from "./phoneScreen";
import { SceneCanvas, useFit } from "./SceneCanvas";
import type { StorySceneProps } from "./ScrollStory";

/** The wallet: one phone goes from sign-up to chat, then sends money across to a second one. */

const MINT = "#2fe0b8";
const STEPS = 4;
const W = 1.56;
const H = W * (SCREEN_H / SCREEN_W);

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Draws a phone display and only redraws it when the story has moved. */
class ScreenPainter {
  readonly canvas = createScreen();
  readonly texture = new THREE.CanvasTexture(this.canvas);
  private last = -1;

  constructor(private readonly draw: (canvas: HTMLCanvasElement, x: number) => void) {
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    document.fonts.ready.then(() => {
      this.last = -1;
    });
  }

  tick(x: number) {
    const next = Math.round(x * 120) / 120;
    if (next === this.last) return;
    this.last = next;
    this.draw(this.canvas, x);
    this.texture.needsUpdate = true;
  }
}

function usePhoneGeometry() {
  return useMemo(() => {
    const body = new THREE.ExtrudeGeometry(roundedRect(W + 0.13, H + 0.13, 0.25), {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 5,
      curveSegments: 18,
    });
    body.translate(0, 0, -0.05);
    const screen = new THREE.ShapeGeometry(roundedRect(W, H, 0.19), 18);
    const uv = screen.getAttribute("uv");
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / W + 0.5, uv.getY(i) / H + 0.5);
    return { body, screen };
  }, []);
}

function PhoneBody({ geometry, texture, color }: { geometry: ReturnType<typeof usePhoneGeometry>; texture: THREE.Texture; color: string }) {
  return (
    <>
      <mesh geometry={geometry.body}>
        <meshStandardMaterial color={color} metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh geometry={geometry.screen} position={[0, 0, 0.0835]}>
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* Camera island on the screen, buttons on the side, lenses behind */}
      <mesh position={[0, H / 2 - 0.12, 0.086]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.035, 0.26, 4, 14]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      <RoundedBox args={[0.03, 0.4, 0.05]} radius={0.012} position={[W / 2 + 0.1, 0.45, 0]}>
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.25} />
      </RoundedBox>
      {[0, 0.3].map((y) => (
        <mesh key={y} position={[0.45, H / 2 - 0.35 - y, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 28]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </>
  );
}

const COINS = 22;

type PhonePose = { x: number; y: number; z: number; rx: number; ry: number; rz: number };
const POSES: PhonePose[] = [
  { x: 0, y: 0, z: 0, rx: 0.06, ry: -0.5, rz: 0.06 },
  { x: 0, y: 0.05, z: 0.35, rx: -0.03, ry: 0.42, rz: -0.05 },
  { x: 0, y: 0, z: 0.9, rx: 0.02, ry: -0.24, rz: 0.02 },
  { x: -1.12, y: 0.05, z: 0, rx: 0.03, ry: 0.36, rz: 0.05 },
];
const mix = (key: keyof PhonePose, stage: number) => {
  const i = Math.min(POSES.length - 2, Math.floor(stage));
  return THREE.MathUtils.lerp(POSES[i][key], POSES[i + 1][key], stage - i);
};

const halo = {
  vertex: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragment: /* glsl */ `
    varying vec2 vUv;
    uniform float uTime;
    void main() {
      float d = length(vUv - 0.5) * 2.0;
      float glow = pow(max(0.0, 1.0 - d), 2.2) * 0.42;
      float rim = smoothstep(0.03, 0.0, abs(d - 0.68 - sin(uTime * 0.8) * 0.012)) * 0.3;
      gl_FragColor = vec4(vec3(0.184, 0.878, 0.722), glow + rim);
    }
  `,
};

function Wallet({ progress, rtl, text }: { progress: StorySceneProps["progress"]; rtl: boolean; text: PhoneText }) {
  const first = useRef<THREE.Group>(null);
  const second = useRef<THREE.Group>(null);
  const coins = useRef<THREE.InstancedMesh>(null);
  const glow = useRef<THREE.ShaderMaterial>(null);
  const marks = useRef<THREE.Group>(null);
  const eased = useRef(0);
  const fit = useFit(1.05);
  const geometry = usePhoneGeometry();
  const sender = useMemo(() => new ScreenPainter((c, x) => drawSender(c, text, x)), [text]);
  const receiver = useMemo(() => new ScreenPainter((c, x) => drawReceiver(c, text, x)), [text]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const flights = useMemo(() => {
    const random = seeded(3);
    return Array.from({ length: COINS }, (_, i) => ({ delay: i / COINS, lift: 0.7 + random() * 0.9, side: (random() - 0.5) * 0.7, spin: 4 + random() * 6 }));
  }, []);
  const tmp = useRef({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3() });

  useEffect(
    () => () => {
      sender.texture.dispose();
      receiver.texture.dispose();
    },
    [sender, receiver],
  );

  useFrame(({ clock, camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    eased.current = THREE.MathUtils.damp(eased.current, linearStage(progress.value, STEPS), 7, dt);
    // The last step keeps playing past its resting point so the message can land
    const x = eased.current;
    const stage = restingStage(x);
    const side = rtl ? -1 : 1;
    sender.tick(progress.value <= 0 ? -0.42 + clamp01(t / 3) * 0.42 : x);
    receiver.tick(x);

    if (first.current) {
      const g = first.current;
      g.position.set(mix("x", stage) * side, mix("y", stage) + Math.sin(t * 1.1) * 0.05, mix("z", stage));
      g.rotation.set(
        mix("rx", stage) + sceneState.pointerY * 0.08,
        mix("ry", stage) * side + sceneState.pointerX * 0.14 + Math.sin((stage % 1) * Math.PI) * 0.35,
        mix("rz", stage) * side,
      );
    }
    const pay = smooth((x - 2.15) / 0.4);
    if (second.current) {
      const g = second.current;
      g.visible = pay > 0.005;
      g.position.set((1.12 + (1 - pay) * 4) * side, -0.05 + Math.sin(t * 1.1 + 1.4) * 0.05, 0);
      g.rotation.set(0.03 + sceneState.pointerY * 0.08, (-0.36 - (1 - pay) * 1.4) * side + sceneState.pointerX * 0.14, -0.05 * side);
    }
    const flowing = smooth((x - 2.42) / 0.15);
    if (coins.current) {
      const { m, p, q, e, s } = tmp.current;
      coins.current.visible = flowing > 0.01;
      flights.forEach((c, i) => {
        const k = (t * 0.42 + c.delay) % 1;
        p.set(THREE.MathUtils.lerp(-1, 1, k) * side, Math.sin(k * Math.PI) * c.lift + 0.15, 0.5 + Math.sin(k * Math.PI) * (0.9 + c.side));
        q.setFromEuler(e.set(t * c.spin * 0.6 + i, t * 1.2 + i, Math.PI / 2));
        coins.current!.setMatrixAt(i, m.compose(p, q, s.setScalar(flowing * Math.min(1, Math.sin(k * Math.PI) * 2.6))));
      });
      coins.current.instanceMatrix.needsUpdate = true;
    }
    if (glow.current) glow.current.uniforms.uTime.value = t;
    if (marks.current) marks.current.rotation.z = t * 0.06;
    camera.position.z = 8.4 * fit;
  });

  return (
    <>
      <mesh position={[0, 0, -1.8]}>
        <planeGeometry args={[8.5, 8.5]} />
        <shaderMaterial ref={glow} uniforms={uniforms} vertexShader={halo.vertex} fragmentShader={halo.fragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Chalk ticks turning slowly, like a compass drawn on the board */}
      <group ref={marks} position={[0, 0, -1.7]}>
        {Array.from({ length: 48 }, (_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const long = i % 4 === 0;
          return (
            <mesh key={i} position={[Math.cos(a) * 3.35, Math.sin(a) * 3.35, 0]} rotation={[0, 0, a]}>
              <planeGeometry args={[long ? 0.26 : 0.12, 0.018]} />
              <meshBasicMaterial color="#ece8dc" transparent opacity={long ? 0.6 : 0.3} />
            </mesh>
          );
        })}
      </group>
      <group ref={first}>
        <PhoneBody geometry={geometry} texture={sender.texture} color="#24312c" />
      </group>
      <group ref={second} visible={false}>
        <PhoneBody geometry={geometry} texture={receiver.texture} color="#7d6a4c" />
      </group>
      <instancedMesh ref={coins} args={[undefined, undefined, COINS]} frustumCulled={false} visible={false}>
        <cylinderGeometry args={[0.13, 0.13, 0.03, 32]} />
        <meshStandardMaterial color="#ffc24d" emissive="#a86400" emissiveIntensity={0.35} metalness={0.85} roughness={0.24} />
      </instancedMesh>
      <pointLight position={[0, 0.5, 2.5]} intensity={6} color={MINT} />
    </>
  );
}

type WalletSceneProps = StorySceneProps & { labels: Content["oraCash"]["screen"]; chat: Content["oraCash"]["chat"] };

export default function WalletScene({ progress, rtl, env, labels, chat }: WalletSceneProps) {
  const text = useMemo<PhoneText>(() => ({ labels, chat, rtl, font: env.bodyFont }), [labels, chat, rtl, env.bodyFont]);
  return (
    <SceneCanvas rtl={rtl} position={[0, 0, 8.4]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={2} color="#ffe2b0" />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2.4} position={[3, 3, 4]} scale={[5, 2, 1]} color="#ffe1b0" />
        <Lightformer intensity={1.6} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 1.5, 1]} color="#7fe0c4" />
        <Lightformer intensity={1} position={[0, -4, 3]} scale={[6, 1, 1]} color="#ffffff" />
      </Environment>
      <Wallet progress={progress} rtl={rtl} text={text} />
    </SceneCanvas>
  );
}
