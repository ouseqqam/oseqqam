"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** A chalk dot with a trailing ring; links and buttons make it grow, [data-magnetic] pulls toward the pointer, [data-tilt] leans under it. */
export function ChalkCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !dot.current || !ring.current) return;

    document.documentElement.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    let magnet: HTMLElement | null = null;

    let tilted: HTMLElement | null = null;

    let visible = false;
    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set(dot.current, { x: e.clientX, y: e.clientY, opacity: 1 });
        gsap.set(ring.current, { x: e.clientX, y: e.clientY, opacity: 0.5 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      if (magnet && !reduced) {
        const r = magnet.getBoundingClientRect();
        gsap.to(magnet, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.3,
          y: (e.clientY - (r.top + r.height / 2)) * 0.3,
          duration: 0.4,
          ease: "power3",
        });
      }
    };

    const tilt = (e: PointerEvent) => {
      if (!tilted || reduced) return;
      const r = tilted.getBoundingClientRect();
      gsap.to(tilted, {
        rotationY: ((e.clientX - r.left) / r.width - 0.5) * 13,
        rotationX: -((e.clientY - r.top) / r.height - 0.5) * 10,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power3",
      });
    };

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, input, textarea, [data-cursor]");
      gsap.to(ring.current, { scale: interactive ? 1.9 : 1, opacity: interactive ? 0.9 : 0.5, duration: 0.3 });
      const nextMagnet = target.closest<HTMLElement>("[data-magnetic]");
      if (magnet && magnet !== nextMagnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      magnet = nextMagnet;
      const nextTilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== nextTilt) gsap.to(tilted, { rotationX: 0, rotationY: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });
      tilted = nextTilt;
    };

    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => {
      gsap.to(dot.current, { opacity: 1, duration: 0.2 });
      gsap.to(ring.current, { opacity: 0.5, duration: 0.2 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointermove", tilt, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointermove", tilt);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={ring} className="absolute top-0 left-0 -mt-5 -ml-5 h-10 w-10 rounded-full border border-chalk/70 opacity-0" />
      <div ref={dot} className="absolute top-0 left-0 -mt-1 -ml-1 h-2 w-2 rounded-full bg-chalk opacity-0 shadow-[0_0_8px_rgba(236,232,220,0.6)]" />
    </div>
  );
}
