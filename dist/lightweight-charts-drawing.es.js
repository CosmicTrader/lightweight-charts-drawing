var sl = Object.defineProperty;
var cl = (e, t, n) => t in e ? sl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var D = (e, t, n) => cl(e, typeof t != "symbol" ? t + "" : t, n);
let Jt = 6;
function O() {
  return Jt;
}
function be() {
  return Jt - 6;
}
function ut() {
  return 6 + Jt;
}
function al(e, t) {
  const n = Jt;
  Jt = Math.max(6, Number.isFinite(e) ? e : 6);
  try {
    return t();
  } finally {
    Jt = n;
  }
}
const Lo = 9;
function $(e) {
  if (e.lineStyle === "dashed") return "6 4";
  if (e.lineStyle === "dotted") return "2 3";
}
function yt(e) {
  return Math.max(Jt, ((e == null ? void 0 : e.width) ?? 1) / 2 + 2 + be());
}
function Oe(e) {
  if (e.fillBackground === !1) return { fill: "none", fillOpacity: 0 };
  const t = e.backgroundColor || e.color, n = e.transparency != null ? Math.max(0, Math.min(1, (100 - e.transparency) / 100)) : 0.08;
  return { fill: t, fillOpacity: n };
}
function z(e, t, n, o) {
  const i = o.x - n.x, r = o.y - n.y, l = i * i + r * r;
  if (l === 0) return Math.hypot(e - n.x, t - n.y);
  let s = ((e - n.x) * i + (t - n.y) * r) / l;
  return s = Math.max(0, Math.min(1, s)), Math.hypot(e - (n.x + s * i), t - (n.y + s * r));
}
function ue(e, t, n) {
  let o = !1;
  for (let i = 0, r = n.length - 1; i < n.length; r = i++) {
    const l = n[i].x, s = n[i].y, c = n[r].x, a = n[r].y;
    s > t != a > t && e < (c - l) * (t - s) / (a - s || 1e-9) + l && (o = !o);
  }
  return o;
}
function at(e, t) {
  const n = Math.min(e.x, t.x), o = Math.max(e.x, t.x), i = Math.min(e.y, t.y), r = Math.max(e.y, t.y);
  return [
    { x: n, y: i },
    { x: o, y: i },
    { x: o, y: r },
    { x: n, y: r }
  ];
}
function H(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isFinite(t) ? t / 1e3 : null;
  }
  return typeof e == "object" && e !== null && "year" in e ? Date.UTC(e.year, e.month - 1, e.day) / 1e3 : null;
}
const Un = {
  color: "#2962ff",
  width: 1,
  lineStyle: "solid"
};
function fl(e, t) {
  if (!e || !t) return !0;
  const n = /^(\d+)([A-Z]+)?$/.exec(t.trim().toUpperCase());
  if (!n) return !0;
  const o = Math.max(1, parseInt(n[1], 10)), i = (r, l) => r.on && l >= r.from && l <= r.to;
  switch (n[2]) {
    case "T":
      return e.ticks;
    // tick charts  ("1T".."1000T")
    case "R":
      return e.ranges;
    // range charts ("1R".."1000R")
    case "S":
      return i(e.seconds, o);
    case "D":
      return i(e.days, o);
    case "W":
      return i(e.weeks, o);
    case "M":
      return i(e.months, o);
    case void 0:
      return o % 60 === 0 ? i(e.hours, o / 60) : o < 60 ? i(e.minutes, o) : i(e.hours, Math.round(o / 60));
    default:
      return !0;
  }
}
const K = "#808080", st = "#f23645", it = "#ff9800", lt = "#4caf50", Q = "#089981", et = "#00bcd4", S = "#2962ff", ge = "#9c27b0", wt = "#e91e63", fe = "#673ab7", It = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: st, visible: !0 },
  { coeff: 3.618, color: ge, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 1.272, color: it, visible: !1 },
  { coeff: 1.414, color: st, visible: !1 },
  { coeff: 2.272, color: it, visible: !1 },
  { coeff: 2.414, color: lt, visible: !1 },
  { coeff: 2, color: Q, visible: !1 },
  { coeff: 3, color: et, visible: !1 },
  { coeff: 3.272, color: K, visible: !1 },
  { coeff: 3.414, color: S, visible: !1 },
  { coeff: 4, color: st, visible: !1 },
  { coeff: 4.272, color: ge, visible: !1 },
  { coeff: 4.414, color: wt, visible: !1 },
  { coeff: 4.618, color: it, visible: !1 },
  { coeff: 4.764, color: Q, visible: !1 }
], Et = [
  { coeff: 0.25, color: "#ffb74d", visible: !1 },
  // light orange
  { coeff: 0.382, color: "#81c784", visible: !1 },
  // light green
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: Q, visible: !1 },
  { coeff: 0.75, color: et, visible: !1 },
  { coeff: 1, color: S, visible: !0 },
  { coeff: 1.5, color: ge, visible: !1 },
  { coeff: 1.75, color: wt, visible: !1 },
  { coeff: 2, color: "#f77c80", visible: !1 }
  // light red
], Vn = [
  { coeff: 1 / 8, color: it, visible: !0, label: "1/8" },
  { coeff: 1 / 4, color: Q, visible: !0, label: "1/4" },
  { coeff: 1 / 3, color: lt, visible: !0, label: "1/3" },
  { coeff: 1 / 2, color: Q, visible: !0, label: "1/2" },
  { coeff: 1, color: et, visible: !0, label: "1/1" },
  { coeff: 2, color: S, visible: !0, label: "2/1" },
  { coeff: 3, color: ge, visible: !0, label: "3/1" },
  { coeff: 4, color: wt, visible: !0, label: "4/1" },
  { coeff: 8, color: st, visible: !0, label: "8/1" }
], Gn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: S, visible: !1 },
  { coeff: 2.618, color: st, visible: !1 },
  { coeff: 3.618, color: fe, visible: !1 },
  { coeff: 4.236, color: wt, visible: !1 },
  { coeff: 4.618, color: wt, visible: !1 }
], tn = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.25, color: it, visible: !0 },
  { coeff: 0.382, color: et, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: K, visible: !0 }
], Xn = [
  { coeff: 0, color: K, visible: !0, width: 2, style: "solid" },
  { coeff: 0.382, color: st, visible: !0, width: 2, style: "solid" },
  { coeff: 0.5, color: "#81c784", visible: !1, width: 2, style: "solid" },
  { coeff: 0.618, color: lt, visible: !0, width: 2, style: "solid" },
  { coeff: 1, color: Q, visible: !0, width: 2, style: "solid" },
  { coeff: 1.382, color: et, visible: !0, width: 2, style: "solid" },
  { coeff: 1.618, color: K, visible: !0, width: 2, style: "solid" },
  { coeff: 2, color: S, visible: !0, width: 2, style: "solid" },
  { coeff: 2.382, color: wt, visible: !0, width: 2, style: "solid" },
  { coeff: 2.618, color: ge, visible: !0, width: 2, style: "solid" },
  { coeff: 3, color: "#673ab7", visible: !0, width: 2, style: "solid" }
], jn = { visible: !0, color: K, width: 2, style: "dashed" }, qn = jn, hl = { visible: !0, color: K, width: 2, style: "solid" }, le = (e, t) => ({ color: e, width: 2, visible: t }), j = (e, t, n, o) => ({ color: e, width: 2, visible: t, x: n, y: o }), en = [le(K, !0), le(it, !0), le(et, !0), le(lt, !0), le(Q, !0), le(K, !0)], nn = [
  j("#b39ddb", !1, 8, 1),
  j(st, !1, 5, 1),
  j(K, !1, 4, 1),
  j(it, !1, 3, 1),
  j(et, !0, 2, 1),
  j(lt, !0, 1, 1),
  j(Q, !0, 1, 2),
  j(Q, !1, 1, 3),
  j(S, !1, 1, 4),
  j("#9575cd", !1, 1, 5),
  j("#b39ddb", !1, 1, 8)
], on = [
  j(it, !0, 1, 0),
  j(it, !0, 1, 1),
  j(it, !0, 1.5, 0),
  j(et, !0, 2, 0),
  j(et, !0, 2, 1),
  j(lt, !0, 3, 0),
  j(lt, !0, 3, 1),
  j(Q, !0, 4, 0),
  j(Q, !0, 4, 1),
  j(S, !0, 5, 0),
  j(S, !0, 5, 1)
], hi = { visible: !0, color: "rgba(21, 56, 153, 0.8)", width: 1, style: "solid" }, Zn = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 1, color: S, visible: !0 },
  { coeff: 2, color: S, visible: !0 },
  { coeff: 3, color: S, visible: !0 },
  { coeff: 5, color: S, visible: !0 },
  { coeff: 8, color: S, visible: !0 },
  { coeff: 13, color: S, visible: !0 },
  { coeff: 21, color: S, visible: !0 },
  { coeff: 34, color: S, visible: !0 },
  { coeff: 55, color: S, visible: !0 },
  { coeff: 89, color: S, visible: !0 }
], Kn = [
  // Factory: band #1 on, #2 / #3 off.
  { coeff: 1, color: lt, visible: !0 },
  { coeff: 2, color: "#808000", visible: !1 },
  { coeff: 3, color: "#00897b", visible: !1 }
], Ao = [
  { visible: !0, color: lt, width: 1, style: "solid" },
  { visible: !0, color: "#808000", width: 1, style: "solid" },
  { visible: !0, color: "#00897b", width: 1, style: "solid" }
], Qn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: lt, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: wt, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 4.618, color: st, visible: !0 }
], Jn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: lt, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: wt, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 4.618, color: st, visible: !0 }
], rn = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.25, color: it, visible: !0 },
  { coeff: 0.382, color: et, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: K, visible: !0 }
], ul = 7, dl = {
  upColor: "#ACE5DC",
  downColor: "#FAA1A4",
  drawBorder: !0,
  borderUpColor: "#089981",
  borderDownColor: "#F23645",
  drawWick: !0,
  wickColor: "#808080"
}, ui = {
  base: { visible: !0, color: st, width: 1, style: "dashed" },
  up: { visible: !0, color: S, width: 2, style: "solid" },
  down: { visible: !0, color: S, width: 2, style: "solid" }
};
function xl(e) {
  const t = (n, o, i) => ({ visible: n, color: o, width: i, style: "solid" });
  return {
    rowsLayout: "rows",
    rows: 24,
    volume: "upDown",
    vaVolume: 70,
    extendRight: !1,
    visible: !0,
    showValues: !1,
    valuesColor: "#DBDBDB",
    percentWidth: 30,
    placement: e === "anchored-volume-profile" ? "right" : "left",
    upColor: "rgba(38, 198, 218, 0.5)",
    downColor: "rgba(236, 64, 122, 0.5)",
    vaUpColor: "rgba(38, 198, 218, 0.75)",
    vaDownColor: "rgba(236, 64, 122, 0.75)",
    vah: t(!1, "#DBDBDB", 2),
    val: t(!1, "#DBDBDB", 2),
    poc: t(!0, "#DBDBDB", 2),
    developingPoc: t(!1, "#DBDBDB", 1),
    developingVah: t(!1, "#00BCD4", 1),
    developingVal: t(!1, "#00BCD4", 1),
    boxColor: "rgba(38, 198, 218, 0.05)"
  };
}
function to(e, t) {
  return { ...xl(e), ...t.vp ?? {} };
}
const dn = [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((e, t) => ({
  coeff: e,
  color: S,
  visible: t === 1 || t === 3 || t === 5,
  width: t === 1 || t === 5 ? 2 : 1,
  style: t === 3 ? "dashed" : "solid"
})), yl = Et.map(
  (e) => e.coeff === 0.5 ? { ...e, color: et } : e
), xn = {
  // 1-point
  "horizontal-line": { kind: "horizontal-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + H", defaults: { width: 2, textColor: "#2962ff", showPriceLabels: !0 } },
  "horizontal-ray": { kind: "horizontal-ray", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + J", defaults: { width: 2, showPriceLabels: !0 } },
  "vertical-line": { kind: "vertical-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + V", defaults: { width: 2, textColor: "#2962ff", showTime: !0, extendLine: !0 } },
  "cross-line": { kind: "cross-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + C", defaults: { width: 2, textColor: "#ffffff", showPriceLabels: !0, showTime: !0 } },
  // Factory: blue (#1e53e5) body + text, 16px bold.
  "arrow-marker": { kind: "arrow-marker", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#1e53e5", width: 2, textColor: "#1e53e5", fontSize: 16, bold: !0 } },
  // Arrow marks: the arrow colour is also the text colour, font 14 (green
  // #089981 up, red #cc2f3c down).
  "arrow-mark-up": { kind: "arrow-mark-up", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#089981", fontSize: 14 } },
  "arrow-mark-down": { kind: "arrow-mark-down", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#cc2f3c", fontSize: 14 } },
  // Left / right: blue, for a mark that is neither a rise nor a fall.
  "arrow-mark-left": { kind: "arrow-mark-left", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, fontSize: 14 } },
  "arrow-mark-right": { kind: "arrow-mark-right", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, fontSize: 14 } },
  // Price label factory: bold 14px white on blue (#2962ff), blue border,
  // transparency 0.
  "price-label": { kind: "price-label", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, textColor: "#ffffff", fontSize: 14, backgroundColor: S, borderColor: S, transparency: 0 } },
  // flag marker (single anchor; the flag flies above the point)
  "flag-mark": { kind: "flag-mark", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#2962ff" } },
  // 2-point
  "trend-line": { kind: "trend-line", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + T", defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom" } },
  ray: { kind: "ray", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", extendRight: !0 } },
  "extended-line": { kind: "extended-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", extendLeft: !0, extendRight: !0 } },
  "info-line": {
    kind: "info-line",
    pointCount: 2,
    preview: "line",
    isBbox: !1,
    // Info line's identity: the stats badge with every granular row on.
    defaults: {
      width: 2,
      textColor: "#2962ff",
      fontSize: 14,
      horzLabelsAlign: "center",
      vertLabelsAlign: "bottom",
      showStats: !0,
      showPriceRange: !0,
      showPercentPriceRange: !0,
      showPipsPriceRange: !0,
      showBarsRange: !0,
      showDateTimeRange: !0,
      showDistance: !0,
      showAngle: !0
    }
  },
  "trend-angle": {
    kind: "trend-angle",
    pointCount: 2,
    preview: "line",
    isBbox: !1,
    defaults: { width: 2, fontSize: 12 }
  },
  // Risk / reward factory style: lines #808080 1px, text white 12px,
  // stop #F23645 / target #089981 at 80 transparency, price labels on.
  "long-position": { kind: "long-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: K, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "short-position": { kind: "short-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: K, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "gann-fan": { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Vn, fillBackground: !0, transparency: 80 } },
  // Factory: price and time levels alike, all four label sides on, both
  // backgrounds on at 80, angles off (#9C9C9C).
  "gann-box": { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: !0, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: rn, vLevels: rn, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, fillBackground: !0, transparency: 80, fillVertBackground: !0, vertTransparency: 80, fans: { visible: !1, color: "#9C9C9C" }, reverse: !1 } },
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Zn, fillBackground: !1, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "fib-circles": { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: K, width: 2, levels: Jn, fillBackground: !0, transparency: 80 } },
  "fib-speed-resistance-fan": { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: tn, vLevels: tn, fillBackground: !0, transparency: 80, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, reverse: !1, fanGrid: hi } },
  "fib-speed-resistance-arcs": { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Qn, fillBackground: !0, transparency: 80 } },
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: et, width: 2 } },
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Xn, fibTrendLine: jn, fillBackground: !0, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "gann-square-fixed": { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: en, gannFans: nn, gannArcs: on, fillBackground: !0, transparency: 80, reverse: !1 } },
  "gann-square": { kind: "gann-square", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: en, gannFans: nn, gannArcs: on, fillBackground: !0, transparency: 80, reverse: !1, showLabels: !0, labelFontSize: 12 } },
  sector: { kind: "sector", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#9c9c9c", width: 2, fillBackground: !0, transparency: 80, sectorColor1: S, sectorColor2: ge } },
  "fib-wedge": { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Gn, fillBackground: !0, transparency: 80 } },
  pitchfan: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: yl, fillBackground: !0, transparency: 80 } },
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": { kind: "cyclic-lines", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#80ccdb", width: 2 } },
  "sine-line": { kind: "sine-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2 } },
  "time-cycles": { kind: "time-cycles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2, fillBackground: !0, backgroundColor: "#6aa84f", transparency: 50 } },
  "fib-retracement": { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + F", defaults: { width: 2, levels: It, fillBackground: !0, transparency: 80 } },
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: { kind: "arrow", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: S, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", leftEnd: 0, rightEnd: 1 } },
  rectangle: { kind: "rectangle", pointCount: 2, preview: "rect", isBbox: !0, hotkey: "Alt + Shift + R", defaults: { color: "#9c27b0", width: 2, fillBackground: !0, backgroundColor: "#9c27b0", transparency: 50, rectMiddleLine: { visible: !1, color: "#9c27b0", width: 1, style: "dashed" } } },
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: { kind: "circle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#ff9800", fillBackground: !0, backgroundColor: "#ff9800", transparency: 80 } },
  ellipse: { kind: "ellipse", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#f23645", fillBackground: !0, backgroundColor: "#f23645", transparency: 50 } },
  "price-range": { kind: "price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
  "date-range": { kind: "date-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
  "date-and-price-range": { kind: "date-and-price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
  // forecast: p0 = entry, p1 = target (vector + success/failure zones)
  // Factory: blue (#2962FF) line and balloons, white texts, green / red
  // status banners, transparency 10.
  "position-forecast": { kind: "position-forecast", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#2962FF", transparency: 10, sourceTextColor: "#ffffff", sourceBackColor: "#2962FF", sourceStrokeColor: "#2962FF", targetTextColor: "#ffffff", targetBackColor: "#2962FF", targetStrokeColor: "#2962FF", successTextColor: "#ffffff", successBackground: "#4caf50", failureTextColor: "#ffffff", failureBackground: "#F23645" } },
  // data-driven bbox kinds (sampled / synthesised candles inside the box)
  "bar-pattern": { kind: "bar-pattern", pointCount: 2, preview: "rect", isBbox: !0 },
  // Factory: variance 50. Variable-length: every click after the first adds
  // another drift segment; finished like the polylines (re-click the last
  // vertex / double-click).
  "ghost-feed": { kind: "ghost-feed", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { variance: 50, transparency: 50 } },
  // 3-point
  triangle: { kind: "triangle", pointCount: 3, preview: "none", isBbox: !1, defaults: { width: 2, color: "#089981", fillBackground: !0, backgroundColor: "#089981", transparency: 80 } },
  // Label factory: blue (#2962ff) text, 14px, left, bottom.
  "parallel-channel": { kind: "parallel-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: dn, fillBackground: !0, transparency: 80, textColor: S, fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom" } },
  pitchfork: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Et, fillBackground: !0, transparency: 80 } },
  "trend-based-fib-extension": { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: It, fillBackground: !0, transparency: 80 } },
  // Label factory: text in the line colour, 14px, left, bottom.
  // Factory: fill in the line colour at 0.2, prices off (12px, line
  // colour), no line ends, no extend.
  "disjoint-channel": { kind: "disjoint-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#089981", width: 2, fillBackground: !0, backgroundColor: "#089981", transparency: 80, textColor: "#089981", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#089981", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
  "flat-top-bottom": { kind: "flat-top-bottom", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#ff9800", width: 2, fillBackground: !0, backgroundColor: "#ff9800", transparency: 80, textColor: "#ff9800", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#ff9800", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
  "schiff-pitchfork": { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Et, fillBackground: !0, transparency: 80 } },
  "modified-schiff-pitchfork": { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Et, fillBackground: !0, transparency: 80 } },
  "inside-pitchfork": { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Et, fillBackground: !0, transparency: 80 } },
  "fib-channel": { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: It, fillBackground: !0, transparency: 80, showPrices: !0, showCoeffs: !0, fibLevelsAsPercents: !1, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
  "rotated-rectangle": { kind: "rotated-rectangle", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#4caf50", width: 2, fillBackground: !0, backgroundColor: "#4caf50", transparency: 50 } },
  // Bezier factory: fill off by default, blue back @ 50.
  curve: { kind: "curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fillBackground: !1, backgroundColor: "#2962ff", transparency: 50 } },
  // Model: p0/p1 = chord ends, p2 = bulge; a 60° circular cap scaled to the
  // bulge height, filled to the chord (factory: pink #e91e63, fill at
  // transparency 80).
  arc: { kind: "arc", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#e91e63", fillBackground: !0, backgroundColor: "#e91e63", transparency: 80 } },
  // 4-point
  "double-curve": { kind: "double-curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: fe, width: 2, fillBackground: !1, backgroundColor: fe, transparency: 80 } },
  // N-point pattern / Elliott family (labeled polylines/polygons).
  // Factories: abcd teal green + white labels; xabcd / cypher blue line +
  // background @ transparency 85, white labels.
  "abcd-pattern": { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: Q, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "xabcd-pattern": { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "cypher-pattern": { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "head-and-shoulders": { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: Q, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: Q, transparency: 85 } },
  "triangle-pattern": { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: fe, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: fe, transparency: 85 } },
  "three-drives-pattern": { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: fe, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "elliott-impulse": { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-correction": { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-triangle": { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: it, width: 2 } },
  "elliott-double-combo": { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  "elliott-triple-combo": { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: { kind: "polyline", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { color: et, width: 2, fillBackground: !0, transparency: 80 } },
  // Path factory: width 2, no left end, arrow right end.
  path: { kind: "path", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
  // cyan at transparency 80), no line ends.
  brush: { kind: "brush", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: et, width: 2, fillBackground: !1, backgroundColor: et, transparency: 80, leftEnd: 0, rightEnd: 0 } },
  highlighter: { kind: "highlighter", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: "#f23645", width: 20 } },
  // text annotations (inline editor on placement / double-click)
  // Text factory: blue (#2962ff) 14px, no background (rgba(41,98,255,0.25)),
  // no border (#707070), no wrap (200px).
  text: { kind: "text", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: S, fontSize: 14, fillBackground: !1, backgroundColor: S, transparency: 75, drawBorder: !1, borderColor: "#707070", wordWrap: !1, wordWrapWidth: 200 } },
  // Note: anchor + text label, leader line #DBDBDB, label #DBDBDB on #2E2E2E.
  note: { kind: "note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#dbdbdb", textColor: "#dbdbdb", backgroundColor: "#2e2e2e", fillBackground: !0, fontSize: 14 } },
  // Pin: the map pin (marker #2962FF) with a text card.
  pin: { kind: "pin", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: "#2962ff", textColor: "#dbdbdb", fontSize: 14, fillBackground: !0, backgroundColor: "#2e2e2e", transparency: 0, drawBorder: !1, borderColor: "#4a4a4a" } },
  // Comment factory: white 16px text on a blue (#2962ff) balloon, blue
  // border (2px), transparency 0.
  comment: { kind: "comment", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: S, textColor: "#ffffff", fontSize: 16, backgroundColor: S, borderColor: S, transparency: 0 } },
  // Price note text factory: blue (#2962ff), 14px, centre / bottom (the box
  // sits above the line).
  "price-note": { kind: "price-note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: S, textColor: S, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", priceLabelTextColor: "#ffffff", priceLabelFontSize: 12, priceLabelBackgroundColor: S, priceLabelBorderColor: S } },
  // Signpost factory: 12px label, no emoji pin (plate blue #2962ff), label
  // halfway between the bar and the pane edge (position 50).
  signpost: { kind: "signpost", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { fontSize: 12, showImage: !1, plateColor: S, signpostPosition: 50 } },
  // Callout factory: sky blue (#0097a7) border (2px) and background at
  // transparency 50, white 14px text, no wrap (200px).
  callout: { kind: "callout", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#0097a7", width: 2, textColor: "#ffffff", fontSize: 14, backgroundColor: "#0097a7", transparency: 50, wordWrap: !1, wordWrapWidth: 200 } },
  // font-icon (emoji / sticker / icon glyph placed at one point)
  // Icon factory: size 72, colour blue #2962ff (font icons; emoji keep their
  // own colours).
  "font-icon": { kind: "font-icon", pointCount: 1, preview: "none", isBbox: !1, defaults: { fontSize: 72, color: S } },
  // Table (dark theme factory): 3 x 3 empty cells, columns 120px, rows auto;
  // background #0F0F0F, border #575757 (the toolbar line colour), text
  // #DBDBDB 14px, left.
  table: { kind: "table", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#575757", backgroundColor: "#0f0f0f", textColor: "#dbdbdb", fontSize: 14, horzLabelsAlign: "left" } },
  // Image: transparency 0; the file comes from the Image dialog opened when
  // the tool is armed.
  image: { kind: "image", pointCount: 1, preview: "none", isBbox: !1, defaults: { transparency: 0 } },
  // data-driven (computed over the chart's bars in the selected range).
  // Regression trend: base ± dev·σ study with "Upper/Lower Deviation" inputs
  // (+2/−2), channel fills, an "Extend Lines" toggle (right only) and the
  // Pearson's R label (`showPearsons`).
  // Factory styles: up / down lines #2962FF 2px solid, base line #F23645
  // 1px dashed, fills at transparency 70.
  "regression-trend": { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: !1, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: !0, useLowerDeviation: !0, regressionSource: "close", showPearsons: !0, fillBackground: !0, transparency: 70, regressionLines: ui } },
  // fillBackground defined (off) so the Settings Background checkbox shows —
  // the renderer's band-interior fill gates on it.
  // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
  // transparency 95 between the upper and lower band #1, on.
  "anchored-vwap": { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: Kn, fillBackground: !0, backgroundColor: "#4caf50", transparency: 95 } },
  "fixed-range-volume-profile": { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: !0 },
  "anchored-volume-profile": { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: !1 }
}, pl = new Set(Object.keys(xn));
function Bn(e) {
  if (e && pl.has(e))
    return xn[e];
}
function de(e) {
  const t = { ...Un, ...xn[e].defaults, ...di(e) };
  return t.levels && (t.levels = t.levels.map((n) => ({ ...n }))), t;
}
function dh(e) {
  const t = { ...Un, ...xn[e].defaults };
  return t.levels && (t.levels = t.levels.map((n) => ({ ...n }))), t;
}
let di = () => {
};
function xh(e) {
  di = e;
}
function bl(e, t) {
  const n = e[0];
  return Math.hypot(n.x - t.x, n.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.x - n.x) <= Lo + O() && Math.abs(t.y - n.y) <= Lo + O() ? { hit: "body" } : null;
}
const gl = [
  { font: 11, circle: 14, bold: !0 },
  { font: 16, circle: 22, bold: !1 },
  { font: 18, circle: 22, bold: !1 },
  { font: 20, circle: 28, bold: !1 },
  { font: 24, circle: 36, bold: !0 }
], ml = {
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, To = ["0", "i", "ii", "iii", "iv", "v"];
function wl(e, t) {
  const n = ml[e] ?? [];
  return e === "elliott-impulse" ? t === 1 ? To : t === 3 ? To.map((o) => o.toUpperCase()) : n : t % 2 === 1 ? n.map((o) => o.toLowerCase()) : n;
}
function xi(e, t, n) {
  const i = 14 - Math.max(0, Math.min(14, Math.round(e.style.elliottDegree ?? ul))), r = Math.floor(i / 3), l = ["", "brackets", "circle"][i % 3], s = gl[r], c = wl(e.kind, r), a = 10 + s.circle / 2, f = t.length > 2 ? Math.sign(t[2].y - t[1].y) : 1, h = [];
  return t.forEach((d, u) => {
    if (u === 0 && !n) return;
    const x = u % 2 === 0 ? f : -f, p = c[u] ?? String(u);
    h.push({
      index: u,
      text: l === "brackets" ? `(${p})` : p,
      cx: d.x,
      cy: d.y + (x === 1 ? a : -a),
      radius: s.circle / 2,
      font: s.font,
      bold: s.bold,
      deco: l
    });
  }), h;
}
function yi(e, t) {
  const [n, o, i] = e, r = o.x - n.x, l = o.y - n.y, s = Math.hypot(r, l) || 1, c = l / s, a = -r / s;
  if (t) {
    const h = i ? Math.abs((i.x - n.x) * c + (i.y - n.y) * a) : 0;
    return [
      { x: n.x + c * h, y: n.y + a * h },
      { x: o.x + c * h, y: o.y + a * h },
      { x: o.x - c * h, y: o.y - a * h },
      { x: n.x - c * h, y: n.y - a * h }
    ];
  }
  const f = i ? (i.x - o.x) * -c + (i.y - o.y) * -a : 0;
  return [n, o, { x: o.x - c * f, y: o.y - a * f }, { x: n.x - c * f, y: n.y - a * f }];
}
function Tt(e, t) {
  var i;
  const n = { ...t, ...e == null ? void 0 : e.labelContext }, o = (i = e == null ? void 0 : e.formatLabel) == null ? void 0 : i.call(e, n);
  return o == null ? n : { ...n, text: o };
}
function V(e, t) {
  return e != null && e.formatLabel ? Tt(e, t).text : t.text;
}
function pi(e, t, n) {
  if (!(e != null && e.formatLabel)) return n();
  const o = e.labelContext;
  e.labelContext = { kind: t.kind, drawingId: t.id };
  try {
    return n();
  } finally {
    e.labelContext = o;
  }
}
let ct;
function yh(e) {
  ct = e;
}
function kl() {
  return ct;
}
const Ml = "−", So = /* @__PURE__ */ new Map();
function bi(e, t) {
  const n = t ?? -1;
  let o = So.get(n);
  return o || (o = new Intl.NumberFormat("en-US", t == null ? void 0 : { minimumFractionDigits: t, maximumFractionDigits: t }), So.set(n, o)), o.format(e);
}
function ze(e, t, n) {
  const o = Math.abs(e), i = n ? bi(o, t) : o.toFixed(t);
  return e < 0 ? `${Ml}${i}` : i;
}
function gi(e) {
  const t = [[1e9, " B"], [1e6, " M"], [1e3, " K"]];
  for (const [n, o] of t) if (Math.abs(e) >= n) return `${Number((e / n).toFixed(2))}${o}`;
  return String(Math.round(e));
}
const ph = {
  formatNumber: ze,
  formatPercent: (e, t) => `${ze(e, t, !1)}%`,
  formatVolume: gi
};
function ee(e, t) {
  return ct ? ct.formatNumber(e, t, !1) : e.toFixed(t);
}
function mi(e, t) {
  return ct ? ct.formatNumber(e, t, !1) : ze(e, t, !1);
}
function wi(e, t) {
  return ct ? ct.formatNumber(e, t, !0) : ze(e, t, !0);
}
function Me(e, t, n = !0) {
  return ct ? ct.formatPercent(e, t) : `${n ? ze(e, t, !1) : e.toFixed(t)}%`;
}
function ki(e, t) {
  return ct ? ct.formatVolume(e) : t ? t(e) : gi(e);
}
function nt(e, t = String(e)) {
  if (!ct || !Number.isFinite(e) || /e/i.test(t)) return t;
  const n = t.indexOf(".");
  return ct.formatNumber(e, n < 0 ? 0 : t.length - n - 1, !1);
}
const vl = [
  ["tpPriceOffset", "TP price offset", !0],
  ["tpPercentOffset", "TP percent offset", !0],
  ["tpTickOffset", "TP tick offset", !0],
  ["tpAmount", "TP amount", !0],
  ["tpPL", "TP PL", !1],
  ["openClosePL", "Open/closed PL", !0],
  ["qty", "Qty", !0],
  ["riskRewardRatio", "Risk/reward ratio", !0],
  ["slPriceOffset", "SL price offset", !0],
  ["slPercentOffset", "SL percent offset", !0],
  ["slTickOffset", "SL tick offset", !0],
  ["slAmount", "SL amount", !0],
  ["slPL", "SL PL", !1]
];
function Ke(e, t) {
  var o;
  return ((o = e.positionStats) == null ? void 0 : o[t]) ?? vl.find((i) => i[0] === t)[2];
}
function Ue(e, t) {
  return wi(e, t);
}
function Ll(e, t) {
  return mi(e, t);
}
function Co(e, t, n, o, i, r, l, s, c) {
  const a = (y) => Ke(e, t + y), f = !!e.compactStats, h = Ue(n, r), d = o !== 0 ? 100 * n / o : 0, u = Me(o !== 0 ? Math.round(100 * 1e3 * n / o) / 1e3 : 0, 3, !1), x = Math.round(n / i);
  let p = "";
  return a("PriceOffset") && (p += f ? h : `${t === "tp" ? "Target" : "Stop"}: ${h}`), a("PercentOffset") && (p += p !== "" ? ` (${u})` : u), a("TickOffset") && (p += (p !== "" ? " " : "") + Ue(x, 0)), a("Amount") && (p += f ? (p !== "" ? " " : "") + nt(l) : (p !== "" ? ", " : "") + `Amount: ${nt(l)}`), a("PL") && (p += f ? (p !== "" ? " " : "") + Ue(s, r) : (p !== "" ? ", " : "") + `PnL: ${Ue(s, r)}`), p && V(c, {
    id: t === "tp" ? "position-target" : "position-stop",
    text: p,
    distance: n,
    percent: d,
    ticks: x,
    amount: l,
    pnl: s,
    digits: r
  });
}
function Al(e, t, n, o, i, r, l) {
  const s = !!e.compactStats, c = t != null ? Ll(t, r) : null;
  let a = "";
  return Ke(e, "openClosePL") && c && (a += s ? c : `${n ? "Closed" : "Open"} PnL: ${c}`), Ke(e, "qty") && (a += (a !== "" ? s ? " ~ " : ", " : "") + (s ? nt(o) : `Qty: ${nt(o)}`)), Ke(e, "riskRewardRatio") && (a += (a !== "" ? `
` : "") + (s ? nt(i) : `Risk/reward ratio: ${nt(i)}`)), a && V(l, {
    id: "position-middle",
    text: a,
    pnl: t,
    closed: n,
    qty: o,
    ratio: i
  });
}
const Re = { accountSize: 1e3, risk: 25, leverage: 1e4 };
function Mi(e, t) {
  const n = e.points[0], o = e.points[1], i = n && o ? Math.abs(o.price - n.price) : 0;
  return {
    stop: e.style.stopLevel ?? (i || t * 100),
    profit: e.style.profitLevel ?? (i || t * 100)
  };
}
function Tl(e) {
  const t = e.accountSize ?? Re.accountSize;
  return e.riskDisplayMode === "money" ? Math.min(e.riskAmount ?? t * (e.riskPercent ?? Re.risk) / 100, t) : (e.riskPercent ?? Re.risk) / 100 * t;
}
function Sl(e, t) {
  if (!t || t === "default") return Math.floor(e);
  const n = Math.pow(10, parseInt(t, 10));
  return Math.round(e * n) / n;
}
function Cl(e, t, n) {
  const o = e.accountSize ?? Re.accountSize, i = e.leverage ?? Re.leverage, r = n > 0 ? Tl(e) / n : 1 / 0, l = t > 0 ? i * o / t : 1 / 0, s = Math.min(r, l), c = Number.isFinite(s) ? s : 0, a = e.lotSize && e.lotSize > 0 ? e.lotSize : 1;
  return { qty: c, shown: Sl(c / a, e.qtyPrecision) };
}
function eo(e, t, n) {
  if (e.kind !== "long-position" && e.kind !== "short-position") return null;
  const [o, i] = t, r = e.points[0].price, { stop: l, profit: s } = Mi(e, (n == null ? void 0 : n.pipSize()) ?? 0.01), c = e.kind === "long-position" ? 1 : -1, a = (n == null ? void 0 : n.priceToY(r + c * s)) ?? o.y - 40, f = (n == null ? void 0 : n.priceToY(r - c * l)) ?? o.y + 40;
  return a == null || f == null ? null : {
    anchors: [o, { x: i.x, y: o.y }, { x: o.x, y: f }, { x: o.x, y: a }],
    yStop: f,
    yTarget: a,
    stop: l,
    profit: s
  };
}
function Pl(e, t, n, o, i) {
  if (!i || e.points.length < 2) return null;
  const r = i.bars();
  if (r.length === 0) return null;
  const l = r.length - 1, s = i.timeToBarIndex(e.points[0].time), c = e.points[1];
  if (!c) return null;
  const a = i.timeToBarIndex(c.time);
  if (s == null || a == null || a < 0) return null;
  const f = e.points[0].price, h = Math.min(l, a - 1);
  let d = null;
  for (let y = Math.max(s, 0); y <= h; y++)
    if (r[y].high >= f && r[y].low <= f) {
      d = y;
      break;
    }
  let u = null, x = null;
  if (d != null)
    for (let y = d; y <= h; y++) {
      const b = r[y];
      if (t === "long" ? b.low <= n ? x = n : b.high >= o && (x = o) : b.high >= n ? x = n : b.low <= o && (x = o), x != null) {
        u = y;
        break;
      }
    }
  if (u != null && x != null)
    return { entryIndex: d, closeIndex: u, closed: !0, closePrice: x, barIndex: Math.min(l, u) };
  const p = Math.min(l, a);
  return { entryIndex: d, closeIndex: null, closed: !1, closePrice: r[p].close, barIndex: p };
}
function vi(e, t) {
  const [n, o] = t;
  if (!n || !o) return null;
  if (e.kind === "gann-square-fixed") {
    const l = o.x - n.x, s = o.y - n.y, c = Math.hypot(l, s);
    if (c < 1e-9) return null;
    const a = { x: n.x + 5 * c * (l < 0 ? -1 : 1), y: n.y + 5 * c * (s < 0 ? -1 : 1) };
    return { start: n, end: a, dx: a.x - n.x, dy: a.y - n.y };
  }
  const [i, r] = e.style.reverse ? [o, n] : [n, o];
  return { start: i, end: r, dx: r.x - i.x, dy: r.y - i.y };
}
function Li(e, t) {
  return t.map((n, o) => ({ l: n, t: o / 5 })).filter((n) => n.l.visible).map(({ l: n, t: o }) => ({ color: n.color, width: n.width, x: e.start.x + o * e.dx, y: e.start.y + o * e.dy }));
}
function Ai(e, t) {
  return t.filter((n) => n.visible).map((n) => {
    const o = n.x > n.y ? { x: e.end.x, y: e.start.y + n.y / n.x * e.dy } : { x: e.start.x + n.x / n.y * e.dx, y: e.end.y };
    return { color: n.color, width: n.width, from: e.start, to: o };
  });
}
function Ti(e, t) {
  const n = e.dx !== 0 ? e.dy / e.dx : 0, o = (l, s) => n !== 0 ? Math.hypot(l, s / n) : Math.abs(l);
  let i = 0;
  const r = [];
  for (const l of t) {
    if (!l.visible) continue;
    const s = o(l.x / 5 * e.dx, l.y / 5 * e.dy);
    r.push({ color: l.color, width: l.width, r: s, prev: i }), i = s;
  }
  return r;
}
function Bl(e, t, n) {
  const o = e.dx < 0 ? -1 : 1, i = e.dy < 0 ? -1 : 1, r = e.dx !== 0 ? Math.abs(e.dy / e.dx) : 1, l = o * i > 0 ? 1 : 0, { x: s, y: c } = e.start, a = `M ${s + o * t} ${c} A ${t} ${t * r} 0 0 ${l} ${s} ${c + i * t * r}`, f = n > 0 ? `L ${s} ${c + i * n * r} A ${n} ${n * r} 0 0 ${1 - l} ${s + o * n} ${c}` : `L ${s} ${c}`, h = `M ${s + o * n} ${c} L ${s + o * t} ${c} A ${t} ${t * r} 0 0 ${l} ${s} ${c + i * t * r} ${f} Z`;
  return { stroke: a, fill: h };
}
function Si(e) {
  return {
    left: Math.min(e.start.x, e.end.x),
    top: Math.min(e.start.y, e.end.y),
    right: Math.max(e.start.x, e.end.x),
    bottom: Math.max(e.start.y, e.end.y)
  };
}
function Ci(e, t, n) {
  var w;
  const o = e.style, [i, r] = t, l = Math.min(i.x, r.x), s = Math.max(i.x, r.x), c = Math.min(i.y, r.y), a = Math.max(i.y, r.y), f = o.levels ?? rn, h = o.vLevels ?? rn, [d, u] = e.points, x = !!o.reverse, p = (k) => {
    const M = x ? u.price : d.price, v = x ? d.price - u.price : u.price - d.price;
    return (n == null ? void 0 : n.priceToY(M + k * v)) ?? (x ? r.y + k * (i.y - r.y) : i.y + k * (r.y - i.y));
  }, y = (n == null ? void 0 : n.timeToBarIndex(d.time)) ?? null, b = (n == null ? void 0 : n.timeToBarIndex(u.time)) ?? null, g = (k) => {
    if (n && y != null && b != null) {
      const M = x ? b : y, v = x ? y - b : b - y, L = n.barIndexToTime(Math.round(M + k * v)), A = L != null ? n.timeToX(L) : null;
      if (A != null) return A;
    }
    return x ? r.x + k * (i.x - r.x) : i.x + k * (r.x - i.x);
  }, m = [];
  if ((w = o.fans) != null && w.visible)
    for (let k = 0; k < f.length; k++) {
      const M = g(f[k].coeff);
      m.push([{ x: l, y: a }, { x: M, y: c }], [{ x: s, y: a }, { x: M, y: c }], [{ x: l, y: c }, { x: M, y: a }], [{ x: s, y: c }, { x: M, y: a }]);
      const v = h[k];
      if (!v) continue;
      const L = p(v.coeff);
      m.push([{ x: l, y: a }, { x: s, y: L }], [{ x: s, y: a }, { x: l, y: L }], [{ x: l, y: c }, { x: s, y: L }], [{ x: s, y: c }, { x: l, y: L }]);
    }
  return {
    left: l,
    right: s,
    top: c,
    bottom: a,
    h: f.filter((k) => k.visible).map((k) => ({ ...k, y: p(k.coeff) })),
    v: h.filter((k) => k.visible).map((k) => ({ ...k, x: g(k.coeff) })),
    fanLines: m
  };
}
const Pi = [0.236, 0.382, 0.5, 0.618, 1];
function yn(e, t, n, o) {
  const i = e.style;
  if (e.kind === "fib-retracement" && t.length >= 2 && e.points.length >= 2) {
    const [r, l] = t, s = e.points[0].price, c = e.points[1].price, a = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0, f = (d) => {
      const u = i.reverse ? s : c, x = i.reverse ? c : s;
      return a ? Math.exp(Math.log(u) + d * (Math.log(x) - Math.log(u))) : u + d * (x - u);
    }, h = (d) => i.reverse ? r.y + (l.y - r.y) * d : l.y + (r.y - l.y) * d;
    return {
      // Levels span the anchors' x-range; the extend flags (default off)
      // stretch them to the pane edges.
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (d) => a ? h(d) : (o == null ? void 0 : o.priceToY(f(d))) ?? h(d),
      priceOf: f
    };
  }
  if (e.kind === "trend-based-fib-extension" && t.length >= 3 && e.points.length >= 3) {
    const [, r, l] = t, s = e.points[0].price, c = e.points[1].price, a = e.points[2].price, f = i.reverse ? s - c : c - s, h = i.reverse ? t[0].y - t[1].y : t[1].y - t[0].y, d = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0 && a > 0, u = (p) => {
      if (!d) return a + f * p;
      const y = i.reverse ? Math.log(s) - Math.log(c) : Math.log(c) - Math.log(s);
      return Math.exp(Math.log(a) + p * y);
    }, x = (p) => l.y + h * p;
    return {
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (p) => d ? x(p) : (o == null ? void 0 : o.priceToY(u(p))) ?? x(p),
      priceOf: u
    };
  }
  return null;
}
function St(e, t) {
  return (e.levels ?? t).filter((n) => n.visible).slice().sort((n, o) => n.coeff - o.coeff);
}
function J(e) {
  return e.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (e.transparency ?? 80)) / 100));
}
function pt(e, t) {
  return e.width ?? t.width;
}
function Ct(e, t) {
  return e.style ? $({ ...t, lineStyle: e.style }) : $(t);
}
function ln(e, t, n, o, i) {
  const r = t.x - e.x, l = t.y - e.y, s = Math.hypot(r, l) || 1;
  return {
    l: n ? { x: e.x - r / s * i, y: e.y - l / s * i } : e,
    r: o ? { x: t.x + r / s * i, y: t.y + l / s * i } : t
  };
}
function Bi(e, t, n) {
  const o = t.x - e.x || 1, i = t.y - e.y;
  return { x: o * n, y: i };
}
function Ei(e, t) {
  const [n, o, i] = t, r = { x: (o.x + i.x) / 2, y: (o.y + i.y) / 2 }, l = { x: (i.x - o.x) / 2, y: (i.y - o.y) / 2 };
  let s = n, c;
  if (e === "schiff-pitchfork")
    s = { x: n.x, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (e === "modified-schiff-pitchfork")
    s = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (e === "inside-pitchfork") {
    const a = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 };
    s = r, c = { x: i.x - a.x, y: i.y - a.y };
  } else
    c = { x: r.x - s.x, y: r.y - s.y };
  return Math.hypot(c.x, c.y) < 1e-6 ? null : { pivot: s, dir: c, t1: o, t2: i, mid: r, half: l };
}
function he(e, t, n) {
  if (t.x <= 0) return e;
  const o = (n - e.x) / t.x;
  return { x: n, y: e.y + t.y * o };
}
function Ii(e, t, n, o) {
  const [i, r, l] = t;
  if (!i || !r || !l) return [];
  const [s, c, a] = e.points, f = n && s ? n.timeToBarIndex(s.time) : null, h = n && c ? n.timeToBarIndex(c.time) : null, d = n && a ? n.timeToBarIndex(a.time) : null;
  return f != null && h != null && f === h ? [] : o.map((u) => {
    let x = null;
    if (n && f != null && h != null && d != null) {
      const p = n.barIndexToTime(Math.round(d + u.coeff * (h - f)));
      x = p != null ? n.timeToX(p) : null;
    }
    return { ...u, x: x ?? l.x + u.coeff * (r.x - i.x) };
  });
}
const El = 2e4, $e = /* @__PURE__ */ new Map();
function no(e, t, n) {
  const o = `${e}\0${t}`, i = $e.get(o);
  if (i !== void 0) return i;
  const r = n();
  return $e.size >= El && $e.clear(), $e.set(o, r), r;
}
function bh() {
  $e.clear();
}
let Ve = null, Po = null;
function Vt(e, t, n, o) {
  if (Ve || (Ve = document.createElement("canvas").getContext("2d")), !Ve) return e.length * t * 0.6;
  Po ?? (Po = getComputedStyle(document.body).fontFamily);
  const i = `${o ? "italic " : ""}${n ? "bold " : ""}${t}px ${Po}`, r = Ve;
  return no(i, e, () => (r.font = i, r.measureText(e).width));
}
function pn(e, t, n, o, i) {
  const r = e.split(/\r\n|\r|\n/);
  if (i == null || !Number.isFinite(i) || i <= 0) return r;
  const l = (a) => Vt(a, t, n, o);
  if (l("x") > i) return r;
  const s = (a) => {
    const f = [];
    for (; a.length; ) {
      let h = 0, d = a.length;
      for (; h < d; ) {
        const x = h + d >> 1;
        l(a.slice(0, x + 1)) > i ? d = x : h = x + 1;
      }
      const u = Math.max(1, h);
      f.push(a.slice(0, u)), a = a.slice(u);
    }
    return f;
  }, c = [];
  for (const a of r) {
    if (l(a) <= i) {
      c.push(a);
      continue;
    }
    const f = [];
    let h = a;
    do {
      const x = h.match(/\s+/);
      if (!x || x.index === void 0) {
        f.push({ word: h, spaces: "" });
        break;
      }
      f.push({ word: h.slice(0, x.index), spaces: x[0] }), h = h.slice(x.index + x[0].length);
    } while (h.length);
    let d = "", u = 0;
    for (; u < f.length; ) {
      const x = f[u];
      let p = `${d}${x.word}`;
      if (l(p) > i) {
        if (d !== "")
          c.push(d), d = "";
        else if (p.length === 1)
          c.push(p), x.word = "";
        else {
          const y = s(p);
          for (let b = 0; b < y.length - 1; b++) c.push(y[b]);
          x.word = y[y.length - 1];
        }
        continue;
      }
      if (p = `${d}${x.word}${x.spaces}`, l(p) < i) {
        d = p, u += 1;
        continue;
      }
      c.push(s(p)[0]), d = "", u += 1;
    }
    d !== "" && c.push(d);
  }
  return c;
}
function q(e) {
  const t = e.fs;
  let n = e.wrapWidth != null ? pn(e.text, t, !!e.bold, !!e.italic, e.wrapWidth) : e.text.split(`
`);
  e.maxHeight != null && (n = n.slice(0, Math.max(0, Math.floor(e.maxHeight / t))));
  const o = e.padV ?? t / 3, i = e.padH ?? t / 3, r = e.offsetX ?? 0, l = e.offsetY ?? 0, s = e.boxWidthFromWrap && e.wrapWidth != null ? e.wrapWidth : Math.max(0, ...n.map((k) => Vt(k, t, !!e.bold, !!e.italic)));
  let c = Math.round(s + 2 * i);
  c % 2 && (c += 1);
  const a = e.lineSpacing ?? 0, f = t * n.length + a * Math.max(0, n.length - 1) + 2 * o, h = e.vert === "bottom" ? e.y - f - l : e.vert === "middle" ? e.y - f / 2 : e.y + l, d = e.horz === "left" ? e.x + r : e.horz === "center" ? e.x - c / 2 : e.x - c - r, u = e.horz === "center" ? d + c / 2 : e.horz === "left" ? d : d + c, x = e.vert === "middle" ? h + f / 2 : e.vert === "top" ? h : h + f, p = e.horz === "left" ? d + i : e.horz === "right" ? d + c - i : d + c / 2, y = e.horz === "left" ? "start" : e.horz === "right" ? "end" : "middle", b = e.angle ?? 0, g = Math.cos(b), m = Math.sin(b), w = (k, M) => ({ x: (k - u) * g - (M - x) * m + u, y: (k - u) * m + (M - x) * g + x });
  return {
    lines: n,
    fs: t,
    /** Distance between two line centres (fs + lineSpacing). */
    lineStep: t + a,
    tx: p,
    y0: h + o + t / 2 + 0.05 * t,
    anchor: y,
    rotate: `rotate(${b * 180 / Math.PI} ${u} ${x})`,
    box: { left: d, top: h, width: c, height: f },
    poly: [w(d, h), w(d + c, h), w(d + c, h + f), w(d, h + f)]
  };
}
function $i(e, t, n, o) {
  const [i, r] = t, l = e.points[0];
  if (!i || !r || !l) return null;
  const s = Math.round(Math.atan2(r.y - i.y, r.x - i.x) * 180 / Math.PI), [c, a] = s >= -135 && s <= -45 ? ["center", "bottom"] : s > -45 && s < 45 ? ["left", "middle"] : s >= 45 && s <= 135 ? ["center", "top"] : ["right", "middle"], f = e.style, h = ee(l.price, n), d = V(o, {
    id: "price",
    text: h,
    price: l.price,
    digits: n
  });
  return q({
    x: r.x,
    y: r.y,
    text: d,
    fs: f.priceLabelFontSize ?? 12,
    bold: f.priceLabelBold,
    italic: f.priceLabelItalic,
    horz: c,
    vert: a,
    padV: 6,
    padH: 8
  });
}
function Ri(e, t, n) {
  const [o, i] = t;
  if (!e.text || !o || !i) return null;
  const r = e.style, l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y), f = !!r.extendLeft, h = !!r.extendRight, d = (l <= n || f) && (s >= 0 || h), u = r.fontSize ?? 14, x = u / 3, p = r.horzLabelsAlign ?? "center", y = r.vertLabelsAlign ?? "middle", b = y === "middle", g = b ? x : 0, w = {
    x: p === "left" ? f ? d ? 0 : s : l : p === "right" ? h ? d ? n : l : s : ((f && d ? 0 : l) + (h && d ? n : s)) / 2,
    y: b ? (c + a) / 2 : y === "top" ? a : c,
    text: e.text,
    fs: u,
    bold: r.bold,
    italic: r.italic,
    vert: y,
    horz: p,
    padV: x,
    padH: g,
    wrapWidth: b ? (h ? n : s) - (f ? 0 : l) - 2 * g : void 0,
    maxHeight: b ? a - c : void 0
  }, k = q(w);
  if (p === "left" && f || p === "right" && h) {
    const M = f ? 0 : Math.max(l, 0), L = (h ? n : Math.min(s, n)) - M - k.box.width;
    if (L < 0) return q({ ...w, offsetX: L });
  }
  return k;
}
function Ge(e, t) {
  return Math.floor(e / t + 0.5 + 1e-7);
}
function zi(e) {
  const t = new Array(e.length);
  let n = NaN, o = !0;
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    let l;
    r.close > r.open ? l = !0 : r.close < r.open ? l = !1 : r.close > n ? l = !0 : r.close < n ? l = !1 : l = o, t[i] = l, n = r.close, o = l;
  }
  return t;
}
function Il(e, t, n, o) {
  const i = Math.max(1, Math.round(o)), r = Math.max(0, t - e);
  if (n === "Ticks Per Row") {
    const l = Math.floor(e / i) * i;
    return { start: l, tpr: i, count: Math.max(1, Math.ceil((t - l) / i)) };
  }
  return { start: e, ...$l(r, i) };
}
function $l(e, t) {
  const n = (l) => Math.max(1, Math.ceil(e / l)), o = Math.max(1, Math.floor(e / t)), i = Math.max(1, Math.ceil(e / t)), r = Math.abs(n(o) - t) <= Math.abs(n(i) - t) ? o : i;
  return { tpr: r, count: n(r) };
}
function Rl(e) {
  let t = 0;
  const n = (e.length - 1) / 2;
  for (let o = 1; o < e.length; o++)
    (e[o] > e[t] || e[o] === e[t] && Math.abs(o - n) <= Math.abs(t - n)) && (t = o);
  return t;
}
function zl(e, t, n) {
  let o = 0;
  for (const a of e) o += a;
  const i = o * Math.max(0, Math.min(100, n)) / 100;
  let r = t, l = t, s = e[t] ?? 0;
  const c = e.length;
  for (; r > 0 || l < c - 1; ) {
    const a = l < c - 1 ? e[l + 1] : -1, f = r > 0 ? e[r - 1] : -1;
    let h;
    a !== f ? h = a > f : h = l + 1 - t <= t - (r - 1);
    const d = h ? a : f;
    if (s + d > i) break;
    s += d, h ? l++ : r--;
  }
  return [r, l];
}
function Bo(e, t, n, o, i, r, l) {
  if (o < n) return null;
  let s = 1 / 0, c = -1 / 0;
  for (let g = n; g <= o; g++) {
    const m = Ge(e[g].low, i), w = Ge(e[g].high, i);
    m < s && (s = m), w > c && (c = w);
  }
  if (!Number.isFinite(s) || !Number.isFinite(c)) return null;
  let a, f, h;
  "fixedTpr" in r ? (f = Math.max(1, r.fixedTpr), a = Math.floor(s / f) * f, h = Math.max(1, Math.ceil((c - a) / f))) : { start: a, tpr: f, count: h } = Il(s, c, r.layout, r.rowSize);
  const d = new Array(h).fill(0), u = new Array(h).fill(0);
  for (let g = n; g <= o; g++) {
    const m = e[g], w = m.volume ?? 0;
    if (!(w > 0)) continue;
    const k = t[g] ? d : u, M = Ge(m.low, i) - a, v = Ge(m.high, i) - a;
    if (v <= M) {
      k[Math.min(h - 1, Math.max(0, Math.floor(M / f)))] += w;
      continue;
    }
    const L = v - M, A = Math.max(0, Math.floor(M / f)), C = Math.min(h - 1, Math.ceil(v / f) - 1);
    for (let T = A; T <= C; T++) {
      const E = Math.max(M, T * f), W = Math.min(v, (T + 1) * f);
      W > E && (k[T] += w * (W - E) / L);
    }
  }
  const x = d.map((g, m) => g + u[m]), p = Rl(x), [y, b] = zl(x, p, l);
  return { lo: a * i, step: f * i, up: d, down: u, poc: p, vaLo: y, vaHi: b, boxLo: s * i, boxHi: c * i };
}
function Dl(e) {
  return { poc: e.lo + (e.poc + 0.5) * e.step, vah: e.lo + (e.vaHi + 1) * e.step, val: e.lo + e.vaLo * e.step };
}
const Ol = [["1", 60], ["5", 300], ["15", 900], ["30", 1800], ["60", 3600], ["240", 14400], ["1D", 86400]];
function Wl(e, t) {
  if (t || e <= 300) return "1S";
  for (const [n, o] of Ol) if (e / o < 5e3) return n;
  return "1D";
}
function Eo(e, t) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const i = n + o >> 1;
    e[i].time < t ? n = i + 1 : o = i;
  }
  return n;
}
function bn(e, t, n) {
  const o = Math.min(t, n), i = Math.max(t, n);
  let r = 0, l = e.length;
  for (; r < l; ) {
    const c = r + l >> 1;
    (H(e[c].time) ?? -1 / 0) < o ? r = c + 1 : l = c;
  }
  let s = r;
  for (; s < e.length && (H(e[s].time) ?? 1 / 0) <= i; ) s++;
  return e.slice(r, s);
}
function Fl(e) {
  const t = e.length;
  if (t < 2) return null;
  let n = 0, o = 0, i = 0, r = 0, l = 0;
  for (let u = 0; u < t; u++) {
    const x = e[u];
    n += u, o += x, i += u * u, r += u * x, l += x * x;
  }
  const s = t * i - n * n;
  if (Math.abs(s) < 1e-9) return null;
  const c = (t * r - n * o) / s, a = (o - c * n) / t;
  let f = 0;
  for (let u = 0; u < t; u++) {
    const x = e[u] - (a + c * u);
    f += x * x;
  }
  const h = t * l - o * o, d = h > 1e-12 ? (t * r - n * o) / Math.sqrt(s * h) : 0;
  return { m: c, b: a, sd: Math.sqrt(f / (t - 1)), r: d };
}
function Hl(e, t) {
  const [n, o] = e;
  if (o.x <= n.x || t <= o.x) return e;
  const i = (t - n.x) / (o.x - n.x);
  return [n, { x: t, y: n.y + (o.y - n.y) * i }];
}
function Di(e, t, n) {
  const o = e.points[1], i = H(e.points[0].time), r = o ? H(o.time) : null;
  if (!t || i == null || r == null) return null;
  const l = bn(t.bars(), i, r), s = e.style.regressionSource ?? "close", c = Fl(l.map((L) => Oi(L, s)));
  if (!c) return null;
  const a = l.length, f = c.b, h = c.b + c.m * (a - 1);
  let d = -1 / 0, u = -1 / 0;
  for (let L = 0; L < a; L++) {
    const A = c.b + c.m * L;
    d = Math.max(d, l[L].high - A), u = Math.max(u, A - l[L].low);
  }
  const x = e.style.useUpperDeviation === !1 ? d : (e.style.upperDeviation ?? 2) * c.sd, p = e.style.useLowerDeviation === !1 ? -u : (e.style.lowerDeviation ?? -2) * c.sd, y = (L, A) => {
    const C = t.timeToX(L), T = t.priceToY(A);
    return C == null || T == null ? null : { x: C, y: T };
  }, b = y(l[0].time, f), g = y(l[a - 1].time, h);
  if (!b || !g) return null;
  const m = y(l[0].time, f + x), w = y(l[a - 1].time, h + x), k = y(l[0].time, f + p), M = y(l[a - 1].time, h + p), v = (L) => e.style.extendRight && n != null ? Hl(L, n) : L;
  return {
    center: v([b, g]),
    upper: m && w ? v([m, w]) : null,
    lower: k && M ? v([k, M]) : null,
    pearsons: c.r,
    anchors: i <= r ? [b, g] : [g, b]
  };
}
function Oi(e, t) {
  switch (t) {
    case "open":
      return e.open;
    case "high":
      return e.high;
    case "low":
      return e.low;
    case "close":
      return e.close;
    case "hl2":
      return (e.high + e.low) / 2;
    case "ohlc4":
      return (e.open + e.high + e.low + e.close) / 4;
    case "hlcc4":
      return (e.high + e.low + e.close + e.close) / 4;
    case "hlc3":
    default:
      return (e.high + e.low + e.close) / 3;
  }
}
function En(e, t, n) {
  const o = n === "upper" ? e.vwapUpper : e.vwapLower, i = (e.levels ?? Kn)[t], r = Ao[t] ?? Ao[0];
  return (o == null ? void 0 : o[t]) ?? { ...r, color: (i == null ? void 0 : i.color) ?? r.color, width: (i == null ? void 0 : i.width) ?? r.width };
}
const Io = /* @__PURE__ */ new WeakMap();
function Wi(e, t, n, o) {
  const i = t[t.length - 1], r = `${n}|${o}|${t.length}|${i ? `${H(i.time)}:${i.close}:${i.volume}` : ""}`;
  let l = Io.get(t);
  l || (l = /* @__PURE__ */ new Map(), Io.set(t, l));
  const s = l.get(e.id);
  if (s && s.key === r) return s.data;
  let c = 0, a = t.length;
  for (; c < a; ) {
    const b = c + a >> 1, g = H(t[b].time);
    g != null && g < n ? c = b + 1 : a = b;
  }
  const f = t.length - c, h = new Float64Array(Math.max(0, f)), d = new Float64Array(Math.max(0, f));
  let u = 0, x = 0, p = 0;
  for (let b = 0; b < f; b++) {
    const g = t[c + b], m = Oi(g, o), w = g.volume && g.volume > 0 ? g.volume : 1;
    u += m * w, x += m * m * w, p += w;
    const k = u / p;
    h[b] = k, d[b] = Math.sqrt(Math.max(0, x / p - k * k));
  }
  const y = { start: c, vwap: h, sd: d };
  return l.set(e.id, { key: r, data: y }), y;
}
function $o(e, t) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const i = n + o >> 1, r = H(e[i].time);
    r != null && r < t ? n = i + 1 : o = i;
  }
  return n;
}
function _l(e, t) {
  var n;
  return t ? ((n = Nl(e, t.bars())) == null ? void 0 : n.vwap) ?? null : null;
}
function Nl(e, t) {
  const n = e.points[0] ? H(e.points[0].time) : null;
  if (n == null || t.length === 0) return null;
  const o = Wi(e, t, n, e.style.vwapSource ?? "hlc3"), i = o.vwap.length - 1;
  return i >= 0 ? { vwap: o.vwap[i], sd: o.sd[i] } : null;
}
function Fi(e, t) {
  const n = H(e.points[0].time), o = { line: [], bands: [] };
  if (!t || n == null) return o;
  const i = e.style.vwapSource ?? "hlc3";
  o.bands = (e.style.levels ?? Kn).map((h, d) => ({ level: h, index: d, upper: [], lower: [] })).filter((h) => h.level.visible);
  const r = e.style.vwapBandsMode === "percent", l = t.bars();
  if (l.length === 0) return o;
  const s = Wi(e, l, n, i);
  let c = s.start, a = l.length;
  const f = t.visibleTimeRange();
  f && (c = Math.max(c, $o(l, f.from) - 1), a = Math.min(a, $o(l, f.to) + 2));
  for (let h = c; h < a; h++) {
    const d = h - s.start, u = l[h], x = s.vwap[d], p = t.timeToX(u.time), y = t.priceToY(x);
    if (!(p == null || y == null) && (o.line.push({ x: p, y }), o.bands.length > 0)) {
      const b = r ? x * 0.01 : s.sd[d];
      for (const g of o.bands) {
        const m = t.priceToY(x + g.level.coeff * b), w = t.priceToY(x - g.level.coeff * b);
        m != null && g.upper.push({ x: p, y: m }), w != null && g.lower.push({ x: p, y: w });
      }
    }
  }
  return o;
}
function Hi(e, t, n = 32) {
  const o = t.x - e.x, i = t.y - e.y;
  if (Math.abs(o) < 1 || Math.abs(i) < 1) return [e, t];
  const r = Math.abs(o), l = Math.abs(i), s = i < 0 ? Math.PI / 2 : -Math.PI / 2, c = o > 0 ? 0 : i < 0 ? Math.PI : -Math.PI, a = [];
  for (let f = 0; f <= n; f++) {
    const h = s + (c - s) * f / n;
    a.push({ x: e.x + r * Math.cos(h), y: t.y + l * Math.sin(h) });
  }
  return a;
}
function Yl(e, t) {
  const n = e.points[1];
  if (!t || !n) return "waiting";
  const o = H(n.time);
  if (o == null) return "waiting";
  const i = t.bars();
  if (i.length === 0) return "waiting";
  const r = H(i[i.length - 1].time);
  if (r == null || o > r) return "waiting";
  let l = null, s = !1;
  for (let a = i.length - 1; a >= 0; a--) {
    const f = H(i[a].time);
    if (f != null && f <= o) {
      l = i[a], s = a === i.length - 1;
      break;
    }
  }
  return l ? (n.price > e.points[0].price ? l.high >= n.price : l.low <= n.price) ? "success" : s ? "waiting" : "failure" : "waiting";
}
const Ro = /* @__PURE__ */ new WeakMap();
function Ul(e) {
  let t = Ro.get(e);
  return (!t || t.length !== e.length) && (t = zi(e), Ro.set(e, t)), t;
}
function _i(e, t, n, o = {}) {
  const i = bn(e, t, n);
  if (i.length === 0) return null;
  const r = Math.min(1, Math.max(0, o.vaShare ?? 0.7)) * 100, l = o.tick && o.tick > 0 ? o.tick : 0.01, s = { layout: o.rowsLayout === "ticks" ? "Ticks Per Row" : "Number Of Rows", rowSize: Math.max(1, Math.round(o.rows ?? 24)) }, c = H(i[0].time) ?? 0, a = H(i[i.length - 1].time) ?? c;
  let f = i, h = 0, d = i.length - 1;
  const u = o.lower;
  if (u) {
    const m = u.barEnd(a), w = u.bars(Wl(m - c, u.seconds), c);
    if (w && w.length) {
      const k = w, M = Eo(k, c), v = Eo(k, m) - 1;
      v >= M && (f = w, h = M, d = v);
    }
  }
  const x = f === i ? zi(i) : Ul(f), p = Bo(f, x, h, d, l, s, r);
  if (!p) return null;
  let y = null;
  if (o.developing) {
    y = [];
    let m = h;
    for (let w = 0; w < i.length; w++) {
      const k = w + 1 < i.length ? H(i[w + 1].time) ?? 1 / 0 : 1 / 0;
      for (; m + 1 <= d && (H(f[m + 1].time) ?? 0) < k; ) m++;
      if ((H(f[h].time) ?? 0) >= k) continue;
      const M = m === d ? p : Bo(f, x, h, m, l, s, r);
      if (!M) continue;
      const v = Dl(M);
      y.push({ time: i[w].time, poc: v.poc, vah: v.vah, val: v.val });
    }
  }
  const b = p.up.map((m, w) => ({ up: m, down: p.down[w] })), g = b.map((m) => m.up + m.down);
  return {
    lo: p.lo,
    hi: p.lo + b.length * p.step,
    step: p.step,
    rows: b,
    poc: p.poc,
    vaFrom: p.vaLo,
    vaTo: p.vaHi,
    maxTotal: Math.max(...g),
    maxDelta: Math.max(...b.map((m) => Math.abs(m.up - m.down))),
    lastTime: i[i.length - 1].time,
    developing: y
  };
}
function Ni(e, t) {
  const n = to(e.kind, e.style);
  return {
    rowsLayout: n.rowsLayout,
    rows: n.rows,
    tick: t.pipSize(),
    vaShare: n.vaVolume / 100,
    developing: n.developingPoc.visible || n.developingVah.visible || n.developingVal.visible,
    lower: t.lowerTimeframe
  };
}
function Yi(e, t, n) {
  if (!n) return null;
  const o = n.bars();
  if (o.length === 0) return null;
  const i = H(e.points[0].time), r = H(o[o.length - 1].time);
  if (i == null || r == null) return null;
  const l = _i(o, i, r, Ni(e, n));
  if (!l) return null;
  const s = n.timeToX(l.lastTime), c = n.priceToY(l.hi), a = n.priceToY(l.lo);
  return s == null || c == null || a == null ? null : { left: t[0].x, right: s, top: Math.min(c, a), bottom: Math.max(c, a), vp: l };
}
function Ui(e, t, n) {
  if (!n || e.points.length < 2 || t.length < 2) return null;
  const o = H(e.points[0].time), i = H(e.points[1].time);
  if (o == null || i == null) return null;
  const r = n.bars(), l = to(e.kind, e.style).extendRight, s = r.length ? H(r[r.length - 1].time) : null, c = Math.min(o, i), a = l && s != null ? Math.max(s, c) : Math.max(o, i), f = _i(r, c, a, Ni(e, n));
  if (!f) return null;
  const h = n.priceToY(f.hi), d = n.priceToY(f.lo);
  if (h == null || d == null) return null;
  const u = Math.min(t[0].x, t[1].x), x = l ? n.timeToX(f.lastTime) : null, p = x != null ? Math.max(u, x) : Math.max(t[0].x, t[1].x);
  return { left: u, right: p, top: Math.min(h, d), bottom: Math.max(h, d), vp: f };
}
function Vi(e, t, n, o) {
  const [i, r] = t, l = (e.style.levels ?? o).filter((k) => k.visible), s = (e.style.vLevels ?? e.style.levels ?? o).filter((k) => k.visible), c = !!e.style.reverse, a = e.points[0], f = e.points[1] ?? e.points[0], h = c ? a.price : f.price, d = c ? f.price - a.price : a.price - f.price, u = c ? i.y : r.y, x = c ? r.y - i.y : i.y - r.y, p = l.map((k) => {
    const M = (n == null ? void 0 : n.priceToY(h + k.coeff * d)) ?? u + k.coeff * x;
    return { coeff: k.coeff, color: k.color, y: M };
  }), y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, b = (n == null ? void 0 : n.timeToBarIndex(f.time)) ?? null, g = c ? i.x : r.x, m = c ? r.x - i.x : i.x - r.x, w = s.map((k) => {
    let M = null;
    if (n && y != null && b != null) {
      const v = n.barIndexToTime(Math.round((c ? y : b) + k.coeff * (c ? b - y : y - b)));
      M = v != null ? n.timeToX(v) : null;
    }
    return { coeff: k.coeff, color: k.color, x: M ?? g + k.coeff * m };
  });
  return {
    h: p,
    v: w,
    box: { left: Math.min(i.x, r.x), top: Math.min(i.y, r.y), right: Math.max(i.x, r.x), bottom: Math.max(i.y, r.y) }
  };
}
function In(e, t, n, o) {
  const i = t.x - e.x, r = t.y - e.y, l = Math.hypot(i, r);
  if (l < 1e-9) return t;
  const s = Math.max(1, 2 * (n + o) / l);
  return { x: e.x + i * s, y: e.y + r * s };
}
const Vl = ["bars", "oc", "line", "line-open", "line-high", "line-low", "line-hl2"];
function zo(e, t) {
  const [n, o, i, r] = e;
  switch (t) {
    case "bars":
      return [o, i];
    case "oc":
      return [n, r];
    case "line":
      return [r];
    case "line-open":
      return [n];
    case "line-high":
      return [o];
    case "line-low":
      return [i];
    default:
      return [(o + i) / 2];
  }
}
function Do(e, t, n, o) {
  const [i, r, l, s] = e;
  if (t === "line-hl2") return (r + l) / 2;
  const c = n !== o;
  switch (t) {
    case "bars":
      return c ? r : l;
    case "oc":
      return c ? i : s;
    case "line":
      return s;
    case "line-open":
      return i;
    case "line-high":
      return r;
    default:
      return l;
  }
}
function Gi(e, t, n) {
  var W;
  if (e.kind !== "bar-pattern" || !n) return null;
  const o = ((W = e.pattern) == null ? void 0 : W.bars) ?? [];
  if (o.length === 0 || t.length < 2) return null;
  const i = e.style, [r, l] = t, s = Vl.includes(i.patternMode ?? "") ? i.patternMode : "bars";
  let c = o;
  if (i.mirrored) {
    let F = 1 / 0, N = -1 / 0;
    for (const I of c)
      F = Math.min(F, I[2], I[1]), N = Math.max(N, I[1], I[2]);
    if (F < N) {
      const I = (F + N) / 2, B = (R) => I - (R - I);
      c = c.map(([R, U, X, kt]) => [B(R), B(U), B(X), B(kt)]);
    }
  }
  i.flipped && (c = [...c].reverse());
  const a = !!i.mirrored != !!i.flipped, f = a ? e.points[1].price : e.points[0].price, h = a ? e.points[0].price : e.points[1].price, d = n.priceToY(f), u = n.priceToY(h), x = Do(c[0], s, !0, !!i.flipped), p = Do(c[c.length - 1], s, !1, !!i.flipped), y = n.priceToY(x), b = n.priceToY(p);
  if (d == null || u == null || y == null || b == null) return null;
  const g = b !== y ? +((u - d) / (b - y)).toFixed(8) : 1, m = (F) => (n.priceToY(F) ?? 0) * g, w = n.timeToBarIndex(e.points[0].time), k = n.timeToBarIndex(e.points[1].time), v = w == null || k == null || w <= k ? { x: r.x, y: d } : { x: l.x, y: u }, L = c.length, A = L > 1 ? Math.abs(r.x - l.x) / (L - 1) : 0, C = v.y - m(x), T = c.map((F, N) => Math.round(v.x + N * A + 0.5)), E = s !== "bars" && s !== "oc";
  return E ? { lineMode: E, bars: [], line: c.map((F, N) => ({ x: T[N], y: Math.round(m(zo(F, s)[0])) + C })) } : {
    lineMode: E,
    line: [],
    bars: c.map((F, N) => {
      const [I, B] = zo(F, s), R = Math.round(m(I)) + C, U = Math.round(m(B)) + C;
      return { x: T[N], top: Math.min(R, U), bottom: Math.max(R, U) };
    })
  };
}
const Gl = {
  "arrow-mark-up": "up",
  "arrow-mark-down": "down",
  "arrow-mark-left": "left",
  "arrow-mark-right": "right"
}, Xi = (e) => Gl[e], Xe = 22, Ot = 19.5 / 2;
function Xl(e, t) {
  switch (e) {
    case "up":
      return { left: t.x - Ot, top: t.y, right: t.x + Ot, bottom: t.y + Xe };
    case "down":
      return { left: t.x - Ot, top: t.y - Xe, right: t.x + Ot, bottom: t.y };
    case "left":
      return { left: t.x, top: t.y - Ot, right: t.x + Xe, bottom: t.y + Ot };
    case "right":
      return { left: t.x - Xe, top: t.y - Ot, right: t.x, bottom: t.y + Ot };
  }
}
let Be = null;
function jl(e, t) {
  return Be || (Be = document.createElement("canvas").getContext("2d")), Be ? (Be.font = t, Be.measureText(e).width) : e.length * 8;
}
function ji(e, t) {
  const n = e.text ?? "", o = Xi(e.kind);
  if (n === "" || !o) return null;
  const i = e.style, r = i.fontSize ?? 14, l = r / 3, s = Math.ceil(r), c = n.split(`
`), a = `${i.italic ? "italic " : ""}${i.bold ? "bold " : ""}${r}px ${getComputedStyle(document.body).fontFamily}`;
  let f = Math.round(Math.max(...c.map((u) => jl(u, a))) + 2 * l);
  f % 2 && (f += 1);
  const h = c.length * s + 2 * l;
  if (o === "left" || o === "right")
    return { left: o === "left" ? t.x + 26 : t.x - 26 - f, top: t.y - h / 2, width: f, height: h, lines: c, lineH: s, pad: l };
  const d = o === "up" ? t.y + 20 : t.y - 20 - h;
  return { left: t.x - f / 2, top: d, width: f, height: h, lines: c, lineH: s, pad: l };
}
const te = 8, mt = 1, ql = 2, qi = 120, Zi = 1.3, Zl = "#2962ff", Kl = "rgba(41, 98, 255, 0.2)", Oo = 3, xe = 1024;
function Ql(e) {
  return xe + (e.row == null ? 0 : e.row + 1) * xe + (e.col == null ? 0 : e.col + 1);
}
function Ki(e) {
  if (e < xe) return null;
  const t = e - xe, n = Math.floor(t / xe), o = t % xe;
  return { row: n === 0 ? null : n - 1, col: o === 0 ? null : o - 1 };
}
function Gt(e) {
  return e.tableCells ?? [["", "", ""], ["", "", ""], ["", "", ""]];
}
function We(e) {
  var o;
  const t = ((o = Gt(e)[0]) == null ? void 0 : o.length) ?? 0, n = e.tableColWidths ?? [];
  return Array.from({ length: t }, (i, r) => n[r] ?? qi);
}
function oo(e) {
  const t = Gt(e).length, n = e.tableRowHeights ?? [];
  return Array.from({ length: t }, (o, i) => n[i] ?? 0);
}
const Qi = (e) => e.fontSize ?? 14, Ji = (e) => Vt("0", e, !1, !1);
function Jl(e) {
  return Ji(e) + 2 * te + 2 * mt;
}
function tr(e) {
  return e + 2 * te + mt;
}
function ts(e, t) {
  return Math.max(e - 2 * te - 2 * mt, Ji(t));
}
function er(e, t, n) {
  return e === "" ? [] : pn(e, n, !1, !1, ts(t, n));
}
function es(e, t) {
  return e * t + (e - 1) * t * (Zi - 1) + 2 * te + 2 * mt;
}
function nr(e, t = Gt(e), n = We(e)) {
  const o = Qi(e), i = oo(e), r = [];
  return { heights: i.map((s, c) => {
    var f;
    let a = tr(o);
    for (let h = 0; h < n.length; h++) a = Math.max(a, es(er(((f = t[c]) == null ? void 0 : f[h]) ?? "", n[h], o).length, o));
    return r.push(a), Math.max(s, a);
  }), mins: r };
}
function io(e, t) {
  const n = e.style, o = Qi(n), i = Gt(n), r = We(n), { heights: l } = nr(n, i, r), s = [Math.round(t.x)];
  let c = 0;
  for (const h of r)
    c += h, s.push(Math.round(t.x + c));
  const a = [Math.round(t.y)];
  c = 0;
  for (const h of l)
    c += h, a.push(Math.round(t.y + c));
  const f = i.map((h) => h.map((d, u) => er(d, r[u], o)));
  return { left: s[0], top: a[0], right: s[s.length - 1], bottom: a[a.length - 1], xs: s, ys: a, cells: i, lines: f, fs: o };
}
function or(e) {
  return [
    { x: e.left, y: e.top },
    { x: e.left, y: e.bottom },
    { x: e.right, y: e.top },
    { x: e.right, y: e.bottom }
  ];
}
function ns(e, t, n) {
  if (n) {
    let o = null, i = null;
    if (t.x >= e.left && t.x <= e.right) {
      for (let r = 0; r < e.ys.length - 1; r++) if (Math.abs(t.y - e.ys[r + 1]) <= Oo + be()) {
        o = r;
        break;
      }
    }
    if (t.y >= e.top && t.y <= e.bottom) {
      for (let r = 0; r < e.xs.length - 1; r++) if (Math.abs(t.x - e.xs[r + 1]) <= Oo + be()) {
        i = r;
        break;
      }
    }
    if (o != null || i != null) return { edge: { row: o, col: i } };
  }
  for (let o = 0; o < e.ys.length - 1; o++)
    for (let i = 0; i < e.xs.length - 1; i++)
      if (t.x >= e.xs[i] && t.x <= e.xs[i + 1] && t.y >= e.ys[o] && t.y <= e.ys[o + 1]) return { cell: [o, i] };
  return null;
}
function $n(e, t, n) {
  const o = (c) => c.reduce((a, f) => a + f, 0);
  let i = o(e), r = Math.max(n, o(t));
  if (i === r) return [...e];
  if (r < i)
    for (let c = 0; c < e.length; c++) e[c] === t[c] && (i -= e[c], r -= e[c]);
  const l = r / i, s = e.map((c, a) => Math.max(t[a], c * l));
  return o(s) > r + 0.01 ? $n(s, t, n) : s;
}
function os(e, t, n) {
  var c;
  const o = Gt(e).map((a) => [...a]), i = We(e), r = oo(e), [l, s] = n ?? [o.length - 1, (((c = o[0]) == null ? void 0 : c.length) ?? 1) - 1];
  if (t === "row") {
    const a = l + 1;
    o.splice(a, 0, new Array(i.length).fill("")), r.splice(a, 0, 0);
  } else {
    const a = s + 1;
    for (const f of o) f.splice(a, 0, "");
    i.splice(a, 0, qi);
  }
  return { tableCells: o, tableColWidths: i, tableRowHeights: r };
}
function is(e, t) {
  var o;
  const n = Gt(e);
  return t === "row" ? n.length > 1 : (((o = n[0]) == null ? void 0 : o.length) ?? 0) > 1;
}
function rs(e, t, n) {
  const o = Gt(e).map((a) => [...a]), i = We(e), r = oo(e), [l, s] = n;
  if (t === "row")
    o.splice(l, 1), r.splice(l, 1);
  else {
    for (const a of o) a.splice(s, 1);
    i.splice(s, 1);
  }
  const c = [Math.min(l, o.length - 1), Math.min(s, i.length - 1)];
  return { patch: { tableCells: o, tableColWidths: i, tableRowHeights: r }, cell: c };
}
function ls(e, t, n) {
  const o = Gt(e).map((i) => [...i]);
  return o[t[0]] && (o[t[0]][t[1]] = n), { tableCells: o };
}
const gh = 2e6, Wo = 2e3, mh = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }, Ft = /* @__PURE__ */ new Map();
let ir = () => Promise.reject(new Error("no image reader"));
const Rn = /* @__PURE__ */ new Set();
function wh(e) {
  ir = e;
}
function ss(e) {
  return Rn.add(e), () => Rn.delete(e);
}
function rr() {
  for (const e of Rn) e();
}
function cs(e) {
  return new Promise((t, n) => {
    const o = new Image();
    o.onload = () => t({ url: e, width: o.naturalWidth, height: o.naturalHeight }), o.onerror = () => n(new Error("image decode failed")), o.src = e;
  });
}
function ro(e) {
  if (!e) return null;
  const t = Ft.get(e);
  return t && t !== "loading" && t !== "error" ? t : (t || (Ft.set(e, "loading"), ir(e).then((n) => cs(URL.createObjectURL(n))).then(
    (n) => Ft.set(e, n),
    (n) => {
      Ft.set(e, "error"), console.warn("[image] read failed:", n);
    }
  ).then(rr)), null);
}
function as(e) {
  return !!e && Ft.get(e) === "error";
}
function lr(e, t) {
  const n = e.image, o = ro(n == null ? void 0 : n.name);
  if (!n || !o || o.width > Wo || o.height > Wo) return null;
  const i = t.x + (n.dx ?? 0);
  return { left: i - n.cssWidth / 2, top: t.y - n.cssHeight / 2, right: i + n.cssWidth / 2, bottom: t.y + n.cssHeight / 2 };
}
function sr(e) {
  return [
    { x: e.left + 1, y: e.top + 1 },
    { x: e.right - 1, y: e.top + 1 },
    { x: e.left + 1, y: e.bottom - 1 },
    { x: e.right - 1, y: e.bottom - 1 }
  ];
}
const fs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
function hs(e, t, n, o) {
  const i = Math.min(Math.min(1, n / 4 / e), Math.min(1, o / 4 / t));
  return { cssWidth: Math.round(i * e), cssHeight: Math.round(i * t) };
}
function kh(e, t) {
  (!Ft.has(e) || Ft.get(e) === "error") && Ft.set(e, t), rr();
}
const cr = (e, t) => V(e, { id: "caption", text: t }), us = "Add text", ds = {
  text: "Text",
  note: "Add text",
  pin: "Note",
  comment: "Comment",
  "price-note": "Price note",
  signpost: "Signpost",
  callout: "Callout"
};
function xs(e, t) {
  const n = !!(e.text && e.text.length > 0);
  return { txt: n ? e.text : cr(t, ds[e.kind] ?? "Text"), faint: !n };
}
function ar(e, t, n, o, i) {
  const { txt: r, faint: l } = xs(e, i), s = t.fontSize ?? 14, c = Vt(r, s, !1, !1) + 16, a = s + 12, f = Math.round(180 * Math.atan2(o.y - n.y, o.x - n.x) / Math.PI);
  let h = o.x, d = o.y - a / 2;
  return f >= -135 && f <= -45 ? (h = o.x - c / 2, d = o.y - a) : f > -45 && f < 45 ? h = o.x : f >= 45 && f <= 135 ? (h = o.x - c / 2, d = o.y) : h = o.x - c, { txt: r, faint: l, fs: s, box: { left: h, top: d, width: c, height: a } };
}
function Pt(e, t) {
  return e.text ? { text: e.text, faint: !1 } : { text: cr(t, us), faint: !0 };
}
function fr(e, t, n) {
  const o = e.style, i = o.fontSize ?? 14, r = i / 6;
  return q({
    x: t.x,
    y: t.y,
    text: Pt(e, n).text,
    fs: i,
    bold: o.bold,
    italic: o.italic,
    vert: "top",
    horz: "left",
    padV: r,
    padH: r,
    wrapWidth: o.wordWrap ? o.wordWrapWidth ?? 200 : void 0,
    boxWidthFromWrap: !0
  });
}
function hr(e, t, n) {
  const i = e.style.fontSize ?? 16, r = Math.round(i / 1.3), l = q({ x: t.x, y: t.y, text: Pt(e, n).text, fs: i, vert: "bottom", horz: "left", padV: r, padH: 12 }), s = Math.min(l.box.width, i + 2 * r) / 2;
  return { l, r: s };
}
function ys(e, t, n, o, [i, r, l, s]) {
  return `M ${e + i} ${t} H ${e + n - r} A ${r} ${r} 0 0 1 ${e + n} ${t + r} V ${t + o - l} A ${l} ${l} 0 0 1 ${e + n - l} ${t + o} H ${e + s} A ${s} ${s} 0 0 1 ${e} ${t + o - s} V ${t + i} A ${i} ${i} 0 0 1 ${e + i} ${t} Z`;
}
const ps = "m12 30 .88-.77C20.25 22.73 24 17.07 24 12.09 24 5.04 18.54 0 12 0S0 5.04 0 12.1c0 4.97 3.75 10.64 11.12 17.13L12 30Zm0-13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z";
function ur(e, t, n, o) {
  const i = e.style, r = i.fontSize ?? 14, l = Math.min(236, n), s = pn(Pt(e, o).text, r, !!i.bold, !!i.italic, l - 24);
  let c = s.length * r + 24;
  s.length > 1 && (c += 5 * (s.length - 1));
  let a = Math.round(t.x - l / 2), f = Math.round(t.y - 30 - c - 13);
  const h = t.x < 24 || t.x + 24 > n;
  let d = h ? null : "top";
  return f < 10 ? f = t.y + 13 : h || (d = "bottom"), a < 10 ? a = 10 : a + l + 10 > n && (a = n - l - 10), { fs: r, width: l, height: c, left: a, top: f, lines: s, caret: d, marker: { left: t.x - 12, top: t.y - 30, right: t.x + 12, bottom: t.y } };
}
function Fo(e, t) {
  const { left: n, top: o, width: i, height: r, caret: l } = e, s = 4, c = t - 6, a = t + 6;
  let f = `M ${n} ${o + s} A ${s} ${s} 0 0 1 ${n + s} ${o}`;
  return l === "top" && (f += ` L ${c} ${o} L ${t} ${o - 10} L ${a} ${o}`), f += ` L ${n + i - s} ${o} A ${s} ${s} 0 0 1 ${n + i} ${o + s} L ${n + i} ${o + r - s} A ${s} ${s} 0 0 1 ${n + i - s} ${o + r}`, l === "bottom" && (f += ` L ${a} ${o + r} L ${t} ${o + r + 10} L ${c} ${o + r}`), f += ` L ${n + s} ${o + r} A ${s} ${s} 0 0 1 ${n} ${o + r - s} Z`, f;
}
function bs(e) {
  const t = (e == null ? void 0 : e.pipSize()) ?? 0.01;
  return Math.max(0, Math.min(8, Math.round(-Math.log10(t))));
}
function dr(e, t) {
  const n = bs(t), o = ee(e, n);
  return V(t, { id: "price", text: o, price: e, digits: n });
}
function xr(e, t, n) {
  const o = Vt(e, n, !0, !1) + 20, i = n + 10, r = t.x + 9, l = t.y - (i + 15);
  return { x: r, y: l, w: o, h: i, fs: n };
}
function gs(e) {
  const { x: t, y: n, w: o, h: i } = e, r = 3;
  return `M ${t + 12} ${n + i} L ${t - 9} ${n + i + 15} L ${t + 5} ${n + i} L ${t + r} ${n + i} A ${r} ${r} 0 0 1 ${t} ${n + i - r} L ${t} ${n + r} A ${r} ${r} 0 0 1 ${t + r} ${n} L ${t + o - r} ${n} A ${r} ${r} 0 0 1 ${t + o} ${n + r} L ${t + o} ${n + i - r} A ${r} ${r} 0 0 1 ${t + o - r} ${n + i} Z`;
}
function yr(e, t, n) {
  const o = e.style, i = o.fontSize ?? 14, r = o.wordWrap ? o.wordWrapWidth ?? 200 : void 0, l = pn(Pt(e, n).text, i, !!o.bold, !!o.italic, r), s = r ?? Math.max(0, ...l.map((u) => Vt(u, i, !!o.bold, !!o.italic))), c = i * l.length, a = s + 20, f = c + 20, h = t.x - a / 2, d = t.y - f / 2;
  return { fs: i, lines: l, textW: s, textH: c, x: h, y: d, w: a, h: f, wrap: r };
}
function ms(e, t, n) {
  const { x: o, y: i, w: r, h: l, textW: s, textH: c } = e, a = t.x - o, f = t.y - i, h = n.x - o, d = n.y - i;
  let u = 0;
  t.x > o + r ? u = 20 : t.x > o && (u = 10), t.y > i + l ? u += 2 : t.y > i && (u += 1);
  const x = s + 4 > 16, p = c + 4 > 16, y = (m, w) => `${o + m} ${i + w}`, b = (m, w) => `A 8 8 0 0 1 ${y(m, w)}`;
  let g = `M ${y(8, 0)}`;
  return u === 10 ? g += x ? ` L ${y(h - 8, 0)} L ${y(a, f)} L ${y(h + 8, 0)} L ${y(r - 8, 0)}` : ` L ${y(a, f)} L ${y(r - 8, 0)}` : g += ` L ${y(r - 8, 0)}`, g += u === 20 ? ` L ${y(a, f)} L ${y(r, 8)}` : ` ${b(r, 8)}`, u === 21 ? g += p ? ` L ${y(r, d - 8)} L ${y(a, f)} L ${y(r, d + 8)} L ${y(r, l - 8)}` : ` L ${y(a, f)} L ${y(r, l - 8)}` : g += ` L ${y(r, l - 8)}`, g += u === 22 ? ` L ${y(a, f)} L ${y(r - 8, l)}` : ` ${b(r - 8, l)}`, u === 12 ? g += x ? ` L ${y(h + 8, l)} L ${y(a, f)} L ${y(h - 8, l)} L ${y(8, l)}` : ` L ${y(a, f)} L ${y(8, l)}` : g += ` L ${y(8, l)}`, g += u === 2 ? ` L ${y(a, f)} L ${y(0, l - 8)}` : ` ${b(0, l - 8)}`, u === 1 ? g += p ? ` L ${y(0, d + 8)} L ${y(a, f)} L ${y(0, d - 8)} L ${y(0, 8)}` : ` L ${y(a, f)} L ${y(0, 8)}` : g += ` L ${y(0, 8)}`, g += u === 0 ? ` L ${y(a, f)} L ${y(8, 0)}` : ` ${b(8, 0)}`, g + " Z";
}
const qt = { pole: "#808080", labelBg: "#0f0f0f", labelBorder: "#2e2e2e", labelText: "#dbdbdb", plateBorder: "#0f0f0f" };
function pr(e, t) {
  const n = e.barAt(t.time);
  return n ? { high: n.high, low: n.low } : null;
}
function br(e, t, n) {
  const o = pr(e, t), i = e.priceToY(t.price);
  if (i == null) return 50;
  let r = 1, l = n / 2;
  o ? (r = t.price >= o.low ? 1 : -1, l = e.priceToY(r === 1 ? o.high : o.low) ?? l) : r = i <= n / 2 ? 1 : -1;
  const s = r === 1 ? l : n - l, c = Math.min(n, Math.abs(i - l));
  return s > 0 ? Math.max(0, Math.min(100, 100 * c / s)) * r : 50 * r;
}
function ws(e, t, n, o) {
  const i = Math.min(t, Math.max(0, o === 1 ? n : t - n));
  return n - o * Math.abs(i * e / 100);
}
function lo(e, t, n, o) {
  const i = e.style, r = i.signpostPosition ?? 50, l = r >= 0 ? 1 : -1, s = pr(n, e.points[0]), c = s ? n.priceToY(l === 1 ? s.high : s.low) : null, a = c != null, f = a ? c : o / 2, h = a ? f - l * 3 : o, d = i.fontSize ?? 12, u = (M) => q({
    x: t.x,
    y: M,
    text: Pt(e, n).text,
    fs: d,
    bold: i.bold,
    italic: i.italic,
    vert: l === 1 ? "top" : "bottom",
    horz: "center",
    padV: 6,
    padH: 8,
    wrapWidth: 134,
    lineSpacing: 3
  });
  let x = ws(r, o, f, l), p = u(x);
  const y = p.box.height, b = l === 1 ? Math.min(h - y, x) : Math.max(h + y, x);
  b !== x && (x = b, p = u(x));
  const g = i.showImage ? 80 : 0, m = x + (y + g) * l, w = x + (y + 10 + 35) * l, k = i.showImage ? [x + y * l, x + y * l + 10 * l] : null;
  return { l: p, anchor: { x: t.x, y: x }, poleStart: h, poleEnd: m, plateY: w, gap: k, n: l, x: t.x };
}
function Ho(e, t, n, o) {
  const i = t.yToPrice(o);
  return i == null ? null : br(t, { time: e.points[0].time, price: i }, n);
}
const Z = () => ({ hit: "body", background: !0 }), Zt = (e, t) => t && (e == null ? void 0 : e.hit) === "body" && e.background ? { hit: "body" } : e, rt = (e) => e.style.fillBackground !== !1;
function gn(e, t, n) {
  for (let o = 0; o < t.length; o++)
    if (z(e.x, e.y, t[o], t[(o + 1) % t.length]) <= n) return !0;
  return !1;
}
function Ut(e, t, n, o, i) {
  return Math.abs(e.y - t) <= i && e.x >= Math.min(n, o) - i && e.x <= Math.max(n, o) + i;
}
function me(e, t, n, o, i) {
  return Math.abs(e.x - t) <= i && e.y >= Math.min(n, o) - i && e.y <= Math.max(n, o) + i;
}
function ne(e, t, n, o, i) {
  return e.x >= Math.min(t, o) && e.x <= Math.max(t, o) && e.y >= Math.min(n, i) && e.y <= Math.max(n, i);
}
function gr(e, t, n, o, i) {
  return (e / (n + i)) ** 2 + (t / (o + i)) ** 2 > 1 ? !1 : !(n > i && o > i && (e / (n - i)) ** 2 + (t / (o - i)) ** 2 < 1);
}
const Nt = (e, t) => yt({ ...e, width: t ?? e.width });
function _o(e, t, n = {}) {
  const o = n.fills !== !1;
  let i = null;
  for (let r = e.length - 1; r >= 0; r--) {
    const l = t(e[r]);
    if (l) {
      if (l.hit === "body" && l.background) {
        o && (i ?? (i = { item: e[r], hit: l }));
        continue;
      }
      return { item: e[r], hit: l };
    }
  }
  return i;
}
function Lt(e, t) {
  return Kt(e, t.left, t.top, t.left + t.width, t.top + t.height);
}
function Kt(e, t, n, o, i) {
  const r = be();
  return e.x >= t - r && e.x <= o + r && e.y >= n - r && e.y <= i + r;
}
function P(e, t) {
  let n = -1, o = ut();
  for (let i = 0; i < e.length; i++) {
    const r = Math.hypot(e[i].x - t.x, e[i].y - t.y);
    r <= o && (n < 0 || r < o) && (n = i, o = r);
  }
  return n < 0 ? null : { hit: "handle", handleIndex: n };
}
function ks(e, t, n, o = O()) {
  const i = e[0];
  return Math.hypot(0.9 * n - t.x, i.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.y - i.y) <= o ? { hit: "body" } : null;
}
function Ms(e, t, n, o = O()) {
  const i = e[0];
  return Math.hypot(i.x - t.x, 0.9 * n - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.x - i.x) <= o ? { hit: "body" } : null;
}
function vs(e, t, n = O()) {
  const o = e[0];
  return Math.hypot(o.x - t.x, o.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.y - o.y) <= n || Math.abs(t.x - o.x) <= n ? { hit: "body" } : null;
}
function mr(e, t, n = O()) {
  const o = e[0];
  return Math.hypot(o.x - t.x, o.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : t.x >= o.x - ut() && Math.abs(t.y - o.y) <= n ? { hit: "body" } : null;
}
function Ls(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const l = e.style, s = yn(e, t, o, i);
  if (!s) return null;
  const c = [];
  for (const f of St(l, It)) {
    const h = s.yOf(f.coeff);
    if (Ut(n, h, s.left, s.right, Nt(l, pt(f, l)))) return { hit: "body" };
    c.push(h);
  }
  const a = l.fibTrendLine ?? qn;
  if (a.visible) {
    const f = e.kind === "trend-based-fib-extension" ? [[t[0], t[1]], [t[1], t[2]]] : [[t[0], t[1]]];
    for (const [h, d] of f) if (z(n.x, n.y, h, d) <= Nt(l, a.width)) return { hit: "body" };
  }
  return !rt(e) || c.length < 2 ? null : ne(n, s.left, Math.min(...c), s.right, Math.max(...c)) ? Z() : null;
}
function As(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const l = e.style, s = l.extendLeft ?? e.kind === "extended-line", c = l.extendRight ?? (e.kind === "ray" || e.kind === "extended-line"), [a, f] = t;
  let h = a, d = f;
  const u = f.x - a.x, x = f.y - a.y, p = Math.hypot(u, x);
  if (p > 1e-6) {
    const y = (o + i) * 2;
    c && (d = { x: f.x + u / p * y, y: f.y + x / p * y }), s && (h = { x: a.x - u / p * y, y: a.y - x / p * y });
  }
  return z(n.x, n.y, h, d) <= yt(l) ? { hit: "body" } : null;
}
function wr(e, t, n = O()) {
  const o = P(e, t);
  return o || (z(t.x, t.y, e[0], e[1]) <= n ? { hit: "body" } : null);
}
function Ts(e, t, n, o) {
  if (!e.points[0] || !e.points[1]) return null;
  const i = eo(e, t, o);
  if (!i) return null;
  const { anchors: r, yStop: l, yTarget: s } = i, [c, a] = t, f = P(r, n);
  if (f) return f;
  const h = Math.min(c.x, a.x), d = Math.max(c.x, a.x), u = yt(e.style);
  for (const x of [c.y, s, l]) if (Ut(n, x, h, d, u)) return { hit: "body" };
  return ne(n, h, s, h + Math.max(8, d - h), l) ? Z() : null;
}
function mn(e, t, n, o, i) {
  const r = t.x - e.x, l = t.y - e.y, s = Math.hypot(r, l) || 1;
  return [
    n ? { x: e.x - r / s * i, y: e.y - l / s * i } : e,
    o ? { x: t.x + r / s * i, y: t.y + l / s * i } : t
  ];
}
function so(e, t, n, o, i, r, l, s) {
  const c = n.x - t.x, a = n.y - t.y, f = c * o.y - a * o.x;
  if (Math.abs(f) < 1e-9) return !1;
  const h = e.x - t.x, d = e.y - t.y, u = (h * o.y - d * o.x) / f, x = (c * d - a * h) / f;
  return (l || u >= 0) && (s || u <= 1) && x >= Math.min(i, r) && x <= Math.max(i, r);
}
function Ss(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const l = Ei(e.kind, t);
  if (!l) return null;
  const s = e.style, c = (x) => he(x, l.dir, o), a = (o + i) * 2, f = Math.hypot(l.dir.x, l.dir.y) || 1, h = (x) => s.extendLines ? { x: x.x - l.dir.x / f * a, y: x.y - l.dir.y / f * a } : x, d = [
    [h(l.pivot), c(l.pivot)],
    [t[1], t[2]]
  ], u = (s.levels ?? Et).filter((x) => x.visible);
  for (const x of u)
    for (const p of [1, -1]) {
      const y = { x: l.mid.x + l.half.x * x.coeff * p, y: l.mid.y + l.half.y * x.coeff * p };
      d.push([h(y), c(y)]);
    }
  for (const [x, p] of d)
    if (z(n.x, n.y, x, p) <= O()) return { hit: "body" };
  if (s.fillBackground !== !1 && u.length > 0) {
    const x = Math.max(...u.map((y) => y.coeff)), p = { x: l.mid.x + l.dir.x, y: l.mid.y + l.dir.y };
    if (so(n, l.mid, p, l.half, -x, x, !!s.extendLines, !0)) return Z();
  }
  return null;
}
function Cs(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const [l, s] = t, c = (o + i) * 2, a = (e.style.levels ?? Vn).filter((f) => f.visible);
  for (const f of a) {
    const h = Bi(l, s, f.coeff), d = Math.hypot(h.x, h.y) || 1, u = { x: l.x + h.x / d * c, y: l.y + h.y / d * c };
    if (z(n.x, n.y, l, u) <= O()) return { hit: "body" };
  }
  return null;
}
function Ps(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const r = t[1].x - t[0].x, l = (e.style.levels ?? Zn).filter((s) => s.visible);
  for (const s of l)
    if (Math.abs(n.x - (t[0].x + r * s.coeff)) <= Math.max(o, (s.width ?? 1) / 2 + 2))
      return { hit: "body" };
  return z(n.x, n.y, t[0], t[1]) <= o ? { hit: "body" } : null;
}
function Bs(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const i = e.style, [r, l] = t;
  if (e.fmt !== 2) {
    const y = Math.hypot(l.x - r.x, l.y - r.y), b = Math.hypot(n.x - r.x, n.y - r.y), g = yt(i);
    return Pi.some((m) => Math.abs(b - y * m) <= g) ? { hit: "body" } : z(n.x, n.y, r, l) <= O() ? { hit: "body" } : null;
  }
  const s = (r.x + l.x) / 2, c = (r.y + l.y) / 2, a = Math.abs(l.x - r.x) / 2, f = Math.abs(l.y - r.y) / 2, h = n.x - s, d = n.y - c, u = (i.levels ?? Jn).filter((y) => y.visible);
  for (const y of u)
    if (gr(h, d, a * y.coeff, f * y.coeff, Nt(i, pt(y, i)))) return { hit: "body" };
  const x = i.fibTrendLine ?? qn;
  if (x.visible && z(n.x, n.y, r, l) <= Nt(i, x.width)) return { hit: "body" };
  if (!rt(e) || u.length === 0) return null;
  const p = Math.max(...u.map((y) => y.coeff));
  return a * p > 0 && f * p > 0 && (h / (a * p)) ** 2 + (d / (f * p)) ** 2 <= 1 ? Z() : null;
}
function Es(e, t, n, o, i, r) {
  const [l, s, c] = t, a = s.x - l.x === 0 ? 0 : (c.x - l.x) / (s.x - l.x), f = c.y - (l.y + (s.y - l.y) * a), h = { x: l.x, y: l.y + f }, d = { x: s.x, y: s.y + f }, u = { x: (l.x + s.x) / 2, y: (l.y + s.y) / 2 }, x = [l, s, h, d, { x: u.x, y: u.y + f }, u], p = P(x, n);
  if (p) return p;
  const y = e.style, b = (y.levels ?? dn).filter((m) => m.visible);
  if (b.length === 0) return null;
  const g = (i + r) * 2;
  for (const m of b) {
    const w = f * m.coeff, [k, M] = mn({ x: l.x, y: l.y + w }, { x: s.x, y: s.y + w }, !!y.extendLeft, !!y.extendRight, g);
    if (z(n.x, n.y, k, M) <= o) return { hit: "body" };
  }
  return y.fillBackground !== !1 && so(n, l, s, { x: 0, y: f }, b[0].coeff, b[b.length - 1].coeff, !!y.extendLeft, !!y.extendRight) ? Z() : null;
}
function Is(e, t, n, o, i, r) {
  const [l, s, c] = t, a = { x: s.x, y: c.y }, f = { x: l.x, y: c.y + (s.y - l.y) }, d = P([l, s, a, f], n);
  if (d) return d;
  const u = e.style, x = (i + r) * 2;
  for (const [p, y] of [[l, s], [f, a]]) {
    const [b, g] = mn(p, y, !!u.extendLeft, !!u.extendRight, x);
    if (z(n.x, n.y, b, g) <= o) return { hit: "body" };
  }
  return null;
}
function $s(e, t, n, o, i, r) {
  const l = P(t, n);
  if (l) return l;
  const [s, c, a] = t, f = e.style, h = (i + r) * 2;
  for (const [d, u] of [[s, c], [{ x: s.x, y: a.y }, { x: c.x, y: a.y }]]) {
    const [x, p] = mn(d, u, !!f.extendLeft, !!f.extendRight, h);
    if (z(n.x, n.y, x, p) <= o) return { hit: "body" };
  }
  return null;
}
function Rs(e, t, n, o, i, r) {
  const l = P(t, n);
  if (l) return l;
  const [s, c, a] = t;
  if (!a) return z(n.x, n.y, s, c) <= o ? { hit: "body" } : null;
  const f = e.style, h = { x: a.x - s.x, y: a.y - s.y }, d = (f.levels ?? It).filter((x) => x.visible).map((x) => x.coeff);
  if (d.length === 0) return null;
  const u = (i + r) * 2;
  for (const x of d) {
    const [p, y] = mn({ x: s.x + h.x * x, y: s.y + h.y * x }, { x: c.x + h.x * x, y: c.y + h.y * x }, !!f.extendLeft, !!f.extendRight, u);
    if (z(n.x, n.y, p, y) <= o) return { hit: "body" };
  }
  return f.fillBackground === !1 ? null : so(n, s, c, h, Math.min(...d), Math.max(...d), !!f.extendLeft, !!f.extendRight) ? Z() : null;
}
function zs(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return null;
  const c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), d = -Math.sin(h), u = Math.cos(h), x = Math.max(1, Math.abs((s.x - c) * d + (s.y - a) * u)), p = n.x - c, y = n.y - a, b = p * Math.cos(-h) - y * Math.sin(-h), g = p * Math.sin(-h) + y * Math.cos(-h);
  return (b / (f + o)) ** 2 + (g / (x + o)) ** 2 > 1 ? null : f > o && x > o && (b / (f - o)) ** 2 + (g / (x - o)) ** 2 < 1 ? rt(e) ? Z() : null : { hit: "body" };
}
function kr(e, t) {
  const [n, o, i, r] = at(e, t);
  return [
    { x: (n.x + o.x) / 2, y: n.y },
    { x: o.x, y: (o.y + i.y) / 2 },
    { x: (r.x + i.x) / 2, y: i.y },
    { x: n.x, y: (n.y + r.y) / 2 }
  ];
}
function Mr(e, t, n = !1) {
  const [o, i] = e, r = P(n ? [...at(o, i), ...kr(o, i)] : at(o, i), t);
  if (r) return r;
  const l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y);
  return t.x >= l - O() && t.x <= s + O() && t.y >= c - O() && t.y <= a + O() ? { hit: "body" } : null;
}
function Ds(e, t, n, o, i) {
  var y;
  const r = Mr(t, n, !0);
  if ((r == null ? void 0 : r.hit) === "handle") return r;
  const l = e.style, [s, c] = t, a = l.width ?? 1, f = l.extendLeft ? -a : Math.min(s.x, c.x), h = l.extendRight ? o + a : Math.max(s.x, c.x), d = Math.min(s.y, c.y), u = Math.max(s.y, c.y);
  if (gn(n, [{ x: f, y: d }, { x: h, y: d }, { x: h, y: u }, { x: f, y: u }], i)) return { hit: "body" };
  const p = (y = Ri(e, t, o)) == null ? void 0 : y.box;
  return p && Lt(n, p) ? { hit: "body" } : rt(e) && n.x >= f && n.x <= h && n.y >= d && n.y <= u ? Z() : null;
}
function Os(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l] = t, s = Math.hypot(l.x - r.x, l.y - r.y), c = Math.hypot(n.x - r.x, n.y - r.y);
  return Math.abs(c - s) <= o ? { hit: "body" } : c < s && rt(e) ? Z() : null;
}
function Ws(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l] = t, s = e.style.extendLeft ? 0 : Math.min(r.x, l.x), c = e.style.extendRight ? o : Math.max(r.x, l.x), a = yt(e.style);
  return Ut(n, r.y, s, c, a) || Ut(n, l.y, s, c, a) ? { hit: "body" } : me(n, Math.round((r.x + l.x) / 2), r.y, l.y, a) ? { hit: "body" } : rt(e) && ne(n, s, r.y, c, l.y) ? Z() : null;
}
function Fs(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l] = t, s = e.style.extendTop ? 0 : Math.min(r.y, l.y), c = e.style.extendBottom ? o : Math.max(r.y, l.y), a = yt(e.style);
  return me(n, r.x, s, c, a) || me(n, l.x, s, c, a) ? { hit: "body" } : Ut(n, Math.round((r.y + l.y) / 2), r.x, l.x, a) ? { hit: "body" } : rt(e) && ne(n, r.x, s, l.x, c) ? Z() : null;
}
function Hs(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const i = e.style, [r, l] = t, s = yt(i);
  return Ut(n, Math.round((r.y + l.y) / 2), r.x, l.x, s) || me(n, Math.round((r.x + l.x) / 2), r.y, l.y, s) ? { hit: "body" } : i.drawBorder && gn(n, at(r, l), Nt(i, i.borderWidth ?? 1)) ? { hit: "body" } : rt(e) && ne(n, r.x, r.y, l.x, l.y) ? Z() : null;
}
function _s(e, t, n, o) {
  const i = e.fmt === 2, r = yi(t, i), l = i ? [t[0], t[1], ...r] : t, s = P(l, n);
  return s || (gn(n, r, o) ? { hit: "body" } : rt(e) && ue(n.x, n.y, r) ? Z() : null);
}
function Ns(e, t, n, o) {
  const i = P(t, n);
  return i || (gn(n, t, o) ? { hit: "body" } : rt(e) && t.length >= 3 && ue(n.x, n.y, t) ? Z() : null);
}
function ye(e, t, n = O()) {
  for (let o = 1; o < e.length; o++)
    if (z(t.x, t.y, e[o - 1], e[o]) <= n)
      return { hit: "body" };
  return null;
}
function Ys(e, t, n, o, i = O()) {
  const r = P(t, n);
  if (r) return r;
  const l = Gi(e, t, o);
  if (!l) {
    const [s, c] = t;
    return Math.abs(n.x - s.x) <= i || Math.abs(n.x - c.x) <= i ? { hit: "body" } : z(n.x, n.y, s, c) <= i ? { hit: "body" } : null;
  }
  if (l.lineMode) {
    for (let s = 1; s < l.line.length; s++)
      if (z(n.x, n.y, l.line[s - 1], l.line[s]) <= i) return { hit: "body" };
    return null;
  }
  for (const s of l.bars)
    if (Math.abs(n.x - s.x) <= 1 + i && n.y >= s.top - i && n.y <= s.bottom + i) return { hit: "body" };
  return null;
}
function Us(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const i = t[0], r = Xl(Xi(e.kind) ?? "up", i);
  if (Kt(n, r.left, r.top, r.right, r.bottom)) return { hit: "body" };
  const l = ji(e, i);
  return l && Lt(n, l) ? { hit: "body" } : null;
}
function Vs(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const [l, s] = t, c = Vi(e, t, i, tn), a = Math.max(o, Math.abs(s.y - l.y) + Math.max(l.y, s.y)), f = [...c.h.map((u) => ({ x: s.x, y: u.y })), ...c.v.map((u) => ({ x: u.x, y: s.y }))];
  for (const u of f) {
    const x = In(l, u, o, a);
    if (z(n.x, n.y, l, x) <= O()) return { hit: "body" };
  }
  const h = { x: s.x, y: l.y }, d = { x: l.x, y: s.y };
  for (const [u, x] of [[l, h], [h, s], [s, d], [d, l]])
    if (z(n.x, n.y, u, x) <= O()) return { hit: "body" };
  return null;
}
function Gs(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return null;
  const c = { x: (l.x + s.x) / 2, y: (l.y + s.y) / 2 }, a = { x: (s.x - l.x) / 2, y: (s.y - l.y) / 2 }, f = o * 4, h = [c], d = (e.style.levels ?? Et).filter((u) => u.visible);
  for (const u of d)
    h.push({ x: c.x + a.x * u.coeff, y: c.y + a.y * u.coeff }), h.push({ x: c.x - a.x * u.coeff, y: c.y - a.y * u.coeff });
  for (const u of h) {
    const x = u.x - r.x, p = u.y - r.y, y = Math.hypot(x, p) || 1, b = { x: r.x + x / y * f, y: r.y + p / y * f };
    if (z(n.x, n.y, r, b) <= O()) return { hit: "body" };
  }
  return z(n.x, n.y, l, s) <= O() ? { hit: "body" } : null;
}
function Xs(e, t, n, o, i) {
  const r = P(t, n);
  if (r) return r;
  const [l, s, c] = t;
  if (z(n.x, n.y, l, s) <= o) return { hit: "body" };
  if (c && z(n.x, n.y, s, c) <= o) return { hit: "body" };
  const a = (e.style.levels ?? Xn).filter((f) => f.visible);
  for (const f of Ii(e, t, i, a))
    if (Math.abs(n.x - f.x) <= Math.max(o, (f.width ?? 1) / 2 + 2)) return { hit: "body" };
  return null;
}
function js(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const i = vi(e, t);
  if (!i) return null;
  const r = e.style;
  for (const u of Li(i, r.gannLevels ?? en)) {
    const x = Nt(r, u.width);
    if (me(n, u.x, i.start.y, i.end.y, x) || Ut(n, u.y, i.start.x, i.end.x, x)) return { hit: "body" };
  }
  for (const u of Ai(i, r.gannFans ?? nn))
    if (z(n.x, n.y, u.from, u.to) <= Nt(r, u.width)) return { hit: "body" };
  const l = Si(i), s = i.dx !== 0 ? Math.abs(i.dy / i.dx) : 1, c = n.x - i.start.x, a = n.y - i.start.y, f = Ti(i, r.gannArcs ?? on), h = (u) => n.x >= l.left - u && n.x <= l.right + u && n.y >= l.top - u && n.y <= l.bottom + u;
  for (const u of f) {
    const x = Nt(r, u.width);
    if (h(x) && gr(c, a, u.r, u.r * s, x)) return { hit: "body" };
  }
  if (!rt(e) || f.length === 0 || !h(0)) return null;
  const d = Math.max(...f.map((u) => u.r));
  return d > 0 && d * s > 0 && (c / d) ** 2 + (a / (d * s)) ** 2 <= 1 ? Z() : null;
}
function qs(e, t, n, o) {
  const i = P(at(t[0], t[1]), n);
  if (i) return i;
  const r = e.style, l = Ci(e, t, o), s = yt(r);
  if (l.h.some((f) => Ut(n, f.y, l.left, l.right, s))) return { hit: "body" };
  if (l.v.some((f) => me(n, f.x, l.top, l.bottom, s))) return { hit: "body" };
  if (l.fanLines.some(([f, h]) => z(n.x, n.y, f, h) <= s)) return { hit: "body" };
  const c = l.h.map((f) => f.y), a = l.v.map((f) => f.x);
  return r.fillBackground !== !1 && c.length >= 2 && ne(n, l.left, Math.min(...c), l.right, Math.max(...c)) || r.fillVertBackground !== !1 && a.length >= 2 && ne(n, Math.min(...a), l.top, Math.max(...a), l.bottom) ? Z() : null;
}
function Zs(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return z(n.x, n.y, r, l) <= o ? { hit: "body" } : null;
  const c = Math.hypot(l.x - r.x, l.y - r.y);
  if (c < 1e-6) return null;
  const a = Math.atan2(l.y - r.y, l.x - r.x), f = Math.atan2(s.y - r.y, s.x - r.x), h = { x: r.x + Math.cos(f) * c, y: r.y + Math.sin(f) * c };
  if (z(n.x, n.y, r, l) <= o || z(n.x, n.y, r, h) <= o) return { hit: "body" };
  let d = f - a;
  for (; d > Math.PI; ) d -= 2 * Math.PI;
  for (; d < -Math.PI; ) d += 2 * Math.PI;
  const u = Math.hypot(n.x - r.x, n.y - r.y);
  let x = Math.atan2(n.y - r.y, n.x - r.x) - a;
  for (; x > Math.PI; ) x -= 2 * Math.PI;
  for (; x < -Math.PI; ) x += 2 * Math.PI;
  return (d >= 0 ? x >= -0.05 && x <= d + 0.05 : x <= 0.05 && x >= d - 0.05) ? Math.abs(u - c) <= o ? { hit: "body" } : u < c && rt(e) ? Z() : null : null;
}
function Ks(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const [i, r, l] = t;
  if (!l) return null;
  const s = Math.hypot(r.x - i.x, r.y - i.y);
  if (s < 1e-6) return null;
  const c = Math.atan2(r.y - i.y, r.x - i.x), a = Math.atan2(l.y - i.y, l.x - i.x), f = { x: i.x + Math.cos(a) * s, y: i.y + Math.sin(a) * s };
  if (z(n.x, n.y, i, r) <= O()) return { hit: "body" };
  if (z(n.x, n.y, i, f) <= O()) return { hit: "body" };
  let h = a - c;
  for (; h > Math.PI; ) h -= 2 * Math.PI;
  for (; h < -Math.PI; ) h += 2 * Math.PI;
  const d = Math.hypot(n.x - i.x, n.y - i.y);
  let u = Math.atan2(n.y - i.y, n.x - i.x) - c;
  for (; u > Math.PI; ) u -= 2 * Math.PI;
  for (; u < -Math.PI; ) u += 2 * Math.PI;
  if (h >= 0 ? u >= -0.05 && u <= h + 0.05 : u <= 0.05 && u >= h - 0.05) {
    const p = (e.style.levels ?? Gn).filter((y) => y.visible);
    for (const y of p)
      if (Math.abs(d - s * y.coeff) <= O()) return { hit: "body" };
  }
  return null;
}
function Qs(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const [i, r] = t, l = Math.hypot(r.x - i.x, r.y - i.y);
  if (l < 1e-6) return null;
  const s = r.y >= i.y ? 1 : -1;
  if ((n.y - i.y) * s < -O()) return null;
  const c = Math.hypot(n.x - i.x, n.y - i.y), a = (e.style.levels ?? Qn).filter((f) => f.visible);
  for (const f of a)
    if (Math.abs(c - l * f.coeff) <= O()) return { hit: "body" };
  return null;
}
const Ee = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
function vr(e, t, n = !1) {
  const o = t.x - e.x, i = t.y - e.y, r = Math.hypot(o, i);
  if (r < 1e-6) return [];
  const l = Math.atan2(i, o), s = [], c = 50 * (Ee.length - 1);
  for (let a = 0; a <= c; a++) {
    const f = a / 50, h = Math.floor(f), d = Math.ceil(f);
    if (d >= Ee.length) break;
    const u = Math.pow(f - h, 1.15), x = (Ee[h] + (Ee[d] - Ee[h]) * u) * (r / 5), p = l + (n ? -1 : 1) * a * Math.PI / 100;
    s.push({ x: e.x + Math.cos(p) * x, y: e.y + Math.sin(p) * x });
  }
  return s;
}
function Lr(e, t, n) {
  const o = Math.abs(t.x - e.x);
  if (o < 1e-3) return [];
  const i = t.y - e.y, r = Math.max(1, o / 30), l = [];
  for (let s = 0; s <= n + r; s += r)
    l.push({ x: s, y: e.y + i / 2 - Math.cos((s - e.x) * Math.PI / o) * i / 2 });
  return l;
}
function zn(e, t = !1, n = !1) {
  const [o, i, r] = e, l = t ? -4 : 0, s = n ? 5 : 1, c = Math.ceil(32 * (s - l)), a = [];
  for (let f = 0; f <= c; f++) {
    const h = l + (s - l) * f / c, d = 1 - h;
    a.push({ x: d * d * o.x + 2 * d * h * i.x + h * h * r.x, y: d * d * o.y + 2 * d * h * i.y + h * h * r.y });
  }
  return a;
}
function Ar(e, t, n) {
  const o = t.x - e.x, i = t.y - e.y, r = Math.hypot(o, i);
  if (r < 1e-3) return null;
  const l = o / r, s = i / r, c = -s * (n.x - e.x) + l * (n.y - e.y), a = Math.abs(c);
  if (a < 1) return null;
  const f = c < 0 ? -1 : 1, h = 1 - Math.sqrt(3) / 2, d = a / (r * h), u = [];
  for (let x = 0; x <= 48; x++) {
    const p = 2 * Math.PI / 3 - x / 48 * (Math.PI / 3), y = r / 2 + r * Math.cos(p), b = f * d * r * (Math.sin(p) - Math.sqrt(3) / 2);
    u.push({ x: e.x + l * y - s * b, y: e.y + s * y + l * b });
  }
  return u;
}
function Dn(e, t = !1, n = !1) {
  const [o, i, r, l] = e, s = t ? -3 : 0, c = n ? 4 : 1, a = Math.ceil(32 * (c - s)), f = [];
  for (let h = 0; h <= a; h++) {
    const d = s + (c - s) * h / a, u = 1 - d;
    f.push({
      x: u * u * u * o.x + 3 * u * u * d * i.x + 3 * u * d * d * r.x + d * d * d * l.x,
      y: u * u * u * o.y + 3 * u * u * d * i.y + 3 * u * d * d * r.y + d * d * d * l.y
    });
  }
  return f;
}
const Js = /* @__PURE__ */ new Set([
  "triangle-pattern"
]);
function tc(e, t, n) {
  const o = P(t, n);
  if (o) return o;
  const i = yt(e.style);
  for (let r = 1; r < t.length; r++)
    if (z(n.x, n.y, t[r - 1], t[r]) <= i) return { hit: "body" };
  if (e.kind === "xabcd-pattern" || e.kind === "cypher-pattern")
    return rt(e) && (t.length >= 3 && ue(n.x, n.y, [t[0], t[1], t[2]]) || t.length >= 5 && ue(n.x, n.y, [t[2], t[3], t[4]])) ? Z() : null;
  if (Js.has(e.kind) && rt(e) && t.length >= 3 && ue(n.x, n.y, t))
    return Z();
  if (e.kind === "polyline" && e.closed === !0 && rt(e) && t.length >= 2) {
    if (z(n.x, n.y, t[t.length - 1], t[0]) <= i) return { hit: "body" };
    if (t.length >= 3 && ue(n.x, n.y, t)) return Z();
  }
  return null;
}
function ec(e, t, n, o) {
  const i = P(t, n);
  if (i) return i;
  for (const l of xi(e, t, o))
    if (Kt(n, l.cx - l.radius, l.cy - l.radius, l.cx + l.radius, l.cy + l.radius)) return { hit: "handle", handleIndex: l.index };
  if (e.style.showWave === !1) return null;
  const r = yt(e.style);
  for (let l = 1; l < t.length; l++)
    if (z(n.x, n.y, t[l - 1], t[l]) <= r) return { hit: "body" };
  return null;
}
function nc(e, t, n = O()) {
  if (e.length === 0) return null;
  const o = e.length - 1, i = P([e[0], e[o]], t);
  return (i == null ? void 0 : i.hit) === "handle" ? { hit: "handle", handleIndex: i.handleIndex === 0 ? 0 : o } : ye(e, t, n);
}
function Ie(e, t, n, o = O()) {
  const i = P(t, n);
  return i || ye(e, n, o);
}
function oc(e, t, n, o) {
  const i = P(e, t);
  if (i) return i;
  const [r, l] = e, s = l.x - r.x;
  if (Math.abs(s) < 1e-3) return null;
  for (let c = r.x; s > 0 ? c <= n + o : c >= -o; c += s)
    if (Math.abs(t.x - c) <= o) return { hit: "body" };
  return z(t.x, t.y, r, l) <= o ? { hit: "body" } : null;
}
function ic(e, t, n, o) {
  const i = P(e, t);
  if (i) return i;
  const [r, l] = e, s = Math.abs(l.x - r.x);
  if (s < 1e-3) return null;
  const c = r.y;
  if (t.y - c > o) return null;
  const a = s / 2, f = Math.min(r.x, l.x), h = Math.floor(-f / s) - 1, d = Math.ceil((n - f) / s) + 1;
  for (let u = h; u <= d; u++) {
    const x = f + u * s + a, p = Math.hypot(t.x - x, t.y - c);
    if (Math.abs(p - a) <= o) return { hit: "body" };
  }
  return null;
}
function rc(e, t, n, o) {
  var s;
  const i = P(t, n);
  if (i) return i;
  if (t[1] && z(n.x, n.y, t[0], t[1]) <= O()) return { hit: "body" };
  const r = (o == null ? void 0 : o.pipSize()) ?? 0.01, l = (s = $i(e, t, Math.max(0, Math.min(8, Math.round(-Math.log10(r)))), o)) == null ? void 0 : s.box;
  return l && Lt(n, l) ? { hit: "body" } : null;
}
function lc(e, t, n, o, i) {
  const r = Di(e, i, o), l = P(r ? r.anchors : t, n);
  if (l) return l;
  if (!r) return wr(t, n);
  const s = [r.center, r.upper, r.lower];
  for (const c of s)
    if (c && z(n.x, n.y, c[0], c[1]) <= O())
      return { hit: "body" };
  return null;
}
function sc(e, t, n, o) {
  if (Math.hypot(t[0].x - n.x, t[0].y - n.y) <= ut())
    return { hit: "handle", handleIndex: 0 };
  const i = Fi(e, o);
  if (i.line.length < 2) return mr(t, n);
  const r = ye(i.line, n);
  if (r) return r;
  for (const l of i.bands) {
    if (l.upper.length >= 2 && En(e.style, l.index, "upper").visible && ye(l.upper, n)) return { hit: "body" };
    if (l.lower.length >= 2 && En(e.style, l.index, "lower").visible && ye(l.lower, n)) return { hit: "body" };
  }
  return null;
}
function cc(e, t, n = O()) {
  const o = P(e, t);
  return o || ye(Hi(e[0], e[1]), t, n);
}
function ac(e, t) {
  const n = e[0];
  return Math.hypot(n.x - t.x, n.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : t.x >= n.x - O() && t.x <= n.x + 17 + O() && t.y >= n.y - 22 - O() && t.y <= n.y + O() ? { hit: "body" } : null;
}
function fc(e, t, n, o) {
  if (!e.ghost) return Mr(t, n);
  const i = P(t, n);
  if (i) return i;
  let r = O();
  if (o) {
    const l = o.priceToY(e.points[0].price), s = o.priceToY(e.points[0].price + e.ghost.amplitude);
    l != null && s != null && (r = Math.max(r, Math.abs(s - l)));
  }
  for (let l = 1; l < t.length; l++)
    if (z(n.x, n.y, t[l - 1], t[l]) <= r) return { hit: "body" };
  return null;
}
function hc(e, t, n, o, i, r, l = !1, s) {
  const c = () => pi(r, e, () => uc(e, t, n, o, i, r, l));
  return s == null ? c() : al(s, c);
}
function uc(e, t, n, o, i, r, l) {
  const s = yt(e.style);
  switch (e.kind) {
    case "horizontal-line":
      return ks(t, n, o, s);
    case "horizontal-ray":
      return mr(t, n, s);
    case "vertical-line":
      return Ms(t, n, i, s);
    case "cross-line":
      return vs(t, n, s);
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "arrow-mark-left":
    case "arrow-mark-right":
      return Us(e, t, n);
    case "font-icon":
      return bl(t, n);
    case "table": {
      const c = io(e, t[0]), a = P(or(c), n);
      if (a) return a;
      const f = ns(c, n, l);
      return f ? "edge" in f ? { hit: "handle", handleIndex: Ql(f.edge) } : { hit: "body", cell: f.cell } : null;
    }
    case "image": {
      const c = lr(e, t[0]);
      if (!c) return null;
      const a = P(sr(c), n);
      return a || (Kt(n, c.left, c.top, c.right, c.bottom) ? { hit: "body" } : null);
    }
    case "price-label": {
      const c = P(t, n);
      if (c) return c;
      const a = xr(dr(e.points[0].price, r), t[0], e.style.fontSize ?? 14);
      return Lt(n, { left: a.x, top: a.y, width: a.w, height: a.h }) ? { hit: "body" } : null;
    }
    case "flag-mark":
      return ac(t, n);
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "arrow":
    case "trend-angle":
      return As(e, t, n, o, i);
    case "arrow-marker":
      return wr(t, n, s);
    case "position-forecast":
      return cc(t, n, s);
    case "long-position":
    case "short-position":
      return Zt(Ts(e, t, n, r), l);
    case "bar-pattern":
      return Ys(e, t, n, r, s);
    case "ghost-feed":
      return fc(e, t, n, r);
    case "gann-box":
      return qs(e, t, n, r);
    case "gann-fan":
      return Cs(e, t, n, o, i);
    case "fib-time-zone":
      return Ps(e, t, n, s);
    case "fib-circles":
      return Bs(e, t, n);
    case "fib-speed-resistance-fan":
      return Vs(e, t, n, o, r);
    case "pitchfan":
      return Gs(e, t, n, o);
    case "fib-wedge":
      return Ks(e, t, n);
    case "trend-based-fib-time":
      return Xs(e, t, n, s, r);
    case "gann-square-fixed":
    case "gann-square":
      return js(e, t, n);
    case "sector":
      return Zs(e, t, n, s);
    case "fib-speed-resistance-arcs":
      return Qs(e, t, n);
    case "fib-spiral":
      return Ie(vr(t[0], t[1], !!e.style.counterclockwise), t, n, s);
    case "sine-line":
      return Ie(Lr(t[0], t[1], o), t, n, s);
    case "time-cycles":
      return ic(t, n, o, s);
    case "cyclic-lines":
      return oc(t, n, o, s);
    case "curve":
      return Ie(
        zn(t, !!e.style.extendLeft, !!e.style.extendRight),
        t,
        n,
        s
      );
    case "arc":
      return Ie(
        (t.length === 3 ? Ar(t[0], t[1], t[2]) : null) ?? [t[0], t[1]],
        t,
        n,
        s
      );
    case "double-curve":
      return Ie(
        Dn(t, !!e.style.extendLeft, !!e.style.extendRight),
        t,
        n,
        s
      );
    case "text": {
      const c = fr(e, t[0], r);
      if (l && e.style.wordWrap) {
        const a = P([t[0], { x: c.box.left + c.box.width, y: c.box.top + c.box.height / 2 }], n);
        if (a && a.hit === "handle" && a.handleIndex === 1) return a;
      }
      return Lt(n, c.box) ? { hit: "body" } : null;
    }
    case "comment": {
      const c = P(t, n);
      return c || (Lt(n, hr(e, t[0], r).l.box) ? { hit: "body" } : null);
    }
    case "pin": {
      const c = P(t, n);
      if (c) return c;
      const a = ur(e, t[0], o, r), f = a.marker;
      return Kt(n, f.left, f.top, f.right, f.bottom) ? { hit: "body" } : l && Lt(n, { left: a.left, top: a.top, width: a.width, height: a.height }) ? { hit: "body" } : null;
    }
    case "signpost": {
      if (!r) return null;
      const c = lo(e, t[0], r, i);
      return Math.hypot(c.anchor.x - n.x, c.anchor.y - n.y) <= ut() ? { hit: "handle", handleIndex: 0 } : z(n.x, n.y, { x: c.x, y: c.poleStart }, { x: c.x, y: c.poleEnd }) < 3 + be() ? { hit: "body" } : e.style.showImage && Math.hypot(n.x - c.x, n.y - c.plateY) <= 38 + be() ? { hit: "body" } : Lt(n, c.l.box) ? { hit: "body" } : null;
    }
    case "note": {
      const c = P(t, n);
      return c || (t[1] && z(n.x, n.y, t[0], t[1]) <= O() ? { hit: "body" } : t[1] && Lt(n, ar(e, e.style, t[0], t[1], r).box) ? { hit: "body" } : null);
    }
    case "price-note":
      return rc(e, t, n, r);
    case "callout": {
      const c = yr(e, t[1], r);
      return Math.hypot(t[0].x - n.x, t[0].y - n.y) <= ut() ? { hit: "handle", handleIndex: 0 } : l && c.wrap != null && Math.hypot(t[1].x + c.wrap / 2 + 10 - n.x, t[1].y - n.y) <= ut() ? { hit: "handle", handleIndex: 1 } : Lt(n, { left: c.x, top: c.y, width: c.w, height: c.h }) ? { hit: "body" } : null;
    }
    case "regression-trend":
      return lc(e, t, n, o, r);
    case "fixed-range-volume-profile": {
      const c = P(t, n);
      if (c) return c;
      const a = Ui(e, t, r);
      return a && Kt(n, a.left, a.top, a.right, a.bottom) ? { hit: "body" } : null;
    }
    case "anchored-volume-profile": {
      const c = P([t[0]], n);
      if (c) return c;
      const a = Yi(e, t, r);
      return a && Kt(n, a.left, a.top, a.right, a.bottom) ? { hit: "body" } : null;
    }
    case "anchored-vwap":
      return sc(e, t, n, r);
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
      return ec(e, t, n, l);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "polyline":
    case "path":
      return tc(e, t, n);
    case "brush":
    case "highlighter":
      return nc(t, n, s);
    case "parallel-channel":
      return Es(e, t, n, s, o, i);
    case "disjoint-channel":
      return Is(e, t, n, s, o, i);
    case "flat-top-bottom":
      return $s(e, t, n, s, o, i);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return Ss(e, t, n, o, i);
    case "fib-channel":
      return Rs(e, t, n, s, o, i);
    case "rotated-rectangle":
      return _s(e, t, n, s);
    case "trend-based-fib-extension":
    case "fib-retracement":
      return Ls(e, t, n, o, r);
    case "rectangle":
      return Zt(Ds(e, t, n, (r == null ? void 0 : r.timeAxis().width) || o, s), l);
    case "circle":
      return Zt(Os(e, t, n, s), l);
    case "ellipse":
      return Zt(zs(e, t, n, s), l);
    case "price-range":
      return Zt(Ws(e, t, n, o), l);
    case "date-range":
      return Zt(Fs(e, t, n, i), l);
    case "date-and-price-range":
      return Zt(Hs(e, t, n), l);
    case "triangle":
      return Ns(e, t, n, s);
  }
}
function dc(e) {
  const t = e.replace("#", ""), n = t.length === 3 ? t.split("").map((o) => o + o).join("") : t;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}
function dt(e) {
  if (/^rgba?\(/.test(e)) {
    const t = e.match(/[\d.]+/g);
    if (t && t.length >= 3)
      return { hex: ("#" + t.slice(0, 3).map((o) => Number(o).toString(16).padStart(2, "0")).join("")).toUpperCase(), opacity: t[3] != null ? Math.round(Number(t[3]) * 100) : 100 };
  }
  return { hex: (e || "#000000").toUpperCase(), opacity: 100 };
}
function $t(e, t) {
  if (t >= 100) return e;
  const [n, o, i] = dc(e);
  return `rgba(${n}, ${o}, ${i}, ${(t / 100).toFixed(2)})`;
}
function xc(e) {
  let t = 0, n = 0, o = 0;
  const i = e.match(/^#([0-9a-f]{6})/i);
  if (i) {
    const r = parseInt(i[1], 16);
    t = r >> 16, n = r >> 8 & 255, o = r & 255;
  } else {
    const r = e.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
    r && (t = +r[1], n = +r[2], o = +r[3]);
  }
  return 0.199 * t + 0.687 * n + 0.114 * o >= 150 ? "#000000" : "#ffffff";
}
const se = (e, t) => ({ ...e, back: t, color: xc(t) });
function yc(e, t, n) {
  const o = e.style, i = [], r = [];
  if ((e.kind === "vertical-line" || e.kind === "cross-line") && o.showTime && e.points[0] && r.push(se({ time: e.points[0].time }, dt(o.color).hex)), e.kind === "long-position" || e.kind === "short-position") {
    if (o.showPriceLabels !== !1) {
      const l = eo(e, t, n);
      if (l) {
        const s = e.points[0].price, c = e.kind === "long-position" ? 1 : -1;
        i.push(se({ price: s }, "#787b86"), se({ price: s + c * l.profit }, "#089981"), se({ price: s - c * l.stop }, "#f23645"));
      }
    }
    return { price: i, time: r };
  }
  if (e.kind === "anchored-vwap") {
    if (o.vwapPriceLabel !== !1) {
      const l = _l(e, n);
      l != null && i.push(se({ price: l }, dt(o.color).hex));
    }
    return { price: i, time: r };
  }
  if (o.showPriceLabels && e.kind !== "vertical-line")
    for (const l of e.points) i.push(se({ price: l.price }, dt(o.color).hex));
  return { price: i, time: r };
}
let vn = null, sn = null;
function Tr() {
  return vn || (vn = document.createElement("canvas").getContext("2d")), vn;
}
function ht(e, t) {
  const n = Tr();
  if (!n) return e.length * t * 0.6;
  sn ?? (sn = getComputedStyle(document.body).fontFamily);
  const o = `${t}px ${sn}`;
  return no(o, e, () => (n.font = o, n.measureText(e).width));
}
function pc(e, t) {
  const n = Tr();
  if (!n) return e.length * t * 0.65;
  sn ?? (sn = getComputedStyle(document.body).fontFamily);
  const o = `bold ${t}px ${sn}`;
  return no(o, e, () => (n.font = o, n.measureText(e).width));
}
function we(e, t) {
  return mi(e, t);
}
function co(e, t, n) {
  return n ? t - e : Math.round((t - e) / 86400) * 86400;
}
function ao(e) {
  const t = e < 0;
  let n = Math.abs(Math.round(e));
  const o = Math.floor(n / 86400);
  n -= o * 86400;
  const i = Math.floor(n / 3600);
  n -= i * 3600;
  const r = Math.floor(n / 60);
  n -= r * 60;
  const l = [[o, "d"], [i, "h"], [r, "m"], [n, "s"]].filter(([c]) => c);
  if (kl()) return l.map(([c, a], f) => `${wi(t && f === 0 ? -c : c, 0)}${a}`).join(" ");
  const s = l.map(([c, a]) => `${a === "d" ? bi(c) : c}${a}`).join(" ");
  return t ? `-${s}` : s;
}
function bc(e) {
  return ki(e);
}
function Fe(e) {
  return e.length % 2 === 1 && e[Math.floor(e.length / 2)].trim() !== "";
}
function Sr(e, t, n, o, i, r, l, s, c, a, f) {
  const h = Math.max(0, ...n.map((m) => Vt(m, o, a, f))) + 2 * l, d = n.length * i + 2 * r, u = c === "left" ? e.x : c === "right" ? e.x - h : e.x - h / 2, x = s === "bottom" ? e.y - d : s === "top" ? e.y : e.y - d / 2, p = t * Math.PI / 180, y = Math.cos(p), b = Math.sin(p), g = (m, w) => ({ x: (m - e.x) * y - (w - e.y) * b + e.x, y: (m - e.x) * b + (w - e.y) * y + e.y });
  return [g(u, x), g(u + h, x), g(u + h, x + d), g(u, x + d)];
}
function G(e, t, n, o) {
  return {
    t: "group",
    transform: e.rotate,
    inert: !0,
    items: e.lines.map((i, r) => ({
      t: "text",
      x: e.tx,
      y: e.y0 + r * e.lineStep,
      text: i,
      size: e.fs,
      anchor: e.anchor,
      baseline: "central",
      weight: n ? 700 : 400,
      fontStyle: o ? "italic" : "normal",
      fill: t,
      pre: !0
    }))
  };
}
function Cr(e, t, n, o, i, r) {
  const l = i.text ?? "";
  if (l === "") return null;
  const s = i.vertLabelsAlign ?? "bottom", c = i.horzLabelsAlign ?? "left", a = s === "middle";
  let f, h;
  s === "bottom" ? [f, h] = e.y < n.y ? [e, t] : [n, o] : s === "top" ? [f, h] = e.y > n.y ? [e, t] : [n, o] : [f, h] = [{ x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 }, { x: (t.x + o.x) / 2, y: (t.y + o.y) / 2 }];
  const d = f.x < h.x ? f : h, u = d === f ? h : f, x = c === "left" ? d : c === "right" ? u : { x: (d.x + u.x) / 2, y: (d.y + u.y) / 2 }, p = Math.atan((d.y - u.y) / (d.x - u.x)), y = Number.isNaN(p) ? 0 : p * 180 / Math.PI, b = i.fontSize ?? 14, g = b / 3, m = r ?? (a ? g : 0), w = l.split(`
`), k = Math.ceil(b), M = w.length * k + 2 * g, v = s === "bottom" ? x.y - M : s === "top" ? x.y : x.y - M / 2, L = c === "left" ? x.x + m : c === "right" ? x.x - m : x.x, A = c === "left" ? "start" : c === "right" ? "end" : "middle";
  return { u: x, angle: y, fs: b, lines: w, lineH: k, top: v + g, x: L, anchor: A, vert: s, horz: c, padV: g, padH: m };
}
function wn(e, t, n, o, i, r) {
  const l = Cr(e, t, n, o, i, r);
  return l ? [
    {
      t: "group",
      transform: `rotate(${l.angle} ${l.u.x} ${l.u.y})`,
      inert: !0,
      items: l.lines.map((s, c) => ({
        t: "text",
        x: l.x,
        y: l.top + c * l.lineH,
        text: s,
        size: l.fs,
        anchor: l.anchor,
        baseline: "hanging",
        weight: i.bold ? 700 : 400,
        fontStyle: i.italic ? "italic" : "normal",
        fill: i.textColor ?? i.color,
        pre: !0
      }))
    }
  ] : [];
}
function Pr(e, t, n, o, i, r, l) {
  const s = Cr(e, t, n, o, i, r);
  return !s || s.vert !== "middle" || !l && !Fe(s.lines) ? null : Sr(s.u, s.angle, s.lines, s.fs, s.lineH, s.padV, s.padH, s.vert, s.horz, !!i.bold, !!i.italic);
}
const ie = {
  rectangle: [4, 5, 6, 7],
  // edge midpoints
  disjointChannel: [2],
  // offset-edge end at p1.x
  parallelChannel: [4, 5],
  // the two middle anchors
  position: [1, 2, 3],
  // close point, stop, target
  single: [0]
  // horizontal line, vertical line, signpost pole
}, gc = 50, mc = {
  price: "M3 2h11v1H3V2Zm5.5 1.8.35.35 2 2 .36.35-.71.7-.35-.35L9 5.71v6.58l1.15-1.14.35-.36.7.71-.35.35-2 2-.35.36-.35-.36-2-2-.36-.35.71-.7.35.35L8 12.29V5.71L6.85 6.85l-.35.36-.7-.71.35-.35 2-2 .35-.36ZM3.5 16H3v-1h11v1H3.5Z",
  bars: "M2 3v2H1v9h1v2h1v-2h1V5H3V3H2Zm6.2 4.5-.35.35L6.71 9h4.58l-1.14-1.15-.36-.35.71-.7.35.35 2 2 .36.35-.36.35-2 2-.35.36-.7-.71.35-.35L11.29 10H6.71l1.14 1.15.36.35-.71.7-.35-.35-2-2-.36-.35.36-.35 2-2 .35-.36.7.71ZM3 6H2v7h1V6Zm12-2.5V3h1v2h1v9h-1v2h-1v-2h-1V5h1V3.5ZM15 6h1v7h-1V6Z",
  angle: "M8.55 2.78 2.7 15H15v-1h-4.01a6.2 6.2 0 0 0-1.36-3.95 7.94 7.94 0 0 0-2.57-1.83l2.4-5-.91-.44ZM6.63 9.12 4.29 14H10a5.18 5.18 0 0 0-1.12-3.3 6.93 6.93 0 0 0-2.24-1.58Z"
};
function Br(e, t, n, o, i, r) {
  const l = e.points[0], s = e.points[1];
  if (!l || !s) return [];
  const c = [], a = (p, y, b) => c.push({ icon: p, text: V(i, { id: "stats-row", text: y, row: c.length, parts: b }) }), f = s.price - l.price, h = (i == null ? void 0 : i.pipSize()) ?? 0.01, d = Math.max(0, Math.min(8, Math.round(-Math.log10(h))));
  if (o.showPriceRange || o.showPercentPriceRange || o.showPipsPriceRange) {
    const p = [], y = l.price !== 0 ? f / Math.abs(l.price) * 100 : null;
    if (o.showPriceRange || o.showPercentPriceRange) {
      const w = [];
      if (o.showPriceRange && w.push(we(f, d)), o.showPercentPriceRange) {
        const k = y != null ? Me(y, 2) : "";
        k && w.push(o.showPriceRange ? `(${k})` : k);
      }
      p.push(w.join(" "));
    }
    const b = Math.round(f / h);
    o.showPipsPriceRange && p.push(we(b, 0));
    const g = p.join(", "), m = Tt(i, { id: "price-range", text: g, change: f, percent: y, pips: b, digits: d, price0: l.price, price1: s.price });
    a("price", m.text, [m]);
  }
  const u = r && !!o.showDateTimeRange, x = r && !!o.showDistance;
  if (o.showBarsRange || u || x) {
    const p = [];
    if (o.showBarsRange) {
      const y = i ? i.timeToBarIndex(l.time) : null, b = i ? i.timeToBarIndex(s.time) : null, g = y != null && b != null ? b - y : 0, m = `${nt(g)} bars`;
      p.push({ kind: "bars", part: Tt(i, { id: "bars-range", text: m, bars: g }) });
    }
    if (u) {
      const y = H(l.time), b = H(s.time), g = y != null && b != null ? co(y, b, (i == null ? void 0 : i.timeInfo().intraday) ?? !0) : null;
      if (g != null) {
        const m = ao(g);
        (m || i != null && i.formatLabel) && p.push({ kind: "span", part: Tt(i, { id: "time-span", text: m, seconds: g }) });
      }
    }
    if (x) {
      const y = Math.round(Math.hypot(n.x - t.x, n.y - t.y)), b = `distance: ${nt(y)} px`;
      p.push({ kind: "dist", part: Tt(i, { id: "distance", text: b, distancePx: y }) });
    }
    if (p.length) {
      const y = p.map((b) => b.part);
      if (p.every((b) => b.part.text === "")) a("bars", "", y);
      else {
        let b = "";
        for (const { kind: g, part: m } of p)
          m.text && (g === "bars" ? b += m.text : g === "span" ? b += p.some((w) => w.kind === "bars") ? ` (${m.text})` : m.text : b += (b ? ", " : "") + m.text);
        b && a("bars", b, y);
      }
    }
  }
  if (r && o.showAngle && Math.hypot(n.x - t.x, n.y - t.y) > 0) {
    const p = Math.atan2(-(n.y - t.y), n.x - t.x) * 180 / Math.PI, y = `${nt(Math.round(p * 100) / 100)}º`, b = Tt(i, { id: "angle", text: y, degrees: p });
    a("angle", b.text, [b]);
  }
  return c;
}
function Er(e, t, n, o, i, r) {
  const l = t.x - e.x, s = t.y - e.y;
  let c = 0, a = 1;
  const f = (h, d) => {
    if (h === 0) return d >= 0;
    const u = d / h;
    if (h < 0) {
      if (u > a) return !1;
      u > c && (c = u);
    } else {
      if (u < c) return !1;
      u < a && (a = u);
    }
    return !0;
  };
  return f(-l, e.x - n) && f(l, n + i - e.x) && f(-s, e.y - o) && f(s, o + r - e.y) && c <= a;
}
function wc(e, t, n, o) {
  return e.x === t.x && e.y === t.y ? e.x >= 0 && e.x <= n && e.y >= 0 && e.y <= o : Er(e, t, 0, 0, n, o);
}
function Ir(e, t, n, o, i, r, l) {
  if (!i || n.length === 0) return [];
  const s = o === 3;
  if (s && !wc(e, t, r, l)) return [];
  const c = 12, a = 18, f = 8, h = 12, d = n.map((L) => ht(L.text, c));
  let x = (d.length ? Math.max(...d) : 0) + h * 2 + a + h;
  Math.round(x) % 2 !== 0 && (x = Math.round(x) + 1);
  const p = a * n.length + f * (n.length - 1) + h * 2, y = { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 }, b = o === 0 ? e : o === 2 ? t : y, g = t.y < e.y && t.x < e.x || t.y > e.y && t.x > e.x;
  let m = b.x + 12, w = g ? b.y - 12 - p : b.y + 12;
  s && (e.x !== t.x || e.y !== t.y) && (m < 0 ? m = 0 : m + x > r && (m = r - x), w < 0 ? w = 0 : w + p > l && (w = l - p), Er(e, t, m, w, x, p) && (w = g ? y.y + 12 : y.y - 12 - p, m = Math.min(y.x, r) - x));
  const k = Math.floor(m), M = Math.floor(w), v = [{ t: "rect", x: k, y: M, w: x, h: p, rx: 4, ry: 4, fill: "#464646", fillOpacity: 230 / 255 }];
  return n.forEach((L, A) => {
    const C = M + h + A * (a + f);
    v.push({ t: "path", d: mc[L.icon], transform: `translate(${k + h}, ${C})`, fill: "#F9F9F9", fillRule: "evenodd" }), v.push({ t: "text", x: k + h + a + h, y: C + a / 2, text: L.text, size: c, fill: "#FFFFFF", baseline: "central" });
  }), [{ t: "group", inert: !0, items: v }];
}
function kn(e, t, n) {
  const o = Math.hypot(t.x - e.x, t.y - e.y) || 1, i = (t.x - e.x) / o, r = (t.y - e.y) / o, l = 5 * n, s = t.x - i * l, c = t.y - r * l;
  return `M ${s - r * l} ${c + i * l} L ${t.x} ${t.y} L ${s + r * l} ${c - i * l}`;
}
function Ht(e, t, n) {
  return Math.hypot(t.x - e.x, t.y - e.y) < 1 ? [] : [{
    t: "path",
    d: kn(e, t, n.width),
    fill: "none",
    stroke: n.color,
    strokeWidth: n.width,
    dash: $(n),
    join: "round",
    cap: (n.lineStyle ?? "solid") === "solid" ? "round" : "butt",
    inert: !0
  }];
}
function $r(e) {
  return { ...e, horzLabelsAlign: e.horzLabelsAlign ?? "center", vertLabelsAlign: e.vertLabelsAlign ?? "bottom" };
}
function fo(e, t, n) {
  return Pr(e, t, e, t, $r(n), (n.fontSize ?? 14) / 3, !1);
}
function ve(e, t) {
  return t && t.length ? { items: [{ t: "clip", name: e, polys: [t] }], clip: e } : { items: [], clip: void 0 };
}
function ho(e, t, n, o, i, r, l, s, c) {
  if (!e.points[0] || !e.points[1]) return [];
  const a = Br(e, t, n, o, l, !0), f = o.statsPosition ?? (e.kind === "info-line" ? 1 : 2), h = s || !!o.showStats, d = [{
    t: "group",
    clip: c,
    items: [...o.leftEnd === 1 ? Ht(n, t, o) : [], ...o.rightEnd === 1 ? Ht(t, n, o) : []]
  }];
  return o.showMiddlePoint && s && d.push({ t: "anchors", pts: [{ x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 }] }), d.push(...wn(t, n, t, n, $r(o), (o.fontSize ?? 14) / 3)), d.push(...Ir(t, n, a, f, h, i, r)), d;
}
function kc(e, t, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center";
  return q({
    x: o === "left" ? 3 : o === "right" ? t : t / 2,
    y: e,
    text: n.text,
    fs: n.fontSize ?? 12,
    bold: n.bold,
    italic: n.italic,
    vert: n.vertLabelsAlign ?? "middle",
    horz: o,
    offsetX: o === "right" ? 3 : 0
  });
}
function Mc(e, t, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center", i = { y: e.y, text: n.text, fs: n.fontSize ?? 12, bold: n.bold, italic: n.italic, vert: n.vertLabelsAlign ?? "top", horz: o };
  if (o === "right") {
    const r = q({ ...i, x: 0 }).box.width;
    return e.x + r + 3 >= t ? q({ ...i, x: e.x + r + 3 }) : q({ ...i, x: t, offsetX: 3 });
  }
  return q({ ...i, x: o === "center" ? (e.x + t) / 2 : e.x });
}
function uo(e, t) {
  return e && t === "middle" && Fe(e.lines) ? e.poly : null;
}
const Rt = (e, t) => ({ t: "hit", a: e, b: t, width: 12 }), Rr = (e) => (e.lineStyle ?? "solid") === "solid" ? "round" : "butt";
function vc(e, t, n, o) {
  const i = e[0], r = kc(i.y, n, o), l = ve("cut", uo(r, o.vertLabelsAlign ?? "middle"));
  return [
    Rt({ x: 0, y: i.y }, { x: n, y: i.y }),
    ...l.items,
    { t: "line", a: { x: 0, y: i.y }, b: { x: n, y: i.y }, stroke: o.color, strokeWidth: o.width, dash: $(o), clip: l.clip },
    ...r ? [G(r, o.textColor ?? o.color, o.bold, o.italic)] : [],
    // Horizontal line: the anchor sits at 90% of the pane width.
    ...t ? [{ t: "anchors", pts: [{ x: 0.9 * n, y: i.y }], squares: ie.single }] : []
  ];
}
function Lc(e, t, n, o) {
  var h;
  const i = e[0], r = o.vertLabelsAlign ?? "middle", l = o.horzLabelsAlign ?? "center", s = o.textOrientation === "horizontal", c = r === "top" ? n : r === "middle" ? n / 2 : 0, a = o.text ? q(s ? {
    x: i.x,
    y: c,
    text: o.text,
    fs: o.fontSize ?? 14,
    bold: o.bold,
    italic: o.italic,
    horz: l === "left" ? "right" : l === "right" ? "left" : "center",
    vert: r === "top" ? "bottom" : r === "bottom" ? "top" : "middle",
    offsetX: 5
  } : {
    x: i.x,
    y: c,
    text: o.text,
    fs: o.fontSize ?? 14,
    bold: o.bold,
    italic: o.italic,
    horz: r === "top" ? "left" : r === "middle" ? "center" : "right",
    vert: l === "left" ? "bottom" : l === "right" ? "top" : "middle",
    angle: -Math.PI / 2
  }) : null, f = ve("cut", s ? a && ((h = o.text) != null && h.trim()) ? a.poly : null : uo(a, r));
  return [
    Rt({ x: i.x, y: 0 }, { x: i.x, y: n }),
    ...f.items,
    { t: "line", a: { x: i.x, y: 0 }, b: { x: i.x, y: n }, stroke: o.color, strokeWidth: o.width, dash: $(o), clip: f.clip },
    ...a ? [G(a, o.textColor ?? o.color, o.bold, o.italic)] : [],
    // Vertical line: the anchor sits at 90% of the pane height.
    ...t ? [{ t: "anchors", pts: [{ x: i.x, y: 0.9 * n }], squares: ie.single }] : []
  ];
}
function Ac(e, t, n, o, i) {
  const r = e[0], l = $(i);
  return [
    Rt({ x: 0, y: r.y }, { x: n, y: r.y }),
    Rt({ x: r.x, y: 0 }, { x: r.x, y: o }),
    { t: "line", a: { x: 0, y: r.y }, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: l },
    { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: o }, stroke: i.color, strokeWidth: i.width, dash: l },
    ...t ? [{ t: "anchors", pts: [r] }] : []
  ];
}
function No(e, t, n, o, i, r, l, s) {
  const [c, a] = t, f = ve("cut", fo(c, a, r));
  return [
    Rt(c, a),
    ...f.items,
    { t: "line", a: c, b: a, stroke: r.color, strokeWidth: r.width, dash: $(r), cap: Rr(r), clip: f.clip },
    ...ho(e, c, a, r, o, i, l, s, f.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function je(e, t, n, o, i, r, l, s, c, a) {
  const [f, h] = t, d = h.x - f.x, u = h.y - f.y, x = Math.hypot(d, u) || 1, p = d / x, y = u / x, b = (o + i) * 2, g = l ? { x: f.x - p * b, y: f.y - y * b } : f, m = s ? { x: h.x + p * b, y: h.y + y * b } : h, w = ve("cut", fo(f, h, r));
  return [
    Rt(f, h),
    ...w.items,
    { t: "line", a: g, b: m, stroke: r.color, strokeWidth: r.width, dash: $(r), clip: w.clip },
    ...ho(e, f, h, r, o, i, c, a, w.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function Tc(e, t, n, o) {
  const i = e[0], r = Mc(i, n, o), l = ve("cut", uo(r, o.vertLabelsAlign ?? "top"));
  return [
    Rt(i, { x: n, y: i.y }),
    ...l.items,
    { t: "line", a: i, b: { x: n, y: i.y }, stroke: o.color, strokeWidth: o.width, dash: $(o), clip: l.clip },
    ...r ? [G(r, o.textColor ?? o.color, o.bold, o.italic)] : [],
    ...t ? [{ t: "anchors", pts: [i] }] : []
  ];
}
function Sc(e, t, n, o, i, r, l, s) {
  if (e.kind !== "info-line") return [];
  const [c, a] = t, f = ve("cut", fo(c, a, r)), h = Math.hypot(a.x - c.x, a.y - c.y) || 1, d = (o + i) * 2, u = (a.x - c.x) / h, x = (a.y - c.y) / h, p = r.extendLeft ? { x: c.x - u * d, y: c.y - x * d } : c, y = r.extendRight ? { x: a.x + u * d, y: a.y + x * d } : a;
  return [
    Rt(c, a),
    ...f.items,
    { t: "line", a: p, b: y, stroke: r.color, strokeWidth: r.width, dash: $(r), cap: "round", clip: f.clip },
    ...ho(e, c, a, r, o, i, l, s, f.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function Cc(e, t, n, o, i, r, l, s) {
  const [c, a] = t, f = a.x - c.x, h = a.y - c.y, d = r.angle ?? Math.atan2(-h, f) * 180 / Math.PI, u = d * Math.PI / 180, x = gc, p = { x: c.x + x * Math.cos(u), y: c.y - x * Math.sin(u) }, y = `M ${c.x} ${c.y} L ${c.x + x} ${c.y} A ${x} ${x} 0 ${Math.abs(u) > Math.PI ? 1 : 0} ${u > 0 ? 0 : 1} ${p.x} ${p.y}`, b = r.fontSize ?? 12, g = Math.hypot(f, h) || 1, m = (o + i) * 2, w = r.extendLeft ? { x: c.x - f / g * m, y: c.y - h / g * m } : c, k = r.extendRight ? { x: a.x + f / g * m, y: a.y + h / g * m } : a;
  return [
    Rt(c, a),
    { t: "line", a: w, b: k, stroke: r.color, strokeWidth: r.width, dash: $(r), cap: Rr(r) },
    ...r.showMiddlePoint && s ? [{ t: "anchors", pts: [{ x: (c.x + a.x) / 2, y: (c.y + a.y) / 2 }] }] : [],
    { t: "path", d: y, fill: "none", stroke: r.color, strokeWidth: 1, dash: "1 2", inert: !0 },
    {
      t: "text",
      x: c.x + x + 5 + b / 3,
      y: c.y,
      text: `${nt(Math.round(d * 100) / 100)}º`,
      size: b,
      anchor: "start",
      baseline: "central",
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: r.color,
      inert: !0
    },
    // Price / bars stats (factory off) at the second point (`statsPosition`
    // 2), on hover / selection / always.
    ...Ir(c, a, Br(e, c, a, r, l, !1), r.statsPosition ?? 2, s || !!r.showStats, o, i),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function Pc(e) {
  const [t, n, o] = e, i = n.x - t.x === 0 ? 0 : (o.x - t.x) / (n.x - t.x), r = o.y - (t.y + (n.y - t.y) * i), l = { x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 };
  return {
    anchors: [t, n, { x: t.x, y: t.y + r }, { x: n.x, y: n.y + r }, { x: l.x, y: l.y + r }, l],
    dy: r
  };
}
function Bc(e) {
  const [t, n, o] = e, i = { x: n.x, y: o.y }, r = { x: t.x, y: o.y + (n.y - t.y) };
  return { anchors: [t, n, i, r], P: i, A: r };
}
function Ec(e, t, n, o, i) {
  const r = (i.vertLabelsAlign ?? "bottom") === "middle", l = r ? 0 : o.length > 0 ? o[0].coeff : 0, s = r ? 1 : o.length > 0 ? o[o.length - 1].coeff : 0;
  return { e: { x: e.x, y: e.y + n * l }, t: { x: t.x, y: t.y + n * l }, i: { x: e.x, y: e.y + n * s }, n: { x: t.x, y: t.y + n * s } };
}
function Ic(e, t, n, o, i) {
  const [r, l] = e, { anchors: s, dy: c } = Pc(e), a = (n.levels ?? dn).filter((g) => g.visible), f = (o + i) * 2, h = (g) => ln({ x: r.x, y: r.y + c * g }, { x: l.x, y: l.y + c * g }, !!n.extendLeft, !!n.extendRight, f), d = J(n), u = n.backgroundColor ?? n.color, x = Ec(r, l, c, a, n), p = Pr(x.e, x.t, x.i, x.n, n, void 0, !0), y = p && p.length ? "cut" : void 0, b = [];
  y && b.push({ t: "clip", name: y, polys: [p] }), a.slice(1).forEach((g, m) => {
    const w = h(a[m].coeff), k = h(g.coeff);
    b.push({ t: "polygon", pts: [w.l, w.r, k.r, k.l], fill: u, fillOpacity: d, stroke: "transparent" });
  });
  for (const g of a) {
    const m = h(g.coeff);
    b.push({ t: "hit", a: m.l, b: m.r, width: 12 }), b.push({ t: "line", a: m.l, b: m.r, stroke: g.color, strokeWidth: pt(g, n), dash: Ct(g, n), clip: y });
  }
  return b.push(...wn(x.e, x.t, x.i, x.n, n)), t && b.push({ t: "anchors", pts: s, squares: ie.parallelChannel }), b;
}
function Yo(e, t, n, o, i) {
  const r = (s, c, a) => q({ x: s.x, y: s.y, text: a, fs: i.priceLabelFontSize ?? 12, bold: i.priceLabelBold, italic: i.priceLabelItalic, vert: "middle", horz: s.x > c.x ? "left" : "right", offsetX: 6, padH: 0, padV: 0 }), l = i.priceLabelTextColor ?? i.color;
  return [
    G(r(e, t, n), l, i.priceLabelBold, i.priceLabelItalic),
    G(r(t, e, o), l, i.priceLabelBold, i.priceLabelItalic)
  ];
}
function zr(e, t, n, o, i, r, l, s, c, a, f) {
  var m, w;
  const h = (c + a) * 2, d = ln(t, n, !!s.extendLeft, !!s.extendRight, h), u = ln(o, i, !!s.extendLeft, !!s.extendRight, h), x = $(s), p = (s.lineStyle ?? "solid") === "solid" ? "round" : "butt", y = Math.max(0, Math.min(8, Math.round(-Math.log10((f == null ? void 0 : f.pipSize()) ?? 0.01)))), b = (k) => V(f, { id: "price", text: ee(k, y), price: k, digits: y }), g = [];
  return s.fillBackground !== !1 && g.push({ t: "polygon", pts: [d.l, d.r, u.r, u.l], fill: s.backgroundColor ?? s.color, fillOpacity: J(s), stroke: "transparent" }), g.push(
    { t: "hit", a: t, b: n, width: 12 },
    { t: "hit", a: o, b: i, width: 12 },
    { t: "line", a: d.l, b: d.r, stroke: s.color, strokeWidth: s.width, dash: x, cap: p },
    { t: "line", a: u.l, b: u.r, stroke: s.color, strokeWidth: s.width, dash: x, cap: p }
  ), s.leftEnd === 1 && g.push(...Ht(n, t, s), ...Ht(i, o, s)), s.rightEnd === 1 && g.push(...Ht(t, n, s), ...Ht(o, i, s)), s.showPrices && (g.push(...Yo(t, n, b(((m = e.points[0]) == null ? void 0 : m.price) ?? 0), b(((w = e.points[1]) == null ? void 0 : w.price) ?? 0), s)), g.push(...Yo(i, o, b(r), b(l), s))), g;
}
function $c(e, t, n, o, i, r, l) {
  var u, x;
  const [s, c] = t, { anchors: a, P: f, A: h } = Bc(t), d = ((u = e.points[2]) == null ? void 0 : u.price) ?? e.points[0].price;
  return [
    ...zr(e, s, c, h, f, d, d + ((((x = e.points[1]) == null ? void 0 : x.price) ?? 0) - e.points[0].price), o, i, r, l),
    ...wn(s, c, h, f, o),
    ...n ? [{ t: "anchors", pts: a, squares: ie.disjointChannel }] : []
  ];
}
function Rc(e, t, n, o, i, r, l) {
  var u;
  const [s, c, a] = t, f = { x: s.x, y: a.y }, h = { x: c.x, y: a.y }, d = ((u = e.points[2]) == null ? void 0 : u.price) ?? e.points[0].price;
  return [
    ...zr(e, s, c, f, h, d, d, o, i, r, l),
    ...wn(s, c, f, h, o),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function xo(e, t) {
  return t ? Me(100 * e, 2, !1) : nt(Math.round(e * 1e4) / 1e4);
}
function zc(e, t, n, o, i, r, l, s) {
  let c = "";
  return i && (c += xo(e, t)), r && n != null && (c += ` (${ee(n, o)})`), c && V(l, {
    id: "fib-level",
    text: c,
    coeff: e,
    price: r ? n : null,
    digits: o
  });
}
function cn(e) {
  if (!e.text) return null;
  let t, n;
  return e.horz === "left" ? (t = e.extendLeft ? 0 : e.left, n = e.extendLeft ? "left" : "right") : e.horz === "right" ? (t = e.extendRight ? e.paneW : e.right, n = e.extendRight ? "right" : "left") : (t = ((e.extendLeft ? 0 : e.left) + (e.extendRight ? e.paneW : e.right)) / 2, n = "center"), q({ x: t, y: e.y, text: e.text, fs: e.fs, vert: e.vert, horz: n, offsetX: 4 });
}
function _t(e) {
  const t = e.toFixed(3).replace(/0+$/, "").replace(/\.$/, "") || "0";
  return nt(Number(t), t);
}
const ft = (e, t) => e ? [{ t: "anchors", pts: t }] : [], yo = (e) => Math.max(0, Math.min(8, Math.round(-Math.log10((e == null ? void 0 : e.pipSize()) ?? 0.01))));
function po(e, t) {
  const n = t.filter((o) => !!o && o.length > 0);
  return n.length ? { items: [{ t: "clip", name: e, polys: n }], clip: e } : { items: [], clip: void 0 };
}
function oe(e, t, n, o = !1) {
  const i = n.fibTrendLine ?? (o ? hl : qn);
  return i.visible ? [{ t: "line", a: e, b: t, stroke: i.color, strokeWidth: i.width, dash: $({ ...n, lineStyle: i.style }), cap: i.style === "solid" ? "round" : "butt", inert: !0 }] : [];
}
function Dr(e, t, n, o, i, r, l, s, c, a) {
  const f = { y: n, left: o, right: i, extendLeft: !!s.extendLeft, extendRight: !!s.extendRight, paneW: c, fs: s.labelFontSize ?? 12 }, h = s.showCoeffs !== !1, d = s.showPrices !== !1, u = zc(t.coeff, !!s.fibLevelsAsPercents, r, l, h, d, a), x = cn({ ...f, text: u, horz: s.horzLabelsAlign ?? "left", vert: s.vertLabelsAlign ?? "middle" }), p = s.showText !== !1 && t.text ? cn({ ...f, text: t.text, horz: s.horzTextAlign ?? "center", vert: s.vertTextAlign ?? "middle" }) : null, y = po(e, [(x == null ? void 0 : x.poly) ?? null, p == null ? void 0 : p.poly]);
  return [
    { t: "hit", a: { x: o, y: n }, b: { x: i, y: n }, width: 10 },
    ...y.items,
    { t: "line", a: { x: o, y: n }, b: { x: i, y: n }, stroke: t.color, strokeWidth: pt(t, s), dash: Ct(t, s), clip: y.clip },
    ...x ? [G(x, t.color)] : [],
    ...p ? [G(p, t.color)] : []
  ];
}
function Or(e, t, n, o, i) {
  return i > 0 ? e.slice(1).map((r, l) => {
    const s = t(e[l].coeff), c = t(r.coeff);
    return { t: "rect", x: n, y: Math.min(s, c), w: Math.max(1, o - n), h: Math.abs(c - s), fill: r.color, fillOpacity: i, stroke: "none", inert: !0 };
  }) : [];
}
function Mh(e, t, n, o, i) {
  const r = e.style, l = yn(e, t, o, i);
  if (!l) return null;
  const { left: s, right: c, yOf: a } = l;
  if (n.x < s - 6 || n.x > c + 6) return null;
  const f = r.levels ?? It;
  let h = null;
  if (f.forEach((y, b) => {
    if (!y.visible) return;
    const g = a(y.coeff), m = Math.abs(n.y - g);
    m <= 6 && (!h || m < h.dist) && (h = { index: b, y: g, dist: m });
  }), !h) return null;
  const { index: d, y: u } = h, x = r.horzTextAlign ?? "center", p = x === "left" ? s : x === "right" ? c : (s + c) / 2;
  return { index: d, y: u, left: s, right: c, textX: p };
}
function Dc(e, t, n, o, i, r) {
  if (e.kind !== "fib-retracement") return [];
  const l = yn(e, t, o, r);
  if (!l) return [];
  const [s, c] = t, { left: a, right: f, yOf: h, priceOf: d } = l, u = St(i, It), x = yo(r);
  return [
    ...Or(u, h, a, f, J(i)),
    ...u.flatMap((p, y) => Dr(`l${y}`, p, h(p.coeff), a, f, d(p.coeff), x, i, o, r)),
    // The trend line is drawn after the levels, before the labels.
    ...oe(s, c, i),
    ...ft(n, t)
  ];
}
function Oc(e, t, n, o, i, r) {
  if (e.kind !== "trend-based-fib-extension") return [];
  const l = yn(e, t, o, r);
  if (!l) return [];
  const { left: s, right: c, yOf: a, priceOf: f } = l, h = St(i, It), d = yo(r);
  return [
    ...Or(h, a, s, c, J(i)),
    ...h.flatMap((u, x) => Dr(`l${x}`, u, a(u.coeff), s, c, f(u.coeff), d, i, o, r)),
    // Trend line: the measured move and the projection leg.
    ...oe(t[0], t[1], i),
    ...oe(t[1], t[2], i),
    ...ft(n, t)
  ];
}
function Wc(e, t, n, o, i, r, l) {
  if (e.kind !== "fib-channel") return [];
  const [s, c, a] = t, f = a.x - s.x, h = a.y - s.y, d = (r + l) * 2, u = (k) => ({ l: { x: s.x + f * k, y: s.y + h * k }, r: { x: c.x + f * k, y: c.y + h * k } }), x = (k) => {
    const M = u(k);
    return ln(M.l, M.r, !!o.extendLeft, !!o.extendRight, d);
  }, p = St(o, It), y = J(o), b = yo(i), g = (k, M) => (i == null ? void 0 : i.yToPrice(M)) ?? e.points[0].price + (e.points[2].price - e.points[0].price) * k, m = (k, M) => {
    const v = o.showCoeffs !== !1, L = o.showPrices !== !1;
    if (!v && !L) return null;
    const A = g(k.coeff, M.l.y), C = o.fibLevelsAsPercents ? Me(100 * k.coeff, 2, !1) : _t(k.coeff);
    let T = "";
    v && (T += C), L && (T += ` (${ee(A, b)})`);
    const E = V(i, {
      id: "fib-level",
      text: T,
      coeff: k.coeff,
      price: L ? A : null,
      digits: b
    }), W = o.horzLabelsAlign ?? "left", F = W === "left" ? M.l : W === "right" ? M.r : { x: (M.l.x + M.r.x) / 2, y: (M.l.y + M.r.y) / 2 };
    return q({ x: F.x, y: F.y, text: E, fs: o.labelFontSize ?? 12, vert: o.vertLabelsAlign ?? "middle", horz: W === "left" ? "right" : W === "right" ? "left" : "center", offsetX: 4 });
  }, w = [];
  return y > 0 && p.slice(1).forEach((k, M) => {
    const v = x(p[M].coeff), L = x(k.coeff);
    w.push({ t: "polygon", pts: [v.l, v.r, L.r, L.l], fill: p[M].color, fillOpacity: y, stroke: "none", inert: !0 });
  }), p.forEach((k, M) => {
    const v = u(k.coeff), L = x(k.coeff), A = m(k, v), C = po(`l${M}`, [A ? A.poly : null]);
    w.push({ t: "hit", a: v.l, b: v.r, width: 12 }, ...C.items), w.push({ t: "line", a: L.l, b: L.r, stroke: k.color, strokeWidth: pt(k, o), dash: Ct(k, o), clip: C.clip }), A && w.push(G(A, k.color));
  }), w.push(...ft(n, t)), w;
}
function Wr(e, t, n, o, i, r, l) {
  const s = po(e, [l]);
  return [
    { t: "hit", a: { x: n, y: 0 }, b: { x: n, y: o }, width: 8 },
    ...s.items,
    { t: "line", a: { x: n, y: 0 }, b: { x: n, y: o }, stroke: t.color, strokeWidth: pt(t, i), dash: Ct(t, i), clip: s.clip },
    ...r ? [G(r, t.color)] : []
  ];
}
function Fc(e, t, n, o, i, r) {
  const [l, s, c] = t, a = i.fibTrendLine ?? jn, f = $({ ...i, lineStyle: a.style, width: a.width }), h = Ii(e, t, r, St(i, Xn)), d = J(i), u = i.vertLabelsAlign ?? "bottom", x = i.horzLabelsAlign ?? "right", p = x === "left" ? "right" : x === "right" ? "left" : "center", y = (g, m) => i.showLabels === !1 ? null : q({ x: g, y: u === "top" ? 0 : u === "middle" ? 0.5 * o : o, text: nt(m), fs: 12, vert: u, horz: p, offsetX: 2 }), b = [];
  return a.visible && (b.push({ t: "line", a: l, b: s, stroke: a.color, strokeWidth: a.width, dash: f }), c && b.push({ t: "line", a: s, b: c, stroke: a.color, strokeWidth: a.width, dash: f })), d > 0 && h.slice(1).forEach((g, m) => {
    const w = h[m].x;
    b.push({ t: "rect", x: Math.min(w, g.x), y: 0, w: Math.max(1, Math.abs(g.x - w)), h: o, fill: g.color, fillOpacity: d, stroke: "none", inert: !0 });
  }), h.forEach((g, m) => {
    const w = y(g.x, g.coeff);
    b.push(...Wr(`l${m}`, g, g.x, o, i, w, w && x === "center" ? w.poly : null));
  }), b.push(...ft(n, t)), b;
}
function Hc(e, t, n, o) {
  const [i, r] = e, l = o.vertLabelsAlign ?? "bottom", s = o.horzLabelsAlign ?? "right", c = s === "left" ? "right" : s === "right" ? "left" : "center", a = (x, p) => o.showLabels === !1 ? null : q({ x, y: l === "top" ? 0 : l === "middle" ? 0.5 * n : n, text: nt(p), fs: 12, vert: l, horz: c, offsetX: 2 }), f = r.x - i.x, h = St(o, Zn), d = J(o), u = [{ t: "line", a: i, b: r, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  return d > 0 && h.slice(1).forEach((x, p) => {
    const y = i.x + f * h[p].coeff, b = i.x + f * x.coeff;
    u.push({ t: "rect", x: Math.min(y, b), y: 0, w: Math.max(1, Math.abs(b - y)), h: n, fill: x.color, fillOpacity: d, stroke: "none", inert: !0 });
  }), h.forEach((x, p) => {
    const y = i.x + f * x.coeff, b = a(y, x.coeff);
    u.push(...Wr(`l${p}`, x, y, n, o, b, b && l === "middle" && Fe(b.lines) ? b.poly : null));
  }), u.push(...ft(t, e)), u;
}
function _c(e, t, n, o) {
  const [i, r] = t;
  if (e.fmt !== 2) {
    const x = Math.hypot(r.x - i.x, r.y - i.y), p = $(o);
    return [
      ...Pi.map((y) => ({ t: "circle", cx: i.x, cy: i.y, r: x * y, fill: "none", stroke: o.color, strokeWidth: o.width, dash: p, strokeOpacity: y === 1 ? 1 : 0.55 })),
      { t: "line", a: i, b: r, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3" },
      ...ft(n, t)
    ];
  }
  const l = (i.x + r.x) / 2, s = (i.y + r.y) / 2, c = Math.abs(r.x - i.x) / 2, a = Math.abs(r.y - i.y) / 2, f = (o.levels ?? Jn).filter((x) => x.visible), h = J(o), d = (x) => `M ${l - c * x} ${s} a ${c * x} ${a * x} 0 1 0 ${2 * c * x} 0 a ${c * x} ${a * x} 0 1 0 ${-2 * c * x} 0 Z`, u = [];
  h > 0 && f.forEach((x, p) => u.push({ t: "path", d: d(x.coeff) + (p > 0 ? " " + d(f[p - 1].coeff) : ""), fill: x.color, fillOpacity: h, fillRule: "evenodd", stroke: "none", inert: !0 }));
  for (const x of f) {
    const p = o.showCoeffs !== !1 ? cn({ text: xo(x.coeff, !!o.fibLevelsAsPercents), y: s + a * x.coeff, left: l, right: l, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 }) : null;
    u.push({ t: "ellipse", cx: l, cy: s, rx: c * x.coeff, ry: a * x.coeff, fill: "none", stroke: x.color, strokeWidth: pt(x, o), dash: Ct(x, o) }), p && u.push(G(p, x.color));
  }
  return u.push(...oe(i, r, o), ...ft(n, t)), u;
}
function Nc(e, t, n, o, i, r, l) {
  const [s, c] = t, a = Vi(e, t, l, tn), f = $(r), h = J(r), d = a.h.map((v) => ({ color: v.color, far: In(s, { x: c.x, y: v.y }, o, i) })), u = a.v.map((v) => ({ color: v.color, far: In(s, { x: v.x, y: c.y }, o, i) })), x = (v) => v.slice(1).map((L, A) => ({ color: L.color, pts: [s, L.far, v[A].far] })), { left: p, top: y, right: b, bottom: g } = a.box, m = r.fanGrid ?? hi, w = $({ ...r, lineStyle: m.style, width: m.width }), k = (v, L, A, C, T, E, W) => q({ x: v, y: L, text: _t(A), fs: 12, vert: C, horz: T, offsetX: E, offsetY: W }), M = [];
  if (h > 0)
    for (const v of [...x(d), ...x(u)]) M.push({ t: "polygon", pts: v.pts, fill: v.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const v of a.h)
    m.visible && M.push({ t: "line", a: { x: p, y: v.y }, b: { x: b, y: v.y }, stroke: m.color, strokeWidth: m.width, dash: w, inert: !0 }), r.showLeftLabels !== !1 && M.push(G(k(p, v.y, v.coeff, "middle", "right", 5, 0), v.color)), r.showRightLabels !== !1 && M.push(G(k(b, v.y, v.coeff, "middle", "left", 5, 0), v.color));
  for (const v of a.v)
    m.visible && M.push({ t: "line", a: { x: v.x, y }, b: { x: v.x, y: g }, stroke: m.color, strokeWidth: m.width, dash: w, inert: !0 }), r.showTopLabels !== !1 && M.push(G(k(v.x, y, v.coeff, "bottom", "center", 0, 5), v.color)), r.showBottomLabels !== !1 && M.push(G(k(v.x, g, v.coeff, "top", "center", 0, 5), v.color));
  for (const v of [...d, ...u])
    M.push({ t: "hit", a: s, b: v.far, width: 12 }), M.push({ t: "line", a: s, b: v.far, stroke: v.color, strokeWidth: r.width, dash: f, cap: "round" });
  return M.push(...ft(n, t)), M;
}
function Yc(e, t, n) {
  const [o, i] = e, r = Math.hypot(i.x - o.x, i.y - o.y), l = i.y >= o.y ? 1 : -1, s = $(n), c = St(n, Qn), a = J(n), f = !!n.fullCircles, h = (u) => f ? `M ${o.x - u} ${o.y} A ${u} ${u} 0 1 0 ${o.x + u} ${o.y} A ${u} ${u} 0 1 0 ${o.x - u} ${o.y}` : `M ${o.x - u} ${o.y} A ${u} ${u} 0 0 ${l > 0 ? 0 : 1} ${o.x + u} ${o.y}`, d = [];
  if (r >= 1e-6) {
    a > 0 && c.slice(1).forEach((u, x) => {
      const p = r * c[x].coeff, y = r * u.coeff, b = f ? `${h(y)} Z ${h(p)} Z` : `M ${o.x - y} ${o.y} A ${y} ${y} 0 0 ${l > 0 ? 0 : 1} ${o.x + y} ${o.y} L ${o.x + p} ${o.y} A ${p} ${p} 0 0 ${l > 0 ? 1 : 0} ${o.x - p} ${o.y} Z`;
      d.push({ t: "path", d: b, fill: u.color, fillOpacity: a, fillRule: "evenodd", stroke: "none", inert: !0 });
    });
    for (const u of c) {
      const x = r * u.coeff;
      if (d.push({ t: "hitPath", d: h(x), width: 12 }), d.push({ t: "path", d: h(x), fill: "none", stroke: u.color, strokeWidth: pt(u, n), dash: Ct(u, n) ?? s }), n.showCoeffs !== !1) {
        const p = cn({ text: xo(u.coeff, !1), y: o.y + l * x, left: o.x, right: o.x, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 });
        p && d.push(G(p, u.color));
      }
    }
    d.push(...oe(o, i, n));
  }
  return d.push(...ft(t, e)), d;
}
function Uc(e, t, n, o, i) {
  const [r, l] = e, s = vr(r, l, !!i.counterclockwise), c = $(i), a = l.x - r.x, f = l.y - r.y, h = Math.hypot(a, f) || 1, d = (n + o) * 2, u = { x: l.x + a / h * d, y: l.y + f / h * d };
  return [
    ...s.length >= 2 ? [
      { t: "line", a: r, b: u, stroke: i.color, strokeWidth: i.width, dash: c },
      { t: "polyline", pts: s, fill: "none", stroke: i.color, strokeWidth: i.width, dash: c, join: "round", cap: "round" }
    ] : [],
    ...ft(t, e)
  ];
}
function Vc(e, t, n) {
  const [o, i, r] = e, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (l < 1e-6) return ft(t, e);
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = $(n), d = St(n, Gn), u = J(n), x = 24, p = (b) => {
    const g = [];
    for (let m = 0; m <= x; m++) {
      const w = s + f * m / x;
      g.push({ x: o.x + Math.cos(w) * b, y: o.y + Math.sin(w) * b });
    }
    return g;
  }, y = [
    { t: "hit", a: o, b: i, width: 12 },
    { t: "hit", a: o, b: a, width: 12 }
  ];
  u > 0 && d.slice(1).forEach((b, g) => {
    const m = p(l * b.coeff), w = p(l * d[g].coeff).reverse();
    y.push({ t: "polygon", pts: [...m, ...w], fill: b.color, fillOpacity: u, stroke: "none", inert: !0 });
  }), y.push(...oe(o, i, n, !0), ...oe(o, a, n, !0));
  for (const b of d) {
    const g = l * b.coeff, m = s + f / 2;
    y.push({ t: "polyline", pts: p(g), fill: "none", stroke: b.color, strokeWidth: pt(b, n), dash: Ct(b, n) ?? h }), n.showCoeffs !== !1 && y.push({ t: "text", x: o.x + Math.cos(m) * (g + 8), y: o.y + Math.sin(m) * (g + 8), text: _t(b.coeff), size: 11, fill: b.color, anchor: "middle", inert: !0 });
  }
  return y.push(...ft(t, e)), y;
}
function Gc(e, t, n, o) {
  const [i, r, l] = e, s = { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, c = { x: (l.x - r.x) / 2, y: (l.y - r.y) / 2 }, a = $(o), f = St(o, Et), h = J(o), d = n * 4, u = (y) => {
    const b = y.x - i.x, g = y.y - i.y, m = Math.hypot(b, g) || 1;
    return { x: i.x + b / m * d, y: i.y + g / m * d };
  }, x = [
    ...f.slice().reverse().map((y) => ({ t: { x: s.x - c.x * y.coeff, y: s.y - c.y * y.coeff }, color: y.color, lvl: y })),
    { t: s, color: o.color },
    ...f.map((y) => ({ t: { x: s.x + c.x * y.coeff, y: s.y + c.y * y.coeff }, color: y.color, lvl: y }))
  ], p = [{ t: "line", a: r, b: l, stroke: o.color, strokeWidth: o.width, dash: a }];
  for (const y of x) p.push({ t: "hit", a: i, b: u(y.t), width: 12 });
  h > 0 && x.slice(1).forEach((y, b) => p.push({ t: "polygon", pts: [i, u(x[b].t), u(y.t)], fill: y.color, fillOpacity: h, stroke: "none", inert: !0 }));
  for (const y of x)
    p.push({ t: "line", a: i, b: u(y.t), stroke: y.color, strokeWidth: y.lvl ? pt(y.lvl, o) : o.width, dash: y.lvl ? Ct(y.lvl, o) : a });
  return p.push(...ft(t, e)), p;
}
const De = (e, t) => e ? [{ t: "anchors", pts: t }] : [];
function Xc(e, t, n, o, i) {
  var g;
  const r = vi(e, t);
  if (!r) return De(n, t);
  const l = o.gannLevels ?? en, s = Li(r, l), c = Ai(r, o.gannFans ?? nn), a = Ti(r, o.gannArcs ?? on), f = Si(r), h = o.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)), d = (() => {
    if (e.kind !== "gann-square" || o.showLabels === !1 || !i) return [];
    const [m, w] = e.points, k = i.timeToBarIndex(m.time), M = i.timeToBarIndex(w.time);
    if (k == null || M == null) return [];
    const v = o.reverse ? -1 : 1, L = (w.price - m.price) * v, A = (M - k) * v, C = Math.max(0, Math.min(8, Math.round(-Math.log10(i.pipSize())))), T = o.labelFontSize ?? 12, E = (R, U, X, kt, zt, bt) => q({ x: R, y: U, text: X, fs: T, bold: o.bold, italic: o.italic, horz: kt, vert: zt, offsetX: 10, offsetY: bt }), W = we(L, C), F = V(i, { id: "price", text: W, price: L, digits: C }), N = nt(A), I = V(i, { id: "bars-range", text: N, bars: A }), B = [
      E(r.start.x, r.end.y, F, A > 0 ? "right" : "left", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10),
      E(r.end.x, r.start.y, I, A > 0 ? "left" : "right", L > 0 ? "top" : "bottom", L > 0 ? 10 : 8)
    ];
    if (A !== 0) {
      const R = Math.abs(L / A), U = nt(Number(R.toFixed(7))), X = V(i, { id: "gann-ratio", text: U, ratio: R });
      B.push(E(r.end.x, r.end.y, X, A > 0 ? "left" : "right", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10));
    }
    return B;
  })(), u = ((g = l[l.length - 1]) == null ? void 0 : g.color) ?? "#808080", x = f.right - f.left, p = f.bottom - f.top, y = [
    { t: "clipRect", name: "box", x: f.left, y: f.top, w: x, h: p, idPrefix: "gann-clip-" },
    { t: "rect", x: f.left, y: f.top, w: x, h: p, fill: "transparent" }
  ];
  for (const m of s)
    y.push({ t: "line", a: { x: m.x, y: r.start.y }, b: { x: m.x, y: r.end.y }, stroke: m.color, strokeWidth: m.width, inert: !0 }), y.push({ t: "line", a: { x: r.start.x, y: m.y }, b: { x: r.end.x, y: m.y }, stroke: m.color, strokeWidth: m.width, inert: !0 });
  for (const m of c) y.push({ t: "line", a: m.from, b: m.to, stroke: m.color, strokeWidth: m.width, cap: "round", inert: !0 });
  const b = [];
  for (const m of a) {
    const w = Bl(r, m.r, m.prev);
    h > 0 && b.push({ t: "path", d: w.fill, fill: m.color, fillOpacity: h, stroke: "none" }), b.push({ t: "path", d: w.stroke, fill: "none", stroke: m.color, strokeWidth: m.width });
  }
  y.push({ t: "group", clip: "box", inert: !0, items: b });
  for (const m of d) y.push(G(m, u, o.bold, o.italic));
  return y.push(...De(n, t)), y;
}
function jc(e, t, n, o, i) {
  const [r, l] = e, s = (n + o) * 2, c = l.x - r.x, a = l.y - r.y, f = (i.levels ?? Vn).map((b, g) => ({ ...b, index: g + 1 })).filter((b) => b.visible), h = J(i), d = (b) => b > 1 ? { x: l.x, y: r.y + a / b } : { x: r.x + c * b, y: l.y }, u = (b) => {
    const g = Bi(r, l, b), m = Math.hypot(g.x, g.y) || 1;
    return { x: r.x + g.x / m * s, y: r.y + g.y / m * s };
  }, x = [];
  f.forEach((b, g) => {
    b.index < 4 && g < f.length - 1 ? x.push({ from: b.coeff, to: f[g + 1].coeff, color: b.color }) : b.index > 4 && g > 0 && x.push({ from: b.coeff, to: f[g - 1].coeff, color: b.color });
  });
  const p = 12 / 3, y = [{ t: "hit", a: r, b: l, width: 12 }];
  for (const b of f) y.push({ t: "hit", a: r, b: u(b.coeff), width: 12 });
  if (h > 0) for (const b of x) y.push({ t: "polygon", pts: [r, u(b.from), u(b.to)], fill: b.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const b of f) {
    const g = u(b.coeff), m = d(b.coeff);
    y.push({ t: "line", a: r, b: g, stroke: b.color, strokeWidth: pt(b, i), dash: Ct(b, i) }), i.showLabels !== !1 && y.push({ t: "text", x: m.x + p, y: m.y, text: b.label ?? _t(b.coeff), size: 12, fill: b.color, anchor: "start", baseline: "central", inert: !0 });
  }
  return y.push(...De(t, e)), y;
}
function qc(e, t, n, o, i) {
  const { left: r, right: l, top: s, bottom: c, h: a, v: f, fanLines: h } = Ci(e, t, i), d = at(t[0], t[1]), u = $(o), x = o.fillBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)) : 0, p = o.fillVertBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.vertTransparency ?? 80)) / 100)) : 0, y = o.fans ?? { color: "#9C9C9C" }, b = (m, w, k, M, v, L, A, C) => G(q({ x: m, y: w, text: k, fs: 12, horz: v, vert: L, offsetX: A, offsetY: C }), M), g = [{ t: "rect", x: r, y: s, w: Math.max(1, l - r), h: Math.max(1, c - s), fill: "transparent" }];
  a.forEach((m, w) => {
    w > 0 && x > 0 && g.push({ t: "rect", x: r, y: Math.min(m.y, a[w - 1].y), w: l - r, h: Math.abs(m.y - a[w - 1].y), fill: m.color, fillOpacity: x, inert: !0 }), g.push({ t: "line", a: { x: r, y: m.y }, b: { x: l, y: m.y }, stroke: m.color, strokeWidth: o.width, dash: u }), o.showLeftLabels !== !1 && g.push(b(r, m.y, _t(m.coeff), m.color, "right", "middle", 5, 0)), o.showRightLabels !== !1 && g.push(b(l, m.y, _t(m.coeff), m.color, "left", "middle", 5, 0));
  }), f.forEach((m, w) => {
    w > 0 && p > 0 && g.push({ t: "rect", x: Math.min(m.x, f[w - 1].x), y: s, w: Math.abs(m.x - f[w - 1].x), h: c - s, fill: m.color, fillOpacity: p, inert: !0 }), g.push({ t: "line", a: { x: m.x, y: s }, b: { x: m.x, y: c }, stroke: m.color, strokeWidth: o.width, dash: u }), o.showTopLabels !== !1 && g.push(b(m.x, s, _t(m.coeff), m.color, "center", "bottom", 0, 3)), o.showBottomLabels !== !1 && g.push(b(m.x, c, _t(m.coeff), m.color, "center", "top", 0, 5));
  });
  for (const [m, w] of h) g.push({ t: "line", a: m, b: w, stroke: y.color, strokeWidth: o.width, dash: u, inert: !0 });
  return g.push(...De(n, d)), g;
}
function Zc(e, t, n, o, i) {
  const r = Ei(e, t);
  if (!r) return [];
  const l = he(r.pivot, r.dir, o), s = Math.hypot(r.dir.x, r.dir.y) || 1, c = (b) => i.extendLines ? { x: b.x - r.dir.x / s * o * 4, y: b.y - r.dir.y / s * o * 4 } : b, a = $(i), f = St(i, Et), h = J(i), d = (b, g) => ({ x: r.mid.x + r.half.x * b * g, y: r.mid.y + r.half.y * b * g }), u = [];
  let x = 0;
  for (const b of f)
    u.push({ from: x, to: b.coeff, color: b.color }), x = b.coeff;
  const p = [1, -1], y = [{ t: "hit", a: r.pivot, b: l, width: 12 }];
  for (const b of p) for (const g of f) {
    const m = d(g.coeff, b);
    y.push({ t: "hit", a: m, b: he(m, r.dir, o), width: 12 });
  }
  if (h > 0)
    for (const b of p) for (const g of u) {
      const m = d(g.from, b), w = d(g.to, b);
      y.push({ t: "polygon", pts: [c(m), he(m, r.dir, o), he(w, r.dir, o), c(w)], fill: g.color, fillOpacity: h, stroke: "none", inert: !0 });
    }
  y.push({ t: "line", a: t[1], b: t[2], stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" }), y.push({ t: "line", a: c(r.pivot), b: l, stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" });
  for (const b of p) for (const g of f)
    y.push({ t: "line", a: c(d(g.coeff, b)), b: he(d(g.coeff, b), r.dir, o), stroke: g.color, strokeWidth: pt(g, i), dash: Ct(g, i), cap: "round" });
  return y.push(...De(n, t)), y;
}
const Kc = 0.06;
function Mn(e, t) {
  const n = Oe(e);
  return t && n.fillOpacity > 0 ? { fill: n.fill, fillOpacity: Math.min(1, n.fillOpacity + Kc) } : n;
}
function Fr(e, t, n, o) {
  return e.text ? [{
    t: "text",
    x: t,
    y: n,
    text: e.text,
    size: o.fontSize ?? 14,
    fill: o.textColor ?? o.color,
    anchor: "middle",
    baseline: "middle",
    weight: o.bold ? 700 : 400,
    fontStyle: o.italic ? "italic" : "normal",
    inert: !0
  }] : [];
}
function Qc(e, t) {
  if (e.length < 2) return [];
  const n = [];
  return t.leftEnd === 1 && n.push(...Ht(e[1], e[0], t)), t.rightEnd === 1 && n.push(...Ht(e[e.length - 2], e[e.length - 1], t)), n;
}
const On = (e) => e.map((t, n) => `${n === 0 ? "M" : "L"} ${t.x} ${t.y}`).join(" "), xt = (e, t, n) => e ? [n ? { t: "anchors", pts: t, squares: n } : { t: "anchors", pts: t }] : [];
function Jc(e, t, n, o, i, r) {
  const [l, s] = t, c = i.extendLeft ? -i.width : Math.min(l.x, s.x), a = i.extendRight ? o + i.width : Math.max(l.x, s.x), f = Math.min(l.y, s.y), h = Math.max(l.y, s.y), d = Mn(i, r), u = Ri(e, t, o), x = i.rectMiddleLine, p = [{
    t: "rect",
    x: c,
    y: f,
    w: a - c,
    h: h - f,
    fill: d.fill,
    fillOpacity: d.fillOpacity,
    stroke: i.color,
    strokeWidth: i.width,
    dash: $(i)
  }];
  if (x != null && x.visible) {
    const y = u && (i.vertLabelsAlign ?? "middle") === "middle" && Fe(u.lines) ? u.poly : null, b = y && y.length ? "mid" : void 0;
    b && p.push({ t: "clip", name: b, polys: [y] });
    const g = Math.floor((f + h) / 2);
    p.push({
      t: "line",
      a: { x: c, y: g },
      b: { x: a, y: g },
      stroke: x.color,
      strokeWidth: x.width,
      dash: $({ ...i, lineStyle: x.style, width: x.width }),
      cap: "butt",
      clip: b,
      inert: !0
    });
  }
  return u && p.push(G(u, i.textColor ?? i.color, i.bold, i.italic)), p.push(...xt(n, [...at(l, s), ...kr(l, s)], ie.rectangle)), p;
}
function ta(e, t, n, o) {
  const i = e.fmt === 2, r = yi(t, i), l = Oe(o), s = i ? [t[0], t[1], ...r] : t;
  return [
    { t: "polygon", pts: r, fill: l.fill, fillOpacity: l.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: $(o), join: "round" },
    ...xt(n, s)
  ];
}
function ea(e, t, n, o, i) {
  const [r, l] = t, s = Math.hypot(l.x - r.x, l.y - r.y), c = Mn(o, i);
  return [
    { t: "circle", cx: r.x, cy: r.y, r: Math.max(0, s), fill: c.fill, fillOpacity: c.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: $(o) },
    ...Fr(e, r.x, r.y, o),
    ...xt(n, t)
  ];
}
function na(e, t, n, o, i) {
  const [r, l, s] = t, c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), d = -Math.sin(h), u = Math.cos(h), x = Math.max(1, Math.abs((s.x - c) * d + (s.y - a) * u)), p = h * 180 / Math.PI, y = Mn(o, i);
  return [
    {
      t: "group",
      transform: `rotate(${p} ${c} ${a})`,
      items: [
        { t: "ellipse", cx: c, cy: a, rx: f, ry: x, fill: "transparent", stroke: "transparent", strokeWidth: 12 },
        { t: "ellipse", cx: c, cy: a, rx: f, ry: x, fill: y.fill, fillOpacity: y.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: $(o) }
      ]
    },
    ...Fr(e, c, a, o),
    ...xt(n, t)
  ];
}
function oa(e, t, n, o) {
  const i = Mn(n, o);
  return [
    { t: "polygon", pts: e, fill: i.fill, fillOpacity: i.fillOpacity, stroke: n.color, strokeWidth: n.width, dash: $(n), join: "round" },
    ...xt(t, e)
  ];
}
function ia(e, t, n) {
  const [o, i] = e, r = $(n), l = e.length === 3 ? Ar(o, i, e[2]) : null;
  if (!l)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" }, ...xt(t, e)];
  const s = On(l), c = Oe(n);
  return [
    // fill closes back to the chord start; only the arc itself is stroked
    { t: "path", d: `${s} Z`, fill: c.fill, fillOpacity: c.fillOpacity, stroke: "none" },
    { t: "path", d: s, fill: "none", stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" },
    ...xt(t, e)
  ];
}
function Hr(e, t, n, o, i, r) {
  const l = [];
  if (n.fillBackground) {
    const s = Oe(n);
    l.push({ t: "path", d: On(i) + " Z", fill: s.fill, fillOpacity: s.fillOpacity, stroke: "none" });
  }
  if (l.push({ t: "path", d: On(o), fill: "none", stroke: n.color, strokeWidth: n.width, dash: $(n), cap: "round" }), l.push(...Qc(i, n)), t) {
    for (const [s, c] of r) l.push({ t: "line", a: s, b: c, stroke: n.color, strokeOpacity: 0.3, dash: "3 3" });
    l.push({ t: "anchors", pts: e });
  }
  return l;
}
function ra(e, t, n) {
  const o = e.length >= 3 ? e : [e[0], { x: (e[0].x + e[1].x) / 2, y: (e[0].y + e[1].y) / 2 }, e[1]], [i, r, l] = o, s = zn(o, !!n.extendLeft, !!n.extendRight), c = n.extendLeft || n.extendRight ? zn(o) : s;
  return Hr(e, t, n, s, c, [[i, r], [l, r]]);
}
function la(e, t, n) {
  const o = e.length >= 4 ? e : [
    e[0],
    { x: e[0].x + (e[1].x - e[0].x) / 3, y: e[0].y + (e[1].y - e[0].y) / 3 },
    { x: e[0].x + (e[1].x - e[0].x) * 2 / 3, y: e[0].y + (e[1].y - e[0].y) * 2 / 3 },
    e[1]
  ], [i, r, l, s] = o, c = Dn(o, !!n.extendLeft, !!n.extendRight), a = n.extendLeft || n.extendRight ? Dn(o) : c;
  return Hr(e, t, n, c, a, [[i, r], [s, l]]);
}
function sa(e, t, n) {
  const [o, i, r] = e, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (!r || l < 1e-6)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width }, ...xt(t, e)];
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = [];
  for (let u = 0; u <= 32; u++) {
    const x = s + f * u / 32;
    h.push({ x: o.x + Math.cos(x) * l, y: o.y + Math.sin(x) * l });
  }
  const d = n.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (n.transparency ?? 80)) / 100));
  return [
    {
      t: "radialGradient",
      name: "sector",
      idPrefix: "sector-grad-",
      cx: o.x,
      cy: o.y,
      r: l,
      stops: [
        { offset: 0, color: n.sectorColor1 ?? "#2962ff", opacity: d },
        { offset: 1, color: n.sectorColor2 ?? "#9c27b0", opacity: d }
      ]
    },
    { t: "polygon", pts: [o, ...h], fillRef: "sector", stroke: "none" },
    { t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width },
    { t: "line", a: o, b: a, stroke: n.color, strokeWidth: n.width },
    { t: "polyline", pts: h, fill: "none", stroke: n.color, strokeWidth: n.width },
    ...xt(t, e)
  ];
}
function ca(e, t, n, o, i) {
  const [r, l] = e, s = l.x - r.x, c = $(i), a = [{ t: "line", a: r, b: l, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  if (Math.abs(s) >= 2)
    for (let f = r.x; s > 0 ? f <= n + 2 : f >= -2; f += s)
      a.push({ t: "line", a: { x: f, y: 0 }, b: { x: f, y: o }, stroke: i.color, strokeWidth: i.width, dash: c });
  return a.push(...xt(t, e)), a;
}
function aa(e, t, n, o) {
  const i = Lr(e[0], e[1], n), r = [];
  return i.length >= 2 && r.push({ t: "polyline", pts: i, fill: "none", stroke: o.color, strokeWidth: o.width, dash: $(o) }), r.push(...xt(t, e)), r;
}
function fa(e, t, n, o) {
  const [i, r] = e, l = Math.abs(r.x - i.x), s = l / 2, c = $(o), a = Oe(o), f = i.y, h = [];
  if (l >= 2) {
    const d = Math.min(i.x, r.x), u = Math.floor(-d / l) - 1, x = Math.ceil((n - d) / l) + 1;
    for (let p = u; p <= x; p++) {
      const y = d + p * l;
      a.fillOpacity > 0 && h.push({ t: "path", d: `M ${y} ${f} A ${s} ${s} 0 0 1 ${y + l} ${f} Z`, fill: a.fill, fillOpacity: a.fillOpacity, stroke: "none", inert: !0 }), h.push({ t: "path", d: `M ${y} ${f} A ${s} ${s} 0 0 1 ${y + l} ${f}`, fill: "none", stroke: o.color, strokeWidth: o.width, dash: c });
    }
  }
  return h.push(...xt(t, e)), h;
}
const bo = {
  "xabcd-pattern": ["X", "A", "B", "C", "D"],
  "cypher-pattern": ["X", "A", "B", "C", "D"],
  "abcd-pattern": ["A", "B", "C", "D"],
  // 7 points: labels only at the left shoulder / head / right shoulder.
  "head-and-shoulders": ["", "LS", "", "H", "", "RS", ""],
  "triangle-pattern": ["A", "B", "C", "D"],
  "three-drives-pattern": ["1", "2", "3", "4", "5", "6", "7"],
  // Elliott label sets start at "0" (the first click is the wave origin).
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, ha = /* @__PURE__ */ new Set([
  "polyline"
]);
function ua(e, t, n, o) {
  const i = [];
  if (o.showWave !== !1)
    i.push({ t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, o.width) }), i.push({ t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: $(o), join: "round", cap: "round" });
  else
    for (const r of t) i.push({ t: "circle", cx: r.x, cy: r.y, r: 12, fill: "transparent", stroke: "none" });
  for (const r of xi(e, t, n))
    i.push({ t: "rect", x: r.cx - r.radius, y: r.cy - r.radius, w: 2 * r.radius, h: 2 * r.radius, fill: "transparent", stroke: "none" }), r.deco === "circle" && i.push({ t: "circle", cx: r.cx, cy: r.cy, r: r.radius - 0.5, fill: "none", stroke: o.color, strokeWidth: 1, inert: !0 }), i.push({
      t: "text",
      x: r.cx,
      y: r.cy + 0.05 * r.font,
      text: r.text,
      size: r.font,
      weight: r.bold ? 700 : 400,
      fill: o.color,
      anchor: "middle",
      baseline: "central",
      inert: !0
    });
  return n && i.push({ t: "anchors", pts: t }), i;
}
function _r(e, t) {
  const n = e[t - 1] ?? e[t + 1] ?? e[t], o = e[t + 1] ?? e[t - 1] ?? e[t];
  return e[t].y <= Math.min(n.y, o.y) ? -8 : 16;
}
function an(e, t, n, o, i) {
  const r = o.length * i.fontSize * 0.62 + 8, l = i.fontSize + 6, s = n < 0 ? t + n - l : n > 0 ? t + n : t - l / 2;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e - r / 2, y: s, w: r, h: l, rx: 4, fill: i.bg },
      {
        t: "text",
        x: e,
        y: s + l / 2 + 0.5,
        text: o,
        size: i.fontSize,
        weight: i.bold ? 700 : 400,
        fontStyle: i.italic ? "italic" : "normal",
        fill: i.fg,
        anchor: "middle",
        baseline: "middle"
      }
    ]
  };
}
function At(e, t, n, o) {
  const i = t - e;
  if (Math.abs(i) < 1e-12) return "∞";
  const r = Math.pow(10, o);
  return nt(Math.round(Math.abs((n - t) / i) * r) / r);
}
function Wn(e, t, n, o) {
  return [
    { t: "hit", a: e, b: t, width: 12 },
    { t: "line", a: e, b: t, stroke: n, strokeWidth: o, dash: "2 3" }
  ];
}
function ke(e, t, n, o, i, r) {
  return [
    ...Wn(e[t], e[n], r.bg, o),
    an((e[t].x + e[n].x) / 2, (e[t].y + e[n].y) / 2, 0, i, r)
  ];
}
const Le = (e) => ({ bg: e.color, fg: e.textColor ?? "#ffffff", fontSize: e.fontSize ?? 12, bold: e.bold, italic: e.italic });
function Nr(e, t, n) {
  const o = Le(n), i = [];
  return e.forEach((r, l) => {
    t[l] && i.push(an(r.x, r.y, _r(e, l) < 0 ? -5 : 5, t[l], o));
  }), i;
}
const He = (e) => ({ t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: 12 });
function da(e, t, n, o) {
  const i = Le(o), r = e.points.map((s) => s.price), l = [
    He(t),
    { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: $(o), join: "round" }
  ];
  return t.length >= 3 && l.push(...ke(t, 0, 2, o.width, At(r[0], r[1], r[2], 3), i)), t.length >= 4 && l.push(...ke(t, 1, 3, o.width, At(r[1], r[2], r[3], 3), i)), l.push(...Nr(t, bo[e.kind], o)), n && l.push({ t: "anchors", pts: t }), l;
}
function xa(e, t, n, o) {
  const i = e.kind === "cypher-pattern", r = Le(o), l = o.backgroundColor ?? o.color, s = o.fillBackground === !1 ? 0 : J(o), c = e.points.map((f) => f.price), a = [];
  if (s > 0 && t.length >= 3 && a.push({ t: "polygon", pts: [t[0], t[1], t[2]], fill: l, fillOpacity: s, stroke: "none" }), s > 0 && t.length >= 5 && a.push({ t: "polygon", pts: [t[2], t[3], t[4]], fill: l, fillOpacity: s, stroke: "none" }), a.push(He(t), { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: $(o), join: "round" }), t.length >= 3 && a.push(...ke(t, 0, 2, 1, At(c[0], c[1], c[2], 3), r)), t.length >= 4 && a.push(...ke(t, 1, 3, 1, i ? At(c[1], c[0], c[3], 3) : At(c[1], c[2], c[3], 3), r)), t.length >= 5) {
    const f = i ? At(c[0], c[2], c[4], 3) : At(c[0], c[1], c[4], 3);
    a.push(
      ...Wn(t[0], t[4], o.color, 1),
      ...Wn(t[2], t[4], o.color, 1),
      an((t[2].x + t[4].x) / 2, (t[2].y + t[4].y) / 2, 0, At(c[2], c[3], c[4], 3), r),
      an((t[0].x + t[4].x) / 2, (t[0].y + t[4].y) / 2, 0, f, r)
    );
  }
  return a.push(...Nr(t, bo[e.kind], o)), n && a.push({ t: "anchors", pts: t }), a;
}
function ya(e, t, n, o) {
  const i = Le(o), r = e.points.map((s) => s.price), l = [
    He(t),
    { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: $(o), join: "round" }
  ];
  return t.length >= 4 && l.push(...ke(t, 1, 3, o.width, At(r[1], r[2], r[3], 2), i)), t.length >= 6 && l.push(...ke(t, 3, 5, o.width, At(r[3], r[4], r[5], 2), i)), n && l.push({ t: "anchors", pts: t }), l;
}
function Qt(e, t, n, o) {
  const i = o.fontSize / 3, r = Vt(n, o.fontSize, !!o.bold, !!o.italic) + 2 * i, l = o.fontSize + 2 * i, s = t ? e.y - 5 - l : e.y + 5;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e.x - r / 2, y: s, w: r, h: l, rx: 4, fill: o.bg },
      {
        t: "text",
        x: e.x,
        y: s + l / 2,
        text: n,
        size: o.fontSize,
        weight: o.bold ? 700 : 400,
        fontStyle: o.italic ? "italic" : "normal",
        fill: o.fg,
        anchor: "middle",
        baseline: "central"
      }
    ]
  };
}
function pa(e, t, n) {
  const [o, i, r, l] = e, s = Le(n);
  let c = null;
  if (Math.abs(r.x - o.x) >= 1 && Math.abs(l.x - i.x) >= 1) {
    const f = (r.y - o.y) / (r.x - o.x), h = (l.y - i.y) / (l.x - i.x);
    if (Math.abs(f - h) >= 1e-6) {
      let d = Math.min(o.x, i.x, r.x, l.x), u = { x: d, y: o.y + (d - o.x) * f }, x = { x: d, y: i.y + (d - i.x) * h };
      const p = (i.y - o.y + (o.x * f - i.x * h)) / (f - h);
      p < d && (d = Math.max(o.x, i.x, r.x, l.x), u = { x: d, y: o.y + (d - o.x) * f }, x = { x: d, y: i.y + (d - i.x) * h }), c = [u, x, { x: p, y: o.y + (p - o.x) * f }];
    }
  }
  const a = [He(e)];
  return c && a.push({
    t: "polygon",
    pts: c,
    fill: n.fillBackground === !1 ? "none" : n.backgroundColor ?? n.color,
    fillOpacity: J({ ...n, transparency: n.transparency ?? 85 }),
    stroke: n.color,
    strokeWidth: n.width,
    dash: $({ ...n, lineStyle: "dotted" }),
    inert: !0
  }), a.push(
    { t: "polyline", pts: e, fill: "none", stroke: n.color, strokeWidth: n.width, join: "round" },
    Qt(o, i.y > o.y, "A", s),
    Qt(i, i.y < o.y, "B", s),
    Qt(r, r.y < i.y, "C", s),
    Qt(l, l.y < r.y, "D", s)
  ), t && a.push({ t: "anchors", pts: e }), a;
}
function Uo(e, t, n, o) {
  const i = { x: t.x - e.x, y: t.y - e.y }, r = { x: o.x - n.x, y: o.y - n.y }, l = i.x * r.y - i.y * r.x;
  if (Math.abs(l) < 1e-9) return null;
  const s = ((n.x - e.x) * i.y - (n.y - e.y) * i.x) / l;
  return s < 0 || s > 1 ? null : { x: n.x + r.x * s, y: n.y + r.y * s };
}
function ba(e, t, n, o = null) {
  const i = J({ ...n, transparency: n.transparency ?? 85 }), r = n.backgroundColor ?? n.color, [l, s, c, a, f, h, d] = e, u = Uo(c, f, l, s), x = Uo(c, f, h, d), p = (m, w) => ({ x: m.x + (w.x - m.x) * 10, y: m.y + (w.y - m.y) * 10 }), y = Le(n), b = (m, w, k) => ({ t: "polygon", pts: [m, w, k], fill: r, fillOpacity: i, stroke: "none", inert: !0 }), g = [He(e)];
  return n.fillBackground !== !1 && (g.push(b(c, a, f)), u && g.push(b(u, s, c)), x && g.push(b(f, h, x))), g.push(
    { t: "line", a: u ?? p(f, c), b: x ?? p(c, f), stroke: n.color, strokeWidth: n.width, dash: $({ ...n, lineStyle: "dotted" }), inert: !0 },
    { t: "polyline", pts: e, fill: "none", stroke: n.color, strokeWidth: n.width, dash: $(n), join: "round" },
    Qt(s, s.y < l.y, V(o, { id: "caption", text: "Left Shoulder" }), y),
    Qt(a, a.y < c.y, V(o, { id: "caption", text: "Head" }), y),
    Qt(h, h.y < f.y, V(o, { id: "caption", text: "Right Shoulder" }), y)
  ), t && g.push({ t: "anchors", pts: e }), g;
}
function ga(e, t = 5) {
  if (e.length < 2) return e;
  const n = Math.max(1, t), o = [e[0]];
  for (let r = 1; r < e.length; r++) {
    const l = e[r].x - e[r - 1].x, s = e[r].y - e[r - 1].y, c = Math.hypot(l, s), a = Math.min(5, Math.floor(c / n));
    for (let f = 0; f < a - 1; f++) o.push({ x: e[r - 1].x + l / a * f, y: e[r - 1].y + s / a * f });
    o.push(e[r]);
  }
  const i = new Array(o.length);
  for (let r = 0; r < o.length; r++) {
    let l = 0, s = 0;
    for (let c = 0; c < n; c++) {
      const a = o[Math.max(r - c, 0)], f = o[Math.min(r + c, o.length - 1)];
      l += a.x + f.x, s += a.y + f.y;
    }
    i[r] = { x: l * 0.5 / n, y: s * 0.5 / n };
  }
  return i.push(o[o.length - 1]), i;
}
function ma(e, t, n, o, i = null) {
  if (e.kind === "triangle-pattern" && t.length >= 4) return pa(t, n, o);
  if (e.kind === "head-and-shoulders" && t.length >= 7) return ba(t, n, o, i);
  if (e.kind === "abcd-pattern" && t.length >= 2) return da(e, t, n, o);
  if ((e.kind === "xabcd-pattern" || e.kind === "cypher-pattern") && t.length >= 2) return xa(e, t, n, o);
  if (e.kind === "three-drives-pattern" && t.length >= 2) return ya(e, t, n, o);
  if (e.kind.startsWith("elliott-")) return ua(e, t, n, o);
  const r = bo[e.kind], l = ha.has(e.kind) && e.closed === !0, s = e.kind === "highlighter", c = e.kind === "brush" || s, a = o.width, f = c ? ga(t) : t, h = c ? void 0 : $(o), d = c && t.length > 1 ? [t[0], t[t.length - 1]] : t, u = [];
  if (l) {
    const x = o.backgroundColor ?? o.color, p = o.fillBackground !== void 0 ? J(o) : 0.08;
    u.push(
      { t: "polygon", pts: f, fill: x, fillOpacity: p, stroke: "transparent", strokeWidth: 12 },
      { t: "polygon", pts: f, fill: x, fillOpacity: p, stroke: o.color, strokeWidth: o.width, dash: h, join: "round" }
    );
  } else {
    e.kind === "brush" && o.fillBackground === !0 && u.push({ t: "polygon", pts: f, fill: o.backgroundColor ?? o.color, fillOpacity: J(o), stroke: "none", inert: !0 }), u.push(
      { t: "polyline", pts: f, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, a) },
      { t: "polyline", pts: f, fill: "none", stroke: o.color, strokeWidth: a, strokeOpacity: s ? 0.2 : 1, dash: h, join: "round", cap: "round" }
    );
    const x = (y, b) => {
      const g = Math.hypot(b.x - y.x, b.y - y.y), w = (o.lineStyle ?? "solid") === "solid" && g >= 1 ? { x: y.x + (b.x - y.x) * (g + o.width / 2) / g, y: y.y + (b.y - y.y) * (g + o.width / 2) / g } : b;
      return { t: "path", d: kn(y, w, o.width), fill: "none", stroke: o.color, strokeWidth: o.width, dash: h, join: "round", cap: "round", inert: !0 };
    }, p = e.kind === "path" || e.kind === "brush";
    p && f.length > 1 && (o.leftEnd ?? 0) === 1 && u.push(x(f[1], f[0])), p && f.length > 1 && (o.rightEnd ?? (e.kind === "path" ? 1 : 0)) === 1 && u.push(x(f[f.length - 2], f[f.length - 1]));
  }
  return r && t.forEach((x, p) => {
    u.push({ t: "text", x: x.x, y: x.y + _r(t, p), text: r[p] ?? String(p + 1), size: 11, fill: o.color, anchor: "middle" });
  }), n && u.push({ t: "anchors", pts: d }), u;
}
function wa(e) {
  return e < 92 ? 18 : Math.min(Math.max(e * 0.25, 18), 106, e * 0.9);
}
function ka(e, t, n) {
  const [o, i] = e, r = Math.hypot(i.x - o.x, i.y - o.y), l = n.fontSize ?? 16, s = (T, E, W) => n.text ? [{
    t: "text",
    x: T,
    y: E,
    text: n.text,
    anchor: W,
    size: l,
    weight: n.bold !== !1 ? 700 : 400,
    fontStyle: n.italic ? "italic" : "normal",
    fill: n.textColor ?? n.color,
    inert: !0
  }] : [];
  if (r < 1) {
    const T = [{ t: "circle", cx: i.x, cy: i.y, r: 9, fill: n.color }, ...s(i.x + 12, i.y + l * 0.35, "start")];
    return t && T.push({ t: "anchors", pts: [i] }), T;
  }
  let c = o;
  if (r < 22) {
    const T = { x: (i.x - o.x) / r, y: (i.y - o.y) / r };
    c = { x: i.x - T.x * 22, y: i.y - T.y * 22 };
  }
  const a = i.x - c.x, f = i.y - c.y, h = Math.hypot(a, f), d = a / h, u = f / h, x = -u, p = d, y = wa(h), b = h >= 35 ? 0.1 : 0, g = [
    { x: 0, y: 0 },
    { x: h - y + y * b, y: 1.22 * y / 4 },
    { x: h - y, y: 1.22 * y / 2 },
    { x: h, y: 0 }
  ], m = (T, E) => ({ x: c.x + d * T.x + x * T.y * E, y: c.y + u * T.x + p * T.y * E }), w = [
    ...g.map((T) => m(T, 1)),
    ...g.slice(0, g.length - 1).reverse().map((T) => m(T, -1))
  ], k = Math.min(5, Math.max(2, Math.round(0.02 * h))), M = Math.atan2(a, f);
  let v = o.x, L = o.y, A = "middle";
  M > -Math.PI / 4 && M < Math.PI / 4 ? L -= 8 : M > 3 * Math.PI / 4 || M < -3 * Math.PI / 4 ? L += 8 + l : M < 0 ? (v += 10, A = "start", L += l * 0.35) : (v -= 10, A = "end", L += l * 0.35);
  const C = [
    { t: "hit", a: c, b: i, width: Math.max(12, 1.22 * y / 2) },
    { t: "polygon", pts: w, fill: n.color, stroke: n.color, strokeWidth: k, join: "round", cap: "round" },
    ...s(v, L, A)
  ];
  return t && C.push({ t: "anchors", pts: e }), C;
}
function Ma(e, t) {
  if (t === "left" || t === "right") {
    const s = t === "left" ? 1 : -1, c = 19.5 / 2;
    return `M ${e.x} ${e.y} L ${e.x + s * 12} ${e.y + c} L ${e.x + s * 12} ${e.y + 5} L ${e.x + s * 22} ${e.y + 5} L ${e.x + s * 22} ${e.y - 5} L ${e.x + s * 12} ${e.y - 5} L ${e.x + s * 12} ${e.y - c} Z`;
  }
  const n = t === "up" ? 1 : -1, o = n * 12, i = n * 10, r = 19.5 / 2, l = 5;
  return `M ${e.x} ${e.y} L ${e.x + r} ${e.y + o} L ${e.x + l} ${e.y + o} L ${e.x + l} ${e.y + o + i} L ${e.x - l} ${e.y + o + i} L ${e.x - l} ${e.y + o} L ${e.x - r} ${e.y + o} Z`;
}
function qe(e, t, n, o, i) {
  const r = t[0], l = ji(e, r), s = o.fontSize ?? 14, c = [{ t: "path", d: Ma(r, i), fill: o.color }];
  return l && (c.push({ t: "rect", x: l.left, y: l.top, w: l.width, h: l.height, fill: "transparent" }), l.lines.forEach((a, f) => {
    c.push({
      t: "text",
      x: l.left + l.width / 2,
      y: l.top + l.pad + f * l.lineH,
      text: a,
      anchor: "middle",
      baseline: "hanging",
      size: s,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? o.color,
      inert: !0,
      pre: !0
    });
  })), n && c.push({ t: "anchors", pts: [r] }), c;
}
const Vo = 22, Ze = 17, Ln = 12, va = 5;
function La(e, t, n) {
  const o = e[0], i = o.y - Vo, r = o.x, l = [
    { x: r, y: i },
    { x: r + Ze, y: i },
    { x: r + Ze - va, y: i + Ln / 2 },
    { x: r + Ze, y: i + Ln },
    { x: r, y: i + Ln }
  ], s = [
    // fat transparent hit target over pole + banner
    { t: "rect", x: r - 6, y: i - 6, w: Ze + 12, h: Vo + 12, fill: "transparent" },
    { t: "line", a: { x: r, y: i }, b: { x: r, y: o.y }, stroke: n.color, strokeWidth: Math.max(2, n.width + 1), cap: "round" },
    { t: "polygon", pts: l, fill: n.color, stroke: n.color, strokeWidth: 1, join: "round" }
  ];
  return t && s.push({ t: "anchors", pts: [o] }), s;
}
function Aa(e, t, n, o, i) {
  const r = t[0], l = dr(e.points[0].price, i), s = o.fontSize ?? 14, c = xr(l, r, s), a = 100 - (o.transparency ?? 0), f = o.borderColor ?? o.color, h = [
    { t: "path", d: gs(c), fill: $t(dt(o.backgroundColor ?? o.color).hex, a), stroke: f, strokeWidth: 2, join: "round" },
    { t: "text", x: c.x + 10, y: c.y + c.h / 2 + Math.floor(0.35 * s), text: l, size: s, weight: "bold", fill: o.textColor ?? "#ffffff", pre: !0 },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: $t(dt(f).hex, a), stroke: "#0f0f0f", strokeWidth: 1 }
  ];
  return n && h.push({ t: "anchors", pts: [r] }), h;
}
const Ta = 28;
function Sa(e, t, n) {
  const [o] = t, i = e.style.fontSize ?? Ta, r = i / 2, l = [];
  return n && l.push({ t: "rect", x: o.x - r - 2, y: o.y - r - 2, w: i + 4, h: i + 4, fill: "none", stroke: "#2962ff", strokeWidth: 1, dash: "3 3", rx: 3 }), l.push({ t: "glyph", x: o.x - r, y: o.y - r, size: i, glyph: e.glyph ?? "", color: e.style.color }), [{ t: "group", items: l }];
}
const Ca = "#089981", Pa = "#f23645";
function Ba(e, t) {
  const n = [];
  for (const o of e) {
    const i = o.up ? Ca : Pa, r = Math.min(o.openY, o.closeY), l = Math.max(1, Math.abs(o.closeY - o.openY));
    n.push(
      { t: "line", a: { x: o.x, y: o.highY }, b: { x: o.x, y: o.lowY }, stroke: i, strokeWidth: 1 },
      { t: "rect", x: o.x - t / 2, y: r, w: t, h: l, fill: i }
    );
  }
  return n;
}
function Ea(e, t, n, o, i) {
  if (e.kind !== "bar-pattern") return [];
  const [r, l] = t, s = Gi(e, t, i), c = n ? [{ t: "anchors", pts: t }] : [];
  if (!s) {
    const h = { stroke: "#808080", strokeWidth: 1, inert: !0 };
    return [
      { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: 99999 }, ...h },
      { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: 99999 }, ...h },
      { t: "line", a: r, b: l, ...h },
      ...c
    ];
  }
  const a = o.color, f = yt(o);
  return s.lineMode ? [
    { t: "polyline", pts: s.line, fill: "none", stroke: "transparent", strokeWidth: f * 2 },
    { t: "polyline", pts: s.line, fill: "none", stroke: a, strokeOpacity: 0.9, strokeWidth: 2, inert: !0 },
    ...c
  ] : [
    ...s.bars.map((h) => ({ t: "rect", x: h.x - 1 - f, y: h.top - f, w: 2 + 2 * f, h: h.bottom - h.top + 2 * f, fill: "transparent" })),
    {
      t: "group",
      inert: !0,
      items: s.bars.map((h) => ({
        t: "rect",
        x: h.x - 1,
        y: h.top,
        w: 2,
        h: Math.max(1, h.bottom - h.top),
        fill: a,
        fillOpacity: 0.9,
        stroke: a,
        strokeWidth: 1
      }))
    },
    ...c
  ];
}
function Go(e) {
  let t = e >>> 0;
  return () => {
    t += 1831565813;
    let n = Math.imul(t ^ t >>> 15, 1 | t);
    return n ^= n + Math.imul(n ^ n >>> 7, 61 | n), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
const Xo = 14;
function Ia(e, t, n, o, i) {
  if (e.kind !== "ghost-feed") return [];
  if (e.ghost && i && e.points.length >= 2) {
    const M = e.ghost.amplitude, v = Math.max(0, Math.min(1, (o.variance ?? 50) / 100)), L = [];
    let A = 8, C = !1;
    for (let T = 0; T < e.points.length - 1; T++) {
      const E = i.timeToBarIndex(e.points[T].time), W = i.timeToBarIndex(e.points[T + 1].time);
      if (E == null || W == null || E === W) continue;
      C = !0;
      const F = t[T].x <= t[T + 1].x, N = i.priceToY(F ? e.points[T].price : e.points[T + 1].price), I = i.priceToY(F ? e.points[T + 1].price : e.points[T].price);
      if (N == null || I == null) continue;
      const B = Math.min(E, W), R = Math.abs(W - E) - (T === 0 ? 0 : 1), U = R > 1 ? (I - N) / (R - 1) : 0;
      for (let X = 0; X < R; X++) {
        const kt = i.barIndexToTime(B + X), zt = kt == null ? null : i.timeToX(kt);
        if (zt == null) continue;
        if (X > 0) {
          const Se = i.barIndexToTime(B + X - 1), Ce = Se == null ? null : i.timeToX(Se);
          Ce != null && (A = Math.abs(zt - Ce) || A);
        }
        const bt = i.yToPrice(N + X * U);
        if (bt == null) continue;
        const re = Go((e.ghost.seed ^ Math.imul(T, 2654435769) ^ Math.imul(X, 2654435761)) >>> 0), Ae = M * (1 - 2 * re()) * v, Mt = Math.max(1e-9, M * (1 + (0.5 - re()) * v)), gt = Ae - Mt / 2, Xt = gt + re() * Mt, jt = gt + re() * Mt, Te = i.priceToY(bt + Xt), Dt = i.priceToY(bt + gt + Mt), Ne = i.priceToY(bt + gt), Ye = i.priceToY(bt + jt);
        Te == null || Dt == null || Ne == null || Ye == null || L.push({ x: zt, openY: Te, highY: Dt, lowY: Ne, closeY: Ye, up: jt >= Xt });
      }
    }
    if (C) {
      const T = Math.floor(0.3 * A), E = o.ghostCandle ?? dl, W = i.priceToY(e.points[0].price), F = i.priceToY(e.points[0].price + M), N = W != null && F != null ? Math.abs(F - W) : 10, I = [];
      for (const R of L)
        E.drawWick && I.push({ t: "line", a: { x: R.x, y: R.highY }, b: { x: R.x, y: R.lowY }, stroke: E.wickColor, strokeWidth: 1 }), I.push({
          t: "rect",
          x: Math.round(R.x) - T - 0.5,
          y: Math.min(R.openY, R.closeY),
          w: 2 * T + 1,
          h: Math.max(1, Math.abs(R.closeY - R.openY)),
          fill: R.up ? E.upColor : E.downColor,
          stroke: E.drawBorder ? R.up ? E.borderUpColor : E.borderDownColor : "none",
          strokeWidth: 1
        });
      const B = [
        { t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, N * 2) },
        { t: "polyline", pts: t, fill: "none", stroke: "#808080", strokeWidth: 1, inert: !0 },
        { t: "group", inert: !0, opacity: 1 - (o.transparency ?? 50) / 100, items: I }
      ];
      return n && B.push({ t: "anchors", pts: t }), B;
    }
  }
  const [r, l] = t, s = Math.min(r.x, l.x), c = Math.max(r.x, l.x), a = Math.min(r.y, l.y), f = Math.max(r.y, l.y), h = c - s, d = f - a, u = Math.round((e.points[0].price + e.points[1].price) * 1e3) ^ ((H(e.points[0].time) ?? 0) | 0), x = Go(u), p = h / Xo, y = Math.max(1, p * 0.6), b = d * 0.06, g = d * 0.12;
  let m = a + d / 2;
  const w = [];
  for (let M = 0; M < Xo; M++) {
    const v = m, L = (x() - 0.5) * 2 * g;
    let A = v + L;
    A = Math.max(a + b, Math.min(f - b, A));
    const C = Math.min(v, A) - x() * b, T = Math.max(v, A) + x() * b;
    w.push({ x: s + p * (M + 0.5), openY: v, highY: C, lowY: T, closeY: A, up: A <= v }), m = A;
  }
  const k = [
    { t: "rect", x: s, y: a, w: h, h: d, fill: o.color, fillOpacity: 0.04, stroke: o.color, strokeWidth: o.width, dash: "4 3" },
    // dotted guide line through the walk's midline (matches the icon)
    { t: "line", a: { x: s, y: a + d / 2 }, b: { x: c, y: a + d / 2 }, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3", inert: !0 },
    { t: "group", inert: !0, items: Ba(w, y) }
  ];
  if (n)
    for (const M of at(r, l))
      k.push({ t: "circle", cx: M.x, cy: M.y, r: 6, fill: "#fff", stroke: o.color, strokeWidth: 1.5, cursor: "nwse-resize" });
  return k;
}
const $a = "#2e2e2e", Ra = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" };
function za(e, t, n, o) {
  const i = n / 2, r = 10 + i, l = Math.min(e.y, t.y), s = Math.max(e.y, t.y);
  let c;
  if (e.y > t.y) {
    c = l - r;
    const a = i - c;
    if (a > 0) {
      const f = s + r;
      f + i <= o ? c = f : c += a;
    }
  } else {
    c = s + r;
    const a = c + i - o;
    if (a > 0) {
      const f = l - r;
      f - i >= 0 ? c = f : c -= a;
    }
  }
  return c;
}
function go(e, t, n, o, i) {
  const r = (f) => f !== !1, l = [], s = (f, h) => l.push(V(n, { id: "stats-row", text: f, row: l.length, parts: h })), [c, a] = e.points;
  if (!c || !a) return l;
  if (o) {
    const f = c.price, h = a.price, d = h - f, u = (n == null ? void 0 : n.pipSize()) ?? 0.01, x = Math.max(0, Math.min(8, Math.round(-Math.log10(u)))), p = r(t.showPriceRange), y = r(t.showPercentPriceRange), b = r(t.showPipsPriceRange);
    let g = "";
    const m = f !== 0 ? 100 * d / Math.abs(f) : null;
    if (p && (g += we(d, x)), y) {
      const k = m ?? 0;
      p && (g += " ("), g += Me(Math.round(k * 100) / 100, 2), p && (g += ")");
    }
    const w = Math.round(d / u);
    if (b && (p ? g += y ? " " : ", " : y && (g += ", "), g += we(w, 0)), g) {
      const k = Tt(n, { id: "price-range", text: g, change: d, percent: m, pips: w, digits: x, price0: f, price1: h });
      s(k.text, [k]);
    }
  }
  if (i) {
    const f = r(t.showBarsRange), h = r(t.showDateTimeRange), d = r(t.showVolume), u = H(c.time), x = H(a.time), p = (n == null ? void 0 : n.timeToBarIndex(c.time)) ?? null, y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, b = [];
    if (f && p != null && y != null) {
      const g = y - p, m = `${nt(g)} bars`;
      b.push({ kind: "bars", part: Tt(n, { id: "bars-range", text: m, bars: g }) });
    }
    if (h && u != null && x != null) {
      const g = co(u, x, (n == null ? void 0 : n.timeInfo().intraday) ?? !0), m = ao(g);
      b.push({ kind: "span", part: Tt(n, { id: "time-span", text: m, seconds: g }) });
    }
    if (b.length) {
      const g = b.map((m) => m.part);
      if (b.every((m) => m.part.text === "")) s("", g);
      else {
        let m = "";
        for (const w of b)
          w.part.text && (w.kind === "bars" ? m += w.part.text : m += (m ? ", " : "") + w.part.text);
        m && s(m, g);
      }
    }
    if (d && n && u != null && x != null) {
      const g = bn(n.bars(), Math.min(u, x), Math.max(u, x));
      let m = 0, w = !1;
      for (const k of g)
        k.volume != null && (m += k.volume, w = !0);
      if (w) {
        const k = `Vol ${bc(m)}`, M = Tt(n, { id: "volume", text: k, volume: m });
        s(M.text, [M]);
      }
    }
  }
  return l;
}
function Da(e, t, n, o, i, r) {
  if (!i.length) return [];
  const l = r.fontSize ?? 12, s = l * 0.4 + l / 3, c = l * 0.2 + l / 3, a = i.map((x) => ht(x, l)), f = (a.length ? Math.max(...a) : 0) + s * 2, h = l * i.length + 8 * Math.max(0, i.length - 1) + c * 2, d = za(t, n, h, o), u = [];
  return r.fillLabelBackground !== !1 && u.push({ t: "rect", x: e - f / 2, y: d - h / 2, w: f, h, rx: 4, fill: r.labelBackgroundColor ?? $a, shadow: Ra }), i.forEach((x, p) => {
    u.push({ t: "text", x: e, y: d - h / 2 + c + p * (l + 8) + l / 2, text: x, size: l, fill: r.textColor ?? "#ffffff", anchor: "middle", baseline: "central" });
  }), [{ t: "group", inert: !0, items: u }];
}
function Yr(e, t, n) {
  const o = n.text ?? "";
  if (o === "") return null;
  const i = n.customTextSize ?? 12, r = o.split(`
`), l = Math.ceil(i), s = Math.round((e.y + t.y) / 2);
  return { x: (e.x + t.x) / 2, cy: s, top: s - r.length * l / 2, lines: r, lineH: l, fs: i };
}
function Oa(e, t, n) {
  const o = Yr(e, t, n);
  if (!o || !Fe(o.lines)) return { items: [], clip: void 0 };
  const i = o.fs / 3, r = Sr({ x: o.x, y: o.cy }, 0, o.lines, o.fs, o.lineH, i, i, "middle", "center", !!n.customTextBold, !!n.customTextItalic);
  return r.length ? { items: [{ t: "clip", name: "text", polys: [r] }], clip: "text" } : { items: [], clip: void 0 };
}
function Wa(e, t, n) {
  const o = Yr(e, t, n);
  return o ? o.lines.map((i, r) => ({
    t: "text",
    x: o.x,
    y: o.top + r * o.lineH,
    text: i,
    anchor: "middle",
    baseline: "hanging",
    size: o.fs,
    weight: n.customTextBold ? 700 : 400,
    fontStyle: n.customTextItalic ? "italic" : "normal",
    fill: n.customTextColor ?? "#2962ff",
    inert: !0,
    pre: !0
  })) : [];
}
function Fa(e) {
  return e.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (e.transparency ?? 85)) / 100));
}
function mo(e, t, n, o, i) {
  const r = Fa(i);
  return { t: "rect", x: e, y: t, w: n, h: o, fill: r > 0 ? i.backgroundColor ?? i.color : "transparent", fillOpacity: r > 0 ? r : 1 };
}
const Yt = (e, t, n) => ({ t: "line", a: e, b: t, stroke: n.color, strokeWidth: n.width, cap: "round" }), fn = (e, t, n) => ({
  t: "path",
  d: kn(e, t, n.width),
  fill: "none",
  stroke: n.color,
  strokeWidth: n.width,
  cap: "round",
  join: "round"
});
function wo(e, t, n, o, i, r, l, s, c) {
  const a = Oa(n, o, s), f = [
    ...a.items,
    ...e,
    { t: "group", clip: a.clip, items: t },
    ...Da((n.x + o.x) / 2, n, o, l, c, s),
    ...Wa(i[0], i[1], s)
  ];
  return r && f.push({ t: "anchors", pts: i }), f;
}
function Ha(e, t, n, o, i, r, l) {
  if (e.kind !== "price-range") return [];
  const [s, c] = t, a = r.extendLeft ? 0 : Math.min(s.x, c.x), f = r.extendRight ? o : Math.max(s.x, c.x), h = Math.round((s.x + c.x) / 2), d = go(e, r, l, !0, !1), u = [Yt({ x: h, y: s.y }, { x: h, y: c.y }, r)];
  Math.abs(c.y - s.y) >= 15 * r.width && u.push(fn({ x: h, y: s.y }, { x: h, y: c.y }, r));
  const x = [
    mo(a, Math.min(s.y, c.y), Math.max(1, f - a), Math.abs(c.y - s.y), r),
    Yt({ x: a, y: s.y }, { x: f, y: s.y }, r),
    Yt({ x: a, y: c.y }, { x: f, y: c.y }, r)
  ];
  return wo(x, u, s, c, t, n, i, r, d);
}
function _a(e, t, n, o, i, r) {
  if (e.kind !== "date-range") return [];
  const [l, s] = t, c = i.extendTop ? 0 : Math.min(l.y, s.y), a = i.extendBottom ? o : Math.max(l.y, s.y), f = Math.round((l.y + s.y) / 2), h = go(e, i, r, !1, !0), d = [Yt({ x: l.x, y: f }, { x: s.x, y: f }, i)];
  Math.abs(s.x - l.x) >= 15 * i.width && d.push(fn({ x: l.x, y: f }, { x: s.x, y: f }, i));
  const u = [
    mo(Math.min(l.x, s.x), c, Math.max(1, Math.abs(s.x - l.x)), Math.max(1, a - c), i),
    Yt({ x: l.x, y: c }, { x: l.x, y: a }, i),
    Yt({ x: s.x, y: c }, { x: s.x, y: a }, i)
  ];
  return wo(u, d, l, s, t, n, o, i, h);
}
function Na(e, t, n, o, i, r) {
  if (e.kind !== "date-and-price-range") return [];
  const [l, s] = t, c = Math.round((l.y + s.y) / 2), a = Math.round((l.x + s.x) / 2), f = go(e, i, r, !0, !0), h = i.drawBorder ? i.borderWidth ?? 1 : 0, d = h / 2, u = l.x + Math.sign(s.x - l.x) * d, x = s.x + Math.sign(l.x - s.x) * d, p = l.y + Math.sign(s.y - l.y) * d, y = s.y + Math.sign(l.y - s.y) * d, b = [mo(Math.min(l.x, s.x), Math.min(l.y, s.y), Math.max(1, Math.abs(s.x - l.x)), Math.max(1, Math.abs(s.y - l.y)), i)];
  h > 0 && b.push({ t: "rect", x: Math.min(l.x, s.x), y: Math.min(l.y, s.y), w: Math.abs(s.x - l.x), h: Math.abs(s.y - l.y), fill: "none", stroke: i.borderColor ?? i.color, strokeWidth: h });
  const g = [
    Yt({ x: u, y: c }, { x, y: c }, i),
    Yt({ x: a, y: p }, { x: a, y }, i)
  ];
  return Math.abs(s.x - l.x) >= 25 * i.width && g.push(fn({ x: u, y: c }, { x, y: c }, i)), Math.abs(s.y - l.y) >= 25 * i.width && g.push(fn({ x: a, y: p }, { x: a, y }, i)), wo(b, g, l, s, t, n, o, i, f);
}
function Ya(e, t, n, o, i, r) {
  const l = i.regressionLines ?? ui, s = Di(e, r, o);
  if (!s) {
    const d = [{ t: "line", a: t[0], b: t[1], stroke: l.base.color, strokeWidth: l.base.width, dash: $({ ...i, lineStyle: l.base.style }), cap: "round" }];
    return n && d.push({ t: "anchors", pts: t }), d;
  }
  const c = [
    { seg: s.lower, st: l.down },
    { seg: s.center, st: l.base },
    { seg: s.upper, st: l.up }
  ].filter((d) => !!d.seg && d.st.visible), a = J(i), f = [];
  a > 0 && c.slice(1).forEach((d, u) => {
    const x = c[u].seg;
    f.push({ t: "polygon", pts: [x[0], x[1], d.seg[1], d.seg[0]], fill: d.st.color, fillOpacity: a, stroke: "none", inert: !0 });
  });
  for (const d of c)
    f.push(
      { t: "hit", a: d.seg[0], b: d.seg[1], width: 12 },
      { t: "line", a: d.seg[0], b: d.seg[1], stroke: d.st.color, strokeWidth: d.st.width, dash: $({ ...i, lineStyle: d.st.style }), cap: "round" }
    );
  const h = s.lower;
  if (i.showPearsons !== !1 && h) {
    const d = V(r, {
      id: "pearson",
      text: nt(s.pearsons),
      r: s.pearsons
    });
    f.push({ t: "text", x: h[0].x, y: h[0].y + 4, text: d, anchor: "middle", baseline: "hanging", size: 12, fill: l.down.color, inert: !0 });
  }
  return n && f.push({ t: "anchors", pts: s.anchors }), f;
}
function Ua(e, t, n, o, i, r) {
  const l = $(i), s = Fi(e, r), c = [{ t: "circle", cx: t[0].x, cy: t[0].y, r: 12, fill: "transparent" }];
  if (n && c.push({ t: "anchors", pts: t }), s.line.length < 2) {
    const h = { x: o, y: t[0].y };
    return [
      { t: "hit", a: t[0], b: h, width: 12 },
      { t: "line", a: t[0], b: h, stroke: i.color, strokeWidth: i.width, dash: l },
      ...c
    ];
  }
  const a = [], f = (h, d, u, x) => [
    { t: "polyline", pts: h, fill: "none", stroke: "transparent", strokeWidth: 12, join: "round" },
    { t: "polyline", pts: h, fill: "none", stroke: d, strokeWidth: u, dash: x, join: "round" }
  ];
  for (const h of s.bands)
    if (!(h.upper.length < 2 || h.lower.length < 2)) {
      i.fillBackground !== !1 && h.index === 0 && a.push({ t: "polygon", pts: [...h.upper, ...h.lower.slice().reverse()], fill: i.backgroundColor ?? "#4caf50", fillOpacity: J({ ...i, transparency: i.transparency ?? 95 }), stroke: "none", inert: !0 });
      for (const [d, u] of [["upper", h.upper], ["lower", h.lower]]) {
        const x = En(i, h.index, d);
        x.visible && a.push(...f(u, x.color, x.width));
      }
    }
  return a.push(...f(s.line, i.color, i.width, l), ...c), a;
}
const jo = (e) => e === "dashed" ? "6 4" : e === "dotted" ? "2 3" : void 0;
function Va(e) {
  return ki(e, Ga);
}
function Ga(e) {
  const t = Math.abs(e), n = (o, i) => `${(e < 0 ? -o : o).toFixed(o >= 100 ? 0 : o >= 10 ? 1 : 2)}${i}`;
  return t >= 1e9 ? n(t / 1e9, "B") : t >= 1e6 ? n(t / 1e6, "M") : t >= 1e3 ? n(t / 1e3, "K") : String(Math.round(e));
}
function Ur(e, t, n) {
  const o = to(n.kind, n.style), { left: i, right: r, top: l, bottom: s, vp: c } = e, a = Math.max(1, r - i), f = Math.max(0, Math.min(100, o.percentWidth)) / 100 * a, h = o.placement === "right", d = (p) => {
    const y = t.priceToY(c.lo + (p + 1) * c.step) ?? l, b = t.priceToY(c.lo + p * c.step) ?? s;
    return { y: Math.min(y, b), h: Math.abs(b - y) };
  }, u = [];
  if (o.visible) {
    const p = o.volume === "delta" ? c.maxDelta : c.maxTotal, y = 11;
    c.rows.forEach((b, g) => {
      const m = d(g), w = g >= c.vaFrom && g <= c.vaTo, k = w ? o.vaUpColor : o.upColor, M = w ? o.vaDownColor : o.downColor, v = Math.max(1, m.h - 1), L = (T) => p > 0 ? T / p * f : 0, A = o.volume === "total" ? [{ w: L(b.up + b.down), color: k }] : o.volume === "delta" ? [{ w: L(Math.abs(b.up - b.down)), color: b.up >= b.down ? k : M }] : [{ w: L(b.up), color: k }, { w: L(b.down), color: M }];
      let C = 0;
      for (const T of A) {
        const E = h ? r - C - T.w : i + C;
        u.push({ t: "rect", x: E, y: m.y, w: T.w, h: v, fill: T.color }), C += T.w;
      }
      if (o.showValues && m.h >= y - 2) {
        const T = o.volume === "delta" ? b.up - b.down : b.up + b.down, E = Va(T), W = V(t, { id: "volume", text: E, volume: T });
        u.push({
          t: "text",
          x: h ? r - C - 4 : i + C + 4,
          y: m.y + m.h / 2,
          text: W,
          size: y,
          fill: o.valuesColor,
          anchor: h ? "end" : "start",
          baseline: "central"
        });
      }
    });
  }
  const x = (p, y) => {
    const b = t.priceToY(p);
    b != null && u.push({ t: "line", a: { x: i, y: b }, b: { x: r, y: b }, stroke: y.color, strokeWidth: y.width, dash: jo(y.style) });
  };
  if (o.vah.visible && x(c.lo + (c.vaTo + 1) * c.step, o.vah), o.val.visible && x(c.lo + c.vaFrom * c.step, o.val), o.poc.visible && x(c.lo + (c.poc + 0.5) * c.step, o.poc), c.developing) {
    const p = (y, b) => {
      if (!b.visible) return;
      const g = [];
      for (const m of c.developing) {
        const w = t.timeToX(m.time), k = t.priceToY(y(m));
        w == null || k == null || (g.length && g.push({ x: w, y: g[g.length - 1].y }), g.push({ x: w, y: k }));
      }
      g.length > 1 && u.push({ t: "polyline", pts: g, fill: "none", stroke: b.color, strokeWidth: b.width, dash: jo(b.style) });
    };
    p((y) => y.poc, o.developingPoc), p((y) => y.vah, o.developingVah), p((y) => y.val, o.developingVal);
  }
  return [
    { t: "rect", x: i, y: l, w: a, h: Math.max(1, s - l), fill: o.boxColor },
    { t: "group", inert: !0, items: u }
  ];
}
function Xa(e, t, n, o) {
  const i = Ui(e, t, o), r = i && o ? Ur(i, o, e) : [];
  return n && r.push({ t: "anchors", pts: t }), r;
}
function ja(e, t, n, o) {
  const i = Yi(e, t, o), r = i && o ? Ur(i, o, e) : [];
  return n && r.push({ t: "anchors", pts: [t[0]] }), r;
}
const qo = /* @__PURE__ */ new Map();
function qa(e, t) {
  let n = qo.get(t);
  n || (n = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }), qo.set(t, n));
  const o = n.formatToParts(new Date(e * 1e3)), i = (r) => {
    var l;
    return ((l = o.find((s) => s.type === r)) == null ? void 0 : l.value) ?? "";
  };
  return { y: Number(i("year")), m: Number(i("month")), d: Number(i("day")), wd: i("weekday"), hh: i("hour"), mi: i("minute"), ss: i("second") };
}
const An = (e, t) => String(e).padStart(t, "0");
function Za(e, t) {
  const n = qa(e, t);
  return { date: `${An(n.y, 4)}-${An(n.m, 2)}-${An(n.d, 2)}`, time: `${n.hh}:${n.mi}` };
}
const Qe = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABrSURBVAjXZY6hEYNAAAT3qSDiC8C/oAdmMoPE4BH0AzpVxNPGv6YBKsAsgoGInFyxewHASE+i8A07ALZqdjGrLWBUB1BfDmrEyQwXArNTRWLl2sealVRReAPQcLDRUR4XgKMaf8X5Lob/Xyfn/EVVT/SYuwAAAABJRU5ErkJggg==", w: 9, h: 9 }, Ka = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAQAAADI+WwIAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABmSURBVAjXbc69DYJgGEXhl1hIgh2dC1iygiVxCJiGhiVYwebrmIEhbCwd4bEgBvm53T05N7kRh8n2SHPgecAWVuC2hldwn0uSnCMUPmh/TsLkYkS3TE8GvPH0/0ymx0u+fRBq5dK/9HY/yav86zUAAAAASUVORK5CYII=", w: 11, h: 10 }, Qa = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaNRspWkcAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NTMrMDA6MDBfVQ5CAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjUzKzAwOjAwLgi2/gAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo1MyswMDowMHkdlyEAAAA+SURBVAjXbc6xDcAwDANBQqt4RQ1kTXopnCox28c/mNxmaZUkSltJNLZSNvqwjTEH5RUGjErqnv+Lt/znxAO9NkjVcyALswAAAABJRU5ErkJggg==", w: 9, h: 9 };
function Tn(e, t, n, o, i, r, l, s) {
  const c = l.fontSize ?? 12, a = 4, f = c / 3, h = Math.max(...i.map((x) => ht(x, c))) + a * 2, d = c * i.length + f * 2, u = n === "bottom" ? t - o - d : n === "top" ? t + o : t - d / 2 + o;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e - h / 2, y: u, w: h, h: d, rx: 4, fill: r, stroke: s ?? "none", strokeWidth: s ? 1 : 0 },
      ...i.map((x, p) => ({
        t: "text",
        x: e,
        y: u + f + p * c + c / 2,
        text: x,
        anchor: "middle",
        baseline: "central",
        size: c,
        fill: l.textColor ?? "#ffffff"
      }))
    ]
  };
}
function Zo(e, t, n, o, i, r) {
  const l = eo(e, t, r);
  if (!l) return [];
  const [s, c] = t, a = e.points[0].price, f = Math.min(s.x, c.x), h = Math.max(s.x, c.x), d = Math.max(8, h - f), u = (f + h) / 2, x = dt(i.stopColor ?? "#f23645").hex, p = dt(i.targetColor ?? "#089981").hex, y = i.stopTransparency ?? 80, b = i.targetTransparency ?? 80, g = $t(p, 100 - b), m = $t(x, 100 - y), { yStop: w, yTarget: k, stop: M, profit: v } = l, L = i.accountSize ?? 1e3, { qty: A, shown: C } = Cl(i, a, M), T = (Pe) => parseFloat(Pe.toFixed(2)), E = T(L + v * A), W = T(L - M * A), F = M > 0 ? Math.round(100 * v / M) / 100 : 0, N = o === "long" ? 1 : -1, I = Pl(e, o, a - N * M, a + N * v, r), B = I ? (I.closePrice - a) * N : null, R = (r == null ? void 0 : r.pipSize()) ?? 0.01, U = Math.max(0, Math.min(8, Math.round(-Math.log10(R)))), X = Co(i, "tp", v, a, R, U, E, v * A, r), kt = Co(i, "sl", M, a, R, U, W, -M * A, r), zt = Al(i, B, !!(I != null && I.closed), C, F, U, r), bt = zt ? zt.split(`
`) : [], re = B != null && B < 0 ? x : B != null && B > 0 ? p : i.color, Ae = (Pe) => {
    var vo;
    const Mo = (vo = ((r == null ? void 0 : r.bars()) ?? [])[Pe]) == null ? void 0 : vo.time;
    return Mo != null && r ? r.timeToX(Mo) : null;
  }, Mt = I && r ? r.priceToY(I.closePrice) : null, gt = (I == null ? void 0 : I.entryIndex) != null ? Ae(I.entryIndex) : c.x, Xt = (I == null ? void 0 : I.closeIndex) != null ? Ae(I.closeIndex) : c.x, jt = gt != null && Xt != null && Mt != null && gt !== Xt ? { x: Math.min(gt, Xt), y: Math.min(s.y, Mt), w: Math.abs(Xt - gt), h: Math.abs(Mt - s.y) } : null, Te = I ? Ae(I.closed ? I.closeIndex : I.barIndex) : null, Dt = (I == null ? void 0 : I.entryIndex) != null && gt != null && Te != null && Mt != null ? { from: { x: gt, y: s.y }, to: { x: Te, y: Mt } } : null, Ne = n || !!i.showStats, Ye = Math.max(
    0,
    ht(X, i.fontSize ?? 12),
    ht(kt, i.fontSize ?? 12),
    ...bt.map((Pe) => ht(Pe, i.fontSize ?? 12))
  ) + 8, Se = h - f - Ye - 6 <= 8, Ce = Se ? 14 : 0, ll = Se ? (k < w ? 1 : -1) * (v > M ? -1 : 1) * (0.5 * ((i.fontSize ?? 12) * 2 + 2 * (i.fontSize ?? 12) / 3) + 6 + 8) : 0, vt = [
    { t: "rect", x: f, y: Math.min(k, w), w: d, h: Math.abs(k - w), fill: "transparent" },
    // profit + stop zones; the P&L zone from the actual entry to the actual
    // close (or the close point) between the entry and close prices, alpha
    // 1 − (transparency / 100)^3
    { t: "rect", x: f, y: Math.min(s.y, w), w: d, h: Math.abs(w - s.y), fill: m }
  ];
  return jt && B != null && B < 0 && vt.push({ t: "rect", ...jt, fill: x, fillOpacity: 1 - (y / 100) ** 3 }), vt.push({ t: "rect", x: f, y: Math.min(s.y, k), w: d, h: Math.abs(k - s.y), fill: g }), jt && B != null && B > 0 && vt.push({ t: "rect", ...jt, fill: p, fillOpacity: 1 - (b / 100) ** 3 }), Dt && vt.push(
    { t: "line", a: Dt.from, b: Dt.to, stroke: i.color, strokeWidth: 1, dash: "6 4", inert: !0 },
    { t: "path", d: kn(Dt.from, Dt.to, 1), fill: "none", stroke: i.color, strokeWidth: 1, inert: !0 }
  ), vt.push(
    { t: "line", a: { x: f, y: s.y }, b: { x: h, y: s.y }, stroke: i.color, strokeWidth: i.width },
    { t: "line", a: { x: f, y: k }, b: { x: h, y: k }, stroke: g, strokeWidth: i.width },
    { t: "line", a: { x: f, y: w }, b: { x: h, y: w }, stroke: m, strokeWidth: i.width }
  ), Ne && (X && vt.push(Tn(u, k, k < s.y ? "bottom" : "top", Ce, [X], p, i)), bt.length > 0 && vt.push(Tn(u, s.y, "middle", ll, bt, re, i, "#ffffff")), kt && vt.push(Tn(u, w, w > s.y ? "top" : "bottom", Ce, [kt], x, i))), n && vt.push({ t: "anchors", pts: l.anchors, squares: ie.position }), vt;
}
const Ja = "#202020", Ko = Qe.w;
function Qo(e, t, n) {
  const o = H(e);
  if (o == null) return "";
  const i = (n == null ? void 0 : n.timeInfo()) ?? { timeZone: "UTC", intraday: !0 }, { date: r, time: l } = Za(o, i.timeZone), s = i.intraday ? `${r}${t}${l}` : r;
  return V(n, {
    id: "forecast-date",
    text: s,
    time: o,
    timeZone: i.timeZone,
    intraday: i.intraday
  });
}
function Jo(e) {
  const t = (d) => ht(d.text, d.size) + (d.clockThen ? Ko + 2 * ht(" ", d.size) + ht(d.clockThen, d.size) : 0), n = Math.max(...e.rows.map(t)) + 12, o = e.height, i = Math.max(20, Math.min(n - 15, e.cx + n - e.paneW + 5)), r = e.cx - i, l = e.below ? e.y + 11 : e.y - 11 - o, s = e.below ? l : l + o, c = e.y + (e.below ? 3 : -3);
  let a = l + 4;
  const f = [
    { t: "rect", x: r, y: l, w: n, h: o, rx: 3, fill: e.bg, fillOpacity: e.opacity, stroke: e.stroke, strokeOpacity: e.opacity, strokeWidth: 2 },
    { t: "path", d: `M ${e.cx - 5} ${s} L ${e.cx} ${c} L ${e.cx + 5} ${s} Z`, fill: e.bg, fillOpacity: e.opacity },
    { t: "circle", cx: e.cx, cy: e.y, r: 3, fill: Ja }
  ];
  for (const d of e.rows) {
    const u = d.dy != null ? l + d.dy : a;
    if (a = u + d.size + 4, f.push({ t: "text", x: r + 6, y: u, text: d.text, size: d.size, fill: e.fg, baseline: "hanging" }), d.clockThen) {
      const x = r + 6 + ht(d.text, d.size) + ht(" ", d.size);
      f.push(
        { t: "image", href: Qe.href, x, y: u + 1, w: Qe.w, h: Qe.h },
        { t: "text", x: x + Ko + ht(" ", d.size), y: u, text: d.clockThen, size: d.size, fill: e.fg, baseline: "hanging" }
      );
    }
  }
  const h = e.banner;
  if (h) {
    const u = h.above ? l - 18 - 2 : l + o + 2, x = pc(h.text, 14), p = r + Math.round((n - x) / 2), y = h.icon, b = h.above ? u + Math.abs(18 - y.h) / 2 : u + 8 - Math.abs(18 - y.h) / 2;
    f.push(
      { t: "rect", x: r - 1, y: u, w: n + 2, h: 18, rx: 5, fill: h.bg, fillOpacity: e.opacity },
      { t: "text", x: p, y: u + 3, text: h.text, size: 14, weight: "bold", fill: h.fg, baseline: "hanging" },
      { t: "image", href: y.href, x: p - y.w - 4, y: b, w: y.w, h: y.h }
    );
  }
  return { t: "group", inert: !0, items: f };
}
function tf(e, t, n, o, i, r) {
  if (e.kind !== "position-forecast") return [];
  const [l, s] = t, c = s.y <= l.y, a = Hi(l, s), f = a[a.length - 2] ?? l, h = Math.hypot(s.x - f.x, s.y - f.y) || 1, d = (s.x - f.x) / h, u = (s.y - f.y) / h, x = Math.max(8, 4 * i.width), p = s.x - d * x, y = s.y - u * x, b = [s, { x: p - u * (x / 2), y: y + d * (x / 2) }, { x: p + u * (x / 2), y: y - d * (x / 2) }], g = e.points[1].price - e.points[0].price, m = e.points[0].price !== 0 ? g / Math.abs(e.points[0].price) * 100 : 0, w = H(e.points[0].time), k = H(e.points[1].time), M = w != null && k != null ? co(w, k, (r == null ? void 0 : r.timeInfo().intraday) ?? !0) : null, v = M != null ? ao(M) : "", L = (r == null ? void 0 : r.pipSize()) ?? 0.01, A = Math.max(0, Math.min(8, Math.round(-Math.log10(L)))), C = Yl(e, r), T = e.points[0].price, E = e.points[1].price, W = V(r, {
    id: "forecast",
    text: `${we(g, A)} (${Me(Math.round(m * 100) / 100, 2)})${v ? ` in ${v}` : ""}`,
    change: g,
    percent: m,
    seconds: M,
    digits: A
  }), F = V(r, {
    id: "price",
    text: ee(T, A),
    price: T,
    digits: A
  }), N = V(r, {
    id: "price",
    text: ee(E, A),
    price: E,
    digits: A
  }), I = Math.max(0, Math.min(1, (100 - (i.transparency ?? 10)) / 100)), B = [
    { t: "polyline", pts: a, fill: "none", stroke: "transparent", strokeWidth: 12 },
    { t: "polyline", pts: a, fill: "none", stroke: i.color, strokeWidth: i.width, join: "round" },
    { t: "polygon", pts: b, fill: i.color, stroke: i.color, strokeWidth: 1, join: "round" },
    // source balloon on the direction side; target balloon opposite
    Jo({
      cx: l.x,
      y: l.y,
      below: c,
      paneW: o,
      height: 32,
      rows: [
        { text: F, size: 12, dy: 4 },
        { text: Qo(e.points[0].time, " ", r), size: 10, dy: 18 }
      ],
      bg: i.sourceBackColor ?? "#2962FF",
      stroke: i.sourceStrokeColor ?? "#2962FF",
      fg: i.sourceTextColor ?? "#ffffff",
      opacity: I
    }),
    Jo({
      cx: s.x,
      y: s.y,
      below: !c,
      paneW: o,
      height: 38,
      rows: [
        { text: W, size: 14, dy: 5 },
        { text: N, size: 11, dy: 22, clockThen: Qo(e.points[1].time, "  ", r) }
      ],
      bg: i.targetBackColor ?? "#2962FF",
      stroke: i.targetStrokeColor ?? "#2962FF",
      fg: i.targetTextColor ?? "#ffffff",
      opacity: I,
      banner: C === "waiting" ? void 0 : {
        text: V(r, { id: "caption", text: C === "success" ? "SUCCESS" : "FAILURE" }),
        icon: C === "success" ? Ka : Qa,
        bg: C === "success" ? i.successBackground ?? "#4caf50" : i.failureBackground ?? "#F23645",
        fg: C === "success" ? i.successTextColor ?? "#ffffff" : i.failureTextColor ?? "#ffffff",
        above: c
      }
    })
  ];
  return n && B.push({ t: "anchors", pts: t }), B;
}
const Vr = { dx: 0, dy: 2, blur: 4, color: "rgba(0,0,0,0.4)" }, ef = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" }, _e = (e) => $t(dt(e).hex, 50);
function nf(e, t, n, o, i = null) {
  const r = e.style, l = fr(e, t, i), s = Pt(e).faint, c = Math.max(1, Math.round(Math.max((r.fontSize ?? 14) / 12, 1))), a = n ? "#2962ff" : o ? "rgba(41, 98, 255, 0.4)" : null, f = l.box, h = [
    {
      t: "rect",
      x: f.left,
      y: f.top,
      w: f.width,
      h: f.height,
      fill: r.fillBackground ? $t(dt(r.backgroundColor ?? r.color).hex, 100 - (r.transparency ?? 75)) : "transparent"
    }
  ];
  if (r.drawBorder && h.push({ t: "rect", x: f.left - c / 2, y: f.top - c / 2, w: f.width + c, h: f.height + c, fill: "none", stroke: r.borderColor ?? "#707070", strokeWidth: c, inert: !0 }), h.push(G(l, s ? _e(r.color) : r.color, r.bold, r.italic)), a) {
    const d = r.drawBorder ? c : 0;
    h.push({
      t: "path",
      d: `M ${f.left - d - 2} ${f.top - d - 2} h ${f.width + 2 * d + 4} v ${f.height + 2 * d + 4} h ${-(f.width + 2 * d + 4)} Z M ${f.left - d} ${f.top - d} v ${f.height + 2 * d} h ${f.width + 2 * d} v ${-(f.height + 2 * d)} Z`,
      fill: a,
      fillRule: "evenodd",
      inert: !0
    });
  }
  return n && r.wordWrap && h.push({ t: "anchors", pts: [{ x: f.left + f.width, y: f.top + f.height / 2 }] }), h;
}
function of(e, t, n, o, i = null) {
  const r = e.style, l = [{ t: "path", d: ps, transform: `translate(${t.x - 12} ${t.y - 30})`, fill: r.color, fillRule: "evenodd" }];
  if (!n) return l;
  const s = ur(e, t, o, i), c = Pt(e).faint, a = r.textColor ?? "#dbdbdb", f = [];
  return r.fillBackground !== !1 && f.push({ t: "path", d: Fo(s, t.x), fill: $t(dt(r.backgroundColor ?? "#2e2e2e").hex, 100 - (r.transparency ?? 0)), shadow: Vr }), r.drawBorder && f.push({ t: "path", d: Fo(s, t.x), fill: "none", stroke: r.borderColor ?? "#4a4a4a", strokeWidth: 1, inert: !0 }), s.lines.forEach((h, d) => {
    f.push({
      t: "text",
      x: s.left + 12,
      y: s.top + 12 + s.fs / 2 + d * (s.fs + 5),
      text: h,
      baseline: "central",
      size: s.fs,
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: c ? _e(a) : a,
      pre: !0,
      inert: !0
    });
  }), l.push({ t: "group", items: f }, { t: "anchors", pts: [t] }), l;
}
function rf(e, t, n, o, i = null) {
  const [r, l] = t;
  if (!l) return [];
  const { txt: s, faint: c, fs: a, box: f } = ar(e, o, r, l, i), h = f.left, d = f.top, u = f.width, x = f.height, p = o.color ?? "#dbdbdb", y = [
    { t: "hit", a: r, b: l, width: 12 },
    { t: "line", a: r, b: l, stroke: p, strokeWidth: 1 },
    { t: "circle", cx: r.x, cy: r.y, r: 2, fill: p },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#1f1f1f", strokeWidth: 1 },
    {
      t: "rect",
      x: h,
      y: d,
      w: u,
      h: x,
      rx: 4,
      fill: o.fillBackground === !1 ? "transparent" : o.backgroundColor ?? "#2e2e2e",
      stroke: o.drawBorder ? o.borderColor ?? "#4a4a4a" : void 0,
      strokeWidth: o.drawBorder ? 1 : void 0,
      shadow: o.fillBackground === !1 && !o.drawBorder ? void 0 : Vr
    },
    {
      t: "text",
      x: h + 8,
      y: d + x / 2,
      text: s,
      size: a,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? "#dbdbdb",
      baseline: "central",
      opacity: c ? 0.6 : 1
    }
  ];
  return n && y.push({ t: "anchors", pts: t }), y;
}
function lf(e, t, n, o, i = null) {
  const [r] = t, { l, r: s } = hr(e, r, i), c = Pt(e).faint, a = o.textColor ?? "#ffffff", f = l.box, h = [
    {
      t: "path",
      d: ys(f.left, f.top, f.width, f.height, [s, s, s, 2]),
      fill: $t(dt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 0)),
      stroke: o.borderColor ?? o.color,
      strokeWidth: 2
    },
    G(l, c ? _e(a) : a)
  ];
  return n && h.push({ t: "anchors", pts: t }), h;
}
function sf(e, t, n, o, i) {
  const r = n ? lo(e, t, n, o) : null;
  if (!r) return [];
  const l = [{ t: "line", a: { x: r.x, y: r.poleStart }, b: { x: r.x, y: r.poleEnd }, stroke: qt.pole, strokeWidth: 1 }];
  r.gap && l.push({ t: "line", a: { x: r.x, y: r.gap[0] }, b: { x: r.x, y: r.gap[1] }, stroke: qt.pole, strokeWidth: 1 }), e.style.showImage && l.push(
    { t: "circle", cx: r.x, cy: r.plateY, r: 35, fill: e.style.plateColor ?? "#2962ff", stroke: qt.plateBorder, strokeWidth: 1, shadow: ef },
    { t: "text", x: r.x, y: r.plateY, text: e.glyph || "🙂", anchor: "middle", baseline: "central", size: 32, inert: !0 }
  );
  const s = r.l.box;
  return l.push(
    { t: "rect", x: s.left, y: s.top, w: s.width, h: s.height, rx: 4, fill: qt.labelBg, stroke: qt.labelBorder, strokeWidth: 1 },
    G(r.l, Pt(e).faint ? _e(qt.labelText) : qt.labelText, e.style.bold, e.style.italic)
  ), i && l.push({ t: "anchors", pts: [r.anchor], squares: ie.single }), l;
}
function cf(e, t, n, o, i) {
  const [r, l] = t, s = (i == null ? void 0 : i.pipSize()) ?? 0.01, c = Math.max(0, Math.min(8, Math.round(-Math.log10(s)))), a = $i(e, t, c, i), f = (() => {
    if (!e.text) return null;
    const x = r.x < l.x ? r : l, p = x === r ? l : r, y = o.horzLabelsAlign ?? "center", b = y === "left" ? x : y === "right" ? p : { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, g = Math.atan((p.y - x.y) / (p.x - x.x));
    return q({ x: b.x, y: b.y, text: e.text, fs: o.fontSize ?? 14, bold: o.bold, italic: o.italic, vert: o.vertLabelsAlign ?? "bottom", horz: y, angle: Number.isNaN(g) ? 0 : g });
  })(), h = f && (o.vertLabelsAlign ?? "bottom") === "middle" ? f.poly : null, d = h && h.length ? "text" : void 0, u = [{ t: "hit", a: r, b: l, width: 12 }];
  if (f && u.push(G(f, o.textColor ?? "#2962ff", o.bold, o.italic)), u.push({ t: "circle", cx: r.x, cy: r.y, r: 2, fill: o.color }), d && u.push({ t: "clip", name: d, polys: [h] }), u.push({ t: "line", a: r, b: l, stroke: o.color, strokeWidth: 1, cap: "round", clip: d }), a) {
    const x = a.box;
    u.push(
      { t: "rect", x: x.left, y: x.top, w: x.width, h: x.height, rx: 4, fill: o.priceLabelBackgroundColor ?? "#2962ff", stroke: o.priceLabelBorderColor ?? "#2962ff", strokeWidth: 1 },
      G(a, o.priceLabelTextColor ?? "#ffffff", o.priceLabelBold, o.priceLabelItalic)
    );
  }
  return u.push({ t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#0f0f0f", strokeWidth: 1, inert: !0 }), n && u.push({ t: "anchors", pts: t }), u;
}
function af(e, t, n, o, i = null) {
  const [r, l] = t, s = yr(e, l, i), c = Pt(e).faint, a = o.textColor ?? "#ffffff", f = [{
    t: "path",
    d: ms(s, r, l),
    fill: $t(dt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 50)),
    stroke: o.borderColor ?? o.color,
    strokeWidth: o.width,
    join: "round"
  }];
  return s.lines.forEach((h, d) => {
    f.push({
      t: "text",
      x: s.x + 10,
      y: s.y + 10 + d * s.fs + s.fs / 2,
      text: h,
      baseline: "central",
      size: s.fs,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: c ? _e(a) : a,
      pre: !0
    });
  }), n && f.push({ t: "anchors", pts: s.wrap != null ? [r, { x: l.x + s.wrap / 2 + 10, y: l.y }] : [r] }), f;
}
function ff(e, t, n, o) {
  const i = io(e, t), r = e.style, l = i.right - i.left, s = i.bottom - i.top;
  let c = "";
  for (const x of i.ys) c += `M${i.left} ${x}h${l}v${mt}h${-l}Z`;
  for (const x of i.xs) c += `M${x} ${i.top}h${mt}v${s}h${-mt}Z`;
  let a = "";
  if (o != null && o.cell && o.cell[0] < i.ys.length - 1 && o.cell[1] < i.xs.length - 1) {
    const [x, p] = o.cell, y = i.xs[p], b = i.xs[p + 1], g = i.ys[x], m = i.ys[x + 1], w = mt, k = ql;
    a = [
      [y + w, g + w, b - y - w, k],
      [y + w, m - k, b - y - w, k],
      [y + w, g + w, k, m - g - w],
      [b - k, g + w, k, m - g - w]
    ].map(([v, L, A, C]) => `M${v} ${L}h${A}v${C}h${-A}Z`).join("");
  }
  let f = "";
  o != null && o.edge && (o.edge.col != null && i.xs[o.edge.col + 1] != null && (f += `M${i.xs[o.edge.col + 1] - 3} ${i.top}h7v${i.bottom - i.top}h-7Z`), o.edge.row != null && i.ys[o.edge.row + 1] != null && (f += `M${i.left} ${i.ys[o.edge.row + 1] - 3}h${i.right - i.left}v7h${-(i.right - i.left)}Z`));
  const h = r.horzLabelsAlign ?? "left", d = [];
  i.cells.forEach((x, p) => {
    x.forEach((y, b) => {
      var v;
      const g = o != null && o.editing && o.cell && o.cell[0] === p && o.cell[1] === b ? [] : ((v = i.lines[p]) == null ? void 0 : v[b]) ?? [], m = i.xs[b], w = i.xs[b + 1], k = h === "right" ? w - mt - te : h === "center" ? m + (w - m) / 2 : m + mt + te, M = i.ys[p] + mt + te + i.fs / 2 + 0.05 * i.fs;
      g.forEach((L, A) => {
        d.push({
          t: "text",
          x: k,
          y: M + A * i.fs * Zi,
          text: L,
          anchor: h === "right" ? "end" : h === "center" ? "middle" : "start",
          baseline: "central",
          size: i.fs,
          fill: r.textColor ?? "#dbdbdb",
          pre: !0
        });
      });
    });
  });
  const u = [
    // hit surface reaching the edge tolerance past the right / bottom edges
    { t: "rect", x: i.left - 3, y: i.top - 3, w: l + 7, h: s + 7, fill: "transparent" },
    { t: "rect", x: i.left, y: i.top, w: l, h: s, fill: r.backgroundColor ?? "#0f0f0f" },
    { t: "path", d: c, fill: r.color, crisp: !0 }
  ];
  return a && u.push({ t: "path", d: a, fill: Zl, crisp: !0 }), u.push({ t: "group", inert: !0, items: d }), f && u.push({ t: "path", d: f, fill: Kl, inert: !0 }), n && u.push({ t: "anchors", pts: or(i) }), u;
}
function hf(e, t, n) {
  var r, l;
  const o = lr(e, t);
  if (!o) return [];
  const i = [{
    t: "image",
    href: ((l = ro((r = e.image) == null ? void 0 : r.name)) == null ? void 0 : l.url) ?? "",
    x: o.left,
    y: o.top,
    w: o.right - o.left,
    h: o.bottom - o.top,
    stretch: !0,
    opacity: (100 - (e.style.transparency ?? 0)) / 100
  }];
  return n && i.push({ t: "anchors", pts: sr(o) }), i;
}
function Sn(e, t, n) {
  return pi(n.coords, e, () => uf(e, t, n));
}
function uf(e, t, n) {
  const { w: o, h: i, coords: r, selected: l } = n, s = !!n.hovered, c = l || s, a = e.style;
  switch (e.kind) {
    case "horizontal-line":
      return vc(t, l, o, a);
    case "vertical-line":
      return Lc(t, l, i, a);
    case "cross-line":
      return Ac(t, l, o, i, a);
    case "trend-line":
      return a.extendLeft || a.extendRight ? je(e, t, l, o, i, a, !!a.extendLeft, !!a.extendRight, r, c) : No(e, t, l, o, i, a, r, c);
    case "horizontal-ray":
      return Tc(t, l, o, a);
    case "ray":
      return je(e, t, l, o, i, a, a.extendLeft ?? !1, a.extendRight ?? !0, r, c);
    case "extended-line":
      return je(e, t, l, o, i, a, a.extendLeft ?? !0, a.extendRight ?? !0, r, c);
    case "info-line":
      return Sc(e, t, l, o, i, a, r, c);
    case "trend-angle":
      return Cc(e, t, l, o, i, a, r, c);
    case "arrow": {
      const f = { ...a, leftEnd: a.leftEnd ?? 0, rightEnd: a.rightEnd ?? 1 };
      return f.extendLeft || f.extendRight ? je(e, t, l, o, i, f, !!f.extendLeft, !!f.extendRight, r, c) : No(e, t, l, o, i, f, r, c);
    }
    case "long-position":
      return Zo(e, t, l, "long", a, r);
    case "short-position":
      return Zo(e, t, l, "short", a, r);
    case "position-forecast":
      return tf(e, t, l, o, a, r);
    case "parallel-channel":
      return Ic(t, l, a, o, i);
    case "disjoint-channel":
      return $c(e, t, l, a, o, i, r);
    case "flat-top-bottom":
      return Rc(e, t, l, a, o, i, r);
    case "fib-retracement":
      return Dc(e, t, l, o, a, r);
    case "trend-based-fib-extension":
      return Oc(e, t, l, o, a, r);
    case "fib-channel":
      return Wc(e, t, l, a, r, o, i);
    case "trend-based-fib-time":
      return Fc(e, t, l, i, a, r);
    case "fib-time-zone":
      return Hc(t, l, i, a);
    case "fib-circles":
      return _c(e, t, l, a);
    case "fib-speed-resistance-fan":
      return Nc(e, t, l, o, i, a, r);
    case "fib-speed-resistance-arcs":
      return Yc(t, l, a);
    case "fib-spiral":
      return Uc(t, l, o, i, a);
    case "fib-wedge":
      return Vc(t, l, a);
    case "pitchfan":
      return Gc(t, l, o, a);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return Zc(e.kind, t, l, o, a);
    case "gann-fan":
      return jc(t, l, o, i, a);
    case "gann-box":
      return qc(e, t, l, a, r);
    case "gann-square-fixed":
    case "gann-square":
      return Xc(e, t, l, a, r);
    case "rectangle":
      return Jc(e, t, l, o, a, s);
    case "rotated-rectangle":
      return ta(e, t, l, a);
    case "circle":
      return ea(e, t, l, a, s);
    case "ellipse":
      return na(e, t, l, a, s);
    case "triangle":
      return oa(t, l, a, s);
    case "arc":
      return ia(t, l, a);
    case "curve":
      return ra(t, l, a);
    case "double-curve":
      return la(t, l, a);
    case "sector":
      return sa(t, l, a);
    case "cyclic-lines":
      return ca(t, l, o, i, a);
    case "sine-line":
      return aa(t, l, o, a);
    case "time-cycles":
      return fa(t, l, o, a);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
      return ma(e, t, l, a, r);
    case "arrow-marker":
      return ka(t, l, a);
    case "arrow-mark-up":
      return qe(e, t, l, a, "up");
    case "arrow-mark-down":
      return qe(e, t, l, a, "down");
    case "arrow-mark-left":
      return qe(e, t, l, a, "left");
    case "arrow-mark-right":
      return qe(e, t, l, a, "right");
    case "flag-mark":
      return La(t, l, a);
    case "price-label":
      return Aa(e, t, l, a, r);
    case "font-icon":
      return Sa(e, t, l);
    case "bar-pattern":
      return Ea(e, t, l, a, r);
    case "ghost-feed":
      return Ia(e, t, l, a, r);
    case "price-range":
      return Ha(e, t, l, o, i, a, r);
    case "date-range":
      return _a(e, t, l, i, a, r);
    case "date-and-price-range":
      return Na(e, t, l, i, a, r);
    case "regression-trend":
      return Ya(e, t, l, o, a, r);
    case "anchored-vwap":
      return Ua(e, t, l, o, a, r);
    case "fixed-range-volume-profile":
      return Xa(e, t, l, r);
    case "anchored-volume-profile":
      return ja(e, t, l, r);
    case "text":
      return nf(e, t[0], n.textSelected ?? l, s, r);
    case "pin":
      return of(e, t[0], l, o, r);
    case "note":
      return rf(e, t, l, a, r);
    case "comment":
      return lf(e, t, l, a, r);
    case "price-note":
      return cf(e, t, l, a, r);
    case "signpost":
      return sf(e, t[0], r, i, l);
    case "callout":
      return af(e, t, l, a, r);
    case "table":
      return ff(e, t[0], l, n.tableUi ?? null);
    case "image":
      return hf(e, t[0], l);
  }
  return [];
}
function df(e, t) {
  return e.map((n) => ({
    t: "group",
    inert: !0,
    items: [
      { t: "circle", cx: n.x, cy: n.y, r: 9, fill: "#fff", stroke: t, strokeWidth: 1.5 },
      // padlock: shackle arc over a filled body
      { t: "path", d: `M ${n.x - 2} ${n.y - 0.5} v -1.5 a 2 2 0 0 1 4 0 v 1.5`, fill: "none", stroke: t, strokeWidth: 1.2 },
      { t: "rect", x: n.x - 3.2, y: n.y - 0.5, w: 6.4, h: 4.6, rx: 1, fill: t }
    ]
  }));
}
function xf(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    !n || typeof n != "object" || typeof n.id != "string" || typeof n.kind != "string" || !Array.isArray(n.points) || n.points.length === 0 || !n.points.every(
      (i) => i != null && typeof i == "object" && "time" in i && "price" in i && typeof i.price == "number"
    ) || ((!n.style || typeof n.style != "object") && (n.style = { ...Un }), t.push(yf(n)));
  return t;
}
function yf(e) {
  const t = e.points, n = t.length, o = (i) => ({ ...i });
  switch (e.kind) {
    case "polyline":
      return e.closed === void 0 ? { ...e, closed: !0 } : e;
    case "fib-speed-resistance-fan": {
      const i = e.style.levels;
      if (!i) return e;
      const r = (s) => i.some((c) => c.coeff === s);
      if (r(0) && r(1)) return e;
      const l = [
        ...r(0) ? [] : [{ coeff: 0, color: "#808080", visible: !0 }],
        ...i,
        ...r(1) ? [] : [{ coeff: 1, color: "#808080", visible: !0 }]
      ];
      return { ...e, style: { ...e.style, levels: l } };
    }
    case "parallel-channel": {
      if (e.style.levels) return e;
      const i = e.style, { middleLine: r, ...l } = i, s = dn.map((c) => ({
        ...c,
        color: i.color,
        ...c.coeff === 0 || c.coeff === 1 ? { width: i.width, style: i.lineStyle ?? "solid" } : {},
        ...c.coeff === 0.5 ? { visible: r !== !1 } : {}
      }));
      return { ...e, style: { ...l, levels: s } };
    }
    case "fib-wedge":
    case "pitchfan":
      if (n === 2) {
        const i = { time: t[1].time, price: 2 * t[0].price - t[1].price };
        return { ...e, points: [t[0], t[1], i] };
      }
      return e;
    case "ellipse":
      if (n === 2) {
        const i = (t[0].price + t[1].price) / 2, r = Number(t[0].time), l = Number(t[1].time), s = Number.isFinite(r) && Number.isFinite(l) ? (r + l) / 2 : Number(t[0].time);
        return {
          ...e,
          points: [
            { time: t[0].time, price: i },
            { time: t[1].time, price: i },
            { time: s, price: t[1].price }
          ]
        };
      }
      return e;
    case "price-note":
      return n === 1 ? { ...e, points: [t[0], o(t[0])] } : e;
    case "head-and-shoulders":
      return n === 5 ? { ...e, points: [o(t[0]), ...t, o(t[4])] } : e;
    case "elliott-impulse":
    case "elliott-triangle":
    case "elliott-triple-combo":
      return n === 5 ? { ...e, points: [o(t[0]), ...t] } : e;
    case "elliott-correction":
    case "elliott-double-combo":
      return n === 3 ? { ...e, points: [o(t[0]), ...t] } : e;
    case "note":
      return n === 1 ? { ...e, kind: "pin", points: [t[0]] } : e;
    case "anchored-volume-profile":
      return n > 1 ? { ...e, points: [t[0]] } : e;
    case "anchored-vwap":
      return e.style.fillBackground === void 0 ? { ...e, style: { ...e.style, fillBackground: !1 } } : e;
    // Point-MEANING migrations (11/07/2026), marked with fmt: 2 since the
    // count doesn't change and would re-migrate on every load otherwise.
    case "circle":
      if (e.fmt !== 2 && n === 2) {
        const i = Number(t[0].time), r = Number(t[1].time), s = { time: Number.isFinite(i) && Number.isFinite(r) ? (i + r) / 2 : t[0].time, price: (t[0].price + t[1].price) / 2 };
        return { ...e, fmt: 2, points: [s, o(t[1])] };
      }
      return e;
    case "arc":
      return e.fmt !== 2 && n === 3 ? { ...e, fmt: 2, points: [t[0], t[2], t[1]] } : e;
    default:
      return e;
  }
}
const ti = 3, Gr = 5, pf = 2, bf = 10, gf = 240, Xr = 50;
function ce(e, t, n) {
  return t.anchored ? [{ x: t.anchored.x * n.w, y: t.anchored.y * n.h }] : jr(e, t.points);
}
function Fn(e, t, n, o, i, r) {
  if (t.anchored && r && r.w > 0 && r.h > 0)
    return { ...t, anchored: { x: (n[0].x + o) / r.w, y: (n[0].y + i) / r.h } };
  const l = [];
  for (const s of n) {
    const c = _(e, { x: s.x + o, y: s.y + i });
    if (!c) return null;
    l.push(c);
  }
  return mf(e, t.points, l) ? Y(t, l.map((s, c) => {
    var a;
    return { time: ((a = t.points[c]) == null ? void 0 : a.time) ?? s.time, price: s.price };
  })) : Y(t, l);
}
function mf(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) {
    if (t[o].time === n[o].time) continue;
    const i = e.timeToBarIndex(t[o].time), r = e.timeToBarIndex(n[o].time);
    if (i == null || r == null || i !== r) return !1;
  }
  return !0;
}
function tt(e, t) {
  const n = e.timeToX(t.time), o = e.priceToY(t.price);
  return n == null || o == null ? null : { x: n, y: o };
}
function jr(e, t) {
  const n = [];
  for (const o of t) {
    const i = tt(e, o);
    if (!i) return null;
    n.push(i);
  }
  return n;
}
function _(e, t) {
  const n = e.xToTime(t.x), o = e.yToPrice(t.y);
  return n == null || o == null ? null : { time: n, price: o };
}
function wf(e, t, n, o, i = !0) {
  const r = t.barAt(e.time);
  if (!r) return null;
  const l = i ? [r.open, r.high, r.low, r.close] : [];
  if (l.length === 0) return null;
  const s = t.priceToY(e.price);
  let c = l[0], a = 1 / 0;
  for (const f of l) {
    const h = t.priceToY(f), d = s != null && h != null ? Math.abs(h - s) : Math.abs(e.price - f);
    d < a && (a = d, c = f);
  }
  return n === "weak" && s != null && a >= Xr ? null : { time: e.time, price: c };
}
function kf(e, t, n, o) {
  let i;
  try {
    i = o(e.time);
  } catch {
    return null;
  }
  const r = i == null ? void 0 : i.values.filter(Number.isFinite);
  if (!i || !(r != null && r.length)) return null;
  const l = t.priceToY(e.price);
  let s = r[0], c = 1 / 0;
  for (const a of r) {
    const f = t.priceToY(a), h = l != null && f != null ? Math.abs(f - l) : Math.abs(e.price - a);
    h < c && (c = h, s = a);
  }
  return n === "weak" && l != null && c >= Xr ? null : { time: i.time, price: s };
}
function Y(e, t) {
  switch (e.kind) {
    case "horizontal-line":
    case "horizontal-ray":
    case "vertical-line":
    case "cross-line":
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "arrow-mark-left":
    case "arrow-mark-right":
    case "price-label":
    case "flag-mark":
    case "text":
    case "pin":
    case "comment":
    case "signpost":
    case "font-icon":
    case "table":
    case "image":
    case "anchored-vwap":
      return { ...e, points: [t[0]] };
    case "price-note":
    case "note":
      return { ...e, points: [t[0], t[1]] };
    case "arrow-marker":
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "trend-angle":
    case "long-position":
    case "short-position":
    case "gann-fan":
    case "gann-box":
    case "gann-square-fixed":
    case "gann-square":
    case "fib-time-zone":
    case "fib-circles":
    case "fib-speed-resistance-fan":
    case "fib-speed-resistance-arcs":
    case "fib-spiral":
    case "cyclic-lines":
    case "sine-line":
    case "time-cycles":
    case "arrow":
    case "rectangle":
    case "circle":
    case "fib-retracement":
    case "price-range":
    case "date-range":
    case "date-and-price-range":
    case "position-forecast":
    case "bar-pattern":
    case "callout":
    case "regression-trend":
    case "fixed-range-volume-profile":
      return { ...e, points: [t[0], t[1]] };
    case "anchored-volume-profile":
      return { ...e, points: [t[0]] };
    case "triangle":
    case "parallel-channel":
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
    case "trend-based-fib-extension":
    case "trend-based-fib-time":
    case "sector":
    case "disjoint-channel":
    case "flat-top-bottom":
    case "fib-channel":
    case "rotated-rectangle":
    case "curve":
    case "fib-wedge":
    case "pitchfan":
    case "ellipse":
    case "arc":
      return { ...e, points: [t[0], t[1], t[2]] };
    case "double-curve":
      return { ...e, points: [t[0], t[1], t[2], t[3]] };
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
    case "ghost-feed":
      return { ...e, points: t };
  }
}
function qr(e, t) {
  return Math.atan2(-(t.y - e.y), t.x - e.x) * 180 / Math.PI;
}
const Mf = /* @__PURE__ */ new Set([
  "abcd-pattern",
  "xabcd-pattern",
  "cypher-pattern",
  "head-and-shoulders",
  "triangle-pattern",
  "three-drives-pattern",
  "elliott-impulse",
  "elliott-correction",
  "elliott-triangle",
  "elliott-double-combo",
  "elliott-triple-combo"
]);
function Hn(e, t) {
  switch (e) {
    case "horizontal-line":
    case "horizontal-ray":
    case "vertical-line":
    case "cross-line":
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "arrow-mark-left":
    case "arrow-mark-right":
    case "price-label":
    case "flag-mark":
    case "text":
    case "pin":
    case "comment":
    case "signpost":
    case "font-icon":
    case "table":
    case "image":
    case "anchored-vwap":
      return { kind: e, points: [t[0]] };
    case "price-note":
      return { kind: e, points: [t[0], t[1]] };
    case "note":
      return { kind: e, points: [t[0], t[1]] };
    case "long-position":
    case "short-position":
      return { kind: e, points: [t[0], { ...t[0] }] };
    case "parallel-channel": {
      const [n, o, i] = t, r = Number(n.time), l = Number(o.time), s = Number(i.time);
      if (Number.isFinite(r) && Number.isFinite(l) && Number.isFinite(s) && l !== r) {
        const c = (s - r) / (l - r), a = i.price - (n.price + (o.price - n.price) * c);
        return { kind: e, points: [n, o, { time: n.time, price: n.price + a }] };
      }
      return { kind: e, points: [n, o, i] };
    }
    case "arrow-marker":
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "trend-angle":
    case "gann-fan":
    case "gann-box":
    case "gann-square-fixed":
    case "gann-square":
    case "fib-time-zone":
    case "fib-speed-resistance-fan":
    case "fib-speed-resistance-arcs":
    case "fib-spiral":
    case "cyclic-lines":
    case "sine-line":
    case "time-cycles":
    case "arrow":
    case "rectangle":
    case "fib-retracement":
    case "price-range":
    case "date-range":
    case "date-and-price-range":
    case "position-forecast":
    case "bar-pattern":
    case "callout":
    case "regression-trend":
    case "fixed-range-volume-profile":
      return { kind: e, points: [t[0], t[1]] };
    case "anchored-volume-profile":
      return { kind: e, points: [t[0]] };
    case "circle":
      return { kind: e, points: [t[0], t[1]], fmt: 2 };
    case "arc":
      return { kind: e, points: [t[0], t[1], t[2]], fmt: 2 };
    case "fib-circles":
      return { kind: e, points: [t[0], t[1]], fmt: 2 };
    case "rotated-rectangle":
      return { kind: e, points: [t[0], t[1], t[2]], fmt: 2 };
    case "triangle":
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
    case "trend-based-fib-extension":
    case "trend-based-fib-time":
    case "sector":
    // Disjoint channel keeps the raw 3rd click (stored as clicked; the mirror
    // geometry reads only its price) — not the parallel-channel re-anchor.
    case "disjoint-channel":
    case "flat-top-bottom":
    case "fib-channel":
    case "fib-wedge":
    case "pitchfan":
    case "ellipse":
      return { kind: e, points: [t[0], t[1], t[2]] };
    case "curve": {
      const n = { time: (Number(t[0].time) + Number(t[1].time)) / 2, price: (t[0].price + t[1].price) / 2 };
      return { kind: e, points: [t[0], n, t[1]] };
    }
    case "double-curve": {
      const n = Number(t[0].time), o = Number(t[1].time), i = { time: n + (o - n) / 3, price: t[0].price + (t[1].price - t[0].price) / 3 }, r = { time: n + (o - n) * 2 / 3, price: t[0].price + (t[1].price - t[0].price) * 2 / 3 };
      return { kind: e, points: [t[0], i, r, t[1]] };
    }
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
    case "ghost-feed":
      return { kind: e, points: t.slice() };
  }
  return null;
}
function vf(e, t, n, o, i) {
  const r = e.points[0], l = n.pipSize(), s = n.yToPrice(0), c = n.yToPrice(Math.max(1, i)), a = s != null && c != null ? Math.abs(s - c) : 0, f = Math.max(l, Math.round((a || l * 500) * 0.2 / l) * l), h = n.bars(), d = n.timeToBarIndex(r.time) ?? h.length, u = n.barIndexToTime(d), x = n.barIndexToTime(d + 1), p = u != null ? n.timeToX(u) : null, y = x != null ? n.timeToX(x) : null, b = p != null && y != null ? Math.abs(y - p) : 0, g = b > 0 ? Math.round(o / b) : 0, m = d + Math.max(3, Math.round(0.15 * g)), w = n.barIndexToTime(m) ?? r.time, k = { ...de(t), stopLevel: f, profitLevel: f };
  return {
    ...e,
    points: [r, { time: w, price: r.price }],
    style: k
  };
}
function Lf(e, t, n) {
  const o = e.points[1];
  if (!o) return e;
  const i = H(e.points[0].time), r = H(o.time);
  if (i == null || r == null) return e;
  const l = bn(t.bars(), Math.min(i, r), Math.max(i, r));
  if (l.length === 0) return e;
  const s = l[0], c = l[l.length - 1], a = t.priceToY(s.high), f = a != null ? t.yToPrice(a - 0.05 * n) ?? s.high : s.high, h = f + (c.low - s.high);
  return {
    ...e,
    points: [
      { time: s.time, price: f },
      { time: c.time, price: h }
    ],
    pattern: {
      base: s.open,
      bars: l.map((d) => [d.open, d.high, d.low, d.close])
    }
  };
}
function Af(e, t) {
  const n = t.bars(), o = t.pipSize(), i = n.length > 0 ? n.reduce((l, s) => l + (s.high - s.low), 0) / n.length : 0, r = i > 0 ? Math.max(1, Math.round(i / o)) * o : Math.abs(e.points[0].price) * 0.01 || 1;
  return {
    ...e,
    ghost: { seed: Math.floor(Math.random() * 2147483647), amplitude: r }
  };
}
function Tf(e, t) {
  const n = e.points[0], o = e.points[e.points.length - 1];
  if (!n || !o) return e;
  const i = tt(t, n), r = tt(t, o);
  if (!i || !r) return e;
  const l = r.x - i.x, s = r.y - i.y, c = Math.hypot(l, s) || 1, a = -s / c * c * 0.15, f = l / c * c * 0.15, h = (d) => _(t, { x: i.x + l * d + a, y: i.y + s * d + f });
  if (e.kind === "curve") {
    const d = h(0.5);
    return d ? { ...e, points: [e.points[0], d, e.points[2]] } : e;
  }
  if (e.kind === "double-curve") {
    const d = h(0.3333333333333333), u = h(2 / 3);
    return !d || !u ? e : { ...e, points: [e.points[0], d, u, e.points[3]] };
  }
  return e;
}
function Sf(e, t) {
  const n = tt(t, e.points[0]), o = e.points[1] ? tt(t, e.points[1]) : null;
  return !n || !o ? e : {
    ...e,
    style: { ...e.style ?? de("trend-angle"), angle: qr(n, o) }
  };
}
function Zr(e, t) {
  const [n, o] = e.points;
  if (!n || !o || t.isLog()) return e;
  const i = t.timeToBarIndex(n.time), r = t.timeToBarIndex(o.time);
  if (i == null || r == null) return e;
  const l = t.priceToY(n.price), s = t.priceToY(n.price + 1), c = t.barIndexToTime(i), a = t.barIndexToTime(i + 1), f = c != null ? t.timeToX(c) : null, h = a != null ? t.timeToX(a) : null;
  if (l == null || s == null || f == null || h == null || l === s) return e;
  const d = Math.abs(h - f) / Math.abs(s - l), u = o.price - n.price >= 0 ? 1 : -1;
  return { ...e, points: [n, { ...o, price: n.price + u * Math.abs(r - i) * d }] };
}
function ei(e, t, n, o, i = {}) {
  let r = Hn(e, t);
  return r ? ((e === "long-position" || e === "short-position") && n && (r = vf(r, e, n, o.w, o.h)), (e === "curve" || e === "double-curve") && n && (r = Tf(r, n)), e === "gann-square" && n && (r = Zr(r, n)), e === "bar-pattern" && n && (r = Lf(r, n, Math.max(1, o.h))), e === "trend-angle" && n && (r = Sf(r, n)), e === "polyline" && i.closed !== void 0 && (r = { ...r, closed: i.closed }), e === "ghost-feed" && n && (r = Af(r, n)), e === "font-icon" && (r = { ...r, glyph: i.glyph }), r) : null;
}
const Kr = /* @__PURE__ */ new Set([
  "trend-line",
  "ray",
  "extended-line",
  "info-line",
  "arrow",
  "trend-angle",
  "arrow-marker",
  "circle",
  "fib-circles",
  "fib-speed-resistance-fan",
  "price-note",
  "note",
  "rotated-rectangle"
]), Cf = /* @__PURE__ */ new Set(["parallel-channel", "flat-top-bottom", "disjoint-channel"]);
function Je(e, t) {
  const n = e.barIndexToTime(t), o = n == null ? null : e.timeToX(n);
  return n == null || o == null ? null : { i: t, time: n, x: o };
}
function hn(e, t) {
  const n = e.xToTime(t), o = n == null ? null : e.timeToBarIndex(n);
  return o == null ? null : Je(e, o);
}
function pe(e, t, n) {
  const o = e.timeToX(n.time), i = e.timeToX(t.time), r = e.priceToY(n.price), l = e.priceToY(t.price);
  if (o == null || i == null || r == null || l == null) return t;
  const s = i - o, c = l - r, a = Math.round(Math.atan2(s, c) / Math.PI * 4);
  if (Math.abs(a) === 2) return { time: t.time, price: n.price };
  if (a === 0 || Math.abs(a) === 4) return { time: n.time, price: t.price };
  const f = Math.hypot(s, c), h = s < 0 ? -1 : 1, d = c < 0 ? -1 : 1;
  let u = Math.max(Math.abs(c), Math.abs(s));
  u /= u * Math.SQRT2 / f;
  const x = hn(e, o + u * h);
  if (!x) return t;
  const p = e.yToPrice(r + Math.abs(x.x - o) * d);
  return p == null ? t : { time: x.time, price: p };
}
function Qr(e, t, n) {
  const o = tt(e, t), i = tt(e, n);
  if (!o || !i) return t;
  const r = o.x - i.x, l = o.y - i.y, s = Math.max(Math.abs(r), Math.abs(l)), c = hn(e, i.x + s * (r < 0 ? -1 : 1));
  if (!c) return t;
  const a = e.yToPrice(i.y + Math.abs(c.x - i.x) * (l < 0 ? -1 : 1));
  return a == null ? t : { time: c.time, price: a };
}
const Wt = [4.5, 9, 11.25, 18, 22.5, 36, 45], Cn = (() => {
  const e = [], t = Wt.length - 1;
  let n = 1, o = 0, i = 0;
  for (; i < 1e10; )
    i = Wt[o] * n, e.push(Math.round(i)), e.push(Math.ceil(-i)), o === t - 1 && (n *= 10), o = (o + 1) % t;
  return e.sort((r, l) => r - l);
})();
function Jr(e, t, n) {
  let o = t.time;
  const i = e.timeToBarIndex(t.time), r = e.timeToBarIndex(n.time);
  if (i != null && r != null) {
    const c = i - r;
    if (c !== 0) {
      let a = Cn.length - 2;
      for (; a >= 0 && !(Cn[a] < c); --a) ;
      a += c > 0 ? 1 : 0, o = e.barIndexToTime(r + Cn[a]) ?? o;
    }
  }
  let l = t.price;
  const s = Math.round(1e6 * (t.price - n.price)) / 1e6;
  if (s !== 0) {
    const c = Wt[0], a = Wt[Wt.length - 1];
    let f = 1;
    const h = Math.abs(s);
    for (; h < c * f || a * f < h; )
      h < c * f ? f *= 0.1 : a * f < h && (f *= 10);
    let d = a * f;
    for (let u = Wt.length - 2; u >= 0 && !(Wt[u] * f < h); --u) d = Wt[u] * f;
    l = n.price + (s >= 0 ? d : -d);
  }
  return { time: o, price: l };
}
function tl(e, t, n, o) {
  const i = Math.atan2(n.y - t.y, n.x - t.x) + Math.PI / 2, r = o ?? Math.hypot(n.x - t.x, n.y - t.y) / 2;
  return _(e, { x: (t.x + n.x) / 2 + Math.cos(i) * r, y: (t.y + n.y) / 2 + Math.sin(i) * r });
}
function ni(e, t, n, o) {
  const i = t.length;
  if (i === 0) return { point: n };
  if (Kr.has(e)) return { point: pe(o, n, t[i - 1]) };
  if (Cf.has(e)) return { point: i === 1 ? pe(o, n, t[0]) : n };
  if (e === "rectangle") return { point: i === 1 ? Qr(o, n, t[0]) : n };
  if (e === "gann-box") return { point: Jr(o, n, t[0]) };
  if (e === "ellipse" && i === 1) {
    const r = pe(o, n, t[0]), l = tt(o, t[0]), s = tt(o, r), c = l && s ? tl(o, l, s) : null;
    return c ? { point: r, extra: c } : { point: r };
  }
  return { point: n };
}
function ko(e, t) {
  const n = Math.abs(e), o = Math.abs(t);
  return n < 10 && o < 10 ? { dx: e, dy: t } : n < o ? { dx: 0, dy: t } : { dx: e, dy: 0 };
}
function oi(e, t, n) {
  return t && tt(e, t) || n;
}
function Pf(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return { cursor: t };
  const i = e.mode.handleIndex, r = o.points, l = e.startScreen, s = (f) => _(n, f), c = (f, h = pe) => {
    const d = s(t);
    return f ? { cursor: d ? oi(n, h(n, d, f), t) : t } : { cursor: t };
  }, a = (f, h) => {
    if (!h) return { cursor: t };
    const d = { x: f.x + t.x - e.startCursor.x, y: f.y + t.y - e.startCursor.y }, u = s(d);
    if (!u) return { cursor: t };
    const x = oi(n, pe(n, u, h), d);
    return { cursor: { x: e.startCursor.x + x.x - f.x, y: e.startCursor.y + x.y - f.y } };
  };
  switch (o.kind) {
    case "circle": {
      if (i === 1) return c(r[0]);
      if (i === 0 && l[0]) {
        const f = ko(t.x - l[0].x, t.y - l[0].y);
        return { cursor: { x: l[0].x + f.dx, y: l[0].y + f.dy } };
      }
      return { cursor: t };
    }
    case "rotated-rectangle":
      return c(i === 0 ? r[1] : r[i === 1 ? 0 : 1]);
    case "parallel-channel": {
      const [f, h, d] = l;
      if (!f || !h || !d) return { cursor: t };
      const u = { x: h.x + d.x - f.x, y: h.y + d.y - f.y }, x = s(u);
      return i === 0 ? a(f, r[1]) : i === 1 ? a(h, r[0]) : i === 2 && x ? a(d, x) : i === 3 ? a(u, r[2]) : { cursor: t };
    }
    case "flat-top-bottom":
    case "disjoint-channel":
      return i === 1 ? c(r[0]) : { cursor: t };
    case "ellipse":
      return { cursor: t, drawing: i <= 1 ? el(e, t, n, !0) : void 0 };
    case "rectangle": {
      if (l.length !== 2) return { cursor: t };
      const f = at(l[0], l[1]);
      if (i < 4) {
        const h = s(f[(i + 2) % 4]);
        return h ? c(h, Qr) : { cursor: t };
      }
      return { cursor: t, drawing: Ef(e, t, n) };
    }
    case "gann-box": {
      if (l.length !== 2 || i >= 4) return { cursor: t };
      const f = s(at(l[0], l[1])[(i + 2) % 4]);
      return f ? c(f, Jr) : { cursor: t };
    }
    case "gann-square":
      return { cursor: t, drawing: i <= 1 ? Bf(e, t, n) : void 0 };
  }
  return Kr.has(o.kind) && i <= 1 && r.length >= 2 ? c(r[i === 0 ? 1 : 0]) : { cursor: t };
}
function el(e, t, n, o, i = (r) => r) {
  const r = e.start;
  if (r.kind !== "ellipse" || e.mode.hit !== "handle") return null;
  const l = e.mode.handleIndex, [s, c, a] = e.startScreen;
  if (!s || !c || !a || l > 1) return null;
  const f = _(n, t);
  if (!f) return null;
  const h = r.points[l === 0 ? 1 : 0], d = o ? pe(n, f, h) : i(f), u = [...r.points];
  u[l] = d;
  const x = tt(n, u[0]), p = tt(n, u[1]);
  if (!x || !p) return null;
  const y = c.x - s.x, b = c.y - s.y, g = Math.hypot(y, b) || 1, m = Math.abs(((a.x - s.x) * b - (a.y - s.y) * y) / g), w = tl(n, x, p, o ? void 0 : m);
  if (!w) return null;
  if (u[2] = w, o && n.timeToBarIndex(u[0].time) === n.timeToBarIndex(u[1].time)) {
    const k = u[l], M = u[l === 0 ? 1 : 0], v = tt(n, k), L = tt(n, M), A = n.timeToX(k.time), C = n.timeToX(w.time);
    if (v && L && A != null && C != null) {
      const T = 2 * Math.abs(A - C) * (M.price > k.price ? 1 : -1), E = n.yToPrice(L.y + T);
      E != null && (u[l] = { time: k.time, price: E });
    }
  }
  return Y(r, u);
}
function Bf(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return null;
  const i = e.mode.handleIndex, [r, l] = o.points, s = n.timeToBarIndex(r.time), c = n.timeToBarIndex(l.time), a = _(n, t);
  if (!a || s == null || c == null || s === c) return null;
  const f = Math.abs(l.price - r.price) / Math.abs(c - s), h = i === 0 ? l : r, d = n.timeToBarIndex(a.time), u = n.timeToBarIndex(h.time);
  if (d == null || u == null) return null;
  const x = [...o.points];
  return x[i] = { time: a.time, price: h.price + (a.price - h.price > 0 ? 1 : -1) * Math.abs(d - u) * f }, Y(o, x);
}
function Ef(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return null;
  const [i, , r] = at(e.startScreen[0], e.startScreen[1]);
  let { x: l, y: s } = i, { x: c, y: a } = r;
  const f = e.mode.handleIndex;
  if (f === 5 || f === 7) {
    const u = f === 5 ? t.x - c : l - t.x;
    f === 5 ? c += u : l -= u, s -= u / 2, a += u / 2;
  } else {
    const u = f === 4 ? s - t.y : t.y - a, x = hn(n, l), p = hn(n, c);
    if (!x || !p) return null;
    const y = Je(n, p.i + 1), b = y ? y.x - p.x : 0;
    if (b <= 0) return null;
    const g = Math.round(u / b), m = Je(n, x.i - g), w = Je(n, p.i + g);
    if (!m || !w) return null;
    const k = w.x - p.x;
    l = m.x, c = w.x, f === 4 ? s -= k : a += k;
  }
  const h = _(n, { x: l, y: s }), d = _(n, { x: c, y: a });
  return !h || !d ? null : Y(o, [h, d]);
}
function If(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "long-position" && i.kind !== "short-position" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, [l, s] = i.points, c = n.pipSize(), a = i.kind === "long-position" ? 1 : -1, { stop: f, profit: h } = Mi(i, c);
  if (r === 0) {
    const u = _(n, t);
    if (!u) return null;
    const x = o(u);
    return Y(i, [x, { time: s.time, price: x.price }]);
  }
  if (r === 1) {
    const u = n.xToTime(t.x);
    return u == null ? null : Y(i, [l, { time: u, price: l.price }]);
  }
  const d = n.yToPrice(t.y);
  if (d == null) return null;
  if (r === 2) {
    const u = Math.max(c, (l.price - d) * a);
    return { ...i, style: { ...i.style, stopLevel: u, profitLevel: h } };
  }
  if (r === 3) {
    const u = Math.max(c, (d - l.price) * a);
    return { ...i, style: { ...i.style, profitLevel: u, stopLevel: f } };
  }
  return null;
}
function $f(e, t, n) {
  const o = e.start;
  if (o.kind !== "parallel-channel" || e.mode.hit !== "handle") return null;
  const [i, r, l] = e.startScreen;
  if (!i || !r || !l) return null;
  const s = e.mode.handleIndex, c = t.x - e.startCursor.x, a = t.y - e.startCursor.y, f = (d) => _(n, d), h = o.points;
  if (s === 0 || s === 2) {
    const d = f({ x: i.x + c, y: i.y + a }), u = f({ x: l.x + c, y: l.y + a });
    return !d || !u ? null : Y(o, [d, h[1], u]);
  }
  if (s === 1 || s === 3) {
    const d = f({ x: r.x + c, y: r.y + a });
    return d ? Y(o, [h[0], d, h[2]]) : null;
  }
  if (s === 4) {
    const d = f({ x: l.x, y: l.y + a });
    return d ? Y(o, [h[0], h[1], d]) : null;
  }
  if (s === 5) {
    const d = f({ x: i.x, y: i.y + a }), u = f({ x: r.x, y: r.y + a }), x = f({ x: l.x, y: l.y + a });
    return !d || !u || !x ? null : Y(o, [d, u, x]);
  }
  return null;
}
function Rf(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "disjoint-channel" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, l = i.points;
  if (r === 0 || r === 1) {
    const c = _(n, t);
    if (!c) return null;
    const a = l.slice();
    return a[r] = o(c), Y(i, a);
  }
  const s = n.yToPrice(t.y);
  if (s == null) return null;
  if (r === 2)
    return Y(i, [l[0], l[1], { time: l[2].time, price: s }]);
  if (r === 3) {
    const c = l[2].price + l[1].price - s;
    return Y(i, [{ time: l[0].time, price: c }, l[1], l[2]]);
  }
  return null;
}
function zf(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "rotated-rectangle" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, l = _(n, t);
  if (!l) return null;
  const s = i.points.slice();
  if (r >= 2)
    return s[2] = l, Y(i, s);
  const [c, a, f] = e.startScreen, h = a.x - c.x, d = a.y - c.y, u = Math.hypot(h, d) || 1, x = Math.abs(((f.x - c.x) * d - (f.y - c.y) * h) / u), p = o(l);
  s[r] = p;
  const y = r === 0 ? tt(n, p) : c, b = r === 1 ? tt(n, p) : a;
  if (!y || !b) return null;
  const g = Math.hypot(b.x - y.x, b.y - y.y) || 1, m = _(n, { x: y.x + (b.y - y.y) / g * x, y: y.y - (b.x - y.x) / g * x });
  return m ? (s[2] = m, Y(i, s)) : null;
}
function Df(e, t, n, o, i = !1) {
  return Of(n, e.start, Wf(e, t, n, o, i));
}
function Of(e, t, n) {
  if (!n || n.points.length !== t.points.length) return n;
  let o = !1;
  const i = n.points.map((r, l) => {
    const s = t.points[l];
    if (r.time === s.time) return r;
    const c = e.timeToBarIndex(s.time);
    return c == null || c !== e.timeToBarIndex(r.time) ? r : (o = !0, { time: s.time, price: r.price });
  });
  return o ? { ...n, points: i } : n;
}
function Wf(e, t, n, o, i) {
  var f, h;
  const r = Bn(e.start.kind);
  if (i && e.mode.hit === "handle") {
    const d = Pf(e, t, n);
    if (d.drawing !== void 0) return d.drawing;
    t = d.cursor;
  }
  if (i && e.mode.hit === "body") {
    const d = ko(t.x - e.startCursor.x, t.y - e.startCursor.y);
    t = { x: e.startCursor.x + d.dx, y: e.startCursor.y + d.dy };
  }
  if (e.mode.hit === "handle")
    switch (e.start.kind) {
      case "long-position":
      case "short-position":
        return If(e, t, n, o);
      case "parallel-channel":
        return $f(e, t, n);
      case "table":
        return Ff(e, t, n);
      case "signpost": {
        const d = ((f = e.pane) == null ? void 0 : f.h) ?? 0, u = Ho(e.start, n, d, t.y);
        return u == null ? null : { ...e.start, style: { ...e.start.style, signpostPosition: u } };
      }
      // Text: anchor 1 = the wrap width (min 100), from the point.
      case "text": {
        if (e.mode.handleIndex !== 1) break;
        const d = e.start.style.fontSize ?? 14;
        return { ...e.start, style: { ...e.start.style, wordWrapWidth: Math.max(100, t.x - e.startScreen[0].x - Math.floor(d / 6)) } };
      }
      // Callout: anchor 1 = the wrap width (min 100) with the box's left
      // edge kept; the balloon centre follows.
      case "callout": {
        if (e.mode.handleIndex !== 1) break;
        const d = e.start.style, u = d.wordWrapWidth ?? 200, x = e.startScreen[1].x - u / 2 - 10, p = Math.max(100, t.x - x - 10), y = _(n, { x: x + p / 2 + 10, y: e.startScreen[1].y });
        return y ? { ...Y(e.start, [e.start.points[0], y]), style: { ...d, wordWrapWidth: p } } : null;
      }
      case "image":
        return Hf(e, t, n);
      // Anchored pin (Anchor drawing): its one anchor moves the fixed pane
      // position like a body move (a fixed drawing takes no point change;
      // the pin has a single point).
      case "pin":
        if (e.start.anchored) return Fn(n, e.start, e.startScreen, t.x - e.startCursor.x, t.y - e.startCursor.y, e.pane);
        break;
      case "polyline": {
        const d = e.mode.handleIndex, u = e.startScreen.length;
        if (u > 2 && (d === 0 || d === u - 1)) {
          const x = e.startScreen[d === 0 ? u - 1 : 0];
          if (Math.hypot(t.x - x.x, t.y - x.y) < Gr) {
            const p = _(n, t);
            if (!p) return null;
            const y = e.start.points.slice();
            return y[d] = o(p), { ...Y(e.start, y), closed: !0 };
          }
        }
        break;
      }
      case "disjoint-channel":
        return Rf(e, t, n, o);
      // Ellipse: moving an end rebuilds the minor-axis point at the radius
      // the ellipse had when the drag started (Shift: see ./shift).
      case "ellipse":
        if (e.mode.handleIndex <= 1) return el(e, t, n, !1, o);
        break;
      case "rotated-rectangle":
        if (e.start.fmt === 2) return zf(e, t, n, o);
        break;
      // The h-line anchor is a vertical resize (price only), the v-line
      // anchor a horizontal resize (time only).
      case "horizontal-line": {
        const d = _(n, t);
        return d ? Y(e.start, [{ time: e.start.points[0].time, price: o(d).price }]) : null;
      }
      case "vertical-line": {
        const d = _(n, t);
        return d ? Y(e.start, [{ time: o(d).time, price: e.start.points[0].price }]) : null;
      }
    }
  if (e.mode.hit === "body" && e.start.kind === "signpost") {
    const d = t.x - e.startCursor.x, u = t.y - e.startCursor.y, x = _(n, { x: e.startScreen[0].x + d, y: e.startScreen[0].y }), p = ((h = e.pane) == null ? void 0 : h.h) ?? 0, y = lo(e.start, e.startScreen[0], n, p);
    if (!x) return null;
    const b = Y(e.start, [{ time: x.time, price: e.start.points[0].price }]), g = Ho(b, n, p, y.anchor.y + u);
    return g == null ? b : { ...b, style: { ...b.style, signpostPosition: g } };
  }
  if (e.mode.hit === "body")
    return Fn(n, e.start, e.startScreen, t.x - e.startCursor.x, t.y - e.startCursor.y, e.pane);
  if (e.start.kind === "rectangle" && e.mode.handleIndex >= 4 && e.startScreen.length === 2) {
    const [d, , u] = at(e.startScreen[0], e.startScreen[1]);
    let { x, y: p } = d, { x: y, y: b } = u;
    switch (e.mode.handleIndex) {
      case 4:
        p = t.y;
        break;
      case 5:
        y = t.x;
        break;
      case 6:
        b = t.y;
        break;
      case 7:
        x = t.x;
        break;
    }
    const g = _(n, { x, y: p }), m = _(n, { x: y, y: b });
    return !g || !m ? null : Y(e.start, [g, m]);
  }
  if (r != null && r.isBbox && e.startScreen.length === 2 && e.mode.handleIndex < 4) {
    const u = at(e.startScreen[0], e.startScreen[1])[(e.mode.handleIndex + 2) % 4], x = _(n, t), p = _(n, u);
    return !x || !p ? null : Y(e.start, [o(x), p]);
  }
  const l = _(n, t);
  if (!l) return null;
  const s = e.mode.handleIndex, c = e.start.points.slice();
  if (s < 0 || s >= c.length) return null;
  c[s] = o(l);
  const a = Y(e.start, c);
  if (a.kind === "trend-angle" && e.startScreen.length === 2 && s <= 1) {
    const d = s === 0 ? t : e.startScreen[0], u = s === 1 ? t : e.startScreen[1];
    return { ...a, style: { ...a.style, angle: qr(d, u) } };
  }
  return a;
}
function nl(e, t) {
  const n = e.xToTime(t);
  if (n == null) return null;
  const o = e.timeToX(n);
  if (o == null || o <= t + 1e-6) return n;
  const i = e.timeToBarIndex(n);
  return i == null ? n : e.barIndexToTime(i - 1) ?? n;
}
function Ff(e, t, n) {
  if (e.mode.hit !== "handle") return null;
  const o = e.start, i = o.style, r = e.mode.handleIndex, l = e.startScreen[0], s = i.fontSize ?? 14, c = We(i), { heights: a, mins: f } = nr(i), h = Jl(s), d = c.map(() => h), u = (B) => B.reduce((R, U) => R + U, 0), x = u(c), p = u(a), y = Ki(r);
  if (y) {
    const B = {};
    if (y.col != null) {
      const R = l.x + u(c.slice(0, y.col));
      B.tableColWidths = c.map((U, X) => X === y.col ? Math.max(h, t.x - R) : U);
    }
    if (y.row != null) {
      const R = l.y + u(a.slice(0, y.row));
      B.tableRowHeights = a.map((U, X) => X === y.row ? Math.max(f[X], t.y - R) : U);
    }
    return { ...o, style: { ...i, ...B } };
  }
  if (r > 3) return null;
  const b = r === 0 || r === 1, g = r === 0 || r === 2, m = { x: l.x + (b ? 0 : x), y: l.y + (g ? 0 : p) }, w = { x: m.x + (b ? x : -x), y: m.y + (g ? p : -p) }, k = h * c.length, M = u(f);
  let v = b ? Math.min(t.x, w.x - k) : Math.max(t.x, w.x + k);
  const L = g ? Math.min(t.y, w.y - M) : Math.max(t.y, w.y + M);
  let A = o.points[0].time;
  const C = o.anchored && e.pane && e.pane.w > 0 && e.pane.h > 0 ? e.pane : null;
  if (b && !C) {
    const B = nl(n, v), R = B == null ? null : n.timeToX(B);
    if (B == null || R == null) return null;
    A = B, v = R;
  }
  let T = o.points[0].price;
  if (g && !C) {
    const B = n.yToPrice(L);
    if (B == null) return null;
    T = B;
  }
  const E = m.x - v, W = m.y - L, F = $n(c, d, b ? x + E : x - E);
  b && (F[F.length - 1] += Math.round(l.x + x) - v - u(F));
  const N = $n(a, f, g ? p + W : p - W), I = tr(s);
  if (C) {
    const B = b ? v : l.x, R = g ? L : l.y;
    return {
      ...o,
      anchored: { x: B / C.w, y: R / C.h },
      style: { ...i, tableColWidths: F.map((U) => Math.max(U, h)), tableRowHeights: N.map((U) => Math.max(U, I)) }
    };
  }
  return {
    ...o,
    points: [{ time: A, price: T }],
    style: { ...i, tableColWidths: F.map((B) => Math.max(B, h)), tableRowHeights: N.map((B) => Math.max(B, I)) }
  };
}
function Hf(e, t, n) {
  const o = e.start, i = o.image, r = ro(i == null ? void 0 : i.name);
  if (!i || !r || e.mode.hit !== "handle" || e.mode.handleIndex > 3) return null;
  const [l, s] = fs[e.mode.handleIndex], c = { x: e.startScreen[0].x + (i.dx ?? 0), y: e.startScreen[0].y }, a = { x: c.x - l * i.cssWidth / 2, y: c.y - s * i.cssHeight / 2 }, f = Math.max(Math.abs(a.x - t.x) / r.width, Math.abs(a.y - t.y) / r.height), h = Math.round(r.width * f), d = Math.round(r.height * f), u = { x: a.x + l * h / 2, y: a.y + s * d / 2 }, x = _(n, u);
  if (!x) return null;
  const p = n.timeToX(x.time);
  return { ...o, points: [x], image: { ...i, cssWidth: h, cssHeight: d, dx: p == null ? 0 : u.x - p } };
}
function _f(e, t) {
  if (t.length < 2) return "grab";
  let n = 0, o = 0;
  for (const s of t)
    n += s.x, o += s.y;
  n /= t.length, o /= t.length;
  const i = e.x - n, r = e.y - o;
  if (Math.hypot(i, r) < 1) return "grab";
  const l = (Math.atan2(r, i) * 180 / Math.PI + 360) % 180;
  return l < 22.5 || l >= 157.5 ? "ew-resize" : l < 67.5 ? "nwse-resize" : l < 112.5 ? "ns-resize" : "nesw-resize";
}
const Nf = /* @__PURE__ */ new Set(["text", "pin", "table"]);
function Yf(e) {
  return Nf.has(e);
}
function Uf(e, t, n) {
  if (!Yf(e.kind) || n.w <= 0 || n.h <= 0) return null;
  if (!e.anchored) {
    const a = tt(t, e.points[0]);
    return a ? { ...e, anchored: { x: a.x / n.w, y: a.y / n.h } } : null;
  }
  const o = e.anchored.x * n.w, i = e.anchored.y * n.h, r = nl(t, o), l = t.yToPrice(i);
  if (r == null || l == null) return null;
  const { anchored: s, ...c } = e;
  return Y(c, [{ time: r, price: l }]);
}
const Vf = 320, Gf = /* @__PURE__ */ new Set([
  "trend-line",
  "info-line",
  "trend-angle",
  "arrow",
  "arrow-marker",
  "arrow-mark-up",
  "arrow-mark-down",
  "arrow-mark-left",
  "arrow-mark-right",
  "price-label",
  "flag-mark",
  "rectangle",
  "rotated-rectangle",
  "circle",
  "ellipse",
  "triangle",
  "arc",
  "curve",
  "double-curve",
  "polyline",
  "path",
  "brush",
  "highlighter",
  "text",
  "note",
  "pin",
  "comment",
  "callout",
  "fib-retracement",
  "trend-based-fib-extension",
  "parallel-channel",
  "long-position",
  "short-position",
  "price-range",
  "date-range",
  "date-and-price-range",
  "abcd-pattern",
  "xabcd-pattern",
  "cypher-pattern",
  "head-and-shoulders",
  "triangle-pattern",
  "three-drives-pattern",
  "elliott-impulse",
  "elliott-correction",
  "elliott-triangle",
  "elliott-double-combo",
  "elliott-triple-combo"
]);
function ii(e, t, n) {
  if (!Gf.has(e.kind) || t.length === 0) return !0;
  const o = e.style;
  if (o.extendLeft || o.extendRight || e.anchored) return !0;
  let i = 1 / 0, r = 1 / 0, l = -1 / 0, s = -1 / 0;
  for (const h of t) {
    if (!Number.isFinite(h.x) || !Number.isFinite(h.y)) return !0;
    h.x < i && (i = h.x), h.x > l && (l = h.x), h.y < r && (r = h.y), h.y > s && (s = h.y);
  }
  let c = 1;
  for (const h of o.levels ?? []) h.visible !== !1 && Math.abs(h.coeff) > c && (c = Math.abs(h.coeff));
  const a = typeof e.text == "string" ? e.text.length * (o.fontSize ?? 14) : 0, f = Math.hypot(l - i, s - r) * c + Vf + a;
  return l + f >= n.x0 && i - f <= n.x1 && s + f >= n.y0 && r - f <= n.y1;
}
const Xf = 1;
function jf(e, t, n, o = () => [], i = () => ({ timeZone: "UTC", intraday: !0 }), r = () => null) {
  return {
    priceToY: (l) => t.priceToCoordinate(l),
    yToPrice: (l) => t.coordinateToPrice(l),
    isLog: () => t.priceScale().options().mode === Xf,
    // timeToCoordinate / coordinateToTime only map within the loaded data range;
    // off-data x (the empty space to the RIGHT of the last bar — i.e. the
    // future, where drawings should be anchorable too) returns null. We fall
    // back to the logical-index axis, which extends infinitely, and extrapolate
    // a synthetic time off the last bar using the bar interval. Both directions
    // share the same anchor + interval so a future point round-trips (place →
    // project) to the same pixel. With the host's future axis a future time
    // sits on the future bar that holds it and an x gives the open time of its
    // nearest future bar.
    timeToX: (l) => {
      const s = e.timeScale().timeToCoordinate(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = ot(l);
      if (a == null) return null;
      const f = _n(c, a, r());
      return f == null ? null : ol(e, f);
    },
    xToTime: (l) => {
      const s = e.timeScale().coordinateToTime(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = e.timeScale().coordinateToLogical(l), f = ot(c[c.length - 1].time);
      if (a == null || f == null) return null;
      const h = r();
      if (h && a > c.length - 1) {
        const x = Math.round(a - (c.length - 1));
        if (x <= 0) return c[c.length - 1].time;
        const p = h.time(x, f);
        if (p != null) return p;
      }
      const d = ot(c[0].time);
      if (h != null && h.pastTime && d != null && a < 0) {
        const x = Math.round(-a);
        if (x <= 0) return c[0].time;
        const p = h.pastTime(x, d);
        if (p != null) return p;
      }
      const u = un(c);
      return u <= 0 ? null : a > c.length - 1 ? f + Math.max(1, Math.round(a - (c.length - 1))) * u : Math.round(f + (a - (c.length - 1)) * u);
    },
    barAt: (l) => Kf(n(), l),
    timeToBarIndex: (l) => {
      const s = n();
      if (s.length === 0) return null;
      const c = ot(l);
      if (c == null) return null;
      const a = _n(s, c, r());
      return a == null ? null : Math.round(a);
    },
    barIndexToTime: (l) => {
      const s = n();
      if (s.length === 0) return null;
      if (l >= 0 && l < s.length) return s[l].time;
      const c = s.length - 1, a = ot(s[c].time);
      if (a == null) return null;
      const f = r();
      if (f && l > c) {
        const u = f.time(l - c, a);
        if (u != null) return u;
      }
      const h = ot(s[0].time);
      if (f != null && f.pastTime && h != null && l < 0) {
        const u = f.pastTime(-l, h);
        if (u != null) return u;
      }
      const d = un(s);
      return Math.round(a + (l - c) * d);
    },
    bars: n,
    visibleTimeRange: () => {
      const l = e.timeScale().getVisibleRange();
      if (!l) return null;
      const s = ot(l.from), c = ot(l.to);
      return s == null || c == null ? null : { from: s, to: c };
    },
    indicatorValuesAt: (l) => o(ot(l)),
    pipSize: () => {
      const l = t.options().priceFormat;
      return l && typeof l.minMove == "number" && l.minMove > 0 ? l.minMove : 0.01;
    },
    addPriceLine: (l) => t.createPriceLine(l),
    removePriceLine: (l) => t.removePriceLine(l),
    zoomToScreenRect: (l, s, c, a) => {
      const f = e.timeScale(), h = f.coordinateToLogical(Math.min(l, s)), d = f.coordinateToLogical(Math.max(l, s));
      h != null && d != null && d > h && f.setVisibleLogicalRange({ from: h, to: d });
      const u = t.coordinateToPrice(c), x = t.coordinateToPrice(a);
      if (u != null && x != null) {
        const p = Math.min(u, x), y = Math.max(u, x);
        if (y > p) {
          const b = t.priceScale();
          b.setAutoScale(!1), b.setVisibleRange({ from: p, to: y });
        }
      }
    },
    formatTime: (l) => {
      const s = e.options(), c = s.localization.timeFormatter;
      if (c) return c(l);
      const a = ot(l);
      if (a == null) return String(l);
      const f = new Date(a * 1e3), h = qf(s.localization.locale).format(f), d = `${f.getUTCDate()} ${h} '${String(f.getUTCFullYear() % 100).padStart(2, "0")}`;
      if (!s.timeScale.timeVisible) return d;
      const u = (p) => String(p).padStart(2, "0"), x = `${u(f.getUTCHours())}:${u(f.getUTCMinutes())}${s.timeScale.secondsVisible ? `:${u(f.getUTCSeconds())}` : ""}`;
      return `${d}   ${x}`;
    },
    timeInfo: () => i(),
    timeAxis: () => {
      const l = e.options().layout;
      return { height: e.timeScale().height(), width: e.timeScale().width(), fontSize: l.fontSize, fontFamily: l.fontFamily };
    }
  };
}
const ri = /* @__PURE__ */ new Map();
function qf(e) {
  let t = ri.get(e);
  return t || (t = new Intl.DateTimeFormat(e, { month: "short", timeZone: "UTC" }), ri.set(e, t)), t;
}
function ot(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isFinite(t) ? t / 1e3 : null;
  }
  return typeof e == "object" && e !== null && "year" in e ? Date.UTC(e.year, e.month - 1, e.day) / 1e3 : null;
}
function un(e) {
  if (e.length < 2) return 86400;
  const t = [];
  for (let n = Math.max(1, e.length - 50); n < e.length; n++) {
    const o = ot(e[n - 1].time), i = ot(e[n].time);
    o != null && i != null && i > o && t.push(i - o);
  }
  return t.length === 0 ? 86400 : (t.sort((n, o) => n - o), t[Math.floor(t.length / 2)]);
}
function _n(e, t, n) {
  const o = e.length, i = ot(e[0].time), r = ot(e[o - 1].time);
  if (i == null || r == null) return null;
  const l = (n == null ? void 0 : n.timeKey) ?? ((c) => c), s = l(t);
  if (s >= l(r)) {
    if (n) return o - 1 + n.slots(t, r);
    if (t <= r) return o - 1;
    const c = un(e);
    return c > 0 ? o - 1 + Math.floor((t - r) / c) : null;
  }
  if (s < l(i)) {
    if (n != null && n.pastSlots) return -n.pastSlots(t, i);
    const c = un(e);
    return c > 0 ? (t - i) / c : null;
  }
  return Zf(e, s, l);
}
function Zf(e, t, n) {
  let o = 0, i = e.length - 1;
  for (; o < i; ) {
    const r = o + i + 1 >> 1, l = ot(e[r].time);
    l != null && n(l) <= t ? o = r : i = r - 1;
  }
  return o;
}
function ol(e, t) {
  const n = e.timeScale(), o = Math.floor(t), i = n.logicalToCoordinate(o);
  if (i == null) return null;
  const r = t - o;
  if (r === 0) return i;
  const l = n.logicalToCoordinate(o + 1);
  return l == null ? i : i + r * (l - i);
}
function vh(e, t, n, o) {
  if (n.length === 0) return null;
  const i = _n(n, t, o);
  return i == null ? null : ol(e, i);
}
function Kf(e, t) {
  if (e.length === 0) return null;
  const n = ot(t);
  if (n == null) return e[0];
  let o = e[0], i = 1 / 0;
  for (const r of e) {
    const l = ot(r.time);
    if (l == null) continue;
    const s = Math.abs(l - n);
    s < i && (o = r, i = s);
  }
  return o;
}
const li = "#1e53e5";
function Qf(e, t, n) {
  const o = { clips: /* @__PURE__ */ new Map(), grads: /* @__PURE__ */ new Map() };
  for (const i of t) Nn(e, i, n, o);
}
function Nn(e, t, n, o) {
  switch (t.t) {
    case "clip": {
      const l = t.polys;
      o.clips.set(t.name, (s) => {
        const a = new Path2D();
        a.rect(-1e5, -1e5, 2 * 1e5, 2 * 1e5);
        for (const f of l)
          if (f.length) {
            a.moveTo(f[0].x, f[0].y);
            for (let h = 1; h < f.length; h++) a.lineTo(f[h].x, f[h].y);
            a.closePath();
          }
        s.clip(a, "evenodd");
      });
      return;
    }
    case "clipRect": {
      const { x: l, y: s, w: c, h: a } = t;
      o.clips.set(t.name, (f) => {
        const h = new Path2D();
        h.rect(l, s, c, a), f.clip(h);
      });
      return;
    }
    case "radialGradient": {
      const l = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.r);
      for (const s of t.stops) l.addColorStop(s.offset, rl(s.color, s.opacity));
      o.grads.set(t.name, l);
      return;
    }
    case "hit":
    case "hitPath":
      return;
    case "anchors":
      rh(e, t.pts, t.squares, n.anchors);
      return;
  }
  const i = "clip" in t && t.clip ? o.clips.get(t.clip) : void 0, r = !!i || t.t === "group" || "transform" in t && !!t.transform;
  switch (r && e.save(), i && i(e), t.t) {
    case "line": {
      const l = new Path2D();
      l.moveTo(t.a.x, t.a.y), l.lineTo(t.b.x, t.b.y), ae(e, l, t, o, !1);
      break;
    }
    case "polyline":
    case "polygon": {
      const l = new Path2D();
      t.pts.forEach((s, c) => c === 0 ? l.moveTo(s.x, s.y) : l.lineTo(s.x, s.y)), t.t === "polygon" && t.pts.length && l.closePath(), ae(e, l, t, o, !0);
      break;
    }
    case "path": {
      t.transform && Pn(e, t.transform), ae(e, new Path2D(t.d), t, o, !0);
      break;
    }
    case "rect": {
      if (t.w < 0 || t.h < 0) break;
      const l = new Path2D(), s = Math.min(t.rx ?? t.ry ?? 0, t.w / 2), c = Math.min(t.ry ?? t.rx ?? 0, t.h / 2);
      s > 0 || c > 0 ? Yn(l, t.x, t.y, t.w, t.h, s, c) : l.rect(t.x, t.y, t.w, t.h), ae(e, l, t, o, !0);
      break;
    }
    case "circle": {
      if (t.r <= 0) break;
      const l = new Path2D();
      l.arc(t.cx, t.cy, t.r, 0, Math.PI * 2), ae(e, l, t, o, !0);
      break;
    }
    case "ellipse": {
      if (t.transform && Pn(e, t.transform), t.rx <= 0 || t.ry <= 0) break;
      const l = new Path2D();
      l.ellipse(t.cx, t.cy, t.rx, t.ry, 0, 0, Math.PI * 2), ae(e, l, t, o, !0);
      break;
    }
    case "text":
      eh(e, t, n);
      break;
    case "image":
      oh(e, t, n);
      break;
    case "glyph":
      ih(e, t, n);
      break;
    case "group": {
      if (t.transform && Pn(e, t.transform), t.opacity != null && t.opacity < 1) {
        const l = Jf(e);
        if (l) {
          for (const s of t.items) Nn(l, s, n, o);
          e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha *= t.opacity, e.drawImage(l.canvas, 0, 0), e.restore();
          break;
        }
        e.globalAlpha *= t.opacity;
      }
      for (const l of t.items) Nn(e, l, n, o);
      break;
    }
  }
  r && e.restore();
}
function Jf(e) {
  const t = e.canvas.width, n = e.canvas.height;
  if (!t || !n) return null;
  const o = document.createElement("canvas");
  o.width = t, o.height = n;
  const i = o.getContext("2d");
  return i ? (i.setTransform(e.getTransform()), i) : null;
}
function ae(e, t, n, o, i) {
  const r = n.fillRef ? o.grads.get(n.fillRef) ?? null : i ? n.fill ?? "#000000" : null, l = n.stroke, s = n.shadow;
  if (r && r !== "none" && r !== "transparent" && (e.save(), s && si(e, s), e.globalAlpha *= n.fillOpacity ?? 1, e.fillStyle = r, e.fill(t, n.fillRule === "evenodd" ? "evenodd" : "nonzero"), e.restore()), l && l !== "none" && l !== "transparent") {
    const c = n.strokeWidth ?? 1;
    if (c <= 0) return;
    e.save(), s && (!r || r === "none" || r === "transparent") && si(e, s), e.globalAlpha *= n.strokeOpacity ?? 1, e.strokeStyle = l, e.lineWidth = c, e.lineCap = n.cap ?? "butt", e.lineJoin = n.join ?? "miter", e.setLineDash(th(n.dash)), e.stroke(t), e.restore();
  }
}
function si(e, t) {
  e.shadowOffsetX = t.dx, e.shadowOffsetY = t.dy, e.shadowBlur = t.blur, e.shadowColor = t.color;
}
function th(e) {
  if (!e || e === "none") return [];
  const t = e.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
  return !t.length || t.every((n) => n === 0) ? [] : t.length % 2 ? [...t, ...t] : t;
}
function Yn(e, t, n, o, i, r, l) {
  e.moveTo(t + r, n), e.lineTo(t + o - r, n), e.ellipse(t + o - r, n + l, r, l, 0, -Math.PI / 2, 0), e.lineTo(t + o, n + i - l), e.ellipse(t + o - r, n + i - l, r, l, 0, 0, Math.PI / 2), e.lineTo(t + r, n + i), e.ellipse(t + r, n + i - l, r, l, 0, Math.PI / 2, Math.PI), e.lineTo(t, n + l), e.ellipse(t + r, n + l, r, l, 0, Math.PI, 3 * Math.PI / 2), e.closePath();
}
function Pn(e, t) {
  const n = /(rotate|translate|scale|matrix)\s*\(([^)]*)\)/g;
  let o;
  for (; o = n.exec(t); ) {
    const i = o[2].split(/[\s,]+/).filter(Boolean).map(Number);
    switch (o[1]) {
      case "rotate": {
        const r = (i[0] ?? 0) * Math.PI / 180;
        i.length >= 3 ? (e.translate(i[1], i[2]), e.rotate(r), e.translate(-i[1], -i[2])) : e.rotate(r);
        break;
      }
      case "translate":
        e.translate(i[0] ?? 0, i[1] ?? 0);
        break;
      case "scale":
        e.scale(i[0] ?? 1, i[1] ?? i[0] ?? 1);
        break;
      case "matrix":
        e.transform(i[0], i[1], i[2], i[3], i[4], i[5]);
        break;
    }
  }
}
function eh(e, t, n) {
  const o = t.pre ? t.text : t.text.replace(/\s+/g, " ").trim();
  if (!o) return;
  e.save(), t.opacity != null && (e.globalAlpha *= t.opacity);
  const i = t.weight === "bold" ? 700 : t.weight ?? 400;
  e.font = `${t.fontStyle === "italic" ? "italic " : ""}${i} ${t.size}px ${t.family ?? n.fontFamily}`, e.textAlign = t.anchor === "middle" ? "center" : t.anchor === "end" ? "right" : "left";
  let r = t.y;
  t.baseline === "central" ? (e.textBaseline = "alphabetic", r += nh(e)) : e.textBaseline = t.baseline === "middle" ? "middle" : t.baseline === "hanging" ? "hanging" : "alphabetic", e.fillStyle = t.fill ?? "#000000", e.fillText(o, t.x, r), e.restore();
}
const ci = /* @__PURE__ */ new Map();
function nh(e) {
  let t = ci.get(e.font);
  if (t == null) {
    const n = e.measureText("H");
    t = (n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2, ci.set(e.font, t);
  }
  return t;
}
const ai = /* @__PURE__ */ new Map();
function il(e, t) {
  let n = ai.get(e);
  return n || (n = new Image(), n.onload = () => {
    var o;
    return (o = t.onAsyncLoad) == null ? void 0 : o.call(t);
  }, n.src = e, ai.set(e, n)), n.complete && n.naturalWidth > 0 ? n : null;
}
function oh(e, t, n) {
  if (!t.href) return;
  const o = il(t.href, n);
  if (o) {
    if (e.save(), t.opacity != null && (e.globalAlpha *= t.opacity), t.stretch) e.drawImage(o, t.x, t.y, t.w, t.h);
    else {
      const i = Math.min(t.w / o.naturalWidth, t.h / o.naturalHeight), r = o.naturalWidth * i, l = o.naturalHeight * i;
      e.drawImage(o, t.x + (t.w - r) / 2, t.y + (t.h - l) / 2, r, l);
    }
    e.restore();
  }
}
function ih(e, t, n) {
  const o = t.glyph.trim();
  if (o) {
    if (o.startsWith("<svg")) {
      let i = o.replace(/currentColor/g, t.color);
      /xmlns=/.test(i) || (i = i.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
      const r = il(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`, n);
      r && e.drawImage(r, t.x, t.y, t.size, t.size);
      return;
    }
    e.save(), e.font = `${t.size - 4}px ${n.fontFamily}`, e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = t.color, e.fillText(o, t.x + t.size / 2, t.y + t.size / 2), e.restore();
  }
}
function rh(e, t, n, o) {
  const i = o.selected ? 2 : 1;
  t.forEach((r, l) => {
    const s = !!(n != null && n.includes(l));
    if (e.save(), o.hovered === l) {
      e.strokeStyle = rl(li, 0.2), e.lineWidth = 3;
      const a = new Path2D();
      s ? Yn(a, r.x - 6 - 1.5, r.y - 6 - 1.5, 15, 15, 4.5, 4.5) : a.arc(r.x, r.y, 6 + 1.5, 0, Math.PI * 2), e.stroke(a);
    }
    const c = new Path2D();
    if (s) {
      const a = 12 - i;
      Yn(c, r.x - 6 + i / 2, r.y - 6 + i / 2, a, a, 3, 3);
    } else c.arc(r.x, r.y, 6 - i / 2, 0, Math.PI * 2);
    e.fillStyle = o.fillAt(r.y), e.fill(c), e.strokeStyle = li, e.lineWidth = i, e.stroke(c), e.restore();
  });
}
function rl(e, t) {
  if (t >= 1) return e;
  const n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
  if (n) {
    const i = n[1].length === 3 ? n[1].split("").map((l) => l + l).join("") : n[1], r = parseInt(i, 16);
    return `rgba(${r >> 16}, ${r >> 8 & 255}, ${r & 255}, ${t})`;
  }
  const o = /^rgba?\(([^)]*)\)$/i.exec(e);
  if (o) {
    const [i, r, l, s] = o[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return `rgba(${i}, ${r}, ${l}, ${(s ?? 1) * t})`;
  }
  return e;
}
const Bt = (e) => e.pointerType === "touch" || e.pointerType === "pen", lh = () => `dw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
class Lh {
  constructor(t, n, o = {}) {
    D(this, "chart");
    D(this, "series");
    D(this, "opts");
    D(this, "coords");
    D(this, "primitive");
    D(this, "el");
    D(this, "listeners", { change: /* @__PURE__ */ new Set(), add: /* @__PURE__ */ new Set(), update: /* @__PURE__ */ new Set(), remove: /* @__PURE__ */ new Set(), selection: /* @__PURE__ */ new Set(), tool: /* @__PURE__ */ new Set(), visibility: /* @__PURE__ */ new Set(), textEdit: /* @__PURE__ */ new Set(), gestureEnd: /* @__PURE__ */ new Set(), tableEdit: /* @__PURE__ */ new Set() });
    D(this, "list", []);
    D(this, "selected", []);
    /** "Hide all drawings": off = nothing is drawn or hit (not saved). */
    D(this, "visible", !0);
    D(this, "hovered", null);
    D(this, "spec", null);
    D(this, "glyph");
    D(this, "pending", []);
    D(this, "cursor", null);
    D(this, "gesture", null);
    /** UI state of the selected table: active cell, open editor, hovered
     *  resize edge. */
    D(this, "tableUi", null);
    /** Cursor over the hovered drawing (pointer, move when selected, resize
     *  cursors on anchors and table edges), null = the chart's own. */
    D(this, "hoverCursor", null);
    /** Modifiers held on the keyboard (used when `keyboard !== false`) and on the latest pointer event (used when `keyboard: false`). */
    D(this, "keyShift", !1);
    D(this, "keyCtrl", !1);
    D(this, "ptrShift", !1);
    D(this, "ptrCtrl", !1);
    D(this, "savedScroll", null);
    /** Removers of the active gesture's window / document listeners (destroy() runs them). */
    D(this, "gestureOff", []);
    /** Remover of the touchmove guard of a touch / pen hold. */
    D(this, "touchGuardOff", null);
    /** Touch / pen pointers down while the chart is held (pointerId): the chart is given back once they have all
     *  lifted (not with secondFingerPinch). */
    D(this, "heldTouches", null);
    D(this, "heldTouchesOff", null);
    /** The gesture asked for the chart back while a finger was still down. */
    D(this, "releaseWanted", !1);
    /** The last press was a touch: the double-click that follows it hits fills. */
    D(this, "lastTouch", !1);
    /** The last press was a touch or a pen: the double-click that follows it is hit with touchHitTolerance. */
    D(this, "lastTouchLike", !1);
    /** Drops the pending tap of a touch press on an unselected drawing (a second finger). */
    D(this, "cancelTap", null);
    D(this, "off", []);
    this.chart = t, this.series = n, this.opts = { magnet: "off", ...o };
    const i = o.bars ?? (() => ch(n));
    this.coords = jf(t, n, i, () => [], o.timeInfo), o.formatLabel && (this.coords.formatLabel = o.formatLabel), this.primitive = new fh(this), n.attachPrimitive(this.primitive), this.el = t.chartElement(), this.listen(this.el, "pointerdown", (r) => this.onPointerDown(r), !0), this.listen(this.el, "pointermove", (r) => this.onHover(r)), this.listen(this.el, "pointerleave", () => {
      this.hoverCursor = null, this.setHover(null);
    }), this.listen(this.el, "dblclick", (r) => this.onDoubleClick(r), !0), o.keyboard !== !1 && (this.listen(window, "keydown", (r) => this.onKey(r)), this.listen(window, "keyup", (r) => this.onKey(r))), this.listen(window, "blur", () => {
      this.keyShift = this.keyCtrl = this.ptrShift = this.ptrCtrl = !1;
    }), this.off.push(ss(() => {
      var r;
      for (const l of this.list) l.kind === "image" && as((r = l.image) == null ? void 0 : r.name) && this.remove(l.id);
      this.redraw();
    }));
  }
  on(t, n) {
    return this.listeners[t].add(n), () => this.listeners[t].delete(n);
  }
  /** Arm a tool (a DrawingKind of the core specs) or disarm (null). `glyph`:
   *  the font-icon glyph to place. */
  setTool(t, n = {}) {
    const o = t ? Bn(t) ?? null : null;
    o && this.setDrawingsVisible(!0), this.spec = o, this.glyph = n.glyph, this.pending = [], this.cursor = null, this.emit("tool", o ? o.kind : null), this.redraw();
  }
  tool() {
    var t;
    return ((t = this.spec) == null ? void 0 : t.kind) ?? null;
  }
  /** Cancel a half-placed drawing and its preview; the armed tool stays. No-op with nothing pending. */
  cancelPending() {
    this.pending.length && (this.pending = [], this.cursor = null, this.redraw());
  }
  setMagnet(t) {
    this.opts.magnet = t;
  }
  setInterval(t) {
    this.opts.interval = t, this.dropHidden(), this.redraw();
  }
  /** "Hide all drawings": hide / show every drawing without touching
   *  them (the drawings' own `hidden` flag and the saved JSON stay as they
   *  are). Hiding disarms the tool and clears the selection. */
  setDrawingsVisible(t) {
    this.visible !== t && (this.visible = t, t || (this.spec && this.setTool(null), this.dropHidden()), this.emit("visibility", t), this.redraw());
  }
  drawingsVisible() {
    return this.visible;
  }
  setStayInDrawingMode(t) {
    this.opts.stayInDrawingMode = t;
  }
  /** Change the `touchHitTolerance` option; undefined = mouse slop for every pointer. */
  setTouchHitTolerance(t) {
    this.opts.touchHitTolerance = t;
  }
  /** View-only switch (see the `interactive` option). Turning it off clears the selection, the pending points of
   *  a half-placed drawing, the hover and the preview cursor; the armed tool and the drawings are left as they are,
   *  and a drag already in progress finishes on its release. */
  setInteractive(t) {
    this.opts.interactive = t, !t && (this.pending = [], this.hoverCursor = null, this.cursor = null, this.setHover(null), this.selected.length && this.select([]), this.redraw());
  }
  /** Replace the label hook after construction (e.g. a live language switch) and
   *  repaint; `undefined` restores the library defaults. */
  setFormatLabel(t) {
    this.coords.formatLabel = t, this.redraw();
  }
  drawings() {
    return this.list;
  }
  get(t) {
    return this.list.find((n) => n.id === t);
  }
  /** Add a drawing (default style of its kind when none); returns its id. */
  add(t) {
    const n = { id: lh(), style: de(t.kind), ...t };
    return this.list = [...this.list, n], this.emit("add", n), this.changed(), n.id;
  }
  update(t) {
    const n = this.get(t.id);
    n && (this.list = this.list.map((o) => o.id === t.id ? t : o), this.dropHidden(), this.emit("update", t, n), this.changed());
  }
  /** Hide / show one drawing (its `hidden` flag, saved with it): a hidden
   *  drawing is not drawn, hit or selected. */
  setHidden(t, n) {
    const o = this.get(t);
    !o || !!o.hidden === n || this.update({ ...o, hidden: n });
  }
  remove(t) {
    const n = this.get(t);
    n && (this.list = this.list.filter((o) => o.id !== t), this.selected.includes(t) && this.select(this.selected.filter((o) => o !== t)), this.emit("remove", n), this.changed());
  }
  clear() {
    this.list = [], this.select([]), this.changed();
  }
  /** Z-order (Visual order): the list order is the draw order. */
  bringToFront(t) {
    this.reorder(t, this.list.length - 1);
  }
  sendToBack(t) {
    this.reorder(t, 0);
  }
  select(t) {
    this.selected = t.filter((n) => this.get(n)), this.tableUi && !this.selected.includes(this.tableUi.id) && (this.tableUi = null), this.emit("selection", this.selected), this.redraw();
  }
  selection() {
    return this.selected;
  }
  /** Image: placed at the pane centre at its initial size (a quarter of
   *  the pane at most) and selected. The file must be known to the core
   *  image cache (cacheImage / setImageReader) under `name`. */
  addImage(t) {
    const { w: n, h: o } = this.paneSize(), i = _(this.coords, { x: n / 2, y: o / 2 });
    if (!i) return null;
    const r = de("image"), l = this.add({
      kind: "image",
      points: [i],
      image: { name: t.name, ...hs(t.width, t.height, n, o) },
      style: { ...r, transparency: t.transparency ?? r.transparency }
    });
    return this.select([l]), l;
  }
  /** "Anchor drawing" (text, pin, table): an anchored drawing keeps its
   *  pane position when the chart scrolls; toggling back turns it into a
   *  time / price point again. Returns whether the drawing changed. */
  toggleAnchored(t) {
    const n = this.get(t);
    if (!n) return !1;
    const o = Uf(n, this.coords, this.paneSize());
    return o ? (this.update(o), this.emit("gestureEnd"), !0) : !1;
  }
  /** The table UI state (active cell, editor open, hovered edge) or null. */
  tableState() {
    return this.tableUi;
  }
  setTableCellText(t, n, o) {
    const i = this.get(t);
    (i == null ? void 0 : i.kind) === "table" && this.update({ ...i, style: { ...i.style, ...ls(i.style, n, o) } });
  }
  /** The cell editor closed (the cell stays active). */
  endTableEdit() {
    this.tableUi && (this.tableUi = { ...this.tableUi, editing: !1 }), this.redraw();
  }
  /** Table context actions on the active cell (insert after it, or at the
   *  end without one; remove its row / column). */
  tableOp(t, n) {
    var r, l;
    const o = this.get(t);
    if ((o == null ? void 0 : o.kind) !== "table") return;
    const i = ((r = this.tableUi) == null ? void 0 : r.id) === t ? this.tableUi.cell : null;
    if (n === "insert-column" || n === "insert-row")
      this.update({ ...o, style: { ...o.style, ...os(o.style, n === "insert-row" ? "row" : "column", i) } });
    else {
      const s = n === "remove-row" ? "row" : "column";
      if (!i || !is(o.style, s)) return;
      const c = rs(o.style, s, i);
      this.update({ ...o, style: { ...o.style, ...c.patch } }), this.tableUi = { id: t, cell: c.cell, editing: ((l = this.tableUi) == null ? void 0 : l.editing) ?? !1, edge: null };
    }
    this.emit("gestureEnd");
  }
  /** The drawings as JSON (the core Drawing model). */
  exportJSON() {
    return JSON.stringify(this.list);
  }
  /** Replace the drawings from JSON (string or parsed): entries are checked
   *  and migrated (core parseDrawings); returns how many were loaded. */
  importJSON(t) {
    const n = typeof t == "string" ? JSON.parse(t) : t;
    return this.list = xf(n), this.select([]), this.changed(), this.list.length;
  }
  /** Redraw on the next frame (the chart repaints the primitive). */
  redraw() {
    this.primitive.requestUpdate();
  }
  destroy() {
    this.endGesture(), this.releaseChart(!0);
    for (const t of [...this.gestureOff]) t();
    for (const t of this.off) t();
    this.series.detachPrimitive(this.primitive);
  }
  // ── rendering (called by the primitive) ─────────────────────────────────
  /** Every visible drawing, then the placement preview, as scenes in pane
   *  coordinates, with the anchor state of their drawing (ring stroke 2 when
   *  selected, the hovered anchor's halo). */
  scenes(t, n) {
    var s, c;
    const o = [], i = this.coords, r = { w: t, h: n };
    for (const a of this.list) {
      if (!this.shown(a)) continue;
      const f = ce(i, a, r);
      if (!f) continue;
      const h = this.selected.includes(a.id), d = ((s = this.hovered) == null ? void 0 : s.id) === a.id && !a.locked;
      if (!h && !d && !ii(a, f, { x0: 0, y0: 0, x1: t, y1: n })) continue;
      const u = h || d && !this.spec, x = a.kind === "table" && h && ((c = this.tableUi) == null ? void 0 : c.id) === a.id ? this.tableUi : null, p = Sn(a, f, { w: t, h: n, coords: i, selected: u && !a.locked, hovered: d, textSelected: h, tableUi: x });
      o.push({ scene: p, selected: h, hoveredAnchor: d ? this.hovered.anchor : -1 }), h && a.locked && o.push({ scene: df(f, a.style.color), selected: h, hoveredAnchor: -1 });
    }
    const l = this.previewScene(t, n);
    return l && o.push({ scene: l, selected: !1, hoveredAnchor: -1 }), o;
  }
  /** Axis labels of the visible drawings (core drawingAxisLabels) as
   *  lightweight-charts axis views: prices formatted by the series, times by
   *  the chart's time formatter. */
  axisViews() {
    const t = [], n = [], o = this.coords, i = this.paneSize(), r = this.series.priceFormatter();
    for (const l of this.list) {
      if (!this.shown(l)) continue;
      const s = ce(o, l, i);
      if (!s) continue;
      const c = yc(l, s, o);
      for (const a of c.price) {
        const f = o.priceToY(a.price);
        f != null && t.push(fi(f, r.format(a.price), a.back, a.color));
      }
      for (const a of c.time) {
        const f = o.timeToX(a.time);
        f != null && n.push(fi(f, o.formatTime(a.time), a.back, a.color));
      }
    }
    return { price: t, time: n };
  }
  /** The cursor at a pane point, for the primitive hitTest (lightweight-
   *  charts shows it): crosshair while a tool is armed, the hovered
   *  drawing's cursor, else null (the chart's own). */
  hoveredId() {
    var t;
    return ((t = this.hovered) == null ? void 0 : t.id) ?? null;
  }
  cursorAt() {
    var t;
    return this.opts.interactive === !1 ? null : this.spec ? "crosshair" : (t = this.gesture) != null && t.active ? this.gesture.mode.hit === "body" ? "move" : this.hoverCursor : this.hoverCursor;
  }
  fontFamily() {
    return this.opts.fontFamily ?? this.chart.options().layout.fontFamily;
  }
  /** Chart background at a y (the anchor fill). */
  backgroundAt(t, n) {
    const o = this.chart.options().layout.background;
    return o.type === "gradient" && o.topColor && o.bottomColor ? ah(o.topColor, o.bottomColor, n > 0 ? Math.max(0, Math.min(1, t / n)) : 0) : o.color ?? "#ffffff";
  }
  // ── internals ─────────────────────────────────────────────────────────────
  listen(t, n, o, i = !1) {
    t.addEventListener(n, o, i), this.off.push(() => t.removeEventListener(n, o, i));
  }
  emit(t, ...n) {
    for (const o of this.listeners[t]) o(...n);
  }
  changed() {
    this.emit("change", this.list), this.redraw();
  }
  reorder(t, n) {
    const o = this.list.findIndex((l) => l.id === t);
    if (o < 0) return;
    const i = this.list.slice(), [r] = i.splice(o, 1);
    i.splice(Math.max(0, Math.min(i.length, n)), 0, r), this.list = i, this.changed();
  }
  shown(t) {
    return this.visible && !t.hidden && (this.opts.interval == null || fl(t.visibility, this.opts.interval));
  }
  /** Drawings that are no longer shown leave the selection and the hover:
   *  Delete must not remove a drawing the user cannot see. */
  dropHidden() {
    const t = (n) => {
      const o = this.get(n);
      return !!o && this.shown(o);
    };
    this.hovered && !t(this.hovered.id) && (this.hovered = null, this.hoverCursor = null), this.selected.every(t) || this.select(this.selected.filter(t));
  }
  paneSize() {
    try {
      const t = this.chart.paneSize(this.series.getPane().paneIndex());
      return { w: t.width, h: t.height };
    } catch {
      return { w: 0, h: 0 };
    }
  }
  /** `p` moved onto the pane rect. */
  toPane(t) {
    const { w: n, h: o } = this.paneSize();
    return { x: Math.min(Math.max(t.x, 0), n), y: Math.min(Math.max(t.y, 0), o) };
  }
  /** The next placement point: on the pane edge when clampToPane and a point is pending (the preview and a
   *  dragToPlace release land where a press outside the pane would). */
  placementPoint(t) {
    return this.opts.clampToPane && this.spec && this.pending.length ? this.toPane(t) : t;
  }
  /** Pointer position in pane coordinates. */
  panePoint(t) {
    const o = (this.series.getPane().getHTMLElement() ?? this.el).getBoundingClientRect(), i = this.chart.priceScale("left").width(), r = this.el.getBoundingClientRect().left;
    return { x: t.clientX - r - i, y: t.clientY - o.top };
  }
  magnet() {
    var i;
    const t = this.opts.magnet ?? "off", n = t === "strong" ? "strong" : "weak", o = this.pending.length > 0 || !!((i = this.gesture) != null && i.active) && this.gesture.mode.hit === "handle";
    return this.shift && o ? { enabled: !1, mode: n } : this.ctrl ? { enabled: t === "off", mode: "strong" } : { enabled: t !== "off", mode: n };
  }
  snapFn() {
    const t = this.magnet();
    return t.enabled ? (n) => this.magnetOf(n, t.mode) ?? n : (n) => n;
  }
  /** The magnet snap of a point: the host's `magnetSource` candidates when set, else the bar OHLC. */
  magnetOf(t, n) {
    const o = this.opts.magnetSource;
    return o ? kf(t, this.coords, n, o) : wf(t, this.coords, n);
  }
  dataAt(t) {
    const n = _(this.coords, t);
    return n ? this.snapFn()(n) : null;
  }
  /** The magnet-snapped aim point of the preview (x and y lock onto the
   *  candle when the magnet engages). */
  aimAt(t) {
    const n = this.magnet();
    if (!n.enabled) return t;
    const o = _(this.coords, t), i = o ? this.magnetOf(o, n.mode) : null;
    return i && tt(this.coords, i) || t;
  }
  /** `touch`: a fill counts as the drawing's body; a mouse or pen press on
   *  a fill passes through to the chart.
   *  `touchLike`: a touch / pen pointer, hit with `touchHitTolerance`. */
  hitTopmost(t, n, o) {
    const { w: i, h: r } = this.paneSize();
    if (t.x < 0 || t.x > i || t.y < 0 || t.y > r) return null;
    const l = (f) => (h) => {
      if (!this.shown(h)) return null;
      const d = ce(this.coords, h, { w: i, h: r });
      if (!d) return null;
      const u = Math.max(f ?? 0, 6) + 16;
      return ii(h, d, { x0: t.x - u, y0: t.y - u, x1: t.x + u, y1: t.y + u }) ? hc(h, d, t, i, r, this.coords, this.selected.includes(h.id), f) : null;
    }, s = o ? this.opts.touchHitTolerance : void 0;
    let c = null;
    if (s != null && s > 6) {
      const f = _o(this.list, l(), { fills: !1 });
      f && (c = { item: f.item, hit: l(s)(f.item) ?? f.hit });
    }
    c ?? (c = _o(this.list, l(s), { fills: n }));
    const a = c && ce(this.coords, c.item, { w: i, h: r });
    return c && a ? { drawing: c.item, mode: c.hit, pts: a } : null;
  }
  setHover(t) {
    var n, o;
    ((n = this.hovered) == null ? void 0 : n.id) === (t == null ? void 0 : t.id) && ((o = this.hovered) == null ? void 0 : o.anchor) === (t == null ? void 0 : t.anchor) || (this.hovered = t, this.redraw());
  }
  /** Take the pointer gesture from the chart: no pan / zoom until release. */
  holdChart(t) {
    if (this.savedScroll) return;
    const n = this.chart.options();
    if (this.savedScroll = { handleScroll: structuredClone(n.handleScroll), handleScale: structuredClone(n.handleScale) }, this.chart.applyOptions({ handleScroll: !1, handleScale: !1 }), Bt(t)) {
      const o = (i) => i.preventDefault();
      this.el.addEventListener("touchmove", o, { passive: !1 }), this.touchGuardOff = () => this.el.removeEventListener("touchmove", o), this.opts.secondFingerPinch || this.trackTouches(t.pointerId);
    }
  }
  /** Follow the touch / pen pointers of a hold: a later finger joins (onPointerDown), each lift leaves; the
   *  release the gesture asked for meanwhile happens when the last one is up. */
  trackTouches(t) {
    this.heldTouches = /* @__PURE__ */ new Set([t]);
    const n = (o) => {
      const i = o;
      !Bt(i) || !this.heldTouches || (this.heldTouches.delete(i.pointerId), !this.heldTouches.size && this.releaseWanted && this.releaseChart());
    };
    window.addEventListener("pointerup", n, !0), window.addEventListener("pointercancel", n, !0), this.heldTouchesOff = () => {
      window.removeEventListener("pointerup", n, !0), window.removeEventListener("pointercancel", n, !0);
    };
  }
  /** Give the chart its pan / zoom back; deferred while a finger of the hold is still down, unless `force`. */
  releaseChart(t = !1) {
    var n, o, i;
    if (!t && ((n = this.heldTouches) != null && n.size)) {
      this.releaseWanted = !0;
      return;
    }
    this.releaseWanted = !1, (o = this.heldTouchesOff) == null || o.call(this), this.heldTouchesOff = null, this.heldTouches = null, (i = this.touchGuardOff) == null || i.call(this), this.touchGuardOff = null, this.savedScroll && (this.chart.applyOptions(this.savedScroll), this.savedScroll = null);
  }
  /** Listen for a gesture's pointer events; the returned remover also leaves `gestureOff`. */
  gestureListen(t, n, o) {
    t.addEventListener(n, o);
    const i = () => {
      t.removeEventListener(n, o);
      const r = this.gestureOff.indexOf(i);
      r >= 0 && this.gestureOff.splice(r, 1);
    };
    return this.gestureOff.push(i), i;
  }
  /** A held gesture ends on pointerup AND pointercancel (the browser takes a touch gesture away with the
   *  latter): `done` runs once, both listeners are gone by then. */
  onRelease(t, n) {
    const o = (l) => {
      i(), r(), n(l);
    }, i = this.gestureListen(t, "pointerup", o), r = this.gestureListen(t, "pointercancel", o);
  }
  // keyboard on (default): the keys alone, exactly as 0.6.3; keyboard: false: the pointer events.
  get shift() {
    return this.opts.keyboard === !1 ? this.ptrShift : this.keyShift;
  }
  get ctrl() {
    return this.opts.keyboard === !1 ? this.ptrCtrl : this.keyCtrl;
  }
  /** Shift / Ctrl / Cmd of a pointer gesture: read from the event, so they work with `keyboard: false`. */
  pointerMods(t) {
    this.ptrShift = !!t.shiftKey, this.ptrCtrl = !!(t.ctrlKey || t.metaKey);
  }
  onKey(t) {
    const n = t.type === "keydown";
    if (t.key === "Shift" ? this.keyShift = n : (t.key === "Control" || t.key === "Meta") && (this.keyCtrl = n), !n || this.opts.interactive === !1) return;
    const o = t.target;
    if (!(o && (o.tagName === "INPUT" || o.tagName === "TEXTAREA" || o.isContentEditable))) {
      if (t.key === "Escape") {
        if (this.pending.length)
          this.pending = [], this.redraw(), this.emit("gestureEnd");
        else if (this.spec) this.setTool(null);
        else if (this.selected.length) this.select([]);
        else return;
        t.preventDefault();
      } else if ((t.key === "Delete" || t.key === "Backspace") && this.selected.length) {
        const i = this.selected.filter((r) => {
          var l;
          return !((l = this.get(r)) != null && l.locked);
        });
        if (!i.length) return;
        for (const r of i) this.remove(r);
        t.preventDefault();
      }
    }
  }
  onHover(t) {
    var l, s;
    if (this.pointerMods(t), this.opts.interactive === !1 || this.gesture || t.buttons) return;
    const n = this.panePoint(t);
    if (this.spec) {
      this.cursor = this.placementPoint(n), this.redraw();
      return;
    }
    const o = this.hitTopmost(n, t.pointerType === "touch", Bt(t));
    this.setHover(o ? { id: o.drawing.id, anchor: o.mode.hit === "handle" ? o.mode.handleIndex : -1 } : null);
    const i = (o == null ? void 0 : o.drawing.kind) === "table" && o.mode.hit === "handle" ? Ki(o.mode.handleIndex) : null, r = this.tableUi;
    (o == null ? void 0 : o.drawing.kind) === "table" && this.selected.includes(o.drawing.id) ? ((((l = r == null ? void 0 : r.edge) == null ? void 0 : l.row) ?? -1) !== ((i == null ? void 0 : i.row) ?? -1) || (((s = r == null ? void 0 : r.edge) == null ? void 0 : s.col) ?? -1) !== ((i == null ? void 0 : i.col) ?? -1) || (r == null ? void 0 : r.id) !== o.drawing.id) && (this.tableUi = r && r.id === o.drawing.id ? { ...r, edge: i } : { id: o.drawing.id, cell: null, editing: !1, edge: i }, this.redraw()) : r != null && r.edge && (this.tableUi = { ...r, edge: null }, this.redraw()), this.hoverCursor = o ? o.drawing.locked ? "default" : i ? i.col != null && i.row != null ? "default" : i.col != null ? "ew-resize" : "ns-resize" : o.mode.hit === "handle" ? _f(o.pts[o.mode.handleIndex] ?? n, o.pts) : this.selected.includes(o.drawing.id) ? "move" : "pointer" : null;
  }
  onPointerDown(t) {
    var r, l, s;
    if (this.opts.interactive === !1 || t.button !== 0) return;
    if (Bt(t) && t.isPrimary === !1) {
      (r = this.heldTouches) == null || r.add(t.pointerId), this.spec && this.cancelPlacement(), (l = this.cancelTap) == null || l.call(this);
      return;
    }
    Bt(t) && this.heldTouches && this.releaseChart(!0), this.lastTouch = t.pointerType === "touch", this.lastTouchLike = Bt(t), this.pointerMods(t);
    let n = this.panePoint(t);
    const { w: o, h: i } = this.paneSize();
    if (n.x < 0 || n.x > o || n.y < 0 || n.y > i) {
      if (!(this.opts.clampToPane && this.spec && this.pending.length)) return;
      n = this.toPane(n);
    }
    if (this.spec) {
      if (t.stopPropagation(), this.holdChart(t), this.spec.freehand) this.startFreehand(n);
      else if (Bt(t) && !(this.pending.length === 0 && (this.spec.variableLength || this.spec.pointCount > 1)))
        this.liftPlace(this.spec, n);
      else {
        const c = this.pending.length === 0;
        this.placementClick(n), this.opts.dragToPlace && c && this.pending.length === 1 && !((s = this.spec) != null && s.variableLength) ? this.dragPlace(this.spec, n) : this.onRelease(window, () => this.releaseChart());
      }
      return;
    }
    this.selectionDown(t, n);
  }
  onDoubleClick(t) {
    var o, i;
    if (this.opts.interactive === !1) return;
    if ((o = this.spec) != null && o.variableLength) {
      t.stopPropagation(), this.finishVariable(!1);
      return;
    }
    if (this.spec) return;
    const n = this.hitTopmost(this.panePoint(t), this.lastTouch, this.lastTouchLike);
    n && ((i = Bn(n.drawing.kind)) != null && i.textEditable) && (t.stopPropagation(), this.emit("textEdit", n.drawing, sh(n.drawing, n.pts)));
  }
  placementClick(t) {
    const n = this.spec;
    if (n.kind === "image") return;
    const o = t, i = this.pending, r = this.coords;
    if (n.variableLength && i.length >= 1) {
      const u = (x) => {
        const p = tt(r, x);
        return !!p && Math.hypot(p.x - o.x, p.y - o.y) < Gr;
      };
      if (u(i[i.length - 1])) {
        i.length >= 2 && this.finishVariable(!1);
        return;
      }
      if (n.kind === "polyline" && i.length >= 2 && u(i[0])) {
        this.finishVariable(!0);
        return;
      }
    }
    const l = this.dataAt(o);
    if (!l) return;
    const s = this.shift ? ni(n.kind, i, l, r) : { point: l }, c = s.point, a = s.extra ? [...i, c, s.extra] : [...i, c];
    if (n.variableLength || a.length < n.pointCount) {
      this.pending = a, this.cursor = o, this.redraw();
      return;
    }
    const { w: f, h } = this.paneSize();
    let d = ei(n.kind, a, r, { w: f, h }, { glyph: this.glyph });
    d && n.kind === "signpost" && (d = { ...d, style: { ...de("signpost"), signpostPosition: br(r, a[0], h) } }), this.pending = [], this.cursor = null, d ? this.placeNew(d, n.textEditable ? o : null) : this.afterPlacement();
  }
  /** dragToPlace: follow the pointer after the press that placed point 1; the release places point 2 when the
   *  pointer moved at least DRAG_THRESHOLD (else it was a click and point 1 stays pending). pointercancel
   *  places nothing. */
  dragPlace(t, n) {
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(document, (i) => {
      if (o(), this.releaseChart(), i.type === "pointercancel" || this.spec !== t || this.pending.length !== 1) return;
      this.pointerMods(i);
      const r = this.placementPoint(this.panePoint(i));
      Math.hypot(r.x - n.x, r.y - n.y) >= ti && this.placementClick(r);
    });
  }
  /** Touch / pen placement: the preview follows the finger from the press; the release places the point
   *  (a release outside the pane only with clampToPane). pointercancel places nothing. */
  liftPlace(t, n) {
    this.cursor = this.placementPoint(n), this.redraw();
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(window, (i) => {
      if (o(), this.releaseChart(), this.spec !== t) return;
      const r = () => {
        this.pending.length || this.emit("gestureEnd");
      };
      if (i.type === "pointercancel") return r();
      this.pointerMods(i);
      let l = this.panePoint(i);
      const { w: s, h: c } = this.paneSize();
      if (l.x < 0 || l.x > s || l.y < 0 || l.y > c) {
        if (!this.opts.clampToPane) return r();
        l = this.toPane(l);
      }
      this.placementClick(l);
    });
  }
  /** A second finger during a placement: drop the pending points, the brush stroke and the press in progress
   *  (nothing is placed; gestureEnd when something was in progress); the tool stays armed. The chart is given
   *  back once every finger has lifted (at once with secondFingerPinch). */
  cancelPlacement() {
    const t = this.gestureOff.length > 0 || this.pending.length > 0;
    for (const n of [...this.gestureOff]) n();
    this.releaseChart(), this.pending = [], this.cursor = null, this.redraw(), t && this.emit("gestureEnd");
  }
  /** Touch / pen press on an unselected drawing: the chart keeps the gesture, so a swipe pans; a
   *  release within TAP_SLOP and tapMaxDuration of the press (a tap) selects the drawing; a longer hold does not. */
  tapSelect(t, n) {
    const o = performance.now();
    let i = !1;
    const r = (f) => {
      const h = this.panePoint(f);
      return Math.hypot(h.x - n.x, h.y - n.y) >= bf;
    }, l = this.gestureListen(document, "pointermove", (f) => {
      r(f) && (i = !0);
    }), s = () => {
      l(), c(), a(), this.cancelTap = null;
    }, c = this.gestureListen(document, "pointerup", (f) => {
      s();
      const h = performance.now() - o > (this.opts.tapMaxDuration ?? gf);
      i || h || r(f) || !this.get(t) || (this.select([t]), this.emit("gestureEnd"));
    }), a = this.gestureListen(document, "pointercancel", s);
    this.cancelTap = s;
  }
  finishVariable(t) {
    const n = this.spec;
    if (!(n != null && n.variableLength) || this.pending.length < 2) return;
    const { w: o, h: i } = this.paneSize(), r = ei(n.kind, this.pending, this.coords, { w: o, h: i }, { closed: t });
    this.pending = [], this.cursor = null, r ? this.placeNew(r, null) : this.afterPlacement();
  }
  /** Every new drawing is selected once placed; text tools ask the host for
   *  their editor. */
  placeNew(t, n) {
    const o = this.add(t);
    this.opts.stayInDrawingMode || this.select([o]);
    const i = this.get(o);
    i && n && this.emit("textEdit", i, n), this.afterPlacement();
  }
  afterPlacement() {
    this.emit("gestureEnd"), this.opts.stayInDrawingMode ? this.redraw() : this.setTool(null);
  }
  /** Brush / highlighter: press, drag (a vertex every FREEHAND_SAMPLE_PX),
   *  release commits (no magnet). */
  startFreehand(t) {
    const n = this.spec, o = _(this.coords, t);
    if (!o) return;
    this.pending = [o], this.cursor = t;
    let i = t;
    const r = (s) => {
      this.pointerMods(s);
      const c = this.panePoint(s);
      if (this.cursor = c, Math.hypot(c.x - i.x, c.y - i.y) < pf) return;
      const a = _(this.coords, c);
      a && (i = c, this.pending = [...this.pending, a], this.redraw());
    }, l = this.gestureListen(document, "pointermove", (s) => r(s));
    this.onRelease(document, (s) => {
      l(), this.releaseChart();
      const c = s.type === "pointercancel" ? [] : this.pending;
      this.pending = [], this.cursor = null;
      const a = c.length >= 2 ? Hn(n.kind, c) : null;
      a ? this.placeNew(a, null) : this.afterPlacement();
    });
  }
  selectionDown(t, n) {
    const o = this.hitTopmost(n, t.pointerType === "touch", Bt(t)), i = t.ctrlKey || t.metaKey;
    if (!o) {
      !i && this.selected.length && this.select([]);
      return;
    }
    if (Bt(t) && !this.selected.includes(o.drawing.id)) {
      this.tapSelect(o.drawing.id, n);
      return;
    }
    t.stopPropagation(), this.holdChart(t);
    const r = this.selected, l = r.includes(o.drawing.id), s = l && r.length > 1;
    if (!i && !l && this.select([o.drawing.id]), o.drawing.locked) {
      i ? this.toggle(o.drawing.id) : s && this.select([o.drawing.id]), this.onRelease(window, () => this.releaseChart());
      return;
    }
    const c = this.paneSize(), a = s && o.mode.hit === "body" ? r.map((u) => this.get(u)).filter((u) => !!u && !u.locked && this.shown(u)).map((u) => ({ start: u, startScreen: ce(this.coords, u, c) })).filter((u) => !!u.startScreen) : void 0;
    this.gesture = {
      id: o.drawing.id,
      start: o.drawing,
      startCursor: n,
      startScreen: o.pts,
      mode: o.mode,
      active: !1,
      group: a,
      pendingToggle: i,
      pendingCollapse: !i && s,
      pane: c,
      canDrag: o.mode.hit === "handle" || l
    };
    const f = (u) => {
      this.pointerMods(u);
      const x = this.panePoint(u);
      this.dragMove(this.opts.clampToPane ? this.toPane(x) : x);
    }, h = this.gestureListen(document, "pointermove", (u) => f(u)), d = () => {
      var x, p;
      h();
      const u = this.gesture;
      if (u && !u.active && (u.pendingToggle ? this.toggle(u.id) : u.pendingCollapse && this.select([u.id]), u.start.kind === "table" && !i && (u.mode.hit === "body" && u.mode.cell && l ? this.openCell(u.start, u.mode.cell) : u.mode.hit === "handle" && u.mode.handleIndex < 4 && ((x = this.tableUi) == null ? void 0 : x.id) === u.id && (this.tableUi = { ...this.tableUi, cell: null, editing: !1 }, this.redraw()))), u != null && u.active && u.start.kind === "image") {
        const y = this.get(u.id);
        if (((p = y == null ? void 0 : y.image) == null ? void 0 : p.dx) != null) {
          const { dx: b, ...g } = y.image;
          this.update({ ...y, image: g });
        }
      }
      this.endGesture(), this.emit("gestureEnd");
    };
    this.onRelease(document, d);
  }
  dragMove(t) {
    const n = this.gesture;
    if (!n) return;
    if (!n.active) {
      if (!n.canDrag || Math.hypot(t.x - n.startCursor.x, t.y - n.startCursor.y) < ti) return;
      if (n.pendingToggle && n.mode.hit === "body" && !n.group) {
        const { id: i, ...r } = n.start;
        this.add(r), this.select([n.id]);
      }
      n.active = !0, n.pendingToggle = !1, n.pendingCollapse = !1;
    }
    if (n.group) {
      const i = { dx: t.x - n.startCursor.x, dy: t.y - n.startCursor.y }, { dx: r, dy: l } = this.shift ? ko(i.dx, i.dy) : i;
      for (const s of n.group) {
        const c = Fn(this.coords, s.start, s.startScreen, r, l, this.paneSize());
        c && this.update(c);
      }
      return;
    }
    const o = Df(n, t, this.coords, this.snapFn(), this.shift);
    o && this.update(o);
  }
  endGesture() {
    this.gesture = null, this.releaseChart();
  }
  openCell(t, n) {
    this.tableUi = { id: t.id, cell: n, editing: !0, edge: null }, this.redraw();
    const o = ce(this.coords, t, this.paneSize());
    if (!o) return;
    const i = io(t, o[0]), [r, l] = n;
    this.emit("tableEdit", t, n, { left: i.xs[l], top: i.ys[r], width: i.xs[l + 1] - i.xs[l], height: i.ys[r + 1] - i.ys[r] });
  }
  toggle(t) {
    this.select(this.selected.includes(t) ? this.selected.filter((n) => n !== t) : [...this.selected, t]);
  }
  /** The live placement preview: the real tool with the cursor standing in
   *  for the unplaced points, the real freehand stroke, or the segment rubber
   *  band (patterns, Elliott, variable-length tools). */
  previewScene(t, n) {
    const o = this.spec, i = this.pending, r = this.cursor;
    if (!o || !i.length || !r) return null;
    const l = this.coords, s = i.map((u) => tt(l, u)).filter((u) => !!u);
    if (!s.length) return null;
    const c = de(o.kind), a = this.aimAt(r), f = s.map((u) => ({ t: "circle", cx: u.x, cy: u.y, r: 3, fill: c.color }));
    if (!o.variableLength && !o.freehand && !Mf.has(o.kind) && s.length === i.length && s.length < o.pointCount) {
      const u = this.dataAt(a), x = u && this.shift ? ni(o.kind, i, u, l) : null, p = x ? x.point : u;
      if (p) {
        const y = [...i, p];
        for (x != null && x.extra && y.push(x.extra); y.length < o.pointCount; ) y.push(p);
        const b = Hn(o.kind, y), g = b && o.kind === "gann-square" ? Zr(b, l) : b, m = g ? { ...g, id: "__preview__", style: c } : null, w = m ? jr(l, m.points) : null;
        if (m && w) return [...Sn(m, w, { w: t, h: n, coords: l, selected: !1 }), ...f];
      }
    }
    if (o.freehand && s.length >= 2)
      return Sn({ id: "__preview__", kind: o.kind, points: i, style: c }, s, { w: t, h: n, coords: l, selected: !1 });
    const h = s[s.length - 1], d = [];
    return s.length >= 2 && d.push({ t: "polyline", pts: s, fill: "none", stroke: c.color, strokeWidth: c.width, cap: "round" }), d.push({ t: "line", a: h, b: a, stroke: c.color, strokeWidth: c.width, cap: "round" }), [...d, ...f];
  }
}
function sh(e, t) {
  return (e.kind === "callout" || e.kind === "note") && t[1] ? t[1] : e.kind === "price-note" && t[1] ? { x: (t[0].x + t[1].x) / 2, y: (t[0].y + t[1].y) / 2 } : t[0];
}
function ch(e) {
  return e.data().map((t) => {
    const n = t, o = n.value ?? n.close ?? 0;
    return { time: n.time, open: n.open ?? o, high: n.high ?? o, low: n.low ?? o, close: n.close ?? o, volume: n.volume };
  });
}
function ah(e, t, n) {
  const o = /^#([0-9a-f]{6})$/i.exec(e), i = /^#([0-9a-f]{6})$/i.exec(t);
  if (!o || !i) return e;
  const r = parseInt(o[1], 16), l = parseInt(i[1], 16), s = (c) => Math.round((r >> c & 255) + ((l >> c & 255) - (r >> c & 255)) * n);
  return "#" + (s(16) << 16 | s(8) << 8 | s(0)).toString(16).padStart(6, "0");
}
function fi(e, t, n, o) {
  return { coordinate: () => e, text: () => t, backColor: () => n, textColor: () => o, visible: () => !0, tickVisible: () => !0 };
}
class fh {
  constructor(t) {
    D(this, "m");
    D(this, "request", null);
    D(this, "view");
    D(this, "axis", { price: [], time: [] });
    this.m = t;
    const n = { draw: (o) => this.draw(o) };
    this.view = { zOrder: () => "top", renderer: () => n };
  }
  attached(t) {
    this.request = t.requestUpdate;
  }
  detached() {
    this.request = null;
  }
  paneViews() {
    return [this.view];
  }
  updateAllViews() {
    this.axis = this.m.axisViews();
  }
  priceAxisViews() {
    return this.axis.price;
  }
  timeAxisViews() {
    return this.axis.time;
  }
  requestUpdate() {
    var t;
    (t = this.request) == null || t.call(this);
  }
  /** lightweight-charts sets the pane cursor from this (the manager's hover
   *  state, updated on pointer move). */
  hitTest() {
    const t = this.m.cursorAt();
    return t ? { cursorStyle: t, externalId: `lwcd:${this.m.hoveredId() ?? ""}:${t}`, zOrder: "top" } : null;
  }
  draw(t) {
    t.useMediaCoordinateSpace(({ context: n, mediaSize: o }) => {
      const i = o.width, r = o.height;
      n.save(), n.beginPath(), n.rect(0, 0, i, r), n.clip();
      const l = this.m.fontFamily(), s = (a) => this.m.backgroundAt(a, r), c = () => this.requestUpdate();
      for (const a of this.m.scenes(i, r))
        Qf(n, a.scene, { fontFamily: l, anchors: { fillAt: s, selected: a.selected, hovered: a.hoveredAnchor }, onAsyncLoad: c });
      n.restore();
    });
  }
}
const Ah = {
  "horizontal-line": ["color", "width", "lineStyle", "textColor", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showPriceLabels"],
  "horizontal-ray": ["color", "width", "lineStyle", "textColor", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showPriceLabels"],
  "vertical-line": ["color", "width", "lineStyle", "textColor", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "textOrientation", "showTime"],
  "cross-line": ["color", "width", "lineStyle", "showPriceLabels", "showTime"],
  "arrow-marker": ["color", "textColor", "text", "fontSize", "bold", "italic", "showPriceLabels"],
  "arrow-mark-up": ["color", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "arrow-mark-down": ["color", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "arrow-mark-left": ["color", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "arrow-mark-right": ["color", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "price-label": ["textColor", "fontSize", "backgroundColor", "transparency", "borderColor", "showPriceLabels"],
  "flag-mark": ["color", "width", "showPriceLabels"],
  "trend-line": ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "showMiddlePoint", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showDistance", "showAngle", "showPriceLabels"],
  ray: ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "showMiddlePoint", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showDistance", "showAngle", "showPriceLabels"],
  "extended-line": ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "showMiddlePoint", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showDistance", "showAngle", "showPriceLabels"],
  "info-line": ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "showMiddlePoint", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showDistance", "showAngle", "showPriceLabels"],
  "trend-angle": ["color", "width", "lineStyle", "extendLeft", "extendRight", "showMiddlePoint", "fontSize", "bold", "italic", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showPriceLabels"],
  "long-position": ["color", "width", "textColor", "fontSize", "showStats", "showPriceLabels", "stopLevel", "profitLevel", "accountSize", "riskPercent", "lotSize", "riskDisplayMode", "riskAmount", "leverage", "qtyPrecision", "stopColor", "stopTransparency", "targetColor", "targetTransparency", "compactStats"],
  "short-position": ["color", "width", "textColor", "fontSize", "showStats", "showPriceLabels", "stopLevel", "profitLevel", "accountSize", "riskPercent", "lotSize", "riskDisplayMode", "riskAmount", "leverage", "qtyPrecision", "stopColor", "stopTransparency", "targetColor", "targetTransparency", "compactStats"],
  "gann-fan": ["width", "lineStyle", "showLabels", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "gann-box": ["width", "lineStyle", "reverse", "showLeftLabels", "showRightLabels", "showTopLabels", "showBottomLabels", "fillBackground", "transparency", "fillVertBackground", "vertTransparency", "showPriceLabels", "levels", "vLevels", "fans"],
  "fib-time-zone": ["width", "lineStyle", "horzLabelsAlign", "vertLabelsAlign", "showLabels", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "fib-circles": ["width", "lineStyle", "fibLevelsAsPercents", "showCoeffs", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "fib-speed-resistance-fan": ["width", "lineStyle", "reverse", "showLeftLabels", "showRightLabels", "showTopLabels", "showBottomLabels", "fillBackground", "transparency", "showPriceLabels", "levels", "vLevels", "fanGrid"],
  "fib-speed-resistance-arcs": ["width", "lineStyle", "fullCircles", "showCoeffs", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "fib-spiral": ["color", "width", "lineStyle", "counterclockwise", "showPriceLabels"],
  "trend-based-fib-time": ["horzLabelsAlign", "vertLabelsAlign", "showLabels", "fillBackground", "transparency", "showPriceLabels", "levels", "fibTrendLine"],
  "gann-square-fixed": ["fillBackground", "transparency", "showPriceLabels", "gannLevels", "gannFans", "gannArcs"],
  "gann-square": ["bold", "italic", "reverse", "showLabels", "labelFontSize", "fillBackground", "transparency", "showPriceLabels", "gannLevels", "gannFans", "gannArcs"],
  sector: ["color", "width", "fillBackground", "transparency", "sectorColor1", "sectorColor2", "showPriceLabels"],
  "fib-wedge": ["width", "lineStyle", "showCoeffs", "fillBackground", "transparency", "showPriceLabels", "levels"],
  pitchfan: ["color", "width", "lineStyle", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "cyclic-lines": ["color", "width", "lineStyle", "showPriceLabels"],
  "sine-line": ["color", "width", "lineStyle", "showPriceLabels"],
  "time-cycles": ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "fib-retracement": ["width", "lineStyle", "extendLeft", "extendRight", "horzLabelsAlign", "vertLabelsAlign", "horzTextAlign", "vertTextAlign", "showText", "reverse", "fibLevelsAsPercents", "fibLevelsBasedOnLogScale", "showPrices", "showCoeffs", "labelFontSize", "fillBackground", "transparency", "showPriceLabels", "levels"],
  arrow: ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "showMiddlePoint", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showStats", "statsPosition", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showDistance", "showAngle", "showPriceLabels"],
  rectangle: ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "fillBackground", "backgroundColor", "transparency", "showPriceLabels", "rectMiddleLine"],
  circle: ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  ellipse: ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "price-range": ["color", "width", "textColor", "extendLeft", "extendRight", "text", "fontSize", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "fillBackground", "backgroundColor", "transparency", "fillLabelBackground", "labelBackgroundColor", "customTextColor", "customTextSize", "customTextBold", "customTextItalic", "showPriceLabels"],
  "date-range": ["color", "width", "textColor", "extendTop", "extendBottom", "text", "fontSize", "showBarsRange", "showDateTimeRange", "showVolume", "fillBackground", "backgroundColor", "transparency", "fillLabelBackground", "labelBackgroundColor", "customTextColor", "customTextSize", "customTextBold", "customTextItalic", "showPriceLabels"],
  "date-and-price-range": ["color", "width", "textColor", "text", "fontSize", "showPriceRange", "showPercentPriceRange", "showPipsPriceRange", "showBarsRange", "showDateTimeRange", "showVolume", "fillBackground", "backgroundColor", "transparency", "borderColor", "borderWidth", "drawBorder", "fillLabelBackground", "labelBackgroundColor", "customTextColor", "customTextSize", "customTextBold", "customTextItalic", "showPriceLabels"],
  "position-forecast": ["color", "width", "transparency", "showPriceLabels", "sourceTextColor", "sourceBackColor", "sourceStrokeColor", "targetTextColor", "targetBackColor", "targetStrokeColor", "failureTextColor", "failureBackground"],
  "bar-pattern": ["color", "showPriceLabels", "patternMode", "mirrored", "flipped"],
  "ghost-feed": ["transparency", "showPriceLabels", "variance"],
  triangle: ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "parallel-channel": ["color", "textColor", "extendLeft", "extendRight", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "fillBackground", "backgroundColor", "transparency", "showPriceLabels", "levels"],
  pitchfork: ["color", "width", "lineStyle", "extendLines", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "trend-based-fib-extension": ["width", "lineStyle", "extendLeft", "extendRight", "horzLabelsAlign", "vertLabelsAlign", "horzTextAlign", "vertTextAlign", "showText", "reverse", "fibLevelsAsPercents", "fibLevelsBasedOnLogScale", "showPrices", "showCoeffs", "labelFontSize", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "disjoint-channel": ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showPrices", "fillBackground", "backgroundColor", "transparency", "showPriceLabels", "priceLabelTextColor", "priceLabelFontSize", "priceLabelBold", "priceLabelItalic"],
  "flat-top-bottom": ["color", "width", "lineStyle", "textColor", "extendLeft", "extendRight", "leftEnd", "rightEnd", "text", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showPrices", "fillBackground", "backgroundColor", "transparency", "showPriceLabels", "priceLabelTextColor", "priceLabelFontSize", "priceLabelBold", "priceLabelItalic"],
  "schiff-pitchfork": ["color", "width", "lineStyle", "extendLines", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "modified-schiff-pitchfork": ["color", "width", "lineStyle", "extendLines", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "inside-pitchfork": ["color", "width", "lineStyle", "extendLines", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "fib-channel": ["width", "lineStyle", "extendLeft", "extendRight", "horzLabelsAlign", "vertLabelsAlign", "fibLevelsAsPercents", "showPrices", "showCoeffs", "labelFontSize", "fillBackground", "transparency", "showPriceLabels", "levels"],
  "rotated-rectangle": ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  curve: ["color", "width", "lineStyle", "extendLeft", "extendRight", "leftEnd", "rightEnd", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  arc: ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "double-curve": ["color", "width", "lineStyle", "extendLeft", "extendRight", "leftEnd", "rightEnd", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "abcd-pattern": ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "xabcd-pattern": ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "cypher-pattern": ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "head-and-shoulders": ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "triangle-pattern": ["color", "width", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  "three-drives-pattern": ["color", "width", "lineStyle", "textColor", "fontSize", "bold", "italic", "showPriceLabels"],
  "elliott-impulse": ["color", "width", "lineStyle", "showWave", "elliottDegree", "showPriceLabels"],
  "elliott-correction": ["color", "width", "lineStyle", "showWave", "elliottDegree", "showPriceLabels"],
  "elliott-triangle": ["color", "width", "lineStyle", "showWave", "elliottDegree", "showPriceLabels"],
  "elliott-double-combo": ["color", "width", "lineStyle", "showWave", "elliottDegree", "showPriceLabels"],
  "elliott-triple-combo": ["color", "width", "lineStyle", "showWave", "elliottDegree", "showPriceLabels"],
  polyline: ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  path: ["color", "width", "lineStyle", "leftEnd", "rightEnd", "showPriceLabels"],
  brush: ["color", "width", "leftEnd", "rightEnd", "fillBackground", "backgroundColor", "transparency", "showPriceLabels"],
  highlighter: ["color", "width", "showPriceLabels"],
  text: ["color", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "borderColor", "drawBorder", "wordWrap", "wordWrapWidth", "showPriceLabels"],
  note: ["color", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "borderColor", "drawBorder", "showPriceLabels"],
  pin: ["color", "textColor", "fontSize", "bold", "italic", "fillBackground", "backgroundColor", "transparency", "borderColor", "drawBorder", "showPriceLabels"],
  comment: ["textColor", "fontSize", "backgroundColor", "transparency", "borderColor", "showPriceLabels"],
  "price-note": ["color", "textColor", "fontSize", "bold", "italic", "horzLabelsAlign", "vertLabelsAlign", "showPriceLabels", "priceLabelTextColor", "priceLabelFontSize", "priceLabelBold", "priceLabelItalic", "priceLabelBackgroundColor", "priceLabelBorderColor"],
  signpost: ["fontSize", "bold", "italic", "showImage", "plateColor", "signpostPosition", "showPriceLabels"],
  callout: ["color", "width", "textColor", "fontSize", "bold", "italic", "backgroundColor", "transparency", "borderColor", "wordWrap", "wordWrapWidth", "showPriceLabels"],
  "font-icon": ["color", "fontSize", "showPriceLabels"],
  table: ["color", "textColor", "fontSize", "horzLabelsAlign", "backgroundColor", "showPriceLabels"],
  image: ["showPriceLabels", "transparency"],
  "regression-trend": ["extendRight", "fillBackground", "transparency", "showPriceLabels", "upperDeviation", "lowerDeviation", "useUpperDeviation", "useLowerDeviation", "regressionSource", "showPearsons", "regressionLines"],
  "anchored-vwap": ["color", "width", "lineStyle", "fillBackground", "backgroundColor", "transparency", "vwapSource", "vwapBandsMode", "vwapPriceLabel", "levels"],
  "fixed-range-volume-profile": ["showPriceLabels", "vp"],
  "anchored-volume-profile": ["showPriceLabels", "vp"]
}, Th = "0.12.2";
export {
  Nf as ANCHORABLE_KINDS,
  li as ANCHOR_COLOR,
  Gf as BOUNDED_KINDS,
  Un as DEFAULT_STYLE,
  Lh as DrawingManager,
  ph as ENGLISH_NUMBER_FORMAT,
  gh as IMAGE_MAX_BYTES,
  Wo as IMAGE_MAX_SIDE,
  mh as IMAGE_TYPES,
  Vf as LABEL_MARGIN,
  xn as OVERLAY_SPECS,
  Ah as STYLE_FIELDS,
  Th as VERSION,
  _f as anchorCursor,
  Df as applyDrag,
  Hn as buildNewDrawing,
  kh as cacheImage,
  no as cachedTextWidth,
  bh as clearTextWidthCache,
  cs as decodeImage,
  de as defaultStyleFor,
  Qf as drawScene,
  yc as drawingAxisLabels,
  dh as factoryStyleFor,
  Mh as fibLevelAt,
  Bn as findOverlaySpec,
  ei as finishPlacement,
  kl as getNumberFormat,
  hc as hitTestKind,
  Yf as isAnchorable,
  fl as isVisibleOnInterval,
  jf as makeCoords,
  ii as mayReach,
  yf as migrateDrawing,
  ss as onImagesChanged,
  xf as parseDrawings,
  _o as pickTopmostHit,
  df as sceneLockedAnchors,
  Sn as sceneOf,
  xh as setDefaultStyleOverride,
  wh as setImageReader,
  yh as setNumberFormat,
  vh as timeToXFallback,
  Uf as toggleAnchored,
  xl as volumeProfileDefaults,
  to as volumeProfileStyle
};
//# sourceMappingURL=lightweight-charts-drawing.es.js.map
