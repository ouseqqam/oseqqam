"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Journey } from "@/content";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SCROLL_TO_EVENT, StoryProgress, useSceneEnv, type SceneEnv } from "@/lib/scene";
import { JourneySteps } from "@/components/ui/JourneySteps";

export type StorySceneProps = { progress: StoryProgress; rtl: boolean; env: SceneEnv };

type Props = {
  journey: Journey;
  rtl: boolean;
  scene: (props: StorySceneProps) => ReactNode;
  /** Text on the marker used by the simple version of the story. */
  token: string;
  accent?: string;
  /** Scroll length of one step, in hundredths of the screen height. */
  pace?: number;
};

/**
 * A full-screen 3D scene that stays in place while the reader scrolls through its steps.
 * Without WebGL, or with reduced motion, the same steps are shown as a plain row.
 */
export function ScrollStory({ journey, rtl, scene, token, accent = "#f2b54a", pace = 70 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [progress] = useState(() => new StoryProgress());
  const [current, setCurrent] = useState(0);
  const env = useSceneEnv(rtl);
  const steps = journey.steps;
  const simple = env !== null && (!env.webgl || env.reduced);

  // The simple version is much shorter: every scroll position below it has to be measured again
  useEffect(() => {
    if (simple) ScrollTrigger.refresh();
  }, [simple]);

  useGSAP(
    () => {
      if (simple) return;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress.moveTo(self.progress);
          setCurrent(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
        },
      });
    },
    { scope: root, dependencies: [simple, steps.length], revertOnUpdate: true },
  );

  if (simple) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <JourneySteps journey={journey} token={token} />
      </div>
    );
  }

  const goTo = (i: number) => {
    const el = root.current!;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (travel * (i + 0.5)) / steps.length;
    window.dispatchEvent(new CustomEvent(SCROLL_TO_EVENT, { detail: top }));
  };

  return (
    <div ref={root} className="relative" style={{ height: `${100 + steps.length * pace}vh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {env && scene({ progress, rtl, env })}

        {/* Keeps the text readable where the scene passes behind it */}
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-night via-night/80 via-25% to-transparent to-50% lg:block rtl:bg-linear-to-l" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-night via-night/75 to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-night to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-night to-transparent" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-14 md:px-12 lg:justify-center lg:pb-0">
          {journey.title && <h3 className="chalk-text mb-4 text-4xl text-chalk lg:mb-8 lg:max-w-sm lg:text-5xl">{journey.title}</h3>}

          <ol className="relative grid lg:block lg:w-80">
            {steps.map((step, i) => {
              const on = i === current;
              return (
                <li
                  key={step.label}
                  aria-current={on ? "step" : undefined}
                  className={`col-start-1 row-start-1 transition-opacity duration-500 lg:opacity-100 ${
                    on ? "opacity-100" : "pointer-events-none opacity-0 lg:pointer-events-auto"
                  }`}
                >
                  <button type="button" onClick={() => goTo(i)} className="flex w-full items-start gap-4 rounded-lg py-1.5 text-start lg:py-2">
                    <span
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-code text-xs font-bold transition-all duration-500"
                      style={{
                        borderColor: i <= current ? accent : "rgb(236 232 220 / 0.25)",
                        background: on ? accent : "#0d1411",
                        color: on ? "#0d1411" : i < current ? accent : "rgb(236 232 220 / 0.6)",
                        boxShadow: on ? `0 0 28px ${accent}88` : "none",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={`chalk-text block text-3xl transition-all duration-500 ${on ? "text-chalk" : "text-chalk/75 lg:text-2xl"}`}>
                        {step.label}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-0 lg:grid-rows-[0fr]"
                        }`}
                      >
                        <span className="overflow-hidden text-[1.05rem] leading-relaxed text-chalk/85">{step.detail}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Where you are in the story, on small screens */}
          <div className="mt-5 flex gap-1.5 lg:hidden" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.label}
                className="h-1 flex-1 rounded-full transition-colors duration-500"
                style={{ background: i <= current ? accent : "rgb(236 232 220 / 0.18)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
