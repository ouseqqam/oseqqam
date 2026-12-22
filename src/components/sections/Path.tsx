"use client";

import { useRef } from "react";
import type { Content, TimelineItem } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

const KIND_COLOR: Record<TimelineItem["kind"], string> = {
  work: "#f2b54a",
  teach: "#d64933",
  study: "#7fc8a9",
};

/** Work (engineering and teaching) and education, as two separate timelines. */
export function Path({ path, rtl }: { path: Content["path"]; rtl: boolean }) {
  const root = useRef<HTMLElement>(null);
  const work = path.items.filter((i) => i.kind !== "study");
  const study = path.items.filter((i) => i.kind === "study");

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".path-list").forEach((list) => {
        gsap.fromTo(list.querySelector(".path-line"), { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 70%", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".path-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          x: rtl ? -40 : 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
        gsap.from(item.querySelector(".path-dot"), {
          scale: 0,
          duration: 0.5,
          ease: "back.out(3)",
          scrollTrigger: { trigger: item, start: "top 70%" },
        });
      });
    },
    { scope: root, dependencies: [rtl] },
  );

  const column = (title: string, items: TimelineItem[], legend?: TimelineItem["kind"][]) => (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-chalk/10 pb-4">
        <h3 className="chalk-text text-4xl text-chalk">{title}</h3>
        {legend && (
          <ul className="flex gap-4 text-sm text-chalk-dim" aria-label="Legend">
            {legend.map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: KIND_COLOR[k] }} aria-hidden="true" />
                {path.legend[k]}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ol className="path-list relative mt-10 ltr:pl-10 rtl:pr-10">
        <span className="absolute inset-y-0 w-px bg-chalk/10 ltr:left-[11px] rtl:right-[11px]" aria-hidden="true" />
        <span className="path-line absolute inset-y-0 w-px origin-top bg-chalk/60 ltr:left-[11px] rtl:right-[11px]" aria-hidden="true" />
        {items.map((item) => (
          <li key={`${item.period}-${item.title}`} className="path-item relative pb-12 last:pb-0">
            <span
              className="path-dot absolute top-1.5 h-[22px] w-[22px] rounded-full border-4 border-night ltr:-left-10 rtl:-right-10"
              style={{ background: KIND_COLOR[item.kind] }}
              aria-hidden="true"
            />
            <p className="font-code text-sm tracking-wider text-chalk-dim">{item.period}</p>
            <h4 className="mt-1 font-display text-2xl font-medium">{item.title}</h4>
            <p className="chalk-text mt-1 text-xl" style={{ color: KIND_COLOR[item.kind] }}>
              {item.place}
            </p>
            <p className="mt-2 max-w-xl leading-relaxed text-chalk-dim">{item.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <section ref={root} id="path" className="relative mx-auto max-w-7xl px-6 py-32 md:px-12 md:py-44">
      <SectionHeading kicker={path.kicker} title={path.title} />
      <div className="mt-16 grid gap-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {column(path.columns.work, work, ["work", "teach"])}
        {column(path.columns.study, study)}
      </div>
    </section>
  );
}
