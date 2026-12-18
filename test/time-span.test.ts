/** Time span labels: daily bars across a daylight saving change read whole days. */
import { describe, expect, it } from "vitest";
import { spanSeconds, timeSpanText } from "../src/core/scene/text";

// New York midnights: 21/07/2026 is UTC-4, 30/12/2026 UTC-5.
const JUL_21 = Date.UTC(2026, 6, 21, 4) / 1000;
const DEC_30 = Date.UTC(2026, 11, 30, 5) / 1000;

describe("spanSeconds", () => {
  it("gives whole days between daily bars across a daylight saving change", () => {
    expect(timeSpanText(DEC_30 - JUL_21)).toBe("162d 1h");
    expect(timeSpanText(spanSeconds(JUL_21, DEC_30, false))).toBe("162d");
    expect(timeSpanText(spanSeconds(DEC_30, JUL_21, false))).toBe("-162d");
  });

  it("keeps the elapsed time on intraday charts", () => {
    expect(spanSeconds(JUL_21, DEC_30, true)).toBe(DEC_30 - JUL_21);
    expect(timeSpanText(spanSeconds(1000, 1000 + 5400, true))).toBe("1h 30m");
  });
});
