"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/gsap";
import { linearStage, presence, restingStage, seeded } from "@/lib/scene";
import { SceneCanvas, useFit } from "./SceneCanvas";
import type { StorySceneProps } from "./ScrollStory";

/** The life of a CV: loose papers arrive, get read, checked, sorted, assessed, and one is sent. */

const COUNT = 84;
const STEPS = 6;

type Pose = { p: THREE.Vector3; q: THREE.Quaternion; s: number };

const pose = (x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number): Pose => ({
  p: new THREE.Vector3(x, y, z),
  q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
  s,
});

/** Where every sheet rests at every step. */
function buildPoses() {
  const random = seeded(7);
  const spread = (r: number) => (random() - 0.5) * 2 * r;
  return Array.from({ length: COUNT }, (_, i): Pose[] => {
    const loose = pose(spread(3.6), spread(2.4), spread(2.2) - 0.4, spread(1.4), spread(2.4), spread(1.6), 0.55 + random() * 0.3);

    const turn = i * 0.42;
    const along = (i / COUNT - 0.5) * 8;
    const spiral = pose(Math.cos(turn) * 0.95, Math.sin(turn) * 0.95, along, 0.2, 0, turn + Math.PI / 2, 0.42);

    const cols = 12;
    const col = (i % cols) - (cols - 1) / 2;
    const row = Math.floor(i / cols) - 3;
    const wall = pose(col * 0.5, -row * 0.66, -Math.abs(col) * 0.06, 0, -col * 0.035, 0, 0.44);

    // Three piles: good, possible and weak matches
    const group = i < 24 ? 0 : i < 54 ? 1 : 2;
    const k = group === 0 ? i : group === 1 ? i - 24 : i - 54;
    const pile = pose((group - 1) * 1.75 + spread(0.05), -1.55 + k * 0.095, 0.7 - group * 0.35 - k * 0.035, -0.35, 0, spread(0.07), 0.95 - group * 0.1);

    // Five candidates step forward, the rest wait in the dark
    const back = pose(spread(4.2), spread(2.2) + 0.2, -4.5 - random() * 2, spread(0.4), spread(0.6), spread(0.5), 0.5);
    const chosen = i < 5;
    const order = [2, 1, 3, 0, 4][i] ?? 0;
    const forward = pose((order - 2) * 0.98, -Math.abs(order - 2) * 0.12, 1 - Math.abs(order - 2) * 0.4, 0, -(order - 2) * 0.16, 0, 0.92);

    const sent = pose(0, 0.05, 2.1, 0, 0, -0.03, 1.75);
    const behind = pose((order - 2) * 1.35, 0.1, -1.4, 0, -(order - 2) * 0.22, (order - 2) * -0.07, 0.75);

    return [loose, spiral, wall, pile, chosen ? forward : back, i === 0 ? sent : chosen ? behind : back];
  });
}

const PAPER = "#f1e9d8";

/** A generic CV: photo, name, sections and lines. The anonymous one hides who it is. */
function sheetTexture(anonymous: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 500;
  const ctx = canvas.getContext("2d")!;
  const bar = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  bar(0, 0, 360, 500, PAPER);
  const ink = "#4d4638";
  if (anonymous) {
    bar(34, 38, 84, 96, "#1d1a15");
    bar(140, 50, 180, 26, "#1d1a15");
    bar(140, 90, 130, 14, "#1d1a15");
  } else {
    bar(34, 38, 84, 96, "#cfc4ab");
    ctx.fillStyle = "#8d8167";
    ctx.beginPath();
    ctx.arc(76, 74, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(76, 134, 34, 34, 0, Math.PI, 0);
    ctx.fill();
    bar(140, 52, 160, 18, ink);
    bar(140, 84, 110, 9, "#9a8d72");
    bar(140, 104, 130, 9, "#9a8d72");
  }
  [170, 290, 400].forEach((y, s) => {
    bar(34, y, 96, 11, "#2f6b55");
    bar(34, y + 17, 292, 2, "#2f6b55");
    for (let l = 0; l < (s === 2 ? 3 : 4); l++) bar(34, y + 32 + l * 18, 292 - ((l * 53 + s * 31) % 110), 7, "#a89c82");
  });
  if (anonymous) {
    ctx.strokeStyle = "#d64933";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(288, 446, 32, 0, Math.PI * 2);
    ctx.moveTo(272, 447);
    ctx.lineTo(284, 460);
    ctx.lineTo(306, 432);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const TINT = [new THREE.Color("#b9ecc9"), new THREE.Color("#ffd98f"), new THREE.Color("#f0a898")];
const WHITE = new THREE.Color("#ffffff");
const DIM = new THREE.Color("#4b5a52");

function Sheets({ progress }: { progress: StorySceneProps["progress"] }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const cover = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Group>(null);
  const ringGlow = useRef<THREE.MeshBasicMaterial>(null);
  const scan = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Group>(null);
  const world = useRef<THREE.Group>(null);
  const eased = useRef(0);
  const fit = useFit(1.2);

  const poses = useMemo(() => buildPoses(), []);
  const plain = useMemo(() => sheetTexture(false), []);
  const anonymous = useMemo(() => sheetTexture(true), []);
  const tmp = useRef({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3(), c: new THREE.Color() });

  useLayoutEffect(() => {
    for (let i = 0; i < COUNT; i++) mesh.current?.setColorAt(i, WHITE);
  }, []);

  useFrame(({ clock, camera }, delta) => {
    const sheets = mesh.current;
    if (!sheets) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    eased.current = THREE.MathUtils.damp(eased.current, linearStage(progress.value, STEPS), 7, dt);
    const { m, p, q, s, c } = tmp.current;

    for (let i = 0; i < COUNT; i++) {
      // Each sheet leaves a little after the one before it
      const own = Math.max(0, eased.current - ((i * 37) % COUNT) / COUNT * 0.22);
      const stage = Math.min(STEPS - 1, restingStage(own));
      const from = Math.min(STEPS - 2, Math.floor(stage));
      const f = stage - from;
      const a = poses[i][from];
      const b = poses[i][from + 1];
      p.lerpVectors(a.p, b.p, f);
      q.slerpQuaternions(a.q, b.q, f);
      // Papers rise as they travel, as if thrown
      p.y += Math.sin(f * Math.PI) * (0.25 + (i % 7) * 0.09);
      p.z += Math.sin(f * Math.PI) * 0.5;
      const loose = presence(stage, 0);
      if (loose > 0) {
        p.x += Math.sin(t * 0.5 + i) * 0.18 * loose;
        p.y += Math.cos(t * 0.6 + i * 1.3) * 0.18 * loose;
        q.multiply(tmpTurn.setFromAxisAngle(AXIS, Math.sin(t * 0.7 + i) * 0.25 * loose));
      }
      const spinning = presence(stage, 1);
      if (spinning > 0) {
        const z = ((p.z + t * 1.1 + 4) % 8) - 4;
        p.z = THREE.MathUtils.lerp(p.z, z, spinning);
      }
      s.setScalar(THREE.MathUtils.lerp(a.s, b.s, f));
      sheets.setMatrixAt(i, m.compose(p, q, s));

      const group = i < 24 ? 0 : i < 54 ? 1 : 2;
      c.copy(WHITE).lerp(TINT[group], presence(stage, 3));
      if (i >= 5) c.lerp(DIM, Math.max(0, Math.min(1, stage - 3)));
      sheets.setColorAt(i, c);

      if (i === 0 && cover.current) {
        const shown = Math.max(0, Math.min(1, (stage - 4.35) / 0.5));
        cover.current.position.copy(p);
        cover.current.quaternion.copy(q);
        cover.current.scale.copy(s);
        cover.current.translateZ(0.012);
        cover.current.visible = shown > 0.01;
        (cover.current.material as THREE.MeshStandardMaterial).opacity = shown;
      }
    }
    sheets.instanceMatrix.needsUpdate = true;
    if (sheets.instanceColor) sheets.instanceColor.needsUpdate = true;

    const stage = restingStage(eased.current);
    const reading = presence(stage, 1);
    if (ring.current) {
      ring.current.scale.setScalar(Math.max(0.001, reading));
      ring.current.rotation.z = t * 0.5;
    }
    if (ringGlow.current) ringGlow.current.opacity = reading * (0.75 + Math.sin(t * 5) * 0.2);
    if (scan.current) {
      const checking = presence(stage, 2);
      scan.current.position.x = Math.sin(t * 1.2) * 2.8;
      (scan.current.material as THREE.MeshBasicMaterial).opacity = checking * 0.55;
    }
    if (dots.current) {
      const recording = presence(stage, 4);
      dots.current.scale.setScalar(Math.max(0.001, recording));
      dots.current.children.forEach((d, i) => d.scale.setScalar(0.75 + Math.max(0, Math.sin(t * 4 + i)) * 0.4));
    }
    if (world.current) {
      const sideways = reading * 0.75;
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, sceneState.pointerX * 0.16 + sideways, 4, dt);
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, sceneState.pointerY * 0.07, 4, dt);
    }
    camera.position.z = 8.2 * fit;
  });

  return (
    <group ref={world}>
      <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <planeGeometry args={[0.92, 1.28, 6, 6]} />
        <meshStandardMaterial map={plain} side={THREE.DoubleSide} roughness={0.95} />
      </instancedMesh>
      <mesh ref={cover} visible={false}>
        <planeGeometry args={[0.92, 1.28]} />
        <meshStandardMaterial map={anonymous} transparent opacity={0} roughness={0.95} emissive="#ffffff" emissiveMap={anonymous} emissiveIntensity={0.12} />
      </mesh>
      {/* The reader every CV passes through */}
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[1.62, 0.028, 12, 90]} />
          <meshBasicMaterial color="#f2b54a" toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.62, 0.13, 12, 90]} />
          <meshBasicMaterial ref={ringGlow} color="#f2b54a" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[Math.cos((i / 12) * Math.PI * 2) * 1.85, Math.sin((i / 12) * Math.PI * 2) * 1.85, 0]} rotation={[0, 0, (i / 12) * Math.PI * 2]}>
            <boxGeometry args={[0.16, 0.025, 0.025]} />
            <meshBasicMaterial color="#ece8dc" />
          </mesh>
        ))}
      </group>
      <mesh ref={scan} position={[0, 0, 0.4]}>
        <planeGeometry args={[0.06, 5]} />
        <meshBasicMaterial color="#7fe0b5" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={dots}>
        {[-2, -1, 0, 1, 2].map((x) => (
          <mesh key={x} position={[x * 0.98, 0.78 - Math.abs(x) * 0.12, 1.05 - Math.abs(x) * 0.4]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#ff4d38" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const AXIS = new THREE.Vector3(0.4, 1, 0.2).normalize();
const tmpTurn = new THREE.Quaternion();

export default function CvScene({ progress, rtl }: StorySceneProps) {
  return (
    <SceneCanvas rtl={rtl} position={[0, 0, 8.2]}>
      <ambientLight intensity={0.95} color="#cfe0d6" />
      <directionalLight position={[2.5, 4, 6]} intensity={1.9} color="#ffe2b0" />
      <pointLight position={[-4, -1, 3]} intensity={12} color="#7fc8a9" />
      <Sheets progress={progress} />
    </SceneCanvas>
  );
}
