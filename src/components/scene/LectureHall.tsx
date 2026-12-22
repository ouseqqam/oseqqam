"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, RoundedBox, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/gsap";
import { createBoardCanvas, createScreenCanvas, drawBoard, type BoardWriting } from "./boardTexture";
import { Benches, Pendants, Windows } from "./HallRoom";
import { Glow } from "./Glow";
import { PaperPlanes } from "./PaperPlanes";
import { ChalkSketch } from "./ChalkSketch";

const WOOD = "#5a3a24";
const WOOD_DARK = "#3a2416";
const BOARD = "#1f3a30";
const LAMP = "#f2b54a";

const BOARD_CENTER = new THREE.Vector3(0, 2.05, -2);
/** Opening shot: the camera looks a little toward the text side so the board sits beside the name. */
const startFor = (rtl: boolean) => {
  const s = rtl ? -1 : 1;
  return { pos: new THREE.Vector3(-0.4 * s, 1.75, 8.4), look: new THREE.Vector3(-1.95 * s, 1.75, -2) };
};
const END = { pos: new THREE.Vector3(0, 2.05, 2.25), look: BOARD_CENTER };
/** On a phone the walk ends in front of the drawing: the whole board would not fit. */
const endFor = (rtl: boolean, narrow: boolean) => {
  if (!narrow) return END;
  const x = rtl ? -1.72 : 1.72;
  return { pos: new THREE.Vector3(x, 2.05, 3.2), look: new THREE.Vector3(x, 2.05, -2) };
};

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function CameraRig({ reducedMotion, rtl }: { reducedMotion: boolean; rtl: boolean }) {
  const { camera } = useThree();
  const narrow = useThree((s) => s.size.width < s.size.height);
  const start = useMemo(() => startFor(rtl), [rtl]);
  const end = useMemo(() => endFor(rtl, narrow), [rtl, narrow]);
  const look = useRef(startFor(rtl).look);
  const target = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const p = easeInOut(Math.min(1, sceneState.heroProgress * 1.15));
    target.current.lerpVectors(start.pos, end.pos, p);
    if (!reducedMotion) {
      const sway = 1 - p * 0.7;
      target.current.x += sceneState.pointerX * 0.45 * sway;
      target.current.y += -sceneState.pointerY * 0.22 * sway;
    }
    const k = 1 - Math.exp(-delta * 4);
    camera.position.lerp(target.current, k);
    look.current.lerp(new THREE.Vector3().lerpVectors(start.look, end.look, p), k);
    camera.lookAt(look.current);
  });
  return null;
}

/** Owns the board canvas and redraws it only when the writing progress changes. */
class BoardPainter {
  readonly canvas = createBoardCanvas();
  readonly texture = new THREE.CanvasTexture(this.canvas);
  private progress = 0;
  private drawn = -1;
  private fontsReady = false;
  private writing: BoardWriting | null = null;

  constructor() {
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    document.fonts.ready.then(() => {
      this.fontsReady = true;
      this.drawn = -1;
    });
  }

  setWriting(writing: BoardWriting) {
    this.writing = writing;
    this.drawn = -1;
  }

  tick(delta: number, started: boolean) {
    if (started && this.progress < 1) this.progress = Math.min(1, this.progress + delta / 4.2);
    const rounded = Math.round(this.progress * 200) / 200;
    if (!this.fontsReady || !this.writing || rounded === this.drawn) return;
    drawBoard(this.canvas, this.writing, rounded);
    this.texture.needsUpdate = true;
    this.drawn = rounded;
  }

  dispose() {
    this.texture.dispose();
  }
}

function Chalkboard({ writing }: { writing: BoardWriting }) {
  const painter = useMemo(() => new BoardPainter(), []);
  const texture = painter.texture;

  useEffect(() => {
    painter.setWriting(writing);
  }, [painter, writing]);
  useEffect(() => () => painter.dispose(), [painter]);

  useFrame((_, delta) => painter.tick(delta, sceneState.introStarted));

  return (
    <group position={[BOARD_CENTER.x, BOARD_CENTER.y, BOARD_CENTER.z]}>
      {/* Wooden frame */}
      <mesh position={[0, 0, -0.06]} castShadow receiveShadow>
        <boxGeometry args={[6.45, 3.45, 0.12]} />
        <meshStandardMaterial color={WOOD} roughness={0.75} />
      </mesh>
      {/* Slate */}
      <mesh position={[0, 0, 0.005]} receiveShadow>
        <planeGeometry args={[6, 3]} />
        <meshStandardMaterial color={BOARD} roughness={0.95} />
      </mesh>
      {/* Chalk writing layer */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[6, 3]} />
        <meshStandardMaterial map={texture} transparent roughness={1} emissive="#ece8dc" emissiveMap={texture} emissiveIntensity={0.55} />
      </mesh>
      {/* Ledge with chalk and an eraser */}
      <mesh position={[0, -1.78, 0.1]} castShadow>
        <boxGeometry args={[6.45, 0.08, 0.26]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
      </mesh>
      <mesh position={[-1.8, -1.71, 0.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.22, 12]} />
        <meshStandardMaterial color="#f4f0e6" roughness={1} />
      </mesh>
      <mesh position={[-1.45, -1.71, 0.15]} rotation={[0, 0.5, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.14, 12]} />
        <meshStandardMaterial color="#f2b54a" roughness={1} />
      </mesh>
      <RoundedBox args={[0.42, 0.1, 0.16]} radius={0.02} position={[1.9, -1.69, 0.12]}>
        <meshStandardMaterial color="#2b2b2b" roughness={0.9} />
      </RoundedBox>
    </group>
  );
}

function DeskLamp() {
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(-0.6, 0.6, -0.3);
    return o;
  }, []);
  const bulb = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!bulb.current) return;
    const m = bulb.current.material as THREE.MeshStandardMaterial;
    m.emissiveIntensity = 4 + Math.sin(clock.elapsedTime * 13) * 0.08;
  });

  return (
    <group position={[1.16, 0.98, -0.1]}>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.19, 0.06, 32]} />
        <meshStandardMaterial color="#1c1c1c" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0.02, 0.36, 0]} rotation={[0, 0, 0.18]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.66, 12]} />
        <meshStandardMaterial color="#1c1c1c" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[-0.12, 0.7, 0]} rotation={[0, 0, 0.9]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.07, 0.2, 0.24, 32, 1, true]} />
          <meshStandardMaterial color="#204036" metalness={0.4} roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={bulb} position={[0, -0.04, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={LAMP} emissive={LAMP} emissiveIntensity={4} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <coneGeometry args={[0.72, 1.1, 40, 1, true]} />
          <meshBasicMaterial color="#ffc978" transparent opacity={0.05} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <primitive object={target} />
        <spotLight
          position={[0, -0.05, 0]}
          target={target}
          angle={0.85}
          penumbra={0.75}
          intensity={26}
          distance={6}
          decay={1.4}
          color="#ffc978"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />
        <pointLight position={[0, -0.1, 0]} intensity={1.2} distance={3} decay={1.5} color="#ffc978" />
      </group>
    </group>
  );
}

function Laptop() {
  const screen = useMemo(() => {
    const t = new THREE.CanvasTexture(createScreenCanvas());
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <group position={[-0.45, 0.98, 0.05]} rotation={[0, 0.35, 0]}>
      <RoundedBox args={[0.62, 0.025, 0.42]} radius={0.01} position={[0, 0.013, 0]} castShadow>
        <meshStandardMaterial color="#9a9ea3" metalness={0.8} roughness={0.3} />
      </RoundedBox>
      <group position={[0, 0.02, -0.2]} rotation={[-0.32, 0, 0]}>
        <RoundedBox args={[0.62, 0.4, 0.018]} radius={0.01} position={[0, 0.2, 0]} castShadow>
          <meshStandardMaterial color="#9a9ea3" metalness={0.8} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.2, 0.011]}>
          <planeGeometry args={[0.56, 0.35]} />
          <meshStandardMaterial map={screen} emissive="#ffffff" emissiveMap={screen} emissiveIntensity={0.9} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function DeskProps() {
  const globe = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (globe.current) globe.current.rotation.y += delta * 0.25;
  });

  return (
    <>
      {/* Book stack */}
      {[
        { c: "#7a2a20", h: 0.07, w: 0.5, r: 0.05 },
        { c: "#2c4a3e", h: 0.06, w: 0.46, r: -0.12 },
        { c: "#8a6a2e", h: 0.08, w: 0.44, r: 0.2 },
      ].map((b, i, all) => {
        const y = 0.98 + all.slice(0, i).reduce((s, x) => s + x.h, 0) + b.h / 2;
        return (
          <RoundedBox key={b.c} args={[b.w, b.h, 0.32]} radius={0.01} position={[-1.15, y, -0.05]} rotation={[0, b.r, 0]} castShadow>
            <meshStandardMaterial color={b.c} roughness={0.8} />
          </RoundedBox>
        );
      })}
      {/* The teacher's apple */}
      <group position={[-1.12, 1.27, -0.04]}>
        <mesh castShadow>
          <sphereGeometry args={[0.08, 24, 24]} />
          <meshStandardMaterial color="#b3261e" roughness={0.35} />
        </mesh>
        <mesh position={[0.005, 0.085, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.006, 0.008, 0.05, 6]} />
          <meshStandardMaterial color="#3b2414" />
        </mesh>
      </group>
      {/* Globe */}
      <group position={[0.15, 0.98, 0.35]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.04, 24]} />
          <meshStandardMaterial color={WOOD_DARK} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.18, 8]} />
          <meshStandardMaterial color="#8a6a2e" metalness={0.7} roughness={0.3} />
        </mesh>
        <group ref={globe} position={[0, 0.3, 0]} rotation={[0.4, 0, 0.2]}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial color="#2a5d73" roughness={0.6} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.152, 16, 12]} />
            <meshBasicMaterial color="#ece8dc" wireframe transparent opacity={0.25} />
          </mesh>
        </group>
      </group>
    </>
  );
}

function Desk({ side }: { side: 1 | -1 }) {
  return (
    <group position={[1.75 * side, 0, 1.05]} rotation={[0, -0.18 * side, 0]}>
      <RoundedBox args={[2.9, 0.08, 1.15]} radius={0.02} position={[0, 0.94, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={WOOD} roughness={0.6} />
      </RoundedBox>
      {/* Front panel of the teacher's desk */}
      <mesh position={[0, 0.47, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.9, 0.05]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.7} />
      </mesh>
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 0.47, 0]} castShadow>
          <boxGeometry args={[0.08, 0.9, 1.05]} />
          <meshStandardMaterial color={WOOD_DARK} roughness={0.7} />
        </mesh>
      ))}
      <group scale={[side, 1, 1]}>
        <DeskLamp />
        <Laptop />
        <DeskProps />
      </group>
    </group>
  );
}

function Room() {
  const boardTarget = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0, 2, -2);
    return o;
  }, []);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#1a120c" roughness={0.85} />
      </mesh>
      <mesh position={[0, 4, -2.2]} receiveShadow>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial color="#121c18" roughness={1} />
      </mesh>
      {/* A soft gallery light washing the board */}
      <primitive object={boardTarget} />
      <spotLight position={[0, 5.4, 1.2]} angle={0.7} penumbra={1} intensity={58} distance={11} decay={1.3} color="#fff1d6" target={boardTarget} />
    </>
  );
}

export type LectureHallProps = {
  writing: BoardWriting;
  active: boolean;
  reducedMotion: boolean;
};

/** The class draws itself on the board. A click in the hall throws a paper plane out of the drawing. */
function Teacher({ side, reducedMotion }: { side: 1 | -1; reducedMotion: boolean }) {
  const kick = useRef(0);
  return (
    <>
      <ChalkSketch position={[1.93 * side, 2.4, -1.975]} size={1.85} still={reducedMotion} kickRef={kick} />
      {!reducedMotion && (
        <PaperPlanes
          from={[1.72 * side, 2.4, -1.8]}
          onThrow={() => {
            kick.current = 1;
          }}
        />
      )}
    </>
  );
}

export default function LectureHall({ writing, active, reducedMotion }: LectureHallProps) {
  const [quality, setQuality] = useState<"high" | "low">("high");
  const side = writing.rtl ? -1 : 1;
  return (
    <Canvas
      shadows="percentage"
      dpr={quality === "high" ? [1, 1.6] : 1}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 40, near: 0.1, far: 60, position: startFor(writing.rtl).pos.toArray() }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.2;
        scene.background = new THREE.Color("#0d1411");
        scene.fog = new THREE.Fog("#0d1411", 8, 19);
      }}
    >
      <PerformanceMonitor onDecline={() => setQuality("low")} />
      <ambientLight intensity={0.8} color="#9fbfb0" />
      <hemisphereLight args={["#2a4a3e", "#2a1c12", 0.9]} />
      <CameraRig reducedMotion={reducedMotion} rtl={writing.rtl} />
      <Room />
      <Windows side={side} />
      <Pendants />
      <Benches side={side} />
      <Chalkboard writing={writing} />
      <Desk side={side} />
      <Teacher side={side} reducedMotion={reducedMotion} />
      {!reducedMotion && (
        <Sparkles count={260} scale={[9, 3.6, 5]} position={[0, 2, 0.6]} size={2.2} speed={0.22} opacity={0.55} color="#f6dfae" noise={0.6} />
      )}
      {quality === "high" && <Glow />}
    </Canvas>
  );
}
