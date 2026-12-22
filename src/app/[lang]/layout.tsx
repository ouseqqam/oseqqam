import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Aref_Ruqaa, Caveat, Fraunces, IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono } from "next/font/google";
import { directionOf, getContent, isLocale, locales } from "@/content";
import "../globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--nf-display", axes: ["SOFT", "opsz"] });
const body = Inter({ subsets: ["latin"], variable: "--nf-body" });
const chalk = Caveat({ subsets: ["latin"], variable: "--nf-chalk", weight: ["500", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--nf-code" });
const arabicBody = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], variable: "--nf-arabic", weight: ["400", "500", "700"] });
const arabicChalk = Aref_Ruqaa({ subsets: ["arabic"], variable: "--nf-arabic-chalk", weight: ["400", "700"] });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getContent(lang);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
    openGraph: { title: meta.title, description: meta.description, type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#0d1411" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const fonts = [display, body, chalk, mono, arabicBody, arabicChalk].map((f) => f.variable).join(" ");

  return (
    <html lang={lang} dir={directionOf(lang)} className={fonts}>
      <body>{children}</body>
    </html>
  );
}
