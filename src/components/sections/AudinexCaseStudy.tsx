"use client";

import dynamic from "next/dynamic";
import type { Content } from "@/content";
import { ScrollStory } from "@/components/scene/ScrollStory";
import { CaseIntro } from "@/components/ui/CaseIntro";
import { FactsAndLinks } from "@/components/ui/FactsAndLinks";
import { WorkCards } from "@/components/ui/WorkCards";

const TaxScene = dynamic(() => import("@/components/scene/TaxScene"), { ssr: false });
const LAMP = "#f2b54a";

export function AudinexCaseStudy({ audinex, rtl }: { audinex: Content["audinex"]; rtl: boolean }) {
  return (
    <section id="audinex" className="relative pt-32 md:pt-44">
      <CaseIntro kicker={audinex.kicker} title={audinex.title} intro={audinex.intro} role={audinex.role} accent={LAMP} />
      <ScrollStory journey={audinex.journey} rtl={rtl} token="§" accent={LAMP} scene={(p) => <TaxScene {...p} labels={audinex.screens} />} />
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-12">
        <WorkCards title={audinex.workTitle} items={audinex.work} accent={LAMP} />
        <FactsAndLinks facts={audinex.facts} links={audinex.links} />
      </div>
    </section>
  );
}
