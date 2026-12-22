"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/gsap";
import { clamp01, linearStage, presence, restingStage, seeded, smooth } from "@/lib/scene";
import { SceneCanvas, useFit } from "./SceneCanvas";
import type { StorySceneProps } from "./ScrollStory";

/** The life of an order: a chalk city stands up from a blackboard and a scooter crosses it. */

const RED = "#ff4a43";
const CHALK = "#ece8dc";
const LAMP = "#f2b54a";
const STEPS = 7;

const SHOP = new THREE.Vector3(-4.3, 0, -3.1);
const HOME = new THREE.Vector3(4.3, 0, 3.1);

/** Street corners the scooter drives through. */
const CORNERS = [
  [-3.6, -2.4],
  [-1.2, -2.4],
  [-1.2, 0],
  [1.2, 0],
  [1.2, 2.4],
  [3.6, 2.4],
].map(([x, z]) => new THREE.Vector3(x, 0.07, z));

function buildRoute() {
  const route = new THREE.CurvePath<THREE.Vector3>();
  const r = 0.38;
  let from = CORNERS[0];
  for (let i = 1; i < CORNERS.length - 1; i++) {
    const corner = CORNERS[i];
    const before = corner.clone().add(CORNERS[i - 1].clone().sub(corner).setLength(r));
    const after = corner.clone().add(CORNERS[i + 1].clone().sub(corner).setLength(r));
    route.add(new THREE.LineCurve3(from, before));
    route.add(new THREE.QuadraticBezierCurve3(before, corner, after));
    from = after;
  }
  route.add(new THREE.LineCurve3(from, CORNERS[CORNERS.length - 1]));
  return route;
}

type Building = { x: number; z: number; w: number; d: number; h: number };

function buildCity() {
  const random = seeded(19);
  const road = [...buildRoute().getSpacedPoints(60), SHOP, HOME];
  // Only low roofs between the road and the camera, so the scooter is never hidden
  const hidesRoad = (x: number, z: number) => road.some((p) => Math.abs(p.x - x) < 1.15 && z > p.z && z - p.z < 1.9);
  const buildings: Building[] = [];
  for (const cx of [-4.8, -2.4, 0, 2.4, 4.8]) {
    for (const cz of [-3.6, -1.2, 1.2, 3.6]) {
      for (const sx of [-0.45, 0.45]) {
        for (const sz of [-0.45, 0.45]) {
          const x = cx + sx;
          const z = cz + sz;
          if (Math.hypot(x - SHOP.x, z - SHOP.z) < 0.5 || Math.hypot(x - HOME.x, z - HOME.z) < 0.5) continue;
          // The skyline rises toward the back
          const tall = z > 1 ? 0.55 : z > -1.5 ? 1.05 : 1.7;
          buildings.push({ x, z, w: 0.62 + random() * 0.16, d: 0.62 + random() * 0.16, h: hidesRoad(x, z) ? 0.14 + random() * 0.16 : 0.3 + random() * tall });
        }
      }
    }
  }
  return buildings;
}

function Buildings() {
  const boxes = useRef<THREE.InstancedMesh>(null);
  const lights = useRef<THREE.InstancedMesh>(null);
  const { buildings, edges, windows } = useMemo(() => {
    const buildings = buildCity();
    const random = seeded(5);
    const lines: number[] = [];
    const windows: THREE.Vector3[] = [];
    for (const b of buildings) {
      const box = new THREE.EdgesGeometry(new THREE.BoxGeometry(b.w, b.h, b.d));
      const p = box.getAttribute("position");
      for (let i = 0; i < p.count; i++) lines.push(p.getX(i) + b.x, p.getY(i) + b.h / 2 + 0.05, p.getZ(i) + b.z);
      box.dispose();
      for (let y = 0.2; y < b.h - 0.1; y += 0.2) {
        for (const wx of [-0.18, 0, 0.18]) if (random() > 0.52) windows.push(new THREE.Vector3(b.x + wx, y + 0.05, b.z + b.d / 2 + 0.006));
      }
    }
    const edges = new THREE.BufferGeometry();
    edges.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
    return { buildings, edges, windows };
  }, []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    buildings.forEach((b, i) => boxes.current?.setMatrixAt(i, m.compose(new THREE.Vector3(b.x, b.h / 2 + 0.05, b.z), q, new THREE.Vector3(b.w, b.h, b.d))));
    windows.forEach((w, i) => lights.current?.setMatrixAt(i, m.makeTranslation(w.x, w.y, w.z)));
    if (boxes.current) boxes.current.instanceMatrix.needsUpdate = true;
    if (lights.current) lights.current.instanceMatrix.needsUpdate = true;
  }, [buildings, windows]);

  return (
    <>
      <instancedMesh ref={boxes} args={[undefined, undefined, buildings.length]} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial color="#3d7862" roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={lights} args={[undefined, undefined, windows.length]} frustumCulled={false}>
        <planeGeometry args={[0.075, 0.09]} />
        <meshBasicMaterial color="#ffcf7a" toneMapped={false} />
      </instancedMesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={CHALK} transparent opacity={0.55} />
      </lineSegments>
    </>
  );
}

function Board() {
  const streets = useMemo(() => {
    const lines: number[] = [];
    const dash = (x0: number, z0: number, x1: number, z1: number) => {
      const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.3);
      for (let i = 0; i < n; i += 2) {
        lines.push(x0 + ((x1 - x0) * i) / n, 0.058, z0 + ((z1 - z0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n, 0.058, z0 + ((z1 - z0) * (i + 1)) / n);
      }
    };
    for (const x of [-3.6, -1.2, 1.2, 3.6]) dash(x, -4.8, x, 4.8);
    for (const z of [-2.4, 0, 2.4]) dash(-6, z, 6, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
    return g;
  }, []);
  return (
    <>
      <RoundedBox args={[13, 0.26, 10.4]} radius={0.06} position={[0, -0.1, 0]} receiveShadow>
        <meshStandardMaterial color="#5a3a24" roughness={0.7} />
      </RoundedBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} receiveShadow>
        <planeGeometry args={[12.4, 9.8]} />
        <meshStandardMaterial color="#2b5646" roughness={0.95} />
      </mesh>
      <lineSegments geometry={streets}>
        <lineBasicMaterial color={CHALK} transparent opacity={0.35} />
      </lineSegments>
    </>
  );
}

function Pin({ position, color, groupRef }: { position: [number, number, number]; color: string; groupRef: (el: THREE.Group | null) => void }) {
  return (
    <group position={position}>
      <group ref={groupRef}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.19, 24, 20]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.23, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.145, 0.42, 24]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.5, 0.15]}>
          <sphereGeometry args={[0.075, 16, 12]} />
          <meshStandardMaterial color="#fff6ea" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function Shop() {
  return (
    <group position={[SHOP.x, 0.05, SHOP.z]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.6, 0.75]} />
        <meshStandardMaterial color="#f3ead8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.2, 0.38]}>
        <planeGeometry args={[0.55, 0.3]} />
        <meshBasicMaterial color="#ffd58a" toneMapped={false} />
      </mesh>
      {/* Striped awning */}
      {[-0.34, -0.17, 0, 0.17, 0.34].map((x, i) => (
        <mesh key={x} position={[x, 0.43, 0.5]} rotation={[0.55, 0, 0]} castShadow>
          <boxGeometry args={[0.17, 0.025, 0.34]} />
          <meshStandardMaterial color={i % 2 ? "#fff3e2" : RED} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function House({ glow }: { glow: RefObject<THREE.MeshBasicMaterial | null> }) {
  return (
    <group position={[HOME.x, 0.05, HOME.z]}>
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 0.48, 0.65]} />
        <meshStandardMaterial color="#e9dfc9" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.63, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.62, 0.36, 4]} />
        <meshStandardMaterial color="#8a4a34" roughness={0.9} />
      </mesh>
      {/* The door faces the street on the far side; the lit windows face us */}
      {[-0.19, 0.19].map((x) => (
        <mesh key={x} position={[x, 0.27, 0.33]}>
          <planeGeometry args={[0.17, 0.19]} />
          <meshBasicMaterial ref={x < 0 ? glow : undefined} color="#ffc665" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

const JACKET = "#c8322d";
const TROUSERS = "#26344a";
const CREAM = "#fff3e2";

function limb(points: [number, number, number][], radius: number) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.35), 20, radius, 12, false);
}

/** A courier in a full-face helmet, sitting on the scooter with both hands on the bars. */
function Rider() {
  const parts = useMemo(
    () => ({
      torso: new THREE.LatheGeometry(
        [[0, 0], [0.076, 0], [0.084, 0.04], [0.078, 0.1], [0.092, 0.19], [0.094, 0.235], [0.074, 0.272], [0.04, 0.29], [0, 0.292]].map(([r, y]) => new THREE.Vector2(r, y)),
        28,
      ),
      arms: [-1, 1].map((s) => limb([[s * 0.078, 0.555, -0.055], [s * 0.128, 0.49, 0.0], [s * 0.138, 0.44, 0.075], [s * 0.115, 0.436, 0.185]], 0.03)),
      legs: [-1, 1].map((s) => limb([[s * 0.045, 0.335, -0.14], [s * 0.07, 0.355, -0.02], [s * 0.076, 0.325, 0.085], [s * 0.066, 0.25, 0.105], [s * 0.06, 0.19, 0.09]], 0.037)),
      visor: new THREE.SphereGeometry(0.119, 32, 18, Math.PI / 2 - 1.05, 2.1, Math.PI * 0.36, Math.PI * 0.25),
    }),
    [],
  );
  useEffect(() => () => [parts.torso, parts.visor, ...parts.arms, ...parts.legs].forEach((g) => g.dispose()), [parts]);
  return (
    <group>
      {parts.legs.map((g, i) => (
        <mesh key={i} geometry={g} castShadow>
          <meshStandardMaterial color={TROUSERS} roughness={0.9} />
        </mesh>
      ))}
      {[-0.06, 0.06].map((x) => (
        <RoundedBox key={x} args={[0.062, 0.045, 0.125]} radius={0.02} position={[x, 0.177, 0.112]} castShadow>
          <meshStandardMaterial color={CREAM} roughness={0.6} />
        </RoundedBox>
      ))}
      <group position={[0, 0.315, -0.125]} rotation={[0.2, 0, 0]}>
        <mesh geometry={parts.torso} scale={[1, 1, 0.78]} castShadow>
          <meshStandardMaterial color={JACKET} roughness={0.7} />
        </mesh>
        {/* Reflective band */}
        <mesh position={[0, 0.115, 0]} scale={[1, 1, 0.78]}>
          <cylinderGeometry args={[0.086, 0.083, 0.03, 28, 1, true]} />
          <meshStandardMaterial color={CREAM} emissive={CREAM} emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
      </group>
      {parts.arms.map((g, i) => (
        <mesh key={i} geometry={g} castShadow>
          <meshStandardMaterial color={JACKET} roughness={0.7} />
        </mesh>
      ))}
      {[-0.115, 0.115].map((x) => (
        <mesh key={x} position={[x, 0.434, 0.19]} scale={[1.1, 0.9, 1]} castShadow>
          <sphereGeometry args={[0.034, 16, 12]} />
          <meshStandardMaterial color="#1d1d1f" roughness={0.7} />
        </mesh>
      ))}
      <group position={[0, 0.69, -0.03]} rotation={[0.06, 0, 0]}>
        <mesh scale={[0.95, 1.04, 1.06]} castShadow>
          <sphereGeometry args={[0.115, 32, 24]} />
          <meshStandardMaterial color={CREAM} roughness={0.25} />
        </mesh>
        <mesh geometry={parts.visor} scale={[0.95, 1.04, 1.06]}>
          <meshStandardMaterial color="#12181c" roughness={0.08} metalness={0.6} side={THREE.DoubleSide} />
        </mesh>
        {/* Racing stripe over the crown */}
        <mesh rotation={[0, Math.PI / 2, 0]} scale={[1.06, 1.04, 1]}>
          <torusGeometry args={[0.1135, 0.0065, 8, 40, Math.PI * 1.02]} />
          <meshStandardMaterial color={RED} roughness={0.35} />
        </mesh>
        <RoundedBox args={[0.1, 0.05, 0.05]} radius={0.02} position={[0, -0.075, 0.09]} castShadow>
          <meshStandardMaterial color={CREAM} roughness={0.25} />
        </RoundedBox>
      </group>
    </group>
  );
}

function Scooter({ wheels }: { wheels: RefObject<THREE.Group | null> }) {
  return (
    <group>
      <group ref={wheels}>
        {[-0.24, 0.27].map((z) => (
          <mesh key={z} position={[0, 0.09, z]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.07, 0.028, 10, 22]} />
            <meshStandardMaterial color="#161616" roughness={0.6} />
          </mesh>
        ))}
      </group>
      <RoundedBox args={[0.15, 0.05, 0.42]} radius={0.02} position={[0, 0.13, 0.03]} castShadow>
        <meshStandardMaterial color={RED} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.17, 0.17, 0.26]} radius={0.05} position={[0, 0.22, -0.18]} castShadow>
        <meshStandardMaterial color={RED} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.19, 0.3, 0.05]} radius={0.02} position={[0, 0.26, 0.24]} rotation={[-0.28, 0, 0]} castShadow>
        <meshStandardMaterial color={RED} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.43, 0.19]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0, 0.36, 0.27]}>
        <sphereGeometry args={[0.035, 14, 12]} />
        <meshBasicMaterial color="#fff0c4" toneMapped={false} />
      </mesh>
      {/* Delivery box */}
      <RoundedBox args={[0.27, 0.25, 0.25]} radius={0.025} position={[0, 0.45, -0.3]} castShadow>
        <meshStandardMaterial color="#fff3e2" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.45, -0.3]}>
        <boxGeometry args={[0.276, 0.07, 0.256]} />
        <meshStandardMaterial color={RED} roughness={0.6} />
      </mesh>
      <Rider />
    </group>
  );
}

const CONFETTI = 70;
const CONFETTI_COLORS = [RED, LAMP, "#7fc8a9", CHALK].map((c) => new THREE.Color(c));

function buildConfetti() {
  const random = seeded(77);
  return Array.from({ length: CONFETTI }, () => ({
    v: new THREE.Vector3((random() - 0.5) * 2.4, 2.2 + random() * 1.8, (random() - 0.5) * 2.4),
    spin: random() * 9,
  }));
}

type Shot = { pos: THREE.Vector3; look: THREE.Vector3 };
const shot = (p: [number, number, number], l: [number, number, number]): Shot => ({ pos: new THREE.Vector3(...p), look: new THREE.Vector3(...l) });
const SHOTS: Shot[] = [
  shot([0.4, 10.8, 14.6], [0.4, 0, 0.2]),
  shot([-2.7, 2.9, 1.3], [-4.1, 0.5, -3]),
  shot([5.2, 2.9, 7.4], [4.3, 0.55, 3]),
  shot([0.6, 8.4, 15.4], [0.5, 1.3, 0]),
  shot([-2.2, 2, 0.6], [-3.7, 0.5, -2.5]),
  shot([0, 0, 0], [0, 0, 0]), // follows the scooter
  shot([3.6, 2.1, 6.6], [3.9, 0.65, 2.7]),
];
const CHASE = new THREE.Vector3(1.4, 2.3, 3.3);
const PINS: [number, number, number][] = [
  [SHOP.x, 0.75, SHOP.z],
  [-2, 1.6, -3.2],
  [0.45, 1.8, -3.2],
  [2.8, 1.7, -3.2],
  [-2.8, 1.3, -0.8],
  [2.8, 1.35, -0.8],
  [5.2, 1.4, -1.6],
];

function City({ progress }: { progress: StorySceneProps["progress"] }) {
  const eased = useRef(0);
  const pins = useRef<(THREE.Group | null)[]>([]);
  const homePin = useRef<THREE.Group | null>(null);
  const arc = useRef<THREE.Group>(null);
  const scooter = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const trail = useRef<THREE.Mesh>(null);
  const houseGlow = useRef<THREE.MeshBasicMaterial>(null);
  const confetti = useRef<THREE.InstancedMesh>(null);
  const look = useRef(new THREE.Vector3());
  const fit = useFit(1.25);

  const route = useMemo(() => buildRoute(), []);
  const tube = useMemo(() => new THREE.TubeGeometry(route, 220, 0.035, 8, false), [route]);
  const guide = useMemo(() => new THREE.TubeGeometry(route, 220, 0.012, 6, false), [route]);
  const pieces = useMemo(() => buildConfetti(), []);
  const signal = useMemo(
    () => new THREE.QuadraticBezierCurve3(HOME.clone().setY(1.1), new THREE.Vector3(0, 6.2, 0), SHOP.clone().setY(1.1)),
    [],
  );
  const tmp = useRef({ a: new THREE.Vector3(), b: new THREE.Vector3(), m: new THREE.Matrix4(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3() });

  useEffect(
    () => () => {
      tube.dispose();
      guide.dispose();
    },
    [tube, guide],
  );
  useLayoutEffect(() => {
    for (let i = 0; i < CONFETTI; i++) confetti.current?.setColorAt(i, CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
  }, []);

  useFrame(({ clock, camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    eased.current = THREE.MathUtils.damp(eased.current, linearStage(progress.value, STEPS), 6, dt);
    const x = eased.current;
    const stage = restingStage(x);
    const { a, b, m, q, e, s } = tmp.current;

    // Restaurants to choose from; only the chosen one stays
    pins.current.forEach((pin, i) => {
      if (!pin) return;
      const size = i === 0 ? 1 - smooth((x - 4) / 0.6) * 0.99 : 1 - smooth((x - 0.35 - i * 0.05) / 0.4) * 0.999;
      pin.scale.setScalar(size * (i === 0 ? 1.15 : 1));
      pin.position.y = Math.abs(Math.sin(t * 2.2 + i * 0.7)) * 0.14;
      pin.rotation.y = t * 0.9 + i;
    });
    if (homePin.current) {
      homePin.current.scale.setScalar(0.001 + smooth((x - 1.4) / 0.5) * 1.1);
      homePin.current.position.y = Math.abs(Math.sin(t * 2.2)) * 0.14;
      homePin.current.rotation.y = t * 0.9;
    }

    // The order travels from the customer to the restaurant
    if (arc.current) {
      const on = presence(stage, 3);
      arc.current.visible = on > 0.02;
      arc.current.children.forEach((dot, i) => {
        signal.getPoint((t * 0.42 + i / 26) % 1, dot.position);
        dot.scale.setScalar(on * (0.5 + 0.5 * Math.sin(((t * 0.42 + i / 26) % 1) * Math.PI)));
      });
    }

    // The ride
    const ride = clamp01((x - 4.3) / 1.35);
    const arrived = smooth((x - 3.45) / 0.4);
    if (scooter.current) {
      route.getPoint(Math.min(0.999, ride), a);
      route.getTangent(Math.min(0.998, Math.max(0.001, ride)), b);
      const g = scooter.current;
      g.visible = arrived > 0.01;
      g.scale.setScalar(arrived * 1.25);
      const moving = ride > 0.01 && ride < 0.99 ? 1 : 0;
      g.position.set(a.x, a.y - 0.02 + (1 - arrived) * 1.4 + Math.abs(Math.sin(t * 16)) * 0.012 * moving, a.z);
      q.setFromRotationMatrix(m.lookAt(b, ORIGIN, UP));
      g.quaternion.slerp(q, 1 - Math.exp(-10 * dt));
      if (wheels.current) wheels.current.children.forEach((w) => (w.rotation.x = ride * 60));
    }
    if (trail.current) trail.current.geometry.setDrawRange(0, Math.floor(ride * 220) * 8 * 6);

    // Delivered
    const party = clamp01((x - 5.62) / 0.38);
    houseGlow.current?.color.setRGB(1 + party * 1.5, 0.78 + party, 0.4 + party * 0.3);
    if (confetti.current) {
      confetti.current.visible = party > 0.01 && party < 1.01;
      const time = party * 1.25;
      pieces.forEach((piece, i) => {
        a.set(HOME.x + piece.v.x * time, 0.7 + piece.v.y * time - 2 * time * time, HOME.z + piece.v.z * time);
        if (a.y < 0.08) a.y = 0.08;
        q.setFromEuler(e.set(piece.spin + time * 7, piece.spin * 2, time * 9 + piece.spin));
        confetti.current!.setMatrixAt(i, m.compose(a, q, s.setScalar(party > 0.01 ? 1 : 0)));
      });
      confetti.current.instanceMatrix.needsUpdate = true;
    }

    // Camera
    if (scooter.current) {
      SHOTS[5].look.copy(scooter.current.position).setY(0.45);
      SHOTS[5].pos.copy(scooter.current.position).add(CHASE);
    }
    const from = Math.min(STEPS - 2, Math.floor(stage));
    const f = stage - from;
    a.lerpVectors(SHOTS[from].look, SHOTS[from + 1].look, f);
    b.lerpVectors(SHOTS[from].pos, SHOTS[from + 1].pos, f);
    b.y += Math.sin(f * Math.PI) * 1.2;
    b.sub(a).multiplyScalar(fit).add(a);
    b.x += sceneState.pointerX * 0.45;
    b.y += -sceneState.pointerY * 0.25;
    const k = 1 - Math.exp(-7 * dt);
    if (look.current.lengthSq() === 0) {
      camera.position.copy(b);
      look.current.copy(a);
    }
    camera.position.lerp(b, k);
    look.current.lerp(a, k);
    camera.lookAt(look.current);
  });

  return (
    <>
      <Board />
      <Buildings />
      <Shop />
      <House glow={houseGlow} />
      {PINS.map((p, i) => (
        <Pin
          key={i}
          position={p}
          color={RED}
          groupRef={(el) => {
            pins.current[i] = el;
          }}
        />
      ))}
      <Pin
        position={[HOME.x, 0.95, HOME.z]}
        color={LAMP}
        groupRef={(el) => {
          homePin.current = el;
        }}
      />
      <group ref={arc} visible={false}>
        {Array.from({ length: 26 }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshBasicMaterial color={LAMP} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <mesh geometry={guide}>
        <meshBasicMaterial color={CHALK} transparent opacity={0.35} />
      </mesh>
      <mesh ref={trail} geometry={tube}>
        <meshBasicMaterial color={RED} toneMapped={false} />
      </mesh>
      <group ref={scooter} visible={false}>
        <Scooter wheels={wheels} />
      </group>
      <instancedMesh ref={confetti} args={[undefined, undefined, CONFETTI]} frustumCulled={false} visible={false}>
        <planeGeometry args={[0.07, 0.1]} />
        <meshBasicMaterial side={THREE.DoubleSide} />
      </instancedMesh>
    </>
  );
}

const ORIGIN = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export default function CityScene({ progress, rtl }: StorySceneProps) {
  return (
    <SceneCanvas rtl={rtl} shadows position={[0.4, 10.8, 14.6]}>
      <ambientLight intensity={1.05} color="#a9c9bb" />
      <hemisphereLight args={["#5b8f7c", "#2a1c12", 1.1]} />
      <directionalLight
        position={[-5, 9, 6]}
        intensity={2.4}
        color="#ffdca6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0006}
      />
      <City progress={progress} />
    </SceneCanvas>
  );
}
