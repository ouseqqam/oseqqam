"use client";

import { useRef } from "react";
import type { Content } from "@/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { LessonBoard } from "@/components/ui/LessonBoard";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * One blackboard per employer. On large screens each board stays in place while the next one slides up over it,
 * like the boards of a lecture hall; elsewhere they simply follow each other.
 */
export function Lectures({ lectures, rtl, caseStudyLabel }: { lectures: Content["lectures"]; rtl: boolean; caseStudyLabel: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const boards = gsap.utils.toArray<HTMLElement>(".lesson");
      boards.forEach((lesson) => {
        gsap
          .timeline({ scrollTrigger: { trigger: lesson, start: "top 92%" } })
          .from(lesson.querySelectorAll(".lesson-write"), { opacity: 0, y: 14, duration: 0.6, stagger: 0.07, ease: "power3.out" })
          .from(lesson.querySelector(".lesson-papers"), { opacity: 0, y: 60, rotate: rtl ? -3 : 3, duration: 0.9, ease: "power3.out" }, "<0.15");
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
        boards.slice(1).forEach((next, i) => {
          gsap.fromTo(
            boards[i].firstElementChild,
            { scale: 1, opacity: 1 },
            { scale: 0.93, opacity: 0, ease: "power1.in", scrollTrigger: { trigger: next, start: "top 85%", end: "top 96px", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [rtl] },
  );

  return (
    <section ref={root} id="lectures" className="relative mx-auto max-w-7xl px-4 pt-24 pb-16 md:px-12">
      <div className="px-2 md:px-0">
        <SectionHeading kicker={lectures.kicker} title={lectures.title} intro={lectures.intro} />
      </div>
      <div className="mt-14 space-y-12 stack-boards:space-y-[32vh]">
        {lectures.groups.map((group) => (
          <div key={group.id} id={`board-${group.id}`} className="lesson stack-boards:sticky stack-boards:top-24">
            <LessonBoard group={group} rtl={rtl} caseStudyLabel={caseStudyLabel} />
          </div>
        ))}
      </div>
    </section>
  );
}
