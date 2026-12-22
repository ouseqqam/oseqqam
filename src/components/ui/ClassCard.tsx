"use client";

import { useRef } from "react";
import type { Content } from "@/content";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

/** The notice on the classroom door: who teaches, what and where. It writes itself in chalk. */
export function ClassCard({ card }: { card: Content["about"]["card"] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const values = SplitText.create(".cc-value", { type: "words" });
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 74%" } })
        .from(root.current, { opacity: 0, y: 70, rotationX: -22, transformPerspective: 1000, transformOrigin: "top center", duration: 1, ease: "power3.out" })
        .fromTo(".cc-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, stagger: 0.12, ease: "power1.inOut" }, "-=0.4")
        .from(".cc-label", { opacity: 0, duration: 0.4, stagger: 0.14 }, "<")
        .from(values.words, { opacity: 0, y: 10, duration: 0.35, stagger: 0.045, ease: "power2.out" }, "<0.1");
    },
    { scope: root },
  );

  return (
    <div ref={root} data-tilt className="board board-frame relative mx-auto w-full max-w-[29rem] rounded-md px-7 py-8 md:px-9">
      <div className="flex items-center justify-between gap-4">
        <p className="chalk-text text-3xl text-lamp">{card.title}</p>
        <svg width="74" height="50" viewBox="0 0 74 50" fill="none" stroke="#ece8dc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="cc-line" d="M37 4 L71 17 L37 30 L3 17 Z" />
          <path className="cc-line" d="M17 23 L17 37 C26 46 48 46 57 37 L57 23" />
          <path className="cc-line" d="M37 17 C52 20 65 20 65 24 L65 40 M61 40 L69 40 L67 47 L63 47 Z" stroke="#f2b54a" />
        </svg>
      </div>
      <dl className="mt-5">
        {card.rows.map((row) => (
          <div key={row.label} className="pt-4">
            <svg className="h-1.5 w-full rtl:-scale-x-100" viewBox="0 0 400 6" preserveAspectRatio="none" aria-hidden="true">
              <path className="cc-line" d="M2 3 C 90 1, 180 5, 260 3 S 370 2, 398 4" fill="none" stroke="#ece8dc" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <dt className="cc-label mt-3 font-code text-sm tracking-wider text-chalk-dim">{row.label}</dt>
            <dd className="cc-value chalk-text mt-0.5 text-[1.65rem] leading-tight text-chalk">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
