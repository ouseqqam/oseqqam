import type { Content } from "@/content";
import { clamp01, smooth } from "@/lib/scene";

/** Draws the wallet's screens on a canvas used as the phone's display. An illustration, not the real app. */

export const SCREEN_W = 540;
export const SCREEN_H = 1130;

const NIGHT = "#15161f";
const CARD = "#22242f";
const MINT = "#2fe0b8";
const TEXT = "#f3f4f6";
const MUTED = "#8b90a0";

export type PhoneText = {
  labels: Content["oraCash"]["screen"];
  chat: Content["oraCash"]["chat"];
  rtl: boolean;
  font: string;
};

export function createScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = SCREEN_W;
  canvas.height = SCREEN_H;
  return canvas;
}

type Ctx = CanvasRenderingContext2D;

function panel(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function write(ctx: Ctx, t: PhoneText, text: string, x: number, y: number, size: number, color = TEXT, align: "start" | "center" | "end" = "start", weight = 600) {
  ctx.font = `${weight} ${size}px ${t.font}`;
  ctx.direction = t.rtl ? "rtl" : "ltr";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, t.rtl && align !== "center" ? SCREEN_W - x : x, y);
}

/** The arrow-like mark that suggests the product, drawn simply. */
function mark(ctx: Ctx, cx: number, cy: number, size: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.17;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(cx - size, cy - size * 0.55);
  ctx.lineTo(cx + size, cy - size * 0.55);
  ctx.lineTo(cx - size * 0.45, cy + size * 0.7);
  ctx.closePath();
  ctx.stroke();
}

function button(ctx: Ctx, t: PhoneText, label: string, y: number, pressed: number) {
  const g = pressed * 8;
  panel(ctx, 40 + g, y + g / 2, SCREEN_W - 80 - g * 2, 92 - g, 46, MINT);
  write(ctx, t, label, SCREEN_W / 2, y + 47, 32, "#0c1512", "center", 700);
}

function signUp(ctx: Ctx, t: PhoneText, p: number) {
  mark(ctx, SCREEN_W / 2, 210, 58, MINT);
  write(ctx, t, t.labels.signUp, SCREEN_W / 2, 350, 42, TEXT, "center", 700);
  write(ctx, t, t.labels.phone, 44, 450, 24, MUTED);
  panel(ctx, 40, 480, SCREEN_W - 80, 92, 24, CARD);
  const digits = "+212 6 •• •• •• ••";
  ctx.font = `600 32px ${t.font}`;
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.fillStyle = TEXT;
  ctx.fillText(digits.slice(0, Math.ceil(digits.length * clamp01(p * 2.2))), 66, 527);
  write(ctx, t, t.labels.code, 44, 640, 24, MUTED);
  for (let i = 0; i < 4; i++) {
    const on = p > 0.5 + i * 0.09;
    panel(ctx, 40 + i * 119, 670, 103, 116, 24, CARD);
    if (on) {
      ctx.fillStyle = MINT;
      ctx.beginPath();
      ctx.arc(91 + i * 119, 728, 13, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  button(ctx, t, t.labels.next, 930, p > 0.9 ? 1 : 0);
}

function signIn(ctx: Ctx, t: PhoneText, p: number) {
  write(ctx, t, t.labels.signIn, SCREEN_W / 2, 190, 42, TEXT, "center", 700);
  // Unlock ring
  const done = smooth(p * 1.6);
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  ctx.strokeStyle = CARD;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 440, 128, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = MINT;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 440, 128, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * done);
  ctx.stroke();
  panel(ctx, SCREEN_W / 2 - 46, 425, 92, 74, 16, done > 0.98 ? MINT : TEXT);
  ctx.strokeStyle = done > 0.98 ? MINT : TEXT;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2 + (done > 0.98 ? 22 : 0), 424, 30, Math.PI, 0);
  ctx.stroke();
  // The balance slides up once it opens
  const up = smooth((p - 0.55) / 0.35);
  ctx.save();
  ctx.globalAlpha = up;
  ctx.translate(0, (1 - up) * 80);
  panel(ctx, 40, 690, SCREEN_W - 80, 250, 34, MINT);
  write(ctx, t, t.labels.balance, 76, 755, 27, "#0c3b30");
  write(ctx, t, "1 250 DH", 76, 830, 62, "#0c1512", "start", 700);
  mark(ctx, t.rtl ? 100 : SCREEN_W - 100, 880, 28, "#0c3b30");
  ctx.restore();
}

function bubble(ctx: Ctx, t: PhoneText, text: string, y: number, mine: boolean, shown: number) {
  if (shown <= 0) return;
  ctx.font = `500 27px ${t.font}`;
  const words = text.split(" ");
  const lines: string[] = [""];
  for (const w of words) {
    const next = `${lines[lines.length - 1]} ${w}`.trim();
    if (ctx.measureText(next).width > 320) lines.push(w);
    else lines[lines.length - 1] = next;
  }
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 52;
  const h = lines.length * 38 + 34;
  const right = mine !== t.rtl;
  const x = right ? SCREEN_W - 34 - w : 34;
  ctx.save();
  ctx.globalAlpha = shown;
  ctx.translate(0, (1 - shown) * 30);
  panel(ctx, x, y, w, h, 28, mine ? MINT : CARD);
  ctx.direction = t.rtl ? "rtl" : "ltr";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = mine ? "#0c1512" : TEXT;
  lines.forEach((l, i) => ctx.fillText(l, x + w / 2, y + 37 + i * 38));
  ctx.restore();
}

function chatFrame(ctx: Ctx, t: PhoneText, name: string) {
  panel(ctx, 0, 0, SCREEN_W, 168, 0, "#1b1d27");
  const cx = t.rtl ? SCREEN_W - 82 : 82;
  ctx.fillStyle = MINT;
  ctx.beginPath();
  ctx.arc(cx, 112, 36, 0, Math.PI * 2);
  ctx.fill();
  write(ctx, { ...t, rtl: false }, name.slice(0, 1), cx, 114, 34, "#0c1512", "center", 700);
  write(ctx, t, name, 138, 112, 31, TEXT, "start", 700);
  panel(ctx, 34, SCREEN_H - 132, SCREEN_W - 68, 84, 42, CARD);
  write(ctx, t, t.labels.message, 70, SCREEN_H - 89, 26, MUTED, "start", 500);
}

function money(ctx: Ctx, t: PhoneText, y: number, title: string, shown: number, mine: boolean) {
  if (shown <= 0) return;
  const w = 372;
  const x = mine !== t.rtl ? SCREEN_W - 34 - w : 34;
  ctx.save();
  ctx.globalAlpha = Math.min(1, shown * 1.5);
  ctx.translate(x + w / 2, y + 95);
  ctx.scale(0.8 + 0.2 * shown, 0.8 + 0.2 * shown);
  ctx.translate(-w / 2, -95);
  panel(ctx, 0, 0, w, 190, 32, "#f7f5ee");
  ctx.fillStyle = MINT;
  ctx.beginPath();
  ctx.arc(66, 74, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0c1512";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(51, 75);
  ctx.lineTo(62, 87);
  ctx.lineTo(82, 62);
  ctx.stroke();
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#15161f";
  ctx.font = `700 50px ${t.font}`;
  ctx.fillText(t.chat.transferAmount, 122, 76);
  ctx.direction = t.rtl ? "rtl" : "ltr";
  ctx.textAlign = "center";
  ctx.fillStyle = "#5d6472";
  ctx.font = `600 23px ${t.font}`;
  ctx.fillText(title, w / 2, 148);
  ctx.restore();
}

const base = (ctx: Ctx) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = NIGHT;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
};

/** `x` is the position in the story: 0 sign-up, 1 sign-in, 2 chat, 3 transfer. */
export function drawSender(canvas: HTMLCanvasElement, t: PhoneText, x: number) {
  const ctx = canvas.getContext("2d")!;
  base(ctx);
  const step = Math.min(2, Math.floor(x + 0.5));
  const slide = smooth((x + 0.5 - step) / 0.16);
  const into = (s: number) => clamp01((x + 0.42 - s) / 0.75);
  const screens = [
    () => signUp(ctx, t, into(0)),
    () => signIn(ctx, t, into(1)),
    () => {
      const p = clamp01((x - 1.62) / 0.7);
      chatFrame(ctx, t, t.chat.contact);
      bubble(ctx, t, t.chat.them1, 230, false, smooth(p * 3));
      bubble(ctx, t, t.chat.me1, 380, true, smooth(p * 3 - 1.4));
      money(ctx, t, 540, t.chat.transferLabel, smooth((x - 2.45) / 0.25), true);
      bubble(ctx, t, t.chat.them2, 770, false, smooth((x - 2.78) / 0.15));
    },
  ];
  const direction = t.rtl ? -1 : 1;
  if (step > 0 && slide < 1) {
    ctx.save();
    ctx.translate(-SCREEN_W * slide * direction, 0);
    screens[step - 1]();
    ctx.restore();
    ctx.save();
    ctx.translate(SCREEN_W * (1 - slide) * direction, 0);
    ctx.fillStyle = NIGHT;
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    screens[step]();
    ctx.restore();
  } else {
    screens[step]();
  }
}

/** The friend's phone, where the money lands. */
export function drawReceiver(canvas: HTMLCanvasElement, t: PhoneText, x: number) {
  const ctx = canvas.getContext("2d")!;
  base(ctx);
  chatFrame(ctx, t, "Oussama");
  bubble(ctx, t, t.chat.them1, 230, true, 1);
  bubble(ctx, t, t.chat.me1, 380, false, 1);
  money(ctx, t, 540, t.labels.received, smooth((x - 2.66) / 0.2), false);
  bubble(ctx, t, t.chat.them2, 770, true, smooth((x - 2.78) / 0.15));
}
