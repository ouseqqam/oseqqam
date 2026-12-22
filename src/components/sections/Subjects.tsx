"use client";

import { useRef, type PointerEvent } from "react";
import type { Content } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Subjects({ subjects }: { subjects: Content["subjects"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".subject").forEach((card) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%" } });
        tl.from(card, { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }).from(
          card.querySelectorAll(".subject-item"),
          { opacity: 0, y: 8, stagger: 0.04, duration: 0.4 },
          "-=0.3",
        );
      });
    },
    { scope: root },
  );

  const light = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--lx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--ly", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} id="subjects" className="relative mx-auto max-w-7xl px-6 py-32 md:px-12 md:py-44">
      <SectionHeading kicker={subjects.kicker} title={subjects.title} />
      <div onPointerMove={light} className="group board board-frame relative mt-16 grid gap-px overflow-hidden rounded-md sm:grid-cols-2 lg:grid-cols-3">
        {/* A lamp that follows the pointer over the board */}
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(420px circle at var(--lx, 50%) var(--ly, 50%), rgb(242 181 74 / 0.2), transparent 70%)" }}
          aria-hidden="true"
        />
        {subjects.groups.map((g, i) => (
          <div key={g.name} className="subject relative p-8 outline outline-chalk/10" data-cursor>
            <p className="font-code text-sm text-lamp">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="chalk-text mt-2 text-4xl">{g.name}</h3>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {g.items.map((item) => (
                <li key={item} className="subject-item chalk-text text-2xl text-chalk/80 transition-colors hover:text-lamp">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
