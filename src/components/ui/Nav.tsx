"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { localeNames, locales, type Content, type Locale } from "@/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function Nav({ nav, ui, lang }: { nav: Content["nav"]; ui: Content["ui"]; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      gsap.from(root.current, { yPercent: -120, duration: 1, ease: "expo.out", delay: 0.4 });

      // The section crossing the middle of the screen is the current one. An observer
      // is used instead of ScrollTrigger because the nav mounts before the pinned
      // lecture section, so trigger positions computed here would ignore its pin space.
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setCurrent(entry.target.id);
            else if (entry.target.id === nav[0].id && entry.boundingClientRect.top > 0) setCurrent(null);
          }
        },
        { rootMargin: "-50% 0px -50% 0px" },
      );
      nav.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });

      gsap.fromTo(".nav-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // Hide on scroll down, show on scroll up
      let shown = true;
      ScrollTrigger.create({
        start: 200,
        end: "max",
        onUpdate: (self) => {
          const show = self.direction === -1;
          if (show !== shown) {
            shown = show;
            gsap.to(root.current, { yPercent: show ? 0 : -120, duration: 0.5, ease: "power3.out" });
          }
        },
      });

      return () => io.disconnect();
    },
    { scope: root, dependencies: [nav] },
  );

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-50">
      <nav className="relative mx-3 mt-4 flex max-w-7xl items-center justify-between gap-6 rounded-full border border-chalk/10 bg-night/70 px-5 py-2.5 backdrop-blur-md md:px-6 xl:mx-auto">
        <span className="absolute inset-x-8 bottom-0 h-px overflow-hidden" aria-hidden="true">
          <span className="nav-progress block h-full origin-left bg-lamp rtl:origin-right" />
        </span>
        <a href="#top" className="chalk-text text-2xl text-chalk" aria-label="Home">
          O.S.
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current === item.id ? "true" : undefined}
                className="relative rounded-full px-3 py-1.5 text-sm text-chalk-dim transition-colors hover:text-chalk aria-[current]:text-lamp"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-chalk/15 p-0.5 text-xs" role="group" aria-label={ui.language}>
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "page" : undefined}
                title={localeNames[l]}
                className="rounded-full px-2.5 py-1 uppercase text-chalk-dim transition-colors hover:text-chalk aria-[current=page]:bg-chalk aria-[current=page]:text-night"
              >
                {l}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="rounded-full border border-chalk/15 px-3 py-1.5 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-syllabus"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? ui.close : ui.menu}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-syllabus" className="board board-frame mx-4 mt-3 grid gap-1 rounded-xl p-4 lg:hidden">
          {nav.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setOpen(false)} className="chalk-text flex items-baseline gap-3 py-1.5 text-2xl">
                <span className="font-code text-xs text-lamp">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
