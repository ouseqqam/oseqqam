"use client";

import dynamic from "next/dynamic";
import type { Content } from "@/content";
import { ScrollStory } from "@/components/scene/ScrollStory";
import { ClassCard } from "@/components/ui/ClassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatGrid } from "@/components/ui/StatGrid";

const DustScene = dynamic(() => import("@/components/scene/DustScene"), { ssr: false });

export function About({ about, rtl }: { about: Content["about"]; rtl: boolean }) {
  const story = { title: "", steps: about.arc.map((s) => ({ label: s.title, detail: s.text })) };
  return (
    <section id="about" className="relative pt-32 md:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-[1.3fr_1fr] md:px-12">
        <SectionHeading kicker={about.kicker} title={about.title} intro={about.intro} />
        <ClassCard card={about.card} />
      </div>

      <ScrollStory journey={story} rtl={rtl} token="★" pace={95} scene={(p) => <DustScene {...p} />} />

      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <StatGrid stats={about.stats} />
      </div>
    </section>
  );
}
