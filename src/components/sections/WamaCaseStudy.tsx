"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import type { Content } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { ScrollStory } from "@/components/scene/ScrollStory";
import { CaseIntro } from "@/components/ui/CaseIntro";

const CvScene = dynamic(() => import("@/components/scene/CvScene"), { ssr: false });

export function WamaCaseStudy({ wama, rtl }: { wama: Content["wama"]; rtl: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".note").forEach((note, i) => {
        gsap.from(note, {
          opacity: 0,
          y: 50,
          rotate: i % 2 ? 6 : -6,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: note, start: "top 88%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="wama" className="relative pt-32 md:pt-44">
      <CaseIntro kicker={wama.kicker} title={wama.title} intro={wama.problem} role={wama.ownership} />
      <ScrollStory journey={wama.journey} rtl={rtl} token="CV" scene={(p) => <CvScene {...p} />} />

      {/* Margin notes */}
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-12">
        <h3 className="chalk-text text-4xl">{wama.highlightsTitle}</h3>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wama.highlights.map((h, i) => (
            <div
              key={h.title}
              data-tilt
              className="note relative rounded-sm bg-[#f3e3a1] p-6 text-[#2b2412] shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              style={{ rotate: `${[-2, 1.5, -1, 2][i % 4]}deg` }}
            >
              <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-2 bg-chalk/50" aria-hidden="true" />
              <p className="font-display text-xl font-medium">{h.title}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed">{h.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-chalk-dim">{wama.note}</p>
      </div>
    </section>
  );
}
