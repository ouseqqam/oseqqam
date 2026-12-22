"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { gsap, INTRO_EVENT, prefersReducedMotion, sceneState, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useSceneEnv } from "@/lib/scene";

const LectureHall = dynamic(() => import("@/components/scene/LectureHall"), { ssr: false });

export function Hero({ hero, rtl }: { hero: Content["hero"]; rtl: boolean }) {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);
  const env = useSceneEnv(rtl);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();
      // Arabic letters join, so splitting into characters would break their shapes: animate words instead
      const names = SplitText.create(".hero-name", rtl ? { type: "words", mask: "words" } : { type: "chars", mask: "chars" });
      const nameParts = rtl ? names.words : names.chars;
      const tagline = SplitText.create(".hero-tagline", { type: "lines", mask: "lines" });

      const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      intro
        .from(".hero-kicker", { opacity: 0, y: 12, duration: 0.8 })
        .from(nameParts, { yPercent: 170, rotate: rtl ? -8 : 8, duration: 1.3, stagger: 0.035 }, "<0.1")
        .from(".hero-alias", { opacity: 0, rotate: -12, scale: 0.6, duration: 0.9, ease: "back.out(2)" }, "-=0.7")
        .from(tagline.lines, { yPercent: 105, duration: 1, stagger: 0.08 }, "-=0.8")
        .from(".hero-cta", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, "-=0.7")
        .from(".hero-hint", { opacity: 0, duration: 1 }, "-=0.4");

      const start = () => {
        sceneState.introStarted = true;
        if (reduced) intro.progress(1);
        else intro.play();
      };
      if (sceneState.introStarted) start();
      else window.addEventListener(INTRO_EVENT, start, { once: true });

      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          sceneState.heroProgress = self.progress;
        },
      });

      gsap.to([".hero-copy", ".hero-hint"], {
        opacity: 0,
        y: -90,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "28% top", scrub: true },
      });

      gsap.fromTo(
        ".hero-fade",
        { opacity: 0 },
        { opacity: 1, ease: "none", scrollTrigger: { trigger: section.current, start: "90% bottom", end: "bottom bottom", scrub: true } },
      );

      return () => window.removeEventListener(INTRO_EVENT, start);
    },
    { scope: section, dependencies: [rtl] },
  );

  return (
    <section ref={section} id="top" className="relative h-[230vh]" aria-label={`${hero.firstName} ${hero.lastName}`}>
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {env?.webgl ? (
            <LectureHall
              active={active}
              reducedMotion={env.reduced}
              writing={{ lines: hero.boardLines, rtl, fontFamily: env.chalkFont }}
            />
          ) : (
            <div className="board board-frame absolute inset-x-[8%] top-[14%] bottom-[22%] rounded-sm" />
          )}
        </div>

        {/* Vignette so the copy stays readable over the scene */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: rtl
              ? "linear-gradient(to left, rgb(13 20 17 / 0.9) 0%, rgb(13 20 17 / 0.55) 38%, transparent 70%)"
              : "linear-gradient(to right, rgb(13 20 17 / 0.9) 0%, rgb(13 20 17 / 0.55) 38%, transparent 70%)",
          }}
        />

        {/* On narrow screens the copy covers the whole board, so dim the scene more */}
        <div className="pointer-events-none absolute inset-0 bg-night/70 md:hidden" />

        <div className="hero-copy relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-20 md:px-12 2xl:max-w-[100rem]">
          <p className="hero-kicker kicker mb-6 rtl:mb-10">{hero.kicker}</p>
          <h1 className="font-display text-[clamp(3.4rem,min(10vw,17.5svh),9.5rem)] leading-[0.88] font-medium tracking-tight">
            <span className="hero-name split-pad block">{hero.firstName}</span>
            <span className="hero-name split-pad block text-chalk/90 italic">{hero.lastName}</span>
          </h1>
          <p className="hero-alias chalk-text mt-4 w-fit md:mt-9 -rotate-3 text-3xl text-lamp md:text-4xl">{hero.alias}</p>
          <p className="hero-tagline mt-7 max-w-xl text-lg leading-relaxed text-chalk-dim md:text-xl">{hero.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#about"
              data-magnetic
              className="hero-cta rounded-full bg-lamp px-7 py-3.5 font-medium text-night transition-colors hover:bg-[#ffc866]"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#office"
              data-magnetic
              className="hero-cta rounded-full border border-chalk/30 px-7 py-3.5 font-medium text-chalk transition-colors hover:border-chalk/70"
            >
              {hero.secondaryCta}
            </a>
            <a
              href={hero.cv.href}
              download
              className="hero-cta self-center px-3 py-3.5 font-medium text-chalk underline decoration-lamp/60 underline-offset-8 transition-colors hover:decoration-lamp"
            >
              {hero.cv.label}
            </a>
          </div>
        </div>

        <div className="hero-hint absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center lg:translate-x-0 ltr:lg:right-14 ltr:lg:left-auto rtl:lg:left-14 gap-3 text-sm text-chalk-dim">
          <span>{hero.scrollHint}</span>
          <span className="hero-hint-line block h-10 w-px bg-chalk/60" />
        </div>

        <div className="hero-fade pointer-events-none absolute inset-0 z-20 bg-night opacity-0" />
      </div>
    </section>
  );
}
