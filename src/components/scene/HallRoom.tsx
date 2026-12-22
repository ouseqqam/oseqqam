"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const WOOD = "#4a2f1d";
const WOOD_DARK = "#2e1c11";

const windowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

/** Lamplight on the bench: brightest in the middle, gone at the rim. */
const poolFragment = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    gl_FragColor = vec4(1.0, 0.68, 0.32, pow(max(0.0, 1.0 - d), 1.8) * 0.5);
  }
`;

/** Night sky, stars, a moon and a skyline with a few lights still on. */
const windowFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uMoon;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec3 sky = mix(vec3(0.05, 0.11, 0.14), vec3(0.015, 0.03, 0.06), vUv.y);
    vec2 cell = floor(vUv * vec2(26.0, 60.0));
    float star = step(0.965, hash(cell));
    vec2 inside = fract(vUv * vec2(26.0, 60.0)) - 0.5;
    sky += star * smoothstep(0.32, 0.0, length(inside)) * (0.55 + 0.45 * sin(uTime * 1.6 + hash(cell + 3.0) * 20.0));
    if (uMoon > 0.5) {
      vec2 m = (vUv - vec2(0.56, 0.72)) * vec2(1.0, 2.3);
      float d = length(m);
      float disc = smoothstep(0.17, 0.155, d) * (0.86 + 0.14 * hash(floor(vUv * 34.0)));
      sky += vec3(1.0, 0.94, 0.8) * disc * 1.9 + vec3(0.45, 0.5, 0.5) * exp(-d * 5.0) * 0.55;
    }
    float column = floor(vUv.x * 11.0 + uMoon * 5.0);
    float height = 0.1 + hash(vec2(column, 4.0)) * 0.2;
    if (vUv.y < height) {
      sky = vec3(0.012, 0.022, 0.022);
      vec2 lit = floor(vUv * vec2(44.0, 78.0));
      sky += vec3(1.0, 0.7, 0.3) * step(0.86, hash(lit)) * step(0.3, fract(vUv.x * 44.0)) * step(0.4, fract(vUv.y * 78.0)) * 0.9;
    }
    gl_FragColor = vec4(sky, 1.0);
  }
`;

const WIN_W = 1.5;
const WIN_H = 3.3;

function HallWindow({ x, moon }: { x: number; moon: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMoon: { value: moon ? 1 : 0 } }), [moon]);
  const { glass, frame } = useMemo(() => {
    const arch = (w: number, h: number) => {
      const s = new THREE.Shape();
      s.moveTo(-w / 2, 0);
      s.lineTo(w / 2, 0);
      s.lineTo(w / 2, h - w / 2);
      s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false);
      s.closePath();
      return s;
    };
    const glass = new THREE.ShapeGeometry(arch(WIN_W, WIN_H), 24);
    const uv = glass.getAttribute("uv");
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / WIN_W + 0.5, uv.getY(i) / WIN_H);
    const outer = arch(WIN_W + 0.26, WIN_H + 0.13);
    outer.holes.push(arch(WIN_W, WIN_H));
    const frame = new THREE.ExtrudeGeometry(outer, { depth: 0.12, bevelEnabled: false, curveSegments: 24 });
    return { glass, frame };
  }, []);
  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta;
  });
  return (
    <group position={[x, 0.85, -2.17]}>
      <mesh geometry={glass}>
        <shaderMaterial ref={material} uniforms={uniforms} vertexShader={windowVertex} fragmentShader={windowFragment} />
      </mesh>
      <mesh geometry={frame} castShadow>
        <meshStandardMaterial color={WOOD} roughness={0.8} />
      </mesh>
      <mesh position={[0, WIN_H / 2, 0.03]}>
        <boxGeometry args={[0.05, WIN_H, 0.05]} />
        <meshStandardMaterial color={WOOD} roughness={0.8} />
      </mesh>
      {[0.85, 1.7, 2.55].map((y) => (
        <mesh key={y} position={[0, y, 0.03]}>
          <boxGeometry args={[WIN_W, 0.04, 0.05]} />
          <meshStandardMaterial color={WOOD} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0.14]}>
        <boxGeometry args={[WIN_W + 0.5, 0.1, 0.32]} />
        <meshStandardMaterial color={WOOD} roughness={0.8} />
      </mesh>
    </group>
  );
}

/** A tall arched window beside the board. The other side of the wall stays quiet: the name is written over it. */
export function Windows({ side }: { side: 1 | -1 }) {
  return (
    <>
      <HallWindow x={5.25 * side} moon />
      <pointLight position={[5, 3, -0.6]} intensity={7} distance={5} decay={1.5} color="#9fc4d8" />
      <pointLight position={[-5, 3, -0.6]} intensity={5} distance={5} decay={1.5} color="#9fc4d8" />
    </>
  );
}

/** Glass globes hanging over the hall. */
export function Pendants() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((lamp, i) => {
      lamp.rotation.z = Math.sin(clock.elapsedTime * 0.7 + i * 1.4) * 0.018;
    });
  });
  return (
    <group ref={group}>
      {[-4.4, 0, 4.4].map((x) => (
        <group key={x} position={[x, 7, 0.9]}>
          <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.9, 6]} />
            <meshStandardMaterial color="#0c0c0c" />
          </mesh>
          <mesh position={[0, -1.92, 0]}>
            <cylinderGeometry args={[0.05, 0.09, 0.1, 18]} />
            <meshStandardMaterial color="#8a6a2e" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, -2.1, 0]}>
            <sphereGeometry args={[0.17, 24, 18]} />
            <meshStandardMaterial color="#ffe2ae" emissive="#ffc978" emissiveIntensity={1.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BenchLamp({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0.78, z]}>
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.07, 0.08, 0.03, 20]} />
        <meshStandardMaterial color="#8a6a2e" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.24, 8]} />
        <meshStandardMaterial color="#8a6a2e" metalness={0.8} roughness={0.35} />
      </mesh>
      {/* Green banker's shade with the warm tube under it */}
      <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.045, 0.17, 6, 16]} />
        <meshStandardMaterial color="#1f7a55" emissive="#1f9a66" emissiveIntensity={0.28} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.215, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.18, 10]} />
        <meshBasicMaterial color="#ffd58c" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.006, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.42, 28]} />
        <shaderMaterial vertexShader={windowVertex} fragmentShader={poolFragment} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Rows of student benches with an aisle in the middle, seen from the back of the hall. */
export function Benches({ side: free }: { side: 1 | -1 }) {
  return (
    <>
      {[3, 4.5, 6].map((z, row) =>
        ([-1, 1] as const).map((side) => (
          <group key={`${z}-${side}`}>
            <RoundedBox args={[3.9, 0.06, 0.5]} radius={0.015} position={[side * 2.95, 0.75, z]} castShadow receiveShadow>
              <meshStandardMaterial color={WOOD} roughness={0.55} />
            </RoundedBox>
            <mesh position={[side * 2.95, 0.38, z - 0.2]}>
              <boxGeometry args={[3.8, 0.72, 0.04]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
            </mesh>
            {/* Lamps only where no text passes in front of them */}
            {side === free && [1.75, 3.6].map((x, i) => (
              <BenchLamp key={x} x={side * (x + (row % 2) * 0.45)} z={z - 0.05 + i * 0.04} />
            ))}
            {/* An open notebook left by a student */}
            <group position={[side * (2.6 + row * 0.35), 0.79, z + 0.03]} rotation={[0, side * 0.2 + row, 0]}>
              {[-1, 1].map((page) => (
                <mesh key={page} position={[page * 0.095, 0.006, 0]} rotation={[-Math.PI / 2, page * 0.08, 0]}>
                  <planeGeometry args={[0.18, 0.25]} />
                  <meshStandardMaterial color="#efe7d6" roughness={0.95} side={THREE.DoubleSide} />
                </mesh>
              ))}
            </group>
          </group>
        )),
      )}
    </>
  );
}
