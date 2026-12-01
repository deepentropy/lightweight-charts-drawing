/*
 * Elliott wave labels (TV line-tool-elliott, module 910357): where each label
 * sits and its hit box, shared by the scene and the hit test.
 */
import type { Pt } from "../_shared";
import type { Drawing } from "../types";
import { ELLIOTT_DEFAULT_DEGREE } from "../specs";

/** Degree 0 (Supermillennium) … 14 (Minuscule), factory 7 (Intermediate).
 *  With t = 14 − degree: label group = floor(t / 3), decoration = none /
 *  brackets / circle by t % 3. Group styles (font / circle / bold):
 *  0 = 11 / 14 / bold, 1 = 16 / 22, 2 = 18 / 22, 3 = 20 / 28, 4 = 24 / 36 /
 *  bold; circle border 1px. */
const ELLIOTT_GROUP_STYLE: { font: number; circle: number; bold: boolean }[] = [
  { font: 11, circle: 14, bold: true },
  { font: 16, circle: 22, bold: false },
  { font: 18, circle: 22, bold: false },
  { font: 20, circle: 28, bold: false },
  { font: 24, circle: 36, bold: true },
];
const ELLIOTT_BASE_LABELS: Record<string, string[]> = {
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"],
};
const ROMAN = ["0", "i", "ii", "iii", "iv", "v"];

/** Label sets: impulse 1-5, i-v, 1-5, I-V, 1-5; the letter waves upper /
 *  lower / upper / lower / upper. */
function elliottLabels(kind: string, group: number): string[] {
  const base = ELLIOTT_BASE_LABELS[kind] ?? [];
  if (kind === "elliott-impulse") {
    if (group === 1) return ROMAN;
    if (group === 3) return ROMAN.map((r) => r.toUpperCase());
    return base;
  }
  return group % 2 === 1 ? base.map((l) => l.toLowerCase()) : base;
}

export type ElliottLabel = {
  /** The wave point it names. */
  index: number;
  text: string;
  /** Centre of the label (and of its circle). */
  cx: number;
  cy: number;
  /** Half the circle size: the hit box is the square of the circle. */
  radius: number;
  font: number;
  bold: boolean;
  deco: "" | "brackets" | "circle";
};

/** The labels shown, centred yOffset 10 + half the circle size off each
 *  point; the side alternates along the wave, starting from the sign of
 *  p2.y − p1.y (1 = below). The "0" origin label shows only while the
 *  anchors do (`anchors`: hover / selection). */
export function elliottLabelLayout(d: Drawing, pts: Pt[], anchors: boolean): ElliottLabel[] {
  const degree = Math.max(0, Math.min(14, Math.round(d.style.elliottDegree ?? ELLIOTT_DEFAULT_DEGREE)));
  const t = 14 - degree;
  const group = Math.floor(t / 3);
  const deco = (["", "brackets", "circle"] as const)[t % 3];
  const gs = ELLIOTT_GROUP_STYLE[group];
  const labels = elliottLabels(d.kind, group);
  const offset = 10 + gs.circle / 2;
  const start = pts.length > 2 ? Math.sign(pts[2].y - pts[1].y) : 1;
  const out: ElliottLabel[] = [];
  pts.forEach((pt, i) => {
    if (i === 0 && !anchors) return;
    const side = i % 2 === 0 ? start : -start;
    const l = labels[i] ?? String(i);
    out.push({
      index: i, text: deco === "brackets" ? `(${l})` : l, cx: pt.x, cy: pt.y + (side === 1 ? offset : -offset),
      radius: gs.circle / 2, font: gs.font, bold: gs.bold, deco,
    });
  });
  return out;
}
