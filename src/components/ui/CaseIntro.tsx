"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "./SectionHeading";

type Props = { kicker: string; title: string; intro: string; role: string; accent?: string };

/** Opening of a case study: the product on one side, the author's part on the other. */
export function CaseIntro({ kicker, title, intro, role, accent = "#f2b54a" }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // The role lights up word by word as it is read
      const split = SplitText.create(".case-role-text", { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.42 }, {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: { trigger: ".case-role", start: "top 82%", end: "bottom 52%", scrub: true },
      });
      gsap.fromTo(".case-role-line", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".case-role", start: "top 82%", end: "bottom 52%", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto max-w-7xl px-6 md:px-12">
      <SectionHeading kicker={kicker} title={title} />
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <p className="text-lg leading-relaxed text-chalk-dim">{intro}</p>
        <div className="case-role relative ltr:pl-7 rtl:pr-7">
          <span className="absolute inset-y-0 w-1 rounded-full bg-chalk/10 ltr:left-0 rtl:right-0" aria-hidden="true" />
          <span className="case-role-line absolute inset-y-0 w-1 origin-top rounded-full ltr:left-0 rtl:right-0" style={{ background: accent }} aria-hidden="true" />
          <p className="case-role-text font-display text-2xl leading-snug text-chalk md:text-[1.75rem]">{role}</p>
        </div>
      </div>
    </div>
  );
}
