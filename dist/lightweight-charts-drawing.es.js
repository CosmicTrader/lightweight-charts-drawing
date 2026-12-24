var ns = Object.defineProperty;
var os = (t, e, n) => e in t ? ns(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var D = (t, e, n) => os(t, typeof e != "symbol" ? e + "" : e, n);
let ce = 6;
function V() {
  return ce;
}
function Xe() {
  return ce - 6;
}
function he() {
  return 6 + ce;
}
function is(t, e) {
  const n = ce;
  ce = Math.max(6, Number.isFinite(t) ? t : 6);
  try {
    return e();
  } finally {
    ce = n;
  }
}
const ti = 9;
function z(t) {
  if (t.lineStyle === "dashed") return "6 4";
  if (t.lineStyle === "dotted") return "2 3";
}
function O(t) {
  return Math.max(ce, ((t == null ? void 0 : t.width) ?? 1) / 2 + 2 + Xe());
}
function nt(t, e) {
  let n = -1, o = he();
  for (let i = 0; i < t.length; i++) {
    const r = Math.hypot(t[i].x - e.x, t[i].y - e.y);
    r <= o && (n < 0 || r < o) && (n = i, o = r);
  }
  return n < 0 ? null : { hit: "handle", handleIndex: n };
}
function Je(t) {
  if (t.fillBackground === !1) return { fill: "none", fillOpacity: 0 };
  const e = t.backgroundColor || t.color, n = t.transparency != null ? Math.max(0, Math.min(1, (100 - t.transparency) / 100)) : 0.08;
  return { fill: e, fillOpacity: n };
}
function zt(t, e, n, o) {
  const i = o.x - n.x, r = o.y - n.y, l = i * i + r * r;
  if (l === 0) return Math.hypot(t - n.x, e - n.y);
  let s = ((t - n.x) * i + (e - n.y) * r) / l;
  return s = Math.max(0, Math.min(1, s)), Math.hypot(t - (n.x + s * i), e - (n.y + s * r));
}
function Hn(t, e, n) {
  let o = !1;
  for (let i = 0, r = n.length - 1; i < n.length; r = i++) {
    const l = n[i].x, s = n[i].y, c = n[r].x, a = n[r].y;
    s > e != a > e && t < (c - l) * (e - s) / (a - s || 1e-9) + l && (o = !o);
  }
  return o;
}
function xt(t, e) {
  const n = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), r = Math.max(t.y, e.y);
  return [
    { x: n, y: i },
    { x: o, y: i },
    { x: o, y: r },
    { x: n, y: r }
  ];
}
function _(t) {
  if (typeof t == "number") return t;
  if (typeof t == "string") {
    const e = Date.parse(t);
    return Number.isFinite(e) ? e / 1e3 : null;
  }
  return typeof t == "object" && t !== null && "year" in t ? Date.UTC(t.year, t.month - 1, t.day) / 1e3 : null;
}
const go = {
  color: "#2962ff",
  width: 1,
  lineStyle: "solid"
};
function rs(t, e) {
  if (!t || !e) return !0;
  const n = /^(\d+)([A-Z]+)?$/.exec(e.trim().toUpperCase());
  if (!n) return !0;
  const o = Math.max(1, parseInt(n[1], 10)), i = (r, l) => r.on && l >= r.from && l <= r.to;
  switch (n[2]) {
    case "T":
      return t.ticks;
    // tick charts  ("1T".."1000T")
    case "R":
      return t.ranges;
    // range charts ("1R".."1000R")
    case "S":
      return i(t.seconds, o);
    case "D":
      return i(t.days, o);
    case "W":
      return i(t.weeks, o);
    case "M":
      return i(t.months, o);
    case void 0:
      return o % 60 === 0 ? i(t.hours, o / 60) : o < 60 ? i(t.minutes, o) : i(t.hours, Math.round(o / 60));
    default:
      return !0;
  }
}
const J = "#808080", ut = "#f23645", ht = "#ff9800", ft = "#4caf50", tt = "#089981", rt = "#00bcd4", S = "#2962ff", je = "#9c27b0", St = "#e91e63", gn = "#673ab7", Nt = [
  { coeff: 0, color: J, visible: !0 },
  { coeff: 0.236, color: ut, visible: !0 },
  { coeff: 0.382, color: ht, visible: !0 },
  { coeff: 0.5, color: ft, visible: !0 },
  { coeff: 0.618, color: tt, visible: !0 },
  { coeff: 0.786, color: rt, visible: !0 },
  { coeff: 1, color: J, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: ut, visible: !0 },
  { coeff: 3.618, color: je, visible: !0 },
  { coeff: 4.236, color: St, visible: !0 },
  { coeff: 1.272, color: ht, visible: !1 },
  { coeff: 1.414, color: ut, visible: !1 },
  { coeff: 2.272, color: ht, visible: !1 },
  { coeff: 2.414, color: ft, visible: !1 },
  { coeff: 2, color: tt, visible: !1 },
  { coeff: 3, color: rt, visible: !1 },
  { coeff: 3.272, color: J, visible: !1 },
  { coeff: 3.414, color: S, visible: !1 },
  { coeff: 4, color: ut, visible: !1 },
  { coeff: 4.272, color: je, visible: !1 },
  { coeff: 4.414, color: St, visible: !1 },
  { coeff: 4.618, color: ht, visible: !1 },
  { coeff: 4.764, color: tt, visible: !1 }
], _t = [
  { coeff: 0.25, color: "#ffb74d", visible: !1 },
  // light orange
  { coeff: 0.382, color: "#81c784", visible: !1 },
  // light green
  { coeff: 0.5, color: tt, visible: !0 },
  { coeff: 0.618, color: tt, visible: !1 },
  { coeff: 0.75, color: rt, visible: !1 },
  { coeff: 1, color: S, visible: !0 },
  { coeff: 1.5, color: je, visible: !1 },
  { coeff: 1.75, color: St, visible: !1 },
  { coeff: 2, color: "#f77c80", visible: !1 }
  // light red
], mo = [
  { coeff: 1 / 8, color: ht, visible: !0, label: "1/8" },
  { coeff: 1 / 4, color: tt, visible: !0, label: "1/4" },
  { coeff: 1 / 3, color: ft, visible: !0, label: "1/3" },
  { coeff: 1 / 2, color: tt, visible: !0, label: "1/2" },
  { coeff: 1, color: rt, visible: !0, label: "1/1" },
  { coeff: 2, color: S, visible: !0, label: "2/1" },
  { coeff: 3, color: je, visible: !0, label: "3/1" },
  { coeff: 4, color: St, visible: !0, label: "4/1" },
  { coeff: 8, color: ut, visible: !0, label: "8/1" }
], bo = [
  { coeff: 0.236, color: ut, visible: !0 },
  { coeff: 0.382, color: ht, visible: !0 },
  { coeff: 0.5, color: ft, visible: !0 },
  { coeff: 0.618, color: tt, visible: !0 },
  { coeff: 0.786, color: rt, visible: !0 },
  { coeff: 1, color: J, visible: !0 },
  { coeff: 1.618, color: S, visible: !1 },
  { coeff: 2.618, color: ut, visible: !1 },
  { coeff: 3.618, color: gn, visible: !1 },
  { coeff: 4.236, color: St, visible: !1 },
  { coeff: 4.618, color: St, visible: !1 }
], Mn = [
  { coeff: 0, color: J, visible: !0 },
  { coeff: 0.25, color: ht, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: ft, visible: !0 },
  { coeff: 0.618, color: tt, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: J, visible: !0 }
], wo = [
  { coeff: 0, color: J, visible: !0, width: 2, style: "solid" },
  { coeff: 0.382, color: ut, visible: !0, width: 2, style: "solid" },
  { coeff: 0.5, color: "#81c784", visible: !1, width: 2, style: "solid" },
  { coeff: 0.618, color: ft, visible: !0, width: 2, style: "solid" },
  { coeff: 1, color: tt, visible: !0, width: 2, style: "solid" },
  { coeff: 1.382, color: rt, visible: !0, width: 2, style: "solid" },
  { coeff: 1.618, color: J, visible: !0, width: 2, style: "solid" },
  { coeff: 2, color: S, visible: !0, width: 2, style: "solid" },
  { coeff: 2.382, color: St, visible: !0, width: 2, style: "solid" },
  { coeff: 2.618, color: je, visible: !0, width: 2, style: "solid" },
  { coeff: 3, color: "#673ab7", visible: !0, width: 2, style: "solid" }
], ko = { visible: !0, color: J, width: 2, style: "dashed" }, Ki = ko, ls = { visible: !0, color: J, width: 2, style: "solid" }, ge = (t, e) => ({ color: t, width: 2, visible: e }), Z = (t, e, n, o) => ({ color: t, width: 2, visible: e, x: n, y: o }), vn = [ge(J, !0), ge(ht, !0), ge(rt, !0), ge(ft, !0), ge(tt, !0), ge(J, !0)], Ln = [
  Z("#b39ddb", !1, 8, 1),
  Z(ut, !1, 5, 1),
  Z(J, !1, 4, 1),
  Z(ht, !1, 3, 1),
  Z(rt, !0, 2, 1),
  Z(ft, !0, 1, 1),
  Z(tt, !0, 1, 2),
  Z(tt, !1, 1, 3),
  Z(S, !1, 1, 4),
  Z("#9575cd", !1, 1, 5),
  Z("#b39ddb", !1, 1, 8)
], An = [
  Z(ht, !0, 1, 0),
  Z(ht, !0, 1, 1),
  Z(ht, !0, 1.5, 0),
  Z(rt, !0, 2, 0),
  Z(rt, !0, 2, 1),
  Z(ft, !0, 3, 0),
  Z(ft, !0, 3, 1),
  Z(tt, !0, 4, 0),
  Z(tt, !0, 4, 1),
  Z(S, !0, 5, 0),
  Z(S, !0, 5, 1)
], Qi = { visible: !0, color: "rgba(21, 56, 153, 0.8)", width: 1, style: "solid" }, Mo = [
  { coeff: 0, color: J, visible: !0 },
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
], vo = [
  // Factory: band #1 on, #2 / #3 off.
  { coeff: 1, color: ft, visible: !0 },
  { coeff: 2, color: "#808000", visible: !1 },
  { coeff: 3, color: "#00897b", visible: !1 }
], ei = [
  { visible: !0, color: ft, width: 1, style: "solid" },
  { visible: !0, color: "#808000", width: 1, style: "solid" },
  { visible: !0, color: "#00897b", width: 1, style: "solid" }
], Lo = [
  { coeff: 0.236, color: ut, visible: !0 },
  { coeff: 0.382, color: ht, visible: !0 },
  { coeff: 0.5, color: tt, visible: !0 },
  { coeff: 0.618, color: ft, visible: !0 },
  { coeff: 0.786, color: rt, visible: !0 },
  { coeff: 1, color: J, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: St, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: St, visible: !0 },
  { coeff: 4.618, color: ut, visible: !0 }
], Ao = [
  { coeff: 0.236, color: ut, visible: !0 },
  { coeff: 0.382, color: ht, visible: !0 },
  { coeff: 0.5, color: tt, visible: !0 },
  { coeff: 0.618, color: ft, visible: !0 },
  { coeff: 0.786, color: rt, visible: !0 },
  { coeff: 1, color: J, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: St, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: St, visible: !0 },
  { coeff: 4.618, color: ut, visible: !0 }
], Tn = [
  { coeff: 0, color: J, visible: !0 },
  { coeff: 0.25, color: ht, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: ft, visible: !0 },
  { coeff: 0.618, color: tt, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: J, visible: !0 }
], ss = 7, cs = {
  upColor: "#ACE5DC",
  downColor: "#FAA1A4",
  drawBorder: !0,
  borderUpColor: "#089981",
  borderDownColor: "#F23645",
  drawWick: !0,
  wickColor: "#808080"
}, Ji = {
  base: { visible: !0, color: ut, width: 1, style: "dashed" },
  up: { visible: !0, color: S, width: 2, style: "solid" },
  down: { visible: !0, color: S, width: 2, style: "solid" }
};
function as(t) {
  const e = (n, o, i) => ({ visible: n, color: o, width: i, style: "solid" });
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
    placement: t === "anchored-volume-profile" ? "right" : "left",
    upColor: "rgba(38, 198, 218, 0.5)",
    downColor: "rgba(236, 64, 122, 0.5)",
    vaUpColor: "rgba(38, 198, 218, 0.75)",
    vaDownColor: "rgba(236, 64, 122, 0.75)",
    vah: e(!1, "#DBDBDB", 2),
    val: e(!1, "#DBDBDB", 2),
    poc: e(!0, "#DBDBDB", 2),
    developingPoc: e(!1, "#DBDBDB", 1),
    developingVah: e(!1, "#00BCD4", 1),
    developingVal: e(!1, "#00BCD4", 1),
    boxColor: "rgba(38, 198, 218, 0.05)"
  };
}
function To(t, e) {
  return { ...as(t), ...e.vp ?? {} };
}
const _n = [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((t, e) => ({
  coeff: t,
  color: S,
  visible: e === 1 || e === 3 || e === 5,
  width: e === 1 || e === 5 ? 2 : 1,
  style: e === 3 ? "dashed" : "solid"
})), hs = _t.map(
  (t) => t.coeff === 0.5 ? { ...t, color: rt } : t
), Oe = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
function tr(t, e, n = !1) {
  const o = e.x - t.x, i = e.y - t.y, r = Math.hypot(o, i);
  if (r < 1e-6) return [];
  const l = Math.atan2(i, o), s = [], c = 50 * (Oe.length - 1);
  for (let a = 0; a <= c; a++) {
    const h = a / 50, f = Math.floor(h), u = Math.ceil(h);
    if (u >= Oe.length) break;
    const p = Math.pow(h - f, 1.15), d = (Oe[f] + (Oe[u] - Oe[f]) * p) * (r / 5), x = l + (n ? -1 : 1) * a * Math.PI / 100;
    s.push({ x: t.x + Math.cos(x) * d, y: t.y + Math.sin(x) * d });
  }
  return s;
}
function er(t, e, n) {
  const o = Math.abs(e.x - t.x);
  if (o < 1e-3) return [];
  const i = e.y - t.y, r = Math.max(1, o / 30), l = [];
  for (let s = 0; s <= n + r; s += r)
    l.push({ x: s, y: t.y + i / 2 - Math.cos((s - t.x) * Math.PI / o) * i / 2 });
  return l;
}
function nr(t, e = !1, n = !1) {
  const [o, i, r] = t, l = e ? -4 : 0, s = n ? 5 : 1, c = Math.ceil(32 * (s - l)), a = [];
  for (let h = 0; h <= c; h++) {
    const f = l + (s - l) * h / c, u = 1 - f;
    a.push({ x: u * u * o.x + 2 * u * f * i.x + f * f * r.x, y: u * u * o.y + 2 * u * f * i.y + f * f * r.y });
  }
  return a;
}
function So(t, e) {
  const n = (...r) => ({
    x: r.reduce((l, s, c) => l + s * e[c].x, 0),
    y: r.reduce((l, s, c) => l + s * e[c].y, 0)
  }), o = e[0], i = e[e.length - 1];
  return e.length === 3 ? t === 2 ? { controls: [o, n(-1 / 2, 2, -1 / 2), i], handles: e } : { controls: e, handles: [o, n(1 / 4, 1 / 2, 1 / 4), i] } : e.length === 4 ? t === 2 ? { controls: [o, n(-5 / 6, 3, -3 / 2, 1 / 3), n(1 / 3, -3 / 2, 3, -5 / 6), i], handles: e } : { controls: e, handles: [o, n(8 / 27, 12 / 27, 6 / 27, 1 / 27), n(1 / 27, 6 / 27, 12 / 27, 8 / 27), i] } : { controls: [o, n(1 / 2, 1 / 2), i], handles: e };
}
function or(t, e, n) {
  const o = e.x - t.x, i = e.y - t.y, r = Math.hypot(o, i);
  if (r < 1e-3) return null;
  const l = o / r, s = i / r, c = -s * (n.x - t.x) + l * (n.y - t.y), a = Math.abs(c);
  if (a < 1) return null;
  const h = c < 0 ? -1 : 1, f = 1 - Math.sqrt(3) / 2, u = a / (r * f), p = [];
  for (let d = 0; d <= 48; d++) {
    const x = 2 * Math.PI / 3 - d / 48 * (Math.PI / 3), y = r / 2 + r * Math.cos(x), g = h * u * r * (Math.sin(x) - Math.sqrt(3) / 2);
    p.push({ x: t.x + l * y - s * g, y: t.y + s * y + l * g });
  }
  return p;
}
function ir(t, e = !1, n = !1) {
  const [o, i, r, l] = t, s = e ? -3 : 0, c = n ? 4 : 1, a = Math.ceil(32 * (c - s)), h = [];
  for (let f = 0; f <= a; f++) {
    const u = s + (c - s) * f / a, p = 1 - u;
    h.push({
      x: p * p * p * o.x + 3 * p * p * u * i.x + 3 * p * u * u * r.x + u * u * u * l.x,
      y: p * p * p * o.y + 3 * p * p * u * i.y + 3 * p * u * u * r.y + u * u * u * l.y
    });
  }
  return h;
}
function rr(t, e) {
  const [n, o, i, r] = xt(t, e);
  return [
    { x: (n.x + o.x) / 2, y: n.y },
    { x: o.x, y: (o.y + i.y) / 2 },
    { x: (r.x + i.x) / 2, y: i.y },
    { x: n.x, y: (n.y + r.y) / 2 }
  ];
}
const st = () => ({ hit: "body", background: !0 }), Le = (t, e) => e && (t == null ? void 0 : t.hit) === "body" && t.background ? { hit: "body" } : t, wt = (t) => t.style.fillBackground !== !1;
function Nn(t, e, n) {
  for (let o = 0; o < e.length; o++)
    if (zt(t.x, t.y, e[o], e[(o + 1) % e.length]) <= n) return !0;
  return !1;
}
function Qt(t, e, n, o, i) {
  return Math.abs(t.y - e) <= i && t.x >= Math.min(n, o) - i && t.x <= Math.max(n, o) + i;
}
function Te(t, e, n, o, i) {
  return Math.abs(t.x - e) <= i && t.y >= Math.min(n, o) - i && t.y <= Math.max(n, o) + i;
}
function qe(t, e, n, o, i) {
  return t.x >= Math.min(e, o) && t.x <= Math.max(e, o) && t.y >= Math.min(n, i) && t.y <= Math.max(n, i);
}
function lr(t, e, n, o, i) {
  return (t / (n + i)) ** 2 + (e / (o + i)) ** 2 > 1 ? !1 : !(n > i && o > i && (t / (n - i)) ** 2 + (e / (o - i)) ** 2 < 1);
}
const Xt = (t, e) => O({ ...t, width: e ?? t.width });
function Dt(t, e) {
  return Pe(t, e.left, e.top, e.left + e.width, e.top + e.height);
}
function Pe(t, e, n, o, i) {
  const r = Xe();
  return t.x >= e - r && t.x <= o + r && t.y >= n - r && t.y <= i + r;
}
function sr(t, e, n = V()) {
  const o = nt(t, e);
  return o || (zt(e.x, e.y, t[0], t[1]) <= n ? { hit: "body" } : null);
}
function Co(t, e, n, o, i, r, l, s) {
  const c = n.x - e.x, a = n.y - e.y, h = c * o.y - a * o.x;
  if (Math.abs(h) < 1e-9) return !1;
  const f = t.x - e.x, u = t.y - e.y, p = (f * o.y - u * o.x) / h, d = (c * u - a * f) / h;
  return (l || p >= 0) && (s || p <= 1) && d >= Math.min(i, r) && d <= Math.max(i, r);
}
function Sn(t, e, n, o = V()) {
  const i = nt(e, n);
  return i || Po(t, n, o);
}
function Po(t, e, n = V()) {
  for (let o = 1; o < t.length; o++)
    if (zt(e.x, e.y, t[o - 1], t[o]) <= n)
      return { hit: "body" };
  return null;
}
function cr(t, e, n = !1) {
  const [o, i] = t, r = nt(n ? [...xt(o, i), ...rr(o, i)] : xt(o, i), e);
  if (r) return r;
  const l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y);
  return e.x >= l - V() && e.x <= s + V() && e.y >= c - V() && e.y <= a + V() ? { hit: "body" } : null;
}
function Rt(t, e) {
  var i;
  const n = { ...e, ...t == null ? void 0 : t.labelContext }, o = (i = t == null ? void 0 : t.formatLabel) == null ? void 0 : i.call(t, n);
  return o == null ? n : { ...n, text: o };
}
function X(t, e) {
  return t != null && t.formatLabel ? Rt(t, e).text : e.text;
}
function ar(t, e, n) {
  if (!(t != null && t.formatLabel)) return n();
  const o = t.labelContext;
  t.labelContext = { kind: e.kind, drawingId: e.id };
  try {
    return n();
  } finally {
    t.labelContext = o;
  }
}
let pt;
function ou(t) {
  pt = t;
}
function fs() {
  return pt;
}
const us = "−", ni = /* @__PURE__ */ new Map();
function hr(t, e) {
  const n = e ?? -1;
  let o = ni.get(n);
  return o || (o = new Intl.NumberFormat("en-US", e == null ? void 0 : { minimumFractionDigits: e, maximumFractionDigits: e }), ni.set(n, o)), o.format(t);
}
function Ze(t, e, n) {
  const o = Math.abs(t), i = n ? hr(o, e) : o.toFixed(e);
  return t < 0 ? `${us}${i}` : i;
}
function fr(t) {
  const e = [[1e9, " B"], [1e6, " M"], [1e3, " K"]];
  for (const [n, o] of e) if (Math.abs(t) >= n) return `${Number((t / n).toFixed(2))}${o}`;
  return String(Math.round(t));
}
const iu = {
  formatNumber: Ze,
  formatPercent: (t, e) => `${Ze(t, e, !1)}%`,
  formatVolume: fr
};
function fe(t, e) {
  return pt ? pt.formatNumber(t, e, !1) : t.toFixed(e);
}
function ur(t, e) {
  return pt ? pt.formatNumber(t, e, !1) : Ze(t, e, !1);
}
function pr(t, e) {
  return pt ? pt.formatNumber(t, e, !0) : Ze(t, e, !0);
}
function Be(t, e, n = !0) {
  return pt ? pt.formatPercent(t, e) : `${n ? Ze(t, e, !1) : t.toFixed(e)}%`;
}
function dr(t, e) {
  return pt ? pt.formatVolume(t) : e ? e(t) : fr(t);
}
function it(t, e = String(t)) {
  if (!pt || !Number.isFinite(t) || /e/i.test(e)) return e;
  const n = e.indexOf(".");
  return pt.formatNumber(t, n < 0 ? 0 : e.length - n - 1, !1);
}
const ps = 2e4, Fe = /* @__PURE__ */ new Map();
function Bo(t, e, n) {
  const o = `${t}\0${e}`, i = Fe.get(o);
  if (i !== void 0) return i;
  const r = n();
  return Fe.size >= ps && Fe.clear(), Fe.set(o, r), r;
}
function ru() {
  Fe.clear();
}
let sn = null, oi = null;
function Jt(t, e, n, o) {
  if (sn || (sn = document.createElement("canvas").getContext("2d")), !sn) return t.length * e * 0.6;
  oi ?? (oi = getComputedStyle(document.body).fontFamily);
  const i = `${o ? "italic " : ""}${n ? "bold " : ""}${e}px ${oi}`, r = sn;
  return Bo(i, t, () => (r.font = i, r.measureText(t).width));
}
function Fn(t, e, n, o, i) {
  const r = t.split(/\r\n|\r|\n/);
  if (i == null || !Number.isFinite(i) || i <= 0) return r;
  const l = (a) => Jt(a, e, n, o);
  if (l("x") > i) return r;
  const s = (a) => {
    const h = [];
    for (; a.length; ) {
      let f = 0, u = a.length;
      for (; f < u; ) {
        const d = f + u >> 1;
        l(a.slice(0, d + 1)) > i ? u = d : f = d + 1;
      }
      const p = Math.max(1, f);
      h.push(a.slice(0, p)), a = a.slice(p);
    }
    return h;
  }, c = [];
  for (const a of r) {
    if (l(a) <= i) {
      c.push(a);
      continue;
    }
    const h = [];
    let f = a;
    do {
      const d = f.match(/\s+/);
      if (!d || d.index === void 0) {
        h.push({ word: f, spaces: "" });
        break;
      }
      h.push({ word: f.slice(0, d.index), spaces: d[0] }), f = f.slice(d.index + d[0].length);
    } while (f.length);
    let u = "", p = 0;
    for (; p < h.length; ) {
      const d = h[p];
      let x = `${u}${d.word}`;
      if (l(x) > i) {
        if (u !== "")
          c.push(u), u = "";
        else if (x.length === 1)
          c.push(x), d.word = "";
        else {
          const y = s(x);
          for (let g = 0; g < y.length - 1; g++) c.push(y[g]);
          d.word = y[y.length - 1];
        }
        continue;
      }
      if (x = `${u}${d.word}${d.spaces}`, l(x) < i) {
        u = x, p += 1;
        continue;
      }
      c.push(s(x)[0]), u = "", p += 1;
    }
    u !== "" && c.push(u);
  }
  return c;
}
function K(t) {
  const e = t.fs;
  let n = t.wrapWidth != null ? Fn(t.text, e, !!t.bold, !!t.italic, t.wrapWidth) : t.text.split(`
`);
  t.maxHeight != null && (n = n.slice(0, Math.max(0, Math.floor(t.maxHeight / e))));
  const o = t.padV ?? e / 3, i = t.padH ?? e / 3, r = t.offsetX ?? 0, l = t.offsetY ?? 0, s = t.boxWidthFromWrap && t.wrapWidth != null ? t.wrapWidth : Math.max(0, ...n.map((k) => Jt(k, e, !!t.bold, !!t.italic)));
  let c = Math.round(s + 2 * i);
  c % 2 && (c += 1);
  const a = t.lineSpacing ?? 0, h = e * n.length + a * Math.max(0, n.length - 1) + 2 * o, f = t.vert === "bottom" ? t.y - h - l : t.vert === "middle" ? t.y - h / 2 : t.y + l, u = t.horz === "left" ? t.x + r : t.horz === "center" ? t.x - c / 2 : t.x - c - r, p = t.horz === "center" ? u + c / 2 : t.horz === "left" ? u : u + c, d = t.vert === "middle" ? f + h / 2 : t.vert === "top" ? f : f + h, x = t.horz === "left" ? u + i : t.horz === "right" ? u + c - i : u + c / 2, y = t.horz === "left" ? "start" : t.horz === "right" ? "end" : "middle", g = t.angle ?? 0, m = Math.cos(g), b = Math.sin(g), w = (k, v) => ({ x: (k - p) * m - (v - d) * b + p, y: (k - p) * b + (v - d) * m + d });
  return {
    lines: n,
    fs: e,
    /** Distance between two line centres (fs + lineSpacing). */
    lineStep: e + a,
    tx: x,
    y0: f + o + e / 2 + 0.05 * e,
    anchor: y,
    rotate: `rotate(${g * 180 / Math.PI} ${p} ${d})`,
    box: { left: u, top: f, width: c, height: h },
    poly: [w(u, f), w(u + c, f), w(u + c, f + h), w(u, f + h)]
  };
}
let qn = null, Cn = null;
function xr() {
  return qn || (qn = document.createElement("canvas").getContext("2d")), qn;
}
function mt(t, e) {
  const n = xr();
  if (!n) return t.length * e * 0.6;
  Cn ?? (Cn = getComputedStyle(document.body).fontFamily);
  const o = `${e}px ${Cn}`;
  return Bo(o, t, () => (n.font = o, n.measureText(t).width));
}
function ds(t, e) {
  const n = xr();
  if (!n) return t.length * e * 0.65;
  Cn ?? (Cn = getComputedStyle(document.body).fontFamily);
  const o = `bold ${e}px ${Cn}`;
  return Bo(o, t, () => (n.font = o, n.measureText(t).width));
}
function Se(t, e) {
  return ur(t, e);
}
function Eo(t, e, n) {
  return n ? e - t : Math.round((e - t) / 86400) * 86400;
}
function Io(t) {
  const e = t < 0;
  let n = Math.abs(Math.round(t));
  const o = Math.floor(n / 86400);
  n -= o * 86400;
  const i = Math.floor(n / 3600);
  n -= i * 3600;
  const r = Math.floor(n / 60);
  n -= r * 60;
  const l = [[o, "d"], [i, "h"], [r, "m"], [n, "s"]].filter(([c]) => c);
  if (fs()) return l.map(([c, a], h) => `${pr(e && h === 0 ? -c : c, 0)}${a}`).join(" ");
  const s = l.map(([c, a]) => `${a === "d" ? hr(c) : c}${a}`).join(" ");
  return e ? `-${s}` : s;
}
function xs(t) {
  return dr(t);
}
function tn(t) {
  return t.length % 2 === 1 && t[Math.floor(t.length / 2)].trim() !== "";
}
function yr(t, e, n, o, i, r, l, s, c, a, h) {
  const f = Math.max(0, ...n.map((b) => Jt(b, o, a, h))) + 2 * l, u = n.length * i + 2 * r, p = c === "left" ? t.x : c === "right" ? t.x - f : t.x - f / 2, d = s === "bottom" ? t.y - u : s === "top" ? t.y : t.y - u / 2, x = e * Math.PI / 180, y = Math.cos(x), g = Math.sin(x), m = (b, w) => ({ x: (b - t.x) * y - (w - t.y) * g + t.x, y: (b - t.x) * g + (w - t.y) * y + t.y });
  return [m(p, d), m(p + f, d), m(p + f, d + u), m(p, d + u)];
}
function j(t, e, n, o) {
  return {
    t: "group",
    transform: t.rotate,
    inert: !0,
    items: t.lines.map((i, r) => ({
      t: "text",
      x: t.tx,
      y: t.y0 + r * t.lineStep,
      text: i,
      size: t.fs,
      anchor: t.anchor,
      baseline: "central",
      weight: n ? 700 : 400,
      fontStyle: o ? "italic" : "normal",
      fill: e,
      pre: !0
    }))
  };
}
function gr(t, e, n, o, i, r) {
  const l = i.text ?? "";
  if (l === "") return null;
  const s = i.vertLabelsAlign ?? "bottom", c = i.horzLabelsAlign ?? "left", a = s === "middle";
  let h, f;
  s === "bottom" ? [h, f] = t.y < n.y ? [t, e] : [n, o] : s === "top" ? [h, f] = t.y > n.y ? [t, e] : [n, o] : [h, f] = [{ x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 }, { x: (e.x + o.x) / 2, y: (e.y + o.y) / 2 }];
  const u = h.x < f.x ? h : f, p = u === h ? f : h, d = c === "left" ? u : c === "right" ? p : { x: (u.x + p.x) / 2, y: (u.y + p.y) / 2 }, x = Math.atan((u.y - p.y) / (u.x - p.x)), y = Number.isNaN(x) ? 0 : x * 180 / Math.PI, g = i.fontSize ?? 14, m = g / 3, b = r ?? (a ? m : 0), w = l.split(`
`), k = Math.ceil(g), v = w.length * k + 2 * m, M = s === "bottom" ? d.y - v : s === "top" ? d.y : d.y - v / 2, L = c === "left" ? d.x + b : c === "right" ? d.x - b : d.x, A = c === "left" ? "start" : c === "right" ? "end" : "middle";
  return { u: d, angle: y, fs: g, lines: w, lineH: k, top: M + m, x: L, anchor: A, vert: s, horz: c, padV: m, padH: b };
}
function Yn(t, e, n, o, i, r) {
  const l = gr(t, e, n, o, i, r);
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
function mr(t, e, n, o, i, r, l) {
  const s = gr(t, e, n, o, i, r);
  return !s || s.vert !== "middle" || !l && !tn(s.lines) ? null : yr(s.u, s.angle, s.lines, s.fs, s.lineH, s.padV, s.padH, s.vert, s.horz, !!i.bold, !!i.italic);
}
function lt(t, e) {
  return (t.levels ?? e).filter((n) => n.visible).slice().sort((n, o) => n.coeff - o.coeff);
}
function et(t) {
  return t.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (t.transparency ?? 80)) / 100));
}
function kt(t, e) {
  return t.width ?? e.width;
}
function Ot(t, e) {
  return t.style ? z({ ...e, lineStyle: t.style }) : z(e);
}
function $o(t, e, n, o, i) {
  const r = e.x - t.x, l = e.y - t.y, s = Math.hypot(r, l) || 1;
  return {
    l: n ? { x: t.x - r / s * i, y: t.y - l / s * i } : t,
    r: o ? { x: e.x + r / s * i, y: e.y + l / s * i } : e
  };
}
const xe = {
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
}, ys = 50, gs = {
  price: "M3 2h11v1H3V2Zm5.5 1.8.35.35 2 2 .36.35-.71.7-.35-.35L9 5.71v6.58l1.15-1.14.35-.36.7.71-.35.35-2 2-.35.36-.35-.36-2-2-.36-.35.71-.7.35.35L8 12.29V5.71L6.85 6.85l-.35.36-.7-.71.35-.35 2-2 .35-.36ZM3.5 16H3v-1h11v1H3.5Z",
  bars: "M2 3v2H1v9h1v2h1v-2h1V5H3V3H2Zm6.2 4.5-.35.35L6.71 9h4.58l-1.14-1.15-.36-.35.71-.7.35.35 2 2 .36.35-.36.35-2 2-.35.36-.7-.71.35-.35L11.29 10H6.71l1.14 1.15.36.35-.71.7-.35-.35-2-2-.36-.35.36-.35 2-2 .35-.36.7.71ZM3 6H2v7h1V6Zm12-2.5V3h1v2h1v9h-1v2h-1v-2h-1V5h1V3.5ZM15 6h1v7h-1V6Z",
  angle: "M8.55 2.78 2.7 15H15v-1h-4.01a6.2 6.2 0 0 0-1.36-3.95 7.94 7.94 0 0 0-2.57-1.83l2.4-5-.91-.44ZM6.63 9.12 4.29 14H10a5.18 5.18 0 0 0-1.12-3.3 6.93 6.93 0 0 0-2.24-1.58Z"
};
function br(t, e, n, o, i, r) {
  const l = t.points[0], s = t.points[1];
  if (!l || !s) return [];
  const c = [], a = (x, y, g) => c.push({ icon: x, text: X(i, { id: "stats-row", text: y, row: c.length, parts: g }) }), h = s.price - l.price, f = (i == null ? void 0 : i.pipSize()) ?? 0.01, u = Math.max(0, Math.min(8, Math.round(-Math.log10(f))));
  if (o.showPriceRange || o.showPercentPriceRange || o.showPipsPriceRange) {
    const x = [], y = l.price !== 0 ? h / Math.abs(l.price) * 100 : null;
    if (o.showPriceRange || o.showPercentPriceRange) {
      const w = [];
      if (o.showPriceRange && w.push(Se(h, u)), o.showPercentPriceRange) {
        const k = y != null ? Be(y, 2) : "";
        k && w.push(o.showPriceRange ? `(${k})` : k);
      }
      x.push(w.join(" "));
    }
    const g = Math.round(h / f);
    o.showPipsPriceRange && x.push(Se(g, 0));
    const m = x.join(", "), b = Rt(i, { id: "price-range", text: m, change: h, percent: y, pips: g, digits: u, price0: l.price, price1: s.price });
    a("price", b.text, [b]);
  }
  const p = r && !!o.showDateTimeRange, d = r && !!o.showDistance;
  if (o.showBarsRange || p || d) {
    const x = [];
    if (o.showBarsRange) {
      const y = i ? i.timeToBarIndex(l.time) : null, g = i ? i.timeToBarIndex(s.time) : null, m = y != null && g != null ? g - y : 0, b = `${it(m)} bars`;
      x.push({ kind: "bars", part: Rt(i, { id: "bars-range", text: b, bars: m }) });
    }
    if (p) {
      const y = _(l.time), g = _(s.time), m = y != null && g != null ? Eo(y, g, (i == null ? void 0 : i.timeInfo().intraday) ?? !0) : null;
      if (m != null) {
        const b = Io(m);
        (b || i != null && i.formatLabel) && x.push({ kind: "span", part: Rt(i, { id: "time-span", text: b, seconds: m }) });
      }
    }
    if (d) {
      const y = Math.round(Math.hypot(n.x - e.x, n.y - e.y)), g = `distance: ${it(y)} px`;
      x.push({ kind: "dist", part: Rt(i, { id: "distance", text: g, distancePx: y }) });
    }
    if (x.length) {
      const y = x.map((g) => g.part);
      if (x.every((g) => g.part.text === "")) a("bars", "", y);
      else {
        let g = "";
        for (const { kind: m, part: b } of x)
          b.text && (m === "bars" ? g += b.text : m === "span" ? g += x.some((w) => w.kind === "bars") ? ` (${b.text})` : b.text : g += (g ? ", " : "") + b.text);
        g && a("bars", g, y);
      }
    }
  }
  if (r && o.showAngle && Math.hypot(n.x - e.x, n.y - e.y) > 0) {
    const x = Math.atan2(-(n.y - e.y), n.x - e.x) * 180 / Math.PI, y = `${it(Math.round(x * 100) / 100)}º`, g = Rt(i, { id: "angle", text: y, degrees: x });
    a("angle", g.text, [g]);
  }
  return c;
}
function wr(t, e, n, o, i, r) {
  const l = e.x - t.x, s = e.y - t.y;
  let c = 0, a = 1;
  const h = (f, u) => {
    if (f === 0) return u >= 0;
    const p = u / f;
    if (f < 0) {
      if (p > a) return !1;
      p > c && (c = p);
    } else {
      if (p < c) return !1;
      p < a && (a = p);
    }
    return !0;
  };
  return h(-l, t.x - n) && h(l, n + i - t.x) && h(-s, t.y - o) && h(s, o + r - t.y) && c <= a;
}
function ms(t, e, n, o) {
  return t.x === e.x && t.y === e.y ? t.x >= 0 && t.x <= n && t.y >= 0 && t.y <= o : wr(t, e, 0, 0, n, o);
}
function kr(t, e, n, o, i, r, l) {
  if (!i || n.length === 0) return [];
  const s = o === 3;
  if (s && !ms(t, e, r, l)) return [];
  const c = 12, a = 18, h = 8, f = 12, u = n.map((L) => mt(L.text, c));
  let d = (u.length ? Math.max(...u) : 0) + f * 2 + a + f;
  Math.round(d) % 2 !== 0 && (d = Math.round(d) + 1);
  const x = a * n.length + h * (n.length - 1) + f * 2, y = { x: (t.x + e.x) / 2, y: (t.y + e.y) / 2 }, g = o === 0 ? t : o === 2 ? e : y, m = e.y < t.y && e.x < t.x || e.y > t.y && e.x > t.x;
  let b = g.x + 12, w = m ? g.y - 12 - x : g.y + 12;
  s && (t.x !== e.x || t.y !== e.y) && (b < 0 ? b = 0 : b + d > r && (b = r - d), w < 0 ? w = 0 : w + x > l && (w = l - x), wr(t, e, b, w, d, x) && (w = m ? y.y + 12 : y.y - 12 - x, b = Math.min(y.x, r) - d));
  const k = Math.floor(b), v = Math.floor(w), M = [{ t: "rect", x: k, y: v, w: d, h: x, rx: 4, ry: 4, fill: "#464646", fillOpacity: 230 / 255 }];
  return n.forEach((L, A) => {
    const C = v + f + A * (a + h);
    M.push({ t: "path", d: gs[L.icon], transform: `translate(${k + f}, ${C})`, fill: "#F9F9F9", fillRule: "evenodd" }), M.push({ t: "text", x: k + f + a + f, y: C + a / 2, text: L.text, size: c, fill: "#FFFFFF", baseline: "central" });
  }), [{ t: "group", inert: !0, items: M }];
}
function Un(t, e, n) {
  const o = Math.hypot(e.x - t.x, e.y - t.y) || 1, i = (e.x - t.x) / o, r = (e.y - t.y) / o, l = 5 * n, s = e.x - i * l, c = e.y - r * l;
  return `M ${s - r * l} ${c + i * l} L ${e.x} ${e.y} L ${s + r * l} ${c - i * l}`;
}
function Pn(t, e, n) {
  return Math.hypot(e.x - t.x, e.y - t.y) < 1 ? [] : [{
    t: "path",
    d: Un(t, e, n.width),
    fill: "none",
    stroke: n.color,
    strokeWidth: n.width,
    dash: z(n),
    join: "round",
    cap: (n.lineStyle ?? "solid") === "solid" ? "round" : "butt",
    inert: !0
  }];
}
function Mr(t) {
  return { ...t, horzLabelsAlign: t.horzLabelsAlign ?? "center", vertLabelsAlign: t.vertLabelsAlign ?? "bottom" };
}
function bs(t, e, n) {
  return mr(t, e, t, e, Mr(n), (n.fontSize ?? 14) / 3, !1);
}
function Ro(t, e) {
  return e && e.length ? { items: [{ t: "clip", name: t, polys: [e] }], clip: t } : { items: [], clip: void 0 };
}
function ws(t, e, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center";
  return K({
    x: o === "left" ? 3 : o === "right" ? e : e / 2,
    y: t,
    text: n.text,
    fs: n.fontSize ?? 12,
    bold: n.bold,
    italic: n.italic,
    vert: n.vertLabelsAlign ?? "middle",
    horz: o,
    offsetX: o === "right" ? 3 : 0
  });
}
function ks(t, e, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center", i = { y: t.y, text: n.text, fs: n.fontSize ?? 12, bold: n.bold, italic: n.italic, vert: n.vertLabelsAlign ?? "top", horz: o };
  if (o === "right") {
    const r = K({ ...i, x: 0 }).box.width;
    return t.x + r + 3 >= e ? K({ ...i, x: t.x + r + 3 }) : K({ ...i, x: e, offsetX: 3 });
  }
  return K({ ...i, x: o === "center" ? (t.x + e) / 2 : t.x });
}
function zo(t, e) {
  return t && e === "middle" && tn(t.lines) ? t.poly : null;
}
const Bn = (t) => (t.lineStyle ?? "solid") === "solid" ? "round" : "butt";
function ue(t, e, n, o, i, r) {
  const l = n.extendLeft ?? o.left, s = n.extendRight ?? o.right;
  return { ...$o(t, e, l, s, (i + r) * 2), extended: l || s };
}
function En(t, e, n, o) {
  return { t: "line", a: t.l, b: t.r, stroke: e.color, strokeWidth: e.width, dash: z(e), cap: n, clip: o };
}
function oo(t, e, n) {
  return [...n.leftEnd === 1 ? Pn(e, t, n) : [], ...n.rightEnd === 1 ? Pn(t, e, n) : []];
}
function Ms(t, e, n, o, i, r, l, s, c) {
  if (!t.points[0] || !t.points[1]) return [];
  const a = br(t, e, n, o, l, !0), h = o.statsPosition ?? (t.kind === "info-line" ? 1 : 2), f = s || !!o.showStats, u = [{
    t: "group",
    clip: c,
    items: oo(e, n, o)
  }];
  return o.showMiddlePoint && s && u.push({ t: "anchors", pts: [{ x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 }] }), u.push(...Yn(e, n, e, n, Mr(o), (o.fontSize ?? 14) / 3)), u.push(...kr(e, n, a, h, f, i, r)), u;
}
function vs(t, e, n, o, i, r = t.style) {
  const [l, s] = e, c = bs(l, s, r), a = c != null && c.length ? "cut" : void 0, h = ue(l, s, r, o, n.w, n.h);
  return [
    { t: "hit", a: l, b: s, width: 12 },
    ...a ? [{ t: "clip", name: a, polys: [c] }] : [],
    En(h, r, i(r, h.extended), a),
    ...Ms(t, l, s, r, n.w, n.h, n.coords, n.selected || n.hovered, a),
    ...n.selected ? [{ t: "anchors", pts: e }] : []
  ];
}
function vr(t, e, n, o, i) {
  const r = nt(e, n);
  if (r) return r;
  const { l, r: s } = ue(e[0], e[1], t.style, i, o.w, o.h);
  return zt(n.x, n.y, l, s) <= O(t.style) ? { hit: "body" } : null;
}
function Lr(t) {
  const [e, n, o] = t, i = n.x - e.x === 0 ? 0 : (o.x - e.x) / (n.x - e.x), r = o.y - (e.y + (n.y - e.y) * i), l = { x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 };
  return {
    anchors: [e, n, { x: e.x, y: e.y + r }, { x: n.x, y: n.y + r }, { x: l.x, y: l.y + r }, l],
    dy: r
  };
}
function Ar(t) {
  const [e, n, o] = t, i = { x: n.x, y: o.y }, r = { x: e.x, y: o.y + (n.y - e.y) };
  return { anchors: [e, n, i, r], P: i, A: r };
}
function Ls(t, e, n, o, i) {
  const r = (i.vertLabelsAlign ?? "bottom") === "middle", l = r ? 0 : o.length > 0 ? o[0].coeff : 0, s = r ? 1 : o.length > 0 ? o[o.length - 1].coeff : 0;
  return { e: { x: t.x, y: t.y + n * l }, t: { x: e.x, y: e.y + n * l }, i: { x: t.x, y: t.y + n * s }, n: { x: e.x, y: e.y + n * s } };
}
function As(t, e, n, o, i) {
  const [r, l] = t, { anchors: s, dy: c } = Lr(t), a = (n.levels ?? _n).filter((m) => m.visible), h = (o + i) * 2, f = (m) => $o({ x: r.x, y: r.y + c * m }, { x: l.x, y: l.y + c * m }, !!n.extendLeft, !!n.extendRight, h), u = et(n), p = n.backgroundColor ?? n.color, d = Ls(r, l, c, a, n), x = mr(d.e, d.t, d.i, d.n, n, void 0, !0), y = x && x.length ? "cut" : void 0, g = [];
  y && g.push({ t: "clip", name: y, polys: [x] }), a.slice(1).forEach((m, b) => {
    const w = f(a[b].coeff), k = f(m.coeff);
    g.push({ t: "polygon", pts: [w.l, w.r, k.r, k.l], fill: p, fillOpacity: u, stroke: "transparent" });
  });
  for (const m of a) {
    const b = f(m.coeff);
    g.push({ t: "hit", a: b.l, b: b.r, width: 12 }), g.push({ t: "line", a: b.l, b: b.r, stroke: m.color, strokeWidth: kt(m, n), dash: Ot(m, n), clip: y });
  }
  return g.push(...Yn(d.e, d.t, d.i, d.n, n)), e && g.push({ t: "anchors", pts: s, squares: xe.parallelChannel }), g;
}
function ii(t, e, n, o, i) {
  const r = (s, c, a) => K({ x: s.x, y: s.y, text: a, fs: i.priceLabelFontSize ?? 12, bold: i.priceLabelBold, italic: i.priceLabelItalic, vert: "middle", horz: s.x > c.x ? "left" : "right", offsetX: 6, padH: 0, padV: 0 }), l = i.priceLabelTextColor ?? i.color;
  return [
    j(r(t, e, n), l, i.priceLabelBold, i.priceLabelItalic),
    j(r(e, t, o), l, i.priceLabelBold, i.priceLabelItalic)
  ];
}
function Tr(t, e, n, o, i, r, l, s, c, a, h) {
  var y, g;
  const f = ue(e, n, s, { left: !1, right: !1 }, c, a), u = ue(o, i, s, { left: !1, right: !1 }, c, a), p = Math.max(0, Math.min(8, Math.round(-Math.log10((h == null ? void 0 : h.pipSize()) ?? 0.01)))), d = (m) => X(h, { id: "price", text: fe(m, p), price: m, digits: p }), x = [];
  return s.fillBackground !== !1 && x.push({ t: "polygon", pts: [f.l, f.r, u.r, u.l], fill: s.backgroundColor ?? s.color, fillOpacity: et(s), stroke: "transparent" }), x.push(
    { t: "hit", a: e, b: n, width: 12 },
    { t: "hit", a: o, b: i, width: 12 },
    En(f, s, Bn(s)),
    En(u, s, Bn(s)),
    ...oo(e, n, s),
    ...oo(o, i, s)
  ), s.showPrices && (x.push(...ii(e, n, d(((y = t.points[0]) == null ? void 0 : y.price) ?? 0), d(((g = t.points[1]) == null ? void 0 : g.price) ?? 0), s)), x.push(...ii(i, o, d(r), d(l), s))), x;
}
function Ts(t, e, n, o, i, r, l) {
  var p, d;
  const [s, c] = e, { anchors: a, P: h, A: f } = Ar(e), u = ((p = t.points[2]) == null ? void 0 : p.price) ?? t.points[0].price;
  return [
    ...Tr(t, s, c, f, h, u, u + ((((d = t.points[1]) == null ? void 0 : d.price) ?? 0) - t.points[0].price), o, i, r, l),
    ...Yn(s, c, f, h, o),
    ...n ? [{ t: "anchors", pts: a, squares: xe.disjointChannel }] : []
  ];
}
function Ss(t, e, n, o, i, r, l) {
  var p;
  const [s, c, a] = e, h = { x: s.x, y: a.y }, f = { x: c.x, y: a.y }, u = ((p = t.points[2]) == null ? void 0 : p.price) ?? t.points[0].price;
  return [
    ...Tr(t, s, c, h, f, u, u, o, i, r, l),
    ...Yn(s, c, h, f, o),
    ...n ? [{ t: "anchors", pts: e }] : []
  ];
}
function Do(t, e, n, o, { w: i, h: r }) {
  const l = nt(e, o);
  if (l) return l;
  const s = O(t.style);
  return n.some(([a, h]) => {
    const { l: f, r: u } = ue(a, h, t.style, { left: !1, right: !1 }, i, r);
    return zt(o.x, o.y, f, u) <= s;
  }) ? { hit: "body" } : null;
}
function Cs(t, e, n, o) {
  const [i, r] = e, l = t.style, { anchors: s, dy: c } = Lr(e), a = (l.levels ?? _n).filter((p) => p.visible), h = a.map(({ coeff: p }) => [{ x: i.x, y: i.y + c * p }, { x: r.x, y: r.y + c * p }]), f = Do(t, s, h, n, o);
  return f || !a.length || l.fillBackground === !1 ? f : Co(n, i, r, { x: 0, y: c }, a[0].coeff, a[a.length - 1].coeff, !!l.extendLeft, !!l.extendRight) ? st() : null;
}
function Ps(t, e, n, o) {
  const { anchors: i, P: r, A: l } = Ar(e);
  return Do(t, i, [[e[0], e[1]], [l, r]], n, o);
}
function Bs(t, e, n, o) {
  const [i, r, l] = e;
  return Do(t, e, [[i, r], [{ x: i.x, y: l.y }, { x: r.x, y: l.y }]], n, o);
}
const mn = {
  "parallel-channel": {
    // Label factory: blue (#2962ff) text, 14px, left, bottom.
    spec: { kind: "parallel-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: _n, fillBackground: !0, transparency: 80, textColor: S, fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom" } },
    scene: (t, e, { w: n, h: o, selected: i }) => As(e, i, t.style, n, o),
    hit: Cs
  },
  "disjoint-channel": {
    // Label factory: text in the line colour, 14px, left, bottom.
    // Factory: fill in the line colour at 0.2, prices off (12px, line
    // colour), no line ends, no extend.
    spec: { kind: "disjoint-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#089981", width: 2, fillBackground: !0, backgroundColor: "#089981", transparency: 80, textColor: "#089981", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#089981", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => Ts(t, e, r, t.style, n, o, i),
    hit: Ps
  },
  "flat-top-bottom": {
    spec: { kind: "flat-top-bottom", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#ff9800", width: 2, fillBackground: !0, backgroundColor: "#ff9800", transparency: 80, textColor: "#ff9800", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#ff9800", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => Ss(t, e, r, t.style, n, o, i),
    hit: Bs
  }
};
function cn(t, e) {
  return Math.floor(t / e + 0.5 + 1e-7);
}
function Sr(t) {
  const e = new Array(t.length);
  let n = NaN, o = !0;
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    let l;
    r.close > r.open ? l = !0 : r.close < r.open ? l = !1 : r.close > n ? l = !0 : r.close < n ? l = !1 : l = o, e[i] = l, n = r.close, o = l;
  }
  return e;
}
function Es(t, e, n, o) {
  const i = Math.max(1, Math.round(o)), r = Math.max(0, e - t);
  if (n === "Ticks Per Row") {
    const l = Math.floor(t / i) * i;
    return { start: l, tpr: i, count: Math.max(1, Math.ceil((e - l) / i)) };
  }
  return { start: t, ...Is(r, i) };
}
function Is(t, e) {
  const n = (l) => Math.max(1, Math.ceil(t / l)), o = Math.max(1, Math.floor(t / e)), i = Math.max(1, Math.ceil(t / e)), r = Math.abs(n(o) - e) <= Math.abs(n(i) - e) ? o : i;
  return { tpr: r, count: n(r) };
}
function $s(t) {
  let e = 0;
  const n = (t.length - 1) / 2;
  for (let o = 1; o < t.length; o++)
    (t[o] > t[e] || t[o] === t[e] && Math.abs(o - n) <= Math.abs(e - n)) && (e = o);
  return e;
}
function Rs(t, e, n) {
  let o = 0;
  for (const a of t) o += a;
  const i = o * Math.max(0, Math.min(100, n)) / 100;
  let r = e, l = e, s = t[e] ?? 0;
  const c = t.length;
  for (; r > 0 || l < c - 1; ) {
    const a = l < c - 1 ? t[l + 1] : -1, h = r > 0 ? t[r - 1] : -1;
    let f;
    a !== h ? f = a > h : f = l + 1 - e <= e - (r - 1);
    const u = f ? a : h;
    if (s + u > i) break;
    s += u, f ? l++ : r--;
  }
  return [r, l];
}
function ri(t, e, n, o, i, r, l) {
  if (o < n) return null;
  let s = 1 / 0, c = -1 / 0;
  for (let m = n; m <= o; m++) {
    const b = cn(t[m].low, i), w = cn(t[m].high, i);
    b < s && (s = b), w > c && (c = w);
  }
  if (!Number.isFinite(s) || !Number.isFinite(c)) return null;
  let a, h, f;
  "fixedTpr" in r ? (h = Math.max(1, r.fixedTpr), a = Math.floor(s / h) * h, f = Math.max(1, Math.ceil((c - a) / h))) : { start: a, tpr: h, count: f } = Es(s, c, r.layout, r.rowSize);
  const u = new Array(f).fill(0), p = new Array(f).fill(0);
  for (let m = n; m <= o; m++) {
    const b = t[m], w = b.volume ?? 0;
    if (!(w > 0)) continue;
    const k = e[m] ? u : p, v = cn(b.low, i) - a, M = cn(b.high, i) - a;
    if (M <= v) {
      k[Math.min(f - 1, Math.max(0, Math.floor(v / h)))] += w;
      continue;
    }
    const L = M - v, A = Math.max(0, Math.floor(v / h)), C = Math.min(f - 1, Math.ceil(M / h) - 1);
    for (let T = A; T <= C; T++) {
      const E = Math.max(v, T * h), W = Math.min(M, (T + 1) * h);
      W > E && (k[T] += w * (W - E) / L);
    }
  }
  const d = u.map((m, b) => m + p[b]), x = $s(d), [y, g] = Rs(d, x, l);
  return { lo: a * i, step: h * i, up: u, down: p, poc: x, vaLo: y, vaHi: g, boxLo: s * i, boxHi: c * i };
}
function zs(t) {
  return { poc: t.lo + (t.poc + 0.5) * t.step, vah: t.lo + (t.vaHi + 1) * t.step, val: t.lo + t.vaLo * t.step };
}
const Ds = [["1", 60], ["5", 300], ["15", 900], ["30", 1800], ["60", 3600], ["240", 14400], ["1D", 86400]];
function Os(t, e) {
  if (e || t <= 300) return "1S";
  for (const [n, o] of Ds) if (t / o < 5e3) return n;
  return "1D";
}
function li(t, e) {
  let n = 0, o = t.length;
  for (; n < o; ) {
    const i = n + o >> 1;
    t[i].time < e ? n = i + 1 : o = i;
  }
  return n;
}
function Vn(t, e, n) {
  const o = Math.min(e, n), i = Math.max(e, n);
  let r = 0, l = t.length;
  for (; r < l; ) {
    const c = r + l >> 1;
    (_(t[c].time) ?? -1 / 0) < o ? r = c + 1 : l = c;
  }
  let s = r;
  for (; s < t.length && (_(t[s].time) ?? 1 / 0) <= i; ) s++;
  return t.slice(r, s);
}
function Ws(t) {
  const e = t.length;
  if (e < 2) return null;
  let n = 0, o = 0, i = 0, r = 0, l = 0;
  for (let p = 0; p < e; p++) {
    const d = t[p];
    n += p, o += d, i += p * p, r += p * d, l += d * d;
  }
  const s = e * i - n * n;
  if (Math.abs(s) < 1e-9) return null;
  const c = (e * r - n * o) / s, a = (o - c * n) / e;
  let h = 0;
  for (let p = 0; p < e; p++) {
    const d = t[p] - (a + c * p);
    h += d * d;
  }
  const f = e * l - o * o, u = f > 1e-12 ? (e * r - n * o) / Math.sqrt(s * f) : 0;
  return { m: c, b: a, sd: Math.sqrt(h / (e - 1)), r: u };
}
function Hs(t, e) {
  const [n, o] = t;
  if (o.x <= n.x || e <= o.x) return t;
  const i = (e - n.x) / (o.x - n.x);
  return [n, { x: e, y: n.y + (o.y - n.y) * i }];
}
function Cr(t, e, n) {
  const o = t.points[1], i = _(t.points[0].time), r = o ? _(o.time) : null;
  if (!e || i == null || r == null) return null;
  const l = Vn(e.bars(), i, r), s = t.style.regressionSource ?? "close", c = Ws(l.map((L) => Pr(L, s)));
  if (!c) return null;
  const a = l.length, h = c.b, f = c.b + c.m * (a - 1);
  let u = -1 / 0, p = -1 / 0;
  for (let L = 0; L < a; L++) {
    const A = c.b + c.m * L;
    u = Math.max(u, l[L].high - A), p = Math.max(p, A - l[L].low);
  }
  const d = t.style.useUpperDeviation === !1 ? u : (t.style.upperDeviation ?? 2) * c.sd, x = t.style.useLowerDeviation === !1 ? -p : (t.style.lowerDeviation ?? -2) * c.sd, y = (L, A) => {
    const C = e.timeToX(L), T = e.priceToY(A);
    return C == null || T == null ? null : { x: C, y: T };
  }, g = y(l[0].time, h), m = y(l[a - 1].time, f);
  if (!g || !m) return null;
  const b = y(l[0].time, h + d), w = y(l[a - 1].time, f + d), k = y(l[0].time, h + x), v = y(l[a - 1].time, f + x), M = (L) => t.style.extendRight && n != null ? Hs(L, n) : L;
  return {
    center: M([g, m]),
    upper: b && w ? M([b, w]) : null,
    lower: k && v ? M([k, v]) : null,
    pearsons: c.r,
    anchors: i <= r ? [g, m] : [m, g]
  };
}
function Pr(t, e) {
  switch (e) {
    case "open":
      return t.open;
    case "high":
      return t.high;
    case "low":
      return t.low;
    case "close":
      return t.close;
    case "hl2":
      return (t.high + t.low) / 2;
    case "ohlc4":
      return (t.open + t.high + t.low + t.close) / 4;
    case "hlcc4":
      return (t.high + t.low + t.close + t.close) / 4;
    case "hlc3":
    default:
      return (t.high + t.low + t.close) / 3;
  }
}
function Br(t, e, n) {
  const o = n === "upper" ? t.vwapUpper : t.vwapLower, i = (t.levels ?? vo)[e], r = ei[e] ?? ei[0];
  return (o == null ? void 0 : o[e]) ?? { ...r, color: (i == null ? void 0 : i.color) ?? r.color, width: (i == null ? void 0 : i.width) ?? r.width };
}
const si = /* @__PURE__ */ new WeakMap();
function Er(t, e, n, o) {
  const i = e[e.length - 1], r = `${n}|${o}|${e.length}|${i ? `${_(i.time)}:${i.close}:${i.volume}` : ""}`;
  let l = si.get(e);
  l || (l = /* @__PURE__ */ new Map(), si.set(e, l));
  const s = l.get(t.id);
  if (s && s.key === r) return s.data;
  let c = 0, a = e.length;
  for (; c < a; ) {
    const g = c + a >> 1, m = _(e[g].time);
    m != null && m < n ? c = g + 1 : a = g;
  }
  const h = e.length - c, f = new Float64Array(Math.max(0, h)), u = new Float64Array(Math.max(0, h));
  let p = 0, d = 0, x = 0;
  for (let g = 0; g < h; g++) {
    const m = e[c + g], b = Pr(m, o), w = m.volume && m.volume > 0 ? m.volume : 1;
    p += b * w, d += b * b * w, x += w;
    const k = p / x;
    f[g] = k, u[g] = Math.sqrt(Math.max(0, d / x - k * k));
  }
  const y = { start: c, vwap: f, sd: u };
  return l.set(t.id, { key: r, data: y }), y;
}
function ci(t, e) {
  let n = 0, o = t.length;
  for (; n < o; ) {
    const i = n + o >> 1, r = _(t[i].time);
    r != null && r < e ? n = i + 1 : o = i;
  }
  return n;
}
function _s(t, e) {
  var n;
  return e ? ((n = Ns(t, e.bars())) == null ? void 0 : n.vwap) ?? null : null;
}
function Ns(t, e) {
  const n = t.points[0] ? _(t.points[0].time) : null;
  if (n == null || e.length === 0) return null;
  const o = Er(t, e, n, t.style.vwapSource ?? "hlc3"), i = o.vwap.length - 1;
  return i >= 0 ? { vwap: o.vwap[i], sd: o.sd[i] } : null;
}
function Ir(t, e) {
  const n = _(t.points[0].time), o = { line: [], bands: [] };
  if (!e || n == null) return o;
  const i = t.style.vwapSource ?? "hlc3";
  o.bands = (t.style.levels ?? vo).map((f, u) => ({ level: f, index: u, upper: [], lower: [] })).filter((f) => f.level.visible);
  const r = t.style.vwapBandsMode === "percent", l = e.bars();
  if (l.length === 0) return o;
  const s = Er(t, l, n, i);
  let c = s.start, a = l.length;
  const h = e.visibleTimeRange();
  h && (c = Math.max(c, ci(l, h.from) - 1), a = Math.min(a, ci(l, h.to) + 2));
  for (let f = c; f < a; f++) {
    const u = f - s.start, p = l[f], d = s.vwap[u], x = e.timeToX(p.time), y = e.priceToY(d);
    if (!(x == null || y == null) && (o.line.push({ x, y }), o.bands.length > 0)) {
      const g = r ? d * 0.01 : s.sd[u];
      for (const m of o.bands) {
        const b = e.priceToY(d + m.level.coeff * g), w = e.priceToY(d - m.level.coeff * g);
        b != null && m.upper.push({ x, y: b }), w != null && m.lower.push({ x, y: w });
      }
    }
  }
  return o;
}
function $r(t, e, n = 32) {
  const o = e.x - t.x, i = e.y - t.y;
  if (Math.abs(o) < 1 || Math.abs(i) < 1) return [t, e];
  const r = Math.abs(o), l = Math.abs(i), s = i < 0 ? Math.PI / 2 : -Math.PI / 2, c = o > 0 ? 0 : i < 0 ? Math.PI : -Math.PI, a = [];
  for (let h = 0; h <= n; h++) {
    const f = s + (c - s) * h / n;
    a.push({ x: t.x + r * Math.cos(f), y: e.y + l * Math.sin(f) });
  }
  return a;
}
function Fs(t, e) {
  const n = t.points[1];
  if (!e || !n) return "waiting";
  const o = _(n.time);
  if (o == null) return "waiting";
  const i = e.bars();
  if (i.length === 0) return "waiting";
  const r = _(i[i.length - 1].time);
  if (r == null || o > r) return "waiting";
  let l = null, s = !1;
  for (let a = i.length - 1; a >= 0; a--) {
    const h = _(i[a].time);
    if (h != null && h <= o) {
      l = i[a], s = a === i.length - 1;
      break;
    }
  }
  return l ? (n.price > t.points[0].price ? l.high >= n.price : l.low <= n.price) ? "success" : s ? "waiting" : "failure" : "waiting";
}
const ai = /* @__PURE__ */ new WeakMap();
function Ys(t) {
  let e = ai.get(t);
  return (!e || e.length !== t.length) && (e = Sr(t), ai.set(t, e)), e;
}
function Rr(t, e, n, o = {}) {
  const i = Vn(t, e, n);
  if (i.length === 0) return null;
  const r = Math.min(1, Math.max(0, o.vaShare ?? 0.7)) * 100, l = o.tick && o.tick > 0 ? o.tick : 0.01, s = { layout: o.rowsLayout === "ticks" ? "Ticks Per Row" : "Number Of Rows", rowSize: Math.max(1, Math.round(o.rows ?? 24)) }, c = _(i[0].time) ?? 0, a = _(i[i.length - 1].time) ?? c;
  let h = i, f = 0, u = i.length - 1;
  const p = o.lower;
  if (p) {
    const b = p.barEnd(a), w = p.bars(Os(b - c, p.seconds), c);
    if (w && w.length) {
      const k = w, v = li(k, c), M = li(k, b) - 1;
      M >= v && (h = w, f = v, u = M);
    }
  }
  const d = h === i ? Sr(i) : Ys(h), x = ri(h, d, f, u, l, s, r);
  if (!x) return null;
  let y = null;
  if (o.developing) {
    y = [];
    let b = f;
    for (let w = 0; w < i.length; w++) {
      const k = w + 1 < i.length ? _(i[w + 1].time) ?? 1 / 0 : 1 / 0;
      for (; b + 1 <= u && (_(h[b + 1].time) ?? 0) < k; ) b++;
      if ((_(h[f].time) ?? 0) >= k) continue;
      const v = b === u ? x : ri(h, d, f, b, l, s, r);
      if (!v) continue;
      const M = zs(v);
      y.push({ time: i[w].time, poc: M.poc, vah: M.vah, val: M.val });
    }
  }
  const g = x.up.map((b, w) => ({ up: b, down: x.down[w] })), m = g.map((b) => b.up + b.down);
  return {
    lo: x.lo,
    hi: x.lo + g.length * x.step,
    step: x.step,
    rows: g,
    poc: x.poc,
    vaFrom: x.vaLo,
    vaTo: x.vaHi,
    maxTotal: Math.max(...m),
    maxDelta: Math.max(...g.map((b) => Math.abs(b.up - b.down))),
    lastTime: i[i.length - 1].time,
    developing: y
  };
}
function zr(t, e) {
  const n = To(t.kind, t.style);
  return {
    rowsLayout: n.rowsLayout,
    rows: n.rows,
    tick: e.pipSize(),
    vaShare: n.vaVolume / 100,
    developing: n.developingPoc.visible || n.developingVah.visible || n.developingVal.visible,
    lower: e.lowerTimeframe
  };
}
function Dr(t, e, n) {
  if (!n) return null;
  const o = n.bars();
  if (o.length === 0) return null;
  const i = _(t.points[0].time), r = _(o[o.length - 1].time);
  if (i == null || r == null) return null;
  const l = Rr(o, i, r, zr(t, n));
  if (!l) return null;
  const s = n.timeToX(l.lastTime), c = n.priceToY(l.hi), a = n.priceToY(l.lo);
  return s == null || c == null || a == null ? null : { left: e[0].x, right: s, top: Math.min(c, a), bottom: Math.max(c, a), vp: l };
}
function Or(t, e, n) {
  if (!n || t.points.length < 2 || e.length < 2) return null;
  const o = _(t.points[0].time), i = _(t.points[1].time);
  if (o == null || i == null) return null;
  const r = n.bars(), l = To(t.kind, t.style).extendRight, s = r.length ? _(r[r.length - 1].time) : null, c = Math.min(o, i), a = l && s != null ? Math.max(s, c) : Math.max(o, i), h = Rr(r, c, a, zr(t, n));
  if (!h) return null;
  const f = n.priceToY(h.hi), u = n.priceToY(h.lo);
  if (f == null || u == null) return null;
  const p = Math.min(e[0].x, e[1].x), d = l ? n.timeToX(h.lastTime) : null, x = d != null ? Math.max(p, d) : Math.max(e[0].x, e[1].x);
  return { left: p, right: x, top: Math.min(f, u), bottom: Math.max(f, u), vp: h };
}
function Us(t, e, n, o, i, r) {
  const l = i.regressionLines ?? Ji, s = Cr(t, r, o);
  if (!s) {
    const u = [{ t: "line", a: e[0], b: e[1], stroke: l.base.color, strokeWidth: l.base.width, dash: z({ ...i, lineStyle: l.base.style }), cap: "round" }];
    return n && u.push({ t: "anchors", pts: e }), u;
  }
  const c = [
    { seg: s.lower, st: l.down },
    { seg: s.center, st: l.base },
    { seg: s.upper, st: l.up }
  ].filter((u) => !!u.seg && u.st.visible), a = et(i), h = [];
  a > 0 && c.slice(1).forEach((u, p) => {
    const d = c[p].seg;
    h.push({ t: "polygon", pts: [d[0], d[1], u.seg[1], u.seg[0]], fill: u.st.color, fillOpacity: a, stroke: "none", inert: !0 });
  });
  for (const u of c)
    h.push(
      { t: "hit", a: u.seg[0], b: u.seg[1], width: 12 },
      { t: "line", a: u.seg[0], b: u.seg[1], stroke: u.st.color, strokeWidth: u.st.width, dash: z({ ...i, lineStyle: u.st.style }), cap: "round" }
    );
  const f = s.lower;
  if (i.showPearsons !== !1 && f) {
    const u = X(r, {
      id: "pearson",
      text: it(s.pearsons),
      r: s.pearsons
    });
    h.push({ t: "text", x: f[0].x, y: f[0].y + 4, text: u, anchor: "middle", baseline: "hanging", size: 12, fill: l.down.color, inert: !0 });
  }
  return n && h.push({ t: "anchors", pts: s.anchors }), h;
}
function Vs(t, e, n, o, i, r) {
  const l = z(i), s = Ir(t, r), c = [{ t: "circle", cx: e[0].x, cy: e[0].y, r: 12, fill: "transparent" }];
  if (n && c.push({ t: "anchors", pts: e }), s.line.length < 2) {
    const f = { x: o, y: e[0].y };
    return [
      { t: "hit", a: e[0], b: f, width: 12 },
      { t: "line", a: e[0], b: f, stroke: i.color, strokeWidth: i.width, dash: l },
      ...c
    ];
  }
  const a = [], h = (f, u, p, d) => [
    { t: "polyline", pts: f, fill: "none", stroke: "transparent", strokeWidth: 12, join: "round" },
    { t: "polyline", pts: f, fill: "none", stroke: u, strokeWidth: p, dash: d, join: "round" }
  ];
  for (const f of s.bands)
    if (!(f.upper.length < 2 || f.lower.length < 2)) {
      i.fillBackground !== !1 && f.index === 0 && a.push({ t: "polygon", pts: [...f.upper, ...f.lower.slice().reverse()], fill: i.backgroundColor ?? "#4caf50", fillOpacity: et({ ...i, transparency: i.transparency ?? 95 }), stroke: "none", inert: !0 });
      for (const [u, p] of [["upper", f.upper], ["lower", f.lower]]) {
        const d = Br(i, f.index, u);
        d.visible && a.push(...h(p, d.color, d.width));
      }
    }
  return a.push(...h(s.line, i.color, i.width, l), ...c), a;
}
const hi = (t) => t === "dashed" ? "6 4" : t === "dotted" ? "2 3" : void 0;
function Gs(t) {
  return dr(t, Xs);
}
function Xs(t) {
  const e = Math.abs(t), n = (o, i) => `${(t < 0 ? -o : o).toFixed(o >= 100 ? 0 : o >= 10 ? 1 : 2)}${i}`;
  return e >= 1e9 ? n(e / 1e9, "B") : e >= 1e6 ? n(e / 1e6, "M") : e >= 1e3 ? n(e / 1e3, "K") : String(Math.round(t));
}
function Wr(t, e, n) {
  const o = To(n.kind, n.style), { left: i, right: r, top: l, bottom: s, vp: c } = t, a = Math.max(1, r - i), h = Math.max(0, Math.min(100, o.percentWidth)) / 100 * a, f = o.placement === "right", u = (x) => {
    const y = e.priceToY(c.lo + (x + 1) * c.step) ?? l, g = e.priceToY(c.lo + x * c.step) ?? s;
    return { y: Math.min(y, g), h: Math.abs(g - y) };
  }, p = [];
  if (o.visible) {
    const x = o.volume === "delta" ? c.maxDelta : c.maxTotal, y = 11;
    c.rows.forEach((g, m) => {
      const b = u(m), w = m >= c.vaFrom && m <= c.vaTo, k = w ? o.vaUpColor : o.upColor, v = w ? o.vaDownColor : o.downColor, M = Math.max(1, b.h - 1), L = (T) => x > 0 ? T / x * h : 0, A = o.volume === "total" ? [{ w: L(g.up + g.down), color: k }] : o.volume === "delta" ? [{ w: L(Math.abs(g.up - g.down)), color: g.up >= g.down ? k : v }] : [{ w: L(g.up), color: k }, { w: L(g.down), color: v }];
      let C = 0;
      for (const T of A) {
        const E = f ? r - C - T.w : i + C;
        p.push({ t: "rect", x: E, y: b.y, w: T.w, h: M, fill: T.color }), C += T.w;
      }
      if (o.showValues && b.h >= y - 2) {
        const T = o.volume === "delta" ? g.up - g.down : g.up + g.down, E = Gs(T), W = X(e, { id: "volume", text: E, volume: T });
        p.push({
          t: "text",
          x: f ? r - C - 4 : i + C + 4,
          y: b.y + b.h / 2,
          text: W,
          size: y,
          fill: o.valuesColor,
          anchor: f ? "end" : "start",
          baseline: "central"
        });
      }
    });
  }
  const d = (x, y) => {
    const g = e.priceToY(x);
    g != null && p.push({ t: "line", a: { x: i, y: g }, b: { x: r, y: g }, stroke: y.color, strokeWidth: y.width, dash: hi(y.style) });
  };
  if (o.vah.visible && d(c.lo + (c.vaTo + 1) * c.step, o.vah), o.val.visible && d(c.lo + c.vaFrom * c.step, o.val), o.poc.visible && d(c.lo + (c.poc + 0.5) * c.step, o.poc), c.developing) {
    const x = (y, g) => {
      if (!g.visible) return;
      const m = [];
      for (const b of c.developing) {
        const w = e.timeToX(b.time), k = e.priceToY(y(b));
        w == null || k == null || (m.length && m.push({ x: w, y: m[m.length - 1].y }), m.push({ x: w, y: k }));
      }
      m.length > 1 && p.push({ t: "polyline", pts: m, fill: "none", stroke: g.color, strokeWidth: g.width, dash: hi(g.style) });
    };
    x((y) => y.poc, o.developingPoc), x((y) => y.vah, o.developingVah), x((y) => y.val, o.developingVal);
  }
  return [
    { t: "rect", x: i, y: l, w: a, h: Math.max(1, s - l), fill: o.boxColor },
    { t: "group", inert: !0, items: p }
  ];
}
function js(t, e, n, o) {
  const i = Or(t, e, o), r = i && o ? Wr(i, o, t) : [];
  return n && r.push({ t: "anchors", pts: e }), r;
}
function qs(t, e, n, o) {
  const i = Dr(t, e, o), r = i && o ? Wr(i, o, t) : [];
  return n && r.push({ t: "anchors", pts: [e[0]] }), r;
}
const P = { hit: "body" }, $ = (t) => (e, n, o, i) => nt(n, o) ?? t(e, n, o, i), Zs = (t) => (e, n, o, i) => nt(xt(n[0], n[1]), o) ?? t(e, n, o, i), G = (t, e, n) => t.some(([o, i]) => zt(e.x, e.y, o, i) <= n), pe = (t) => t.slice(1).map((e, n) => [t[n], e]);
function Ks(t, e, n, o) {
  return "inert" in t && t.inert ? !1 : t.t === "line" ? G([[t.a, t.b]], e, n) : t.t === "polyline" ? G(pe(t.pts), e, n) : t.t === "polygon" && o ? Hn(e.x, e.y, t.pts) || G(pe([...t.pts, t.pts[0]]), e, n) : !1;
}
const ie = (t, e, n = !1) => (o, i, r, l) => {
  const s = t(o, i, r, l);
  if (s && !(s.hit === "body" && s.background)) return s;
  const c = O(o.style);
  return e(o, i, { ...l, selected: !1, hovered: !1 }).some((h) => Ks(h, r, c, n)) ? P : s;
};
function Qs(t, e, n, { w: o, coords: i }) {
  const r = Cr(t, i, o);
  if (!r) return sr(e, n);
  const l = [r.center, r.upper, r.lower].filter((s) => s != null);
  return nt(r.anchors, n) ?? (G(l, n, V()) ? P : null);
}
function Js(t, [e], n, { coords: o }) {
  const i = V(), { line: r, bands: l } = Ir(t, o);
  if (r.length < 2) return n.x >= e.x - he() && Math.abs(n.y - e.y) <= i ? P : null;
  const s = l.flatMap((c) => ["upper", "lower"].filter((a) => Br(t.style, c.index, a).visible).map((a) => c[a]));
  return [r, ...s].some((c) => G(pe(c), n, i)) ? P : null;
}
const fi = (t) => $((e, n, o, { coords: i }) => {
  const r = t(e, n, i);
  return r && Pe(o, r.left, r.top, r.right, r.bottom) ? P : null;
}), Ye = {
  "regression-trend": {
    // data-driven (computed over the chart's bars in the selected range).
    // Regression trend: base ± dev·σ study with "Upper/Lower Deviation" inputs
    // (+2/−2), channel fills, an "Extend Lines" toggle (right only) and the
    // Pearson's R label (`showPearsons`).
    // Factory styles: up / down lines #2962FF 2px solid, base line #F23645
    // 1px dashed, fills at transparency 70.
    spec: { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: !1, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: !0, useLowerDeviation: !0, regressionSource: "close", showPearsons: !0, fillBackground: !0, transparency: 70, regressionLines: Ji } },
    scene: (t, e, { w: n, coords: o, selected: i }) => Us(t, e, i, n, t.style, o),
    hit: Qs
  },
  "anchored-vwap": {
    // fillBackground defined (off) so the Settings Background checkbox shows —
    // the renderer's band-interior fill gates on it.
    // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
    // transparency 95 between the upper and lower band #1, on.
    spec: { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: vo, fillBackground: !0, backgroundColor: "#4caf50", transparency: 95 } },
    scene: (t, e, { w: n, coords: o, selected: i }) => Vs(t, e, i, n, t.style, o),
    hit: $(Js)
  },
  "fixed-range-volume-profile": {
    spec: { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: !0 },
    scene: (t, e, { coords: n, selected: o }) => js(t, e, o, n),
    hit: fi(Or)
  },
  "anchored-volume-profile": {
    spec: { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: !1 },
    scene: (t, e, { coords: n, selected: o }) => qs(t, e, o, n),
    hit: fi(Dr)
  }
}, Hr = [0.236, 0.382, 0.5, 0.618, 1];
function Gn(t, e, n, o) {
  const i = t.style;
  if (t.kind === "fib-retracement" && e.length >= 2 && t.points.length >= 2) {
    const [r, l] = e, s = t.points[0].price, c = t.points[1].price, a = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0, h = (u) => {
      const p = i.reverse ? s : c, d = i.reverse ? c : s;
      return a ? Math.exp(Math.log(p) + u * (Math.log(d) - Math.log(p))) : p + u * (d - p);
    }, f = (u) => i.reverse ? r.y + (l.y - r.y) * u : l.y + (r.y - l.y) * u;
    return {
      // Levels span the anchors' x-range; the extend flags (default off)
      // stretch them to the pane edges.
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (u) => a ? f(u) : (o == null ? void 0 : o.priceToY(h(u))) ?? f(u),
      priceOf: h
    };
  }
  if (t.kind === "trend-based-fib-extension" && e.length >= 3 && t.points.length >= 3) {
    const [, r, l] = e, s = t.points[0].price, c = t.points[1].price, a = t.points[2].price, h = i.reverse ? s - c : c - s, f = i.reverse ? e[0].y - e[1].y : e[1].y - e[0].y, u = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0 && a > 0, p = (x) => {
      if (!u) return a + h * x;
      const y = i.reverse ? Math.log(s) - Math.log(c) : Math.log(c) - Math.log(s);
      return Math.exp(Math.log(a) + x * y);
    }, d = (x) => l.y + f * x;
    return {
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (x) => u ? d(x) : (o == null ? void 0 : o.priceToY(p(x))) ?? d(x),
      priceOf: p
    };
  }
  return null;
}
function _r(t, e, n, o) {
  const [i, r, l] = e;
  if (!i || !r || !l) return [];
  const [s, c, a] = t.points, h = n && s ? n.timeToBarIndex(s.time) : null, f = n && c ? n.timeToBarIndex(c.time) : null, u = n && a ? n.timeToBarIndex(a.time) : null;
  return h != null && f != null && h === f ? [] : o.map((p) => {
    let d = null;
    if (n && h != null && f != null && u != null) {
      const x = n.barIndexToTime(Math.round(u + p.coeff * (f - h)));
      d = x != null ? n.timeToX(x) : null;
    }
    return { ...p, x: d ?? l.x + p.coeff * (r.x - i.x) };
  });
}
function Nr(t, e, n, o) {
  const [i, r] = e, l = (t.style.levels ?? o).filter((k) => k.visible), s = (t.style.vLevels ?? t.style.levels ?? o).filter((k) => k.visible), c = !!t.style.reverse, a = t.points[0], h = t.points[1] ?? t.points[0], f = c ? a.price : h.price, u = c ? h.price - a.price : a.price - h.price, p = c ? i.y : r.y, d = c ? r.y - i.y : i.y - r.y, x = l.map((k) => {
    const v = (n == null ? void 0 : n.priceToY(f + k.coeff * u)) ?? p + k.coeff * d;
    return { coeff: k.coeff, color: k.color, y: v };
  }), y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, g = (n == null ? void 0 : n.timeToBarIndex(h.time)) ?? null, m = c ? i.x : r.x, b = c ? r.x - i.x : i.x - r.x, w = s.map((k) => {
    let v = null;
    if (n && y != null && g != null) {
      const M = n.barIndexToTime(Math.round((c ? y : g) + k.coeff * (c ? g - y : y - g)));
      v = M != null ? n.timeToX(M) : null;
    }
    return { coeff: k.coeff, color: k.color, x: v ?? m + k.coeff * b };
  });
  return {
    h: x,
    v: w,
    box: { left: Math.min(i.x, r.x), top: Math.min(i.y, r.y), right: Math.max(i.x, r.x), bottom: Math.max(i.y, r.y) }
  };
}
function io(t, e, n, o) {
  const i = e.x - t.x, r = e.y - t.y, l = Math.hypot(i, r);
  if (l < 1e-9) return e;
  const s = Math.max(1, 2 * (n + o) / l);
  return { x: t.x + i * s, y: t.y + r * s };
}
function Oo(t, e) {
  return e ? Be(100 * t, 2, !1) : it(Math.round(t * 1e4) / 1e4);
}
function tc(t, e, n, o, i, r, l, s) {
  let c = "";
  return i && (c += Oo(t, e)), r && n != null && (c += ` (${fe(n, o)})`), c && X(l, {
    id: "fib-level",
    text: c,
    coeff: t,
    price: r ? n : null,
    digits: o
  });
}
function In(t) {
  if (!t.text) return null;
  let e, n;
  return t.horz === "left" ? (e = t.extendLeft ? 0 : t.left, n = t.extendLeft ? "left" : "right") : t.horz === "right" ? (e = t.extendRight ? t.paneW : t.right, n = t.extendRight ? "right" : "left") : (e = ((t.extendLeft ? 0 : t.left) + (t.extendRight ? t.paneW : t.right)) / 2, n = "center"), K({ x: e, y: t.y, text: t.text, fs: t.fs, vert: t.vert, horz: n, offsetX: 4 });
}
function jt(t) {
  const e = t.toFixed(3).replace(/0+$/, "").replace(/\.$/, "") || "0";
  return it(Number(e), e);
}
const yt = (t, e) => t ? [{ t: "anchors", pts: e }] : [], Wo = (t) => Math.max(0, Math.min(8, Math.round(-Math.log10((t == null ? void 0 : t.pipSize()) ?? 0.01))));
function Ho(t, e) {
  const n = e.filter((o) => !!o && o.length > 0);
  return n.length ? { items: [{ t: "clip", name: t, polys: n }], clip: t } : { items: [], clip: void 0 };
}
function de(t, e, n, o = !1) {
  const i = n.fibTrendLine ?? (o ? ls : Ki);
  return i.visible ? [{ t: "line", a: t, b: e, stroke: i.color, strokeWidth: i.width, dash: z({ ...n, lineStyle: i.style }), cap: i.style === "solid" ? "round" : "butt", inert: !0 }] : [];
}
function Fr(t, e, n, o, i, r, l, s, c, a) {
  const h = { y: n, left: o, right: i, extendLeft: !!s.extendLeft, extendRight: !!s.extendRight, paneW: c, fs: s.labelFontSize ?? 12 }, f = s.showCoeffs !== !1, u = s.showPrices !== !1, p = tc(e.coeff, !!s.fibLevelsAsPercents, r, l, f, u, a), d = In({ ...h, text: p, horz: s.horzLabelsAlign ?? "left", vert: s.vertLabelsAlign ?? "middle" }), x = s.showText !== !1 && e.text ? In({ ...h, text: e.text, horz: s.horzTextAlign ?? "center", vert: s.vertTextAlign ?? "middle" }) : null, y = Ho(t, [(d == null ? void 0 : d.poly) ?? null, x == null ? void 0 : x.poly]);
  return [
    { t: "hit", a: { x: o, y: n }, b: { x: i, y: n }, width: 10 },
    ...y.items,
    { t: "line", a: { x: o, y: n }, b: { x: i, y: n }, stroke: e.color, strokeWidth: kt(e, s), dash: Ot(e, s), clip: y.clip },
    ...d ? [j(d, e.color)] : [],
    ...x ? [j(x, e.color)] : []
  ];
}
function Yr(t, e, n, o, i) {
  return i > 0 ? t.slice(1).map((r, l) => {
    const s = e(t[l].coeff), c = e(r.coeff);
    return { t: "rect", x: n, y: Math.min(s, c), w: Math.max(1, o - n), h: Math.abs(c - s), fill: r.color, fillOpacity: i, stroke: "none", inert: !0 };
  }) : [];
}
function lu(t, e, n, o, i) {
  const r = t.style, l = Gn(t, e, o, i);
  if (!l) return null;
  const { left: s, right: c, yOf: a } = l;
  if (n.x < s - 6 || n.x > c + 6) return null;
  const h = r.levels ?? Nt;
  let f = null;
  if (h.forEach((y, g) => {
    if (!y.visible) return;
    const m = a(y.coeff), b = Math.abs(n.y - m);
    b <= 6 && (!f || b < f.dist) && (f = { index: g, y: m, dist: b });
  }), !f) return null;
  const { index: u, y: p } = f, d = r.horzTextAlign ?? "center", x = d === "left" ? s : d === "right" ? c : (s + c) / 2;
  return { index: u, y: p, left: s, right: c, textX: x };
}
function ec(t, e, n, o, i, r) {
  if (t.kind !== "fib-retracement") return [];
  const l = Gn(t, e, o, r);
  if (!l) return [];
  const [s, c] = e, { left: a, right: h, yOf: f, priceOf: u } = l, p = lt(i, Nt), d = Wo(r);
  return [
    ...Yr(p, f, a, h, et(i)),
    ...p.flatMap((x, y) => Fr(`l${y}`, x, f(x.coeff), a, h, u(x.coeff), d, i, o, r)),
    // The trend line is drawn after the levels, before the labels.
    ...de(s, c, i),
    ...yt(n, e)
  ];
}
function nc(t, e, n, o, i, r) {
  if (t.kind !== "trend-based-fib-extension") return [];
  const l = Gn(t, e, o, r);
  if (!l) return [];
  const { left: s, right: c, yOf: a, priceOf: h } = l, f = lt(i, Nt), u = Wo(r);
  return [
    ...Yr(f, a, s, c, et(i)),
    ...f.flatMap((p, d) => Fr(`l${d}`, p, a(p.coeff), s, c, h(p.coeff), u, i, o, r)),
    // Trend line: the measured move and the projection leg.
    ...de(e[0], e[1], i),
    ...de(e[1], e[2], i),
    ...yt(n, e)
  ];
}
function oc(t, e, n, o, i, r, l) {
  if (t.kind !== "fib-channel") return [];
  const [s, c, a] = e, h = a.x - s.x, f = a.y - s.y, u = (r + l) * 2, p = (k) => ({ l: { x: s.x + h * k, y: s.y + f * k }, r: { x: c.x + h * k, y: c.y + f * k } }), d = (k) => {
    const v = p(k);
    return $o(v.l, v.r, !!o.extendLeft, !!o.extendRight, u);
  }, x = lt(o, Nt), y = et(o), g = Wo(i), m = (k, v) => (i == null ? void 0 : i.yToPrice(v)) ?? t.points[0].price + (t.points[2].price - t.points[0].price) * k, b = (k, v) => {
    const M = o.showCoeffs !== !1, L = o.showPrices !== !1;
    if (!M && !L) return null;
    const A = m(k.coeff, v.l.y), C = o.fibLevelsAsPercents ? Be(100 * k.coeff, 2, !1) : jt(k.coeff);
    let T = "";
    M && (T += C), L && (T += ` (${fe(A, g)})`);
    const E = X(i, {
      id: "fib-level",
      text: T,
      coeff: k.coeff,
      price: L ? A : null,
      digits: g
    }), W = o.horzLabelsAlign ?? "left", H = W === "left" ? v.l : W === "right" ? v.r : { x: (v.l.x + v.r.x) / 2, y: (v.l.y + v.r.y) / 2 };
    return K({ x: H.x, y: H.y, text: E, fs: o.labelFontSize ?? 12, vert: o.vertLabelsAlign ?? "middle", horz: W === "left" ? "right" : W === "right" ? "left" : "center", offsetX: 4 });
  }, w = [];
  return y > 0 && x.slice(1).forEach((k, v) => {
    const M = d(x[v].coeff), L = d(k.coeff);
    w.push({ t: "polygon", pts: [M.l, M.r, L.r, L.l], fill: x[v].color, fillOpacity: y, stroke: "none", inert: !0 });
  }), x.forEach((k, v) => {
    const M = p(k.coeff), L = d(k.coeff), A = b(k, M), C = Ho(`l${v}`, [A ? A.poly : null]);
    w.push({ t: "hit", a: M.l, b: M.r, width: 12 }, ...C.items), w.push({ t: "line", a: L.l, b: L.r, stroke: k.color, strokeWidth: kt(k, o), dash: Ot(k, o), clip: C.clip }), A && w.push(j(A, k.color));
  }), w.push(...yt(n, e)), w;
}
function Ur(t, e, n, o, i, r, l) {
  const s = Ho(t, [l]);
  return [
    { t: "hit", a: { x: n, y: 0 }, b: { x: n, y: o }, width: 8 },
    ...s.items,
    { t: "line", a: { x: n, y: 0 }, b: { x: n, y: o }, stroke: e.color, strokeWidth: kt(e, i), dash: Ot(e, i), clip: s.clip },
    ...r ? [j(r, e.color)] : []
  ];
}
function ic(t, e, n, o, i, r) {
  const [l, s, c] = e, a = i.fibTrendLine ?? ko, h = z({ ...i, lineStyle: a.style, width: a.width }), f = _r(t, e, r, lt(i, wo)), u = et(i), p = i.vertLabelsAlign ?? "bottom", d = i.horzLabelsAlign ?? "right", x = d === "left" ? "right" : d === "right" ? "left" : "center", y = (m, b) => i.showLabels === !1 ? null : K({ x: m, y: p === "top" ? 0 : p === "middle" ? 0.5 * o : o, text: it(b), fs: 12, vert: p, horz: x, offsetX: 2 }), g = [];
  return a.visible && (g.push({ t: "line", a: l, b: s, stroke: a.color, strokeWidth: a.width, dash: h }), c && g.push({ t: "line", a: s, b: c, stroke: a.color, strokeWidth: a.width, dash: h })), u > 0 && f.slice(1).forEach((m, b) => {
    const w = f[b].x;
    g.push({ t: "rect", x: Math.min(w, m.x), y: 0, w: Math.max(1, Math.abs(m.x - w)), h: o, fill: m.color, fillOpacity: u, stroke: "none", inert: !0 });
  }), f.forEach((m, b) => {
    const w = y(m.x, m.coeff);
    g.push(...Ur(`l${b}`, m, m.x, o, i, w, w && d === "center" ? w.poly : null));
  }), g.push(...yt(n, e)), g;
}
function rc(t, e, n, o) {
  const [i, r] = t, l = o.vertLabelsAlign ?? "bottom", s = o.horzLabelsAlign ?? "right", c = s === "left" ? "right" : s === "right" ? "left" : "center", a = (d, x) => o.showLabels === !1 ? null : K({ x: d, y: l === "top" ? 0 : l === "middle" ? 0.5 * n : n, text: it(x), fs: 12, vert: l, horz: c, offsetX: 2 }), h = r.x - i.x, f = lt(o, Mo), u = et(o), p = [{ t: "line", a: i, b: r, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  return u > 0 && f.slice(1).forEach((d, x) => {
    const y = i.x + h * f[x].coeff, g = i.x + h * d.coeff;
    p.push({ t: "rect", x: Math.min(y, g), y: 0, w: Math.max(1, Math.abs(g - y)), h: n, fill: d.color, fillOpacity: u, stroke: "none", inert: !0 });
  }), f.forEach((d, x) => {
    const y = i.x + h * d.coeff, g = a(y, d.coeff);
    p.push(...Ur(`l${x}`, d, y, n, o, g, g && l === "middle" && tn(g.lines) ? g.poly : null));
  }), p.push(...yt(e, t)), p;
}
function lc(t, e, n, o) {
  const [i, r] = e;
  if (t.fmt !== 2) {
    const d = Math.hypot(r.x - i.x, r.y - i.y), x = z(o);
    return [
      ...Hr.map((y) => ({ t: "circle", cx: i.x, cy: i.y, r: d * y, fill: "none", stroke: o.color, strokeWidth: o.width, dash: x, strokeOpacity: y === 1 ? 1 : 0.55 })),
      { t: "line", a: i, b: r, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3" },
      ...yt(n, e)
    ];
  }
  const l = (i.x + r.x) / 2, s = (i.y + r.y) / 2, c = Math.abs(r.x - i.x) / 2, a = Math.abs(r.y - i.y) / 2, h = (o.levels ?? Ao).filter((d) => d.visible), f = et(o), u = (d) => `M ${l - c * d} ${s} a ${c * d} ${a * d} 0 1 0 ${2 * c * d} 0 a ${c * d} ${a * d} 0 1 0 ${-2 * c * d} 0 Z`, p = [];
  f > 0 && h.forEach((d, x) => p.push({ t: "path", d: u(d.coeff) + (x > 0 ? " " + u(h[x - 1].coeff) : ""), fill: d.color, fillOpacity: f, fillRule: "evenodd", stroke: "none", inert: !0 }));
  for (const d of h) {
    const x = o.showCoeffs !== !1 ? In({ text: Oo(d.coeff, !!o.fibLevelsAsPercents), y: s + a * d.coeff, left: l, right: l, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 }) : null;
    p.push({ t: "ellipse", cx: l, cy: s, rx: c * d.coeff, ry: a * d.coeff, fill: "none", stroke: d.color, strokeWidth: kt(d, o), dash: Ot(d, o) }), x && p.push(j(x, d.color));
  }
  return p.push(...de(i, r, o), ...yt(n, e)), p;
}
function sc(t, e, n, o, i, r, l) {
  const [s, c] = e, a = Nr(t, e, l, Mn), h = z(r), f = et(r), u = a.h.map((M) => ({ color: M.color, far: io(s, { x: c.x, y: M.y }, o, i) })), p = a.v.map((M) => ({ color: M.color, far: io(s, { x: M.x, y: c.y }, o, i) })), d = (M) => M.slice(1).map((L, A) => ({ color: L.color, pts: [s, L.far, M[A].far] })), { left: x, top: y, right: g, bottom: m } = a.box, b = r.fanGrid ?? Qi, w = z({ ...r, lineStyle: b.style, width: b.width }), k = (M, L, A, C, T, E, W) => K({ x: M, y: L, text: jt(A), fs: 12, vert: C, horz: T, offsetX: E, offsetY: W }), v = [];
  if (f > 0)
    for (const M of [...d(u), ...d(p)]) v.push({ t: "polygon", pts: M.pts, fill: M.color, fillOpacity: f, stroke: "none", inert: !0 });
  for (const M of a.h)
    b.visible && v.push({ t: "line", a: { x, y: M.y }, b: { x: g, y: M.y }, stroke: b.color, strokeWidth: b.width, dash: w, inert: !0 }), r.showLeftLabels !== !1 && v.push(j(k(x, M.y, M.coeff, "middle", "right", 5, 0), M.color)), r.showRightLabels !== !1 && v.push(j(k(g, M.y, M.coeff, "middle", "left", 5, 0), M.color));
  for (const M of a.v)
    b.visible && v.push({ t: "line", a: { x: M.x, y }, b: { x: M.x, y: m }, stroke: b.color, strokeWidth: b.width, dash: w, inert: !0 }), r.showTopLabels !== !1 && v.push(j(k(M.x, y, M.coeff, "bottom", "center", 0, 5), M.color)), r.showBottomLabels !== !1 && v.push(j(k(M.x, m, M.coeff, "top", "center", 0, 5), M.color));
  for (const M of [...u, ...p])
    v.push({ t: "hit", a: s, b: M.far, width: 12 }), v.push({ t: "line", a: s, b: M.far, stroke: M.color, strokeWidth: r.width, dash: h, cap: "round" });
  return v.push(...yt(n, e)), v;
}
function cc(t, e, n) {
  const [o, i] = t, r = Math.hypot(i.x - o.x, i.y - o.y), l = i.y >= o.y ? 1 : -1, s = z(n), c = lt(n, Lo), a = et(n), h = !!n.fullCircles, f = (p) => h ? `M ${o.x - p} ${o.y} A ${p} ${p} 0 1 0 ${o.x + p} ${o.y} A ${p} ${p} 0 1 0 ${o.x - p} ${o.y}` : `M ${o.x - p} ${o.y} A ${p} ${p} 0 0 ${l > 0 ? 0 : 1} ${o.x + p} ${o.y}`, u = [];
  if (r >= 1e-6) {
    a > 0 && c.slice(1).forEach((p, d) => {
      const x = r * c[d].coeff, y = r * p.coeff, g = h ? `${f(y)} Z ${f(x)} Z` : `M ${o.x - y} ${o.y} A ${y} ${y} 0 0 ${l > 0 ? 0 : 1} ${o.x + y} ${o.y} L ${o.x + x} ${o.y} A ${x} ${x} 0 0 ${l > 0 ? 1 : 0} ${o.x - x} ${o.y} Z`;
      u.push({ t: "path", d: g, fill: p.color, fillOpacity: a, fillRule: "evenodd", stroke: "none", inert: !0 });
    });
    for (const p of c) {
      const d = r * p.coeff;
      if (u.push({ t: "hitPath", d: f(d), width: 12 }), u.push({ t: "path", d: f(d), fill: "none", stroke: p.color, strokeWidth: kt(p, n), dash: Ot(p, n) ?? s }), n.showCoeffs !== !1) {
        const x = In({ text: Oo(p.coeff, !1), y: o.y + l * d, left: o.x, right: o.x, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 });
        x && u.push(j(x, p.color));
      }
    }
    u.push(...de(o, i, n));
  }
  return u.push(...yt(e, t)), u;
}
function ac(t, e, n, o, i) {
  const [r, l] = t, s = tr(r, l, !!i.counterclockwise), c = z(i), a = l.x - r.x, h = l.y - r.y, f = Math.hypot(a, h) || 1, u = (n + o) * 2, p = { x: l.x + a / f * u, y: l.y + h / f * u };
  return [
    ...s.length >= 2 ? [
      { t: "line", a: r, b: p, stroke: i.color, strokeWidth: i.width, dash: c },
      { t: "polyline", pts: s, fill: "none", stroke: i.color, strokeWidth: i.width, dash: c, join: "round", cap: "round" }
    ] : [],
    ...yt(e, t)
  ];
}
function hc(t, e, n) {
  const [o, i, r] = t, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (l < 1e-6) return yt(e, t);
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let h = c - s;
  for (; h > Math.PI; ) h -= 2 * Math.PI;
  for (; h < -Math.PI; ) h += 2 * Math.PI;
  const f = z(n), u = lt(n, bo), p = et(n), d = 24, x = (g) => {
    const m = [];
    for (let b = 0; b <= d; b++) {
      const w = s + h * b / d;
      m.push({ x: o.x + Math.cos(w) * g, y: o.y + Math.sin(w) * g });
    }
    return m;
  }, y = [
    { t: "hit", a: o, b: i, width: 12 },
    { t: "hit", a: o, b: a, width: 12 }
  ];
  p > 0 && u.slice(1).forEach((g, m) => {
    const b = x(l * g.coeff), w = x(l * u[m].coeff).reverse();
    y.push({ t: "polygon", pts: [...b, ...w], fill: g.color, fillOpacity: p, stroke: "none", inert: !0 });
  }), y.push(...de(o, i, n, !0), ...de(o, a, n, !0));
  for (const g of u) {
    const m = l * g.coeff, b = s + h / 2;
    y.push({ t: "polyline", pts: x(m), fill: "none", stroke: g.color, strokeWidth: kt(g, n), dash: Ot(g, n) ?? f }), n.showCoeffs !== !1 && y.push({ t: "text", x: o.x + Math.cos(b) * (m + 8), y: o.y + Math.sin(b) * (m + 8), text: jt(g.coeff), size: 11, fill: g.color, anchor: "middle", inert: !0 });
  }
  return y.push(...yt(e, t)), y;
}
function fc(t, e, n, o) {
  const [i, r, l] = t, s = { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, c = { x: (l.x - r.x) / 2, y: (l.y - r.y) / 2 }, a = z(o), h = lt(o, _t), f = et(o), u = n * 4, p = (y) => {
    const g = y.x - i.x, m = y.y - i.y, b = Math.hypot(g, m) || 1;
    return { x: i.x + g / b * u, y: i.y + m / b * u };
  }, d = [
    ...h.slice().reverse().map((y) => ({ t: { x: s.x - c.x * y.coeff, y: s.y - c.y * y.coeff }, color: y.color, lvl: y })),
    { t: s, color: o.color },
    ...h.map((y) => ({ t: { x: s.x + c.x * y.coeff, y: s.y + c.y * y.coeff }, color: y.color, lvl: y }))
  ], x = [{ t: "line", a: r, b: l, stroke: o.color, strokeWidth: o.width, dash: a }];
  for (const y of d) x.push({ t: "hit", a: i, b: p(y.t), width: 12 });
  f > 0 && d.slice(1).forEach((y, g) => x.push({ t: "polygon", pts: [i, p(d[g].t), p(y.t)], fill: y.color, fillOpacity: f, stroke: "none", inert: !0 }));
  for (const y of d)
    x.push({ t: "line", a: i, b: p(y.t), stroke: y.color, strokeWidth: y.lvl ? kt(y.lvl, o) : o.width, dash: y.lvl ? Ot(y.lvl, o) : a });
  return x.push(...yt(e, t)), x;
}
function Vr(t, e, n) {
  const o = t.style.fibTrendLine ?? Ki;
  return o.visible && G(e, n, Xt(t.style, o.width));
}
function ui(t, e, n, { w: o, coords: i }) {
  const r = t.style, l = Gn(t, e, o, i);
  if (!l) return null;
  const s = lt(r, Nt).map((h) => ({ y: l.yOf(h.coeff), tol: Xt(r, kt(h, r)) }));
  if (s.some((h) => Qt(n, h.y, l.left, l.right, h.tol))) return P;
  const c = t.kind === "trend-based-fib-extension" ? [[e[0], e[1]], [e[1], e[2]]] : [[e[0], e[1]]];
  if (Vr(t, c, n)) return P;
  if (!wt(t) || s.length < 2) return null;
  const a = s.map((h) => h.y);
  return qe(n, l.left, Math.min(...a), l.right, Math.max(...a)) ? st() : null;
}
function uc(t, e, n, { w: o, h: i }) {
  const [r, l, s] = e, c = t.style, a = O(c);
  if (!s) return G([[r, l]], n, a) ? P : null;
  const h = { x: s.x - r.x, y: s.y - r.y }, f = lt(c, Nt).map((p) => p.coeff);
  if (!f.length) return null;
  const u = f.map((p) => {
    const { l: d, r: x } = ue({ x: r.x + h.x * p, y: r.y + h.y * p }, { x: l.x + h.x * p, y: l.y + h.y * p }, c, { left: !1, right: !1 }, o, i);
    return [d, x];
  });
  return G(u, n, a) ? P : c.fillBackground === !1 ? null : Co(n, r, l, h, f[0], f[f.length - 1], !!c.extendLeft, !!c.extendRight) ? st() : null;
}
const Gr = (t, e, n) => t.some((o) => Math.abs(e.x - o.x) <= Math.max(n, (o.width ?? 1) / 2 + 2));
function pc(t, e, n) {
  const [o, i] = e, r = O(t.style), l = lt(t.style, Mo).map((s) => ({ x: o.x + (i.x - o.x) * s.coeff, width: s.width }));
  return Gr(l, n, r) || G([[o, i]], n, r) ? P : null;
}
function dc(t, e, n, { coords: o }) {
  const [i, r, l] = e, s = O(t.style);
  if (G(l ? [[i, r], [r, l]] : [[i, r]], n, s)) return P;
  const c = lt(t.style, wo);
  return Gr(_r(t, e, o, c), n, s) ? P : null;
}
function xc(t, e, n) {
  const o = t.style, [i, r] = e;
  if (t.fmt !== 2) {
    const u = Math.hypot(r.x - i.x, r.y - i.y), p = Math.hypot(n.x - i.x, n.y - i.y);
    return Hr.some((x) => Math.abs(p - u * x) <= O(o)) || G([[i, r]], n, V()) ? P : null;
  }
  const l = Math.abs(r.x - i.x) / 2, s = Math.abs(r.y - i.y) / 2, c = n.x - (i.x + r.x) / 2, a = n.y - (i.y + r.y) / 2, h = lt(o, Ao);
  if (h.some((u) => lr(c, a, l * u.coeff, s * u.coeff, Xt(o, kt(u, o)))) || Vr(t, [[i, r]], n)) return P;
  if (!wt(t) || !h.length) return null;
  const f = h[h.length - 1].coeff;
  return l * f > 0 && s * f > 0 && (c / (l * f)) ** 2 + (a / (s * f)) ** 2 <= 1 ? st() : null;
}
function yc(t, e, n, { w: o, coords: i }) {
  const [r, l] = e, s = Nr(t, e, i, Mn), c = Math.max(o, Math.abs(l.y - r.y) + Math.max(r.y, l.y)), a = [...s.h.map((p) => ({ x: l.x, y: p.y })), ...s.v.map((p) => ({ x: p.x, y: l.y }))], h = { x: l.x, y: r.y }, f = { x: r.x, y: l.y }, u = [...a.map((p) => [r, io(r, p, o, c)]), [r, h], [h, l], [l, f], [f, r]];
  return G(u, n, V()) ? P : null;
}
function gc(t, e, n) {
  const [o, i] = e, r = Math.hypot(i.x - o.x, i.y - o.y);
  if (r < 1e-6 || (n.y - o.y) * (i.y >= o.y ? 1 : -1) < -V()) return null;
  const l = Math.hypot(n.x - o.x, n.y - o.y);
  return lt(t.style, Lo).some((s) => Math.abs(l - r * s.coeff) <= V()) ? P : null;
}
function pi(t) {
  let e = t;
  for (; e > Math.PI; ) e -= 2 * Math.PI;
  for (; e < -Math.PI; ) e += 2 * Math.PI;
  return e;
}
function mc(t, e, n) {
  const [o, i, r] = e, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (!r || l < 1e-6) return null;
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x);
  if (G([[o, i], [o, { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l }]], n, V())) return P;
  const a = pi(c - s), h = pi(Math.atan2(n.y - o.y, n.x - o.x) - s) * (a >= 0 ? 1 : -1);
  if (h < -0.05 || h > Math.abs(a) + 0.05) return null;
  const f = Math.hypot(n.x - o.x, n.y - o.y);
  return lt(t.style, bo).some((u) => Math.abs(f - l * u.coeff) <= V()) ? P : null;
}
const Lt = {
  "fib-retracement": {
    spec: { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + F", defaults: { width: 2, levels: Nt, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, coords: o, selected: i }) => ec(t, e, i, n, t.style, o),
    hit: $(ui)
  },
  "trend-based-fib-extension": {
    spec: { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Nt, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, coords: o, selected: i }) => nc(t, e, i, n, t.style, o),
    hit: $(ui)
  },
  "fib-channel": {
    spec: { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Nt, fillBackground: !0, transparency: 80, showPrices: !0, showCoeffs: !0, fibLevelsAsPercents: !1, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => oc(t, e, r, t.style, i, n, o),
    hit: $(uc)
  },
  "trend-based-fib-time": {
    spec: { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: wo, fibTrendLine: ko, fillBackground: !0, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (t, e, { h: n, coords: o, selected: i }) => ic(t, e, i, n, t.style, o),
    hit: $(dc)
  },
  "fib-time-zone": {
    spec: { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Mo, fillBackground: !1, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (t, e, { h: n, selected: o }) => rc(e, o, n, t.style),
    hit: $(pc)
  },
  "fib-circles": {
    spec: { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: J, width: 2, levels: Ao, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => lc(t, e, n, t.style),
    hit: $(xc)
  },
  "fib-speed-resistance-fan": {
    spec: { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Mn, vLevels: Mn, fillBackground: !0, transparency: 80, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, reverse: !1, fanGrid: Qi } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => sc(t, e, r, n, o, t.style, i),
    hit: $(yc)
  },
  "fib-speed-resistance-arcs": {
    spec: { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Lo, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => cc(e, n, t.style),
    hit: $(gc)
  },
  "fib-spiral": {
    spec: { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: rt, width: 2 } },
    scene: (t, e, { w: n, h: o, selected: i }) => ac(e, i, n, o, t.style),
    hit: (t, e, n) => Sn(tr(e[0], e[1], !!t.style.counterclockwise), e, n, O(t.style))
  },
  "fib-wedge": {
    spec: { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: bo, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => hc(e, n, t.style),
    hit: $(mc)
  }
};
function Xr(t, e, n) {
  var w;
  const o = t.style, [i, r] = e, l = Math.min(i.x, r.x), s = Math.max(i.x, r.x), c = Math.min(i.y, r.y), a = Math.max(i.y, r.y), h = o.levels ?? Tn, f = o.vLevels ?? Tn, [u, p] = t.points, d = !!o.reverse, x = (k) => {
    const v = d ? p.price : u.price, M = d ? u.price - p.price : p.price - u.price;
    return (n == null ? void 0 : n.priceToY(v + k * M)) ?? (d ? r.y + k * (i.y - r.y) : i.y + k * (r.y - i.y));
  }, y = (n == null ? void 0 : n.timeToBarIndex(u.time)) ?? null, g = (n == null ? void 0 : n.timeToBarIndex(p.time)) ?? null, m = (k) => {
    if (n && y != null && g != null) {
      const v = d ? g : y, M = d ? y - g : g - y, L = n.barIndexToTime(Math.round(v + k * M)), A = L != null ? n.timeToX(L) : null;
      if (A != null) return A;
    }
    return d ? r.x + k * (i.x - r.x) : i.x + k * (r.x - i.x);
  }, b = [];
  if ((w = o.fans) != null && w.visible)
    for (let k = 0; k < h.length; k++) {
      const v = m(h[k].coeff);
      b.push([{ x: l, y: a }, { x: v, y: c }], [{ x: s, y: a }, { x: v, y: c }], [{ x: l, y: c }, { x: v, y: a }], [{ x: s, y: c }, { x: v, y: a }]);
      const M = f[k];
      if (!M) continue;
      const L = x(M.coeff);
      b.push([{ x: l, y: a }, { x: s, y: L }], [{ x: s, y: a }, { x: l, y: L }], [{ x: l, y: c }, { x: s, y: L }], [{ x: s, y: c }, { x: l, y: L }]);
    }
  return {
    left: l,
    right: s,
    top: c,
    bottom: a,
    h: h.filter((k) => k.visible).map((k) => ({ ...k, y: x(k.coeff) })),
    v: f.filter((k) => k.visible).map((k) => ({ ...k, x: m(k.coeff) })),
    fanLines: b
  };
}
function jr(t, e, n) {
  const o = e.x - t.x || 1, i = e.y - t.y;
  return { x: o * n, y: i };
}
function qr(t, e) {
  const [n, o] = e;
  if (!n || !o) return null;
  if (t.kind === "gann-square-fixed") {
    const l = o.x - n.x, s = o.y - n.y, c = Math.hypot(l, s);
    if (c < 1e-9) return null;
    const a = { x: n.x + 5 * c * (l < 0 ? -1 : 1), y: n.y + 5 * c * (s < 0 ? -1 : 1) };
    return { start: n, end: a, dx: a.x - n.x, dy: a.y - n.y };
  }
  const [i, r] = t.style.reverse ? [o, n] : [n, o];
  return { start: i, end: r, dx: r.x - i.x, dy: r.y - i.y };
}
function Zr(t, e) {
  return e.map((n, o) => ({ l: n, t: o / 5 })).filter((n) => n.l.visible).map(({ l: n, t: o }) => ({ color: n.color, width: n.width, x: t.start.x + o * t.dx, y: t.start.y + o * t.dy }));
}
function Kr(t, e) {
  return e.filter((n) => n.visible).map((n) => {
    const o = n.x > n.y ? { x: t.end.x, y: t.start.y + n.y / n.x * t.dy } : { x: t.start.x + n.x / n.y * t.dx, y: t.end.y };
    return { color: n.color, width: n.width, from: t.start, to: o };
  });
}
function Qr(t, e) {
  const n = t.dx !== 0 ? t.dy / t.dx : 0, o = (l, s) => n !== 0 ? Math.hypot(l, s / n) : Math.abs(l);
  let i = 0;
  const r = [];
  for (const l of e) {
    if (!l.visible) continue;
    const s = o(l.x / 5 * t.dx, l.y / 5 * t.dy);
    r.push({ color: l.color, width: l.width, r: s, prev: i }), i = s;
  }
  return r;
}
function bc(t, e, n) {
  const o = t.dx < 0 ? -1 : 1, i = t.dy < 0 ? -1 : 1, r = t.dx !== 0 ? Math.abs(t.dy / t.dx) : 1, l = o * i > 0 ? 1 : 0, { x: s, y: c } = t.start, a = `M ${s + o * e} ${c} A ${e} ${e * r} 0 0 ${l} ${s} ${c + i * e * r}`, h = n > 0 ? `L ${s} ${c + i * n * r} A ${n} ${n * r} 0 0 ${1 - l} ${s + o * n} ${c}` : `L ${s} ${c}`, f = `M ${s + o * n} ${c} L ${s + o * e} ${c} A ${e} ${e * r} 0 0 ${l} ${s} ${c + i * e * r} ${h} Z`;
  return { stroke: a, fill: f };
}
function Jr(t) {
  return {
    left: Math.min(t.start.x, t.end.x),
    top: Math.min(t.start.y, t.end.y),
    right: Math.max(t.start.x, t.end.x),
    bottom: Math.max(t.start.y, t.end.y)
  };
}
function tl(t, e) {
  const [n, o, i] = e, r = { x: (o.x + i.x) / 2, y: (o.y + i.y) / 2 }, l = { x: (i.x - o.x) / 2, y: (i.y - o.y) / 2 };
  let s = n, c;
  if (t === "schiff-pitchfork")
    s = { x: n.x, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (t === "modified-schiff-pitchfork")
    s = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (t === "inside-pitchfork") {
    const a = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 };
    s = r, c = { x: i.x - a.x, y: i.y - a.y };
  } else
    c = { x: r.x - s.x, y: r.y - s.y };
  return Math.hypot(c.x, c.y) < 1e-6 ? null : { pivot: s, dir: c, t1: o, t2: i, mid: r, half: l };
}
function ke(t, e, n) {
  if (e.x <= 0) return t;
  const o = (n - t.x) / e.x;
  return { x: n, y: t.y + e.y * o };
}
const Ke = (t, e) => t ? [{ t: "anchors", pts: e }] : [];
function di(t, e, n, o, i) {
  var m;
  const r = qr(t, e);
  if (!r) return Ke(n, e);
  const l = o.gannLevels ?? vn, s = Zr(r, l), c = Kr(r, o.gannFans ?? Ln), a = Qr(r, o.gannArcs ?? An), h = Jr(r), f = o.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)), u = (() => {
    if (t.kind !== "gann-square" || o.showLabels === !1 || !i) return [];
    const [b, w] = t.points, k = i.timeToBarIndex(b.time), v = i.timeToBarIndex(w.time);
    if (k == null || v == null) return [];
    const M = o.reverse ? -1 : 1, L = (w.price - b.price) * M, A = (v - k) * M, C = Math.max(0, Math.min(8, Math.round(-Math.log10(i.pipSize())))), T = o.labelFontSize ?? 12, E = (R, U, q, Ct, Yt, Mt) => K({ x: R, y: U, text: q, fs: T, bold: o.bold, italic: o.italic, horz: Ct, vert: Yt, offsetX: 10, offsetY: Mt }), W = Se(L, C), H = X(i, { id: "price", text: W, price: L, digits: C }), F = it(A), I = X(i, { id: "bars-range", text: F, bars: A }), B = [
      E(r.start.x, r.end.y, H, A > 0 ? "right" : "left", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10),
      E(r.end.x, r.start.y, I, A > 0 ? "left" : "right", L > 0 ? "top" : "bottom", L > 0 ? 10 : 8)
    ];
    if (A !== 0) {
      const R = Math.abs(L / A), U = it(Number(R.toFixed(7))), q = X(i, { id: "gann-ratio", text: U, ratio: R });
      B.push(E(r.end.x, r.end.y, q, A > 0 ? "left" : "right", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10));
    }
    return B;
  })(), p = ((m = l[l.length - 1]) == null ? void 0 : m.color) ?? "#808080", d = h.right - h.left, x = h.bottom - h.top, y = [
    { t: "clipRect", name: "box", x: h.left, y: h.top, w: d, h: x, idPrefix: "gann-clip-" },
    { t: "rect", x: h.left, y: h.top, w: d, h: x, fill: "transparent" }
  ];
  for (const b of s)
    y.push({ t: "line", a: { x: b.x, y: r.start.y }, b: { x: b.x, y: r.end.y }, stroke: b.color, strokeWidth: b.width, inert: !0 }), y.push({ t: "line", a: { x: r.start.x, y: b.y }, b: { x: r.end.x, y: b.y }, stroke: b.color, strokeWidth: b.width, inert: !0 });
  for (const b of c) y.push({ t: "line", a: b.from, b: b.to, stroke: b.color, strokeWidth: b.width, cap: "round", inert: !0 });
  const g = [];
  for (const b of a) {
    const w = bc(r, b.r, b.prev);
    f > 0 && g.push({ t: "path", d: w.fill, fill: b.color, fillOpacity: f, stroke: "none" }), g.push({ t: "path", d: w.stroke, fill: "none", stroke: b.color, strokeWidth: b.width });
  }
  y.push({ t: "group", clip: "box", inert: !0, items: g });
  for (const b of u) y.push(j(b, p, o.bold, o.italic));
  return y.push(...Ke(n, e)), y;
}
function wc(t, e, n, o, i) {
  const [r, l] = t, s = (n + o) * 2, c = l.x - r.x, a = l.y - r.y, h = (i.levels ?? mo).map((g, m) => ({ ...g, index: m + 1 })).filter((g) => g.visible), f = et(i), u = (g) => g > 1 ? { x: l.x, y: r.y + a / g } : { x: r.x + c * g, y: l.y }, p = (g) => {
    const m = jr(r, l, g), b = Math.hypot(m.x, m.y) || 1;
    return { x: r.x + m.x / b * s, y: r.y + m.y / b * s };
  }, d = [];
  h.forEach((g, m) => {
    g.index < 4 && m < h.length - 1 ? d.push({ from: g.coeff, to: h[m + 1].coeff, color: g.color }) : g.index > 4 && m > 0 && d.push({ from: g.coeff, to: h[m - 1].coeff, color: g.color });
  });
  const x = 12 / 3, y = [{ t: "hit", a: r, b: l, width: 12 }];
  for (const g of h) y.push({ t: "hit", a: r, b: p(g.coeff), width: 12 });
  if (f > 0) for (const g of d) y.push({ t: "polygon", pts: [r, p(g.from), p(g.to)], fill: g.color, fillOpacity: f, stroke: "none", inert: !0 });
  for (const g of h) {
    const m = p(g.coeff), b = u(g.coeff);
    y.push({ t: "line", a: r, b: m, stroke: g.color, strokeWidth: kt(g, i), dash: Ot(g, i) }), i.showLabels !== !1 && y.push({ t: "text", x: b.x + x, y: b.y, text: g.label ?? jt(g.coeff), size: 12, fill: g.color, anchor: "start", baseline: "central", inert: !0 });
  }
  return y.push(...Ke(e, t)), y;
}
function kc(t, e, n, o, i) {
  const { left: r, right: l, top: s, bottom: c, h: a, v: h, fanLines: f } = Xr(t, e, i), u = xt(e[0], e[1]), p = z(o), d = o.fillBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)) : 0, x = o.fillVertBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.vertTransparency ?? 80)) / 100)) : 0, y = o.fans ?? { color: "#9C9C9C" }, g = (b, w, k, v, M, L, A, C) => j(K({ x: b, y: w, text: k, fs: 12, horz: M, vert: L, offsetX: A, offsetY: C }), v), m = [{ t: "rect", x: r, y: s, w: Math.max(1, l - r), h: Math.max(1, c - s), fill: "transparent" }];
  a.forEach((b, w) => {
    w > 0 && d > 0 && m.push({ t: "rect", x: r, y: Math.min(b.y, a[w - 1].y), w: l - r, h: Math.abs(b.y - a[w - 1].y), fill: b.color, fillOpacity: d, inert: !0 }), m.push({ t: "line", a: { x: r, y: b.y }, b: { x: l, y: b.y }, stroke: b.color, strokeWidth: o.width, dash: p }), o.showLeftLabels !== !1 && m.push(g(r, b.y, jt(b.coeff), b.color, "right", "middle", 5, 0)), o.showRightLabels !== !1 && m.push(g(l, b.y, jt(b.coeff), b.color, "left", "middle", 5, 0));
  }), h.forEach((b, w) => {
    w > 0 && x > 0 && m.push({ t: "rect", x: Math.min(b.x, h[w - 1].x), y: s, w: Math.abs(b.x - h[w - 1].x), h: c - s, fill: b.color, fillOpacity: x, inert: !0 }), m.push({ t: "line", a: { x: b.x, y: s }, b: { x: b.x, y: c }, stroke: b.color, strokeWidth: o.width, dash: p }), o.showTopLabels !== !1 && m.push(g(b.x, s, jt(b.coeff), b.color, "center", "bottom", 0, 3)), o.showBottomLabels !== !1 && m.push(g(b.x, c, jt(b.coeff), b.color, "center", "top", 0, 5));
  });
  for (const [b, w] of f) m.push({ t: "line", a: b, b: w, stroke: y.color, strokeWidth: o.width, dash: p, inert: !0 });
  return m.push(...Ke(n, u)), m;
}
function an(t, e, n, o, i) {
  const r = tl(t, e);
  if (!r) return [];
  const l = ke(r.pivot, r.dir, o), s = Math.hypot(r.dir.x, r.dir.y) || 1, c = (g) => i.extendLines ? { x: g.x - r.dir.x / s * o * 4, y: g.y - r.dir.y / s * o * 4 } : g, a = z(i), h = lt(i, _t), f = et(i), u = (g, m) => ({ x: r.mid.x + r.half.x * g * m, y: r.mid.y + r.half.y * g * m }), p = [];
  let d = 0;
  for (const g of h)
    p.push({ from: d, to: g.coeff, color: g.color }), d = g.coeff;
  const x = [1, -1], y = [{ t: "hit", a: r.pivot, b: l, width: 12 }];
  for (const g of x) for (const m of h) {
    const b = u(m.coeff, g);
    y.push({ t: "hit", a: b, b: ke(b, r.dir, o), width: 12 });
  }
  if (f > 0)
    for (const g of x) for (const m of p) {
      const b = u(m.from, g), w = u(m.to, g);
      y.push({ t: "polygon", pts: [c(b), ke(b, r.dir, o), ke(w, r.dir, o), c(w)], fill: m.color, fillOpacity: f, stroke: "none", inert: !0 });
    }
  y.push({ t: "line", a: e[1], b: e[2], stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" }), y.push({ t: "line", a: c(r.pivot), b: l, stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" });
  for (const g of x) for (const m of h)
    y.push({ t: "line", a: c(u(m.coeff, g)), b: ke(u(m.coeff, g), r.dir, o), stroke: m.color, strokeWidth: kt(m, i), dash: Ot(m, i), cap: "round" });
  return y.push(...Ke(n, e)), y;
}
function _o(t, e, n) {
  const o = Math.hypot(e.x, e.y) || 1;
  return { x: t.x + e.x / o * n, y: t.y + e.y / o * n };
}
const el = (t, e, n) => n.flatMap((o) => [1, -1].map((i) => ({ x: t.x + e.x * o * i, y: t.y + e.y * o * i })));
function hn(t, e, n, { w: o, h: i }) {
  const r = tl(t.kind, e);
  if (!r) return null;
  const l = t.style, s = lt(l, _t).map((f) => f.coeff), c = (f) => [l.extendLines ? _o(f, r.dir, -(o + i) * 2) : f, ke(f, r.dir, o)], a = [c(r.pivot), [e[1], e[2]], ...el(r.mid, r.half, s).map(c)];
  if (G(a, n, V())) return P;
  if (l.fillBackground === !1 || !s.length) return null;
  const h = s[s.length - 1];
  return Co(n, r.mid, { x: r.mid.x + r.dir.x, y: r.mid.y + r.dir.y }, r.half, -h, h, !!l.extendLines, !0) ? st() : null;
}
function Mc(t, e, n, { w: o }) {
  const [i, r, l] = e;
  if (!l) return null;
  const s = { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, c = { x: (l.x - r.x) / 2, y: (l.y - r.y) / 2 }, h = [...[s, ...el(s, c, lt(t.style, _t).map((f) => f.coeff))].map((f) => [i, _o(i, { x: f.x - i.x, y: f.y - i.y }, o * 4)]), [r, l]];
  return G(h, n, V()) ? P : null;
}
function vc(t, e, n, { w: o, h: i }) {
  const [r, l] = e, s = lt(t.style, mo).map((c) => [r, _o(r, jr(r, l, c.coeff), (o + i) * 2)]);
  return G(s, n, V()) ? P : null;
}
function Lc(t, e, n, { coords: o }) {
  const i = t.style, r = Xr(t, e, o), l = O(i), s = r.h.map((a) => a.y), c = r.v.map((a) => a.x);
  return s.some((a) => Qt(n, a, r.left, r.right, l)) || c.some((a) => Te(n, a, r.top, r.bottom, l)) || G(r.fanLines, n, l) ? P : i.fillBackground !== !1 && s.length >= 2 && qe(n, r.left, Math.min(...s), r.right, Math.max(...s)) || i.fillVertBackground !== !1 && c.length >= 2 && qe(n, Math.min(...c), r.top, Math.max(...c), r.bottom) ? st() : null;
}
function xi(t, e, n) {
  const o = qr(t, e);
  if (!o) return null;
  const i = t.style, { start: r, end: l } = o;
  for (const d of Zr(o, i.gannLevels ?? vn)) {
    const x = Xt(i, d.width);
    if (Te(n, d.x, r.y, l.y, x) || Qt(n, d.y, r.x, l.x, x)) return P;
  }
  if (Kr(o, i.gannFans ?? Ln).some((d) => G([[d.from, d.to]], n, Xt(i, d.width)))) return P;
  const s = Jr(o), c = (d) => n.x >= s.left - d && n.x <= s.right + d && n.y >= s.top - d && n.y <= s.bottom + d, a = o.dx !== 0 ? Math.abs(o.dy / o.dx) : 1, h = n.x - r.x, f = n.y - r.y, u = Qr(o, i.gannArcs ?? An);
  if (u.some((d) => c(Xt(i, d.width)) && lr(h, f, d.r, d.r * a, Xt(i, d.width)))) return P;
  if (!wt(t) || !u.length || !c(0)) return null;
  const p = Math.max(...u.map((d) => d.r));
  return p > 0 && p * a > 0 && (h / p) ** 2 + (f / (p * a)) ** 2 <= 1 ? st() : null;
}
const Et = {
  pitchfan: {
    spec: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: hs, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, selected: o }) => fc(e, o, n, t.style),
    hit: $(Mc)
  },
  pitchfork: {
    spec: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: _t, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, selected: o }) => an(t.kind, e, o, n, t.style),
    hit: $(hn)
  },
  "schiff-pitchfork": {
    spec: { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: _t, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, selected: o }) => an(t.kind, e, o, n, t.style),
    hit: $(hn)
  },
  "modified-schiff-pitchfork": {
    spec: { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: _t, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, selected: o }) => an(t.kind, e, o, n, t.style),
    hit: $(hn)
  },
  "inside-pitchfork": {
    spec: { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: _t, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, selected: o }) => an(t.kind, e, o, n, t.style),
    hit: $(hn)
  },
  "gann-fan": {
    spec: { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: mo, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, h: o, selected: i }) => wc(e, i, n, o, t.style),
    hit: $(vc)
  },
  "gann-box": {
    // Factory: price and time levels alike, all four label sides on, both
    // backgrounds on at 80, angles off (#9C9C9C).
    spec: { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: !0, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: Tn, vLevels: Tn, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, fillBackground: !0, transparency: 80, fillVertBackground: !0, vertTransparency: 80, fans: { visible: !1, color: "#9C9C9C" }, reverse: !1 } },
    scene: (t, e, { coords: n, selected: o }) => kc(t, e, o, t.style, n),
    hit: Zs(Lc)
  },
  "gann-square-fixed": {
    spec: { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: vn, gannFans: Ln, gannArcs: An, fillBackground: !0, transparency: 80, reverse: !1 } },
    scene: (t, e, { coords: n, selected: o }) => di(t, e, o, t.style, n),
    hit: $(xi)
  },
  "gann-square": {
    spec: { kind: "gann-square", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: vn, gannFans: Ln, gannArcs: An, fillBackground: !0, transparency: 80, reverse: !1, showLabels: !0, labelFontSize: 12 } },
    scene: (t, e, { coords: n, selected: o }) => di(t, e, o, t.style, n),
    hit: $(xi)
  }
}, Ve = { left: !1, right: !1 }, nl = (t, e) => e ? void 0 : Bn(t), We = { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom" };
function He(t, e = Ve, n = nl, o = (i) => i) {
  return {
    spec: { pointCount: 2, preview: "line", isBbox: !1, ...t },
    scene: (i, r, l) => vs(i, r, l, e, n, o(i.style)),
    hit: (i, r, l, s) => vr(i, r, l, s, e)
  };
}
function Ac(t, e, { w: n, h: o, coords: i, selected: r, hovered: l }) {
  const s = t.style, c = r || l, [a, h] = e, f = h.x - a.x, u = h.y - a.y, p = s.angle ?? Math.atan2(-u, f) * 180 / Math.PI, d = p * Math.PI / 180, x = ys, y = { x: a.x + x * Math.cos(d), y: a.y - x * Math.sin(d) }, g = `M ${a.x} ${a.y} L ${a.x + x} ${a.y} A ${x} ${x} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 0 : 1} ${y.x} ${y.y}`, m = s.fontSize ?? 12, b = ue(a, h, s, Ve, n, o);
  return [
    { t: "hit", a, b: h, width: 12 },
    En(b, s, Bn(s)),
    ...s.showMiddlePoint && c ? [{ t: "anchors", pts: [{ x: (a.x + h.x) / 2, y: (a.y + h.y) / 2 }] }] : [],
    { t: "path", d: g, fill: "none", stroke: s.color, strokeWidth: 1, dash: "1 2", inert: !0 },
    {
      t: "text",
      x: a.x + x + 5 + m / 3,
      y: a.y,
      text: `${it(Math.round(p * 100) / 100)}º`,
      size: m,
      anchor: "start",
      baseline: "central",
      weight: s.bold ? 700 : 400,
      fontStyle: s.italic ? "italic" : "normal",
      fill: s.color,
      inert: !0
    },
    // Price / bars stats (factory off) at the second point (`statsPosition`
    // 2), on hover / selection / always.
    ...kr(a, h, br(t, a, h, s, i, !1), s.statsPosition ?? 2, c || !!s.showStats, n, o),
    ...r ? [{ t: "anchors", pts: e }] : []
  ];
}
const re = {
  "trend-line": He({ kind: "trend-line", hotkey: "Alt + T", defaults: We }),
  // The extension is in the defaults and in the tool: a saved drawing without the flags is extended too.
  ray: He({ kind: "ray", defaults: { ...We, extendRight: !0 } }, { left: !1, right: !0 }, () => {
  }),
  "extended-line": He({ kind: "extended-line", defaults: { ...We, extendLeft: !0, extendRight: !0 } }, { left: !0, right: !0 }, () => {
  }),
  // The trend line whose identity is the stats box, every row on.
  "info-line": He({
    kind: "info-line",
    defaults: {
      ...We,
      showStats: !0,
      showPriceRange: !0,
      showPercentPriceRange: !0,
      showPipsPriceRange: !0,
      showBarsRange: !0,
      showDateTimeRange: !0,
      showDistance: !0,
      showAngle: !0
    }
  }, Ve, () => "round"),
  // The trend line with an arrow on its second point; saves from before the line-end rows keep that arrow.
  arrow: He(
    { kind: "arrow", defaults: { ...We, leftEnd: 0, rightEnd: 1 } },
    Ve,
    nl,
    (t) => ({ ...t, leftEnd: t.leftEnd ?? 0, rightEnd: t.rightEnd ?? 1 })
  ),
  "trend-angle": {
    spec: { kind: "trend-angle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fontSize: 12 } },
    scene: Ac,
    hit: (t, e, n, o) => vr(t, e, n, o, Ve)
  }
};
function Tc(t, e) {
  const n = t[0];
  return Math.hypot(n.x - e.x, n.y - e.y) <= he() ? { hit: "handle", handleIndex: 0 } : Math.abs(e.x - n.x) <= ti + V() && Math.abs(e.y - n.y) <= ti + V() ? { hit: "body" } : null;
}
const Sc = {
  "arrow-mark-up": "up",
  "arrow-mark-down": "down",
  "arrow-mark-left": "left",
  "arrow-mark-right": "right"
}, Cc = (t) => Sc[t], fn = 22, Vt = 19.5 / 2;
function Pc(t, e) {
  switch (t) {
    case "up":
      return { left: e.x - Vt, top: e.y, right: e.x + Vt, bottom: e.y + fn };
    case "down":
      return { left: e.x - Vt, top: e.y - fn, right: e.x + Vt, bottom: e.y };
    case "left":
      return { left: e.x, top: e.y - Vt, right: e.x + fn, bottom: e.y + Vt };
    case "right":
      return { left: e.x - fn, top: e.y - Vt, right: e.x, bottom: e.y + Vt };
  }
}
let _e = null;
function Bc(t, e) {
  return _e || (_e = document.createElement("canvas").getContext("2d")), _e ? (_e.font = e, _e.measureText(t).width) : t.length * 8;
}
function ol(t, e) {
  const n = t.text ?? "", o = Cc(t.kind);
  if (n === "" || !o) return null;
  const i = t.style, r = i.fontSize ?? 14, l = r / 3, s = Math.ceil(r), c = n.split(`
`), a = `${i.italic ? "italic " : ""}${i.bold ? "bold " : ""}${r}px ${getComputedStyle(document.body).fontFamily}`;
  let h = Math.round(Math.max(...c.map((p) => Bc(p, a))) + 2 * l);
  h % 2 && (h += 1);
  const f = c.length * s + 2 * l;
  if (o === "left" || o === "right")
    return { left: o === "left" ? e.x + 26 : e.x - 26 - h, top: e.y - f / 2, width: h, height: f, lines: c, lineH: s, pad: l };
  const u = o === "up" ? e.y + 20 : e.y - 20 - f;
  return { left: e.x - h / 2, top: u, width: h, height: f, lines: c, lineH: s, pad: l };
}
const Ec = ["bars", "oc", "line", "line-open", "line-high", "line-low", "line-hl2"];
function yi(t, e) {
  const [n, o, i, r] = t;
  switch (e) {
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
function gi(t, e, n, o) {
  const [i, r, l, s] = t;
  if (e === "line-hl2") return (r + l) / 2;
  const c = n !== o;
  switch (e) {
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
function il(t, e, n) {
  var W;
  if (t.kind !== "bar-pattern" || !n) return null;
  const o = ((W = t.pattern) == null ? void 0 : W.bars) ?? [];
  if (o.length === 0 || e.length < 2) return null;
  const i = t.style, [r, l] = e, s = Ec.includes(i.patternMode ?? "") ? i.patternMode : "bars";
  let c = o;
  if (i.mirrored) {
    let H = 1 / 0, F = -1 / 0;
    for (const I of c)
      H = Math.min(H, I[2], I[1]), F = Math.max(F, I[1], I[2]);
    if (H < F) {
      const I = (H + F) / 2, B = (R) => I - (R - I);
      c = c.map(([R, U, q, Ct]) => [B(R), B(U), B(q), B(Ct)]);
    }
  }
  i.flipped && (c = [...c].reverse());
  const a = !!i.mirrored != !!i.flipped, h = a ? t.points[1].price : t.points[0].price, f = a ? t.points[0].price : t.points[1].price, u = n.priceToY(h), p = n.priceToY(f), d = gi(c[0], s, !0, !!i.flipped), x = gi(c[c.length - 1], s, !1, !!i.flipped), y = n.priceToY(d), g = n.priceToY(x);
  if (u == null || p == null || y == null || g == null) return null;
  const m = g !== y ? +((p - u) / (g - y)).toFixed(8) : 1, b = (H) => (n.priceToY(H) ?? 0) * m, w = n.timeToBarIndex(t.points[0].time), k = n.timeToBarIndex(t.points[1].time), M = w == null || k == null || w <= k ? { x: r.x, y: u } : { x: l.x, y: p }, L = c.length, A = L > 1 ? Math.abs(r.x - l.x) / (L - 1) : 0, C = M.y - b(d), T = c.map((H, F) => Math.round(M.x + F * A + 0.5)), E = s !== "bars" && s !== "oc";
  return E ? { lineMode: E, bars: [], line: c.map((H, F) => ({ x: T[F], y: Math.round(b(yi(H, s)[0])) + C })) } : {
    lineMode: E,
    line: [],
    bars: c.map((H, F) => {
      const [I, B] = yi(H, s), R = Math.round(b(I)) + C, U = Math.round(b(B)) + C;
      return { x: T[F], top: Math.min(R, U), bottom: Math.max(R, U) };
    })
  };
}
const rl = (t, e) => X(t, { id: "caption", text: e }), Ic = "Add text", $c = {
  text: "Text",
  note: "Add text",
  pin: "Note",
  comment: "Comment",
  "price-note": "Price note",
  signpost: "Signpost",
  callout: "Callout"
};
function Rc(t, e) {
  const n = !!(t.text && t.text.length > 0);
  return { txt: n ? t.text : rl(e, $c[t.kind] ?? "Text"), faint: !n };
}
function ll(t, e, n, o, i) {
  const { txt: r, faint: l } = Rc(t, i), s = e.fontSize ?? 14, c = Jt(r, s, !1, !1) + 16, a = s + 12, h = Math.round(180 * Math.atan2(o.y - n.y, o.x - n.x) / Math.PI);
  let f = o.x, u = o.y - a / 2;
  return h >= -135 && h <= -45 ? (f = o.x - c / 2, u = o.y - a) : h > -45 && h < 45 ? f = o.x : h >= 45 && h <= 135 ? (f = o.x - c / 2, u = o.y) : f = o.x - c, { txt: r, faint: l, fs: s, box: { left: f, top: u, width: c, height: a } };
}
function Wt(t, e) {
  return t.text ? { text: t.text, faint: !1 } : { text: rl(e, Ic), faint: !0 };
}
function sl(t, e, n) {
  const o = t.style, i = o.fontSize ?? 14, r = i / 6;
  return K({
    x: e.x,
    y: e.y,
    text: Wt(t, n).text,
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
function cl(t, e, n) {
  const i = t.style.fontSize ?? 16, r = Math.round(i / 1.3), l = K({ x: e.x, y: e.y, text: Wt(t, n).text, fs: i, vert: "bottom", horz: "left", padV: r, padH: 12 }), s = Math.min(l.box.width, i + 2 * r) / 2;
  return { l, r: s };
}
function zc(t, e, n, o, [i, r, l, s]) {
  return `M ${t + i} ${e} H ${t + n - r} A ${r} ${r} 0 0 1 ${t + n} ${e + r} V ${e + o - l} A ${l} ${l} 0 0 1 ${t + n - l} ${e + o} H ${t + s} A ${s} ${s} 0 0 1 ${t} ${e + o - s} V ${e + i} A ${i} ${i} 0 0 1 ${t + i} ${e} Z`;
}
const Dc = "m12 30 .88-.77C20.25 22.73 24 17.07 24 12.09 24 5.04 18.54 0 12 0S0 5.04 0 12.1c0 4.97 3.75 10.64 11.12 17.13L12 30Zm0-13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z";
function al(t, e, n, o) {
  const i = t.style, r = i.fontSize ?? 14, l = Math.min(236, n), s = Fn(Wt(t, o).text, r, !!i.bold, !!i.italic, l - 24);
  let c = s.length * r + 24;
  s.length > 1 && (c += 5 * (s.length - 1));
  let a = Math.round(e.x - l / 2), h = Math.round(e.y - 30 - c - 13);
  const f = e.x < 24 || e.x + 24 > n;
  let u = f ? null : "top";
  return h < 10 ? h = e.y + 13 : f || (u = "bottom"), a < 10 ? a = 10 : a + l + 10 > n && (a = n - l - 10), { fs: r, width: l, height: c, left: a, top: h, lines: s, caret: u, marker: { left: e.x - 12, top: e.y - 30, right: e.x + 12, bottom: e.y } };
}
function mi(t, e) {
  const { left: n, top: o, width: i, height: r, caret: l } = t, s = 4, c = e - 6, a = e + 6;
  let h = `M ${n} ${o + s} A ${s} ${s} 0 0 1 ${n + s} ${o}`;
  return l === "top" && (h += ` L ${c} ${o} L ${e} ${o - 10} L ${a} ${o}`), h += ` L ${n + i - s} ${o} A ${s} ${s} 0 0 1 ${n + i} ${o + s} L ${n + i} ${o + r - s} A ${s} ${s} 0 0 1 ${n + i - s} ${o + r}`, l === "bottom" && (h += ` L ${a} ${o + r} L ${e} ${o + r + 10} L ${c} ${o + r}`), h += ` L ${n + s} ${o + r} A ${s} ${s} 0 0 1 ${n} ${o + r - s} Z`, h;
}
function Oc(t) {
  const e = (t == null ? void 0 : t.pipSize()) ?? 0.01;
  return Math.max(0, Math.min(8, Math.round(-Math.log10(e))));
}
function hl(t, e) {
  const n = Oc(e), o = fe(t, n);
  return X(e, { id: "price", text: o, price: t, digits: n });
}
function fl(t, e, n) {
  const o = Jt(t, n, !0, !1) + 20, i = n + 10, r = e.x + 9, l = e.y - (i + 15);
  return { x: r, y: l, w: o, h: i, fs: n };
}
function Wc(t) {
  const { x: e, y: n, w: o, h: i } = t, r = 3;
  return `M ${e + 12} ${n + i} L ${e - 9} ${n + i + 15} L ${e + 5} ${n + i} L ${e + r} ${n + i} A ${r} ${r} 0 0 1 ${e} ${n + i - r} L ${e} ${n + r} A ${r} ${r} 0 0 1 ${e + r} ${n} L ${e + o - r} ${n} A ${r} ${r} 0 0 1 ${e + o} ${n + r} L ${e + o} ${n + i - r} A ${r} ${r} 0 0 1 ${e + o - r} ${n + i} Z`;
}
function ul(t, e, n) {
  const o = t.style, i = o.fontSize ?? 14, r = o.wordWrap ? o.wordWrapWidth ?? 200 : void 0, l = Fn(Wt(t, n).text, i, !!o.bold, !!o.italic, r), s = r ?? Math.max(0, ...l.map((p) => Jt(p, i, !!o.bold, !!o.italic))), c = i * l.length, a = s + 20, h = c + 20, f = e.x - a / 2, u = e.y - h / 2;
  return { fs: i, lines: l, textW: s, textH: c, x: f, y: u, w: a, h, wrap: r };
}
function Hc(t, e, n) {
  const { x: o, y: i, w: r, h: l, textW: s, textH: c } = t, a = e.x - o, h = e.y - i, f = n.x - o, u = n.y - i;
  let p = 0;
  e.x > o + r ? p = 20 : e.x > o && (p = 10), e.y > i + l ? p += 2 : e.y > i && (p += 1);
  const d = s + 4 > 16, x = c + 4 > 16, y = (b, w) => `${o + b} ${i + w}`, g = (b, w) => `A 8 8 0 0 1 ${y(b, w)}`;
  let m = `M ${y(8, 0)}`;
  return p === 10 ? m += d ? ` L ${y(f - 8, 0)} L ${y(a, h)} L ${y(f + 8, 0)} L ${y(r - 8, 0)}` : ` L ${y(a, h)} L ${y(r - 8, 0)}` : m += ` L ${y(r - 8, 0)}`, m += p === 20 ? ` L ${y(a, h)} L ${y(r, 8)}` : ` ${g(r, 8)}`, p === 21 ? m += x ? ` L ${y(r, u - 8)} L ${y(a, h)} L ${y(r, u + 8)} L ${y(r, l - 8)}` : ` L ${y(a, h)} L ${y(r, l - 8)}` : m += ` L ${y(r, l - 8)}`, m += p === 22 ? ` L ${y(a, h)} L ${y(r - 8, l)}` : ` ${g(r - 8, l)}`, p === 12 ? m += d ? ` L ${y(f + 8, l)} L ${y(a, h)} L ${y(f - 8, l)} L ${y(8, l)}` : ` L ${y(a, h)} L ${y(8, l)}` : m += ` L ${y(8, l)}`, m += p === 2 ? ` L ${y(a, h)} L ${y(0, l - 8)}` : ` ${g(0, l - 8)}`, p === 1 ? m += x ? ` L ${y(0, u + 8)} L ${y(a, h)} L ${y(0, u - 8)} L ${y(0, 8)}` : ` L ${y(a, h)} L ${y(0, 8)}` : m += ` L ${y(0, 8)}`, m += p === 0 ? ` L ${y(a, h)} L ${y(8, 0)}` : ` ${g(8, 0)}`, m + " Z";
}
function _c(t) {
  const e = t.replace("#", ""), n = e.length === 3 ? e.split("").map((o) => o + o).join("") : e;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}
function bt(t) {
  if (/^rgba?\(/.test(t)) {
    const e = t.match(/[\d.]+/g);
    if (e && e.length >= 3)
      return { hex: ("#" + e.slice(0, 3).map((o) => Number(o).toString(16).padStart(2, "0")).join("")).toUpperCase(), opacity: e[3] != null ? Math.round(Number(e[3]) * 100) : 100 };
  }
  return { hex: (t || "#000000").toUpperCase(), opacity: 100 };
}
function Ft(t, e) {
  if (e >= 100) return t;
  const [n, o, i] = _c(t);
  return `rgba(${n}, ${o}, ${i}, ${(e / 100).toFixed(2)})`;
}
function Nc(t) {
  let e = 0, n = 0, o = 0;
  const i = t.match(/^#([0-9a-f]{6})/i);
  if (i) {
    const r = parseInt(i[1], 16);
    e = r >> 16, n = r >> 8 & 255, o = r & 255;
  } else {
    const r = t.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
    r && (e = +r[1], n = +r[2], o = +r[3]);
  }
  return 0.199 * e + 0.687 * n + 0.114 * o >= 150 ? "#000000" : "#ffffff";
}
function Fc(t) {
  return t < 92 ? 18 : Math.min(Math.max(t * 0.25, 18), 106, t * 0.9);
}
function Yc(t, e, n) {
  const [o, i] = t, r = Math.hypot(i.x - o.x, i.y - o.y), l = n.fontSize ?? 16, s = (T, E, W) => n.text ? [{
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
    return e && T.push({ t: "anchors", pts: [i] }), T;
  }
  let c = o;
  if (r < 22) {
    const T = { x: (i.x - o.x) / r, y: (i.y - o.y) / r };
    c = { x: i.x - T.x * 22, y: i.y - T.y * 22 };
  }
  const a = i.x - c.x, h = i.y - c.y, f = Math.hypot(a, h), u = a / f, p = h / f, d = -p, x = u, y = Fc(f), g = f >= 35 ? 0.1 : 0, m = [
    { x: 0, y: 0 },
    { x: f - y + y * g, y: 1.22 * y / 4 },
    { x: f - y, y: 1.22 * y / 2 },
    { x: f, y: 0 }
  ], b = (T, E) => ({ x: c.x + u * T.x + d * T.y * E, y: c.y + p * T.x + x * T.y * E }), w = [
    ...m.map((T) => b(T, 1)),
    ...m.slice(0, m.length - 1).reverse().map((T) => b(T, -1))
  ], k = Math.min(5, Math.max(2, Math.round(0.02 * f))), v = Math.atan2(a, h);
  let M = o.x, L = o.y, A = "middle";
  v > -Math.PI / 4 && v < Math.PI / 4 ? L -= 8 : v > 3 * Math.PI / 4 || v < -3 * Math.PI / 4 ? L += 8 + l : v < 0 ? (M += 10, A = "start", L += l * 0.35) : (M -= 10, A = "end", L += l * 0.35);
  const C = [
    { t: "hit", a: c, b: i, width: Math.max(12, 1.22 * y / 2) },
    { t: "polygon", pts: w, fill: n.color, stroke: n.color, strokeWidth: k, join: "round", cap: "round" },
    ...s(M, L, A)
  ];
  return e && C.push({ t: "anchors", pts: t }), C;
}
function Uc(t, e) {
  if (e === "left" || e === "right") {
    const s = e === "left" ? 1 : -1, c = 19.5 / 2;
    return `M ${t.x} ${t.y} L ${t.x + s * 12} ${t.y + c} L ${t.x + s * 12} ${t.y + 5} L ${t.x + s * 22} ${t.y + 5} L ${t.x + s * 22} ${t.y - 5} L ${t.x + s * 12} ${t.y - 5} L ${t.x + s * 12} ${t.y - c} Z`;
  }
  const n = e === "up" ? 1 : -1, o = n * 12, i = n * 10, r = 19.5 / 2, l = 5;
  return `M ${t.x} ${t.y} L ${t.x + r} ${t.y + o} L ${t.x + l} ${t.y + o} L ${t.x + l} ${t.y + o + i} L ${t.x - l} ${t.y + o + i} L ${t.x - l} ${t.y + o} L ${t.x - r} ${t.y + o} Z`;
}
function un(t, e, n, o, i) {
  const r = e[0], l = ol(t, r), s = o.fontSize ?? 14, c = [{ t: "path", d: Uc(r, i), fill: o.color }];
  return l && (c.push({ t: "rect", x: l.left, y: l.top, w: l.width, h: l.height, fill: "transparent" }), l.lines.forEach((a, h) => {
    c.push({
      t: "text",
      x: l.left + l.width / 2,
      y: l.top + l.pad + h * l.lineH,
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
const bi = 22, pn = 17, Zn = 12, Vc = 5;
function Gc(t, e, n) {
  const o = t[0], i = o.y - bi, r = o.x, l = [
    { x: r, y: i },
    { x: r + pn, y: i },
    { x: r + pn - Vc, y: i + Zn / 2 },
    { x: r + pn, y: i + Zn },
    { x: r, y: i + Zn }
  ], s = [
    // fat transparent hit target over pole + banner
    { t: "rect", x: r - 6, y: i - 6, w: pn + 12, h: bi + 12, fill: "transparent" },
    { t: "line", a: { x: r, y: i }, b: { x: r, y: o.y }, stroke: n.color, strokeWidth: Math.max(2, n.width + 1), cap: "round" },
    { t: "polygon", pts: l, fill: n.color, stroke: n.color, strokeWidth: 1, join: "round" }
  ];
  return e && s.push({ t: "anchors", pts: [o] }), s;
}
function Xc(t, e, n, o, i) {
  const r = e[0], l = hl(t.points[0].price, i), s = o.fontSize ?? 14, c = fl(l, r, s), a = 100 - (o.transparency ?? 0), h = o.borderColor ?? o.color, f = [
    { t: "path", d: Wc(c), fill: Ft(bt(o.backgroundColor ?? o.color).hex, a), stroke: h, strokeWidth: 2, join: "round" },
    { t: "text", x: c.x + 10, y: c.y + c.h / 2 + Math.floor(0.35 * s), text: l, size: s, weight: "bold", fill: o.textColor ?? "#ffffff", pre: !0 },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: Ft(bt(h).hex, a), stroke: "#0f0f0f", strokeWidth: 1 }
  ];
  return n && f.push({ t: "anchors", pts: [r] }), f;
}
const jc = 28;
function qc(t, e, n) {
  const [o] = e, i = t.style.fontSize ?? jc, r = i / 2, l = [];
  return n && l.push({ t: "rect", x: o.x - r - 2, y: o.y - r - 2, w: i + 4, h: i + 4, fill: "none", stroke: "#2962ff", strokeWidth: 1, dash: "3 3", rx: 3 }), l.push({ t: "glyph", x: o.x - r, y: o.y - r, size: i, glyph: t.glyph ?? "", color: t.style.color }), [{ t: "group", items: l }];
}
const Zc = "#089981", Kc = "#f23645";
function Qc(t, e) {
  const n = [];
  for (const o of t) {
    const i = o.up ? Zc : Kc, r = Math.min(o.openY, o.closeY), l = Math.max(1, Math.abs(o.closeY - o.openY));
    n.push(
      { t: "line", a: { x: o.x, y: o.highY }, b: { x: o.x, y: o.lowY }, stroke: i, strokeWidth: 1 },
      { t: "rect", x: o.x - e / 2, y: r, w: e, h: l, fill: i }
    );
  }
  return n;
}
function Jc(t, e, n, o, i) {
  if (t.kind !== "bar-pattern") return [];
  const [r, l] = e, s = il(t, e, i), c = n ? [{ t: "anchors", pts: e }] : [];
  if (!s) {
    const f = { stroke: "#808080", strokeWidth: 1, inert: !0 };
    return [
      { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: 99999 }, ...f },
      { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: 99999 }, ...f },
      { t: "line", a: r, b: l, ...f },
      ...c
    ];
  }
  const a = o.color, h = O(o);
  return s.lineMode ? [
    { t: "polyline", pts: s.line, fill: "none", stroke: "transparent", strokeWidth: h * 2 },
    { t: "polyline", pts: s.line, fill: "none", stroke: a, strokeOpacity: 0.9, strokeWidth: 2, inert: !0 },
    ...c
  ] : [
    ...s.bars.map((f) => ({ t: "rect", x: f.x - 1 - h, y: f.top - h, w: 2 + 2 * h, h: f.bottom - f.top + 2 * h, fill: "transparent" })),
    {
      t: "group",
      inert: !0,
      items: s.bars.map((f) => ({
        t: "rect",
        x: f.x - 1,
        y: f.top,
        w: 2,
        h: Math.max(1, f.bottom - f.top),
        fill: a,
        fillOpacity: 0.9,
        stroke: a,
        strokeWidth: 1
      }))
    },
    ...c
  ];
}
function wi(t) {
  let e = t >>> 0;
  return () => {
    e += 1831565813;
    let n = Math.imul(e ^ e >>> 15, 1 | e);
    return n ^= n + Math.imul(n ^ n >>> 7, 61 | n), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
const ki = 14;
function ta(t, e, n, o, i) {
  if (t.kind !== "ghost-feed") return [];
  if (t.ghost && i && t.points.length >= 2) {
    const v = t.ghost.amplitude, M = Math.max(0, Math.min(1, (o.variance ?? 50) / 100)), L = [];
    let A = 8, C = !1;
    for (let T = 0; T < t.points.length - 1; T++) {
      const E = i.timeToBarIndex(t.points[T].time), W = i.timeToBarIndex(t.points[T + 1].time);
      if (E == null || W == null || E === W) continue;
      C = !0;
      const H = e[T].x <= e[T + 1].x, F = i.priceToY(H ? t.points[T].price : t.points[T + 1].price), I = i.priceToY(H ? t.points[T + 1].price : t.points[T].price);
      if (F == null || I == null) continue;
      const B = Math.min(E, W), R = Math.abs(W - E) - (T === 0 ? 0 : 1), U = R > 1 ? (I - F) / (R - 1) : 0;
      for (let q = 0; q < R; q++) {
        const Ct = i.barIndexToTime(B + q), Yt = Ct == null ? null : i.timeToX(Ct);
        if (Yt == null) continue;
        if (q > 0) {
          const Re = i.barIndexToTime(B + q - 1), ze = Re == null ? null : i.timeToX(Re);
          ze != null && (A = Math.abs(Yt - ze) || A);
        }
        const Mt = i.yToPrice(F + q * U);
        if (Mt == null) continue;
        const ye = wi((t.ghost.seed ^ Math.imul(T, 2654435769) ^ Math.imul(q, 2654435761)) >>> 0), Ie = v * (1 - 2 * ye()) * M, Pt = Math.max(1e-9, v * (1 + (0.5 - ye()) * M)), vt = Ie - Pt / 2, ee = vt + ye() * Pt, ne = vt + ye() * Pt, $e = i.priceToY(Mt + ee), Ut = i.priceToY(Mt + vt + Pt), rn = i.priceToY(Mt + vt), ln = i.priceToY(Mt + ne);
        $e == null || Ut == null || rn == null || ln == null || L.push({ x: Yt, openY: $e, highY: Ut, lowY: rn, closeY: ln, up: ne >= ee });
      }
    }
    if (C) {
      const T = Math.floor(0.3 * A), E = o.ghostCandle ?? cs, W = i.priceToY(t.points[0].price), H = i.priceToY(t.points[0].price + v), F = W != null && H != null ? Math.abs(H - W) : 10, I = [];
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
        { t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, F * 2) },
        { t: "polyline", pts: e, fill: "none", stroke: "#808080", strokeWidth: 1, inert: !0 },
        { t: "group", inert: !0, opacity: 1 - (o.transparency ?? 50) / 100, items: I }
      ];
      return n && B.push({ t: "anchors", pts: e }), B;
    }
  }
  const [r, l] = e, s = Math.min(r.x, l.x), c = Math.max(r.x, l.x), a = Math.min(r.y, l.y), h = Math.max(r.y, l.y), f = c - s, u = h - a, p = Math.round((t.points[0].price + t.points[1].price) * 1e3) ^ ((_(t.points[0].time) ?? 0) | 0), d = wi(p), x = f / ki, y = Math.max(1, x * 0.6), g = u * 0.06, m = u * 0.12;
  let b = a + u / 2;
  const w = [];
  for (let v = 0; v < ki; v++) {
    const M = b, L = (d() - 0.5) * 2 * m;
    let A = M + L;
    A = Math.max(a + g, Math.min(h - g, A));
    const C = Math.min(M, A) - d() * g, T = Math.max(M, A) + d() * g;
    w.push({ x: s + x * (v + 0.5), openY: M, highY: C, lowY: T, closeY: A, up: A <= M }), b = A;
  }
  const k = [
    { t: "rect", x: s, y: a, w: f, h: u, fill: o.color, fillOpacity: 0.04, stroke: o.color, strokeWidth: o.width, dash: "4 3" },
    // dotted guide line through the walk's midline (matches the icon)
    { t: "line", a: { x: s, y: a + u / 2 }, b: { x: c, y: a + u / 2 }, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3", inert: !0 },
    { t: "group", inert: !0, items: Qc(w, y) }
  ];
  if (n)
    for (const v of xt(r, l))
      k.push({ t: "circle", cx: v.x, cy: v.y, r: 6, fill: "#fff", stroke: o.color, strokeWidth: 1.5, cursor: "nwse-resize" });
  return k;
}
const Mi = (t, e, { selected: n }) => Yc(e, n, t.style), dn = (t) => (e, [n], o) => {
  const i = Pc(t, n), r = ol(e, n);
  return Pe(o, i.left, i.top, i.right, i.bottom) || r && Dt(o, r) ? P : null;
};
function ea(t, [e], n) {
  const o = V(), i = n.x - e.x, r = n.y - e.y;
  return i >= -o && i <= 17 + o && r >= -22 - o && r <= o ? P : null;
}
function na(t, e, n, { coords: o }) {
  const i = fl(hl(t.points[0].price, o), e[0], t.style.fontSize ?? 14);
  return Dt(n, { left: i.x, top: i.y, width: i.w, height: i.h }) ? P : null;
}
function oa(t, e, n, { coords: o }) {
  const i = O(t.style), r = il(t, e, o);
  return r ? r.lineMode ? G(pe(r.line), n, i) ? P : null : r.bars.some((l) => Math.abs(n.x - l.x) <= 1 + i && n.y >= l.top - i && n.y <= l.bottom + i) ? P : null : e.slice(0, 2).some((l) => Math.abs(n.x - l.x) <= i) || G(pe(e.slice(0, 2)), n, i) ? P : null;
}
function ia(t, e, n, { coords: o }) {
  var c;
  const i = t.points[0].price, r = o == null ? void 0 : o.priceToY(i), l = o == null ? void 0 : o.priceToY(i + (((c = t.ghost) == null ? void 0 : c.amplitude) ?? 0)), s = r != null && l != null ? Math.abs(l - r) : 0;
  return G(pe(e), n, Math.max(V(), s)) ? P : null;
}
const At = {
  "arrow-marker": {
    // Factory: blue (#1e53e5) body + text, 16px bold.
    spec: { kind: "arrow-marker", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#1e53e5", width: 2, textColor: "#1e53e5", fontSize: 16, bold: !0 } },
    scene: Mi,
    hit: ie((t, e, n) => sr(e, n, O(t.style)), Mi, !0)
  },
  "arrow-mark-up": {
    // Arrow marks: the arrow colour is also the text colour, font 14 (green
    // #089981 up, red #cc2f3c down).
    spec: { kind: "arrow-mark-up", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#089981", fontSize: 14 } },
    scene: (t, e, { selected: n }) => un(t, e, n, t.style, "up"),
    hit: $(dn("up"))
  },
  "arrow-mark-down": {
    spec: { kind: "arrow-mark-down", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#cc2f3c", fontSize: 14 } },
    scene: (t, e, { selected: n }) => un(t, e, n, t.style, "down"),
    hit: $(dn("down"))
  },
  "arrow-mark-left": {
    // Left / right: blue, for a mark that is neither a rise nor a fall.
    spec: { kind: "arrow-mark-left", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, fontSize: 14 } },
    scene: (t, e, { selected: n }) => un(t, e, n, t.style, "left"),
    hit: $(dn("left"))
  },
  "arrow-mark-right": {
    spec: { kind: "arrow-mark-right", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, fontSize: 14 } },
    scene: (t, e, { selected: n }) => un(t, e, n, t.style, "right"),
    hit: $(dn("right"))
  },
  "flag-mark": {
    // flag marker (single anchor; the flag flies above the point)
    spec: { kind: "flag-mark", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#2962ff" } },
    scene: (t, e, { selected: n }) => Gc(e, n, t.style),
    hit: $(ea)
  },
  "price-label": {
    // Price label factory: bold 14px white on blue (#2962ff), blue border,
    // transparency 0.
    spec: { kind: "price-label", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: S, textColor: "#ffffff", fontSize: 14, backgroundColor: S, borderColor: S, transparency: 0 } },
    scene: (t, e, { coords: n, selected: o }) => Xc(t, e, o, t.style, n),
    hit: $(na)
  },
  "font-icon": {
    // font-icon (emoji / sticker / icon glyph placed at one point)
    // Icon factory: size 72, colour blue #2962ff (font icons; emoji keep their
    // own colours).
    spec: { kind: "font-icon", pointCount: 1, preview: "none", isBbox: !1, defaults: { fontSize: 72, color: S } },
    scene: (t, e, { selected: n }) => qc(t, e, n),
    hit: (t, e, n) => Tc(e, n)
  },
  "bar-pattern": {
    // data-driven bbox kinds (sampled / synthesised candles inside the box)
    spec: { kind: "bar-pattern", pointCount: 2, preview: "rect", isBbox: !0 },
    scene: (t, e, { coords: n, selected: o }) => Jc(t, e, o, t.style, n),
    hit: $(oa)
  },
  "ghost-feed": {
    // Factory: variance 50. Variable-length: every click after the first adds
    // another drift segment; finished like the polylines (re-click the last
    // vertex / double-click).
    spec: { kind: "ghost-feed", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { variance: 50, transparency: 50 } },
    scene: (t, e, { coords: n, selected: o }) => ta(t, e, o, t.style, n),
    hit: (t, e, n, o) => t.ghost ? $(ia)(t, e, n, o) : cr(e, n)
  }
}, ra = [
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
function bn(t, e) {
  var o;
  return ((o = t.positionStats) == null ? void 0 : o[e]) ?? ra.find((i) => i[0] === e)[2];
}
function xn(t, e) {
  return pr(t, e);
}
function la(t, e) {
  return ur(t, e);
}
function vi(t, e, n, o, i, r, l, s, c) {
  const a = (y) => bn(t, e + y), h = !!t.compactStats, f = xn(n, r), u = o !== 0 ? 100 * n / o : 0, p = Be(o !== 0 ? Math.round(100 * 1e3 * n / o) / 1e3 : 0, 3, !1), d = Math.round(n / i);
  let x = "";
  return a("PriceOffset") && (x += h ? f : `${e === "tp" ? "Target" : "Stop"}: ${f}`), a("PercentOffset") && (x += x !== "" ? ` (${p})` : p), a("TickOffset") && (x += (x !== "" ? " " : "") + xn(d, 0)), a("Amount") && (x += h ? (x !== "" ? " " : "") + it(l) : (x !== "" ? ", " : "") + `Amount: ${it(l)}`), a("PL") && (x += h ? (x !== "" ? " " : "") + xn(s, r) : (x !== "" ? ", " : "") + `PnL: ${xn(s, r)}`), x && X(c, {
    id: e === "tp" ? "position-target" : "position-stop",
    text: x,
    distance: n,
    percent: u,
    ticks: d,
    amount: l,
    pnl: s,
    digits: r
  });
}
function sa(t, e, n, o, i, r, l) {
  const s = !!t.compactStats, c = e != null ? la(e, r) : null;
  let a = "";
  return bn(t, "openClosePL") && c && (a += s ? c : `${n ? "Closed" : "Open"} PnL: ${c}`), bn(t, "qty") && (a += (a !== "" ? s ? " ~ " : ", " : "") + (s ? it(o) : `Qty: ${it(o)}`)), bn(t, "riskRewardRatio") && (a += (a !== "" ? `
` : "") + (s ? it(i) : `Risk/reward ratio: ${it(i)}`)), a && X(l, {
    id: "position-middle",
    text: a,
    pnl: e,
    closed: n,
    qty: o,
    ratio: i
  });
}
const Ge = { accountSize: 1e3, risk: 25, leverage: 1e4 };
function pl(t, e) {
  const n = t.points[0], o = t.points[1], i = n && o ? Math.abs(o.price - n.price) : 0;
  return {
    stop: t.style.stopLevel ?? (i || e * 100),
    profit: t.style.profitLevel ?? (i || e * 100)
  };
}
function ca(t) {
  const e = t.accountSize ?? Ge.accountSize;
  return t.riskDisplayMode === "money" ? Math.min(t.riskAmount ?? e * (t.riskPercent ?? Ge.risk) / 100, e) : (t.riskPercent ?? Ge.risk) / 100 * e;
}
function aa(t, e) {
  if (!e || e === "default") return Math.floor(t);
  const n = Math.pow(10, parseInt(e, 10));
  return Math.round(t * n) / n;
}
function ha(t, e, n) {
  const o = t.accountSize ?? Ge.accountSize, i = t.leverage ?? Ge.leverage, r = n > 0 ? ca(t) / n : 1 / 0, l = e > 0 ? i * o / e : 1 / 0, s = Math.min(r, l), c = Number.isFinite(s) ? s : 0, a = t.lotSize && t.lotSize > 0 ? t.lotSize : 1;
  return { qty: c, shown: aa(c / a, t.qtyPrecision) };
}
function No(t, e, n) {
  if (t.kind !== "long-position" && t.kind !== "short-position") return null;
  const [o, i] = e, r = t.points[0].price, { stop: l, profit: s } = pl(t, (n == null ? void 0 : n.pipSize()) ?? 0.01), c = t.kind === "long-position" ? 1 : -1, a = (n == null ? void 0 : n.priceToY(r + c * s)) ?? o.y - 40, h = (n == null ? void 0 : n.priceToY(r - c * l)) ?? o.y + 40;
  return a == null || h == null ? null : {
    anchors: [o, { x: i.x, y: o.y }, { x: o.x, y: h }, { x: o.x, y: a }],
    yStop: h,
    yTarget: a,
    stop: l,
    profit: s
  };
}
function fa(t, e, n, o, i) {
  if (!i || t.points.length < 2) return null;
  const r = i.bars();
  if (r.length === 0) return null;
  const l = r.length - 1, s = i.timeToBarIndex(t.points[0].time), c = t.points[1];
  if (!c) return null;
  const a = i.timeToBarIndex(c.time);
  if (s == null || a == null || a < 0) return null;
  const h = t.points[0].price, f = Math.min(l, a - 1);
  let u = null;
  for (let y = Math.max(s, 0); y <= f; y++)
    if (r[y].high >= h && r[y].low <= h) {
      u = y;
      break;
    }
  let p = null, d = null;
  if (u != null)
    for (let y = u; y <= f; y++) {
      const g = r[y];
      if (e === "long" ? g.low <= n ? d = n : g.high >= o && (d = o) : g.high >= n ? d = n : g.low <= o && (d = o), d != null) {
        p = y;
        break;
      }
    }
  if (p != null && d != null)
    return { entryIndex: u, closeIndex: p, closed: !0, closePrice: d, barIndex: Math.min(l, p) };
  const x = Math.min(l, a);
  return { entryIndex: u, closeIndex: null, closed: !1, closePrice: r[x].close, barIndex: x };
}
const Li = /* @__PURE__ */ new Map();
function ua(t, e) {
  let n = Li.get(e);
  n || (n = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }), Li.set(e, n));
  const o = n.formatToParts(new Date(t * 1e3)), i = (r) => {
    var l;
    return ((l = o.find((s) => s.type === r)) == null ? void 0 : l.value) ?? "";
  };
  return { y: Number(i("year")), m: Number(i("month")), d: Number(i("day")), wd: i("weekday"), hh: i("hour"), mi: i("minute"), ss: i("second") };
}
const Kn = (t, e) => String(t).padStart(e, "0");
function pa(t, e) {
  const n = ua(t, e);
  return { date: `${Kn(n.y, 4)}-${Kn(n.m, 2)}-${Kn(n.d, 2)}`, time: `${n.hh}:${n.mi}` };
}
const wn = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABrSURBVAjXZY6hEYNAAAT3qSDiC8C/oAdmMoPE4BH0AzpVxNPGv6YBKsAsgoGInFyxewHASE+i8A07ALZqdjGrLWBUB1BfDmrEyQwXArNTRWLl2sealVRReAPQcLDRUR4XgKMaf8X5Lob/Xyfn/EVVT/SYuwAAAABJRU5ErkJggg==", w: 9, h: 9 }, da = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAQAAADI+WwIAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABmSURBVAjXbc69DYJgGEXhl1hIgh2dC1iygiVxCJiGhiVYwebrmIEhbCwd4bEgBvm53T05N7kRh8n2SHPgecAWVuC2hldwn0uSnCMUPmh/TsLkYkS3TE8GvPH0/0ymx0u+fRBq5dK/9HY/yav86zUAAAAASUVORK5CYII=", w: 11, h: 10 }, xa = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaNRspWkcAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NTMrMDA6MDBfVQ5CAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjUzKzAwOjAwLgi2/gAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo1MyswMDowMHkdlyEAAAA+SURBVAjXbc6xDcAwDANBQqt4RQ1kTXopnCox28c/mNxmaZUkSltJNLZSNvqwjTEH5RUGjErqnv+Lt/znxAO9NkjVcyALswAAAABJRU5ErkJggg==", w: 9, h: 9 };
function Qn(t, e, n, o, i, r, l, s) {
  const c = l.fontSize ?? 12, a = 4, h = c / 3, f = Math.max(...i.map((d) => mt(d, c))) + a * 2, u = c * i.length + h * 2, p = n === "bottom" ? e - o - u : n === "top" ? e + o : e - u / 2 + o;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: t - f / 2, y: p, w: f, h: u, rx: 4, fill: r, stroke: s ?? "none", strokeWidth: s ? 1 : 0 },
      ...i.map((d, x) => ({
        t: "text",
        x: t,
        y: p + h + x * c + c / 2,
        text: d,
        anchor: "middle",
        baseline: "central",
        size: c,
        fill: l.textColor ?? "#ffffff"
      }))
    ]
  };
}
function Ai(t, e, n, o, i, r) {
  const l = No(t, e, r);
  if (!l) return [];
  const [s, c] = e, a = t.points[0].price, h = Math.min(s.x, c.x), f = Math.max(s.x, c.x), u = Math.max(8, f - h), p = (h + f) / 2, d = bt(i.stopColor ?? "#f23645").hex, x = bt(i.targetColor ?? "#089981").hex, y = i.stopTransparency ?? 80, g = i.targetTransparency ?? 80, m = Ft(x, 100 - g), b = Ft(d, 100 - y), { yStop: w, yTarget: k, stop: v, profit: M } = l, L = i.accountSize ?? 1e3, { qty: A, shown: C } = ha(i, a, v), T = (De) => parseFloat(De.toFixed(2)), E = T(L + M * A), W = T(L - v * A), H = v > 0 ? Math.round(100 * M / v) / 100 : 0, F = o === "long" ? 1 : -1, I = fa(t, o, a - F * v, a + F * M, r), B = I ? (I.closePrice - a) * F : null, R = (r == null ? void 0 : r.pipSize()) ?? 0.01, U = Math.max(0, Math.min(8, Math.round(-Math.log10(R)))), q = vi(i, "tp", M, a, R, U, E, M * A, r), Ct = vi(i, "sl", v, a, R, U, W, -v * A, r), Yt = sa(i, B, !!(I != null && I.closed), C, H, U, r), Mt = Yt ? Yt.split(`
`) : [], ye = B != null && B < 0 ? d : B != null && B > 0 ? x : i.color, Ie = (De) => {
    var Jo;
    const Qo = (Jo = ((r == null ? void 0 : r.bars()) ?? [])[De]) == null ? void 0 : Jo.time;
    return Qo != null && r ? r.timeToX(Qo) : null;
  }, Pt = I && r ? r.priceToY(I.closePrice) : null, vt = (I == null ? void 0 : I.entryIndex) != null ? Ie(I.entryIndex) : c.x, ee = (I == null ? void 0 : I.closeIndex) != null ? Ie(I.closeIndex) : c.x, ne = vt != null && ee != null && Pt != null && vt !== ee ? { x: Math.min(vt, ee), y: Math.min(s.y, Pt), w: Math.abs(ee - vt), h: Math.abs(Pt - s.y) } : null, $e = I ? Ie(I.closed ? I.closeIndex : I.barIndex) : null, Ut = (I == null ? void 0 : I.entryIndex) != null && vt != null && $e != null && Pt != null ? { from: { x: vt, y: s.y }, to: { x: $e, y: Pt } } : null, rn = n || !!i.showStats, ln = Math.max(
    0,
    mt(q, i.fontSize ?? 12),
    mt(Ct, i.fontSize ?? 12),
    ...Mt.map((De) => mt(De, i.fontSize ?? 12))
  ) + 8, Re = f - h - ln - 6 <= 8, ze = Re ? 14 : 0, es = Re ? (k < w ? 1 : -1) * (M > v ? -1 : 1) * (0.5 * ((i.fontSize ?? 12) * 2 + 2 * (i.fontSize ?? 12) / 3) + 6 + 8) : 0, Bt = [
    { t: "rect", x: h, y: Math.min(k, w), w: u, h: Math.abs(k - w), fill: "transparent" },
    // profit + stop zones; the P&L zone from the actual entry to the actual
    // close (or the close point) between the entry and close prices, alpha
    // 1 − (transparency / 100)^3
    { t: "rect", x: h, y: Math.min(s.y, w), w: u, h: Math.abs(w - s.y), fill: b }
  ];
  return ne && B != null && B < 0 && Bt.push({ t: "rect", ...ne, fill: d, fillOpacity: 1 - (y / 100) ** 3 }), Bt.push({ t: "rect", x: h, y: Math.min(s.y, k), w: u, h: Math.abs(k - s.y), fill: m }), ne && B != null && B > 0 && Bt.push({ t: "rect", ...ne, fill: x, fillOpacity: 1 - (g / 100) ** 3 }), Ut && Bt.push(
    { t: "line", a: Ut.from, b: Ut.to, stroke: i.color, strokeWidth: 1, dash: "6 4", inert: !0 },
    { t: "path", d: Un(Ut.from, Ut.to, 1), fill: "none", stroke: i.color, strokeWidth: 1, inert: !0 }
  ), Bt.push(
    { t: "line", a: { x: h, y: s.y }, b: { x: f, y: s.y }, stroke: i.color, strokeWidth: i.width },
    { t: "line", a: { x: h, y: k }, b: { x: f, y: k }, stroke: m, strokeWidth: i.width },
    { t: "line", a: { x: h, y: w }, b: { x: f, y: w }, stroke: b, strokeWidth: i.width }
  ), rn && (q && Bt.push(Qn(p, k, k < s.y ? "bottom" : "top", ze, [q], x, i)), Mt.length > 0 && Bt.push(Qn(p, s.y, "middle", es, Mt, ye, i, "#ffffff")), Ct && Bt.push(Qn(p, w, w > s.y ? "top" : "bottom", ze, [Ct], d, i))), n && Bt.push({ t: "anchors", pts: l.anchors, squares: xe.position }), Bt;
}
const ya = "#202020", Ti = wn.w;
function Si(t, e, n) {
  const o = _(t);
  if (o == null) return "";
  const i = (n == null ? void 0 : n.timeInfo()) ?? { timeZone: "UTC", intraday: !0 }, { date: r, time: l } = pa(o, i.timeZone), s = i.intraday ? `${r}${e}${l}` : r;
  return X(n, {
    id: "forecast-date",
    text: s,
    time: o,
    timeZone: i.timeZone,
    intraday: i.intraday
  });
}
function Ci(t) {
  const e = (u) => mt(u.text, u.size) + (u.clockThen ? Ti + 2 * mt(" ", u.size) + mt(u.clockThen, u.size) : 0), n = Math.max(...t.rows.map(e)) + 12, o = t.height, i = Math.max(20, Math.min(n - 15, t.cx + n - t.paneW + 5)), r = t.cx - i, l = t.below ? t.y + 11 : t.y - 11 - o, s = t.below ? l : l + o, c = t.y + (t.below ? 3 : -3);
  let a = l + 4;
  const h = [
    { t: "rect", x: r, y: l, w: n, h: o, rx: 3, fill: t.bg, fillOpacity: t.opacity, stroke: t.stroke, strokeOpacity: t.opacity, strokeWidth: 2 },
    { t: "path", d: `M ${t.cx - 5} ${s} L ${t.cx} ${c} L ${t.cx + 5} ${s} Z`, fill: t.bg, fillOpacity: t.opacity },
    { t: "circle", cx: t.cx, cy: t.y, r: 3, fill: ya }
  ];
  for (const u of t.rows) {
    const p = u.dy != null ? l + u.dy : a;
    if (a = p + u.size + 4, h.push({ t: "text", x: r + 6, y: p, text: u.text, size: u.size, fill: t.fg, baseline: "hanging" }), u.clockThen) {
      const d = r + 6 + mt(u.text, u.size) + mt(" ", u.size);
      h.push(
        { t: "image", href: wn.href, x: d, y: p + 1, w: wn.w, h: wn.h },
        { t: "text", x: d + Ti + mt(" ", u.size), y: p, text: u.clockThen, size: u.size, fill: t.fg, baseline: "hanging" }
      );
    }
  }
  const f = t.banner;
  if (f) {
    const p = f.above ? l - 18 - 2 : l + o + 2, d = ds(f.text, 14), x = r + Math.round((n - d) / 2), y = f.icon, g = f.above ? p + Math.abs(18 - y.h) / 2 : p + 8 - Math.abs(18 - y.h) / 2;
    h.push(
      { t: "rect", x: r - 1, y: p, w: n + 2, h: 18, rx: 5, fill: f.bg, fillOpacity: t.opacity },
      { t: "text", x, y: p + 3, text: f.text, size: 14, weight: "bold", fill: f.fg, baseline: "hanging" },
      { t: "image", href: y.href, x: x - y.w - 4, y: g, w: y.w, h: y.h }
    );
  }
  return { t: "group", inert: !0, items: h };
}
function ga(t, e, n, o, i, r) {
  if (t.kind !== "position-forecast") return [];
  const [l, s] = e, c = s.y <= l.y, a = $r(l, s), h = a[a.length - 2] ?? l, f = Math.hypot(s.x - h.x, s.y - h.y) || 1, u = (s.x - h.x) / f, p = (s.y - h.y) / f, d = Math.max(8, 4 * i.width), x = s.x - u * d, y = s.y - p * d, g = [s, { x: x - p * (d / 2), y: y + u * (d / 2) }, { x: x + p * (d / 2), y: y - u * (d / 2) }], m = t.points[1].price - t.points[0].price, b = t.points[0].price !== 0 ? m / Math.abs(t.points[0].price) * 100 : 0, w = _(t.points[0].time), k = _(t.points[1].time), v = w != null && k != null ? Eo(w, k, (r == null ? void 0 : r.timeInfo().intraday) ?? !0) : null, M = v != null ? Io(v) : "", L = (r == null ? void 0 : r.pipSize()) ?? 0.01, A = Math.max(0, Math.min(8, Math.round(-Math.log10(L)))), C = Fs(t, r), T = t.points[0].price, E = t.points[1].price, W = X(r, {
    id: "forecast",
    text: `${Se(m, A)} (${Be(Math.round(b * 100) / 100, 2)})${M ? ` in ${M}` : ""}`,
    change: m,
    percent: b,
    seconds: v,
    digits: A
  }), H = X(r, {
    id: "price",
    text: fe(T, A),
    price: T,
    digits: A
  }), F = X(r, {
    id: "price",
    text: fe(E, A),
    price: E,
    digits: A
  }), I = Math.max(0, Math.min(1, (100 - (i.transparency ?? 10)) / 100)), B = [
    { t: "polyline", pts: a, fill: "none", stroke: "transparent", strokeWidth: 12 },
    { t: "polyline", pts: a, fill: "none", stroke: i.color, strokeWidth: i.width, join: "round" },
    { t: "polygon", pts: g, fill: i.color, stroke: i.color, strokeWidth: 1, join: "round" },
    // source balloon on the direction side; target balloon opposite
    Ci({
      cx: l.x,
      y: l.y,
      below: c,
      paneW: o,
      height: 32,
      rows: [
        { text: H, size: 12, dy: 4 },
        { text: Si(t.points[0].time, " ", r), size: 10, dy: 18 }
      ],
      bg: i.sourceBackColor ?? "#2962FF",
      stroke: i.sourceStrokeColor ?? "#2962FF",
      fg: i.sourceTextColor ?? "#ffffff",
      opacity: I
    }),
    Ci({
      cx: s.x,
      y: s.y,
      below: !c,
      paneW: o,
      height: 38,
      rows: [
        { text: W, size: 14, dy: 5 },
        { text: F, size: 11, dy: 22, clockThen: Si(t.points[1].time, "  ", r) }
      ],
      bg: i.targetBackColor ?? "#2962FF",
      stroke: i.targetStrokeColor ?? "#2962FF",
      fg: i.targetTextColor ?? "#ffffff",
      opacity: I,
      banner: C === "waiting" ? void 0 : {
        text: X(r, { id: "caption", text: C === "success" ? "SUCCESS" : "FAILURE" }),
        icon: C === "success" ? da : xa,
        bg: C === "success" ? i.successBackground ?? "#4caf50" : i.failureBackground ?? "#F23645",
        fg: C === "success" ? i.successTextColor ?? "#ffffff" : i.failureTextColor ?? "#ffffff",
        above: c
      }
    })
  ];
  return n && B.push({ t: "anchors", pts: e }), B;
}
const ma = "#2e2e2e", ba = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" };
function wa(t, e, n, o) {
  const i = n / 2, r = 10 + i, l = Math.min(t.y, e.y), s = Math.max(t.y, e.y);
  let c;
  if (t.y > e.y) {
    c = l - r;
    const a = i - c;
    if (a > 0) {
      const h = s + r;
      h + i <= o ? c = h : c += a;
    }
  } else {
    c = s + r;
    const a = c + i - o;
    if (a > 0) {
      const h = l - r;
      h - i >= 0 ? c = h : c -= a;
    }
  }
  return c;
}
function Fo(t, e, n, o, i) {
  const r = (h) => h !== !1, l = [], s = (h, f) => l.push(X(n, { id: "stats-row", text: h, row: l.length, parts: f })), [c, a] = t.points;
  if (!c || !a) return l;
  if (o) {
    const h = c.price, f = a.price, u = f - h, p = (n == null ? void 0 : n.pipSize()) ?? 0.01, d = Math.max(0, Math.min(8, Math.round(-Math.log10(p)))), x = r(e.showPriceRange), y = r(e.showPercentPriceRange), g = r(e.showPipsPriceRange);
    let m = "";
    const b = h !== 0 ? 100 * u / Math.abs(h) : null;
    if (x && (m += Se(u, d)), y) {
      const k = b ?? 0;
      x && (m += " ("), m += Be(Math.round(k * 100) / 100, 2), x && (m += ")");
    }
    const w = Math.round(u / p);
    if (g && (x ? m += y ? " " : ", " : y && (m += ", "), m += Se(w, 0)), m) {
      const k = Rt(n, { id: "price-range", text: m, change: u, percent: b, pips: w, digits: d, price0: h, price1: f });
      s(k.text, [k]);
    }
  }
  if (i) {
    const h = r(e.showBarsRange), f = r(e.showDateTimeRange), u = r(e.showVolume), p = _(c.time), d = _(a.time), x = (n == null ? void 0 : n.timeToBarIndex(c.time)) ?? null, y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, g = [];
    if (h && x != null && y != null) {
      const m = y - x, b = `${it(m)} bars`;
      g.push({ kind: "bars", part: Rt(n, { id: "bars-range", text: b, bars: m }) });
    }
    if (f && p != null && d != null) {
      const m = Eo(p, d, (n == null ? void 0 : n.timeInfo().intraday) ?? !0), b = Io(m);
      g.push({ kind: "span", part: Rt(n, { id: "time-span", text: b, seconds: m }) });
    }
    if (g.length) {
      const m = g.map((b) => b.part);
      if (g.every((b) => b.part.text === "")) s("", m);
      else {
        let b = "";
        for (const w of g)
          w.part.text && (w.kind === "bars" ? b += w.part.text : b += (b ? ", " : "") + w.part.text);
        b && s(b, m);
      }
    }
    if (u && n && p != null && d != null) {
      const m = Vn(n.bars(), Math.min(p, d), Math.max(p, d));
      let b = 0, w = !1;
      for (const k of m)
        k.volume != null && (b += k.volume, w = !0);
      if (w) {
        const k = `Vol ${xs(b)}`, v = Rt(n, { id: "volume", text: k, volume: b });
        s(v.text, [v]);
      }
    }
  }
  return l;
}
function ka(t, e, n, o, i, r) {
  if (!i.length) return [];
  const l = r.fontSize ?? 12, s = l * 0.4 + l / 3, c = l * 0.2 + l / 3, a = i.map((d) => mt(d, l)), h = (a.length ? Math.max(...a) : 0) + s * 2, f = l * i.length + 8 * Math.max(0, i.length - 1) + c * 2, u = wa(e, n, f, o), p = [];
  return r.fillLabelBackground !== !1 && p.push({ t: "rect", x: t - h / 2, y: u - f / 2, w: h, h: f, rx: 4, fill: r.labelBackgroundColor ?? ma, shadow: ba }), i.forEach((d, x) => {
    p.push({ t: "text", x: t, y: u - f / 2 + c + x * (l + 8) + l / 2, text: d, size: l, fill: r.textColor ?? "#ffffff", anchor: "middle", baseline: "central" });
  }), [{ t: "group", inert: !0, items: p }];
}
function dl(t, e, n) {
  const o = n.text ?? "";
  if (o === "") return null;
  const i = n.customTextSize ?? 12, r = o.split(`
`), l = Math.ceil(i), s = Math.round((t.y + e.y) / 2);
  return { x: (t.x + e.x) / 2, cy: s, top: s - r.length * l / 2, lines: r, lineH: l, fs: i };
}
function Ma(t, e, n) {
  const o = dl(t, e, n);
  if (!o || !tn(o.lines)) return { items: [], clip: void 0 };
  const i = o.fs / 3, r = yr({ x: o.x, y: o.cy }, 0, o.lines, o.fs, o.lineH, i, i, "middle", "center", !!n.customTextBold, !!n.customTextItalic);
  return r.length ? { items: [{ t: "clip", name: "text", polys: [r] }], clip: "text" } : { items: [], clip: void 0 };
}
function va(t, e, n) {
  const o = dl(t, e, n);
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
function La(t) {
  return t.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (t.transparency ?? 85)) / 100));
}
function Yo(t, e, n, o, i) {
  const r = La(i);
  return { t: "rect", x: t, y: e, w: n, h: o, fill: r > 0 ? i.backgroundColor ?? i.color : "transparent", fillOpacity: r > 0 ? r : 1 };
}
const Kt = (t, e, n) => ({ t: "line", a: t, b: e, stroke: n.color, strokeWidth: n.width, cap: "round" }), $n = (t, e, n) => ({
  t: "path",
  d: Un(t, e, n.width),
  fill: "none",
  stroke: n.color,
  strokeWidth: n.width,
  cap: "round",
  join: "round"
});
function Uo(t, e, n, o, i, r, l, s, c) {
  const a = Ma(n, o, s), h = [
    ...a.items,
    ...t,
    { t: "group", clip: a.clip, items: e },
    ...ka((n.x + o.x) / 2, n, o, l, c, s),
    ...va(i[0], i[1], s)
  ];
  return r && h.push({ t: "anchors", pts: i }), h;
}
function Aa(t, e, n, o, i, r, l) {
  if (t.kind !== "price-range") return [];
  const [s, c] = e, a = r.extendLeft ? 0 : Math.min(s.x, c.x), h = r.extendRight ? o : Math.max(s.x, c.x), f = Math.round((s.x + c.x) / 2), u = Fo(t, r, l, !0, !1), p = [Kt({ x: f, y: s.y }, { x: f, y: c.y }, r)];
  Math.abs(c.y - s.y) >= 15 * r.width && p.push($n({ x: f, y: s.y }, { x: f, y: c.y }, r));
  const d = [
    Yo(a, Math.min(s.y, c.y), Math.max(1, h - a), Math.abs(c.y - s.y), r),
    Kt({ x: a, y: s.y }, { x: h, y: s.y }, r),
    Kt({ x: a, y: c.y }, { x: h, y: c.y }, r)
  ];
  return Uo(d, p, s, c, e, n, i, r, u);
}
function Ta(t, e, n, o, i, r) {
  if (t.kind !== "date-range") return [];
  const [l, s] = e, c = i.extendTop ? 0 : Math.min(l.y, s.y), a = i.extendBottom ? o : Math.max(l.y, s.y), h = Math.round((l.y + s.y) / 2), f = Fo(t, i, r, !1, !0), u = [Kt({ x: l.x, y: h }, { x: s.x, y: h }, i)];
  Math.abs(s.x - l.x) >= 15 * i.width && u.push($n({ x: l.x, y: h }, { x: s.x, y: h }, i));
  const p = [
    Yo(Math.min(l.x, s.x), c, Math.max(1, Math.abs(s.x - l.x)), Math.max(1, a - c), i),
    Kt({ x: l.x, y: c }, { x: l.x, y: a }, i),
    Kt({ x: s.x, y: c }, { x: s.x, y: a }, i)
  ];
  return Uo(p, u, l, s, e, n, o, i, f);
}
function Sa(t, e, n, o, i, r) {
  if (t.kind !== "date-and-price-range") return [];
  const [l, s] = e, c = Math.round((l.y + s.y) / 2), a = Math.round((l.x + s.x) / 2), h = Fo(t, i, r, !0, !0), f = i.drawBorder ? i.borderWidth ?? 1 : 0, u = f / 2, p = l.x + Math.sign(s.x - l.x) * u, d = s.x + Math.sign(l.x - s.x) * u, x = l.y + Math.sign(s.y - l.y) * u, y = s.y + Math.sign(l.y - s.y) * u, g = [Yo(Math.min(l.x, s.x), Math.min(l.y, s.y), Math.max(1, Math.abs(s.x - l.x)), Math.max(1, Math.abs(s.y - l.y)), i)];
  f > 0 && g.push({ t: "rect", x: Math.min(l.x, s.x), y: Math.min(l.y, s.y), w: Math.abs(s.x - l.x), h: Math.abs(s.y - l.y), fill: "none", stroke: i.borderColor ?? i.color, strokeWidth: f });
  const m = [
    Kt({ x: p, y: c }, { x: d, y: c }, i),
    Kt({ x: a, y: x }, { x: a, y }, i)
  ];
  return Math.abs(s.x - l.x) >= 25 * i.width && m.push($n({ x: p, y: c }, { x: d, y: c }, i)), Math.abs(s.y - l.y) >= 25 * i.width && m.push($n({ x: a, y: x }, { x: a, y }, i)), Uo(g, m, l, s, e, n, o, i, h);
}
const Jn = (t) => (e, n, o, i) => Le($(t)(e, n, o, i), i.selected), Vo = (t, e, n, o, i, r) => wt(t) && qe(e, n, o, i, r) ? st() : null;
function Ca(t, [e, n], o, { w: i }) {
  const r = t.style.extendLeft ? 0 : Math.min(e.x, n.x), l = t.style.extendRight ? i : Math.max(e.x, n.x), s = O(t.style);
  return Qt(o, e.y, r, l, s) || Qt(o, n.y, r, l, s) || Te(o, Math.round((e.x + n.x) / 2), e.y, n.y, s) ? P : Vo(t, o, r, e.y, l, n.y);
}
function Pa(t, [e, n], o, { h: i }) {
  const r = t.style.extendTop ? 0 : Math.min(e.y, n.y), l = t.style.extendBottom ? i : Math.max(e.y, n.y), s = O(t.style);
  return Te(o, e.x, r, l, s) || Te(o, n.x, r, l, s) || Qt(o, Math.round((e.y + n.y) / 2), e.x, n.x, s) ? P : Vo(t, o, e.x, r, n.x, l);
}
function Ba(t, [e, n], o) {
  const i = t.style, r = O(i);
  return Qt(o, Math.round((e.y + n.y) / 2), e.x, n.x, r) || Te(o, Math.round((e.x + n.x) / 2), e.y, n.y, r) || i.drawBorder && Nn(o, xt(e, n), Xt(i, i.borderWidth ?? 1)) ? P : Vo(t, o, e.x, e.y, n.x, n.y);
}
function Pi(t, e, n, { coords: o }) {
  const i = t.points[0] && t.points[1] ? No(t, e, o) : null;
  if (!i) return null;
  const r = nt(i.anchors, n);
  if (r) return r;
  const [l, s] = e, c = Math.min(l.x, s.x), a = Math.max(l.x, s.x), h = O(t.style);
  return [l.y, i.yTarget, i.yStop].some((f) => Qt(n, f, c, a, h)) ? P : qe(n, c, i.yTarget, c + Math.max(8, a - c), i.yStop) ? st() : null;
}
const le = {
  "price-range": {
    spec: { kind: "price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => Aa(t, e, r, n, o, t.style, i),
    hit: Jn(Ca)
  },
  "date-range": {
    spec: { kind: "date-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
    scene: (t, e, { h: n, coords: o, selected: i }) => Ta(t, e, i, n, t.style, o),
    hit: Jn(Pa)
  },
  "date-and-price-range": {
    spec: { kind: "date-and-price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: S, fillBackground: !0, backgroundColor: S, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: S, customTextSize: 12 } },
    scene: (t, e, { h: n, coords: o, selected: i }) => Sa(t, e, i, n, t.style, o),
    hit: Jn(Ba)
  },
  "long-position": {
    // Risk / reward factory style: lines #808080 1px, text white 12px,
    // stop #F23645 / target #089981 at 80 transparency, price labels on.
    spec: { kind: "long-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: J, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
    scene: (t, e, { coords: n, selected: o }) => Ai(t, e, o, "long", t.style, n),
    hit: (t, e, n, o) => Le(Pi(t, e, n, o), o.selected)
  },
  "short-position": {
    spec: { kind: "short-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: J, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
    scene: (t, e, { coords: n, selected: o }) => Ai(t, e, o, "short", t.style, n),
    hit: (t, e, n, o) => Le(Pi(t, e, n, o), o.selected)
  },
  "position-forecast": {
    // forecast: p0 = entry, p1 = target (vector + success/failure zones)
    // Factory: blue (#2962FF) line and balloons, white texts, green / red
    // status banners, transparency 10.
    spec: { kind: "position-forecast", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#2962FF", transparency: 10, sourceTextColor: "#ffffff", sourceBackColor: "#2962FF", sourceStrokeColor: "#2962FF", targetTextColor: "#ffffff", targetBackColor: "#2962FF", targetStrokeColor: "#2962FF", successTextColor: "#ffffff", successBackground: "#4caf50", failureTextColor: "#ffffff", failureBackground: "#F23645" } },
    scene: (t, e, { w: n, coords: o, selected: i }) => ga(t, e, i, n, t.style, o),
    hit: $((t, [e, n], o) => Po($r(e, n), o, O(t.style)))
  }
}, Rn = 0.9, Qe = (t, e) => ({ t: "hit", a: t, b: e, width: 12 });
function Ea(t, e, { w: n, selected: o }) {
  const i = t.style, r = e[0], l = ws(r.y, n, i), s = Ro("cut", zo(l, i.vertLabelsAlign ?? "middle"));
  return [
    Qe({ x: 0, y: r.y }, { x: n, y: r.y }),
    ...s.items,
    { t: "line", a: { x: 0, y: r.y }, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: z(i), clip: s.clip },
    ...l ? [j(l, i.textColor ?? i.color, i.bold, i.italic)] : [],
    // Horizontal line: the anchor sits at 90% of the pane width.
    ...o ? [{ t: "anchors", pts: [{ x: Rn * n, y: r.y }], squares: xe.single }] : []
  ];
}
function Ia(t, e, { h: n, selected: o }) {
  var u;
  const i = t.style, r = e[0], l = i.vertLabelsAlign ?? "middle", s = i.horzLabelsAlign ?? "center", c = i.textOrientation === "horizontal", a = l === "top" ? n : l === "middle" ? n / 2 : 0, h = i.text ? K(c ? {
    x: r.x,
    y: a,
    text: i.text,
    fs: i.fontSize ?? 14,
    bold: i.bold,
    italic: i.italic,
    horz: s === "left" ? "right" : s === "right" ? "left" : "center",
    vert: l === "top" ? "bottom" : l === "bottom" ? "top" : "middle",
    offsetX: 5
  } : {
    x: r.x,
    y: a,
    text: i.text,
    fs: i.fontSize ?? 14,
    bold: i.bold,
    italic: i.italic,
    horz: l === "top" ? "left" : l === "middle" ? "center" : "right",
    vert: s === "left" ? "bottom" : s === "right" ? "top" : "middle",
    angle: -Math.PI / 2
  }) : null, f = Ro("cut", c ? h && ((u = i.text) != null && u.trim()) ? h.poly : null : zo(h, l));
  return [
    Qe({ x: r.x, y: 0 }, { x: r.x, y: n }),
    ...f.items,
    { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: n }, stroke: i.color, strokeWidth: i.width, dash: z(i), clip: f.clip },
    ...h ? [j(h, i.textColor ?? i.color, i.bold, i.italic)] : [],
    // Vertical line: the anchor sits at 90% of the pane height.
    ...o ? [{ t: "anchors", pts: [{ x: r.x, y: Rn * n }], squares: xe.single }] : []
  ];
}
function $a(t, e, { w: n, h: o, selected: i }) {
  const r = t.style, l = e[0], s = z(r);
  return [
    Qe({ x: 0, y: l.y }, { x: n, y: l.y }),
    Qe({ x: l.x, y: 0 }, { x: l.x, y: o }),
    { t: "line", a: { x: 0, y: l.y }, b: { x: n, y: l.y }, stroke: r.color, strokeWidth: r.width, dash: s },
    { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: o }, stroke: r.color, strokeWidth: r.width, dash: s },
    ...i ? [{ t: "anchors", pts: [l] }] : []
  ];
}
function Ra(t, e, { w: n, selected: o }) {
  const i = t.style, r = e[0], l = ks(r, n, i), s = Ro("cut", zo(l, i.vertLabelsAlign ?? "top"));
  return [
    Qe(r, { x: n, y: r.y }),
    ...s.items,
    { t: "line", a: r, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: z(i), clip: s.clip },
    ...l ? [j(l, i.textColor ?? i.color, i.bold, i.italic)] : [],
    ...o ? [{ t: "anchors", pts: [r] }] : []
  ];
}
const yn = (t, e, n) => nt([t], e) ?? (n ? { hit: "body" } : null), Ue = {
  "horizontal-line": {
    spec: { kind: "horizontal-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + H", defaults: { width: 2, textColor: "#2962ff", showPriceLabels: !0 } },
    scene: Ea,
    hit: (t, [e], n, { w: o }) => yn({ x: Rn * o, y: e.y }, n, Math.abs(n.y - e.y) <= O(t.style))
  },
  "horizontal-ray": {
    spec: { kind: "horizontal-ray", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + J", defaults: { width: 2, showPriceLabels: !0 } },
    scene: Ra,
    // Only from the anchor to the right, where the ray is.
    hit: (t, [e], n) => yn(e, n, n.x >= e.x - he() && Math.abs(n.y - e.y) <= O(t.style))
  },
  "vertical-line": {
    spec: { kind: "vertical-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + V", defaults: { width: 2, textColor: "#2962ff", showTime: !0, extendLine: !0 } },
    scene: Ia,
    hit: (t, [e], n, { h: o }) => yn({ x: e.x, y: Rn * o }, n, Math.abs(n.x - e.x) <= O(t.style))
  },
  "cross-line": {
    spec: { kind: "cross-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + C", defaults: { width: 2, textColor: "#ffffff", showPriceLabels: !0, showTime: !0 } },
    scene: $a,
    hit: (t, [e], n) => yn(e, n, Math.min(Math.abs(n.y - e.y), Math.abs(n.x - e.x)) <= O(t.style))
  }
}, za = [
  { font: 11, circle: 14, bold: !0 },
  { font: 16, circle: 22, bold: !1 },
  { font: 18, circle: 22, bold: !1 },
  { font: 20, circle: 28, bold: !1 },
  { font: 24, circle: 36, bold: !0 }
], Da = {
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, Bi = ["0", "i", "ii", "iii", "iv", "v"];
function Oa(t, e) {
  const n = Da[t] ?? [];
  return t === "elliott-impulse" ? e === 1 ? Bi : e === 3 ? Bi.map((o) => o.toUpperCase()) : n : e % 2 === 1 ? n.map((o) => o.toLowerCase()) : n;
}
function xl(t, e, n) {
  const i = 14 - Math.max(0, Math.min(14, Math.round(t.style.elliottDegree ?? ss))), r = Math.floor(i / 3), l = ["", "brackets", "circle"][i % 3], s = za[r], c = Oa(t.kind, r), a = 10 + s.circle / 2, h = e.length > 2 ? Math.sign(e[2].y - e[1].y) : 1, f = [];
  return e.forEach((u, p) => {
    if (p === 0 && !n) return;
    const d = p % 2 === 0 ? h : -h, x = c[p] ?? String(p);
    f.push({
      index: p,
      text: l === "brackets" ? `(${x})` : x,
      cx: u.x,
      cy: u.y + (d === 1 ? a : -a),
      radius: s.circle / 2,
      font: s.font,
      bold: s.bold,
      deco: l
    });
  }), f;
}
const Go = {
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
}, Wa = /* @__PURE__ */ new Set([
  "polyline"
]);
function Ha(t, e, n, o) {
  const i = [];
  if (o.showWave !== !1)
    i.push({ t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, o.width) }), i.push({ t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o), join: "round", cap: "round" });
  else
    for (const r of e) i.push({ t: "circle", cx: r.x, cy: r.y, r: 12, fill: "transparent", stroke: "none" });
  for (const r of xl(t, e, n))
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
  return n && i.push({ t: "anchors", pts: e }), i;
}
function yl(t, e) {
  const n = t[e - 1] ?? t[e + 1] ?? t[e], o = t[e + 1] ?? t[e - 1] ?? t[e];
  return t[e].y <= Math.min(n.y, o.y) ? -8 : 16;
}
function zn(t, e, n, o, i) {
  const r = o.length * i.fontSize * 0.62 + 8, l = i.fontSize + 6, s = n < 0 ? e + n - l : n > 0 ? e + n : e - l / 2;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: t - r / 2, y: s, w: r, h: l, rx: 4, fill: i.bg },
      {
        t: "text",
        x: t,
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
function $t(t, e, n, o) {
  const i = e - t;
  if (Math.abs(i) < 1e-12) return "∞";
  const r = Math.pow(10, o);
  return it(Math.round(Math.abs((n - e) / i) * r) / r);
}
function ro(t, e, n, o) {
  return [
    { t: "hit", a: t, b: e, width: 12 },
    { t: "line", a: t, b: e, stroke: n, strokeWidth: o, dash: "2 3" }
  ];
}
function Ce(t, e, n, o, i, r) {
  return [
    ...ro(t[e], t[n], r.bg, o),
    zn((t[e].x + t[n].x) / 2, (t[e].y + t[n].y) / 2, 0, i, r)
  ];
}
const Ee = (t) => ({ bg: t.color, fg: t.textColor ?? "#ffffff", fontSize: t.fontSize ?? 12, bold: t.bold, italic: t.italic });
function gl(t, e, n) {
  const o = Ee(n), i = [];
  return t.forEach((r, l) => {
    e[l] && i.push(zn(r.x, r.y, yl(t, l) < 0 ? -5 : 5, e[l], o));
  }), i;
}
const en = (t) => ({ t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: 12 });
function _a(t, e, n, o) {
  const i = Ee(o), r = t.points.map((s) => s.price), l = [
    en(e),
    { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o), join: "round" }
  ];
  return e.length >= 3 && l.push(...Ce(e, 0, 2, o.width, $t(r[0], r[1], r[2], 3), i)), e.length >= 4 && l.push(...Ce(e, 1, 3, o.width, $t(r[1], r[2], r[3], 3), i)), l.push(...gl(e, Go[t.kind], o)), n && l.push({ t: "anchors", pts: e }), l;
}
function Na(t, e, n, o) {
  const i = t.kind === "cypher-pattern", r = Ee(o), l = o.backgroundColor ?? o.color, s = o.fillBackground === !1 ? 0 : et(o), c = t.points.map((h) => h.price), a = [];
  if (s > 0 && e.length >= 3 && a.push({ t: "polygon", pts: [e[0], e[1], e[2]], fill: l, fillOpacity: s, stroke: "none" }), s > 0 && e.length >= 5 && a.push({ t: "polygon", pts: [e[2], e[3], e[4]], fill: l, fillOpacity: s, stroke: "none" }), a.push(en(e), { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o), join: "round" }), e.length >= 3 && a.push(...Ce(e, 0, 2, 1, $t(c[0], c[1], c[2], 3), r)), e.length >= 4 && a.push(...Ce(e, 1, 3, 1, i ? $t(c[1], c[0], c[3], 3) : $t(c[1], c[2], c[3], 3), r)), e.length >= 5) {
    const h = i ? $t(c[0], c[2], c[4], 3) : $t(c[0], c[1], c[4], 3);
    a.push(
      ...ro(e[0], e[4], o.color, 1),
      ...ro(e[2], e[4], o.color, 1),
      zn((e[2].x + e[4].x) / 2, (e[2].y + e[4].y) / 2, 0, $t(c[2], c[3], c[4], 3), r),
      zn((e[0].x + e[4].x) / 2, (e[0].y + e[4].y) / 2, 0, h, r)
    );
  }
  return a.push(...gl(e, Go[t.kind], o)), n && a.push({ t: "anchors", pts: e }), a;
}
function Fa(t, e, n, o) {
  const i = Ee(o), r = t.points.map((s) => s.price), l = [
    en(e),
    { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o), join: "round" }
  ];
  return e.length >= 4 && l.push(...Ce(e, 1, 3, o.width, $t(r[1], r[2], r[3], 2), i)), e.length >= 6 && l.push(...Ce(e, 3, 5, o.width, $t(r[3], r[4], r[5], 2), i)), n && l.push({ t: "anchors", pts: e }), l;
}
function se(t, e, n, o) {
  const i = o.fontSize / 3, r = Jt(n, o.fontSize, !!o.bold, !!o.italic) + 2 * i, l = o.fontSize + 2 * i, s = e ? t.y - 5 - l : t.y + 5;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: t.x - r / 2, y: s, w: r, h: l, rx: 4, fill: o.bg },
      {
        t: "text",
        x: t.x,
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
function Ya(t, e, n) {
  const [o, i, r, l] = t, s = Ee(n);
  let c = null;
  if (Math.abs(r.x - o.x) >= 1 && Math.abs(l.x - i.x) >= 1) {
    const h = (r.y - o.y) / (r.x - o.x), f = (l.y - i.y) / (l.x - i.x);
    if (Math.abs(h - f) >= 1e-6) {
      let u = Math.min(o.x, i.x, r.x, l.x), p = { x: u, y: o.y + (u - o.x) * h }, d = { x: u, y: i.y + (u - i.x) * f };
      const x = (i.y - o.y + (o.x * h - i.x * f)) / (h - f);
      x < u && (u = Math.max(o.x, i.x, r.x, l.x), p = { x: u, y: o.y + (u - o.x) * h }, d = { x: u, y: i.y + (u - i.x) * f }), c = [p, d, { x, y: o.y + (x - o.x) * h }];
    }
  }
  const a = [en(t)];
  return c && a.push({
    t: "polygon",
    pts: c,
    fill: n.fillBackground === !1 ? "none" : n.backgroundColor ?? n.color,
    fillOpacity: et({ ...n, transparency: n.transparency ?? 85 }),
    stroke: n.color,
    strokeWidth: n.width,
    dash: z({ ...n, lineStyle: "dotted" }),
    inert: !0
  }), a.push(
    { t: "polyline", pts: t, fill: "none", stroke: n.color, strokeWidth: n.width, join: "round" },
    se(o, i.y > o.y, "A", s),
    se(i, i.y < o.y, "B", s),
    se(r, r.y < i.y, "C", s),
    se(l, l.y < r.y, "D", s)
  ), e && a.push({ t: "anchors", pts: t }), a;
}
function Ei(t, e, n, o) {
  const i = { x: e.x - t.x, y: e.y - t.y }, r = { x: o.x - n.x, y: o.y - n.y }, l = i.x * r.y - i.y * r.x;
  if (Math.abs(l) < 1e-9) return null;
  const s = ((n.x - t.x) * i.y - (n.y - t.y) * i.x) / l;
  return s < 0 || s > 1 ? null : { x: n.x + r.x * s, y: n.y + r.y * s };
}
function Ua(t, e, n, o = null) {
  const i = et({ ...n, transparency: n.transparency ?? 85 }), r = n.backgroundColor ?? n.color, [l, s, c, a, h, f, u] = t, p = Ei(c, h, l, s), d = Ei(c, h, f, u), x = (b, w) => ({ x: b.x + (w.x - b.x) * 10, y: b.y + (w.y - b.y) * 10 }), y = Ee(n), g = (b, w, k) => ({ t: "polygon", pts: [b, w, k], fill: r, fillOpacity: i, stroke: "none", inert: !0 }), m = [en(t)];
  return n.fillBackground !== !1 && (m.push(g(c, a, h)), p && m.push(g(p, s, c)), d && m.push(g(h, f, d))), m.push(
    { t: "line", a: p ?? x(h, c), b: d ?? x(c, h), stroke: n.color, strokeWidth: n.width, dash: z({ ...n, lineStyle: "dotted" }), inert: !0 },
    { t: "polyline", pts: t, fill: "none", stroke: n.color, strokeWidth: n.width, dash: z(n), join: "round" },
    se(s, s.y < l.y, X(o, { id: "caption", text: "Left Shoulder" }), y),
    se(a, a.y < c.y, X(o, { id: "caption", text: "Head" }), y),
    se(f, f.y < h.y, X(o, { id: "caption", text: "Right Shoulder" }), y)
  ), e && m.push({ t: "anchors", pts: t }), m;
}
function Va(t, e = 5) {
  if (t.length < 2) return t;
  const n = Math.max(1, e), o = [t[0]];
  for (let r = 1; r < t.length; r++) {
    const l = t[r].x - t[r - 1].x, s = t[r].y - t[r - 1].y, c = Math.hypot(l, s), a = Math.min(5, Math.floor(c / n));
    for (let h = 0; h < a - 1; h++) o.push({ x: t[r - 1].x + l / a * h, y: t[r - 1].y + s / a * h });
    o.push(t[r]);
  }
  const i = new Array(o.length);
  for (let r = 0; r < o.length; r++) {
    let l = 0, s = 0;
    for (let c = 0; c < n; c++) {
      const a = o[Math.max(r - c, 0)], h = o[Math.min(r + c, o.length - 1)];
      l += a.x + h.x, s += a.y + h.y;
    }
    i[r] = { x: l * 0.5 / n, y: s * 0.5 / n };
  }
  return i.push(o[o.length - 1]), i;
}
function Ga(t, e, n, o, i = null) {
  if (t.kind === "triangle-pattern" && e.length >= 4) return Ya(e, n, o);
  if (t.kind === "head-and-shoulders" && e.length >= 7) return Ua(e, n, o, i);
  if (t.kind === "abcd-pattern" && e.length >= 2) return _a(t, e, n, o);
  if ((t.kind === "xabcd-pattern" || t.kind === "cypher-pattern") && e.length >= 2) return Na(t, e, n, o);
  if (t.kind === "three-drives-pattern" && e.length >= 2) return Fa(t, e, n, o);
  if (t.kind.startsWith("elliott-")) return Ha(t, e, n, o);
  const r = Go[t.kind], l = Wa.has(t.kind) && t.closed === !0, s = t.kind === "highlighter", c = t.kind === "brush" || s, a = o.width, h = c ? Va(e) : e, f = c ? void 0 : z(o), u = c && e.length > 1 ? [e[0], e[e.length - 1]] : e, p = [];
  if (l) {
    const d = o.backgroundColor ?? o.color, x = o.fillBackground !== void 0 ? et(o) : 0.08;
    p.push(
      { t: "polygon", pts: h, fill: d, fillOpacity: x, stroke: "transparent", strokeWidth: 12 },
      { t: "polygon", pts: h, fill: d, fillOpacity: x, stroke: o.color, strokeWidth: o.width, dash: f, join: "round" }
    );
  } else {
    t.kind === "brush" && o.fillBackground === !0 && p.push({ t: "polygon", pts: h, fill: o.backgroundColor ?? o.color, fillOpacity: et(o), stroke: "none", inert: !0 }), p.push(
      { t: "polyline", pts: h, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, a) },
      { t: "polyline", pts: h, fill: "none", stroke: o.color, strokeWidth: a, strokeOpacity: s ? 0.2 : 1, dash: f, join: "round", cap: "round" }
    );
    const d = (y, g) => {
      const m = Math.hypot(g.x - y.x, g.y - y.y), w = (o.lineStyle ?? "solid") === "solid" && m >= 1 ? { x: y.x + (g.x - y.x) * (m + o.width / 2) / m, y: y.y + (g.y - y.y) * (m + o.width / 2) / m } : g;
      return { t: "path", d: Un(y, w, o.width), fill: "none", stroke: o.color, strokeWidth: o.width, dash: f, join: "round", cap: "round", inert: !0 };
    }, x = t.kind === "path" || t.kind === "brush";
    x && h.length > 1 && (o.leftEnd ?? 0) === 1 && p.push(d(h[1], h[0])), x && h.length > 1 && (o.rightEnd ?? (t.kind === "path" ? 1 : 0)) === 1 && p.push(d(h[h.length - 2], h[h.length - 1]));
  }
  return r && e.forEach((d, x) => {
    p.push({ t: "text", x: d.x, y: d.y + yl(e, x), text: r[x] ?? String(x + 1), size: 11, fill: o.color, anchor: "middle" });
  }), n && p.push({ t: "anchors", pts: u }), p;
}
const Q = (t, e, { coords: n, selected: o }) => Ga(t, e, o, t.style, n), qt = (t, e, n) => G(pe(e), n, O(t.style)) ? P : null, lo = (t, e, n) => wt(t) && e.length >= 3 && Hn(n.x, n.y, e), Ii = (t, e, n) => qt(t, e, n) ?? (lo(t, e.slice(0, 3), n) || e.length >= 5 && lo(t, e.slice(2, 5), n) ? st() : null), ml = (t, e, n) => qt(t, e, n) ?? (lo(t, e, n) ? st() : null);
function Xa(t, e, n) {
  return t.closed !== !0 || !wt(t) || e.length < 2 ? qt(t, e, n) : ml(t, [...e, e[0]], n);
}
function Ne(t, e, n, { selected: o }) {
  const i = xl(t, e, o).find((r) => Pe(n, r.cx - r.radius, r.cy - r.radius, r.cx + r.radius, r.cy + r.radius));
  return i ? { hit: "handle", handleIndex: i.index } : t.style.showWave === !1 ? null : qt(t, e, n);
}
function $i(t, e, n) {
  if (!e.length) return null;
  const o = e.length - 1, i = nt([e[0], e[o]], n);
  return (i == null ? void 0 : i.hit) === "handle" ? { hit: "handle", handleIndex: i.handleIndex === 0 ? 0 : o } : Po(e, n, O(t.style));
}
const at = {
  "abcd-pattern": {
    // Factories: abcd teal green + white labels; xabcd / cypher blue line +
    // background @ transparency 85, white labels.
    spec: { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: tt, width: 2, textColor: "#ffffff", fontSize: 12 } },
    scene: Q,
    hit: ie($(qt), Q)
  },
  "xabcd-pattern": {
    spec: { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
    scene: Q,
    hit: ie($(Ii), Q)
  },
  "cypher-pattern": {
    spec: { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
    scene: Q,
    hit: ie($(Ii), Q)
  },
  "head-and-shoulders": {
    spec: { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: tt, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: tt, transparency: 85 } },
    scene: Q,
    hit: $(qt)
  },
  "triangle-pattern": {
    spec: { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: gn, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: gn, transparency: 85 } },
    scene: Q,
    hit: $(ml)
  },
  "three-drives-pattern": {
    spec: { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: gn, width: 2, textColor: "#ffffff", fontSize: 12 } },
    scene: Q,
    hit: ie($(qt), Q)
  },
  "elliott-impulse": {
    spec: { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
    scene: Q,
    hit: $(Ne)
  },
  "elliott-correction": {
    spec: { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
    scene: Q,
    hit: $(Ne)
  },
  "elliott-triangle": {
    spec: { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: ht, width: 2 } },
    scene: Q,
    hit: $(Ne)
  },
  "elliott-double-combo": {
    spec: { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
    scene: Q,
    hit: $(Ne)
  },
  "elliott-triple-combo": {
    spec: { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
    scene: Q,
    hit: $(Ne)
  },
  polyline: {
    spec: { kind: "polyline", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { color: rt, width: 2, fillBackground: !0, transparency: 80 } },
    scene: Q,
    hit: $(Xa)
  },
  path: {
    // Path factory: width 2, no left end, arrow right end.
    spec: { kind: "path", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
    scene: Q,
    hit: $(qt)
  },
  brush: {
    // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
    // cyan at transparency 80), no line ends.
    spec: { kind: "brush", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: rt, width: 2, fillBackground: !1, backgroundColor: rt, transparency: 80, leftEnd: 0, rightEnd: 0 } },
    scene: Q,
    hit: ie($i, Q)
  },
  highlighter: {
    spec: { kind: "highlighter", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: "#f23645", width: 20 } },
    scene: Q,
    hit: ie($i, Q)
  }
};
function bl(t, e, n) {
  const [o, i] = e;
  if (!t.text || !o || !i) return null;
  const r = t.style, l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y), h = !!r.extendLeft, f = !!r.extendRight, u = (l <= n || h) && (s >= 0 || f), p = r.fontSize ?? 14, d = p / 3, x = r.horzLabelsAlign ?? "center", y = r.vertLabelsAlign ?? "middle", g = y === "middle", m = g ? d : 0, w = {
    x: x === "left" ? h ? u ? 0 : s : l : x === "right" ? f ? u ? n : l : s : ((h && u ? 0 : l) + (f && u ? n : s)) / 2,
    y: g ? (c + a) / 2 : y === "top" ? a : c,
    text: t.text,
    fs: p,
    bold: r.bold,
    italic: r.italic,
    vert: y,
    horz: x,
    padV: d,
    padH: m,
    wrapWidth: g ? (f ? n : s) - (h ? 0 : l) - 2 * m : void 0,
    maxHeight: g ? a - c : void 0
  }, k = K(w);
  if (x === "left" && h || x === "right" && f) {
    const v = h ? 0 : Math.max(l, 0), L = (f ? n : Math.min(s, n)) - v - k.box.width;
    if (L < 0) return K({ ...w, offsetX: L });
  }
  return k;
}
function wl(t, e) {
  const [n, o, i] = t, r = o.x - n.x, l = o.y - n.y, s = Math.hypot(r, l) || 1, c = l / s, a = -r / s;
  if (e) {
    const f = i ? Math.abs((i.x - n.x) * c + (i.y - n.y) * a) : 0;
    return [
      { x: n.x + c * f, y: n.y + a * f },
      { x: o.x + c * f, y: o.y + a * f },
      { x: o.x - c * f, y: o.y - a * f },
      { x: n.x - c * f, y: n.y - a * f }
    ];
  }
  const h = i ? (i.x - o.x) * -c + (i.y - o.y) * -a : 0;
  return [n, o, { x: o.x - c * h, y: o.y - a * h }, { x: n.x - c * h, y: n.y - a * h }];
}
const ja = 0.06;
function Xn(t, e) {
  const n = Je(t);
  return e && n.fillOpacity > 0 ? { fill: n.fill, fillOpacity: Math.min(1, n.fillOpacity + ja) } : n;
}
function kl(t, e, n, o) {
  return t.text ? [{
    t: "text",
    x: e,
    y: n,
    text: t.text,
    size: o.fontSize ?? 14,
    fill: o.textColor ?? o.color,
    anchor: "middle",
    baseline: "middle",
    weight: o.bold ? 700 : 400,
    fontStyle: o.italic ? "italic" : "normal",
    inert: !0
  }] : [];
}
function qa(t, e) {
  if (t.length < 2) return [];
  const n = [];
  return e.leftEnd === 1 && n.push(...Pn(t[1], t[0], e)), e.rightEnd === 1 && n.push(...Pn(t[t.length - 2], t[t.length - 1], e)), n;
}
const so = (t) => t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" "), gt = (t, e, n) => t ? [n ? { t: "anchors", pts: e, squares: n } : { t: "anchors", pts: e }] : [];
function Za(t, e, n, o, i, r) {
  const [l, s] = e, c = i.extendLeft ? -i.width : Math.min(l.x, s.x), a = i.extendRight ? o + i.width : Math.max(l.x, s.x), h = Math.min(l.y, s.y), f = Math.max(l.y, s.y), u = Xn(i, r), p = bl(t, e, o), d = i.rectMiddleLine, x = [{
    t: "rect",
    x: c,
    y: h,
    w: a - c,
    h: f - h,
    fill: u.fill,
    fillOpacity: u.fillOpacity,
    stroke: i.color,
    strokeWidth: i.width,
    dash: z(i)
  }];
  if (d != null && d.visible) {
    const y = p && (i.vertLabelsAlign ?? "middle") === "middle" && tn(p.lines) ? p.poly : null, g = y && y.length ? "mid" : void 0;
    g && x.push({ t: "clip", name: g, polys: [y] });
    const m = Math.floor((h + f) / 2);
    x.push({
      t: "line",
      a: { x: c, y: m },
      b: { x: a, y: m },
      stroke: d.color,
      strokeWidth: d.width,
      dash: z({ ...i, lineStyle: d.style, width: d.width }),
      cap: "butt",
      clip: g,
      inert: !0
    });
  }
  return p && x.push(j(p, i.textColor ?? i.color, i.bold, i.italic)), x.push(...gt(n, [...xt(l, s), ...rr(l, s)], xe.rectangle)), x;
}
function Ka(t, e, n, o) {
  const i = t.fmt === 2, r = wl(e, i), l = Je(o), s = i ? [e[0], e[1], ...r] : e;
  return [
    { t: "polygon", pts: r, fill: l.fill, fillOpacity: l.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: z(o), join: "round" },
    ...gt(n, s)
  ];
}
function Qa(t, e, n, o, i) {
  const [r, l] = e, s = Math.hypot(l.x - r.x, l.y - r.y), c = Xn(o, i);
  return [
    { t: "circle", cx: r.x, cy: r.y, r: Math.max(0, s), fill: c.fill, fillOpacity: c.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: z(o) },
    ...kl(t, r.x, r.y, o),
    ...gt(n, e)
  ];
}
function Ja(t, e, n, o, i) {
  const [r, l, s] = e, c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, h = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), f = Math.atan2(l.y - r.y, l.x - r.x), u = -Math.sin(f), p = Math.cos(f), d = Math.max(1, Math.abs((s.x - c) * u + (s.y - a) * p)), x = f * 180 / Math.PI, y = Xn(o, i);
  return [
    {
      t: "group",
      transform: `rotate(${x} ${c} ${a})`,
      items: [
        { t: "ellipse", cx: c, cy: a, rx: h, ry: d, fill: "transparent", stroke: "transparent", strokeWidth: 12 },
        { t: "ellipse", cx: c, cy: a, rx: h, ry: d, fill: y.fill, fillOpacity: y.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: z(o) }
      ]
    },
    ...kl(t, c, a, o),
    ...gt(n, e)
  ];
}
function th(t, e, n, o) {
  const i = Xn(n, o);
  return [
    { t: "polygon", pts: t, fill: i.fill, fillOpacity: i.fillOpacity, stroke: n.color, strokeWidth: n.width, dash: z(n), join: "round" },
    ...gt(e, t)
  ];
}
function eh(t, e, n) {
  const [o, i] = t, r = z(n), l = t.length === 3 ? or(o, i, t[2]) : null;
  if (!l)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" }, ...gt(e, t)];
  const s = so(l), c = Je(n);
  return [
    // fill closes back to the chord start; only the arc itself is stroked
    { t: "path", d: `${s} Z`, fill: c.fill, fillOpacity: c.fillOpacity, stroke: "none" },
    { t: "path", d: s, fill: "none", stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" },
    ...gt(e, t)
  ];
}
function Ri(t, e, n, o) {
  const { controls: i, handles: r } = So(t.fmt, e), l = i.length === 4 ? ir : nr, s = l(i, !!o.extendLeft, !!o.extendRight), c = o.extendLeft || o.extendRight ? l(i) : s, a = [];
  if (o.fillBackground) {
    const h = Je(o);
    a.push({ t: "path", d: so(c) + " Z", fill: h.fill, fillOpacity: h.fillOpacity, stroke: "none" });
  }
  return a.push({ t: "path", d: so(s), fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o), cap: "round" }), a.push(...qa(c, o), ...gt(n, r)), a;
}
function nh(t, e, n) {
  const [o, i, r] = t, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (!r || l < 1e-6)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width }, ...gt(e, t)];
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let h = c - s;
  for (; h > Math.PI; ) h -= 2 * Math.PI;
  for (; h < -Math.PI; ) h += 2 * Math.PI;
  const f = [];
  for (let p = 0; p <= 32; p++) {
    const d = s + h * p / 32;
    f.push({ x: o.x + Math.cos(d) * l, y: o.y + Math.sin(d) * l });
  }
  const u = n.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (n.transparency ?? 80)) / 100));
  return [
    {
      t: "radialGradient",
      name: "sector",
      idPrefix: "sector-grad-",
      cx: o.x,
      cy: o.y,
      r: l,
      stops: [
        { offset: 0, color: n.sectorColor1 ?? "#2962ff", opacity: u },
        { offset: 1, color: n.sectorColor2 ?? "#9c27b0", opacity: u }
      ]
    },
    { t: "polygon", pts: [o, ...f], fillRef: "sector", stroke: "none" },
    { t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width },
    { t: "line", a: o, b: a, stroke: n.color, strokeWidth: n.width },
    { t: "polyline", pts: f, fill: "none", stroke: n.color, strokeWidth: n.width },
    ...gt(e, t)
  ];
}
function oh(t, e, n, o, i) {
  const [r, l] = t, s = l.x - r.x, c = z(i), a = [{ t: "line", a: r, b: l, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  if (Math.abs(s) >= 2)
    for (let h = r.x; s > 0 ? h <= n + 2 : h >= -2; h += s)
      a.push({ t: "line", a: { x: h, y: 0 }, b: { x: h, y: o }, stroke: i.color, strokeWidth: i.width, dash: c });
  return a.push(...gt(e, t)), a;
}
function ih(t, e, n, o) {
  const i = er(t[0], t[1], n), r = [];
  return i.length >= 2 && r.push({ t: "polyline", pts: i, fill: "none", stroke: o.color, strokeWidth: o.width, dash: z(o) }), r.push(...gt(e, t)), r;
}
function rh(t, e, n, o) {
  const [i, r] = t, l = Math.abs(r.x - i.x), s = l / 2, c = z(o), a = Je(o), h = i.y, f = [];
  if (l >= 2) {
    const u = Math.min(i.x, r.x), p = Math.floor(-u / l) - 1, d = Math.ceil((n - u) / l) + 1;
    for (let x = p; x <= d; x++) {
      const y = u + x * l;
      a.fillOpacity > 0 && f.push({ t: "path", d: `M ${y} ${h} A ${s} ${s} 0 0 1 ${y + l} ${h} Z`, fill: a.fill, fillOpacity: a.fillOpacity, stroke: "none", inert: !0 }), f.push({ t: "path", d: `M ${y} ${h} A ${s} ${s} 0 0 1 ${y + l} ${h}`, fill: "none", stroke: o.color, strokeWidth: o.width, dash: c });
    }
  }
  return f.push(...gt(e, t)), f;
}
function lh(t, e, n, o, i) {
  var y;
  const r = cr(e, n, !0);
  if ((r == null ? void 0 : r.hit) === "handle") return r;
  const l = t.style, [s, c] = e, a = l.width ?? 1, h = l.extendLeft ? -a : Math.min(s.x, c.x), f = l.extendRight ? o + a : Math.max(s.x, c.x), u = Math.min(s.y, c.y), p = Math.max(s.y, c.y);
  if (Nn(n, [{ x: h, y: u }, { x: f, y: u }, { x: f, y: p }, { x: h, y: p }], i)) return { hit: "body" };
  const x = (y = bl(t, e, o)) == null ? void 0 : y.box;
  return x && Dt(n, x) ? { hit: "body" } : wt(t) && n.x >= h && n.x <= f && n.y >= u && n.y <= p ? st() : null;
}
function sh(t, e, n, o) {
  const i = nt(e, n);
  if (i) return i;
  const [r, l] = e, s = Math.hypot(l.x - r.x, l.y - r.y), c = Math.hypot(n.x - r.x, n.y - r.y);
  return Math.abs(c - s) <= o ? { hit: "body" } : c < s && wt(t) ? st() : null;
}
function ch(t, e, n, o) {
  const i = nt(e, n);
  if (i) return i;
  const [r, l, s] = e;
  if (!s) return null;
  const c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, h = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), f = Math.atan2(l.y - r.y, l.x - r.x), u = -Math.sin(f), p = Math.cos(f), d = Math.max(1, Math.abs((s.x - c) * u + (s.y - a) * p)), x = n.x - c, y = n.y - a, g = x * Math.cos(-f) - y * Math.sin(-f), m = x * Math.sin(-f) + y * Math.cos(-f);
  return (g / (h + o)) ** 2 + (m / (d + o)) ** 2 > 1 ? null : h > o && d > o && (g / (h - o)) ** 2 + (m / (d - o)) ** 2 < 1 ? wt(t) ? st() : null : { hit: "body" };
}
function ah(t, e, n, o) {
  const i = t.fmt === 2, r = wl(e, i), l = i ? [e[0], e[1], ...r] : e, s = nt(l, n);
  return s || (Nn(n, r, o) ? { hit: "body" } : wt(t) && Hn(n.x, n.y, r) ? st() : null);
}
function zi(t, e, n) {
  const { controls: o, handles: i } = So(t.fmt, e), { extendLeft: r, extendRight: l } = t.style, s = o.length === 4 ? ir : nr;
  return Sn(s(o, !!r, !!l), i, n, O(t.style));
}
function hh(t, e, n, o) {
  const i = nt(e, n);
  return i || (Nn(n, e, o) ? { hit: "body" } : wt(t) && e.length >= 3 && Hn(n.x, n.y, e) ? st() : null);
}
function fh(t, e, n, o) {
  const i = nt(e, n);
  if (i) return i;
  const [r, l, s] = e;
  if (!s) return zt(n.x, n.y, r, l) <= o ? { hit: "body" } : null;
  const c = Math.hypot(l.x - r.x, l.y - r.y);
  if (c < 1e-6) return null;
  const a = Math.atan2(l.y - r.y, l.x - r.x), h = Math.atan2(s.y - r.y, s.x - r.x), f = { x: r.x + Math.cos(h) * c, y: r.y + Math.sin(h) * c };
  if (zt(n.x, n.y, r, l) <= o || zt(n.x, n.y, r, f) <= o) return { hit: "body" };
  let u = h - a;
  for (; u > Math.PI; ) u -= 2 * Math.PI;
  for (; u < -Math.PI; ) u += 2 * Math.PI;
  const p = Math.hypot(n.x - r.x, n.y - r.y);
  let d = Math.atan2(n.y - r.y, n.x - r.x) - a;
  for (; d > Math.PI; ) d -= 2 * Math.PI;
  for (; d < -Math.PI; ) d += 2 * Math.PI;
  return (u >= 0 ? d >= -0.05 && d <= u + 0.05 : d <= 0.05 && d >= u - 0.05) ? Math.abs(p - c) <= o ? { hit: "body" } : p < c && wt(t) ? st() : null : null;
}
function uh(t, e, n, o) {
  const i = nt(t, e);
  if (i) return i;
  const [r, l] = t, s = l.x - r.x;
  if (Math.abs(s) < 1e-3) return null;
  for (let c = r.x; s > 0 ? c <= n + o : c >= -o; c += s)
    if (Math.abs(e.x - c) <= o) return { hit: "body" };
  return zt(e.x, e.y, r, l) <= o ? { hit: "body" } : null;
}
function ph(t, e, n, o) {
  const i = nt(t, e);
  if (i) return i;
  const [r, l] = t, s = Math.abs(l.x - r.x);
  if (s < 1e-3) return null;
  const c = r.y;
  if (e.y - c > o) return null;
  const a = s / 2, h = Math.min(r.x, l.x), f = Math.floor(-h / s) - 1, u = Math.ceil((n - h) / s) + 1;
  for (let p = f; p <= u; p++) {
    const d = h + p * s + a, x = Math.hypot(e.x - d, e.y - c);
    if (Math.abs(x - a) <= o) return { hit: "body" };
  }
  return null;
}
const dt = {
  rectangle: {
    spec: { kind: "rectangle", pointCount: 2, preview: "rect", isBbox: !0, hotkey: "Alt + Shift + R", defaults: { color: "#9c27b0", width: 2, fillBackground: !0, backgroundColor: "#9c27b0", transparency: 50, rectMiddleLine: { visible: !1, color: "#9c27b0", width: 1, style: "dashed" } } },
    scene: (t, e, { w: n, selected: o, hovered: i }) => Za(t, e, o, n, t.style, i),
    hit: (t, e, n, { w: o, coords: i, selected: r }) => Le(lh(t, e, n, (i == null ? void 0 : i.timeAxis().width) || o, O(t.style)), r)
  },
  "rotated-rectangle": {
    spec: { kind: "rotated-rectangle", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#4caf50", width: 2, fillBackground: !0, backgroundColor: "#4caf50", transparency: 50 } },
    scene: (t, e, { selected: n }) => Ka(t, e, n, t.style),
    hit: (t, e, n) => ah(t, e, n, O(t.style))
  },
  circle: {
    spec: { kind: "circle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#ff9800", fillBackground: !0, backgroundColor: "#ff9800", transparency: 80 } },
    scene: (t, e, { selected: n, hovered: o }) => Qa(t, e, n, t.style, o),
    hit: (t, e, n, { selected: o }) => Le(sh(t, e, n, O(t.style)), o)
  },
  ellipse: {
    spec: { kind: "ellipse", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#f23645", fillBackground: !0, backgroundColor: "#f23645", transparency: 50 } },
    scene: (t, e, { selected: n, hovered: o }) => Ja(t, e, n, t.style, o),
    hit: (t, e, n, { selected: o }) => Le(ch(t, e, n, O(t.style)), o)
  },
  triangle: {
    spec: { kind: "triangle", pointCount: 3, preview: "none", isBbox: !1, defaults: { width: 2, color: "#089981", fillBackground: !0, backgroundColor: "#089981", transparency: 80 } },
    scene: (t, e, { selected: n, hovered: o }) => th(e, n, t.style, o),
    hit: (t, e, n) => hh(t, e, n, O(t.style))
  },
  arc: {
    spec: { kind: "arc", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#e91e63", fillBackground: !0, backgroundColor: "#e91e63", transparency: 80 } },
    scene: (t, e, { selected: n }) => eh(e, n, t.style),
    hit: (t, e, n) => Sn((e.length === 3 ? or(e[0], e[1], e[2]) : null) ?? [e[0], e[1]], e, n, O(t.style))
  },
  curve: {
    spec: { kind: "curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fillBackground: !1, backgroundColor: "#2962ff", transparency: 50 } },
    scene: (t, e, { selected: n }) => Ri(t, e, n, t.style),
    hit: zi
  },
  "double-curve": {
    spec: { kind: "double-curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#673ab7", width: 2, fillBackground: !1, backgroundColor: "#673ab7", transparency: 80 } },
    scene: (t, e, { selected: n }) => Ri(t, e, n, t.style),
    hit: zi
  },
  sector: {
    spec: { kind: "sector", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#9c9c9c", width: 2, fillBackground: !0, transparency: 80, sectorColor1: "#2962ff", sectorColor2: "#9c27b0" } },
    scene: (t, e, { selected: n }) => nh(e, n, t.style),
    hit: (t, e, n) => fh(t, e, n, O(t.style))
  },
  "cyclic-lines": {
    spec: { kind: "cyclic-lines", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#80ccdb", width: 2 } },
    scene: (t, e, { w: n, h: o, selected: i }) => oh(e, i, n, o, t.style),
    hit: (t, e, n, { w: o }) => uh(e, n, o, O(t.style))
  },
  "sine-line": {
    spec: { kind: "sine-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2 } },
    scene: (t, e, { w: n, selected: o }) => ih(e, o, n, t.style),
    hit: (t, e, n, { w: o }) => Sn(er(e[0], e[1], o), e, n, O(t.style))
  },
  "time-cycles": {
    spec: { kind: "time-cycles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2, fillBackground: !0, backgroundColor: "#6aa84f", transparency: 50 } },
    scene: (t, e, { w: n, selected: o }) => rh(e, o, n, t.style),
    hit: (t, e, n, { w: o }) => ph(e, n, o, O(t.style))
  }
}, su = 2e6, Di = 2e3, cu = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }, Zt = /* @__PURE__ */ new Map();
let Ml = () => Promise.reject(new Error("no image reader"));
const co = /* @__PURE__ */ new Set();
function au(t) {
  Ml = t;
}
function dh(t) {
  return co.add(t), () => co.delete(t);
}
function vl() {
  for (const t of co) t();
}
function xh(t) {
  return new Promise((e, n) => {
    const o = new Image();
    o.onload = () => e({ url: t, width: o.naturalWidth, height: o.naturalHeight }), o.onerror = () => n(new Error("image decode failed")), o.src = t;
  });
}
function Xo(t) {
  if (!t) return null;
  const e = Zt.get(t);
  return e && e !== "loading" && e !== "error" ? e : (e || (Zt.set(t, "loading"), Ml(t).then((n) => xh(URL.createObjectURL(n))).then(
    (n) => Zt.set(t, n),
    (n) => {
      Zt.set(t, "error"), console.warn("[image] read failed:", n);
    }
  ).then(vl)), null);
}
function yh(t) {
  return !!t && Zt.get(t) === "error";
}
function Ll(t, e) {
  const n = t.image, o = Xo(n == null ? void 0 : n.name);
  if (!n || !o || o.width > Di || o.height > Di) return null;
  const i = e.x + (n.dx ?? 0);
  return { left: i - n.cssWidth / 2, top: e.y - n.cssHeight / 2, right: i + n.cssWidth / 2, bottom: e.y + n.cssHeight / 2 };
}
function Al(t) {
  return [
    { x: t.left + 1, y: t.top + 1 },
    { x: t.right - 1, y: t.top + 1 },
    { x: t.left + 1, y: t.bottom - 1 },
    { x: t.right - 1, y: t.bottom - 1 }
  ];
}
const gh = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
function mh(t, e, n, o) {
  const i = Math.min(Math.min(1, n / 4 / t), Math.min(1, o / 4 / e));
  return { cssWidth: Math.round(i * t), cssHeight: Math.round(i * e) };
}
function hu(t, e) {
  (!Zt.has(t) || Zt.get(t) === "error") && Zt.set(t, e), vl();
}
function Tl(t, e, n, o) {
  const [i, r] = e, l = t.points[0];
  if (!i || !r || !l) return null;
  const s = Math.round(Math.atan2(r.y - i.y, r.x - i.x) * 180 / Math.PI), [c, a] = s >= -135 && s <= -45 ? ["center", "bottom"] : s > -45 && s < 45 ? ["left", "middle"] : s >= 45 && s <= 135 ? ["center", "top"] : ["right", "middle"], h = t.style, f = fe(l.price, n), u = X(o, {
    id: "price",
    text: f,
    price: l.price,
    digits: n
  });
  return K({
    x: r.x,
    y: r.y,
    text: u,
    fs: h.priceLabelFontSize ?? 12,
    bold: h.priceLabelBold,
    italic: h.priceLabelItalic,
    horz: c,
    vert: a,
    padV: 6,
    padH: 8
  });
}
const oe = { pole: "#808080", labelBg: "#0f0f0f", labelBorder: "#2e2e2e", labelText: "#dbdbdb", plateBorder: "#0f0f0f" };
function Sl(t, e) {
  const n = t.barAt(e.time);
  return n ? { high: n.high, low: n.low } : null;
}
function Cl(t, e, n) {
  const o = Sl(t, e), i = t.priceToY(e.price);
  if (i == null) return 50;
  let r = 1, l = n / 2;
  o ? (r = e.price >= o.low ? 1 : -1, l = t.priceToY(r === 1 ? o.high : o.low) ?? l) : r = i <= n / 2 ? 1 : -1;
  const s = r === 1 ? l : n - l, c = Math.min(n, Math.abs(i - l));
  return s > 0 ? Math.max(0, Math.min(100, 100 * c / s)) * r : 50 * r;
}
function bh(t, e, n, o) {
  const i = Math.min(e, Math.max(0, o === 1 ? n : e - n));
  return n - o * Math.abs(i * t / 100);
}
function jo(t, e, n, o) {
  const i = t.style, r = i.signpostPosition ?? 50, l = r >= 0 ? 1 : -1, s = Sl(n, t.points[0]), c = s ? n.priceToY(l === 1 ? s.high : s.low) : null, a = c != null, h = a ? c : o / 2, f = a ? h - l * 3 : o, u = i.fontSize ?? 12, p = (v) => K({
    x: e.x,
    y: v,
    text: Wt(t, n).text,
    fs: u,
    bold: i.bold,
    italic: i.italic,
    vert: l === 1 ? "top" : "bottom",
    horz: "center",
    padV: 6,
    padH: 8,
    wrapWidth: 134,
    lineSpacing: 3
  });
  let d = bh(r, o, h, l), x = p(d);
  const y = x.box.height, g = l === 1 ? Math.min(f - y, d) : Math.max(f + y, d);
  g !== d && (d = g, x = p(d));
  const m = i.showImage ? 80 : 0, b = d + (y + m) * l, w = d + (y + 10 + 35) * l, k = i.showImage ? [d + y * l, d + y * l + 10 * l] : null;
  return { l: x, anchor: { x: e.x, y: d }, poleStart: f, poleEnd: b, plateY: w, gap: k, n: l, x: e.x };
}
function Oi(t, e, n, o) {
  const i = e.yToPrice(o);
  return i == null ? null : Cl(e, { time: t.points[0].time, price: i }, n);
}
const ae = 8, Tt = 1, wh = 2, Pl = 120, Bl = 1.3, kh = "#2962ff", Mh = "rgba(41, 98, 255, 0.2)", Wi = 3, Me = 1024;
function vh(t) {
  return Me + (t.row == null ? 0 : t.row + 1) * Me + (t.col == null ? 0 : t.col + 1);
}
function El(t) {
  if (t < Me) return null;
  const e = t - Me, n = Math.floor(e / Me), o = e % Me;
  return { row: n === 0 ? null : n - 1, col: o === 0 ? null : o - 1 };
}
function te(t) {
  return t.tableCells ?? [["", "", ""], ["", "", ""], ["", "", ""]];
}
function nn(t) {
  var o;
  const e = ((o = te(t)[0]) == null ? void 0 : o.length) ?? 0, n = t.tableColWidths ?? [];
  return Array.from({ length: e }, (i, r) => n[r] ?? Pl);
}
function qo(t) {
  const e = te(t).length, n = t.tableRowHeights ?? [];
  return Array.from({ length: e }, (o, i) => n[i] ?? 0);
}
const Il = (t) => t.fontSize ?? 14, $l = (t) => Jt("0", t, !1, !1);
function Lh(t) {
  return $l(t) + 2 * ae + 2 * Tt;
}
function Rl(t) {
  return t + 2 * ae + Tt;
}
function Ah(t, e) {
  return Math.max(t - 2 * ae - 2 * Tt, $l(e));
}
function zl(t, e, n) {
  return t === "" ? [] : Fn(t, n, !1, !1, Ah(e, n));
}
function Th(t, e) {
  return t * e + (t - 1) * e * (Bl - 1) + 2 * ae + 2 * Tt;
}
function Dl(t, e = te(t), n = nn(t)) {
  const o = Il(t), i = qo(t), r = [];
  return { heights: i.map((s, c) => {
    var h;
    let a = Rl(o);
    for (let f = 0; f < n.length; f++) a = Math.max(a, Th(zl(((h = e[c]) == null ? void 0 : h[f]) ?? "", n[f], o).length, o));
    return r.push(a), Math.max(s, a);
  }), mins: r };
}
function Zo(t, e) {
  const n = t.style, o = Il(n), i = te(n), r = nn(n), { heights: l } = Dl(n, i, r), s = [Math.round(e.x)];
  let c = 0;
  for (const f of r)
    c += f, s.push(Math.round(e.x + c));
  const a = [Math.round(e.y)];
  c = 0;
  for (const f of l)
    c += f, a.push(Math.round(e.y + c));
  const h = i.map((f) => f.map((u, p) => zl(u, r[p], o)));
  return { left: s[0], top: a[0], right: s[s.length - 1], bottom: a[a.length - 1], xs: s, ys: a, cells: i, lines: h, fs: o };
}
function Ol(t) {
  return [
    { x: t.left, y: t.top },
    { x: t.left, y: t.bottom },
    { x: t.right, y: t.top },
    { x: t.right, y: t.bottom }
  ];
}
function Sh(t, e, n) {
  if (n) {
    let o = null, i = null;
    if (e.x >= t.left && e.x <= t.right) {
      for (let r = 0; r < t.ys.length - 1; r++) if (Math.abs(e.y - t.ys[r + 1]) <= Wi + Xe()) {
        o = r;
        break;
      }
    }
    if (e.y >= t.top && e.y <= t.bottom) {
      for (let r = 0; r < t.xs.length - 1; r++) if (Math.abs(e.x - t.xs[r + 1]) <= Wi + Xe()) {
        i = r;
        break;
      }
    }
    if (o != null || i != null) return { edge: { row: o, col: i } };
  }
  for (let o = 0; o < t.ys.length - 1; o++)
    for (let i = 0; i < t.xs.length - 1; i++)
      if (e.x >= t.xs[i] && e.x <= t.xs[i + 1] && e.y >= t.ys[o] && e.y <= t.ys[o + 1]) return { cell: [o, i] };
  return null;
}
function ao(t, e, n) {
  const o = (c) => c.reduce((a, h) => a + h, 0);
  let i = o(t), r = Math.max(n, o(e));
  if (i === r) return [...t];
  if (r < i)
    for (let c = 0; c < t.length; c++) t[c] === e[c] && (i -= t[c], r -= t[c]);
  const l = r / i, s = t.map((c, a) => Math.max(e[a], c * l));
  return o(s) > r + 0.01 ? ao(s, e, n) : s;
}
function Ch(t, e, n) {
  var c;
  const o = te(t).map((a) => [...a]), i = nn(t), r = qo(t), [l, s] = n ?? [o.length - 1, (((c = o[0]) == null ? void 0 : c.length) ?? 1) - 1];
  if (e === "row") {
    const a = l + 1;
    o.splice(a, 0, new Array(i.length).fill("")), r.splice(a, 0, 0);
  } else {
    const a = s + 1;
    for (const h of o) h.splice(a, 0, "");
    i.splice(a, 0, Pl);
  }
  return { tableCells: o, tableColWidths: i, tableRowHeights: r };
}
function Ph(t, e) {
  var o;
  const n = te(t);
  return e === "row" ? n.length > 1 : (((o = n[0]) == null ? void 0 : o.length) ?? 0) > 1;
}
function Bh(t, e, n) {
  const o = te(t).map((a) => [...a]), i = nn(t), r = qo(t), [l, s] = n;
  if (e === "row")
    o.splice(l, 1), r.splice(l, 1);
  else {
    for (const a of o) a.splice(s, 1);
    i.splice(s, 1);
  }
  const c = [Math.min(l, o.length - 1), Math.min(s, i.length - 1)];
  return { patch: { tableCells: o, tableColWidths: i, tableRowHeights: r }, cell: c };
}
function Eh(t, e, n) {
  const o = te(t).map((i) => [...i]);
  return o[e[0]] && (o[e[0]][e[1]] = n), { tableCells: o };
}
const Wl = { dx: 0, dy: 2, blur: 4, color: "rgba(0,0,0,0.4)" }, Ih = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" }, on = (t) => Ft(bt(t).hex, 50);
function $h(t, e, n, o, i = null) {
  const r = t.style, l = sl(t, e, i), s = Wt(t).faint, c = Math.max(1, Math.round(Math.max((r.fontSize ?? 14) / 12, 1))), a = n ? "#2962ff" : o ? "rgba(41, 98, 255, 0.4)" : null, h = l.box, f = [
    {
      t: "rect",
      x: h.left,
      y: h.top,
      w: h.width,
      h: h.height,
      fill: r.fillBackground ? Ft(bt(r.backgroundColor ?? r.color).hex, 100 - (r.transparency ?? 75)) : "transparent"
    }
  ];
  if (r.drawBorder && f.push({ t: "rect", x: h.left - c / 2, y: h.top - c / 2, w: h.width + c, h: h.height + c, fill: "none", stroke: r.borderColor ?? "#707070", strokeWidth: c, inert: !0 }), f.push(j(l, s ? on(r.color) : r.color, r.bold, r.italic)), a) {
    const u = r.drawBorder ? c : 0;
    f.push({
      t: "path",
      d: `M ${h.left - u - 2} ${h.top - u - 2} h ${h.width + 2 * u + 4} v ${h.height + 2 * u + 4} h ${-(h.width + 2 * u + 4)} Z M ${h.left - u} ${h.top - u} v ${h.height + 2 * u} h ${h.width + 2 * u} v ${-(h.height + 2 * u)} Z`,
      fill: a,
      fillRule: "evenodd",
      inert: !0
    });
  }
  return n && r.wordWrap && f.push({ t: "anchors", pts: [{ x: h.left + h.width, y: h.top + h.height / 2 }] }), f;
}
function Rh(t, e, n, o, i = null) {
  const r = t.style, l = [{ t: "path", d: Dc, transform: `translate(${e.x - 12} ${e.y - 30})`, fill: r.color, fillRule: "evenodd" }];
  if (!n) return l;
  const s = al(t, e, o, i), c = Wt(t).faint, a = r.textColor ?? "#dbdbdb", h = [];
  return r.fillBackground !== !1 && h.push({ t: "path", d: mi(s, e.x), fill: Ft(bt(r.backgroundColor ?? "#2e2e2e").hex, 100 - (r.transparency ?? 0)), shadow: Wl }), r.drawBorder && h.push({ t: "path", d: mi(s, e.x), fill: "none", stroke: r.borderColor ?? "#4a4a4a", strokeWidth: 1, inert: !0 }), s.lines.forEach((f, u) => {
    h.push({
      t: "text",
      x: s.left + 12,
      y: s.top + 12 + s.fs / 2 + u * (s.fs + 5),
      text: f,
      baseline: "central",
      size: s.fs,
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: c ? on(a) : a,
      pre: !0,
      inert: !0
    });
  }), l.push({ t: "group", items: h }, { t: "anchors", pts: [e] }), l;
}
function zh(t, e, n, o, i = null) {
  const [r, l] = e;
  if (!l) return [];
  const { txt: s, faint: c, fs: a, box: h } = ll(t, o, r, l, i), f = h.left, u = h.top, p = h.width, d = h.height, x = o.color ?? "#dbdbdb", y = [
    { t: "hit", a: r, b: l, width: 12 },
    { t: "line", a: r, b: l, stroke: x, strokeWidth: 1 },
    { t: "circle", cx: r.x, cy: r.y, r: 2, fill: x },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#1f1f1f", strokeWidth: 1 },
    {
      t: "rect",
      x: f,
      y: u,
      w: p,
      h: d,
      rx: 4,
      fill: o.fillBackground === !1 ? "transparent" : o.backgroundColor ?? "#2e2e2e",
      stroke: o.drawBorder ? o.borderColor ?? "#4a4a4a" : void 0,
      strokeWidth: o.drawBorder ? 1 : void 0,
      shadow: o.fillBackground === !1 && !o.drawBorder ? void 0 : Wl
    },
    {
      t: "text",
      x: f + 8,
      y: u + d / 2,
      text: s,
      size: a,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? "#dbdbdb",
      baseline: "central",
      opacity: c ? 0.6 : 1
    }
  ];
  return n && y.push({ t: "anchors", pts: e }), y;
}
function Dh(t, e, n, o, i = null) {
  const [r] = e, { l, r: s } = cl(t, r, i), c = Wt(t).faint, a = o.textColor ?? "#ffffff", h = l.box, f = [
    {
      t: "path",
      d: zc(h.left, h.top, h.width, h.height, [s, s, s, 2]),
      fill: Ft(bt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 0)),
      stroke: o.borderColor ?? o.color,
      strokeWidth: 2
    },
    j(l, c ? on(a) : a)
  ];
  return n && f.push({ t: "anchors", pts: e }), f;
}
function Oh(t, e, n, o, i) {
  const r = n ? jo(t, e, n, o) : null;
  if (!r) return [];
  const l = [{ t: "line", a: { x: r.x, y: r.poleStart }, b: { x: r.x, y: r.poleEnd }, stroke: oe.pole, strokeWidth: 1 }];
  r.gap && l.push({ t: "line", a: { x: r.x, y: r.gap[0] }, b: { x: r.x, y: r.gap[1] }, stroke: oe.pole, strokeWidth: 1 }), t.style.showImage && l.push(
    { t: "circle", cx: r.x, cy: r.plateY, r: 35, fill: t.style.plateColor ?? "#2962ff", stroke: oe.plateBorder, strokeWidth: 1, shadow: Ih },
    { t: "text", x: r.x, y: r.plateY, text: t.glyph || "🙂", anchor: "middle", baseline: "central", size: 32, inert: !0 }
  );
  const s = r.l.box;
  return l.push(
    { t: "rect", x: s.left, y: s.top, w: s.width, h: s.height, rx: 4, fill: oe.labelBg, stroke: oe.labelBorder, strokeWidth: 1 },
    j(r.l, Wt(t).faint ? on(oe.labelText) : oe.labelText, t.style.bold, t.style.italic)
  ), i && l.push({ t: "anchors", pts: [r.anchor], squares: xe.single }), l;
}
function Wh(t, e, n, o, i) {
  const [r, l] = e, s = (i == null ? void 0 : i.pipSize()) ?? 0.01, c = Math.max(0, Math.min(8, Math.round(-Math.log10(s)))), a = Tl(t, e, c, i), h = (() => {
    if (!t.text) return null;
    const d = r.x < l.x ? r : l, x = d === r ? l : r, y = o.horzLabelsAlign ?? "center", g = y === "left" ? d : y === "right" ? x : { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, m = Math.atan((x.y - d.y) / (x.x - d.x));
    return K({ x: g.x, y: g.y, text: t.text, fs: o.fontSize ?? 14, bold: o.bold, italic: o.italic, vert: o.vertLabelsAlign ?? "bottom", horz: y, angle: Number.isNaN(m) ? 0 : m });
  })(), f = h && (o.vertLabelsAlign ?? "bottom") === "middle" ? h.poly : null, u = f && f.length ? "text" : void 0, p = [{ t: "hit", a: r, b: l, width: 12 }];
  if (h && p.push(j(h, o.textColor ?? "#2962ff", o.bold, o.italic)), p.push({ t: "circle", cx: r.x, cy: r.y, r: 2, fill: o.color }), u && p.push({ t: "clip", name: u, polys: [f] }), p.push({ t: "line", a: r, b: l, stroke: o.color, strokeWidth: 1, cap: "round", clip: u }), a) {
    const d = a.box;
    p.push(
      { t: "rect", x: d.left, y: d.top, w: d.width, h: d.height, rx: 4, fill: o.priceLabelBackgroundColor ?? "#2962ff", stroke: o.priceLabelBorderColor ?? "#2962ff", strokeWidth: 1 },
      j(a, o.priceLabelTextColor ?? "#ffffff", o.priceLabelBold, o.priceLabelItalic)
    );
  }
  return p.push({ t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#0f0f0f", strokeWidth: 1, inert: !0 }), n && p.push({ t: "anchors", pts: e }), p;
}
function Hh(t, e, n, o, i = null) {
  const [r, l] = e, s = ul(t, l, i), c = Wt(t).faint, a = o.textColor ?? "#ffffff", h = [{
    t: "path",
    d: Hc(s, r, l),
    fill: Ft(bt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 50)),
    stroke: o.borderColor ?? o.color,
    strokeWidth: o.width,
    join: "round"
  }];
  return s.lines.forEach((f, u) => {
    h.push({
      t: "text",
      x: s.x + 10,
      y: s.y + 10 + u * s.fs + s.fs / 2,
      text: f,
      baseline: "central",
      size: s.fs,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: c ? on(a) : a,
      pre: !0
    });
  }), n && h.push({ t: "anchors", pts: s.wrap != null ? [r, { x: l.x + s.wrap / 2 + 10, y: l.y }] : [r] }), h;
}
function _h(t, e, n, o) {
  const i = Zo(t, e), r = t.style, l = i.right - i.left, s = i.bottom - i.top;
  let c = "";
  for (const d of i.ys) c += `M${i.left} ${d}h${l}v${Tt}h${-l}Z`;
  for (const d of i.xs) c += `M${d} ${i.top}h${Tt}v${s}h${-Tt}Z`;
  let a = "";
  if (o != null && o.cell && o.cell[0] < i.ys.length - 1 && o.cell[1] < i.xs.length - 1) {
    const [d, x] = o.cell, y = i.xs[x], g = i.xs[x + 1], m = i.ys[d], b = i.ys[d + 1], w = Tt, k = wh;
    a = [
      [y + w, m + w, g - y - w, k],
      [y + w, b - k, g - y - w, k],
      [y + w, m + w, k, b - m - w],
      [g - k, m + w, k, b - m - w]
    ].map(([M, L, A, C]) => `M${M} ${L}h${A}v${C}h${-A}Z`).join("");
  }
  let h = "";
  o != null && o.edge && (o.edge.col != null && i.xs[o.edge.col + 1] != null && (h += `M${i.xs[o.edge.col + 1] - 3} ${i.top}h7v${i.bottom - i.top}h-7Z`), o.edge.row != null && i.ys[o.edge.row + 1] != null && (h += `M${i.left} ${i.ys[o.edge.row + 1] - 3}h${i.right - i.left}v7h${-(i.right - i.left)}Z`));
  const f = r.horzLabelsAlign ?? "left", u = [];
  i.cells.forEach((d, x) => {
    d.forEach((y, g) => {
      var M;
      const m = o != null && o.editing && o.cell && o.cell[0] === x && o.cell[1] === g ? [] : ((M = i.lines[x]) == null ? void 0 : M[g]) ?? [], b = i.xs[g], w = i.xs[g + 1], k = f === "right" ? w - Tt - ae : f === "center" ? b + (w - b) / 2 : b + Tt + ae, v = i.ys[x] + Tt + ae + i.fs / 2 + 0.05 * i.fs;
      m.forEach((L, A) => {
        u.push({
          t: "text",
          x: k,
          y: v + A * i.fs * Bl,
          text: L,
          anchor: f === "right" ? "end" : f === "center" ? "middle" : "start",
          baseline: "central",
          size: i.fs,
          fill: r.textColor ?? "#dbdbdb",
          pre: !0
        });
      });
    });
  });
  const p = [
    // hit surface reaching the edge tolerance past the right / bottom edges
    { t: "rect", x: i.left - 3, y: i.top - 3, w: l + 7, h: s + 7, fill: "transparent" },
    { t: "rect", x: i.left, y: i.top, w: l, h: s, fill: r.backgroundColor ?? "#0f0f0f" },
    { t: "path", d: c, fill: r.color, crisp: !0 }
  ];
  return a && p.push({ t: "path", d: a, fill: kh, crisp: !0 }), p.push({ t: "group", inert: !0, items: u }), h && p.push({ t: "path", d: h, fill: Mh, inert: !0 }), n && p.push({ t: "anchors", pts: Ol(i) }), p;
}
function Nh(t, e, n) {
  var r, l;
  const o = Ll(t, e);
  if (!o) return [];
  const i = [{
    t: "image",
    href: ((l = Xo((r = t.image) == null ? void 0 : r.name)) == null ? void 0 : l.url) ?? "",
    x: o.left,
    y: o.top,
    w: o.right - o.left,
    h: o.bottom - o.top,
    stretch: !0,
    opacity: (100 - (t.style.transparency ?? 0)) / 100
  }];
  return n && i.push({ t: "anchors", pts: Al(o) }), i;
}
const Dn = (t, e, n) => Math.hypot(t.x - e.x, t.y - e.y) <= n;
function Fh(t, e, n, { coords: o, selected: i }) {
  const { box: r } = sl(t, e[0], o);
  if (i && t.style.wordWrap) {
    const l = nt([e[0], { x: r.left + r.width, y: r.top + r.height / 2 }], n);
    if ((l == null ? void 0 : l.hit) === "handle" && l.handleIndex === 1) return l;
  }
  return Dt(n, r) ? P : null;
}
function Yh(t, [e, n], o, { coords: i }) {
  return n && (G([[e, n]], o, V()) || Dt(o, ll(t, t.style, e, n, i).box)) ? P : null;
}
function Uh(t, e, n, { w: o, coords: i, selected: r }) {
  const l = al(t, e[0], o, i), { left: s, top: c, right: a, bottom: h } = l.marker;
  return Pe(n, s, c, a, h) || r && Dt(n, l) ? P : null;
}
const Vh = (t, e, n, { coords: o }) => Dt(n, cl(t, e[0], o).l.box) ? P : null;
function Gh(t, e, n, { coords: o }) {
  var l;
  if (e[1] && G([[e[0], e[1]]], n, V())) return P;
  const i = Math.max(0, Math.min(8, Math.round(-Math.log10((o == null ? void 0 : o.pipSize()) ?? 0.01)))), r = (l = Tl(t, e, i, o)) == null ? void 0 : l.box;
  return r && Dt(n, r) ? P : null;
}
function Xh(t, e, n, { h: o, coords: i }) {
  if (!i) return null;
  const r = jo(t, e[0], i, o);
  if (Dn(r.anchor, n, he())) return { hit: "handle", handleIndex: 0 };
  const l = Xe();
  return Math.hypot(n.x - r.x, n.y - Math.max(Math.min(r.poleStart, r.poleEnd), Math.min(Math.max(r.poleStart, r.poleEnd), n.y))) < 3 + l || t.style.showImage && Dn({ x: r.x, y: r.plateY }, n, 38 + l) || Dt(n, r.l.box) ? P : null;
}
function jh(t, [e, n], o, { coords: i, selected: r }) {
  const l = ul(t, n, i);
  return Dn(e, o, he()) ? { hit: "handle", handleIndex: 0 } : r && l.wrap != null && Dn({ x: n.x + l.wrap / 2 + 10, y: n.y }, o, he()) ? { hit: "handle", handleIndex: 1 } : Dt(o, { left: l.x, top: l.y, width: l.w, height: l.h }) ? P : null;
}
function qh(t, e, n, { selected: o }) {
  const i = Zo(t, e[0]), r = nt(Ol(i), n);
  if (r) return r;
  const l = Sh(i, n, o);
  return l ? "edge" in l ? { hit: "handle", handleIndex: vh(l.edge) } : { hit: "body", cell: l.cell } : null;
}
function Zh(t, e, n) {
  const o = Ll(t, e[0]);
  return o ? nt(Al(o), n) ?? (Pe(n, o.left, o.top, o.right, o.bottom) ? P : null) : null;
}
const It = {
  text: {
    // text annotations (inline editor on placement / double-click)
    // Text factory: blue (#2962ff) 14px, no background (rgba(41,98,255,0.25)),
    // no border (#707070), no wrap (200px).
    spec: { kind: "text", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: S, fontSize: 14, fillBackground: !1, backgroundColor: S, transparency: 75, drawBorder: !1, borderColor: "#707070", wordWrap: !1, wordWrapWidth: 200 } },
    scene: (t, e, { coords: n, selected: o, hovered: i, textSelected: r }) => $h(t, e[0], r ?? o, i, n),
    hit: Fh
  },
  note: {
    // Note: anchor + text label, leader line #DBDBDB, label #DBDBDB on #2E2E2E.
    spec: { kind: "note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#dbdbdb", textColor: "#dbdbdb", backgroundColor: "#2e2e2e", fillBackground: !0, fontSize: 14 } },
    scene: (t, e, { coords: n, selected: o }) => zh(t, e, o, t.style, n),
    hit: $(Yh)
  },
  pin: {
    // Pin: the map pin (marker #2962FF) with a text card.
    spec: { kind: "pin", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: "#2962ff", textColor: "#dbdbdb", fontSize: 14, fillBackground: !0, backgroundColor: "#2e2e2e", transparency: 0, drawBorder: !1, borderColor: "#4a4a4a" } },
    scene: (t, e, { w: n, coords: o, selected: i }) => Rh(t, e[0], i, n, o),
    hit: $(Uh)
  },
  comment: {
    // Comment factory: white 16px text on a blue (#2962ff) balloon, blue
    // border (2px), transparency 0.
    spec: { kind: "comment", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: S, textColor: "#ffffff", fontSize: 16, backgroundColor: S, borderColor: S, transparency: 0 } },
    scene: (t, e, { coords: n, selected: o }) => Dh(t, e, o, t.style, n),
    hit: $(Vh)
  },
  "price-note": {
    // Price note text factory: blue (#2962ff), 14px, centre / bottom (the box
    // sits above the line).
    spec: { kind: "price-note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: S, textColor: S, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", priceLabelTextColor: "#ffffff", priceLabelFontSize: 12, priceLabelBackgroundColor: S, priceLabelBorderColor: S } },
    scene: (t, e, { coords: n, selected: o }) => Wh(t, e, o, t.style, n),
    hit: $(Gh)
  },
  signpost: {
    // Signpost factory: 12px label, no emoji pin (plate blue #2962ff), label
    // halfway between the bar and the pane edge (position 50).
    spec: { kind: "signpost", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { fontSize: 12, showImage: !1, plateColor: S, signpostPosition: 50 } },
    scene: (t, e, { h: n, coords: o, selected: i }) => Oh(t, e[0], o, n, i),
    hit: Xh
  },
  callout: {
    // Callout factory: sky blue (#0097a7) border (2px) and background at
    // transparency 50, white 14px text, no wrap (200px).
    spec: { kind: "callout", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#0097a7", width: 2, textColor: "#ffffff", fontSize: 14, backgroundColor: "#0097a7", transparency: 50, wordWrap: !1, wordWrapWidth: 200 } },
    scene: (t, e, { coords: n, selected: o }) => Hh(t, e, o, t.style, n),
    hit: jh
  },
  table: {
    // Table (dark theme factory): 3 x 3 empty cells, columns 120px, rows auto;
    // background #0F0F0F, border #575757 (the toolbar line colour), text
    // #DBDBDB 14px, left.
    spec: { kind: "table", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#575757", backgroundColor: "#0f0f0f", textColor: "#dbdbdb", fontSize: 14, horzLabelsAlign: "left" } },
    scene: (t, e, { selected: n, tableUi: o }) => _h(t, e[0], n, o ?? null),
    hit: qh
  },
  image: {
    // Image: transparency 0; the file comes from the Image dialog opened when
    // the tool is armed.
    spec: { kind: "image", pointCount: 1, preview: "none", isBbox: !1, defaults: { transparency: 0 } },
    scene: (t, e, { selected: n }) => Nh(t, e[0], n),
    hit: Zh
  }
}, jn = {
  // 1-point
  "horizontal-line": Ue["horizontal-line"].spec,
  "horizontal-ray": Ue["horizontal-ray"].spec,
  "vertical-line": Ue["vertical-line"].spec,
  "cross-line": Ue["cross-line"].spec,
  "arrow-marker": At["arrow-marker"].spec,
  "arrow-mark-up": At["arrow-mark-up"].spec,
  "arrow-mark-down": At["arrow-mark-down"].spec,
  "arrow-mark-left": At["arrow-mark-left"].spec,
  "arrow-mark-right": At["arrow-mark-right"].spec,
  "price-label": At["price-label"].spec,
  "flag-mark": At["flag-mark"].spec,
  // 2-point
  "trend-line": re["trend-line"].spec,
  ray: re.ray.spec,
  "extended-line": re["extended-line"].spec,
  "info-line": re["info-line"].spec,
  "trend-angle": re["trend-angle"].spec,
  "long-position": le["long-position"].spec,
  "short-position": le["short-position"].spec,
  "gann-fan": Et["gann-fan"].spec,
  "gann-box": Et["gann-box"].spec,
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": Lt["fib-time-zone"].spec,
  "fib-circles": Lt["fib-circles"].spec,
  "fib-speed-resistance-fan": Lt["fib-speed-resistance-fan"].spec,
  "fib-speed-resistance-arcs": Lt["fib-speed-resistance-arcs"].spec,
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": Lt["fib-spiral"].spec,
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": Lt["trend-based-fib-time"].spec,
  "gann-square-fixed": Et["gann-square-fixed"].spec,
  "gann-square": Et["gann-square"].spec,
  sector: dt.sector.spec,
  "fib-wedge": Lt["fib-wedge"].spec,
  pitchfan: Et.pitchfan.spec,
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": dt["cyclic-lines"].spec,
  "sine-line": dt["sine-line"].spec,
  "time-cycles": dt["time-cycles"].spec,
  "fib-retracement": Lt["fib-retracement"].spec,
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: re.arrow.spec,
  rectangle: dt.rectangle.spec,
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: dt.circle.spec,
  ellipse: dt.ellipse.spec,
  "price-range": le["price-range"].spec,
  "date-range": le["date-range"].spec,
  "date-and-price-range": le["date-and-price-range"].spec,
  "position-forecast": le["position-forecast"].spec,
  "bar-pattern": At["bar-pattern"].spec,
  "ghost-feed": At["ghost-feed"].spec,
  // 3-point
  triangle: dt.triangle.spec,
  "parallel-channel": mn["parallel-channel"].spec,
  pitchfork: Et.pitchfork.spec,
  "trend-based-fib-extension": Lt["trend-based-fib-extension"].spec,
  "disjoint-channel": mn["disjoint-channel"].spec,
  "flat-top-bottom": mn["flat-top-bottom"].spec,
  "schiff-pitchfork": Et["schiff-pitchfork"].spec,
  "modified-schiff-pitchfork": Et["modified-schiff-pitchfork"].spec,
  "inside-pitchfork": Et["inside-pitchfork"].spec,
  "fib-channel": Lt["fib-channel"].spec,
  "rotated-rectangle": dt["rotated-rectangle"].spec,
  // Bezier factory: fill off by default, blue back @ 50.
  curve: dt.curve.spec,
  // Model: p0/p1 = chord ends, p2 = bulge; a 60° circular cap scaled to the
  // bulge height, filled to the chord (factory: pink #e91e63, fill at
  // transparency 80).
  arc: dt.arc.spec,
  // 4-point
  "double-curve": dt["double-curve"].spec,
  // N-point pattern / Elliott family (labeled polylines/polygons).
  "abcd-pattern": at["abcd-pattern"].spec,
  "xabcd-pattern": at["xabcd-pattern"].spec,
  "cypher-pattern": at["cypher-pattern"].spec,
  "head-and-shoulders": at["head-and-shoulders"].spec,
  "triangle-pattern": at["triangle-pattern"].spec,
  "three-drives-pattern": at["three-drives-pattern"].spec,
  "elliott-impulse": at["elliott-impulse"].spec,
  "elliott-correction": at["elliott-correction"].spec,
  "elliott-triangle": at["elliott-triangle"].spec,
  "elliott-double-combo": at["elliott-double-combo"].spec,
  "elliott-triple-combo": at["elliott-triple-combo"].spec,
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: at.polyline.spec,
  path: at.path.spec,
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  brush: at.brush.spec,
  highlighter: at.highlighter.spec,
  text: It.text.spec,
  note: It.note.spec,
  pin: It.pin.spec,
  comment: It.comment.spec,
  "price-note": It["price-note"].spec,
  signpost: It.signpost.spec,
  callout: It.callout.spec,
  "font-icon": At["font-icon"].spec,
  table: It.table.spec,
  image: It.image.spec,
  "regression-trend": Ye["regression-trend"].spec,
  "anchored-vwap": Ye["anchored-vwap"].spec,
  "fixed-range-volume-profile": Ye["fixed-range-volume-profile"].spec,
  "anchored-volume-profile": Ye["anchored-volume-profile"].spec
}, Kh = new Set(Object.keys(jn));
function ho(t) {
  if (t && Kh.has(t))
    return jn[t];
}
function ve(t) {
  const e = { ...go, ...jn[t].defaults, ...Hl(t) };
  return e.levels && (e.levels = e.levels.map((n) => ({ ...n }))), e;
}
function fu(t) {
  const e = { ...go, ...jn[t].defaults };
  return e.levels && (e.levels = e.levels.map((n) => ({ ...n }))), e;
}
let Hl = () => {
};
function uu(t) {
  Hl = t;
}
const Qh = {
  ...re,
  ...Ue,
  ...dt,
  ...mn,
  ...Lt,
  ...Et,
  ...at,
  ...At,
  ...le,
  ...Ye,
  ...It
}, _l = (t) => Qh[t];
function Hi(t, e, n = {}) {
  const o = n.fills !== !1;
  let i = null;
  for (let r = t.length - 1; r >= 0; r--) {
    const l = e(t[r]);
    if (l) {
      if (l.hit === "body" && l.background) {
        o && (i ?? (i = { item: t[r], hit: l }));
        continue;
      }
      return { item: t[r], hit: l };
    }
  }
  return i;
}
function Jh(t, e, n, o, i, r, l = !1, s) {
  const c = () => ar(r, t, () => {
    var a;
    return ((a = _l(t.kind)) == null ? void 0 : a.hit(t, e, n, { w: o, h: i, coords: r, selected: l })) ?? null;
  });
  return s == null ? c() : is(s, c);
}
const me = (t, e) => ({ ...t, back: e, color: Nc(e) });
function tf(t, e, n) {
  const o = t.style, i = [], r = [];
  if ((t.kind === "vertical-line" || t.kind === "cross-line") && o.showTime && t.points[0] && r.push(me({ time: t.points[0].time }, bt(o.color).hex)), t.kind === "long-position" || t.kind === "short-position") {
    if (o.showPriceLabels !== !1) {
      const l = No(t, e, n);
      if (l) {
        const s = t.points[0].price, c = t.kind === "long-position" ? 1 : -1;
        i.push(me({ price: s }, "#787b86"), me({ price: s + c * l.profit }, "#089981"), me({ price: s - c * l.stop }, "#f23645"));
      }
    }
    return { price: i, time: r };
  }
  if (t.kind === "anchored-vwap") {
    if (o.vwapPriceLabel !== !1) {
      const l = _s(t, n);
      l != null && i.push(me({ price: l }, bt(o.color).hex));
    }
    return { price: i, time: r };
  }
  if (o.showPriceLabels && t.kind !== "vertical-line")
    for (const l of t.points) i.push(me({ price: l.price }, bt(o.color).hex));
  return { price: i, time: r };
}
function to(t, e, n) {
  return ar(n.coords, t, () => {
    var o;
    return ((o = _l(t.kind)) == null ? void 0 : o.scene(t, e, { ...n, hovered: !!n.hovered })) ?? [];
  });
}
function ef(t, e) {
  return t.map((n) => ({
    t: "group",
    inert: !0,
    items: [
      { t: "circle", cx: n.x, cy: n.y, r: 9, fill: "#fff", stroke: e, strokeWidth: 1.5 },
      // padlock: shackle arc over a filled body
      { t: "path", d: `M ${n.x - 2} ${n.y - 0.5} v -1.5 a 2 2 0 0 1 4 0 v 1.5`, fill: "none", stroke: e, strokeWidth: 1.2 },
      { t: "rect", x: n.x - 3.2, y: n.y - 0.5, w: 6.4, h: 4.6, rx: 1, fill: e }
    ]
  }));
}
function nf(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t)
    !n || typeof n != "object" || typeof n.id != "string" || typeof n.kind != "string" || !Array.isArray(n.points) || n.points.length === 0 || !n.points.every(
      (i) => i != null && typeof i == "object" && "time" in i && "price" in i && typeof i.price == "number"
    ) || ((!n.style || typeof n.style != "object") && (n.style = { ...go }), e.push(of(n)));
  return e;
}
function of(t) {
  const e = t.points, n = e.length, o = (i) => ({ ...i });
  switch (t.kind) {
    case "polyline":
      return t.closed === void 0 ? { ...t, closed: !0 } : t;
    case "fib-speed-resistance-fan": {
      const i = t.style.levels;
      if (!i) return t;
      const r = (s) => i.some((c) => c.coeff === s);
      if (r(0) && r(1)) return t;
      const l = [
        ...r(0) ? [] : [{ coeff: 0, color: "#808080", visible: !0 }],
        ...i,
        ...r(1) ? [] : [{ coeff: 1, color: "#808080", visible: !0 }]
      ];
      return { ...t, style: { ...t.style, levels: l } };
    }
    case "parallel-channel": {
      if (t.style.levels) return t;
      const i = t.style, { middleLine: r, ...l } = i, s = _n.map((c) => ({
        ...c,
        color: i.color,
        ...c.coeff === 0 || c.coeff === 1 ? { width: i.width, style: i.lineStyle ?? "solid" } : {},
        ...c.coeff === 0.5 ? { visible: r !== !1 } : {}
      }));
      return { ...t, style: { ...l, levels: s } };
    }
    case "fib-wedge":
    case "pitchfan":
      if (n === 2) {
        const i = { time: e[1].time, price: 2 * e[0].price - e[1].price };
        return { ...t, points: [e[0], e[1], i] };
      }
      return t;
    case "ellipse":
      if (n === 2) {
        const i = (e[0].price + e[1].price) / 2, r = Number(e[0].time), l = Number(e[1].time), s = Number.isFinite(r) && Number.isFinite(l) ? (r + l) / 2 : Number(e[0].time);
        return {
          ...t,
          points: [
            { time: e[0].time, price: i },
            { time: e[1].time, price: i },
            { time: s, price: e[1].price }
          ]
        };
      }
      return t;
    case "price-note":
      return n === 1 ? { ...t, points: [e[0], o(e[0])] } : t;
    case "head-and-shoulders":
      return n === 5 ? { ...t, points: [o(e[0]), ...e, o(e[4])] } : t;
    case "elliott-impulse":
    case "elliott-triangle":
    case "elliott-triple-combo":
      return n === 5 ? { ...t, points: [o(e[0]), ...e] } : t;
    case "elliott-correction":
    case "elliott-double-combo":
      return n === 3 ? { ...t, points: [o(e[0]), ...e] } : t;
    case "note":
      return n === 1 ? { ...t, kind: "pin", points: [e[0]] } : t;
    case "anchored-volume-profile":
      return n > 1 ? { ...t, points: [e[0]] } : t;
    case "anchored-vwap":
      return t.style.fillBackground === void 0 ? { ...t, style: { ...t.style, fillBackground: !1 } } : t;
    // Point-MEANING migrations (11/07/2026), marked with fmt: 2 since the
    // count doesn't change and would re-migrate on every load otherwise.
    case "circle":
      if (t.fmt !== 2 && n === 2) {
        const i = Number(e[0].time), r = Number(e[1].time), s = { time: Number.isFinite(i) && Number.isFinite(r) ? (i + r) / 2 : e[0].time, price: (e[0].price + e[1].price) / 2 };
        return { ...t, fmt: 2, points: [s, o(e[1])] };
      }
      return t;
    case "arc":
      return t.fmt !== 2 && n === 3 ? { ...t, fmt: 2, points: [e[0], e[2], e[1]] } : t;
    default:
      return t;
  }
}
const _i = 3, Nl = 5, rf = 2, lf = 10, sf = 240, Fl = 50;
function be(t, e, n) {
  return e.anchored ? [{ x: e.anchored.x * n.w, y: e.anchored.y * n.h }] : Yl(t, e.points);
}
function fo(t, e, n, o, i, r) {
  if (e.anchored && r && r.w > 0 && r.h > 0)
    return { ...e, anchored: { x: (n[0].x + o) / r.w, y: (n[0].y + i) / r.h } };
  const l = [];
  for (const s of n) {
    const c = N(t, { x: s.x + o, y: s.y + i });
    if (!c) return null;
    l.push(c);
  }
  return cf(t, e.points, l) ? Y(e, l.map((s, c) => {
    var a;
    return { time: ((a = e.points[c]) == null ? void 0 : a.time) ?? s.time, price: s.price };
  })) : Y(e, l);
}
function cf(t, e, n) {
  if (e.length !== n.length) return !1;
  for (let o = 0; o < e.length; o++) {
    if (e[o].time === n[o].time) continue;
    const i = t.timeToBarIndex(e[o].time), r = t.timeToBarIndex(n[o].time);
    if (i == null || r == null || i !== r) return !1;
  }
  return !0;
}
function ot(t, e) {
  const n = t.timeToX(e.time), o = t.priceToY(e.price);
  return n == null || o == null ? null : { x: n, y: o };
}
function Yl(t, e) {
  const n = [];
  for (const o of e) {
    const i = ot(t, o);
    if (!i) return null;
    n.push(i);
  }
  return n;
}
function N(t, e) {
  const n = t.xToTime(e.x), o = t.yToPrice(e.y);
  return n == null || o == null ? null : { time: n, price: o };
}
function af(t, e, n, o, i = !0) {
  const r = e.barAt(t.time);
  if (!r) return null;
  const l = i ? [r.open, r.high, r.low, r.close] : [];
  if (l.length === 0) return null;
  const s = e.priceToY(t.price);
  let c = l[0], a = 1 / 0;
  for (const h of l) {
    const f = e.priceToY(h), u = s != null && f != null ? Math.abs(f - s) : Math.abs(t.price - h);
    u < a && (a = u, c = h);
  }
  return n === "weak" && s != null && a >= Fl ? null : { time: t.time, price: c };
}
function hf(t, e, n, o) {
  let i;
  try {
    i = o(t.time);
  } catch {
    return null;
  }
  const r = i == null ? void 0 : i.values.filter(Number.isFinite);
  if (!i || !(r != null && r.length)) return null;
  const l = e.priceToY(t.price);
  let s = r[0], c = 1 / 0;
  for (const a of r) {
    const h = e.priceToY(a), f = l != null && h != null ? Math.abs(h - l) : Math.abs(t.price - a);
    f < c && (c = f, s = a);
  }
  return n === "weak" && l != null && c >= Fl ? null : { time: i.time, price: s };
}
function Y(t, e) {
  switch (t.kind) {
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
      return { ...t, points: [e[0]] };
    case "price-note":
    case "note":
      return { ...t, points: [e[0], e[1]] };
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
      return { ...t, points: [e[0], e[1]] };
    case "anchored-volume-profile":
      return { ...t, points: [e[0]] };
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
      return { ...t, points: [e[0], e[1], e[2]] };
    case "double-curve":
      return { ...t, points: [e[0], e[1], e[2], e[3]] };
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
      return { ...t, points: e };
  }
}
function Ul(t, e) {
  return Math.atan2(-(e.y - t.y), e.x - t.x) * 180 / Math.PI;
}
const ff = /* @__PURE__ */ new Set([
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
function uo(t, e) {
  switch (t) {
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
      return { kind: t, points: [e[0]] };
    case "price-note":
      return { kind: t, points: [e[0], e[1]] };
    case "note":
      return { kind: t, points: [e[0], e[1]] };
    case "long-position":
    case "short-position":
      return { kind: t, points: [e[0], { ...e[0] }] };
    case "parallel-channel": {
      const [n, o, i] = e, r = Number(n.time), l = Number(o.time), s = Number(i.time);
      if (Number.isFinite(r) && Number.isFinite(l) && Number.isFinite(s) && l !== r) {
        const c = (s - r) / (l - r), a = i.price - (n.price + (o.price - n.price) * c);
        return { kind: t, points: [n, o, { time: n.time, price: n.price + a }] };
      }
      return { kind: t, points: [n, o, i] };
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
      return { kind: t, points: [e[0], e[1]] };
    case "anchored-volume-profile":
      return { kind: t, points: [e[0]] };
    case "circle":
      return { kind: t, points: [e[0], e[1]], fmt: 2 };
    case "arc":
      return { kind: t, points: [e[0], e[1], e[2]], fmt: 2 };
    case "fib-circles":
      return { kind: t, points: [e[0], e[1]], fmt: 2 };
    case "rotated-rectangle":
      return { kind: t, points: [e[0], e[1], e[2]], fmt: 2 };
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
      return { kind: t, points: [e[0], e[1], e[2]] };
    case "curve": {
      const n = { time: (Number(e[0].time) + Number(e[1].time)) / 2, price: (e[0].price + e[1].price) / 2 };
      return { kind: t, points: [e[0], n, e[1]], fmt: 2 };
    }
    case "double-curve": {
      const n = Number(e[0].time), o = Number(e[1].time), i = { time: n + (o - n) / 3, price: e[0].price + (e[1].price - e[0].price) / 3 }, r = { time: n + (o - n) * 2 / 3, price: e[0].price + (e[1].price - e[0].price) * 2 / 3 };
      return { kind: t, points: [e[0], i, r, e[1]], fmt: 2 };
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
      return { kind: t, points: e.slice() };
  }
  return null;
}
function uf(t, e, n, o, i) {
  const r = t.points[0], l = n.pipSize(), s = n.yToPrice(0), c = n.yToPrice(Math.max(1, i)), a = s != null && c != null ? Math.abs(s - c) : 0, h = Math.max(l, Math.round((a || l * 500) * 0.2 / l) * l), f = n.bars(), u = n.timeToBarIndex(r.time) ?? f.length, p = n.barIndexToTime(u), d = n.barIndexToTime(u + 1), x = p != null ? n.timeToX(p) : null, y = d != null ? n.timeToX(d) : null, g = x != null && y != null ? Math.abs(y - x) : 0, m = g > 0 ? Math.round(o / g) : 0, b = u + Math.max(3, Math.round(0.15 * m)), w = n.barIndexToTime(b) ?? r.time, k = { ...ve(e), stopLevel: h, profitLevel: h };
  return {
    ...t,
    points: [r, { time: w, price: r.price }],
    style: k
  };
}
function pf(t, e, n) {
  const o = t.points[1];
  if (!o) return t;
  const i = _(t.points[0].time), r = _(o.time);
  if (i == null || r == null) return t;
  const l = Vn(e.bars(), Math.min(i, r), Math.max(i, r));
  if (l.length === 0) return t;
  const s = l[0], c = l[l.length - 1], a = e.priceToY(s.high), h = a != null ? e.yToPrice(a - 0.05 * n) ?? s.high : s.high, f = h + (c.low - s.high);
  return {
    ...t,
    points: [
      { time: s.time, price: h },
      { time: c.time, price: f }
    ],
    pattern: {
      base: s.open,
      bars: l.map((u) => [u.open, u.high, u.low, u.close])
    }
  };
}
function df(t, e) {
  const n = e.bars(), o = e.pipSize(), i = n.length > 0 ? n.reduce((l, s) => l + (s.high - s.low), 0) / n.length : 0, r = i > 0 ? Math.max(1, Math.round(i / o)) * o : Math.abs(t.points[0].price) * 0.01 || 1;
  return {
    ...t,
    ghost: { seed: Math.floor(Math.random() * 2147483647), amplitude: r }
  };
}
function xf(t, e) {
  const n = t.points[0], o = t.points[t.points.length - 1];
  if (!n || !o) return t;
  const i = ot(e, n), r = ot(e, o);
  if (!i || !r) return t;
  const l = r.x - i.x, s = r.y - i.y, c = t.kind === "curve" ? 0.075 : 0.1, a = -s * c, h = l * c, f = (u) => N(e, { x: i.x + l * u + a, y: i.y + s * u + h });
  if (t.kind === "curve") {
    const u = f(0.5);
    return u ? { ...t, points: [t.points[0], u, t.points[2]] } : t;
  }
  if (t.kind === "double-curve") {
    const u = f(0.3333333333333333), p = f(2 / 3);
    return !u || !p ? t : { ...t, points: [t.points[0], u, p, t.points[3]] };
  }
  return t;
}
function yf(t, e) {
  const n = ot(e, t.points[0]), o = t.points[1] ? ot(e, t.points[1]) : null;
  return !n || !o ? t : {
    ...t,
    style: { ...t.style ?? ve("trend-angle"), angle: Ul(n, o) }
  };
}
function Vl(t, e) {
  const [n, o] = t.points;
  if (!n || !o || e.isLog()) return t;
  const i = e.timeToBarIndex(n.time), r = e.timeToBarIndex(o.time);
  if (i == null || r == null) return t;
  const l = e.priceToY(n.price), s = e.priceToY(n.price + 1), c = e.barIndexToTime(i), a = e.barIndexToTime(i + 1), h = c != null ? e.timeToX(c) : null, f = a != null ? e.timeToX(a) : null;
  if (l == null || s == null || h == null || f == null || l === s) return t;
  const u = Math.abs(f - h) / Math.abs(s - l), p = o.price - n.price >= 0 ? 1 : -1;
  return { ...t, points: [n, { ...o, price: n.price + p * Math.abs(r - i) * u }] };
}
function Ni(t, e, n, o, i = {}) {
  let r = uo(t, e);
  return r ? ((t === "long-position" || t === "short-position") && n && (r = uf(r, t, n, o.w, o.h)), (t === "curve" || t === "double-curve") && n && (r = xf(r, n)), t === "gann-square" && n && (r = Vl(r, n)), t === "bar-pattern" && n && (r = pf(r, n, Math.max(1, o.h))), t === "trend-angle" && n && (r = yf(r, n)), t === "polyline" && i.closed !== void 0 && (r = { ...r, closed: i.closed }), t === "ghost-feed" && n && (r = df(r, n)), t === "font-icon" && (r = { ...r, glyph: i.glyph }), r) : null;
}
const Gl = /* @__PURE__ */ new Set([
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
]), gf = /* @__PURE__ */ new Set(["parallel-channel", "flat-top-bottom", "disjoint-channel"]);
function kn(t, e) {
  const n = t.barIndexToTime(e), o = n == null ? null : t.timeToX(n);
  return n == null || o == null ? null : { i: e, time: n, x: o };
}
function On(t, e) {
  const n = t.xToTime(e), o = n == null ? null : t.timeToBarIndex(n);
  return o == null ? null : kn(t, o);
}
function Ae(t, e, n) {
  const o = t.timeToX(n.time), i = t.timeToX(e.time), r = t.priceToY(n.price), l = t.priceToY(e.price);
  if (o == null || i == null || r == null || l == null) return e;
  const s = i - o, c = l - r, a = Math.round(Math.atan2(s, c) / Math.PI * 4);
  if (Math.abs(a) === 2) return { time: e.time, price: n.price };
  if (a === 0 || Math.abs(a) === 4) return { time: n.time, price: e.price };
  const h = Math.hypot(s, c), f = s < 0 ? -1 : 1, u = c < 0 ? -1 : 1;
  let p = Math.max(Math.abs(c), Math.abs(s));
  p /= p * Math.SQRT2 / h;
  const d = On(t, o + p * f);
  if (!d) return e;
  const x = t.yToPrice(r + Math.abs(d.x - o) * u);
  return x == null ? e : { time: d.time, price: x };
}
function Xl(t, e, n) {
  const o = ot(t, e), i = ot(t, n);
  if (!o || !i) return e;
  const r = o.x - i.x, l = o.y - i.y, s = Math.max(Math.abs(r), Math.abs(l)), c = On(t, i.x + s * (r < 0 ? -1 : 1));
  if (!c) return e;
  const a = t.yToPrice(i.y + Math.abs(c.x - i.x) * (l < 0 ? -1 : 1));
  return a == null ? e : { time: c.time, price: a };
}
const Gt = [4.5, 9, 11.25, 18, 22.5, 36, 45], eo = (() => {
  const t = [], e = Gt.length - 1;
  let n = 1, o = 0, i = 0;
  for (; i < 1e10; )
    i = Gt[o] * n, t.push(Math.round(i)), t.push(Math.ceil(-i)), o === e - 1 && (n *= 10), o = (o + 1) % e;
  return t.sort((r, l) => r - l);
})();
function jl(t, e, n) {
  let o = e.time;
  const i = t.timeToBarIndex(e.time), r = t.timeToBarIndex(n.time);
  if (i != null && r != null) {
    const c = i - r;
    if (c !== 0) {
      let a = eo.length - 2;
      for (; a >= 0 && !(eo[a] < c); --a) ;
      a += c > 0 ? 1 : 0, o = t.barIndexToTime(r + eo[a]) ?? o;
    }
  }
  let l = e.price;
  const s = Math.round(1e6 * (e.price - n.price)) / 1e6;
  if (s !== 0) {
    const c = Gt[0], a = Gt[Gt.length - 1];
    let h = 1;
    const f = Math.abs(s);
    for (; f < c * h || a * h < f; )
      f < c * h ? h *= 0.1 : a * h < f && (h *= 10);
    let u = a * h;
    for (let p = Gt.length - 2; p >= 0 && !(Gt[p] * h < f); --p) u = Gt[p] * h;
    l = n.price + (s >= 0 ? u : -u);
  }
  return { time: o, price: l };
}
function ql(t, e, n, o) {
  const i = Math.atan2(n.y - e.y, n.x - e.x) + Math.PI / 2, r = o ?? Math.hypot(n.x - e.x, n.y - e.y) / 2;
  return N(t, { x: (e.x + n.x) / 2 + Math.cos(i) * r, y: (e.y + n.y) / 2 + Math.sin(i) * r });
}
function Fi(t, e, n, o) {
  const i = e.length;
  if (i === 0) return { point: n };
  if (Gl.has(t)) return { point: Ae(o, n, e[i - 1]) };
  if (gf.has(t)) return { point: i === 1 ? Ae(o, n, e[0]) : n };
  if (t === "rectangle") return { point: i === 1 ? Xl(o, n, e[0]) : n };
  if (t === "gann-box") return { point: jl(o, n, e[0]) };
  if (t === "ellipse" && i === 1) {
    const r = Ae(o, n, e[0]), l = ot(o, e[0]), s = ot(o, r), c = l && s ? ql(o, l, s) : null;
    return c ? { point: r, extra: c } : { point: r };
  }
  return { point: n };
}
function Ko(t, e) {
  const n = Math.abs(t), o = Math.abs(e);
  return n < 10 && o < 10 ? { dx: t, dy: e } : n < o ? { dx: 0, dy: e } : { dx: t, dy: 0 };
}
function Yi(t, e, n) {
  return e && ot(t, e) || n;
}
function mf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return { cursor: e };
  const i = t.mode.handleIndex, r = o.points, l = t.startScreen, s = (h) => N(n, h), c = (h, f = Ae) => {
    const u = s(e);
    return h ? { cursor: u ? Yi(n, f(n, u, h), e) : e } : { cursor: e };
  }, a = (h, f) => {
    if (!f) return { cursor: e };
    const u = { x: h.x + e.x - t.startCursor.x, y: h.y + e.y - t.startCursor.y }, p = s(u);
    if (!p) return { cursor: e };
    const d = Yi(n, Ae(n, p, f), u);
    return { cursor: { x: t.startCursor.x + d.x - h.x, y: t.startCursor.y + d.y - h.y } };
  };
  switch (o.kind) {
    case "circle": {
      if (i === 1) return c(r[0]);
      if (i === 0 && l[0]) {
        const h = Ko(e.x - l[0].x, e.y - l[0].y);
        return { cursor: { x: l[0].x + h.dx, y: l[0].y + h.dy } };
      }
      return { cursor: e };
    }
    case "rotated-rectangle":
      return c(i === 0 ? r[1] : r[i === 1 ? 0 : 1]);
    case "parallel-channel": {
      const [h, f, u] = l;
      if (!h || !f || !u) return { cursor: e };
      const p = { x: f.x + u.x - h.x, y: f.y + u.y - h.y }, d = s(p);
      return i === 0 ? a(h, r[1]) : i === 1 ? a(f, r[0]) : i === 2 && d ? a(u, d) : i === 3 ? a(p, r[2]) : { cursor: e };
    }
    case "flat-top-bottom":
    case "disjoint-channel":
      return i === 1 ? c(r[0]) : { cursor: e };
    case "ellipse":
      return { cursor: e, drawing: i <= 1 ? Zl(t, e, n, !0) : void 0 };
    case "rectangle": {
      if (l.length !== 2) return { cursor: e };
      const h = xt(l[0], l[1]);
      if (i < 4) {
        const f = s(h[(i + 2) % 4]);
        return f ? c(f, Xl) : { cursor: e };
      }
      return { cursor: e, drawing: wf(t, e, n) };
    }
    case "gann-box": {
      if (l.length !== 2 || i >= 4) return { cursor: e };
      const h = s(xt(l[0], l[1])[(i + 2) % 4]);
      return h ? c(h, jl) : { cursor: e };
    }
    case "gann-square":
      return { cursor: e, drawing: i <= 1 ? bf(t, e, n) : void 0 };
  }
  return Gl.has(o.kind) && i <= 1 && r.length >= 2 ? c(r[i === 0 ? 1 : 0]) : { cursor: e };
}
function Zl(t, e, n, o, i = (r) => r) {
  const r = t.start;
  if (r.kind !== "ellipse" || t.mode.hit !== "handle") return null;
  const l = t.mode.handleIndex, [s, c, a] = t.startScreen;
  if (!s || !c || !a || l > 1) return null;
  const h = N(n, e);
  if (!h) return null;
  const f = r.points[l === 0 ? 1 : 0], u = o ? Ae(n, h, f) : i(h), p = [...r.points];
  p[l] = u;
  const d = ot(n, p[0]), x = ot(n, p[1]);
  if (!d || !x) return null;
  const y = c.x - s.x, g = c.y - s.y, m = Math.hypot(y, g) || 1, b = Math.abs(((a.x - s.x) * g - (a.y - s.y) * y) / m), w = ql(n, d, x, o ? void 0 : b);
  if (!w) return null;
  if (p[2] = w, o && n.timeToBarIndex(p[0].time) === n.timeToBarIndex(p[1].time)) {
    const k = p[l], v = p[l === 0 ? 1 : 0], M = ot(n, k), L = ot(n, v), A = n.timeToX(k.time), C = n.timeToX(w.time);
    if (M && L && A != null && C != null) {
      const T = 2 * Math.abs(A - C) * (v.price > k.price ? 1 : -1), E = n.yToPrice(L.y + T);
      E != null && (p[l] = { time: k.time, price: E });
    }
  }
  return Y(r, p);
}
function bf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return null;
  const i = t.mode.handleIndex, [r, l] = o.points, s = n.timeToBarIndex(r.time), c = n.timeToBarIndex(l.time), a = N(n, e);
  if (!a || s == null || c == null || s === c) return null;
  const h = Math.abs(l.price - r.price) / Math.abs(c - s), f = i === 0 ? l : r, u = n.timeToBarIndex(a.time), p = n.timeToBarIndex(f.time);
  if (u == null || p == null) return null;
  const d = [...o.points];
  return d[i] = { time: a.time, price: f.price + (a.price - f.price > 0 ? 1 : -1) * Math.abs(u - p) * h }, Y(o, d);
}
function wf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return null;
  const [i, , r] = xt(t.startScreen[0], t.startScreen[1]);
  let { x: l, y: s } = i, { x: c, y: a } = r;
  const h = t.mode.handleIndex;
  if (h === 5 || h === 7) {
    const p = h === 5 ? e.x - c : l - e.x;
    h === 5 ? c += p : l -= p, s -= p / 2, a += p / 2;
  } else {
    const p = h === 4 ? s - e.y : e.y - a, d = On(n, l), x = On(n, c);
    if (!d || !x) return null;
    const y = kn(n, x.i + 1), g = y ? y.x - x.x : 0;
    if (g <= 0) return null;
    const m = Math.round(p / g), b = kn(n, d.i - m), w = kn(n, x.i + m);
    if (!b || !w) return null;
    const k = w.x - x.x;
    l = b.x, c = w.x, h === 4 ? s -= k : a += k;
  }
  const f = N(n, { x: l, y: s }), u = N(n, { x: c, y: a });
  return !f || !u ? null : Y(o, [f, u]);
}
function kf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "long-position" && i.kind !== "short-position" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, [l, s] = i.points, c = n.pipSize(), a = i.kind === "long-position" ? 1 : -1, { stop: h, profit: f } = pl(i, c);
  if (r === 0) {
    const p = N(n, e);
    if (!p) return null;
    const d = o(p);
    return Y(i, [d, { time: s.time, price: d.price }]);
  }
  if (r === 1) {
    const p = n.xToTime(e.x);
    return p == null ? null : Y(i, [l, { time: p, price: l.price }]);
  }
  const u = n.yToPrice(e.y);
  if (u == null) return null;
  if (r === 2) {
    const p = Math.max(c, (l.price - u) * a);
    return { ...i, style: { ...i.style, stopLevel: p, profitLevel: f } };
  }
  if (r === 3) {
    const p = Math.max(c, (u - l.price) * a);
    return { ...i, style: { ...i.style, profitLevel: p, stopLevel: h } };
  }
  return null;
}
function Mf(t, e, n) {
  const o = t.start;
  if (o.kind !== "parallel-channel" || t.mode.hit !== "handle") return null;
  const [i, r, l] = t.startScreen;
  if (!i || !r || !l) return null;
  const s = t.mode.handleIndex, c = e.x - t.startCursor.x, a = e.y - t.startCursor.y, h = (u) => N(n, u), f = o.points;
  if (s === 0 || s === 2) {
    const u = h({ x: i.x + c, y: i.y + a }), p = h({ x: l.x + c, y: l.y + a });
    return !u || !p ? null : Y(o, [u, f[1], p]);
  }
  if (s === 1 || s === 3) {
    const u = h({ x: r.x + c, y: r.y + a });
    return u ? Y(o, [f[0], u, f[2]]) : null;
  }
  if (s === 4) {
    const u = h({ x: l.x, y: l.y + a });
    return u ? Y(o, [f[0], f[1], u]) : null;
  }
  if (s === 5) {
    const u = h({ x: i.x, y: i.y + a }), p = h({ x: r.x, y: r.y + a }), d = h({ x: l.x, y: l.y + a });
    return !u || !p || !d ? null : Y(o, [u, p, d]);
  }
  return null;
}
function vf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "disjoint-channel" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, l = i.points;
  if (r === 0 || r === 1) {
    const c = N(n, e);
    if (!c) return null;
    const a = l.slice();
    return a[r] = o(c), Y(i, a);
  }
  const s = n.yToPrice(e.y);
  if (s == null) return null;
  if (r === 2)
    return Y(i, [l[0], l[1], { time: l[2].time, price: s }]);
  if (r === 3) {
    const c = l[2].price + l[1].price - s;
    return Y(i, [{ time: l[0].time, price: c }, l[1], l[2]]);
  }
  return null;
}
function Lf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "rotated-rectangle" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, l = N(n, e);
  if (!l) return null;
  const s = i.points.slice();
  if (r >= 2)
    return s[2] = l, Y(i, s);
  const [c, a, h] = t.startScreen, f = a.x - c.x, u = a.y - c.y, p = Math.hypot(f, u) || 1, d = Math.abs(((h.x - c.x) * u - (h.y - c.y) * f) / p), x = o(l);
  s[r] = x;
  const y = r === 0 ? ot(n, x) : c, g = r === 1 ? ot(n, x) : a;
  if (!y || !g) return null;
  const m = Math.hypot(g.x - y.x, g.y - y.y) || 1, b = N(n, { x: y.x + (g.y - y.y) / m * d, y: y.y - (g.x - y.x) / m * d });
  return b ? (s[2] = b, Y(i, s)) : null;
}
function Af(t, e, n, o, i = !1) {
  return Tf(n, t.start, Cf(t, e, n, o, i));
}
function Tf(t, e, n) {
  if (!n || n.points.length !== e.points.length) return n;
  let o = !1;
  const i = n.points.map((r, l) => {
    const s = e.points[l];
    if (r.time === s.time) return r;
    const c = t.timeToBarIndex(s.time);
    return c == null || c !== t.timeToBarIndex(r.time) ? r : (o = !0, { time: s.time, price: r.price });
  });
  return o ? { ...n, points: i } : n;
}
function Sf(t, e) {
  const n = t.start;
  if (n.kind !== "curve" && n.kind !== "double-curve" || n.fmt === 2 || t.mode.hit !== "handle") return t;
  const { handles: o } = So(n.fmt, t.startScreen), i = o.length - 1, r = o.map((l, s) => s === 0 || s === i ? n.points[s] : N(e, l));
  return r.some((l) => !l) ? t : { ...t, start: { ...Y(n, r), fmt: 2 }, startScreen: o };
}
function Cf(t, e, n, o, i) {
  var h, f;
  const r = ho(t.start.kind);
  if (t = Sf(t, n), i && t.mode.hit === "handle") {
    const u = mf(t, e, n);
    if (u.drawing !== void 0) return u.drawing;
    e = u.cursor;
  }
  if (i && t.mode.hit === "body") {
    const u = Ko(e.x - t.startCursor.x, e.y - t.startCursor.y);
    e = { x: t.startCursor.x + u.dx, y: t.startCursor.y + u.dy };
  }
  if (t.mode.hit === "handle")
    switch (t.start.kind) {
      case "long-position":
      case "short-position":
        return kf(t, e, n, o);
      case "parallel-channel":
        return Mf(t, e, n);
      case "table":
        return Pf(t, e, n);
      case "signpost": {
        const u = ((h = t.pane) == null ? void 0 : h.h) ?? 0, p = Oi(t.start, n, u, e.y);
        return p == null ? null : { ...t.start, style: { ...t.start.style, signpostPosition: p } };
      }
      // Text: anchor 1 = the wrap width (min 100), from the point.
      case "text": {
        if (t.mode.handleIndex !== 1) break;
        const u = t.start.style.fontSize ?? 14;
        return { ...t.start, style: { ...t.start.style, wordWrapWidth: Math.max(100, e.x - t.startScreen[0].x - Math.floor(u / 6)) } };
      }
      // Callout: anchor 1 = the wrap width (min 100) with the box's left
      // edge kept; the balloon centre follows.
      case "callout": {
        if (t.mode.handleIndex !== 1) break;
        const u = t.start.style, p = u.wordWrapWidth ?? 200, d = t.startScreen[1].x - p / 2 - 10, x = Math.max(100, e.x - d - 10), y = N(n, { x: d + x / 2 + 10, y: t.startScreen[1].y });
        return y ? { ...Y(t.start, [t.start.points[0], y]), style: { ...u, wordWrapWidth: x } } : null;
      }
      case "image":
        return Bf(t, e, n);
      // Anchored pin (Anchor drawing): its one anchor moves the fixed pane
      // position like a body move (a fixed drawing takes no point change;
      // the pin has a single point).
      case "pin":
        if (t.start.anchored) return fo(n, t.start, t.startScreen, e.x - t.startCursor.x, e.y - t.startCursor.y, t.pane);
        break;
      case "polyline": {
        const u = t.mode.handleIndex, p = t.startScreen.length;
        if (p > 2 && (u === 0 || u === p - 1)) {
          const d = t.startScreen[u === 0 ? p - 1 : 0];
          if (Math.hypot(e.x - d.x, e.y - d.y) < Nl) {
            const x = N(n, e);
            if (!x) return null;
            const y = t.start.points.slice();
            return y[u] = o(x), { ...Y(t.start, y), closed: !0 };
          }
        }
        break;
      }
      case "disjoint-channel":
        return vf(t, e, n, o);
      // Ellipse: moving an end rebuilds the minor-axis point at the radius
      // the ellipse had when the drag started (Shift: see ./shift).
      case "ellipse":
        if (t.mode.handleIndex <= 1) return Zl(t, e, n, !1, o);
        break;
      case "rotated-rectangle":
        if (t.start.fmt === 2) return Lf(t, e, n, o);
        break;
      // The h-line anchor is a vertical resize (price only), the v-line
      // anchor a horizontal resize (time only).
      case "horizontal-line": {
        const u = N(n, e);
        return u ? Y(t.start, [{ time: t.start.points[0].time, price: o(u).price }]) : null;
      }
      case "vertical-line": {
        const u = N(n, e);
        return u ? Y(t.start, [{ time: o(u).time, price: t.start.points[0].price }]) : null;
      }
    }
  if (t.mode.hit === "body" && t.start.kind === "signpost") {
    const u = e.x - t.startCursor.x, p = e.y - t.startCursor.y, d = N(n, { x: t.startScreen[0].x + u, y: t.startScreen[0].y }), x = ((f = t.pane) == null ? void 0 : f.h) ?? 0, y = jo(t.start, t.startScreen[0], n, x);
    if (!d) return null;
    const g = Y(t.start, [{ time: d.time, price: t.start.points[0].price }]), m = Oi(g, n, x, y.anchor.y + p);
    return m == null ? g : { ...g, style: { ...g.style, signpostPosition: m } };
  }
  if (t.mode.hit === "body")
    return fo(n, t.start, t.startScreen, e.x - t.startCursor.x, e.y - t.startCursor.y, t.pane);
  if (t.start.kind === "rectangle" && t.mode.handleIndex >= 4 && t.startScreen.length === 2) {
    const [u, , p] = xt(t.startScreen[0], t.startScreen[1]);
    let { x: d, y: x } = u, { x: y, y: g } = p;
    switch (t.mode.handleIndex) {
      case 4:
        x = e.y;
        break;
      case 5:
        y = e.x;
        break;
      case 6:
        g = e.y;
        break;
      case 7:
        d = e.x;
        break;
    }
    const m = N(n, { x: d, y: x }), b = N(n, { x: y, y: g });
    return !m || !b ? null : Y(t.start, [m, b]);
  }
  if (r != null && r.isBbox && t.startScreen.length === 2 && t.mode.handleIndex < 4) {
    const p = xt(t.startScreen[0], t.startScreen[1])[(t.mode.handleIndex + 2) % 4], d = N(n, e), x = N(n, p);
    return !d || !x ? null : Y(t.start, [o(d), x]);
  }
  const l = N(n, e);
  if (!l) return null;
  const s = t.mode.handleIndex, c = t.start.points.slice();
  if (s < 0 || s >= c.length) return null;
  c[s] = o(l);
  const a = Y(t.start, c);
  if (a.kind === "trend-angle" && t.startScreen.length === 2 && s <= 1) {
    const u = s === 0 ? e : t.startScreen[0], p = s === 1 ? e : t.startScreen[1];
    return { ...a, style: { ...a.style, angle: Ul(u, p) } };
  }
  return a;
}
function Kl(t, e) {
  const n = t.xToTime(e);
  if (n == null) return null;
  const o = t.timeToX(n);
  if (o == null || o <= e + 1e-6) return n;
  const i = t.timeToBarIndex(n);
  return i == null ? n : t.barIndexToTime(i - 1) ?? n;
}
function Pf(t, e, n) {
  if (t.mode.hit !== "handle") return null;
  const o = t.start, i = o.style, r = t.mode.handleIndex, l = t.startScreen[0], s = i.fontSize ?? 14, c = nn(i), { heights: a, mins: h } = Dl(i), f = Lh(s), u = c.map(() => f), p = (B) => B.reduce((R, U) => R + U, 0), d = p(c), x = p(a), y = El(r);
  if (y) {
    const B = {};
    if (y.col != null) {
      const R = l.x + p(c.slice(0, y.col));
      B.tableColWidths = c.map((U, q) => q === y.col ? Math.max(f, e.x - R) : U);
    }
    if (y.row != null) {
      const R = l.y + p(a.slice(0, y.row));
      B.tableRowHeights = a.map((U, q) => q === y.row ? Math.max(h[q], e.y - R) : U);
    }
    return { ...o, style: { ...i, ...B } };
  }
  if (r > 3) return null;
  const g = r === 0 || r === 1, m = r === 0 || r === 2, b = { x: l.x + (g ? 0 : d), y: l.y + (m ? 0 : x) }, w = { x: b.x + (g ? d : -d), y: b.y + (m ? x : -x) }, k = f * c.length, v = p(h);
  let M = g ? Math.min(e.x, w.x - k) : Math.max(e.x, w.x + k);
  const L = m ? Math.min(e.y, w.y - v) : Math.max(e.y, w.y + v);
  let A = o.points[0].time;
  const C = o.anchored && t.pane && t.pane.w > 0 && t.pane.h > 0 ? t.pane : null;
  if (g && !C) {
    const B = Kl(n, M), R = B == null ? null : n.timeToX(B);
    if (B == null || R == null) return null;
    A = B, M = R;
  }
  let T = o.points[0].price;
  if (m && !C) {
    const B = n.yToPrice(L);
    if (B == null) return null;
    T = B;
  }
  const E = b.x - M, W = b.y - L, H = ao(c, u, g ? d + E : d - E);
  g && (H[H.length - 1] += Math.round(l.x + d) - M - p(H));
  const F = ao(a, h, m ? x + W : x - W), I = Rl(s);
  if (C) {
    const B = g ? M : l.x, R = m ? L : l.y;
    return {
      ...o,
      anchored: { x: B / C.w, y: R / C.h },
      style: { ...i, tableColWidths: H.map((U) => Math.max(U, f)), tableRowHeights: F.map((U) => Math.max(U, I)) }
    };
  }
  return {
    ...o,
    points: [{ time: A, price: T }],
    style: { ...i, tableColWidths: H.map((B) => Math.max(B, f)), tableRowHeights: F.map((B) => Math.max(B, I)) }
  };
}
function Bf(t, e, n) {
  const o = t.start, i = o.image, r = Xo(i == null ? void 0 : i.name);
  if (!i || !r || t.mode.hit !== "handle" || t.mode.handleIndex > 3) return null;
  const [l, s] = gh[t.mode.handleIndex], c = { x: t.startScreen[0].x + (i.dx ?? 0), y: t.startScreen[0].y }, a = { x: c.x - l * i.cssWidth / 2, y: c.y - s * i.cssHeight / 2 }, h = Math.max(Math.abs(a.x - e.x) / r.width, Math.abs(a.y - e.y) / r.height), f = Math.round(r.width * h), u = Math.round(r.height * h), p = { x: a.x + l * f / 2, y: a.y + s * u / 2 }, d = N(n, p);
  if (!d) return null;
  const x = n.timeToX(d.time);
  return { ...o, points: [d], image: { ...i, cssWidth: f, cssHeight: u, dx: x == null ? 0 : p.x - x } };
}
function Ef(t, e) {
  if (e.length < 2) return "grab";
  let n = 0, o = 0;
  for (const s of e)
    n += s.x, o += s.y;
  n /= e.length, o /= e.length;
  const i = t.x - n, r = t.y - o;
  if (Math.hypot(i, r) < 1) return "grab";
  const l = (Math.atan2(r, i) * 180 / Math.PI + 360) % 180;
  return l < 22.5 || l >= 157.5 ? "ew-resize" : l < 67.5 ? "nwse-resize" : l < 112.5 ? "ns-resize" : "nesw-resize";
}
const If = /* @__PURE__ */ new Set(["text", "pin", "table"]);
function $f(t) {
  return If.has(t);
}
function Rf(t, e, n) {
  if (!$f(t.kind) || n.w <= 0 || n.h <= 0) return null;
  if (!t.anchored) {
    const a = ot(e, t.points[0]);
    return a ? { ...t, anchored: { x: a.x / n.w, y: a.y / n.h } } : null;
  }
  const o = t.anchored.x * n.w, i = t.anchored.y * n.h, r = Kl(e, o), l = e.yToPrice(i);
  if (r == null || l == null) return null;
  const { anchored: s, ...c } = t;
  return Y(c, [{ time: r, price: l }]);
}
const zf = 320, Df = /* @__PURE__ */ new Set([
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
function Ui(t, e, n) {
  if (!Df.has(t.kind) || e.length === 0) return !0;
  const o = t.style;
  if (o.extendLeft || o.extendRight || t.anchored) return !0;
  let i = 1 / 0, r = 1 / 0, l = -1 / 0, s = -1 / 0;
  for (const f of e) {
    if (!Number.isFinite(f.x) || !Number.isFinite(f.y)) return !0;
    f.x < i && (i = f.x), f.x > l && (l = f.x), f.y < r && (r = f.y), f.y > s && (s = f.y);
  }
  let c = 1;
  for (const f of o.levels ?? []) f.visible !== !1 && Math.abs(f.coeff) > c && (c = Math.abs(f.coeff));
  const a = typeof t.text == "string" ? t.text.length * (o.fontSize ?? 14) : 0, h = Math.hypot(l - i, s - r) * c + zf + a;
  return l + h >= n.x0 && i - h <= n.x1 && s + h >= n.y0 && r - h <= n.y1;
}
const Of = 1;
function Wf(t, e, n, o = () => [], i = () => ({ timeZone: "UTC", intraday: !0 }), r = () => null) {
  return {
    priceToY: (l) => e.priceToCoordinate(l),
    yToPrice: (l) => e.coordinateToPrice(l),
    isLog: () => e.priceScale().options().mode === Of,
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
      const s = t.timeScale().timeToCoordinate(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = ct(l);
      if (a == null) return null;
      const h = po(c, a, r());
      return h == null ? null : Ql(t, h);
    },
    xToTime: (l) => {
      const s = t.timeScale().coordinateToTime(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = t.timeScale().coordinateToLogical(l), h = ct(c[c.length - 1].time);
      if (a == null || h == null) return null;
      const f = r();
      if (f && a > c.length - 1) {
        const d = Math.round(a - (c.length - 1));
        if (d <= 0) return c[c.length - 1].time;
        const x = f.time(d, h);
        if (x != null) return x;
      }
      const u = ct(c[0].time);
      if (f != null && f.pastTime && u != null && a < 0) {
        const d = Math.round(-a);
        if (d <= 0) return c[0].time;
        const x = f.pastTime(d, u);
        if (x != null) return x;
      }
      const p = Wn(c);
      return p <= 0 ? null : a > c.length - 1 ? h + Math.max(1, Math.round(a - (c.length - 1))) * p : Math.round(h + (a - (c.length - 1)) * p);
    },
    barAt: (l) => Nf(n(), l),
    timeToBarIndex: (l) => {
      const s = n();
      if (s.length === 0) return null;
      const c = ct(l);
      if (c == null) return null;
      const a = po(s, c, r());
      return a == null ? null : Math.round(a);
    },
    barIndexToTime: (l) => {
      const s = n();
      if (s.length === 0) return null;
      if (l >= 0 && l < s.length) return s[l].time;
      const c = s.length - 1, a = ct(s[c].time);
      if (a == null) return null;
      const h = r();
      if (h && l > c) {
        const p = h.time(l - c, a);
        if (p != null) return p;
      }
      const f = ct(s[0].time);
      if (h != null && h.pastTime && f != null && l < 0) {
        const p = h.pastTime(-l, f);
        if (p != null) return p;
      }
      const u = Wn(s);
      return Math.round(a + (l - c) * u);
    },
    bars: n,
    visibleTimeRange: () => {
      const l = t.timeScale().getVisibleRange();
      if (!l) return null;
      const s = ct(l.from), c = ct(l.to);
      return s == null || c == null ? null : { from: s, to: c };
    },
    indicatorValuesAt: (l) => o(ct(l)),
    pipSize: () => {
      const l = e.options().priceFormat;
      return l && typeof l.minMove == "number" && l.minMove > 0 ? l.minMove : 0.01;
    },
    addPriceLine: (l) => e.createPriceLine(l),
    removePriceLine: (l) => e.removePriceLine(l),
    zoomToScreenRect: (l, s, c, a) => {
      const h = t.timeScale(), f = h.coordinateToLogical(Math.min(l, s)), u = h.coordinateToLogical(Math.max(l, s));
      f != null && u != null && u > f && h.setVisibleLogicalRange({ from: f, to: u });
      const p = e.coordinateToPrice(c), d = e.coordinateToPrice(a);
      if (p != null && d != null) {
        const x = Math.min(p, d), y = Math.max(p, d);
        if (y > x) {
          const g = e.priceScale();
          g.setAutoScale(!1), g.setVisibleRange({ from: x, to: y });
        }
      }
    },
    formatTime: (l) => {
      const s = t.options(), c = s.localization.timeFormatter;
      if (c) return c(l);
      const a = ct(l);
      if (a == null) return String(l);
      const h = new Date(a * 1e3), f = Hf(s.localization.locale).format(h), u = `${h.getUTCDate()} ${f} '${String(h.getUTCFullYear() % 100).padStart(2, "0")}`;
      if (!s.timeScale.timeVisible) return u;
      const p = (x) => String(x).padStart(2, "0"), d = `${p(h.getUTCHours())}:${p(h.getUTCMinutes())}${s.timeScale.secondsVisible ? `:${p(h.getUTCSeconds())}` : ""}`;
      return `${u}   ${d}`;
    },
    timeInfo: () => i(),
    timeAxis: () => {
      const l = t.options().layout;
      return { height: t.timeScale().height(), width: t.timeScale().width(), fontSize: l.fontSize, fontFamily: l.fontFamily };
    }
  };
}
const Vi = /* @__PURE__ */ new Map();
function Hf(t) {
  let e = Vi.get(t);
  return e || (e = new Intl.DateTimeFormat(t, { month: "short", timeZone: "UTC" }), Vi.set(t, e)), e;
}
function ct(t) {
  if (typeof t == "number") return t;
  if (typeof t == "string") {
    const e = Date.parse(t);
    return Number.isFinite(e) ? e / 1e3 : null;
  }
  return typeof t == "object" && t !== null && "year" in t ? Date.UTC(t.year, t.month - 1, t.day) / 1e3 : null;
}
function Wn(t) {
  if (t.length < 2) return 86400;
  const e = [];
  for (let n = Math.max(1, t.length - 50); n < t.length; n++) {
    const o = ct(t[n - 1].time), i = ct(t[n].time);
    o != null && i != null && i > o && e.push(i - o);
  }
  return e.length === 0 ? 86400 : (e.sort((n, o) => n - o), e[Math.floor(e.length / 2)]);
}
function po(t, e, n) {
  const o = t.length, i = ct(t[0].time), r = ct(t[o - 1].time);
  if (i == null || r == null) return null;
  const l = (n == null ? void 0 : n.timeKey) ?? ((c) => c), s = l(e);
  if (s >= l(r)) {
    if (n) return o - 1 + n.slots(e, r);
    if (e <= r) return o - 1;
    const c = Wn(t);
    return c > 0 ? o - 1 + Math.floor((e - r) / c) : null;
  }
  if (s < l(i)) {
    if (n != null && n.pastSlots) return -n.pastSlots(e, i);
    const c = Wn(t);
    return c > 0 ? (e - i) / c : null;
  }
  return _f(t, s, l);
}
function _f(t, e, n) {
  let o = 0, i = t.length - 1;
  for (; o < i; ) {
    const r = o + i + 1 >> 1, l = ct(t[r].time);
    l != null && n(l) <= e ? o = r : i = r - 1;
  }
  return o;
}
function Ql(t, e) {
  const n = t.timeScale(), o = Math.floor(e), i = n.logicalToCoordinate(o);
  if (i == null) return null;
  const r = e - o;
  if (r === 0) return i;
  const l = n.logicalToCoordinate(o + 1);
  return l == null ? i : i + r * (l - i);
}
function pu(t, e, n, o) {
  if (n.length === 0) return null;
  const i = po(n, e, o);
  return i == null ? null : Ql(t, i);
}
function Nf(t, e) {
  if (t.length === 0) return null;
  const n = ct(e);
  if (n == null) return t[0];
  let o = t[0], i = 1 / 0;
  for (const r of t) {
    const l = ct(r.time);
    if (l == null) continue;
    const s = Math.abs(l - n);
    s < i && (o = r, i = s);
  }
  return o;
}
const Gi = "#1e53e5";
function Ff(t, e, n) {
  const o = { clips: /* @__PURE__ */ new Map(), grads: /* @__PURE__ */ new Map() };
  for (const i of e) xo(t, i, n, o);
}
function xo(t, e, n, o) {
  switch (e.t) {
    case "clip": {
      const l = e.polys;
      o.clips.set(e.name, (s) => {
        const a = new Path2D();
        a.rect(-1e5, -1e5, 2 * 1e5, 2 * 1e5);
        for (const h of l)
          if (h.length) {
            a.moveTo(h[0].x, h[0].y);
            for (let f = 1; f < h.length; f++) a.lineTo(h[f].x, h[f].y);
            a.closePath();
          }
        s.clip(a, "evenodd");
      });
      return;
    }
    case "clipRect": {
      const { x: l, y: s, w: c, h: a } = e;
      o.clips.set(e.name, (h) => {
        const f = new Path2D();
        f.rect(l, s, c, a), h.clip(f);
      });
      return;
    }
    case "radialGradient": {
      const l = t.createRadialGradient(e.cx, e.cy, 0, e.cx, e.cy, e.r);
      for (const s of e.stops) l.addColorStop(s.offset, ts(s.color, s.opacity));
      o.grads.set(e.name, l);
      return;
    }
    case "hit":
    case "hitPath":
      return;
    case "anchors":
      qf(t, e.pts, e.squares, n.anchors);
      return;
  }
  const i = "clip" in e && e.clip ? o.clips.get(e.clip) : void 0, r = !!i || e.t === "group" || "transform" in e && !!e.transform;
  switch (r && t.save(), i && i(t), e.t) {
    case "line": {
      const l = new Path2D();
      l.moveTo(e.a.x, e.a.y), l.lineTo(e.b.x, e.b.y), we(t, l, e, o, !1);
      break;
    }
    case "polyline":
    case "polygon": {
      const l = new Path2D();
      e.pts.forEach((s, c) => c === 0 ? l.moveTo(s.x, s.y) : l.lineTo(s.x, s.y)), e.t === "polygon" && e.pts.length && l.closePath(), we(t, l, e, o, !0);
      break;
    }
    case "path": {
      e.transform && no(t, e.transform), we(t, new Path2D(e.d), e, o, !0);
      break;
    }
    case "rect": {
      if (e.w < 0 || e.h < 0) break;
      const l = new Path2D(), s = Math.min(e.rx ?? e.ry ?? 0, e.w / 2), c = Math.min(e.ry ?? e.rx ?? 0, e.h / 2);
      s > 0 || c > 0 ? yo(l, e.x, e.y, e.w, e.h, s, c) : l.rect(e.x, e.y, e.w, e.h), we(t, l, e, o, !0);
      break;
    }
    case "circle": {
      if (e.r <= 0) break;
      const l = new Path2D();
      l.arc(e.cx, e.cy, e.r, 0, Math.PI * 2), we(t, l, e, o, !0);
      break;
    }
    case "ellipse": {
      if (e.transform && no(t, e.transform), e.rx <= 0 || e.ry <= 0) break;
      const l = new Path2D();
      l.ellipse(e.cx, e.cy, e.rx, e.ry, 0, 0, Math.PI * 2), we(t, l, e, o, !0);
      break;
    }
    case "text":
      Vf(t, e, n);
      break;
    case "image":
      Xf(t, e, n);
      break;
    case "glyph":
      jf(t, e, n);
      break;
    case "group": {
      if (e.transform && no(t, e.transform), e.opacity != null && e.opacity < 1) {
        const l = Yf(t);
        if (l) {
          for (const s of e.items) xo(l, s, n, o);
          t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.globalAlpha *= e.opacity, t.drawImage(l.canvas, 0, 0), t.restore();
          break;
        }
        t.globalAlpha *= e.opacity;
      }
      for (const l of e.items) xo(t, l, n, o);
      break;
    }
  }
  r && t.restore();
}
function Yf(t) {
  const e = t.canvas.width, n = t.canvas.height;
  if (!e || !n) return null;
  const o = document.createElement("canvas");
  o.width = e, o.height = n;
  const i = o.getContext("2d");
  return i ? (i.setTransform(t.getTransform()), i) : null;
}
function we(t, e, n, o, i) {
  const r = n.fillRef ? o.grads.get(n.fillRef) ?? null : i ? n.fill ?? "#000000" : null, l = n.stroke, s = n.shadow;
  if (r && r !== "none" && r !== "transparent" && (t.save(), s && Xi(t, s), t.globalAlpha *= n.fillOpacity ?? 1, t.fillStyle = r, t.fill(e, n.fillRule === "evenodd" ? "evenodd" : "nonzero"), t.restore()), l && l !== "none" && l !== "transparent") {
    const c = n.strokeWidth ?? 1;
    if (c <= 0) return;
    t.save(), s && (!r || r === "none" || r === "transparent") && Xi(t, s), t.globalAlpha *= n.strokeOpacity ?? 1, t.strokeStyle = l, t.lineWidth = c, t.lineCap = n.cap ?? "butt", t.lineJoin = n.join ?? "miter", t.setLineDash(Uf(n.dash)), t.stroke(e), t.restore();
  }
}
function Xi(t, e) {
  t.shadowOffsetX = e.dx, t.shadowOffsetY = e.dy, t.shadowBlur = e.blur, t.shadowColor = e.color;
}
function Uf(t) {
  if (!t || t === "none") return [];
  const e = t.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
  return !e.length || e.every((n) => n === 0) ? [] : e.length % 2 ? [...e, ...e] : e;
}
function yo(t, e, n, o, i, r, l) {
  t.moveTo(e + r, n), t.lineTo(e + o - r, n), t.ellipse(e + o - r, n + l, r, l, 0, -Math.PI / 2, 0), t.lineTo(e + o, n + i - l), t.ellipse(e + o - r, n + i - l, r, l, 0, 0, Math.PI / 2), t.lineTo(e + r, n + i), t.ellipse(e + r, n + i - l, r, l, 0, Math.PI / 2, Math.PI), t.lineTo(e, n + l), t.ellipse(e + r, n + l, r, l, 0, Math.PI, 3 * Math.PI / 2), t.closePath();
}
function no(t, e) {
  const n = /(rotate|translate|scale|matrix)\s*\(([^)]*)\)/g;
  let o;
  for (; o = n.exec(e); ) {
    const i = o[2].split(/[\s,]+/).filter(Boolean).map(Number);
    switch (o[1]) {
      case "rotate": {
        const r = (i[0] ?? 0) * Math.PI / 180;
        i.length >= 3 ? (t.translate(i[1], i[2]), t.rotate(r), t.translate(-i[1], -i[2])) : t.rotate(r);
        break;
      }
      case "translate":
        t.translate(i[0] ?? 0, i[1] ?? 0);
        break;
      case "scale":
        t.scale(i[0] ?? 1, i[1] ?? i[0] ?? 1);
        break;
      case "matrix":
        t.transform(i[0], i[1], i[2], i[3], i[4], i[5]);
        break;
    }
  }
}
function Vf(t, e, n) {
  const o = e.pre ? e.text : e.text.replace(/\s+/g, " ").trim();
  if (!o) return;
  t.save(), e.opacity != null && (t.globalAlpha *= e.opacity);
  const i = e.weight === "bold" ? 700 : e.weight ?? 400;
  t.font = `${e.fontStyle === "italic" ? "italic " : ""}${i} ${e.size}px ${e.family ?? n.fontFamily}`, t.textAlign = e.anchor === "middle" ? "center" : e.anchor === "end" ? "right" : "left";
  let r = e.y;
  e.baseline === "central" ? (t.textBaseline = "alphabetic", r += Gf(t)) : t.textBaseline = e.baseline === "middle" ? "middle" : e.baseline === "hanging" ? "hanging" : "alphabetic", t.fillStyle = e.fill ?? "#000000", t.fillText(o, e.x, r), t.restore();
}
const ji = /* @__PURE__ */ new Map();
function Gf(t) {
  let e = ji.get(t.font);
  if (e == null) {
    const n = t.measureText("H");
    e = (n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2, ji.set(t.font, e);
  }
  return e;
}
const qi = /* @__PURE__ */ new Map();
function Jl(t, e) {
  let n = qi.get(t);
  return n || (n = new Image(), n.onload = () => {
    var o;
    return (o = e.onAsyncLoad) == null ? void 0 : o.call(e);
  }, n.src = t, qi.set(t, n)), n.complete && n.naturalWidth > 0 ? n : null;
}
function Xf(t, e, n) {
  if (!e.href) return;
  const o = Jl(e.href, n);
  if (o) {
    if (t.save(), e.opacity != null && (t.globalAlpha *= e.opacity), e.stretch) t.drawImage(o, e.x, e.y, e.w, e.h);
    else {
      const i = Math.min(e.w / o.naturalWidth, e.h / o.naturalHeight), r = o.naturalWidth * i, l = o.naturalHeight * i;
      t.drawImage(o, e.x + (e.w - r) / 2, e.y + (e.h - l) / 2, r, l);
    }
    t.restore();
  }
}
function jf(t, e, n) {
  const o = e.glyph.trim();
  if (o) {
    if (o.startsWith("<svg")) {
      let i = o.replace(/currentColor/g, e.color);
      /xmlns=/.test(i) || (i = i.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
      const r = Jl(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`, n);
      r && t.drawImage(r, e.x, e.y, e.size, e.size);
      return;
    }
    t.save(), t.font = `${e.size - 4}px ${n.fontFamily}`, t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = e.color, t.fillText(o, e.x + e.size / 2, e.y + e.size / 2), t.restore();
  }
}
function qf(t, e, n, o) {
  const i = o.selected ? 2 : 1;
  e.forEach((r, l) => {
    const s = !!(n != null && n.includes(l));
    if (t.save(), o.hovered === l) {
      t.strokeStyle = ts(Gi, 0.2), t.lineWidth = 3;
      const a = new Path2D();
      s ? yo(a, r.x - 6 - 1.5, r.y - 6 - 1.5, 15, 15, 4.5, 4.5) : a.arc(r.x, r.y, 6 + 1.5, 0, Math.PI * 2), t.stroke(a);
    }
    const c = new Path2D();
    if (s) {
      const a = 12 - i;
      yo(c, r.x - 6 + i / 2, r.y - 6 + i / 2, a, a, 3, 3);
    } else c.arc(r.x, r.y, 6 - i / 2, 0, Math.PI * 2);
    t.fillStyle = o.fillAt(r.y), t.fill(c), t.strokeStyle = Gi, t.lineWidth = i, t.stroke(c), t.restore();
  });
}
function ts(t, e) {
  if (e >= 1) return t;
  const n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
  if (n) {
    const i = n[1].length === 3 ? n[1].split("").map((l) => l + l).join("") : n[1], r = parseInt(i, 16);
    return `rgba(${r >> 16}, ${r >> 8 & 255}, ${r & 255}, ${e})`;
  }
  const o = /^rgba?\(([^)]*)\)$/i.exec(t);
  if (o) {
    const [i, r, l, s] = o[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return `rgba(${i}, ${r}, ${l}, ${(s ?? 1) * e})`;
  }
  return t;
}
const Ht = (t) => t.pointerType === "touch" || t.pointerType === "pen", Zf = () => `dw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
class du {
  constructor(e, n, o = {}) {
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
    this.chart = e, this.series = n, this.opts = { magnet: "off", ...o };
    const i = o.bars ?? (() => Qf(n));
    this.coords = Wf(e, n, i, () => [], o.timeInfo), o.formatLabel && (this.coords.formatLabel = o.formatLabel), this.primitive = new tu(this), n.attachPrimitive(this.primitive), this.el = e.chartElement(), this.listen(this.el, "pointerdown", (r) => this.onPointerDown(r), !0), this.listen(this.el, "pointermove", (r) => this.onHover(r)), this.listen(this.el, "pointerleave", () => {
      this.hoverCursor = null, this.setHover(null);
    }), this.listen(this.el, "dblclick", (r) => this.onDoubleClick(r), !0), o.keyboard !== !1 && (this.listen(window, "keydown", (r) => this.onKey(r)), this.listen(window, "keyup", (r) => this.onKey(r))), this.listen(window, "blur", () => {
      this.keyShift = this.keyCtrl = this.ptrShift = this.ptrCtrl = !1;
    }), this.off.push(dh(() => {
      var r;
      for (const l of this.list) l.kind === "image" && yh((r = l.image) == null ? void 0 : r.name) && this.remove(l.id);
      this.redraw();
    }));
  }
  on(e, n) {
    return this.listeners[e].add(n), () => this.listeners[e].delete(n);
  }
  /** Arm a tool (a DrawingKind of the core specs) or disarm (null). `glyph`:
   *  the font-icon glyph to place. */
  setTool(e, n = {}) {
    const o = e ? ho(e) ?? null : null;
    o && this.setDrawingsVisible(!0), this.spec = o, this.glyph = n.glyph, this.pending = [], this.cursor = null, this.emit("tool", o ? o.kind : null), this.redraw();
  }
  tool() {
    var e;
    return ((e = this.spec) == null ? void 0 : e.kind) ?? null;
  }
  /** Cancel a half-placed drawing and its preview; the armed tool stays. No-op with nothing pending. */
  cancelPending() {
    this.pending.length && (this.pending = [], this.cursor = null, this.redraw());
  }
  setMagnet(e) {
    this.opts.magnet = e;
  }
  setInterval(e) {
    this.opts.interval = e, this.dropHidden(), this.redraw();
  }
  /** "Hide all drawings": hide / show every drawing without touching
   *  them (the drawings' own `hidden` flag and the saved JSON stay as they
   *  are). Hiding disarms the tool and clears the selection. */
  setDrawingsVisible(e) {
    this.visible !== e && (this.visible = e, e || (this.spec && this.setTool(null), this.dropHidden()), this.emit("visibility", e), this.redraw());
  }
  drawingsVisible() {
    return this.visible;
  }
  setStayInDrawingMode(e) {
    this.opts.stayInDrawingMode = e;
  }
  /** Change the `touchHitTolerance` option; undefined = mouse slop for every pointer. */
  setTouchHitTolerance(e) {
    this.opts.touchHitTolerance = e;
  }
  /** View-only switch (see the `interactive` option). Turning it off clears the selection, the pending points of
   *  a half-placed drawing, the hover and the preview cursor; the armed tool and the drawings are left as they are,
   *  and a drag already in progress finishes on its release. */
  setInteractive(e) {
    this.opts.interactive = e, !e && (this.pending = [], this.hoverCursor = null, this.cursor = null, this.setHover(null), this.selected.length && this.select([]), this.redraw());
  }
  /** Replace the label hook after construction (e.g. a live language switch) and
   *  repaint; `undefined` restores the library defaults. */
  setFormatLabel(e) {
    this.coords.formatLabel = e, this.redraw();
  }
  drawings() {
    return this.list;
  }
  get(e) {
    return this.list.find((n) => n.id === e);
  }
  /** Add a drawing (default style of its kind when none); returns its id. */
  add(e) {
    const n = { id: Zf(), style: ve(e.kind), ...e };
    return this.list = [...this.list, n], this.emit("add", n), this.changed(), n.id;
  }
  update(e) {
    const n = this.get(e.id);
    n && (this.list = this.list.map((o) => o.id === e.id ? e : o), this.dropHidden(), this.emit("update", e, n), this.changed());
  }
  /** Hide / show one drawing (its `hidden` flag, saved with it): a hidden
   *  drawing is not drawn, hit or selected. */
  setHidden(e, n) {
    const o = this.get(e);
    !o || !!o.hidden === n || this.update({ ...o, hidden: n });
  }
  remove(e) {
    const n = this.get(e);
    n && (this.list = this.list.filter((o) => o.id !== e), this.selected.includes(e) && this.select(this.selected.filter((o) => o !== e)), this.emit("remove", n), this.changed());
  }
  clear() {
    this.list = [], this.select([]), this.changed();
  }
  /** Z-order (Visual order): the list order is the draw order. */
  bringToFront(e) {
    this.reorder(e, this.list.length - 1);
  }
  sendToBack(e) {
    this.reorder(e, 0);
  }
  select(e) {
    this.selected = e.filter((n) => this.get(n)), this.tableUi && !this.selected.includes(this.tableUi.id) && (this.tableUi = null), this.emit("selection", this.selected), this.redraw();
  }
  selection() {
    return this.selected;
  }
  /** Image: placed at the pane centre at its initial size (a quarter of
   *  the pane at most) and selected. The file must be known to the core
   *  image cache (cacheImage / setImageReader) under `name`. */
  addImage(e) {
    const { w: n, h: o } = this.paneSize(), i = N(this.coords, { x: n / 2, y: o / 2 });
    if (!i) return null;
    const r = ve("image"), l = this.add({
      kind: "image",
      points: [i],
      image: { name: e.name, ...mh(e.width, e.height, n, o) },
      style: { ...r, transparency: e.transparency ?? r.transparency }
    });
    return this.select([l]), l;
  }
  /** "Anchor drawing" (text, pin, table): an anchored drawing keeps its
   *  pane position when the chart scrolls; toggling back turns it into a
   *  time / price point again. Returns whether the drawing changed. */
  toggleAnchored(e) {
    const n = this.get(e);
    if (!n) return !1;
    const o = Rf(n, this.coords, this.paneSize());
    return o ? (this.update(o), this.emit("gestureEnd"), !0) : !1;
  }
  /** The table UI state (active cell, editor open, hovered edge) or null. */
  tableState() {
    return this.tableUi;
  }
  setTableCellText(e, n, o) {
    const i = this.get(e);
    (i == null ? void 0 : i.kind) === "table" && this.update({ ...i, style: { ...i.style, ...Eh(i.style, n, o) } });
  }
  /** The cell editor closed (the cell stays active). */
  endTableEdit() {
    this.tableUi && (this.tableUi = { ...this.tableUi, editing: !1 }), this.redraw();
  }
  /** Table context actions on the active cell (insert after it, or at the
   *  end without one; remove its row / column). */
  tableOp(e, n) {
    var r, l;
    const o = this.get(e);
    if ((o == null ? void 0 : o.kind) !== "table") return;
    const i = ((r = this.tableUi) == null ? void 0 : r.id) === e ? this.tableUi.cell : null;
    if (n === "insert-column" || n === "insert-row")
      this.update({ ...o, style: { ...o.style, ...Ch(o.style, n === "insert-row" ? "row" : "column", i) } });
    else {
      const s = n === "remove-row" ? "row" : "column";
      if (!i || !Ph(o.style, s)) return;
      const c = Bh(o.style, s, i);
      this.update({ ...o, style: { ...o.style, ...c.patch } }), this.tableUi = { id: e, cell: c.cell, editing: ((l = this.tableUi) == null ? void 0 : l.editing) ?? !1, edge: null };
    }
    this.emit("gestureEnd");
  }
  /** The drawings as JSON (the core Drawing model). */
  exportJSON() {
    return JSON.stringify(this.list);
  }
  /** Replace the drawings from JSON (string or parsed): entries are checked
   *  and migrated (core parseDrawings); returns how many were loaded. */
  importJSON(e) {
    const n = typeof e == "string" ? JSON.parse(e) : e;
    return this.list = nf(n), this.select([]), this.changed(), this.list.length;
  }
  /** Redraw on the next frame (the chart repaints the primitive). */
  redraw() {
    this.primitive.requestUpdate();
  }
  destroy() {
    this.endGesture(), this.releaseChart(!0);
    for (const e of [...this.gestureOff]) e();
    for (const e of this.off) e();
    this.series.detachPrimitive(this.primitive);
  }
  // ── rendering (called by the primitive) ─────────────────────────────────
  /** Every visible drawing, then the placement preview, as scenes in pane
   *  coordinates, with the anchor state of their drawing (ring stroke 2 when
   *  selected, the hovered anchor's halo). */
  scenes(e, n) {
    var s, c;
    const o = [], i = this.coords, r = { w: e, h: n };
    for (const a of this.list) {
      if (!this.shown(a)) continue;
      const h = be(i, a, r);
      if (!h) continue;
      const f = this.selected.includes(a.id), u = ((s = this.hovered) == null ? void 0 : s.id) === a.id && !a.locked;
      if (!f && !u && !Ui(a, h, { x0: 0, y0: 0, x1: e, y1: n })) continue;
      const p = f || u && !this.spec, d = a.kind === "table" && f && ((c = this.tableUi) == null ? void 0 : c.id) === a.id ? this.tableUi : null, x = to(a, h, { w: e, h: n, coords: i, selected: p && !a.locked, hovered: u, textSelected: f, tableUi: d });
      o.push({ scene: x, selected: f, hoveredAnchor: u ? this.hovered.anchor : -1 }), f && a.locked && o.push({ scene: ef(h, a.style.color), selected: f, hoveredAnchor: -1 });
    }
    const l = this.previewScene(e, n);
    return l && o.push({ scene: l, selected: !1, hoveredAnchor: -1 }), o;
  }
  /** Axis labels of the visible drawings (core drawingAxisLabels) as
   *  lightweight-charts axis views: prices formatted by the series, times by
   *  the chart's time formatter. */
  axisViews() {
    const e = [], n = [], o = this.coords, i = this.paneSize(), r = this.series.priceFormatter();
    for (const l of this.list) {
      if (!this.shown(l)) continue;
      const s = be(o, l, i);
      if (!s) continue;
      const c = tf(l, s, o);
      for (const a of c.price) {
        const h = o.priceToY(a.price);
        h != null && e.push(Zi(h, r.format(a.price), a.back, a.color));
      }
      for (const a of c.time) {
        const h = o.timeToX(a.time);
        h != null && n.push(Zi(h, o.formatTime(a.time), a.back, a.color));
      }
    }
    return { price: e, time: n };
  }
  /** The cursor at a pane point, for the primitive hitTest (lightweight-
   *  charts shows it): crosshair while a tool is armed, the hovered
   *  drawing's cursor, else null (the chart's own). */
  hoveredId() {
    var e;
    return ((e = this.hovered) == null ? void 0 : e.id) ?? null;
  }
  cursorAt() {
    var e;
    return this.opts.interactive === !1 ? null : this.spec ? "crosshair" : (e = this.gesture) != null && e.active ? this.gesture.mode.hit === "body" ? "move" : this.hoverCursor : this.hoverCursor;
  }
  fontFamily() {
    return this.opts.fontFamily ?? this.chart.options().layout.fontFamily;
  }
  /** Chart background at a y (the anchor fill). */
  backgroundAt(e, n) {
    const o = this.chart.options().layout.background;
    return o.type === "gradient" && o.topColor && o.bottomColor ? Jf(o.topColor, o.bottomColor, n > 0 ? Math.max(0, Math.min(1, e / n)) : 0) : o.color ?? "#ffffff";
  }
  // ── internals ─────────────────────────────────────────────────────────────
  listen(e, n, o, i = !1) {
    e.addEventListener(n, o, i), this.off.push(() => e.removeEventListener(n, o, i));
  }
  emit(e, ...n) {
    for (const o of this.listeners[e]) o(...n);
  }
  changed() {
    this.emit("change", this.list), this.redraw();
  }
  reorder(e, n) {
    const o = this.list.findIndex((l) => l.id === e);
    if (o < 0) return;
    const i = this.list.slice(), [r] = i.splice(o, 1);
    i.splice(Math.max(0, Math.min(i.length, n)), 0, r), this.list = i, this.changed();
  }
  shown(e) {
    return this.visible && !e.hidden && (this.opts.interval == null || rs(e.visibility, this.opts.interval));
  }
  /** Drawings that are no longer shown leave the selection and the hover:
   *  Delete must not remove a drawing the user cannot see. */
  dropHidden() {
    const e = (n) => {
      const o = this.get(n);
      return !!o && this.shown(o);
    };
    this.hovered && !e(this.hovered.id) && (this.hovered = null, this.hoverCursor = null), this.selected.every(e) || this.select(this.selected.filter(e));
  }
  paneSize() {
    try {
      const e = this.chart.paneSize(this.series.getPane().paneIndex());
      return { w: e.width, h: e.height };
    } catch {
      return { w: 0, h: 0 };
    }
  }
  /** `p` moved onto the pane rect. */
  toPane(e) {
    const { w: n, h: o } = this.paneSize();
    return { x: Math.min(Math.max(e.x, 0), n), y: Math.min(Math.max(e.y, 0), o) };
  }
  /** The next placement point: on the pane edge when clampToPane and a point is pending (the preview and a
   *  dragToPlace release land where a press outside the pane would). */
  placementPoint(e) {
    return this.opts.clampToPane && this.spec && this.pending.length ? this.toPane(e) : e;
  }
  /** Pointer position in pane coordinates. */
  panePoint(e) {
    const o = (this.series.getPane().getHTMLElement() ?? this.el).getBoundingClientRect(), i = this.chart.priceScale("left").width(), r = this.el.getBoundingClientRect().left;
    return { x: e.clientX - r - i, y: e.clientY - o.top };
  }
  magnet() {
    var i;
    const e = this.opts.magnet ?? "off", n = e === "strong" ? "strong" : "weak", o = this.pending.length > 0 || !!((i = this.gesture) != null && i.active) && this.gesture.mode.hit === "handle";
    return this.shift && o ? { enabled: !1, mode: n } : this.ctrl ? { enabled: e === "off", mode: "strong" } : { enabled: e !== "off", mode: n };
  }
  snapFn() {
    const e = this.magnet();
    return e.enabled ? (n) => this.magnetOf(n, e.mode) ?? n : (n) => n;
  }
  /** The magnet snap of a point: the host's `magnetSource` candidates when set, else the bar OHLC. */
  magnetOf(e, n) {
    const o = this.opts.magnetSource;
    return o ? hf(e, this.coords, n, o) : af(e, this.coords, n);
  }
  dataAt(e) {
    const n = N(this.coords, e);
    return n ? this.snapFn()(n) : null;
  }
  /** The magnet-snapped aim point of the preview (x and y lock onto the
   *  candle when the magnet engages). */
  aimAt(e) {
    const n = this.magnet();
    if (!n.enabled) return e;
    const o = N(this.coords, e), i = o ? this.magnetOf(o, n.mode) : null;
    return i && ot(this.coords, i) || e;
  }
  /** `touch`: a fill counts as the drawing's body; a mouse or pen press on
   *  a fill passes through to the chart.
   *  `touchLike`: a touch / pen pointer, hit with `touchHitTolerance`. */
  hitTopmost(e, n, o) {
    const { w: i, h: r } = this.paneSize();
    if (e.x < 0 || e.x > i || e.y < 0 || e.y > r) return null;
    const l = (h) => (f) => {
      if (!this.shown(f)) return null;
      const u = be(this.coords, f, { w: i, h: r });
      if (!u) return null;
      const p = Math.max(h ?? 0, 6) + 16;
      return Ui(f, u, { x0: e.x - p, y0: e.y - p, x1: e.x + p, y1: e.y + p }) ? Jh(f, u, e, i, r, this.coords, this.selected.includes(f.id), h) : null;
    }, s = o ? this.opts.touchHitTolerance : void 0;
    let c = null;
    if (s != null && s > 6) {
      const h = Hi(this.list, l(), { fills: !1 });
      h && (c = { item: h.item, hit: l(s)(h.item) ?? h.hit });
    }
    c ?? (c = Hi(this.list, l(s), { fills: n }));
    const a = c && be(this.coords, c.item, { w: i, h: r });
    return c && a ? { drawing: c.item, mode: c.hit, pts: a } : null;
  }
  setHover(e) {
    var n, o;
    ((n = this.hovered) == null ? void 0 : n.id) === (e == null ? void 0 : e.id) && ((o = this.hovered) == null ? void 0 : o.anchor) === (e == null ? void 0 : e.anchor) || (this.hovered = e, this.redraw());
  }
  /** Take the pointer gesture from the chart: no pan / zoom until release. */
  holdChart(e) {
    if (this.savedScroll) return;
    const n = this.chart.options();
    if (this.savedScroll = { handleScroll: structuredClone(n.handleScroll), handleScale: structuredClone(n.handleScale) }, this.chart.applyOptions({ handleScroll: !1, handleScale: !1 }), Ht(e)) {
      const o = (i) => i.preventDefault();
      this.el.addEventListener("touchmove", o, { passive: !1 }), this.touchGuardOff = () => this.el.removeEventListener("touchmove", o), this.opts.secondFingerPinch || this.trackTouches(e.pointerId);
    }
  }
  /** Follow the touch / pen pointers of a hold: a later finger joins (onPointerDown), each lift leaves; the
   *  release the gesture asked for meanwhile happens when the last one is up. */
  trackTouches(e) {
    this.heldTouches = /* @__PURE__ */ new Set([e]);
    const n = (o) => {
      const i = o;
      !Ht(i) || !this.heldTouches || (this.heldTouches.delete(i.pointerId), !this.heldTouches.size && this.releaseWanted && this.releaseChart());
    };
    window.addEventListener("pointerup", n, !0), window.addEventListener("pointercancel", n, !0), this.heldTouchesOff = () => {
      window.removeEventListener("pointerup", n, !0), window.removeEventListener("pointercancel", n, !0);
    };
  }
  /** Give the chart its pan / zoom back; deferred while a finger of the hold is still down, unless `force`. */
  releaseChart(e = !1) {
    var n, o, i;
    if (!e && ((n = this.heldTouches) != null && n.size)) {
      this.releaseWanted = !0;
      return;
    }
    this.releaseWanted = !1, (o = this.heldTouchesOff) == null || o.call(this), this.heldTouchesOff = null, this.heldTouches = null, (i = this.touchGuardOff) == null || i.call(this), this.touchGuardOff = null, this.savedScroll && (this.chart.applyOptions(this.savedScroll), this.savedScroll = null);
  }
  /** Listen for a gesture's pointer events; the returned remover also leaves `gestureOff`. */
  gestureListen(e, n, o) {
    e.addEventListener(n, o);
    const i = () => {
      e.removeEventListener(n, o);
      const r = this.gestureOff.indexOf(i);
      r >= 0 && this.gestureOff.splice(r, 1);
    };
    return this.gestureOff.push(i), i;
  }
  /** A held gesture ends on pointerup AND pointercancel (the browser takes a touch gesture away with the
   *  latter): `done` runs once, both listeners are gone by then. */
  onRelease(e, n) {
    const o = (l) => {
      i(), r(), n(l);
    }, i = this.gestureListen(e, "pointerup", o), r = this.gestureListen(e, "pointercancel", o);
  }
  // keyboard on (default): the keys alone, exactly as 0.6.3; keyboard: false: the pointer events.
  get shift() {
    return this.opts.keyboard === !1 ? this.ptrShift : this.keyShift;
  }
  get ctrl() {
    return this.opts.keyboard === !1 ? this.ptrCtrl : this.keyCtrl;
  }
  /** Shift / Ctrl / Cmd of a pointer gesture: read from the event, so they work with `keyboard: false`. */
  pointerMods(e) {
    this.ptrShift = !!e.shiftKey, this.ptrCtrl = !!(e.ctrlKey || e.metaKey);
  }
  onKey(e) {
    const n = e.type === "keydown";
    if (e.key === "Shift" ? this.keyShift = n : (e.key === "Control" || e.key === "Meta") && (this.keyCtrl = n), !n || this.opts.interactive === !1) return;
    const o = e.target;
    if (!(o && (o.tagName === "INPUT" || o.tagName === "TEXTAREA" || o.isContentEditable))) {
      if (e.key === "Escape") {
        if (this.pending.length)
          this.pending = [], this.redraw(), this.emit("gestureEnd");
        else if (this.spec) this.setTool(null);
        else if (this.selected.length) this.select([]);
        else return;
        e.preventDefault();
      } else if ((e.key === "Delete" || e.key === "Backspace") && this.selected.length) {
        const i = this.selected.filter((r) => {
          var l;
          return !((l = this.get(r)) != null && l.locked);
        });
        if (!i.length) return;
        for (const r of i) this.remove(r);
        e.preventDefault();
      }
    }
  }
  onHover(e) {
    var l, s;
    if (this.pointerMods(e), this.opts.interactive === !1 || this.gesture || e.buttons) return;
    const n = this.panePoint(e);
    if (this.spec) {
      this.cursor = this.placementPoint(n), this.redraw();
      return;
    }
    const o = this.hitTopmost(n, e.pointerType === "touch", Ht(e));
    this.setHover(o ? { id: o.drawing.id, anchor: o.mode.hit === "handle" ? o.mode.handleIndex : -1 } : null);
    const i = (o == null ? void 0 : o.drawing.kind) === "table" && o.mode.hit === "handle" ? El(o.mode.handleIndex) : null, r = this.tableUi;
    (o == null ? void 0 : o.drawing.kind) === "table" && this.selected.includes(o.drawing.id) ? ((((l = r == null ? void 0 : r.edge) == null ? void 0 : l.row) ?? -1) !== ((i == null ? void 0 : i.row) ?? -1) || (((s = r == null ? void 0 : r.edge) == null ? void 0 : s.col) ?? -1) !== ((i == null ? void 0 : i.col) ?? -1) || (r == null ? void 0 : r.id) !== o.drawing.id) && (this.tableUi = r && r.id === o.drawing.id ? { ...r, edge: i } : { id: o.drawing.id, cell: null, editing: !1, edge: i }, this.redraw()) : r != null && r.edge && (this.tableUi = { ...r, edge: null }, this.redraw()), this.hoverCursor = o ? o.drawing.locked ? "default" : i ? i.col != null && i.row != null ? "default" : i.col != null ? "ew-resize" : "ns-resize" : o.mode.hit === "handle" ? Ef(o.pts[o.mode.handleIndex] ?? n, o.pts) : this.selected.includes(o.drawing.id) ? "move" : "pointer" : null;
  }
  onPointerDown(e) {
    var r, l, s;
    if (this.opts.interactive === !1 || e.button !== 0) return;
    if (Ht(e) && e.isPrimary === !1) {
      (r = this.heldTouches) == null || r.add(e.pointerId), this.spec && this.cancelPlacement(), (l = this.cancelTap) == null || l.call(this);
      return;
    }
    Ht(e) && this.heldTouches && this.releaseChart(!0), this.lastTouch = e.pointerType === "touch", this.lastTouchLike = Ht(e), this.pointerMods(e);
    let n = this.panePoint(e);
    const { w: o, h: i } = this.paneSize();
    if (n.x < 0 || n.x > o || n.y < 0 || n.y > i) {
      if (!(this.opts.clampToPane && this.spec && this.pending.length)) return;
      n = this.toPane(n);
    }
    if (this.spec) {
      if (e.stopPropagation(), this.holdChart(e), this.spec.freehand) this.startFreehand(n);
      else if (Ht(e) && !(this.pending.length === 0 && (this.spec.variableLength || this.spec.pointCount > 1)))
        this.liftPlace(this.spec, n);
      else {
        const c = this.pending.length === 0;
        this.placementClick(n), this.opts.dragToPlace && c && this.pending.length === 1 && !((s = this.spec) != null && s.variableLength) ? this.dragPlace(this.spec, n) : this.onRelease(window, () => this.releaseChart());
      }
      return;
    }
    this.selectionDown(e, n);
  }
  onDoubleClick(e) {
    var o, i;
    if (this.opts.interactive === !1) return;
    if ((o = this.spec) != null && o.variableLength) {
      e.stopPropagation(), this.finishVariable(!1);
      return;
    }
    if (this.spec) return;
    const n = this.hitTopmost(this.panePoint(e), this.lastTouch, this.lastTouchLike);
    n && ((i = ho(n.drawing.kind)) != null && i.textEditable) && (e.stopPropagation(), this.emit("textEdit", n.drawing, Kf(n.drawing, n.pts)));
  }
  placementClick(e) {
    const n = this.spec;
    if (n.kind === "image") return;
    const o = e, i = this.pending, r = this.coords;
    if (n.variableLength && i.length >= 1) {
      const p = (d) => {
        const x = ot(r, d);
        return !!x && Math.hypot(x.x - o.x, x.y - o.y) < Nl;
      };
      if (p(i[i.length - 1])) {
        i.length >= 2 && this.finishVariable(!1);
        return;
      }
      if (n.kind === "polyline" && i.length >= 2 && p(i[0])) {
        this.finishVariable(!0);
        return;
      }
    }
    const l = this.dataAt(o);
    if (!l) return;
    const s = this.shift ? Fi(n.kind, i, l, r) : { point: l }, c = s.point, a = s.extra ? [...i, c, s.extra] : [...i, c];
    if (n.variableLength || a.length < n.pointCount) {
      this.pending = a, this.cursor = o, this.redraw();
      return;
    }
    const { w: h, h: f } = this.paneSize();
    let u = Ni(n.kind, a, r, { w: h, h: f }, { glyph: this.glyph });
    u && n.kind === "signpost" && (u = { ...u, style: { ...ve("signpost"), signpostPosition: Cl(r, a[0], f) } }), this.pending = [], this.cursor = null, u ? this.placeNew(u, n.textEditable ? o : null) : this.afterPlacement();
  }
  /** dragToPlace: follow the pointer after the press that placed point 1; the release places point 2 when the
   *  pointer moved at least DRAG_THRESHOLD (else it was a click and point 1 stays pending). pointercancel
   *  places nothing. */
  dragPlace(e, n) {
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(document, (i) => {
      if (o(), this.releaseChart(), i.type === "pointercancel" || this.spec !== e || this.pending.length !== 1) return;
      this.pointerMods(i);
      const r = this.placementPoint(this.panePoint(i));
      Math.hypot(r.x - n.x, r.y - n.y) >= _i && this.placementClick(r);
    });
  }
  /** Touch / pen placement: the preview follows the finger from the press; the release places the point
   *  (a release outside the pane only with clampToPane). pointercancel places nothing. */
  liftPlace(e, n) {
    this.cursor = this.placementPoint(n), this.redraw();
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(window, (i) => {
      if (o(), this.releaseChart(), this.spec !== e) return;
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
    const e = this.gestureOff.length > 0 || this.pending.length > 0;
    for (const n of [...this.gestureOff]) n();
    this.releaseChart(), this.pending = [], this.cursor = null, this.redraw(), e && this.emit("gestureEnd");
  }
  /** Touch / pen press on an unselected drawing: the chart keeps the gesture, so a swipe pans; a
   *  release within TAP_SLOP and tapMaxDuration of the press (a tap) selects the drawing; a longer hold does not. */
  tapSelect(e, n) {
    const o = performance.now();
    let i = !1;
    const r = (h) => {
      const f = this.panePoint(h);
      return Math.hypot(f.x - n.x, f.y - n.y) >= lf;
    }, l = this.gestureListen(document, "pointermove", (h) => {
      r(h) && (i = !0);
    }), s = () => {
      l(), c(), a(), this.cancelTap = null;
    }, c = this.gestureListen(document, "pointerup", (h) => {
      s();
      const f = performance.now() - o > (this.opts.tapMaxDuration ?? sf);
      i || f || r(h) || !this.get(e) || (this.select([e]), this.emit("gestureEnd"));
    }), a = this.gestureListen(document, "pointercancel", s);
    this.cancelTap = s;
  }
  finishVariable(e) {
    const n = this.spec;
    if (!(n != null && n.variableLength) || this.pending.length < 2) return;
    const { w: o, h: i } = this.paneSize(), r = Ni(n.kind, this.pending, this.coords, { w: o, h: i }, { closed: e });
    this.pending = [], this.cursor = null, r ? this.placeNew(r, null) : this.afterPlacement();
  }
  /** Every new drawing is selected once placed; text tools ask the host for
   *  their editor. */
  placeNew(e, n) {
    const o = this.add(e);
    this.opts.stayInDrawingMode || this.select([o]);
    const i = this.get(o);
    i && n && this.emit("textEdit", i, n), this.afterPlacement();
  }
  afterPlacement() {
    this.emit("gestureEnd"), this.opts.stayInDrawingMode ? this.redraw() : this.setTool(null);
  }
  /** Brush / highlighter: press, drag (a vertex every FREEHAND_SAMPLE_PX),
   *  release commits (no magnet). */
  startFreehand(e) {
    const n = this.spec, o = N(this.coords, e);
    if (!o) return;
    this.pending = [o], this.cursor = e;
    let i = e;
    const r = (s) => {
      this.pointerMods(s);
      const c = this.panePoint(s);
      if (this.cursor = c, Math.hypot(c.x - i.x, c.y - i.y) < rf) return;
      const a = N(this.coords, c);
      a && (i = c, this.pending = [...this.pending, a], this.redraw());
    }, l = this.gestureListen(document, "pointermove", (s) => r(s));
    this.onRelease(document, (s) => {
      l(), this.releaseChart();
      const c = s.type === "pointercancel" ? [] : this.pending;
      this.pending = [], this.cursor = null;
      const a = c.length >= 2 ? uo(n.kind, c) : null;
      a ? this.placeNew(a, null) : this.afterPlacement();
    });
  }
  selectionDown(e, n) {
    const o = this.hitTopmost(n, e.pointerType === "touch", Ht(e)), i = e.ctrlKey || e.metaKey;
    if (!o) {
      !i && this.selected.length && this.select([]);
      return;
    }
    if (Ht(e) && !this.selected.includes(o.drawing.id)) {
      this.tapSelect(o.drawing.id, n);
      return;
    }
    e.stopPropagation(), this.holdChart(e);
    const r = this.selected, l = r.includes(o.drawing.id), s = l && r.length > 1;
    if (!i && !l && this.select([o.drawing.id]), o.drawing.locked) {
      i ? this.toggle(o.drawing.id) : s && this.select([o.drawing.id]), this.onRelease(window, () => this.releaseChart());
      return;
    }
    const c = this.paneSize(), a = s && o.mode.hit === "body" ? r.map((p) => this.get(p)).filter((p) => !!p && !p.locked && this.shown(p)).map((p) => ({ start: p, startScreen: be(this.coords, p, c) })).filter((p) => !!p.startScreen) : void 0;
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
    const h = (p) => {
      this.pointerMods(p);
      const d = this.panePoint(p);
      this.dragMove(this.opts.clampToPane ? this.toPane(d) : d);
    }, f = this.gestureListen(document, "pointermove", (p) => h(p)), u = () => {
      var d, x;
      f();
      const p = this.gesture;
      if (p && !p.active && (p.pendingToggle ? this.toggle(p.id) : p.pendingCollapse && this.select([p.id]), p.start.kind === "table" && !i && (p.mode.hit === "body" && p.mode.cell && l ? this.openCell(p.start, p.mode.cell) : p.mode.hit === "handle" && p.mode.handleIndex < 4 && ((d = this.tableUi) == null ? void 0 : d.id) === p.id && (this.tableUi = { ...this.tableUi, cell: null, editing: !1 }, this.redraw()))), p != null && p.active && p.start.kind === "image") {
        const y = this.get(p.id);
        if (((x = y == null ? void 0 : y.image) == null ? void 0 : x.dx) != null) {
          const { dx: g, ...m } = y.image;
          this.update({ ...y, image: m });
        }
      }
      this.endGesture(), this.emit("gestureEnd");
    };
    this.onRelease(document, u);
  }
  dragMove(e) {
    const n = this.gesture;
    if (!n) return;
    if (!n.active) {
      if (!n.canDrag || Math.hypot(e.x - n.startCursor.x, e.y - n.startCursor.y) < _i) return;
      if (n.pendingToggle && n.mode.hit === "body" && !n.group) {
        const { id: i, ...r } = n.start;
        this.add(r), this.select([n.id]);
      }
      n.active = !0, n.pendingToggle = !1, n.pendingCollapse = !1;
    }
    if (n.group) {
      const i = { dx: e.x - n.startCursor.x, dy: e.y - n.startCursor.y }, { dx: r, dy: l } = this.shift ? Ko(i.dx, i.dy) : i;
      for (const s of n.group) {
        const c = fo(this.coords, s.start, s.startScreen, r, l, this.paneSize());
        c && this.update(c);
      }
      return;
    }
    const o = Af(n, e, this.coords, this.snapFn(), this.shift);
    o && this.update(o);
  }
  endGesture() {
    this.gesture = null, this.releaseChart();
  }
  openCell(e, n) {
    this.tableUi = { id: e.id, cell: n, editing: !0, edge: null }, this.redraw();
    const o = be(this.coords, e, this.paneSize());
    if (!o) return;
    const i = Zo(e, o[0]), [r, l] = n;
    this.emit("tableEdit", e, n, { left: i.xs[l], top: i.ys[r], width: i.xs[l + 1] - i.xs[l], height: i.ys[r + 1] - i.ys[r] });
  }
  toggle(e) {
    this.select(this.selected.includes(e) ? this.selected.filter((n) => n !== e) : [...this.selected, e]);
  }
  /** The live placement preview: the real tool with the cursor standing in
   *  for the unplaced points, the real freehand stroke, or the segment rubber
   *  band (patterns, Elliott, variable-length tools). */
  previewScene(e, n) {
    const o = this.spec, i = this.pending, r = this.cursor;
    if (!o || !i.length || !r) return null;
    const l = this.coords, s = i.map((p) => ot(l, p)).filter((p) => !!p);
    if (!s.length) return null;
    const c = ve(o.kind), a = this.aimAt(r), h = s.map((p) => ({ t: "circle", cx: p.x, cy: p.y, r: 3, fill: c.color }));
    if (!o.variableLength && !o.freehand && !ff.has(o.kind) && s.length === i.length && s.length < o.pointCount) {
      const p = this.dataAt(a), d = p && this.shift ? Fi(o.kind, i, p, l) : null, x = d ? d.point : p;
      if (x) {
        const y = [...i, x];
        for (d != null && d.extra && y.push(d.extra); y.length < o.pointCount; ) y.push(x);
        const g = uo(o.kind, y), m = g && o.kind === "gann-square" ? Vl(g, l) : g, b = m ? { ...m, id: "__preview__", style: c } : null, w = b ? Yl(l, b.points) : null;
        if (b && w) return [...to(b, w, { w: e, h: n, coords: l, selected: !1 }), ...h];
      }
    }
    if (o.freehand && s.length >= 2)
      return to({ id: "__preview__", kind: o.kind, points: i, style: c }, s, { w: e, h: n, coords: l, selected: !1 });
    const f = s[s.length - 1], u = [];
    return s.length >= 2 && u.push({ t: "polyline", pts: s, fill: "none", stroke: c.color, strokeWidth: c.width, cap: "round" }), u.push({ t: "line", a: f, b: a, stroke: c.color, strokeWidth: c.width, cap: "round" }), [...u, ...h];
  }
}
function Kf(t, e) {
  return (t.kind === "callout" || t.kind === "note") && e[1] ? e[1] : t.kind === "price-note" && e[1] ? { x: (e[0].x + e[1].x) / 2, y: (e[0].y + e[1].y) / 2 } : e[0];
}
function Qf(t) {
  return t.data().map((e) => {
    const n = e, o = n.value ?? n.close ?? 0;
    return { time: n.time, open: n.open ?? o, high: n.high ?? o, low: n.low ?? o, close: n.close ?? o, volume: n.volume };
  });
}
function Jf(t, e, n) {
  const o = /^#([0-9a-f]{6})$/i.exec(t), i = /^#([0-9a-f]{6})$/i.exec(e);
  if (!o || !i) return t;
  const r = parseInt(o[1], 16), l = parseInt(i[1], 16), s = (c) => Math.round((r >> c & 255) + ((l >> c & 255) - (r >> c & 255)) * n);
  return "#" + (s(16) << 16 | s(8) << 8 | s(0)).toString(16).padStart(6, "0");
}
function Zi(t, e, n, o) {
  return { coordinate: () => t, text: () => e, backColor: () => n, textColor: () => o, visible: () => !0, tickVisible: () => !0 };
}
class tu {
  constructor(e) {
    D(this, "m");
    D(this, "request", null);
    D(this, "view");
    D(this, "axis", { price: [], time: [] });
    this.m = e;
    const n = { draw: (o) => this.draw(o) };
    this.view = { zOrder: () => "top", renderer: () => n };
  }
  attached(e) {
    this.request = e.requestUpdate;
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
    var e;
    (e = this.request) == null || e.call(this);
  }
  /** lightweight-charts sets the pane cursor from this (the manager's hover
   *  state, updated on pointer move). */
  hitTest() {
    const e = this.m.cursorAt();
    return e ? { cursorStyle: e, externalId: `lwcd:${this.m.hoveredId() ?? ""}:${e}`, zOrder: "top" } : null;
  }
  draw(e) {
    e.useMediaCoordinateSpace(({ context: n, mediaSize: o }) => {
      const i = o.width, r = o.height;
      n.save(), n.beginPath(), n.rect(0, 0, i, r), n.clip();
      const l = this.m.fontFamily(), s = (a) => this.m.backgroundAt(a, r), c = () => this.requestUpdate();
      for (const a of this.m.scenes(i, r))
        Ff(n, a.scene, { fontFamily: l, anchors: { fillAt: s, selected: a.selected, hovered: a.hoveredAnchor }, onAsyncLoad: c });
      n.restore();
    });
  }
}
const xu = {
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
}, yu = "0.12.2";
export {
  If as ANCHORABLE_KINDS,
  Gi as ANCHOR_COLOR,
  Df as BOUNDED_KINDS,
  go as DEFAULT_STYLE,
  du as DrawingManager,
  iu as ENGLISH_NUMBER_FORMAT,
  su as IMAGE_MAX_BYTES,
  Di as IMAGE_MAX_SIDE,
  cu as IMAGE_TYPES,
  zf as LABEL_MARGIN,
  jn as OVERLAY_SPECS,
  xu as STYLE_FIELDS,
  yu as VERSION,
  Ef as anchorCursor,
  Af as applyDrag,
  uo as buildNewDrawing,
  hu as cacheImage,
  Bo as cachedTextWidth,
  ru as clearTextWidthCache,
  xh as decodeImage,
  ve as defaultStyleFor,
  Ff as drawScene,
  tf as drawingAxisLabels,
  fu as factoryStyleFor,
  lu as fibLevelAt,
  ho as findOverlaySpec,
  Ni as finishPlacement,
  fs as getNumberFormat,
  Jh as hitTestKind,
  $f as isAnchorable,
  rs as isVisibleOnInterval,
  Wf as makeCoords,
  Ui as mayReach,
  of as migrateDrawing,
  dh as onImagesChanged,
  nf as parseDrawings,
  Hi as pickTopmostHit,
  ef as sceneLockedAnchors,
  to as sceneOf,
  uu as setDefaultStyleOverride,
  au as setImageReader,
  ou as setNumberFormat,
  pu as timeToXFallback,
  Rf as toggleAnchored,
  as as volumeProfileDefaults,
  To as volumeProfileStyle
};
//# sourceMappingURL=lightweight-charts-drawing.es.js.map
