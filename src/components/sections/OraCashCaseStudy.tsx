"use client";

import dynamic from "next/dynamic";
import type { Content } from "@/content";
import { ScrollStory } from "@/components/scene/ScrollStory";
import { CaseIntro } from "@/components/ui/CaseIntro";
import { FactsAndLinks } from "@/components/ui/FactsAndLinks";
import { WorkCards } from "@/components/ui/WorkCards";

const WalletScene = dynamic(() => import("@/components/scene/WalletScene"), { ssr: false });
const MINT = "#2fe0b8";

export function OraCashCaseStudy({ ora, rtl }: { ora: Content["oraCash"]; rtl: boolean }) {
  return (
    <section id="ora-cash" className="relative pt-32 md:pt-44">
      <CaseIntro kicker={ora.kicker} title={ora.title} intro={ora.intro} role={ora.role} accent={MINT} />
      <ScrollStory journey={ora.journey} rtl={rtl} token="DH" accent={MINT} pace={95} scene={(p) => <WalletScene {...p} labels={ora.screen} chat={ora.chat} />} />
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-12">
        <WorkCards title={ora.workTitle} items={ora.work} accent={MINT} />
        <FactsAndLinks facts={ora.facts} links={ora.links} />
      </div>
    </section>
  );
}
