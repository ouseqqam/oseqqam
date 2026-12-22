"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Lecture, LectureGroup } from "@/content";

type Props = { group: LectureGroup; rtl: boolean; caseStudyLabel: string };

/** A blackboard for one employer: the projects are chalked on one side, the chosen one is pinned up on the other. */
export function LessonBoard({ group, rtl, caseStudyLabel }: Props) {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = group.items.length - 1;
    const to = { ArrowDown: open === last ? 0 : open + 1, ArrowUp: open === 0 ? last : open - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOpen(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="board board-frame relative grid rounded-md lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
      <div className="flex flex-col p-6 pb-2 md:p-10 lg:pe-6">
        <p className="lesson-write font-code text-sm text-lamp">{group.period}</p>
        <h3 className="lesson-write chalk-text mt-3 text-5xl leading-none text-chalk xl:text-6xl">{group.name}</h3>
        <p className="lesson-write mt-3 font-display text-xl text-chalk">{group.role}</p>
        <p className="lesson-write mt-3 max-w-md leading-relaxed text-chalk/80">{group.summary}</p>

        <div role="tablist" aria-orientation="vertical" aria-label={group.name} onKeyDown={onKey} className="mt-7 lg:mt-auto lg:pt-8">
          {group.items.map((item, i) => {
            const on = i === open;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={on}
                aria-controls={`sheet-${item.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setOpen(i)}
                className={`lesson-write group flex w-full items-center gap-4 border-t border-chalk/15 py-3 text-start transition-colors ${on ? "text-lamp" : "text-chalk/85 hover:text-chalk"}`}
              >
                <span className="font-code text-sm opacity-80">{item.number}</span>
                <span className="chalk-text flex-1 text-[1.7rem] leading-tight">{item.title}</span>
                {/* A chalk arrow towards the sheet */}
                <svg
                  viewBox="0 0 44 20"
                  className={`h-5 w-11 shrink-0 transition-all duration-300 max-lg:rotate-90 rtl:-scale-x-100 max-lg:rtl:scale-x-100 ${on ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`}
                  aria-hidden="true"
                >
                  <path d="M2 11 C 12 6, 24 13, 40 9 M31 3 L41 9 L32 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            );
          })}
        </div>
      </div>

      {/* Every sheet sits in the same cell, so the board keeps its size when another one is chosen */}
      <div className="lesson-papers grid p-4 pt-5 md:p-8 lg:ps-4">
        {group.items.map((item, i) => (
          <Sheet key={item.id} item={item} group={group} on={i === open} rtl={rtl} caseStudyLabel={caseStudyLabel} />
        ))}
      </div>
    </div>
  );
}

function Sheet({ item, group, on, rtl, caseStudyLabel }: { item: Lecture; group: LectureGroup; on: boolean; rtl: boolean; caseStudyLabel: string }) {
  const place = [item.company === group.name ? "" : item.company, item.period].filter(Boolean).join(" · ");
  return (
    <article
      role="tabpanel"
      id={`sheet-${item.id}`}
      aria-labelledby={`tab-${item.id}`}
      inert={!on}
      className={`relative col-start-1 row-start-1 flex flex-col rounded-md bg-[#f3ecdd] p-6 pt-10 text-[#24201a] shadow-[0_24px_50px_rgba(0,0,0,0.4)] transition-[opacity,translate,rotate,visibility] duration-500 ease-out md:p-10 ${
        on ? "z-10" : "invisible translate-y-8 rotate-2 opacity-0 rtl:-rotate-2"
      }`}
    >
      {/* The magnet that holds the sheet */}
      <span className="absolute -top-2.5 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-pen shadow-[inset_-2px_-3px_5px_rgb(0_0_0/0.35),inset_2px_2px_4px_rgb(255_255_255/0.35),0_4px_7px_rgb(0_0_0/0.45)]" aria-hidden="true" />

      {place && <p className="mb-2 font-code text-sm text-[#6b5d48]">{place}</p>}
      <h4 className="font-display text-[2rem] leading-tight font-medium md:text-[2.6rem]">{item.title}</h4>
      <p className="mt-1 font-[family-name:var(--font-chalk)] text-2xl font-bold text-[#b93722]">{item.role}</p>
      <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-relaxed text-[#3b342a]">{item.summary}</p>

      <ul className="mt-5 space-y-2.5">
        {item.points.map((point) => (
          <li key={point} className="flex gap-3 leading-snug">
            <svg width="20" height="20" viewBox="0 0 20 20" className="mt-0.5 shrink-0" aria-hidden="true">
              <path d="M3 11 L8 16 L17 4" fill="none" stroke="#2f7a5c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-auto flex flex-wrap gap-2 pt-7">
        {item.stack.map((s) => (
          <li key={s} className="rounded-md bg-[#24201a]/8 px-2.5 py-1 font-code text-[0.82rem] text-[#3b342a]">
            {s}
          </li>
        ))}
      </ul>

      {(item.caseStudy || item.links) && (
        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm font-medium">
          {item.caseStudy && (
            <a href={`#${item.caseStudy}`} data-magnetic className="rounded-full bg-board px-5 py-2.5 text-chalk transition-colors hover:bg-board-2">
              {caseStudyLabel} {rtl ? "←" : "→"}
            </a>
          )}
          {item.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#24201a]/30 px-4 py-2.5 transition-colors hover:border-[#24201a] hover:bg-[#24201a]/5"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
