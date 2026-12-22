"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Section title that writes itself in, with a chalk underline drawn after it. */
export function SectionHeading({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const split = SplitText.create(".sh-title", { type: "words,lines", mask: "lines" });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%" } });
      tl.from(".sh-kicker", { opacity: 0, y: 10, duration: 0.6 })
        .from(split.words, { yPercent: 150, duration: 1, stagger: 0.04, ease: "expo.out" }, "<0.1")
        .fromTo(".sh-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9, ease: "power2.inOut" }, "-=0.5");
      if (intro) tl.from(".sh-intro", { opacity: 0, y: 16, duration: 0.8 }, "-=0.6");
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative max-w-3xl">
      <span className="wall-light" aria-hidden="true" />
      <p className="sh-kicker kicker mb-4">{kicker}</p>
      <h2 className="sh-title split-pad font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[1.02] font-medium tracking-tight">{title}</h2>
      <svg className="mt-3 h-4 w-56 rtl:-scale-x-100" viewBox="0 0 220 16" aria-hidden="true">
        <path className="sh-line" d="M2 10 C 50 3, 90 14, 140 8 S 200 4, 218 9" fill="none" stroke="#f2b54a" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {intro && <p className="sh-intro mt-6 max-w-2xl text-lg leading-relaxed text-chalk-dim">{intro}</p>}
    </div>
  );
}
