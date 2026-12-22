import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { About } from "@/components/sections/About";
import { AudinexCaseStudy } from "@/components/sections/AudinexCaseStudy";
import { Hero } from "@/components/sections/Hero";
import { KooulCaseStudy } from "@/components/sections/KooulCaseStudy";
import { Lectures } from "@/components/sections/Lectures";
import { OfficeHours } from "@/components/sections/OfficeHours";
import { OraCashCaseStudy } from "@/components/sections/OraCashCaseStudy";
import { Path } from "@/components/sections/Path";
import { Subjects } from "@/components/sections/Subjects";
import { WamaCaseStudy } from "@/components/sections/WamaCaseStudy";
import { ChalkCursor } from "@/components/ui/ChalkCursor";
import { Nav } from "@/components/ui/Nav";
import { Preloader } from "@/components/ui/Preloader";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);
  const rtl = lang === "ar";

  return (
    <SmoothScroll>
      <div className="grain">
        <Preloader label={c.loader.label} />
        <ChalkCursor />
        <Nav nav={c.nav} ui={c.ui} lang={lang} />
        <main className="overflow-x-clip">
          <Hero hero={c.hero} rtl={rtl} />
          <About about={c.about} rtl={rtl} />
          <Lectures lectures={c.lectures} rtl={rtl} caseStudyLabel={c.ui.caseStudy} />
          <WamaCaseStudy wama={c.wama} rtl={rtl} />
          <AudinexCaseStudy audinex={c.audinex} rtl={rtl} />
          <KooulCaseStudy kooul={c.kooul} rtl={rtl} />
          <OraCashCaseStudy ora={c.oraCash} rtl={rtl} />
          <Subjects subjects={c.subjects} />
          <Path path={c.path} rtl={rtl} />
          <OfficeHours office={c.office} footer={c.footer} />
        </main>
      </div>
    </SmoothScroll>
  );
}
