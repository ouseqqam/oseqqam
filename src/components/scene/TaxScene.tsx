"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { sceneState } from "@/lib/gsap";
import { clamp01, linearStage, presence, restingStage, seeded, smooth } from "@/lib/scene";
import { SceneCanvas, useFit } from "./SceneCanvas";
import type { StorySceneProps } from "./ScrollStory";

/** The life of a tax rule: a law book becomes a decision tree, three calculators, test receipts and a website. */

const STEPS = 5;
const PAPER = "#f1e9d8";
const INK = "#3f382c";
const LAMP = "#f2b54a";
const GREEN = "#2f6b55";
const RED = "#d64933";
const BODIES = ["#d99a35", "#3f8f74", "#c9503f"];

function paint(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function lines(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, count: number, gap: number, seed: number) {
  const random = seeded(seed);
  ctx.fillStyle = "#a89c82";
  for (let i = 0; i < count; i++) ctx.fillRect(x, y + i * gap, w * (i === count - 1 ? 0.55 : 0.86 + random() * 0.14), 6);
}

/** A page of law: article marks, paragraphs and one passage underlined in red. */
const pageTexture = (seed: number, font: string) =>
  paint(512, 700, (ctx) => {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, 512, 700);
    for (let block = 0; block < 3; block++) {
      const y = 62 + block * 212;
      ctx.fillStyle = block === 1 ? RED : GREEN;
      ctx.font = `700 44px ${font}`;
      ctx.fillText("§", 52, y + 30);
      ctx.fillStyle = INK;
      ctx.fillRect(96, y + 4, 150 + ((seed * 37 + block * 53) % 90), 15);
      lines(ctx, 52, y + 52, 408, 6, 20, seed + block);
    }
    ctx.strokeStyle = RED;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(52, 402);
    ctx.bezierCurveTo(160, 394, 300, 410, 440, 400);
    ctx.stroke();
  });

const GLYPHS = ["§", "%", "=", "+", "0", "2", "5", "7", "×", "÷", "DH", "≤"];
const GLYPH_COUNT = 54;

/** Where every sign flies, from the page to the calculators. */
function buildSigns() {
  const random = seeded(12);
  return Array.from({ length: GLYPH_COUNT }, (_, i) => ({
    turn: random() * Math.PI * 2,
    speed: 0.12 + random() * 0.14,
    lift: random(),
    radius: 0.35 + random() * 1.5,
    node: i % NODES.length,
    calculator: i % 3,
    size: 0.16 + random() * 0.15,
    wobble: random() * 6,
  }));
}

/** The decision tree: a question, two answers, four results. */
const NODES: { p: [number, number, number]; text: string; color: string; from?: number }[] = [
  { p: [0, 1.65, 0], text: "?", color: LAMP },
  { p: [-1.25, 0.35, 0.1], text: "✓", color: "#7fc8a9", from: 0 },
  { p: [1.25, 0.35, 0.1], text: "✕", color: "#e8705f", from: 0 },
  { p: [-1.95, -1.1, 0.3], text: "%", color: PAPER, from: 1 },
  { p: [-0.65, -1.1, 0.3], text: "=", color: PAPER, from: 1 },
  { p: [0.65, -1.1, 0.3], text: "≤", color: PAPER, from: 2 },
  { p: [1.95, -1.1, 0.3], text: "0", color: PAPER, from: 2 },
];

function Book({ groupRef, pages, font }: { groupRef: RefObject<THREE.Group | null>; pages: RefObject<THREE.Group | null>; font: string }) {
  const [left, right, sheet] = useMemo(() => [pageTexture(3, font), pageTexture(8, font), pageTexture(14, font)], [font]);
  const leaf = useMemo(() => {
    // Hinged on the spine and a little curved, like real paper
    const g = new THREE.PlaneGeometry(1.62, 2.24, 14, 1);
    g.rotateX(-Math.PI / 2);
    g.translate(0.81, 0, 0);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) p.setY(i, Math.sin((p.getX(i) / 1.62) * Math.PI) * 0.12);
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(
    () => () => {
      [left, right, sheet].forEach((t) => t.dispose());
      leaf.dispose();
    },
    [left, right, sheet, leaf],
  );
  return (
    <group ref={groupRef}>
      {([-1, 1] as const).map((side) => (
        <group key={side} rotation={[0, 0, side * 0.07]}>
          <RoundedBox args={[1.82, 0.07, 2.5]} radius={0.03} position={[side * 0.92, -0.13, 0]} castShadow>
            <meshStandardMaterial color="#7a2a20" roughness={0.65} />
          </RoundedBox>
          <mesh position={[side * 0.84, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.66, 0.2, 2.28]} />
            <meshStandardMaterial color="#ddd2ba" roughness={0.95} />
          </mesh>
          <mesh position={[side * 0.84, 0.102, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[1.64, 2.26]} />
            <meshStandardMaterial map={side < 0 ? left : right} roughness={0.95} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 2.5, 14]} />
        <meshStandardMaterial color="#5e1f18" roughness={0.6} />
      </mesh>
      <group ref={pages} position={[0, 0.11, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} geometry={leaf} castShadow>
            <meshStandardMaterial map={sheet} side={THREE.DoubleSide} roughness={0.95} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Tree({ nodes, links, font }: { nodes: RefObject<THREE.Group | null>; links: RefObject<THREE.Group | null>; font: string }) {
  const faces = useMemo(
    () =>
      NODES.map((n) =>
        paint(256, 180, (ctx) => {
          ctx.fillStyle = n.color;
          ctx.fillRect(0, 0, 256, 180);
          ctx.fillStyle = "#24201a";
          ctx.font = `700 112px ${font}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.text, 128, 98);
        }),
      ),
    [font],
  );
  const tubes = useMemo(
    () =>
      NODES.filter((n) => n.from !== undefined).map((n) => {
        const a = new THREE.Vector3(...NODES[n.from!].p);
        const b = new THREE.Vector3(...n.p);
        const middle = (a.y + b.y) / 2;
        return new THREE.TubeGeometry(new THREE.CubicBezierCurve3(a, new THREE.Vector3(a.x, middle, a.z), new THREE.Vector3(b.x, middle, b.z), b), 40, 0.022, 8);
      }),
    [],
  );
  useEffect(() => () => faces.forEach((t) => t.dispose()), [faces]);
  useEffect(() => () => tubes.forEach((t) => t.dispose()), [tubes]);
  return (
    <>
      <group ref={links}>
        {tubes.map((g, i) => (
          <mesh key={i} geometry={g}>
            <meshBasicMaterial color="#ece8dc" />
          </mesh>
        ))}
      </group>
      <group ref={nodes}>
        {NODES.map((n, i) => (
          <group key={i} position={n.p}>
            <RoundedBox args={[1, 0.72, 0.12]} radius={0.055} castShadow>
              <meshStandardMaterial color={n.color} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0, 0.062]}>
              <planeGeometry args={[0.86, 0.6]} />
              <meshStandardMaterial map={faces[i]} roughness={0.7} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

const KEY_COLS = 4;
const KEY_ROWS = 4;
const KEYS = KEY_COLS * KEY_ROWS;
const KEY_SIGNS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "%", "="];
const keyX = (i: number) => ((i % KEY_COLS) - 1.5) * 0.285;
const keyY = (i: number) => 0.2 - Math.floor(i / KEY_COLS) * 0.27;

function receiptTexture(font: string) {
  return paint(300, 520, (ctx) => {
    ctx.fillStyle = "#fbf6ea";
    ctx.fillRect(0, 0, 300, 520);
    for (let i = 0; i < 6; i++) {
      const y = 62 + i * 76;
      ctx.fillStyle = INK;
      ctx.font = `600 26px ${font}`;
      ctx.fillText(`#${i + 1}`, 26, y + 9);
      ctx.fillStyle = "#b9ad93";
      ctx.fillRect(78, y - 8, 96 + ((i * 41) % 44), 9);
      ctx.fillRect(78, y + 8, 66 + ((i * 29) % 40), 7);
      ctx.strokeStyle = "#1f9a66";
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(232, y + 1);
      ctx.lineTo(246, y + 15);
      ctx.lineTo(272, y - 16);
      ctx.stroke();
    }
  });
}

type CalculatorProps = {
  label: string;
  color: string;
  font: string;
  rtl: boolean;
  groupRef: (el: THREE.Group | null) => void;
  keysRef: (el: THREE.InstancedMesh | null) => void;
  receiptRef: (el: THREE.Mesh | null) => void;
};

function Calculator({ label, color, font, rtl, groupRef, keysRef, receiptRef }: CalculatorProps) {
  const keyGeometry = useMemo(() => new RoundedBoxGeometry(0.235, 0.215, 0.1, 3, 0.035), []);
  const { screen, signs, receipt } = useMemo(
    () => ({
      screen: paint(420, 170, (ctx) => {
        ctx.fillStyle = "#13241e";
        ctx.fillRect(0, 0, 420, 170);
        ctx.fillStyle = "#c6f2dc";
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.direction = rtl ? "rtl" : "ltr";
        ctx.font = `700 76px ${font}`;
        ctx.fillText(label, 210, 90);
      }),
      signs: paint(480, 460, (ctx) => {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 52px ${font}`;
        KEY_SIGNS.forEach((sign, i) => {
          ctx.fillStyle = i === KEYS - 1 ? "#fff6ea" : i % KEY_COLS === 3 ? RED : INK;
          ctx.fillText(sign, (i % KEY_COLS) * 120 + 60, Math.floor(i / KEY_COLS) * 115 + 60);
        });
      }),
      receipt: receiptTexture(font),
    }),
    [label, font, rtl],
  );
  const paper = useMemo(() => new THREE.PlaneGeometry(0.92, 1.6).translate(0, 0.8, 0), []);
  useEffect(
    () => () => {
      [screen, signs, receipt].forEach((t) => t.dispose());
    },
    [screen, signs, receipt],
  );
  useEffect(
    () => () => {
      keyGeometry.dispose();
      paper.dispose();
    },
    [keyGeometry, paper],
  );
  return (
    <group ref={groupRef}>
      <mesh ref={receiptRef} geometry={paper} position={[0, 0.98, -0.02]} rotation={[-0.1, 0, 0]} castShadow>
        <meshStandardMaterial map={receipt} side={THREE.DoubleSide} roughness={0.95} />
      </mesh>
      <RoundedBox args={[1.36, 2.06, 0.24]} radius={0.1} smoothness={6} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.42} />
      </RoundedBox>
      <RoundedBox args={[1.14, 0.52, 0.05]} radius={0.02} position={[0, 0.68, 0.115]}>
        <meshStandardMaterial color="#0c1512" roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.68, 0.142]}>
        <planeGeometry args={[1.06, 0.43]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <instancedMesh ref={keysRef} args={[keyGeometry, undefined, KEYS]} castShadow frustumCulled={false}>
        <meshStandardMaterial roughness={0.5} />
      </instancedMesh>
      <mesh position={[0, -0.205, 0.196]}>
        <planeGeometry args={[1.14, 1.08]} />
        <meshBasicMaterial map={signs} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

const WINDOW_W = 5.7;
const WINDOW_H = 3.7;

function Website({ groupRef, font }: { groupRef: RefObject<THREE.Group | null>; font: string }) {
  const texture = useMemo(
    () =>
      paint(1140, 740, (ctx) => {
        ctx.fillStyle = "#f6f1e4";
        ctx.fillRect(0, 0, 1140, 740);
        ctx.fillStyle = "#26352f";
        ctx.fillRect(0, 0, 1140, 84);
        [RED, LAMP, "#7fc8a9"].forEach((c, i) => {
          ctx.fillStyle = c;
          ctx.beginPath();
          ctx.arc(44 + i * 34, 42, 11, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = "#101a16";
        ctx.beginPath();
        ctx.roundRect(170, 18, 700, 48, 24);
        ctx.fill();
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ece8dc";
        ctx.font = `600 27px ${font}`;
        ctx.fillText("audinex.ma", 206, 44);
        ctx.fillStyle = LAMP;
        ctx.beginPath();
        ctx.roundRect(930, 20, 78, 44, 22);
        ctx.fill();
        ctx.fillStyle = "#24201a";
        ctx.textAlign = "center";
        ctx.fillText("FR", 969, 44);
        ctx.fillStyle = "#ece8dc";
        ctx.fillText("EN", 1054, 44);
        ctx.fillStyle = "#e6dcc4";
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.roundRect(58 + i * 350, 140, 324, 540, 26);
          ctx.fill();
        }
      }),
    [font],
  );
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group ref={groupRef}>
      <RoundedBox args={[WINDOW_W + 0.14, WINDOW_H + 0.14, 0.14]} radius={0.07} castShadow receiveShadow>
        <meshStandardMaterial color="#1c2924" roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.073]} receiveShadow>
        <planeGeometry args={[WINDOW_W, WINDOW_H]} />
        <meshStandardMaterial map={texture} roughness={0.8} />
      </mesh>
    </group>
  );
}

const KEY_COLOR = new THREE.Color("#fbf3e2");
const EQUALS_COLOR = new THREE.Color(RED);

function Story({ progress, env, rtl, labels }: { progress: StorySceneProps["progress"]; env: StorySceneProps["env"]; rtl: boolean; labels: string[] }) {
  const font = env.bodyFont;
  const eased = useRef(0);
  const book = useRef<THREE.Group>(null);
  const pages = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.Group>(null);
  const links = useRef<THREE.Group>(null);
  const signs = useRef<THREE.Group>(null);
  const site = useRef<THREE.Group>(null);
  const world = useRef<THREE.Group>(null);
  const calculators = useRef<(THREE.Group | null)[]>([]);
  const keys = useRef<(THREE.InstancedMesh | null)[]>([]);
  const receipts = useRef<(THREE.Mesh | null)[]>([]);
  const fit = useFit(1.25);

  const flight = useMemo(() => buildSigns(), []);
  const glyphs = useMemo(
    () =>
      GLYPHS.map((g, i) =>
        paint(128, 128, (ctx) => {
          ctx.fillStyle = [LAMP, "#ece8dc", "#7fc8a9"][i % 3];
          ctx.font = `700 ${g.length > 1 ? 62 : 96}px ${font}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(g, 64, 70);
        }),
      ),
    [font],
  );
  const tmp = useRef({ a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), m: new THREE.Matrix4() });
  useEffect(() => () => glyphs.forEach((t) => t.dispose()), [glyphs]);
  useLayoutEffect(() => {
    keys.current.forEach((mesh) => {
      for (let i = 0; i < KEYS; i++) mesh?.setColorAt(i, i === KEYS - 1 ? EQUALS_COLOR : KEY_COLOR);
      if (mesh?.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
  }, []);

  useFrame(({ clock, camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    eased.current = THREE.MathUtils.damp(eased.current, restingStage(linearStage(progress.value, STEPS)), 6, dt);
    const x = eased.current;
    const { a, b, c, m } = tmp.current;

    // 1. The book: pages turn while it is read, then it sinks away
    if (book.current && pages.current) {
      const gone = smooth(x);
      book.current.visible = gone < 0.99;
      book.current.position.set(0, -0.55 - gone * 4.2, 0);
      book.current.rotation.set(0.72 + gone * 0.5, Math.sin(t * 0.4) * 0.08 - 0.12, 0);
      pages.current.children.forEach((page, i) => {
        const turn = (t * 0.16 + i / 4) % 1;
        page.rotation.z = smooth(clamp01((turn - 0.15) / 0.5)) * Math.PI;
        page.position.y = 0.012 * i;
        page.visible = turn > 0.15 && turn < 0.65;
      });
    }

    // 2. The decision tree
    const tree = presence(x, 1);
    if (nodes.current && links.current) {
      nodes.current.visible = links.current.visible = tree > 0.02;
      nodes.current.children.forEach((node, i) => {
        const k = smooth(clamp01(tree * 1.9 - i * 0.12));
        node.scale.setScalar(Math.max(0.001, k));
        node.rotation.y = (1 - k) * 2.6 + Math.sin(t * 0.8 + i) * 0.08;
        node.position.y = NODES[i].p[1] + Math.sin(t * 1.1 + i * 0.9) * 0.035;
      });
      links.current.children.forEach((link, i) => {
        const g = (link as THREE.Mesh).geometry;
        g.setDrawRange(0, Math.floor(clamp01(tree * 1.8 - 0.3 - i * 0.08) * 40) * 8 * 6);
      });
    }

    // 3 to 5. Calculators, receipts, website
    const built = smooth(x - 1);
    const tested = clamp01(presence(x, 3) * 1.35);
    const online = smooth(x - 3);
    calculators.current.forEach((calculator, i) => {
      if (!calculator) return;
      const side = i - 1;
      const order = smooth(clamp01(built * 1.6 - i * 0.2));
      calculator.visible = order > 0.01;
      a.set(side * 1.72, -0.15 - Math.abs(side) * 0.05 - tested * 0.45, side === 0 ? 0.5 : 0);
      a.y += Math.sin(t * 0.9 + i * 1.7) * 0.05 * (1 - online) - (1 - order) * 4;
      b.set(side * 1.75, -0.23, -0.72);
      calculator.position.lerpVectors(a, b, online);
      calculator.rotation.set(-0.06 * (1 - online), (-side * 0.26 + (1 - order) * 3) * (1 - online), side * -0.03 * (1 - online));
      calculator.scale.setScalar(1 - online * 0.02);

      const mesh = keys.current[i];
      if (mesh) {
        // Typing: a different key goes down several times a second
        const pressed = Math.floor(t * 3.2 + i * 5) * 7;
        const depth = Math.sin(((t * 3.2 + i * 5) % 1) * Math.PI) * 0.045;
        for (let k = 0; k < KEYS; k++) {
          mesh.setMatrixAt(k, m.makeTranslation(keyX(k), keyY(k), 0.14 - (k === pressed % KEYS ? depth : 0)));
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
      const receipt = receipts.current[i];
      if (receipt) {
        const out = smooth(clamp01(tested * 1.5 - i * 0.22)) * (1 - online);
        receipt.visible = out > 0.02;
        receipt.scale.y = Math.max(0.001, out);
        const map = (receipt.material as THREE.MeshStandardMaterial).map;
        if (map) {
          map.repeat.y = out;
          map.offset.y = 1 - out;
        }
      }
    });
    if (site.current) {
      site.current.visible = online > 0.01;
      site.current.position.set(0, 0.02 - (1 - online) * 4.6, -0.95);
      site.current.rotation.x = (1 - online) * -0.7;
    }

    // Signs rise from the page, circle the tree, then fall into the calculators
    signs.current?.children.forEach((sign, i) => {
      const f = flight[i];
      const rise = (t * f.speed + f.lift) % 1;
      const angle = f.turn + t * 0.35;
      a.set(Math.cos(angle) * f.radius * (0.35 + rise * 0.9), -0.4 + rise * 3, Math.sin(angle) * f.radius * 0.6);
      const node = NODES[f.node].p;
      b.set(node[0] + Math.cos(angle * 1.6) * 0.72, node[1] + Math.sin(angle * 1.6) * 0.56, node[2] + 0.25);
      c.set((f.calculator - 1) * 1.72, 1.9 - rise * 2.2, 0.35);
      if (x < 1) a.lerp(b, smooth(x));
      else a.lerpVectors(b, c, smooth((x - 1) / 0.8));
      sign.position.copy(a);
      const shown = x < 1 ? THREE.MathUtils.lerp(Math.sin(rise * Math.PI), 0.62, x) : 0.62 * (1 - smooth((x - 1.35) / 0.55));
      sign.scale.setScalar(Math.max(0.001, shown * f.size * 1.7));
      sign.rotation.z = Math.sin(t + f.wobble) * 0.3;
      sign.visible = shown > 0.01;
    });

    if (world.current) {
      world.current.rotation.y = sceneState.pointerX * 0.14;
      world.current.rotation.x = sceneState.pointerY * 0.06;
    }
    camera.position.z = 8.6 * fit;
  });

  return (
    <group ref={world}>
      <Book groupRef={book} pages={pages} font={font} />
      <Tree nodes={nodes} links={links} font={font} />
      {labels.map((label, i) => (
        <Calculator
          key={label}
          label={label}
          color={BODIES[i % BODIES.length]}
          font={font}
          rtl={rtl}
          groupRef={(el) => {
            calculators.current[i] = el;
          }}
          keysRef={(el) => {
            keys.current[i] = el;
          }}
          receiptRef={(el) => {
            receipts.current[i] = el;
          }}
        />
      ))}
      <Website groupRef={site} font={font} />
      <group ref={signs}>
        {flight.map((_, i) => (
          <mesh key={i}>
            <planeGeometry />
            <meshBasicMaterial map={glyphs[i % glyphs.length]} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function TaxScene({ progress, rtl, env, labels }: StorySceneProps & { labels: string[] }) {
  return (
    <SceneCanvas rtl={rtl} shadows position={[0, 0, 8.6]}>
      <ambientLight intensity={0.85} color="#dfe9e2" />
      <hemisphereLight args={["#8fb5a4", "#1a120c", 0.6]} />
      <directionalLight
        position={[3, 5, 6]}
        intensity={2.3}
        color="#ffe3b8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0008}
      />
      <Story progress={progress} env={env} rtl={rtl} labels={labels} />
    </SceneCanvas>
  );
}
