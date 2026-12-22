/**
 * Note: every line of the text is drawn, one under another, in a box that grows
 * with them and is measured with bold / italic. Self-contained harness (mirrors
 * test/labels-caption.test.ts; does not import from it).
 */
import { describe, expect, it } from "vitest";
import {
  defaultStyleFor,
  hitTestKind,
  sceneOf,
  type Coords,
  type Drawing,
  type DrawingStyle,
  type Scene,
  type SceneItem,
} from "lightweight-charts-drawing";

// A fake 2D context whose width depends on bold (0.7) / plain (0.6), so a box measured without the
// style would be too narrow. The size is read from `ctx.font`, like the real measurement.
const fakeCtx = {
  font: "",
  measureText(text: string) {
    const size = Number(/(\d+(?:\.\d+)?)px/.exec(this.font)?.[1] ?? 14);
    return { width: text.length * size * (this.font.includes("bold") ? 0.7 : 0.6) };
  },
};
(globalThis as { document?: unknown }).document ??= {
  createElement: () => ({ getContext: () => fakeCtx }),
  body: {},
  addEventListener() {},
  removeEventListener() {},
};
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const W = 800;
const H = 500;
const FS = 14;
const P0 = { x: 300, y: 250 };

function baseCoords(): Coords {
  return {
    priceToY: (p) => H - p,
    yToPrice: (y) => H - y,
    isLog: () => false,
    timeToX: (t) => t as number,
    xToTime: (x) => x as never,
    barAt: () => null,
    timeToBarIndex: () => 0,
    barIndexToTime: () => 0 as never,
    bars: () => [],
    visibleTimeRange: () => null,
    indicatorValuesAt: () => [],
    pipSize: () => 0.01,
    addPriceLine: () => {
      throw new Error("not used");
    },
    removePriceLine: () => {},
    zoomToScreenRect: () => {},
    formatTime: () => "",
    timeAxis: () => ({ height: 28, width: W, fontSize: 12, fontFamily: "sans-serif" }),
    timeInfo: () => ({ timeZone: "UTC", intraday: false }),
  };
}

function note(text: string, style?: Partial<DrawingStyle>): Drawing {
  return {
    id: "dw_note",
    kind: "note",
    text,
    points: [
      { time: 0, price: 0 },
      { time: 1, price: 1 },
    ],
    style: { ...defaultStyleFor("note"), fontSize: FS, ...style },
  } as unknown as Drawing;
}

function flat(s: Scene): SceneItem[] {
  return s.flatMap((it) => (it.t === "group" ? flat(it.items) : [it]));
}

type TextItem = Extract<SceneItem, { t: "text" }>;
type RectItem = Extract<SceneItem, { t: "rect" }>;

function draw(d: Drawing, p1: { x: number; y: number }) {
  const items = flat(sceneOf(d, [P0, p1], { w: W, h: H, coords: baseCoords(), selected: false }));
  return {
    texts: items.filter((it): it is TextItem => it.t === "text"),
    rect: items.find((it): it is RectItem => it.t === "rect")!,
  };
}

const RIGHT = { x: 500, y: 250 };
const UP = { x: 300, y: 100 };
const DOWN = { x: 300, y: 400 };
const LEFT = { x: 100, y: 250 };

describe("Note multi-line", () => {
  it("three lines are three pre text items under each other in a box of lines x fs + 12", () => {
    const { texts, rect } = draw(note("a\nbb\nccc"), RIGHT);
    expect(texts.map((t) => t.text)).toEqual(["a", "bb", "ccc"]);
    texts.forEach((t, k) => {
      expect(t.pre).toBe(true);
      expect(t.x).toBe(rect.x + 8);
      expect(t.y).toBeCloseTo(rect.y + 6 + FS / 2 + k * FS);
    });
    expect(rect.h).toBe(3 * FS + 12);
    expect(rect.w).toBeCloseTo(3 * FS * 0.6 + 16);
  });

  it("a one-line Note keeps today's geometry: height fs + 12, text at the box middle", () => {
    const { texts, rect } = draw(note("abc"), RIGHT);
    expect(texts).toHaveLength(1);
    expect(rect.h).toBe(FS + 12);
    expect(texts[0].y).toBeCloseTo(rect.y + rect.h / 2);
  });

  it("a blank middle line stays a line", () => {
    const { texts, rect } = draw(note("a\n\nb"), RIGHT);
    expect(texts.map((t) => t.text)).toEqual(["a", "", "b"]);
    expect(rect.h).toBe(3 * FS + 12);
  });

  it("CRLF and a lone CR are one break each", () => {
    expect(draw(note("a\r\nb"), RIGHT).texts.map((t) => t.text)).toEqual(["a", "b"]);
    expect(draw(note("a\rb"), RIGHT).texts.map((t) => t.text)).toEqual(["a", "b"]);
  });

  it("Cyrillic and emoji pass through untouched", () => {
    expect(draw(note("Привіт\n😀 ok"), RIGHT).texts.map((t) => t.text)).toEqual(["Привіт", "😀 ok"]);
  });

  it("the four quadrants place the box from the new width and height", () => {
    const text = "a\nbb\nccc";
    const up = draw(note(text), UP).rect;
    expect(up.h).toBe(3 * FS + 12);
    expect(up.y).toBeCloseTo(UP.y - up.h);
    expect(up.x).toBeCloseTo(UP.x - up.w / 2);
    const right = draw(note(text), RIGHT).rect;
    expect(right.x).toBeCloseTo(RIGHT.x);
    expect(right.y).toBeCloseTo(RIGHT.y - right.h / 2);
    const down = draw(note(text), DOWN).rect;
    expect(down.y).toBeCloseTo(DOWN.y);
    expect(down.x).toBeCloseTo(DOWN.x - down.w / 2);
    const left = draw(note(text), LEFT).rect;
    expect(left.x).toBeCloseTo(LEFT.x - left.w);
    expect(left.y).toBeCloseTo(LEFT.y - left.h / 2);
  });

  it("the hit box is the grown box: inside its lower part hits, just below it misses", () => {
    const d = note("a\nbb\nccc");
    const pts = [P0, RIGHT];
    // right quadrant: the box is centred on P1.y = 250 and 3 x 14 + 12 = 54 high, so it spans 223..277
    const inside = { x: RIGHT.x + 10, y: 273 };
    const below = { x: RIGHT.x + 10, y: 289 };
    expect(hitTestKind(d, pts, inside, W, H, baseCoords())).toEqual({ hit: "body" });
    expect(hitTestKind(d, pts, below, W, H, baseCoords())).toBeNull();
  });

  it("empty text is one faint placeholder line", () => {
    const { texts, rect } = draw(note(""), RIGHT);
    expect(texts).toHaveLength(1);
    expect(texts[0].text).toBe("Add text");
    expect(texts[0].opacity).toBe(0.6);
    expect(rect.h).toBe(FS + 12);
  });

  it("the box is measured with bold and italic", () => {
    const plain = draw(note("abc"), RIGHT).rect.w;
    const bold = draw(note("abc", { bold: true }), RIGHT).rect.w;
    expect(plain).toBeCloseTo(3 * FS * 0.6 + 16);
    expect(bold).toBeCloseTo(3 * FS * 0.7 + 16);
    expect(bold).toBeGreaterThan(plain);
  });
});
