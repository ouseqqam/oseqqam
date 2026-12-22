export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type Stat = { value: number; label: string; detail: string };

export type Lecture = {
  id: string;
  number: string;
  title: string;
  company: string;
  /** Set when it differs from the period of its group. */
  period?: string;
  role: string;
  stack: string[];
  summary: string;
  points: string[];
  /** Public links: stores, websites, live tools. */
  links?: { label: string; href: string }[];
  /** Id of the case-study section this lecture opens, when it has one. */
  caseStudy?: string;
};

/** Lectures given at the same place: one employer, or the early years. */
export type LectureGroup = { id: string; name: string; role: string; period: string; summary: string; items: Lecture[] };

export type Journey = { title: string; steps: { label: string; detail: string }[] };

/** One product or platform inside a case study: what was built, and with what. */
export type WorkItem = { title: string; stack: string[]; points: string[] };

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  detail: string;
  kind: "work" | "teach" | "study";
};

export type Content = {
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  loader: { label: string };
  hero: {
    kicker: string;
    firstName: string;
    lastName: string;
    alias: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    /** The CV in the language of the page; Arabic readers get the French one. */
    cv: { label: string; href: string };
    scrollHint: string;
    boardLines: string[];
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    /** Quick facts written on a small chalkboard. */
    card: { title: string; rows: { label: string; value: string }[] };
    arc: { step: string; title: string; text: string }[];
    stats: Stat[];
  };
  lectures: {
    kicker: string;
    title: string;
    intro: string;
    groups: LectureGroup[];
  };
  wama: {
    kicker: string;
    title: string;
    problem: string;
    ownership: string;
    journey: Journey;
    highlightsTitle: string;
    highlights: { title: string; text: string }[];
    note: string;
  };
  audinex: {
    kicker: string;
    title: string;
    intro: string;
    role: string;
    workTitle: string;
    work: WorkItem[];
    journey: Journey;
    /** Names on the three 3D calculators, in the order of `work`. */
    screens: string[];
    facts: string[];
    links: { label: string; href: string }[];
  };
  kooul: {
    kicker: string;
    title: string;
    intro: string;
    role: string;
    workTitle: string;
    work: WorkItem[];
    journey: Journey;
    facts: string[];
    links: { label: string; href: string }[];
  };
  oraCash: {
    kicker: string;
    title: string;
    intro: string;
    role: string;
    workTitle: string;
    work: WorkItem[];
    journey: Journey;
    /** Labels drawn on the 3D phone screens. */
    screen: Record<"signUp" | "phone" | "code" | "next" | "signIn" | "balance" | "message" | "received", string>;
    chat: { contact: string; them1: string; me1: string; transferAmount: string; transferLabel: string; them2: string };
    facts: string[];
    links: { label: string; href: string }[];
  };
  subjects: {
    kicker: string;
    title: string;
    groups: { name: string; items: string[] }[];
  };
  path: {
    kicker: string;
    title: string;
    columns: { work: string; study: string };
    legend: Record<TimelineItem["kind"], string>;
    items: TimelineItem[];
  };
  office: {
    kicker: string;
    title: string;
    text: string;
    email: string;
    linkedin: string;
    cvs: { label: string; href: string }[];
    location: string;
    languages: string;
    form: {
      name: string;
      message: string;
      send: string;
      namePlaceholder: string;
      messagePlaceholder: string;
      errorName: string;
      errorMessage: string;
      subject: string;
    };
  };
  footer: { line: string; built: string };
  ui: { language: string; menu: string; close: string; caseStudy: string };
};
