"use client";

import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/** Scroll position of a story (0..1): written by GSAP, read by the 3D scene every frame. */
export class StoryProgress {
  value = 0;

  moveTo(value: number) {
    this.value = value;
  }
}

export type SceneEnv = { webgl: boolean; reduced: boolean; small: boolean; chalkFont: string; bodyFont: string };

/** Event that asks the smooth scroller for an exact page position. */
export const SCROLL_TO_EVENT = "portfolio:scroll-to";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const envCache = new Map<string, SceneEnv>();

function readEnv(rtl: boolean): SceneEnv {
  const key = rtl ? "rtl" : "ltr";
  let env = envCache.get(key);
  if (!env) {
    const css = getComputedStyle(document.documentElement);
    const font = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    env = {
      webgl: supportsWebGL(),
      reduced: prefersReducedMotion(),
      small: window.matchMedia("(max-width: 1023px)").matches,
      chalkFont: font(rtl ? "--nf-arabic-chalk" : "--nf-chalk", "cursive"),
      bodyFont: font(rtl ? "--nf-arabic" : "--nf-body", "sans-serif"),
    };
    envCache.set(key, env);
  }
  return env;
}

const noopSubscribe = () => () => {};

/** Browser capabilities, read once per direction; null during server rendering. */
export const useSceneEnv = (rtl: boolean) =>
  useSyncExternalStore(
    noopSubscribe,
    () => readEnv(rtl),
    () => null,
  );

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

/** Scroll progress (0..1) as a plain position between steps (0..steps-1). */
export const linearStage = (progress: number, steps: number) => Math.min(steps - 1, Math.max(0, progress * steps - 0.5));

/** The same position, but resting on each step so it can be seen before the next move. */
export function restingStage(linear: number) {
  const i = Math.floor(linear);
  return i + smooth((linear - i - 0.12) / 0.76);
}

/** How present a step is: 1 on the step, 0 one step away. */
export const presence = (stage: number, step: number) => clamp01(1 - Math.abs(stage - step));

/** Small seeded generator, so scenes look the same on every visit. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
