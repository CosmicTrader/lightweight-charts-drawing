# Per-frame benchmark of the drawing layer

What the `DrawingManager` costs on every frame while the chart moves, timed in a real browser canvas: building the scenes (`manager.scenes()`), painting them (`drawScene`), and the hit test of one pointer move. Only the drawing layer is timed, not the chart's own candles and axes.

## Run it

```bash
npx vite --config vite.bench.config.ts          # serves bench/ on http://127.0.0.1:3100
# in another shell: open the page in any browser, or headless:
google-chrome --headless=new --disable-gpu --window-size=1600,1000 "http://127.0.0.1:3100/?out=mine"
```

The page posts its result to the server, which writes `bench/results/<out>.txt` (stop headless Chrome once the file appears; it keeps running). `?quick` runs the 100 and 1,000 drawing cases only. A run takes about two minutes.

More options: `?kinds=fib-retracement,long-position` runs only the per-tool rows of those kinds (about 15 seconds); `?strip=clip,text` paints the scenes without those item types, to see what a tool's paint time is spent on (the stripping itself is not timed).

One command per run: `bench/run.sh bench <out> [query]` and `bench/run.sh look <out> [ref] [query]` start headless Chrome, wait for the result and print it. Restart the bench server after switching git branches: it keeps the old branch's modules and the page fails to load.

## Every tool's look: `look.html`

`http://127.0.0.1:3100/look.html?out=<name>` draws one drawing of each of the 86 kinds in a grid (default style, a text on the text tools) and writes `bench/results/<name>.png`, plus `<name>.txt` with a hash of each tool's pixels painted alone. `&ref=<other>` compares against an earlier run: how many pixels of the grid differ, by cell, and which tools' own pixels changed. Run it before and after a change meant to keep every tool's look (a renderer speed-up, a tool moved onto shared building blocks): `every tool's own pixels unchanged` is the check. Both runs must be on the same machine and browser, since fonts and anti-aliasing differ between them.

Frames are real: lightweight-charts applies a new visible range only when it paints (`setVisibleLogicalRange` does not move `timeToCoordinate` until the next paint, even after the first one), so each step sets the range, waits one animation frame, then times the drawing layer on the moved view. Headless Chrome's `--virtual-time-budget` cannot be used: it stops the page's clock while code runs, so every timing reads 0.

## What it does

- One 1600x900 chart of 10,000 one-minute bars; a window of 220 bars, panned back 3 bars a frame for 60 frames after 10 warm-up frames.
- A seeded mix of drawings, out of 20: 5 trend lines, 2 rays, 3 horizontal lines, 3 rectangles, 2 fib retracements, 1 parallel channel, 1 text, 1 long position, 1 arrow mark, 1 price label.
- Two layouts: `history` spreads the drawings over all 10,000 bars (most are off screen, as marks over months are); `visible` puts them all inside the window.
- 100, 1,000 and 5,000 drawings in each layout; then 500 drawings of one kind at a time, for the cost per drawing of each tool.
- Columns: `shown` is how many drawings got a scene; `build`, `paint`, `frame` (build + paint) and `hover` are milliseconds per frame, median / 95th percentile; `fps` is what the drawing layer alone would allow at the median; `text` is the time spent measuring label text inside build and paint.

## Reading it

The browser's timer is coarse (0.1 ms steps without cross-origin isolation), so the 100-drawing rows are near its floor. The machine's other load moves single runs: compare medians over three runs. `--disable-gpu` paints in software, so dense fills (the `visible` 5,000 row) cost more than on a GPU.

`results/baseline-*.txt` are upstream `v0.12.2` before any change.
