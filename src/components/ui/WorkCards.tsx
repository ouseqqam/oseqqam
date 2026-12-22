"use client";

import { useRef } from "react";
import type { WorkItem } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";

/** What was built in each product: a chalk tick is drawn beside every point. */
export function WorkCards({ title, items, accent }: { title: string; items: WorkItem[]; accent: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 84%" }, delay: i * 0.1 })
          .from(card, { opacity: 0, y: 70, rotationX: -18, transformPerspective: 900, transformOrigin: "top center", duration: 0.9, ease: "power3.out" })
          .fromTo(card.querySelectorAll(".work-tick"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.35, stagger: 0.09 }, "-=0.4")
          .from(card.querySelectorAll(".work-point"), { opacity: 0, x: 0, y: 8, duration: 0.4, stagger: 0.09 }, "<")
          .from(card.querySelectorAll(".work-tech"), { opacity: 0, scale: 0.7, duration: 0.35, stagger: 0.04, ease: "back.out(2)" }, "-=0.3");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <h3 className="chalk-text text-4xl text-chalk md:text-5xl">{title}</h3>
      <ul className={`mt-10 grid gap-6 ${items.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((item) => (
          <li key={item.title} data-tilt className="work-card board relative flex flex-col overflow-hidden rounded-xl border border-chalk/12 p-7 shadow-[0_24px_50px_rgba(0,0,0,0.35)]">
            <span className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} aria-hidden="true" />
            <h4 className="font-display text-3xl font-medium">{item.title}</h4>
            <ul className="mt-5 space-y-3">
              {item.points.map((p) => (
                <li key={p} className="flex gap-3 leading-snug text-chalk/90">
                  <svg width="20" height="20" viewBox="0 0 20 20" className="mt-0.5 shrink-0" aria-hidden="true">
                    <path className="work-tick" d="M3 11 L8 16 L17 4" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="work-point">{p}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-7">
              {item.stack.map((s) => (
                <li key={s} className="work-tech rounded-full border border-chalk/20 px-2.5 py-1 font-code text-[0.82rem] text-chalk-dim">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
