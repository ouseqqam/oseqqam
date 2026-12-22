/**
 * Draws chalk writing on a 2D canvas that is used as the chalkboard texture.
 * `progress` (0..1) reveals the writing stroke by stroke, like a hand writing it.
 */
export type BoardWriting = {
  lines: string[];
  rtl: boolean;
  fontFamily: string;
};

const W = 2048;
const H = 1024;
const MAX_LINE = 1130;
const CHALK = "rgba(236, 232, 220, 0.92)";
const PEN = "rgba(214, 73, 51, 0.95)";
const LAMP = "rgba(242, 181, 74, 0.9)";

let speckle: HTMLCanvasElement | null = null;

function getSpeckle() {
  if (speckle) return speckle;
  speckle = document.createElement("canvas");
  speckle.width = W;
  speckle.height = H;
  const ctx = speckle.getContext("2d")!;
  for (let i = 0; i < 26000; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.6})`;
    const s = Math.random() * 2.4 + 0.4;
    ctx.fillRect(Math.random() * W, Math.random() * H, s, s);
  }
  return speckle;
}

const segment = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

export function createBoardCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  return canvas;
}

function revealText(
  ctx: CanvasRenderingContext2D,
  text: string,
  y: number,
  size: number,
  amount: number,
  writing: BoardWriting,
  color = CHALK,
) {
  if (amount <= 0) return { start: 0, end: 0 };
  ctx.save();
  ctx.font = `700 ${size}px ${writing.fontFamily}`;
  ctx.direction = writing.rtl ? "rtl" : "ltr";
  ctx.textBaseline = "alphabetic";
  let width = ctx.measureText(text).width;
  // Long lines shrink so that they never reach the drawing on the other half
  if (width > MAX_LINE) {
    ctx.font = `700 ${(size * MAX_LINE) / width}px ${writing.fontFamily}`;
    width = ctx.measureText(text).width;
  }
  const margin = 170;
  const start = writing.rtl ? W - margin : margin;
  const left = writing.rtl ? start - width : start;

  ctx.beginPath();
  const visible = width * amount + 4;
  ctx.rect(writing.rtl ? left + width - visible : left - 4, y - size, visible + 8, size * 1.5);
  ctx.clip();

  ctx.fillStyle = color;
  ctx.textAlign = writing.rtl ? "right" : "left";
  ctx.shadowColor = "rgba(236,232,220,0.25)";
  ctx.shadowBlur = 6;
  ctx.fillText(text, start, y);
  ctx.restore();
  return { start: left, end: left + width };
}

function chalkLine(ctx: CanvasRenderingContext2D, points: [number, number][], amount: number, color = CHALK, width = 7) {
  if (amount <= 0) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  const total = points.length - 1;
  const reach = amount * total;
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i <= total; i++) {
    const t = Math.min(1, reach - (i - 1));
    if (t <= 0) break;
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    ctx.lineTo(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawBoard(canvas: HTMLCanvasElement, writing: BoardWriting, progress: number) {
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, W, H);

  // Old eraser smudges
  ctx.save();
  for (const [x, y, rx, ry] of [
    [520, 300, 420, 120],
    [1500, 720, 380, 110],
    [1150, 220, 300, 80],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.08);
    ctx.scale(rx, ry);
    const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    haze.addColorStop(0, "rgb(255 255 255 / 0.055)");
    haze.addColorStop(1, "rgb(255 255 255 / 0)");
    ctx.fillStyle = haze;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  ctx.restore();

  const [first = "", second = "", third = ""] = writing.lines;

  const l1 = revealText(ctx, first, 300, 150, segment(progress, 0, 0.32), writing);
  // Wavy underline under the first line
  const u = segment(progress, 0.3, 0.42);
  if (u > 0 && l1.end > l1.start) {
    const pts: [number, number][] = [];
    for (let x = l1.start; x <= l1.end; x += 30) pts.push([x, 340 + Math.sin(x / 40) * 6]);
    if (writing.rtl) pts.reverse();
    chalkLine(ctx, pts, u, LAMP, 6);
  }

  revealText(ctx, second, 500, 112, segment(progress, 0.42, 0.62), writing);

  const third3 = revealText(ctx, third, 880, 120, segment(progress, 0.66, 0.86), writing);

  // Red-pen circle around the last line
  const c = segment(progress, 0.88, 1);
  if (c > 0 && third3.end > third3.start) {
    ctx.save();
    ctx.strokeStyle = PEN;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    const cx = (third3.start + third3.end) / 2;
    const rx = (third3.end - third3.start) / 2 + 60;
    ctx.beginPath();
    ctx.ellipse(cx, 845, rx, 95, -0.04, -Math.PI * 0.6, -Math.PI * 0.6 + Math.PI * 2.15 * c);
    ctx.stroke();
    ctx.restore();
  }

  // Chalk texture: knock tiny holes into everything drawn
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.drawImage(getSpeckle(), 0, 0);
  ctx.restore();
}

export function createScreenCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0b1210";
  ctx.fillRect(0, 0, 512, 320);
  const palette = ["#f2b54a", "#7fc8a9", "#ece8dc", "#d64933", "#8fa3c8"];
  let y = 30;
  for (let i = 0; i < 12; i++) {
    let x = 24 + (i % 4 === 0 ? 0 : 24 * ((i % 3) + 1));
    const words = 2 + ((i * 7) % 4);
    for (let w = 0; w < words; w++) {
      const len = 30 + ((i * 13 + w * 29) % 80);
      ctx.fillStyle = palette[(i + w) % palette.length];
      ctx.globalAlpha = 0.85;
      ctx.fillRect(x, y, len, 9);
      x += len + 12;
    }
    y += 22;
  }
  return canvas;
}
