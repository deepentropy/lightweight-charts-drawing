// #43: Elliott wave labels take the mouse in the square of their circle and grab their point;
// a hidden wave line takes none (measured on the reference app).
import { describe, expect, it } from "vitest";
import { defaultStyleFor, hitTestKind, sceneOf, type Drawing, type DrawingStyle, type Pt } from "../src";

const W = 800;
const H = 500;
function d(style: Partial<DrawingStyle> = {}): Drawing {
  const kind = "elliott-correction";
  return { id: kind, kind, points: [], style: { ...defaultStyleFor(kind), ...style } } as unknown as Drawing;
}
// 0 low, A peak, B trough, C peak: B below A, so A and C label above, B below.
const PTS: Pt[] = [{ x: 100, y: 400 }, { x: 200, y: 150 }, { x: 300, y: 300 }, { x: 400, y: 100 }];
const hit = (dr: Drawing, c: Pt, selected = false) => hitTestKind(dr, PTS, c, W, H, null, selected);

describe("Elliott labels (#43)", () => {
  it("a label grabs its point within the square of its circle (default degree: 22 px, 21 px off)", () => {
    for (const showWave of [true, false]) {
      expect(hit(d({ showWave }), { x: 400, y: 79 })).toEqual({ hit: "handle", handleIndex: 3 });
      expect(hit(d({ showWave }), { x: 410, y: 69 })).toEqual({ hit: "handle", handleIndex: 3 });
      expect(hit(d({ showWave }), { x: 300, y: 321 })).toEqual({ hit: "handle", handleIndex: 2 });
      expect(hit(d({ showWave }), { x: 413, y: 79 })).toBeNull();
    }
  });

  it("the 0 label takes the mouse only while it shows", () => {
    expect(hit(d(), { x: 100, y: 421 })).toBeNull();
    expect(hit(d(), { x: 100, y: 421 }, true)).toEqual({ hit: "handle", handleIndex: 0 });
  });

  it("the wave line is the body only while it shows; the points stay handles", () => {
    const mid = { x: 250, y: 225 };
    expect(hit(d(), mid)).toEqual({ hit: "body" });
    expect(hit(d({ showWave: false }), mid)).toBeNull();
    expect(hit(d({ showWave: false }), { x: 300, y: 300 })).toEqual({ hit: "handle", handleIndex: 2 });
  });

  it("scene: hit boxes on the labels, no line target with the wave hidden", () => {
    const scene = (showWave: boolean) => sceneOf(d({ showWave }), PTS, { w: W, h: H, coords: null, selected: false })!;
    const targets = (showWave: boolean) => scene(showWave).filter((it) => it && !("inert" in it && it.inert));
    const boxes = targets(false).filter((it) => it?.t === "rect");
    expect(boxes.map((b) => b && b.t === "rect" && [b.x, b.y, b.w])).toEqual([[189, 118, 22], [289, 310, 22], [389, 68, 22]]);
    expect(targets(false).some((it) => it?.t === "polyline")).toBe(false);
    expect(targets(true).some((it) => it?.t === "polyline")).toBe(true);
  });
});
