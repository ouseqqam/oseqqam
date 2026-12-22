"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Content } from "@/content";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OfficeHours({ office, footer }: { office: Content["office"]; footer: Content["footer"] }) {
  const root = useRef<HTMLElement>(null);
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});

  useGSAP(
    () => {
      gsap.from(".office-paper", {
        opacity: 0,
        y: 80,
        rotate: -4,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".office-paper", start: "top 85%" },
      });
      gsap.fromTo(".footer-wipe", { scaleX: 1 }, {
        scaleX: 0,
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".footer-line", start: "top 95%" },
      });
    },
    { scope: root },
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next = {
      name: name ? undefined : office.form.errorName,
      message: message ? undefined : office.form.errorMessage,
    };
    setErrors(next);
    if (next.name || next.message) return;
    if (!prefersReducedMotion()) {
      const away = document.documentElement.dir === "rtl" ? -1 : 1;
      gsap
        .timeline()
        .set(".office-plane", { opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 })
        .to(".office-plane", { scale: 1, duration: 0.35, ease: "back.out(2)" })
        .to(".office-plane", { x: 900 * away, duration: 1.5, ease: "power2.in" }, 0.3)
        .to(".office-plane", { y: -620, rotate: -18 * away, duration: 1.5, ease: "power1.in" }, 0.3)
        .set(".office-plane", { opacity: 0 });
    }
    const body = encodeURIComponent(`${message}\n\n— ${name}`);
    window.location.href = `mailto:${office.email}?subject=${encodeURIComponent(office.form.subject)}&body=${body}`;
  };

  return (
    <section ref={root} id="office" className="relative mx-auto max-w-7xl px-6 pt-32 md:px-12 md:pt-44">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="min-w-0">
          <SectionHeading kicker={office.kicker} title={office.title} intro={office.text} />
          <dl className="mt-12 space-y-5">
            <div>
              <dt className="kicker">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${office.email}`} className="chalk-text text-2xl underline sm:text-3xl decoration-lamp/50 underline-offset-8 hover:decoration-lamp" dir="ltr">
                  {office.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="kicker">LinkedIn</dt>
              <dd className="mt-1">
                <a href={office.linkedin} target="_blank" rel="noreferrer" className="chalk-text text-2xl underline sm:text-3xl decoration-lamp/50 underline-offset-8 hover:decoration-lamp" dir="ltr">
                  in/oussama-seqqam
                </a>
              </dd>
            </div>
            <div>
              <dt className="kicker">CV (PDF)</dt>
              <dd className="mt-1 flex flex-wrap gap-x-8 gap-y-2">
                {office.cvs.map((cv) => (
                  <a key={cv.href} href={cv.href} download className="chalk-text text-2xl underline sm:text-3xl decoration-lamp/50 underline-offset-8 hover:decoration-lamp">
                    {cv.label}
                  </a>
                ))}
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-2 pt-2 text-chalk-dim">
              <dd>{office.location}</dd>
              <dd>{office.languages}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} noValidate className="office-paper paper relative rounded-sm p-8 shadow-[0_40px_80px_rgba(0,0,0,0.5)] md:p-10">
          <span className="absolute inset-y-0 w-px bg-pen/50 ltr:left-8 rtl:right-8" aria-hidden="true" />
          <div className="space-y-8 ltr:pl-6 rtl:pr-6">
            <label className="block">
              <span className="font-code text-xs tracking-widest text-[#6b5d48] uppercase">{office.form.name}</span>
              <input
                name="name"
                autoComplete="name"
                placeholder={office.form.namePlaceholder}
                aria-invalid={!!errors.name}
                onChange={() => errors.name && setErrors((x) => ({ ...x, name: undefined }))}
                className="mt-2 block w-full border-b-2 border-[#24201a]/25 bg-transparent py-2 font-[family-name:var(--font-chalk)] text-2xl text-[#24201a] placeholder:text-[#24201a]/35 focus:border-[#24201a] focus:outline-none"
              />
              {errors.name && <span className="mt-2 block text-sm text-pen">{errors.name}</span>}
            </label>
            <label className="block">
              <span className="font-code text-xs tracking-widest text-[#6b5d48] uppercase">{office.form.message}</span>
              <textarea
                name="message"
                rows={5}
                placeholder={office.form.messagePlaceholder}
                aria-invalid={!!errors.message}
                onChange={() => errors.message && setErrors((x) => ({ ...x, message: undefined }))}
                className="mt-2 block w-full resize-none bg-transparent font-[family-name:var(--font-chalk)] text-2xl leading-8 text-[#24201a] placeholder:text-[#24201a]/35 focus:outline-none"
              />
              {errors.message && <span className="mt-2 block text-sm text-pen">{errors.message}</span>}
            </label>
            <svg className="office-plane pointer-events-none absolute bottom-10 z-10 opacity-0 ltr:left-28 rtl:right-28 rtl:-scale-x-100" width="110" height="80" viewBox="0 0 110 80" aria-hidden="true">
              <path d="M4 34 L106 4 L62 74 L46 48 Z" fill="#fffaf0" stroke="#24201a" strokeWidth="2" strokeLinejoin="round" />
              <path d="M46 48 L106 4 L40 42 L42 66 Z" fill="#dcd2bb" stroke="#24201a" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <button type="submit" data-magnetic className="rounded-full bg-pen px-7 py-3.5 font-medium text-[#fff6ef] transition-colors hover:bg-[#b93a26]">
              {office.form.send}
            </button>
          </div>
        </form>
      </div>

      <footer className="mt-40 border-t border-chalk/10 py-14">
        <div className="footer-line relative w-fit overflow-hidden">
          <p className="chalk-text text-[clamp(2.2rem,6vw,5rem)] leading-none">{footer.line}</p>
          <span className="footer-wipe absolute inset-0 origin-right bg-night rtl:origin-left" aria-hidden="true" />
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 text-sm text-chalk-dim">
          <p>© 2026 Oussama Seqqam</p>
          <p>{footer.built}</p>
        </div>
      </footer>
    </section>
  );
}
