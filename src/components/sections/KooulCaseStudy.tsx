"use client";

import dynamic from "next/dynamic";
import type { Content } from "@/content";
import { ScrollStory } from "@/components/scene/ScrollStory";
import { CaseIntro } from "@/components/ui/CaseIntro";
import { FactsAndLinks } from "@/components/ui/FactsAndLinks";
import { WorkCards } from "@/components/ui/WorkCards";

const CityScene = dynamic(() => import("@/components/scene/CityScene"), { ssr: false });
const RED = "#ff6a5e";

export function KooulCaseStudy({ kooul, rtl }: { kooul: Content["kooul"]; rtl: boolean }) {
  return (
    <section id="kooul" className="relative pt-32 md:pt-44">
      <CaseIntro kicker={kooul.kicker} title={kooul.title} intro={kooul.intro} role={kooul.role} accent={RED} />
      <ScrollStory journey={kooul.journey} rtl={rtl} token="#1024" accent={RED} scene={(p) => <CityScene {...p} />} />
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-12">
        <WorkCards title={kooul.workTitle} items={kooul.work} accent={RED} />
        <FactsAndLinks facts={kooul.facts} links={kooul.links} />
      </div>
    </section>
  );
}
