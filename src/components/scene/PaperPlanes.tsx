"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** A folded dart: two wings and a keel. */
function planeGeometry() {
  const nose = [0, 0, 0.5];
  const left = [-0.3, 0.07, -0.42];
  const right = [0.3, 0.07, -0.42];
  const fold = [0, 0, -0.42];
  const keel = [0, -0.14, -0.4];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([nose, fold, left, nose, right, fold, nose, keel, fold].flat(), 3));
  g.computeVertexNormals();
  return g;
}

const LOOPS = [
  [
    [-5, 3.2, 1.5],
    [-1, 3.9, -0.6],
    [3.4, 3.3, 0.6],
    [5.6, 2.8, 3.2],
    [1.2, 3.1, 5],
    [-4, 2.7, 4.2],
  ],
  [
    [4.6, 2.5, 3.4],
    [0.6, 2.7, 1.6],
    [-3.6, 3.6, -0.2],
    [-6, 3, 2],
    [-2, 2.4, 4.4],
    [3, 3.4, 5.2],
  ],
].map((points) => new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true));

type Throw = { start: number; curve: THREE.QuadraticBezierCurve3 | null };
const POOL = 5;
const FLIGHT = 2.6;

/** Planes drifting through the hall, plus the ones thrown when the visitor clicks. */
export function PaperPlanes({ from, onThrow }: { from: [number, number, number]; onThrow: () => void }) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => planeGeometry(), []);
  const thrown = useRef<Throw[]>(Array.from({ length: POOL }, () => ({ start: -99, curve: null })));
  const pending = useRef<THREE.Vector2 | null>(null);
  const tmp = useRef({ a: new THREE.Vector3(), b: new THREE.Vector3(), ray: new THREE.Raycaster() });

  useEffect(() => {
    const click = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#top") || target.closest("a, button")) return;
      pending.current = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointerdown", click);
    return () => window.removeEventListener("pointerdown", click);
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock, camera }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const { a, b, ray } = tmp.current;

    if (pending.current) {
      // Thrown toward the place that was clicked, passing close to the viewer
      ray.setFromCamera(pending.current, camera);
      const goal = ray.ray.at(0.9, new THREE.Vector3());
      const start = new THREE.Vector3(...from);
      const middle = start.clone().lerp(goal, 0.45);
      middle.y += 1.3;
      const free = thrown.current.reduce((best, x) => (x.start < best.start ? x : best));
      free.start = t;
      free.curve = new THREE.QuadraticBezierCurve3(start, middle, goal);
      pending.current = null;
      onThrow();
    }

    g.children.forEach((plane, i) => {
      if (i < LOOPS.length) {
        const k = (t * (0.028 + i * 0.006) + i * 0.4) % 1;
        LOOPS[i].getPointAt(k, a);
        LOOPS[i].getPointAt((k + 0.012) % 1, b);
        plane.position.copy(a);
        plane.lookAt(b);
        plane.rotateZ(Math.sin(t * 0.9 + i * 2) * 0.35);
        return;
      }
      const toss = thrown.current[i - LOOPS.length];
      const k = (t - toss.start) / FLIGHT;
      plane.visible = !!toss.curve && k >= 0 && k < 1;
      if (!plane.visible || !toss.curve) return;
      const eased = 1 - Math.pow(1 - k, 1.6);
      toss.curve.getPoint(eased, a);
      toss.curve.getPoint(Math.min(1, eased + 0.02), b);
      plane.position.copy(a);
      plane.lookAt(b);
      plane.rotateZ(Math.sin(k * 9) * 0.5);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: LOOPS.length + POOL }, (_, i) => (
        <mesh key={i} geometry={geometry} scale={0.42} castShadow>
          <meshStandardMaterial color="#f4eedf" emissive="#f4eedf" emissiveIntensity={0.14} roughness={0.9} side={THREE.DoubleSide} flatShading />
        </mesh>
      ))}
    </group>
  );
}
