"use client";

import { useRef } from "react";
import type { Stat } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";

/** A board of three figures: each one counts up, then the teacher's red pen circles it. */
export function StatGrid({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLDListElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat").forEach((item, i) => {
        const valueEl = item.querySelector<HTMLElement>(".stat-value")!;
        const counter = { v: 0 };
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 80%" }, delay: i * 0.18 })
          .from(item.children, { opacity: 0, y: 20, duration: 0.6, stagger: 0.08, ease: "power3.out" })
          .to(
            counter,
            {
              v: Number(valueEl.dataset.value),
              duration: 1.1,
              ease: "power2.out",
              onUpdate: () => {
                valueEl.textContent = String(Math.round(counter.v));
              },
            },
            "<",
          )
          .fromTo(item.querySelector(".stat-circle"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, ease: "power2.inOut" }, "-=0.4");
      });
    },
    { scope: root },
  );

  return (
    <dl ref={root} className="board board-frame grid divide-y divide-chalk/15 rounded-md md:grid-cols-3 md:divide-y-0">
      {stats.map((s) => (
        <div key={s.label} className="stat flex items-center border-chalk/15 md:not-first:border-s gap-5 p-5 md:flex-col md:items-start md:gap-5 md:p-7 lg:p-10">
          <dd className="relative flex h-20 w-24 shrink-0 items-center justify-center md:h-36 md:w-40">
            <span className="stat-value font-[family-name:var(--nf-chalk)] -translate-x-[0.09em] -translate-y-[0.04em] text-7xl leading-none font-bold text-chalk md:text-9xl" data-value={s.value}>
              {s.value}
            </span>
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="stat-circle"
                d="M70 6 C 30 2, 5 20, 7 42 C 9 66, 44 78, 74 74 C 104 70, 118 50, 112 28 C 106 10, 80 2, 50 9"
                fill="none"
                stroke="#e5614b"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </dd>
          <dt>
            <span className="block font-display text-xl leading-tight md:text-2xl font-medium text-chalk">{s.label}</span>
            <span className="mt-2 block leading-relaxed text-chalk/75">{s.detail}</span>
          </dt>
        </div>
      ))}
    </dl>
  );
}
