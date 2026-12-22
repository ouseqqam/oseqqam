"use client";

import { useRef, useState } from "react";
import { gsap, INTRO_EVENT, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function Preloader({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const finish = () => {
        window.dispatchEvent(new Event(INTRO_EVENT));
        setDone(true);
      };
      const seen = sessionStorage.getItem("intro-seen") === "1";
      if (prefersReducedMotion() || seen) {
        gsap.to(root.current, { opacity: 0, duration: 0.4, delay: 0.2, onComplete: finish });
        return;
      }

      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("intro-seen", "1");
          finish();
        },
      });
      tl.to(counter, {
        value: 100,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => {
          const el = root.current?.querySelector(".loader-count");
          if (el) el.textContent = String(Math.round(counter.value)).padStart(3, "0");
        },
      })
        .fromTo(".loader-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power2.inOut" }, 0)
        .to(".loader-inner", { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" })
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.1");

      document.fonts.ready.then(() => tl.play());
      tl.pause();
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      role="status"
      aria-live="polite"
    >
      <div className="loader-inner flex flex-col items-center gap-6">
        <p className="kicker">{label}</p>
        <p className="loader-count font-display text-7xl tabular-nums text-chalk">000</p>
        <svg width="240" height="24" viewBox="0 0 240 24" aria-hidden="true">
          <path
            className="loader-line"
            d="M4 14 C 40 6, 70 20, 110 12 S 190 6, 236 13"
            fill="none"
            stroke="#ece8dc"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
