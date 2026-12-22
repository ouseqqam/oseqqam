"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Moves the picture toward the free side of the screen: away from the step list on
 * large screens, and up above it on small ones.
 */
function ViewShift({ rtl }: { rtl: boolean }) {
  const get = useThree((s) => s.get);
  const size = useThree((s) => s.size);
  useEffect(() => {
    const { camera } = get();
    if (!("setViewOffset" in camera)) return;
    const wide = size.width >= 1024;
    const x = wide ? size.width * (rtl ? 0.15 : -0.15) : 0;
    const y = wide ? 0 : size.height * 0.14;
    camera.setViewOffset(size.width, size.height, x, y, size.width, size.height);
    return () => camera.clearViewOffset();
  }, [get, size, rtl]);
  return null;
}

/** How much farther the camera must stand on narrow screens for the scene to fit. */
export function useFit(minAspect: number) {
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  return aspect < minAspect ? Math.min(2.2, minAspect / aspect) : 1;
}

function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

type Props = {
  rtl: boolean;
  children: ReactNode;
  fov?: number;
  shadows?: boolean;
  position?: [number, number, number];
};

/** A transparent canvas that loads shortly before it is needed and sleeps off screen. */
export function SceneCanvas({ rtl, children, fov = 35, shadows = false, position = [0, 0, 9] }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [dpr, setDpr] = useState(1.6);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: "120% 0px" });
    const seen = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "10% 0px" });
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div
      ref={host}
      className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
      style={{ opacity: ready ? 1 : 0 }}
      aria-hidden="true"
    >
      {mounted && (
        <Canvas
          shadows={shadows ? "percentage" : false}
          dpr={[1, dpr]}
          frameloop={active ? "always" : "never"}
          camera={{ fov, near: 0.1, far: 80, position }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} />
          <ViewShift rtl={rtl} />
          <Suspense fallback={null}>
            {children}
            <FirstFrame onReady={() => setReady(true)} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
