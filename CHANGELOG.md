# Changelog

## Unreleased

### Changed

- Pattern and Elliott tools: the placement preview is the real tool over the points placed so far
  plus the cursor, instead of a bare line. The fills, ratios and labels of the legs that already
  exist show while the next point is aimed (XABCD: the X-A-B triangle and its ratio before B is
  clicked). The cursor does not stand in for the other missing points, so no zero leg or `∞` ratio
  shows. The triangle pattern keeps a lettered line until it has all its points. Head and shoulders
  shows the captions of the finished drawing, through `formatLabel`. The stored drawing is unchanged.

## 0.12.2 (18/12/2026)

### Fixed

- Time span labels (#47): on daily and longer charts the date range, the trend line stats and the forecast read whole
  days across a daylight saving change (162d, not 161d 23h).

## 0.12.1 (16/12/2026)

### Changed

- Demo and tool list (#46): the Elliott tools are titled impulse, correction, triangle, double combination and triple
  combination; Crossline in one word. Titles only, the tool kinds are unchanged.

## 0.12.0 (16/12/2026)

### Changed (breaking)

- The exported anchor colour constant is `ANCHOR_COLOR` (#45): it drops the prefix that carried another product's
  initials. Same value; change the name in your imports.

## 0.11.3 (15/12/2026)

### Changed

- The package description and keywords, README, demo, tool list and source comments describe the library in its own
  terms (#44). Internal text layout helpers have descriptive names (`kinds/text-layout.ts`); the package entry and the
  saved JSON format are unchanged.
- Position tools: the three small images of the forecast marks (clock, success, failure) are redrawn at the same sizes.

## 0.11.2 (01/12/2026)

### Fixed

- Level, grid and box tools (#40): a mouse press inside them no longer always grabs the drawing.
  These tools hit-tested their whole bounding box as the body, so the chart could not be dragged
  between their lines, the fill switches had no effect on hits, and the box hid the lines of the
  drawings under it.
  - Fib retracement, trend-based fib extension, fib circles, Gann box, Gann square and Gann square
    fixed (like the fib channel): the drawn level, grid, fan and arc lines and the fib trend line
    are the body; the gaps are a background hit while the fill is on (Gann box: the price-level
    bands with Background, the time-level bands with the vertical fill), else nothing. A mouse press
    between the lines pans the chart, selected or not.
  - Price range, date range, date and price range, long and short position (like the rectangle):
    the drawn lines (price / time lines, distance lines, the border when drawn, entry / target /
    stop lines) are the body; the box is a background hit, the body while selected. The ranges'
    box hits only while filled; the position zones are always filled.
  - Fib retracement and extension levels past the anchors (1.618 and up) and fib circle rings past
    ratio 1 are now grabbable: they were outside the old box. The date range box follows
    `extendTop` / `extendBottom`.
  - Touch: a touch in a gap still grabs the drawing while the fill is on; with the fill off it no
    longer does, and a line under the drawing now wins the touch (#30).
- Elliott waves (#43): each wave label takes the mouse in the square of its circle (22 px at the
  default degree); a press selects the wave and a drag moves that wave point to the cursor. With the
  wave line hidden (`showWave: false`) the line no longer takes the mouse: only the labels and the
  points do, so a press between them reaches the chart or the drawing under it. The "0" label takes
  the mouse only while it shows.

## 0.11.1 (19/11/2026)

### Added

- Touch tap duration (#39): `DrawingManager` option `tapMaxDuration` (ms, default 240, the
  lightweight-charts long tap). A touch or pen press on an unselected drawing selects it only when it
  lifts within that time, so a long press (a host's context menu) no longer selects as well.
  `Infinity` restores the 0.11.0 behaviour.
- Second finger (#39): `DrawingManager` option `secondFingerPinch` (default false). A second finger
  still cancels an unfinished touch placement, but the chart now stays held (no pan, no pinch) until
  every finger has lifted, so the pinch that cancelled no longer zooms the chart. A second finger
  during a drag also keeps the chart held past the first lift. `true` gives the chart pan and pinch
  back at once (0.11.0).

### Changed

- `gestureEnd` (#39) also fires when a placement is dropped without a drawing: by a second finger, by
  Escape on pending points, or by a touch press of a placement that the browser cancels or that lifts
  outside the pane, when no point is left pending.

### Documentation

- `touchHitTolerance` (#39) is the whole slop on each side of a stroke, not an amount added to the
  6 px mouse slop: 16 hits within 16 px (a 32 px band), 22 gives the 44 px touch target of the
  platform guidelines.

## 0.11.0 (19/11/2026)

### Added

- Touch hit tolerance (#33): `DrawingManager` option `touchHitTolerance` (px, e.g. 16; also
  `setTouchHitTolerance()`) widens hit testing for touch and pen presses only: handles, strokes,
  text boxes, markers and table edges grow by the difference over the 6 px mouse slop. The drawing
  that the mouse slop hits still wins over one only the wide slop reaches. Off by default; the mouse
  is unchanged. `hitTestKind` takes the slop as an optional last argument for hosts that hit-test
  themselves.

### Changed

- Touch and pen, selection (#35): a press on an unselected drawing no longer holds the chart. A
  swipe that starts on it pans the chart; a tap (released within 10 px of the press)
  selects it at the release. A selected drawing and its handles still drag at once. Mouse unchanged.
- Touch and pen, placement (#37): the first point of a multi-point tool still lands at the press;
  later points and one-point tools (text included) follow the finger and are placed where it lifts
  (pointercancel places nothing). A second finger cancels the unfinished drawing, the pending points
  or the brush stroke, gives the chart its pinch back and keeps the tool armed. Mouse unchanged.
- Handles: a press within range of several anchors grabs the nearest one, not the first in index
  order (a short line's far end, a small rectangle's edge midpoint, a brush's end).

## 0.10.1 (16/11/2026)

### Fixed

- Selected rectangle, circle and ellipse (#32): the fill of the selected shape is its body
  (`{ hit: "body" }`), so a mouse press inside it keeps the selection and drags it, and a right-click
  there is the drawing's. Unselected, the fill still lets a mouse press through to the chart (#31).
  The other filled tools keep a background-only fill.

## 0.10.0 (16/11/2026)

### Changed

- Filled areas, mouse (#31): the `DrawingManager` ignores a mouse or pen press on a fill (no hover,
  selection, drag or double-click), so a drag inside a filled rectangle, circle, channel or pattern
  pans the chart; the outline, text and handles select and move the drawing. A touch on a fill still counts as the drawing's body. `pickTopmostHit(items, test,
  { fills: false })` drops the fill hits for hosts that hit-test themselves (the default keeps them).
- Filled areas (#30): a press inside a fill is a background hit (`{ hit: "body", background: true }`, TV
  MOVEPOINT_BACKGROUND). It ranks below the handles, strokes and text of every drawing, so a filled
  rectangle on top no longer hides the trend line under it; `pickTopmostHit(items, test)` (exported)
  applies that order for hosts that hit-test themselves. Background hits: rectangle, circle, ellipse,
  triangle, rotated rectangle, sector, parallel channel, pitchforks, fib channel, closed polyline,
  XABCD / cypher / triangle pattern fills.

### Fixed

- Rectangle, circle, ellipse, triangle, rotated rectangle, sector and the XABCD / cypher / triangle
  pattern fills (#30): with Background off the interior no longer hits (a press passes through to the
  chart); the border still hits. The outline of these shapes now hits with the stroke tolerance.

## 0.9.0 (10/11/2026)

### Added

- `setNumberFormat({ formatNumber, formatPercent, formatVolume })` (#29): a host number format for
  every number the drawings draw (ruler and range stats, position and forecast labels, price notes
  and labels, channel / fib / Gann prices, coefficients, pattern ratios, Pearson's r, volumes), so a
  host can write "1 234,56", "−5,81%", "103,47 M". `setNumberFormat(undefined)` restores the English
  text; `getNumberFormat()`, `ENGLISH_NUMBER_FORMAT` and the `NumberFormat` type are exported.
  Without a format nothing changes (tests pin the English text).

## 0.8.0 (09/11/2026)

### Added

- `formatLabel` label `caption` (#26): the fixed words the scenes draw reach the hook before they are measured:
  the head and shoulders point names (`Left Shoulder`, `Head`, `Right Shoulder`), the position forecast's
  `SUCCESS` / `FAILURE` banner and the faint placeholder of an empty text drawing (`Add text`, `Note`, …).
  The text-tool layouts (`textToolLayout`, `noteLayout`, `pinLayout`, `commentLayout`, `calloutLayout`,
  `toolText`, `annText`) and scenes (`sceneTextTool`, `scenePin`, `sceneTextNote`, `sceneComment`,
  `sceneCallout`, `sceneHeadAndShoulders`, `sceneLabeledPolyline`) take an optional last `coords` argument for
  it; hit tests pass theirs, so a translated placeholder is hit where it is drawn. Without a hook nothing changes.

## 0.7.0 (08/11/2026)

### Added

- `keyboard` option (`DrawingManagerOptions`): `false` adds no window key listener, so Delete / Backspace / Escape never change drawings or the selection (hosts with their own key policy).
- `DrawingManager.cancelPending()`: cancels a half-placed drawing and its preview, keeps the armed tool (a host calls it when another tool or the cursor is chosen mid-placement).
- `formatLabel` option (`DrawingManagerOptions`, also `Coords.formatLabel`):
  host text for every on-canvas label (field names, numbers, dates) with raw
  values; `DrawingLabel` / `LabelFormatter` types exported. Without it the
  labels are unchanged.
- `DrawingManager.setFormatLabel(fn)` swaps the label hook after construction and
  repaints (live language switch); `setFormatLabel(undefined)` restores the defaults.
- Every label the `formatLabel` hook receives carries `kind` (the drawing's tool)
  and `drawingId` (`"__preview__"` while placing), so a host can tell which drawing
  a label belongs to. `LabelContext` type exported.
- `formatLabel` row-level label `stats-row` for each stats-box row of the trend-line family
  and the range tools (`text` = library join, `row`, `parts` = the piece labels); return
  `undefined` to keep the join. Position and forecast labels already carry all raw values and
  stay one label (rule and table in the code API reference).
- `magnetSource` option: the host supplies the magnet candidates (`{ time, values }` or
  `null`) for the cursor's time instead of the series OHLC. A host with several panes
  feeds one time grid through `bars` but needs per-pane candidates (for example an
  indicator line value). The point takes the returned bar time and the exact price;
  `null`, an empty list or a throwing source means no snap.
- `dragToPlace` option: press places point 1 and release places point 2 of a tool with two
  or more fixed points; a movement under 3 px is a click, so click-click still works.
  Default `false` keeps the current placement. With `keyboard: false`, Shift / Ctrl / Cmd
  are read from the drag's pointer events (the release included).
- `clampToPane` option: with a point pending, a press outside the pane is accepted and lands
  on the nearest pane edge (as in TradingView). The pointer of a handle or body drag, a
  `dragToPlace` release and the placement preview are kept inside the pane; a body drag can
  still move the drawing's other anchors past the edge. Default `false` keeps the current
  behaviour (outside presses are ignored).
- `interactive` option and `setInteractive(on)`: a view-only manager paints its drawings
  but takes no pointer input (no placement, selection, drag, hover, double-click) and no
  key action (Escape, Delete / Backspace), and stops no event, so the chart pans and zooms
  over them. `setInteractive(false)` also clears the selection and a half-placed drawing.
  Useful for a read-only or phone view and for a host with several managers where only
  one is armed.

### Fixed

- With `keyboard: false`, Shift and Ctrl / Cmd are read from the pointer events (`shiftKey`, `ctrlKey` / `metaKey`) of every handled `pointerdown` / `pointermove`, so angle snap, axis lock and the magnet inversion still work; the placement preview follows the modifiers of the latest `pointermove`. With `keyboard: true` or omitted, only key presses drive them, exactly as in 0.6.3.
- Touch: a held gesture (drawing drag, placement, brush) ended by `pointercancel`
  left the chart's pan / zoom off and stopped the drag; it now releases on cancel,
  keeps `touchmove` for the drag, and a second finger no longer places points.
- A time inside the still-open last bar (e.g. a 1 minute point seen on the daily chart
  of the same day) was drawn part-way into the future instead of on that bar. Without
  a host calendar, times after the last bar now sit on whole future bars, and an x in
  the future gives the open time of its nearest future bar.
  Future points saved by earlier versions at a fraction of a bar now sit on the whole bar
  that holds them (up to one bar to the left).
- A manager on a series whose pane was added in the same frame threw `Value is undefined`
  from `chart.paneSize()` during the primitive's view update (the pane is in the chart model
  before its widget exists), which broke the host's series / pane update. The pane is now
  treated as empty until it has a size.

## 0.6.3 (02/11/2026)

### Added

- Agent guide for coding agents: `skills/lightweight-charts-drawing/` (SKILL.md,
  references, examples tested in CI) and `AGENTS.md`, shipped in the package (#7).

## 0.6.2 (15/10/2026)

### Changed

- Drawing points are on whole bars, as in the reference app: a time between
  two bars (a point drawn on another interval, a time in a gap between
  sessions) is drawn on the bar that holds it, the last bar opening at or
  before it (`timeToX`, `timeToBarIndex`, `timeToXFallback`); it was
  interpolated between the two bars. The stored time is kept, so the point
  comes back to its own bar on its own interval.
- Drags follow the reference line tool rules: a point that stays on its bar
  keeps its stored time (price-only anchor drags and body moves), a point
  moved to another bar takes that bar's open time (`applyDrag`,
  `translateDrawing`).

### Added

- `FutureAxis.pastSlots` / `pastTime` (optional): bars before the first
  loaded bar on the host's trading calendar (whole bars both ways); without
  them, calendar time with the median bar interval as before.
- `FutureAxis.timeKey` (optional): where a time sits when the bar that holds
  it is looked for (a host maps a daily bar time to its session open).
- `FutureAxis` exported from the package entry.
- Unit tests (`npm test`, vitest).

## 0.6.1 (15/10/2026)

### Added

- `makeCoords(..., getFuture)` (optional 6th argument, `FutureAxis`): bars
  after the last bar on the symbol's trading calendar, given by the host
  (`slots(time, lastTime)`, `time(k, lastTime)`). With it a point placed after
  the last bar takes the open time of its nearest future bar, a future time is
  drawn on the future bar that holds it (`timeToX`, `xToTime`,
  `timeToBarIndex`, `barIndexToTime`, `timeToXFallback`). Without it, calendar
  time with the median bar interval as before.

## 0.6.0 (13/10/2026)

### Added

- `Coords.lowerTimeframe` (optional): bars of the chart symbol on a lower
  timeframe (`bars(resolution, from)`, `barEnd(time)`, `seconds`). The fixed
  range and anchored volume profiles are built from them (timeframe by the
  span of the range: the first of 1, 5, 15, 30, 60, 240 minutes or 1 day
  giving fewer than 5000 bars) and fall back to the chart bars without it.
- Core `kinds/vbp-engine`: the volume profile engine (rows, allocation,
  direction, POC, value area, lower-timeframe choice) shared with the
  OpenTrader profile studies.

### Changed

- Volume profiles follow the reference rules: high / low rounded to the tick,
  "Number Of Rows" picks the ticks per row whose row count is closest to the
  input (rows may pass the high), "Ticks Per Row" rows sit on multiples of the
  row size, a doji's direction comes from the previous close, the value area
  adds the larger neighbour row only while it fits in the value area volume,
  and the POC of equal rows is the one closest to the middle.

## 0.5.1 (08/10/2026)

### Added

- Core `vwapLast(drawing, bars)` (`src/core/kinds/data-series`): the anchored
  VWAP and its deviation at the last bar of any bars of the symbol, not only
  a chart's. `vwapLastValue` is unchanged.

## 0.5.0 (08/10/2026)

### Added

- `DrawingManager.setHidden(id, hidden)`: hide / show one drawing without
  removing it (the drawing's `hidden` flag, saved with it).
- `DrawingManager.setDrawingsVisible(visible)` / `drawingsVisible()` and the
  `visibility` event: hide / show every drawing at once (TradingView "Hide
  all drawings"). Not saved, the drawings are untouched. Hiding disarms the
  tool; arming a tool shows the drawings again.
- Demo: hide all button, hide button in the selection bar.

### Fixed

- A drawing that stops being shown (`hidden`, per-interval visibility) leaves
  the selection and the hover: Delete could remove a drawing that was not
  drawn.

## 0.4.0 (02/10/2026)

### Added

- `fibLevelAt` is exported from the package entry.

### Changed

- `VERSION` is read from `package.json` at build time (vite `define`), so it
  cannot stay behind the package version again.

## 0.3.0 (02/10/2026)

### Added

- `fibLevelAt(d, pts, cursor, w, coords)` (`src/core/scene/fib.ts`): the fib
  retracement / trend-based extension level line under the cursor (within
  6 px): its index in the level list, y, x-range and level text x. For hosts
  that edit a level's text on the chart. Not exported from the package entry.

### Changed

- Anchored VWAP: an unset `fillBackground` draws the band #1 fill (TradingView
  factory: on, transparency 95). Before, only `fillBackground: true` drew it.
- Triangle pattern, head and shoulders: an unset `transparency` is the factory
  85 (was 80), and transparency 100 draws no fill (was a 0.15 opacity
  fallback).

### Fixed

- `VERSION` matches the package version (it stayed at 0.2.4 in 0.2.5).

## 0.2.5 (01/10/2026)

### Added

- Volume profiles (fixed range, anchored): `DrawingStyle.vp`
  (`VolumeProfileStyle`) with the study settings: rows layout (number of
  rows / ticks per row) and row size, volume (Up/Down, Total, Delta), value
  area volume, extend right (fixed range), histogram visibility, row values,
  width (% of the box), placement, up / down and value area colours, VAH /
  VAL / POC lines, developing POC and VA lines, histogram box colour.
  Defaults: `volumeProfileDefaults(kind)`, merged settings:
  `volumeProfileStyle(kind, style)`.

### Changed

- Pitchfan: each level is drawn with its own width and line style.
- Info line: `extendLeft` / `extendRight` continue the line to the pane edges.
- Highlighter: drawn at its width (no 12 px minimum).

## 0.2.4 (01/10/2026)

### Added

- `Drawing.owner` / `NewDrawing.owner`: id of the study whose pane the drawing
  lives in (absent = the main series pane). For hosts with several panes.
- `magnetSnap(dp, coords, mode, snapToIndicators, ohlc = true)`: `ohlc = false`
  snaps only to the indicator values (a pane without the main series).

### Changed

- Vertical line: factory `extendLine: true` (the line runs through every pane).

## 0.2.3 (01/10/2026)

### Changed

- The drawing core folder is `src/core` (was `src/tv`). Internal only: the
  package entry and its exports are unchanged.

### Fixed

- Long / short position: the stop and target handles are hit where they are
  drawn (entry x). The hit test used the middle of the box, so dragging a
  drawn stop or target square moved the whole drawing.

## 0.2.2 (28/09/2026)

### Changed

- Shift gestures follow TradingView Desktop 3.4.1 (new `tv/interact/shift.ts`):
  - 45° snap = TV `snapPoint45Degree`: horizontal keeps the bar and takes
    the reference price, vertical keeps the price and takes the reference
    bar, a diagonal is rounded to a whole bar.
  - New Shift rules: arrow marker, fib circles, fib speed resistance fan,
    price note, note, rotated rectangle (45°); parallel channel, flat
    top/bottom, disjoint channel (2nd point / anchor 1 only); ellipse (circle,
    finished after 2 clicks); rectangle (square rounded to a bar, the preview
    too, and the middle anchors); Gann box (fixed increments, was a square);
    Gann square anchor drag (keeps the price-per-bar ratio).
  - Shift + body drag moves only horizontally or vertically (past 10 px).
  - Removed Shift rules TV does not have: pitchfork family, pitchfan,
    triangle, trend-based fib extension (45°), bar pattern and fixed range
    volume profile (square).
  - Runtime magnet: Shift turns it off only after the first point or while
    dragging an anchor.
  - Ellipse anchor 0 / 1 drag keeps the minor radius (TV).

## 0.2.1 (26/09/2026)

### Fixed

- `DrawingManager.on(...)`: the first call in a TypeScript file failed with
  TS2590 ("Expression produces a union type that is too complex to
  represent"), also with the published 0.2.0 types. `on` now has one
  overload per event.
- Pin: a press on its anchor (the marker tip) missed about half of the time
  (the tip is on the edge of the marker box). The anchor is now hit first,
  as for the comment and note tools.

### Demo

- TradingView-style left toolbar with the tools under TradingView's groups
  and sections (generated with docs/TOOLS.md by `docs/tools_md.py`), an
  emoji group for the font icon, magnet (weak / strong), keep drawing and
  remove all; a selection bar (Anchor drawing, remove); an inline editor for
  text tools and table cells; export / import as JSON files (the export
  wrote to localStorage before); no event log panel.

## 0.2.0 (26/09/2026)

A new library built on a shared drawing core (`src/tv`) that is also used by
[OpenTrader](https://github.com/deepentropy/opentrader), with a canvas
runtime (`src/runtime`). Breaking: the 0.1 API is removed.

### Breaking changes

- The 0.1 runtime is removed: `Drawing` and every tool class (`TrendLine`,
  `FibRetracement`, …) with their pane views, the 0.1 `DrawingManager`
  (`attach`, `addDrawing`, `selectDrawing`, …), `InteractionHandler`,
  `ToolRegistry` / `getToolRegistry` / `TOOL_DEFINITIONS`, the geometry and
  canvas helpers, `PreviewRenderer`.
- New drawing model: a drawing is plain data `{ id, kind, points: [{ time,
  price }], style, … }` (types `Drawing`, `NewDrawing`, `DrawingStyle`) with
  TradingView field names and factory defaults. The 0.1 JSON format
  (`{ type, anchors, style: { lineColor, … }, options }`) is not read by
  `importJSON`.
- Tool names follow TradingView / OpenTrader:

  | 0.1 | 0.2 |
  |---|---|
  | fib-extension | trend-based-fib-extension |
  | fib-time-extension | trend-based-fib-time |
  | fib-arcs | fib-speed-resistance-arcs |
  | fib-speed-fan | fib-speed-resistance-fan |
  | forecast | position-forecast |
  | andrews-pitchfork | pitchfork |
  | date-price-range | date-and-price-range |
  | bars-pattern | bar-pattern |
  | text-annotation | text |
  | projection | sector |

- `anchored-text` is removed. TradingView has retired its Anchored text tool
  in favour of the Text tool with "Anchor drawing" on
  (`toggleAnchored`).
- `fancy-canvas` is no longer a dependency (types only, at build time).

### New

- `DrawingManager(chart, series, options)`: one series primitive draws every
  drawing, the placement preview, the anchors (TradingView style) and the
  drawings' price / time axis labels.
  - Placement by TradingView's rules: clicks, 1-click tools, press-drag for
    brush / highlighter, polyline / path / ghost feed finished by a
    double-click or a click on the last point, the data TradingView computes
    at placement (position levels, bar-pattern snapshot, ghost-feed seed,
    curve controls, trend angle, Gann square), text tools ask the host for
    an editor (`textEdit` event).
  - Hover, multi-select (Ctrl / Cmd), anchor / body / group drags with each
    tool's anchor rules, Ctrl + drag clone, magnet (weak / strong, Shift /
    Ctrl modifiers), Shift 45° / square constraints, Escape / Delete, z-order,
    per-interval visibility, locked drawings, cursors.
  - "Anchor drawing" for Text, Pin and Table (`toggleAnchored`).
  - Table cell editing (`tableEdit` event, `setTableCellText`, `tableOp`),
    images (`addImage` + the image cache hooks).
  - JSON export / import of the drawing model (`exportJSON`, `importJSON`
    with schema check and point-model migration).
- 86 tools with TradingView factory defaults, labels and hit tests
  ([docs/TOOLS.md](docs/TOOLS.md)): lines, channels, pitchforks, Fibonacci
  and Gann tools, chart patterns, Elliott waves, cycles, forecasting and
  measuring tools (positions, ranges, forecast, bar pattern, ghost feed),
  volume-based tools (anchored VWAP, fixed range / anchored volume
  profile), shapes, text and notes, table, image, font icon.
- For hosts that draw their own way: `sceneOf` (renderer-neutral scene of a
  drawing), `drawScene` (canvas), `hitTestKind`, `drawingAxisLabels`,
  `finishPlacement` / `applyDrag` (interaction rules), `makeCoords` (chart ↔
  price / time bridge), `parseDrawings` / `migrateDrawing`.
- The package imports nothing from lightweight-charts at run time (types
  only), so a host keeps a single lightweight-charts copy.

### Notes

- The volume-based tools need bars with a volume: pass them with the
  `bars` option (series data usually has none).
- Checks behind this release: the renderers
  match OpenTrader's on 430 golden fixtures, the canvas renderer matches the
  SVG output on 774 fixtures (0.05 % of drawn pixels differ, text
  anti-aliasing), and all 86 tools pass a real-mouse survey (place, select,
  anchor drag, body drag, delete) in the demo.

## 0.1.1 (26/02/2026)

- Description without "professional"; screenshots and the outdated
  changelog removed from the README and docs.

## 0.1.0

- First release: tool classes with canvas pane views, `DrawingManager`,
  tool registry, demo on GitHub Pages.
