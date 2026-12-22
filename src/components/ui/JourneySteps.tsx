"use client";

import { useRef, type CSSProperties } from "react";
import type { Journey } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A row of numbered steps that light up as a token (a CV, an order…) travels along
 * the line, scrubbed by scroll. Follows the page direction, so it runs right to left in Arabic.
 */
export function JourneySteps({ journey, token }: { journey: Journey; token: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const steps = gsap.utils.toArray<HTMLElement>(".journey-step");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 45%", scrub: reduced ? false : 0.8 },
      });
      tl.fromTo(".journey-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 });
      tl.fromTo(".journey-token", { "--p": 0 }, { "--p": 1, ease: "none", duration: 1 }, 0);
      steps.forEach((step, i) => {
        tl.to(step, { "--on": 1, duration: 0.05 }, (i / Math.max(1, steps.length - 1)) * 0.98);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <h3 className="chalk-text text-4xl text-chalk">{journey.title}</h3>
      <div className="relative mt-12">
        <div className="absolute top-5 right-5 left-5 hidden h-0.5 bg-chalk/15 md:block" aria-hidden="true">
          <div className="journey-progress h-full origin-left bg-lamp rtl:origin-right" />
          <span className="journey-token absolute -top-3.5 rounded-sm bg-chalk px-1.5 py-0.5 font-code text-[0.65rem] font-bold whitespace-nowrap text-night shadow-lg [--p:0] ltr:left-[calc(var(--p)*100%)] ltr:-translate-x-1/2 rtl:right-[calc(var(--p)*100%)] rtl:translate-x-1/2">
            {token}
          </span>
        </div>
        <ol
          className="grid gap-6 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] md:gap-3"
          style={{ "--steps": journey.steps.length } as CSSProperties}
        >
          {journey.steps.map((step, i) => (
            <li key={step.label} className="journey-step flex gap-4 [--on:0] md:flex-col md:items-center md:text-center">
              <span
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-code text-sm"
                style={{
                  borderColor: "color-mix(in srgb, #f2b54a calc(var(--on) * 100%), rgb(236 232 220 / 0.3))",
                  background: "color-mix(in srgb, #f2b54a calc(var(--on) * 100%), #0d1411)",
                  color: "color-mix(in srgb, #0d1411 calc(var(--on) * 100%), #ece8dc)",
                }}
              >
                {i + 1}
              </span>
              <div>
                <p className="chalk-text text-2xl">{step.label}</p>
                <p className="mt-1 text-sm leading-snug text-chalk-dim">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
