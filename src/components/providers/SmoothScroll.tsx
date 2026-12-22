"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, sceneState } from "@/lib/gsap";
import { SCROLL_TO_EVENT } from "@/lib/scene";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      sceneState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    if (prefersReducedMotion()) {
      // Without the smooth scroller, tell GSAP about every native scroll
      const onScroll = () => ScrollTrigger.update();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
      };
    }

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onAnchor = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const target = document.querySelector(link.getAttribute("href")!);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.6 });
    };
    document.addEventListener("click", onAnchor);
    const onScrollTo = (event: Event) => lenis.scrollTo((event as CustomEvent<number>).detail, { duration: 1.2 });
    window.addEventListener(SCROLL_TO_EVENT, onScrollTo);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("click", onAnchor);
      window.removeEventListener(SCROLL_TO_EVENT, onScrollTo);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
