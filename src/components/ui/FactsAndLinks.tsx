"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Public facts written as chalk notes, then the store and website links for a product. */
export function FactsAndLinks({ facts, links }: { facts: string[]; links: { label: string; href: string }[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".fact, .product-link", {
        opacity: 0,
        y: 20,
        stagger: 0.07,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-20 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {facts.map((fact) => (
          <li key={fact} className="fact chalk-text flex items-center gap-3 text-2xl">
            <span className="h-2 w-2 rounded-full bg-lamp" aria-hidden="true" />
            {fact}
          </li>
        ))}
      </ul>
      <ul className="flex shrink-0 flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className="product-link inline-flex items-center gap-2 rounded-full border border-chalk/25 px-5 py-2.5 text-sm font-medium text-chalk transition-colors hover:border-lamp hover:text-lamp"
            >
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
