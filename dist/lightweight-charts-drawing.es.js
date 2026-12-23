var Tl = Object.defineProperty;
var Sl = (t, e, n) => e in t ? Tl(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var z = (t, e, n) => Sl(t, typeof e != "symbol" ? e + "" : e, n);
let ee = 6;
function _() {
  return ee;
}
function we() {
  return ee - 6;
}
function Bt() {
  return 6 + ee;
}
function Cl(t, e) {
  const n = ee;
  ee = Math.max(6, Number.isFinite(t) ? t : 6);
  try {
    return e();
  } finally {
    ee = n;
  }
}
const Do = 9;
function R(t) {
  if (t.lineStyle === "dashed") return "6 4";
  if (t.lineStyle === "dotted") return "2 3";
}
function O(t) {
  return Math.max(ee, ((t == null ? void 0 : t.width) ?? 1) / 2 + 2 + we());
}
function B(t, e) {
  let n = -1, o = Bt();
  for (let i = 0; i < t.length; i++) {
    const r = Math.hypot(t[i].x - e.x, t[i].y - e.y);
    r <= o && (n < 0 || r < o) && (n = i, o = r);
  }
  return n < 0 ? null : { hit: "handle", handleIndex: n };
}
function Ue(t) {
  if (t.fillBackground === !1) return { fill: "none", fillOpacity: 0 };
  const e = t.backgroundColor || t.color, n = t.transparency != null ? Math.max(0, Math.min(1, (100 - t.transparency) / 100)) : 0.08;
  return { fill: e, fillOpacity: n };
}
function Y(t, e, n, o) {
  const i = o.x - n.x, r = o.y - n.y, l = i * i + r * r;
  if (l === 0) return Math.hypot(t - n.x, e - n.y);
  let s = ((t - n.x) * i + (e - n.y) * r) / l;
  return s = Math.max(0, Math.min(1, s)), Math.hypot(t - (n.x + s * i), e - (n.y + s * r));
}
function xe(t, e, n) {
  let o = !1;
  for (let i = 0, r = n.length - 1; i < n.length; r = i++) {
    const l = n[i].x, s = n[i].y, c = n[r].x, a = n[r].y;
    s > e != a > e && t < (c - l) * (e - s) / (a - s || 1e-9) + l && (o = !o);
  }
  return o;
}
function dt(t, e) {
  const n = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), r = Math.max(t.y, e.y);
  return [
    { x: n, y: i },
    { x: o, y: i },
    { x: o, y: r },
    { x: n, y: r }
  ];
}
function F(t) {
  if (typeof t == "number") return t;
  if (typeof t == "string") {
    const e = Date.parse(t);
    return Number.isFinite(e) ? e / 1e3 : null;
  }
  return typeof t == "object" && t !== null && "year" in t ? Date.UTC(t.year, t.month - 1, t.day) / 1e3 : null;
}
const no = {
  color: "#2962ff",
  width: 1,
  lineStyle: "solid"
};
function Pl(t, e) {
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
const Q = "#808080", at = "#f23645", rt = "#ff9800", ct = "#4caf50", J = "#089981", ot = "#00bcd4", S = "#2962ff", _e = "#9c27b0", vt = "#e91e63", rn = "#673ab7", zt = [
  { coeff: 0, color: Q, visible: !0 },
  { coeff: 0.236, color: at, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: ct, visible: !0 },
  { coeff: 0.618, color: J, visible: !0 },
  { coeff: 0.786, color: ot, visible: !0 },
  { coeff: 1, color: Q, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: at, visible: !0 },
  { coeff: 3.618, color: _e, visible: !0 },
  { coeff: 4.236, color: vt, visible: !0 },
  { coeff: 1.272, color: rt, visible: !1 },
  { coeff: 1.414, color: at, visible: !1 },
  { coeff: 2.272, color: rt, visible: !1 },
  { coeff: 2.414, color: ct, visible: !1 },
  { coeff: 2, color: J, visible: !1 },
  { coeff: 3, color: ot, visible: !1 },
  { coeff: 3.272, color: Q, visible: !1 },
  { coeff: 3.414, color: S, visible: !1 },
  { coeff: 4, color: at, visible: !1 },
  { coeff: 4.272, color: _e, visible: !1 },
  { coeff: 4.414, color: vt, visible: !1 },
  { coeff: 4.618, color: rt, visible: !1 },
  { coeff: 4.764, color: J, visible: !1 }
], Rt = [
  { coeff: 0.25, color: "#ffb74d", visible: !1 },
  // light orange
  { coeff: 0.382, color: "#81c784", visible: !1 },
  // light green
  { coeff: 0.5, color: J, visible: !0 },
  { coeff: 0.618, color: J, visible: !1 },
  { coeff: 0.75, color: ot, visible: !1 },
  { coeff: 1, color: S, visible: !0 },
  { coeff: 1.5, color: _e, visible: !1 },
  { coeff: 1.75, color: vt, visible: !1 },
  { coeff: 2, color: "#f77c80", visible: !1 }
  // light red
], oo = [
  { coeff: 1 / 8, color: rt, visible: !0, label: "1/8" },
  { coeff: 1 / 4, color: J, visible: !0, label: "1/4" },
  { coeff: 1 / 3, color: ct, visible: !0, label: "1/3" },
  { coeff: 1 / 2, color: J, visible: !0, label: "1/2" },
  { coeff: 1, color: ot, visible: !0, label: "1/1" },
  { coeff: 2, color: S, visible: !0, label: "2/1" },
  { coeff: 3, color: _e, visible: !0, label: "3/1" },
  { coeff: 4, color: vt, visible: !0, label: "4/1" },
  { coeff: 8, color: at, visible: !0, label: "8/1" }
], io = [
  { coeff: 0.236, color: at, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: ct, visible: !0 },
  { coeff: 0.618, color: J, visible: !0 },
  { coeff: 0.786, color: ot, visible: !0 },
  { coeff: 1, color: Q, visible: !0 },
  { coeff: 1.618, color: S, visible: !1 },
  { coeff: 2.618, color: at, visible: !1 },
  { coeff: 3.618, color: rn, visible: !1 },
  { coeff: 4.236, color: vt, visible: !1 },
  { coeff: 4.618, color: vt, visible: !1 }
], fn = [
  { coeff: 0, color: Q, visible: !0 },
  { coeff: 0.25, color: rt, visible: !0 },
  { coeff: 0.382, color: ot, visible: !0 },
  { coeff: 0.5, color: ct, visible: !0 },
  { coeff: 0.618, color: J, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: Q, visible: !0 }
], ro = [
  { coeff: 0, color: Q, visible: !0, width: 2, style: "solid" },
  { coeff: 0.382, color: at, visible: !0, width: 2, style: "solid" },
  { coeff: 0.5, color: "#81c784", visible: !1, width: 2, style: "solid" },
  { coeff: 0.618, color: ct, visible: !0, width: 2, style: "solid" },
  { coeff: 1, color: J, visible: !0, width: 2, style: "solid" },
  { coeff: 1.382, color: ot, visible: !0, width: 2, style: "solid" },
  { coeff: 1.618, color: Q, visible: !0, width: 2, style: "solid" },
  { coeff: 2, color: S, visible: !0, width: 2, style: "solid" },
  { coeff: 2.382, color: vt, visible: !0, width: 2, style: "solid" },
  { coeff: 2.618, color: _e, visible: !0, width: 2, style: "solid" },
  { coeff: 3, color: "#673ab7", visible: !0, width: 2, style: "solid" }
], lo = { visible: !0, color: Q, width: 2, style: "dashed" }, Li = lo, Bl = { visible: !0, color: Q, width: 2, style: "solid" }, fe = (t, e) => ({ color: t, width: 2, visible: e }), q = (t, e, n, o) => ({ color: t, width: 2, visible: e, x: n, y: o }), hn = [fe(Q, !0), fe(rt, !0), fe(ot, !0), fe(ct, !0), fe(J, !0), fe(Q, !0)], un = [
  q("#b39ddb", !1, 8, 1),
  q(at, !1, 5, 1),
  q(Q, !1, 4, 1),
  q(rt, !1, 3, 1),
  q(ot, !0, 2, 1),
  q(ct, !0, 1, 1),
  q(J, !0, 1, 2),
  q(J, !1, 1, 3),
  q(S, !1, 1, 4),
  q("#9575cd", !1, 1, 5),
  q("#b39ddb", !1, 1, 8)
], dn = [
  q(rt, !0, 1, 0),
  q(rt, !0, 1, 1),
  q(rt, !0, 1.5, 0),
  q(ot, !0, 2, 0),
  q(ot, !0, 2, 1),
  q(ct, !0, 3, 0),
  q(ct, !0, 3, 1),
  q(J, !0, 4, 0),
  q(J, !0, 4, 1),
  q(S, !0, 5, 0),
  q(S, !0, 5, 1)
], Ai = { visible: !0, color: "rgba(21, 56, 153, 0.8)", width: 1, style: "solid" }, so = [
  { coeff: 0, color: Q, visible: !0 },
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
], co = [
  // Factory: band #1 on, #2 / #3 off.
  { coeff: 1, color: ct, visible: !0 },
  { coeff: 2, color: "#808000", visible: !1 },
  { coeff: 3, color: "#00897b", visible: !1 }
], Oo = [
  { visible: !0, color: ct, width: 1, style: "solid" },
  { visible: !0, color: "#808000", width: 1, style: "solid" },
  { visible: !0, color: "#00897b", width: 1, style: "solid" }
], ao = [
  { coeff: 0.236, color: at, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: J, visible: !0 },
  { coeff: 0.618, color: ct, visible: !0 },
  { coeff: 0.786, color: ot, visible: !0 },
  { coeff: 1, color: Q, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: vt, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: vt, visible: !0 },
  { coeff: 4.618, color: at, visible: !0 }
], fo = [
  { coeff: 0.236, color: at, visible: !0 },
  { coeff: 0.382, color: rt, visible: !0 },
  { coeff: 0.5, color: J, visible: !0 },
  { coeff: 0.618, color: ct, visible: !0 },
  { coeff: 0.786, color: ot, visible: !0 },
  { coeff: 1, color: Q, visible: !0 },
  { coeff: 1.618, color: S, visible: !0 },
  { coeff: 2.618, color: vt, visible: !0 },
  { coeff: 3.618, color: S, visible: !0 },
  { coeff: 4.236, color: vt, visible: !0 },
  { coeff: 4.618, color: at, visible: !0 }
], pn = [
  { coeff: 0, color: Q, visible: !0 },
  { coeff: 0.25, color: rt, visible: !0 },
  { coeff: 0.382, color: ot, visible: !0 },
  { coeff: 0.5, color: ct, visible: !0 },
  { coeff: 0.618, color: J, visible: !0 },
  { coeff: 0.75, color: S, visible: !0 },
  { coeff: 1, color: Q, visible: !0 }
], El = 7, Il = {
  upColor: "#ACE5DC",
  downColor: "#FAA1A4",
  drawBorder: !0,
  borderUpColor: "#089981",
  borderDownColor: "#F23645",
  drawWick: !0,
  wickColor: "#808080"
}, Ti = {
  base: { visible: !0, color: at, width: 1, style: "dashed" },
  up: { visible: !0, color: S, width: 2, style: "solid" },
  down: { visible: !0, color: S, width: 2, style: "solid" }
};
function $l(t) {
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
function ho(t, e) {
  return { ...$l(t), ...e.vp ?? {} };
}
const An = [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((t, e) => ({
  coeff: t,
  color: S,
  visible: e === 1 || e === 3 || e === 5,
  width: e === 1 || e === 5 ? 2 : 1,
  style: e === 3 ? "dashed" : "solid"
})), Rl = Rt.map(
  (t) => t.coeff === 0.5 ? { ...t, color: ot } : t
), Ee = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
function Si(t, e, n = !1) {
  const o = e.x - t.x, i = e.y - t.y, r = Math.hypot(o, i);
  if (r < 1e-6) return [];
  const l = Math.atan2(i, o), s = [], c = 50 * (Ee.length - 1);
  for (let a = 0; a <= c; a++) {
    const f = a / 50, h = Math.floor(f), d = Math.ceil(f);
    if (d >= Ee.length) break;
    const u = Math.pow(f - h, 1.15), p = (Ee[h] + (Ee[d] - Ee[h]) * u) * (r / 5), y = l + (n ? -1 : 1) * a * Math.PI / 100;
    s.push({ x: t.x + Math.cos(y) * p, y: t.y + Math.sin(y) * p });
  }
  return s;
}
function Ci(t, e, n) {
  const o = Math.abs(e.x - t.x);
  if (o < 1e-3) return [];
  const i = e.y - t.y, r = Math.max(1, o / 30), l = [];
  for (let s = 0; s <= n + r; s += r)
    l.push({ x: s, y: t.y + i / 2 - Math.cos((s - t.x) * Math.PI / o) * i / 2 });
  return l;
}
function Nn(t, e = !1, n = !1) {
  const [o, i, r] = t, l = e ? -4 : 0, s = n ? 5 : 1, c = Math.ceil(32 * (s - l)), a = [];
  for (let f = 0; f <= c; f++) {
    const h = l + (s - l) * f / c, d = 1 - h;
    a.push({ x: d * d * o.x + 2 * d * h * i.x + h * h * r.x, y: d * d * o.y + 2 * d * h * i.y + h * h * r.y });
  }
  return a;
}
function Pi(t, e, n) {
  const o = e.x - t.x, i = e.y - t.y, r = Math.hypot(o, i);
  if (r < 1e-3) return null;
  const l = o / r, s = i / r, c = -s * (n.x - t.x) + l * (n.y - t.y), a = Math.abs(c);
  if (a < 1) return null;
  const f = c < 0 ? -1 : 1, h = 1 - Math.sqrt(3) / 2, d = a / (r * h), u = [];
  for (let p = 0; p <= 48; p++) {
    const y = 2 * Math.PI / 3 - p / 48 * (Math.PI / 3), x = r / 2 + r * Math.cos(y), g = f * d * r * (Math.sin(y) - Math.sqrt(3) / 2);
    u.push({ x: t.x + l * x - s * g, y: t.y + s * x + l * g });
  }
  return u;
}
function Hn(t, e = !1, n = !1) {
  const [o, i, r, l] = t, s = e ? -3 : 0, c = n ? 4 : 1, a = Math.ceil(32 * (c - s)), f = [];
  for (let h = 0; h <= a; h++) {
    const d = s + (c - s) * h / a, u = 1 - d;
    f.push({
      x: u * u * u * o.x + 3 * u * u * d * i.x + 3 * u * d * d * r.x + d * d * d * l.x,
      y: u * u * u * o.y + 3 * u * u * d * i.y + 3 * u * d * d * r.y + d * d * d * l.y
    });
  }
  return f;
}
function Bi(t, e) {
  const [n, o, i, r] = dt(t, e);
  return [
    { x: (n.x + o.x) / 2, y: n.y },
    { x: o.x, y: (o.y + i.y) / 2 },
    { x: (r.x + i.x) / 2, y: i.y },
    { x: n.x, y: (n.y + r.y) / 2 }
  ];
}
const Z = () => ({ hit: "body", background: !0 }), Qt = (t, e) => e && (t == null ? void 0 : t.hit) === "body" && t.background ? { hit: "body" } : t, st = (t) => t.style.fillBackground !== !1;
function Tn(t, e, n) {
  for (let o = 0; o < e.length; o++)
    if (Y(t.x, t.y, e[o], e[(o + 1) % e.length]) <= n) return !0;
  return !1;
}
function Ut(t, e, n, o, i) {
  return Math.abs(t.y - e) <= i && t.x >= Math.min(n, o) - i && t.x <= Math.max(n, o) + i;
}
function ke(t, e, n, o, i) {
  return Math.abs(t.x - e) <= i && t.y >= Math.min(n, o) - i && t.y <= Math.max(n, o) + i;
}
function ie(t, e, n, o, i) {
  return t.x >= Math.min(e, o) && t.x <= Math.max(e, o) && t.y >= Math.min(n, i) && t.y <= Math.max(n, i);
}
function Ei(t, e, n, o, i) {
  return (t / (n + i)) ** 2 + (e / (o + i)) ** 2 > 1 ? !1 : !(n > i && o > i && (t / (n - i)) ** 2 + (e / (o - i)) ** 2 < 1);
}
const ne = (t, e) => O({ ...t, width: e ?? t.width });
function St(t, e) {
  return Jt(t, e.left, e.top, e.left + e.width, e.top + e.height);
}
function Jt(t, e, n, o, i) {
  const r = we();
  return t.x >= e - r && t.x <= o + r && t.y >= n - r && t.y <= i + r;
}
function Ii(t, e, n = _()) {
  const o = B(t, e);
  return o || (Y(e.x, e.y, t[0], t[1]) <= n ? { hit: "body" } : null);
}
function uo(t, e, n, o, i, r, l, s) {
  const c = n.x - e.x, a = n.y - e.y, f = c * o.y - a * o.x;
  if (Math.abs(f) < 1e-9) return !1;
  const h = t.x - e.x, d = t.y - e.y, u = (h * o.y - d * o.x) / f, p = (c * d - a * h) / f;
  return (l || u >= 0) && (s || u <= 1) && p >= Math.min(i, r) && p <= Math.max(i, r);
}
function ze(t, e, n, o = _()) {
  const i = B(e, n);
  return i || be(t, n, o);
}
function be(t, e, n = _()) {
  for (let o = 1; o < t.length; o++)
    if (Y(e.x, e.y, t[o - 1], t[o]) <= n)
      return { hit: "body" };
  return null;
}
function $i(t, e, n = !1) {
  const [o, i] = t, r = B(n ? [...dt(o, i), ...Bi(o, i)] : dt(o, i), e);
  if (r) return r;
  const l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y);
  return e.x >= l - _() && e.x <= s + _() && e.y >= c - _() && e.y <= a + _() ? { hit: "body" } : null;
}
function Pt(t, e) {
  var i;
  const n = { ...e, ...t == null ? void 0 : t.labelContext }, o = (i = t == null ? void 0 : t.formatLabel) == null ? void 0 : i.call(t, n);
  return o == null ? n : { ...n, text: o };
}
function G(t, e) {
  return t != null && t.formatLabel ? Pt(t, e).text : e.text;
}
function Ri(t, e, n) {
  if (!(t != null && t.formatLabel)) return n();
  const o = t.labelContext;
  t.labelContext = { kind: e.kind, drawingId: e.id };
  try {
    return n();
  } finally {
    t.labelContext = o;
  }
}
let ht;
function Ph(t) {
  ht = t;
}
function zl() {
  return ht;
}
const Dl = "−", Wo = /* @__PURE__ */ new Map();
function zi(t, e) {
  const n = e ?? -1;
  let o = Wo.get(n);
  return o || (o = new Intl.NumberFormat("en-US", e == null ? void 0 : { minimumFractionDigits: e, maximumFractionDigits: e }), Wo.set(n, o)), o.format(t);
}
function Ne(t, e, n) {
  const o = Math.abs(t), i = n ? zi(o, e) : o.toFixed(e);
  return t < 0 ? `${Dl}${i}` : i;
}
function Di(t) {
  const e = [[1e9, " B"], [1e6, " M"], [1e3, " K"]];
  for (const [n, o] of e) if (Math.abs(t) >= n) return `${Number((t / n).toFixed(2))}${o}`;
  return String(Math.round(t));
}
const Bh = {
  formatNumber: Ne,
  formatPercent: (t, e) => `${Ne(t, e, !1)}%`,
  formatVolume: Di
};
function re(t, e) {
  return ht ? ht.formatNumber(t, e, !1) : t.toFixed(e);
}
function Oi(t, e) {
  return ht ? ht.formatNumber(t, e, !1) : Ne(t, e, !1);
}
function Wi(t, e) {
  return ht ? ht.formatNumber(t, e, !0) : Ne(t, e, !0);
}
function Le(t, e, n = !0) {
  return ht ? ht.formatPercent(t, e) : `${n ? Ne(t, e, !1) : t.toFixed(e)}%`;
}
function Fi(t, e) {
  return ht ? ht.formatVolume(t) : e ? e(t) : Di(t);
}
function nt(t, e = String(t)) {
  if (!ht || !Number.isFinite(t) || /e/i.test(e)) return e;
  const n = e.indexOf(".");
  return ht.formatNumber(t, n < 0 ? 0 : e.length - n - 1, !1);
}
const Ol = 2e4, De = /* @__PURE__ */ new Map();
function po(t, e, n) {
  const o = `${t}\0${e}`, i = De.get(o);
  if (i !== void 0) return i;
  const r = n();
  return De.size >= Ol && De.clear(), De.set(o, r), r;
}
function Eh() {
  De.clear();
}
let Ke = null, Fo = null;
function Gt(t, e, n, o) {
  if (Ke || (Ke = document.createElement("canvas").getContext("2d")), !Ke) return t.length * e * 0.6;
  Fo ?? (Fo = getComputedStyle(document.body).fontFamily);
  const i = `${o ? "italic " : ""}${n ? "bold " : ""}${e}px ${Fo}`, r = Ke;
  return po(i, t, () => (r.font = i, r.measureText(t).width));
}
function Sn(t, e, n, o, i) {
  const r = t.split(/\r\n|\r|\n/);
  if (i == null || !Number.isFinite(i) || i <= 0) return r;
  const l = (a) => Gt(a, e, n, o);
  if (l("x") > i) return r;
  const s = (a) => {
    const f = [];
    for (; a.length; ) {
      let h = 0, d = a.length;
      for (; h < d; ) {
        const p = h + d >> 1;
        l(a.slice(0, p + 1)) > i ? d = p : h = p + 1;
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
      const p = h.match(/\s+/);
      if (!p || p.index === void 0) {
        f.push({ word: h, spaces: "" });
        break;
      }
      f.push({ word: h.slice(0, p.index), spaces: p[0] }), h = h.slice(p.index + p[0].length);
    } while (h.length);
    let d = "", u = 0;
    for (; u < f.length; ) {
      const p = f[u];
      let y = `${d}${p.word}`;
      if (l(y) > i) {
        if (d !== "")
          c.push(d), d = "";
        else if (y.length === 1)
          c.push(y), p.word = "";
        else {
          const x = s(y);
          for (let g = 0; g < x.length - 1; g++) c.push(x[g]);
          p.word = x[x.length - 1];
        }
        continue;
      }
      if (y = `${d}${p.word}${p.spaces}`, l(y) < i) {
        d = y, u += 1;
        continue;
      }
      c.push(s(y)[0]), d = "", u += 1;
    }
    d !== "" && c.push(d);
  }
  return c;
}
function K(t) {
  const e = t.fs;
  let n = t.wrapWidth != null ? Sn(t.text, e, !!t.bold, !!t.italic, t.wrapWidth) : t.text.split(`
`);
  t.maxHeight != null && (n = n.slice(0, Math.max(0, Math.floor(t.maxHeight / e))));
  const o = t.padV ?? e / 3, i = t.padH ?? e / 3, r = t.offsetX ?? 0, l = t.offsetY ?? 0, s = t.boxWidthFromWrap && t.wrapWidth != null ? t.wrapWidth : Math.max(0, ...n.map((k) => Gt(k, e, !!t.bold, !!t.italic)));
  let c = Math.round(s + 2 * i);
  c % 2 && (c += 1);
  const a = t.lineSpacing ?? 0, f = e * n.length + a * Math.max(0, n.length - 1) + 2 * o, h = t.vert === "bottom" ? t.y - f - l : t.vert === "middle" ? t.y - f / 2 : t.y + l, d = t.horz === "left" ? t.x + r : t.horz === "center" ? t.x - c / 2 : t.x - c - r, u = t.horz === "center" ? d + c / 2 : t.horz === "left" ? d : d + c, p = t.vert === "middle" ? h + f / 2 : t.vert === "top" ? h : h + f, y = t.horz === "left" ? d + i : t.horz === "right" ? d + c - i : d + c / 2, x = t.horz === "left" ? "start" : t.horz === "right" ? "end" : "middle", g = t.angle ?? 0, b = Math.cos(g), m = Math.sin(g), w = (k, v) => ({ x: (k - u) * b - (v - p) * m + u, y: (k - u) * m + (v - p) * b + p });
  return {
    lines: n,
    fs: e,
    /** Distance between two line centres (fs + lineSpacing). */
    lineStep: e + a,
    tx: y,
    y0: h + o + e / 2 + 0.05 * e,
    anchor: x,
    rotate: `rotate(${g * 180 / Math.PI} ${u} ${p})`,
    box: { left: d, top: h, width: c, height: f },
    poly: [w(d, h), w(d + c, h), w(d + c, h + f), w(d, h + f)]
  };
}
let Rn = null, xn = null;
function _i() {
  return Rn || (Rn = document.createElement("canvas").getContext("2d")), Rn;
}
function xt(t, e) {
  const n = _i();
  if (!n) return t.length * e * 0.6;
  xn ?? (xn = getComputedStyle(document.body).fontFamily);
  const o = `${e}px ${xn}`;
  return po(o, t, () => (n.font = o, n.measureText(t).width));
}
function Wl(t, e) {
  const n = _i();
  if (!n) return t.length * e * 0.65;
  xn ?? (xn = getComputedStyle(document.body).fontFamily);
  const o = `bold ${e}px ${xn}`;
  return po(o, t, () => (n.font = o, n.measureText(t).width));
}
function Me(t, e) {
  return Oi(t, e);
}
function xo(t, e, n) {
  return n ? e - t : Math.round((e - t) / 86400) * 86400;
}
function yo(t) {
  const e = t < 0;
  let n = Math.abs(Math.round(t));
  const o = Math.floor(n / 86400);
  n -= o * 86400;
  const i = Math.floor(n / 3600);
  n -= i * 3600;
  const r = Math.floor(n / 60);
  n -= r * 60;
  const l = [[o, "d"], [i, "h"], [r, "m"], [n, "s"]].filter(([c]) => c);
  if (zl()) return l.map(([c, a], f) => `${Wi(e && f === 0 ? -c : c, 0)}${a}`).join(" ");
  const s = l.map(([c, a]) => `${a === "d" ? zi(c) : c}${a}`).join(" ");
  return e ? `-${s}` : s;
}
function Fl(t) {
  return Fi(t);
}
function Ve(t) {
  return t.length % 2 === 1 && t[Math.floor(t.length / 2)].trim() !== "";
}
function Ni(t, e, n, o, i, r, l, s, c, a, f) {
  const h = Math.max(0, ...n.map((m) => Gt(m, o, a, f))) + 2 * l, d = n.length * i + 2 * r, u = c === "left" ? t.x : c === "right" ? t.x - h : t.x - h / 2, p = s === "bottom" ? t.y - d : s === "top" ? t.y : t.y - d / 2, y = e * Math.PI / 180, x = Math.cos(y), g = Math.sin(y), b = (m, w) => ({ x: (m - t.x) * x - (w - t.y) * g + t.x, y: (m - t.x) * g + (w - t.y) * x + t.y });
  return [b(u, p), b(u + h, p), b(u + h, p + d), b(u, p + d)];
}
function X(t, e, n, o) {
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
function Hi(t, e, n, o, i, r) {
  const l = i.text ?? "";
  if (l === "") return null;
  const s = i.vertLabelsAlign ?? "bottom", c = i.horzLabelsAlign ?? "left", a = s === "middle";
  let f, h;
  s === "bottom" ? [f, h] = t.y < n.y ? [t, e] : [n, o] : s === "top" ? [f, h] = t.y > n.y ? [t, e] : [n, o] : [f, h] = [{ x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 }, { x: (e.x + o.x) / 2, y: (e.y + o.y) / 2 }];
  const d = f.x < h.x ? f : h, u = d === f ? h : f, p = c === "left" ? d : c === "right" ? u : { x: (d.x + u.x) / 2, y: (d.y + u.y) / 2 }, y = Math.atan((d.y - u.y) / (d.x - u.x)), x = Number.isNaN(y) ? 0 : y * 180 / Math.PI, g = i.fontSize ?? 14, b = g / 3, m = r ?? (a ? b : 0), w = l.split(`
`), k = Math.ceil(g), v = w.length * k + 2 * b, M = s === "bottom" ? p.y - v : s === "top" ? p.y : p.y - v / 2, L = c === "left" ? p.x + m : c === "right" ? p.x - m : p.x, A = c === "left" ? "start" : c === "right" ? "end" : "middle";
  return { u: p, angle: x, fs: g, lines: w, lineH: k, top: M + b, x: L, anchor: A, vert: s, horz: c, padV: b, padH: m };
}
function Cn(t, e, n, o, i, r) {
  const l = Hi(t, e, n, o, i, r);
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
function Yi(t, e, n, o, i, r, l) {
  const s = Hi(t, e, n, o, i, r);
  return !s || s.vert !== "middle" || !l && !Ve(s.lines) ? null : Ni(s.u, s.angle, s.lines, s.fs, s.lineH, s.padV, s.padH, s.vert, s.horz, !!i.bold, !!i.italic);
}
function lt(t, e) {
  return (t.levels ?? e).filter((n) => n.visible).slice().sort((n, o) => n.coeff - o.coeff);
}
function tt(t) {
  return t.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (t.transparency ?? 80)) / 100));
}
function bt(t, e) {
  return t.width ?? e.width;
}
function Et(t, e) {
  return t.style ? R({ ...e, lineStyle: t.style }) : R(e);
}
function go(t, e, n, o, i) {
  const r = e.x - t.x, l = e.y - t.y, s = Math.hypot(r, l) || 1;
  return {
    l: n ? { x: t.x - r / s * i, y: t.y - l / s * i } : t,
    r: o ? { x: e.x + r / s * i, y: e.y + l / s * i } : e
  };
}
const ce = {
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
}, _l = 50, Nl = {
  price: "M3 2h11v1H3V2Zm5.5 1.8.35.35 2 2 .36.35-.71.7-.35-.35L9 5.71v6.58l1.15-1.14.35-.36.7.71-.35.35-2 2-.35.36-.35-.36-2-2-.36-.35.71-.7.35.35L8 12.29V5.71L6.85 6.85l-.35.36-.7-.71.35-.35 2-2 .35-.36ZM3.5 16H3v-1h11v1H3.5Z",
  bars: "M2 3v2H1v9h1v2h1v-2h1V5H3V3H2Zm6.2 4.5-.35.35L6.71 9h4.58l-1.14-1.15-.36-.35.71-.7.35.35 2 2 .36.35-.36.35-2 2-.35.36-.7-.71.35-.35L11.29 10H6.71l1.14 1.15.36.35-.71.7-.35-.35-2-2-.36-.35.36-.35 2-2 .35-.36.7.71ZM3 6H2v7h1V6Zm12-2.5V3h1v2h1v9h-1v2h-1v-2h-1V5h1V3.5ZM15 6h1v7h-1V6Z",
  angle: "M8.55 2.78 2.7 15H15v-1h-4.01a6.2 6.2 0 0 0-1.36-3.95 7.94 7.94 0 0 0-2.57-1.83l2.4-5-.91-.44ZM6.63 9.12 4.29 14H10a5.18 5.18 0 0 0-1.12-3.3 6.93 6.93 0 0 0-2.24-1.58Z"
};
function Ui(t, e, n, o, i, r) {
  const l = t.points[0], s = t.points[1];
  if (!l || !s) return [];
  const c = [], a = (y, x, g) => c.push({ icon: y, text: G(i, { id: "stats-row", text: x, row: c.length, parts: g }) }), f = s.price - l.price, h = (i == null ? void 0 : i.pipSize()) ?? 0.01, d = Math.max(0, Math.min(8, Math.round(-Math.log10(h))));
  if (o.showPriceRange || o.showPercentPriceRange || o.showPipsPriceRange) {
    const y = [], x = l.price !== 0 ? f / Math.abs(l.price) * 100 : null;
    if (o.showPriceRange || o.showPercentPriceRange) {
      const w = [];
      if (o.showPriceRange && w.push(Me(f, d)), o.showPercentPriceRange) {
        const k = x != null ? Le(x, 2) : "";
        k && w.push(o.showPriceRange ? `(${k})` : k);
      }
      y.push(w.join(" "));
    }
    const g = Math.round(f / h);
    o.showPipsPriceRange && y.push(Me(g, 0));
    const b = y.join(", "), m = Pt(i, { id: "price-range", text: b, change: f, percent: x, pips: g, digits: d, price0: l.price, price1: s.price });
    a("price", m.text, [m]);
  }
  const u = r && !!o.showDateTimeRange, p = r && !!o.showDistance;
  if (o.showBarsRange || u || p) {
    const y = [];
    if (o.showBarsRange) {
      const x = i ? i.timeToBarIndex(l.time) : null, g = i ? i.timeToBarIndex(s.time) : null, b = x != null && g != null ? g - x : 0, m = `${nt(b)} bars`;
      y.push({ kind: "bars", part: Pt(i, { id: "bars-range", text: m, bars: b }) });
    }
    if (u) {
      const x = F(l.time), g = F(s.time), b = x != null && g != null ? xo(x, g, (i == null ? void 0 : i.timeInfo().intraday) ?? !0) : null;
      if (b != null) {
        const m = yo(b);
        (m || i != null && i.formatLabel) && y.push({ kind: "span", part: Pt(i, { id: "time-span", text: m, seconds: b }) });
      }
    }
    if (p) {
      const x = Math.round(Math.hypot(n.x - e.x, n.y - e.y)), g = `distance: ${nt(x)} px`;
      y.push({ kind: "dist", part: Pt(i, { id: "distance", text: g, distancePx: x }) });
    }
    if (y.length) {
      const x = y.map((g) => g.part);
      if (y.every((g) => g.part.text === "")) a("bars", "", x);
      else {
        let g = "";
        for (const { kind: b, part: m } of y)
          m.text && (b === "bars" ? g += m.text : b === "span" ? g += y.some((w) => w.kind === "bars") ? ` (${m.text})` : m.text : g += (g ? ", " : "") + m.text);
        g && a("bars", g, x);
      }
    }
  }
  if (r && o.showAngle && Math.hypot(n.x - e.x, n.y - e.y) > 0) {
    const y = Math.atan2(-(n.y - e.y), n.x - e.x) * 180 / Math.PI, x = `${nt(Math.round(y * 100) / 100)}º`, g = Pt(i, { id: "angle", text: x, degrees: y });
    a("angle", g.text, [g]);
  }
  return c;
}
function Vi(t, e, n, o, i, r) {
  const l = e.x - t.x, s = e.y - t.y;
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
  return f(-l, t.x - n) && f(l, n + i - t.x) && f(-s, t.y - o) && f(s, o + r - t.y) && c <= a;
}
function Hl(t, e, n, o) {
  return t.x === e.x && t.y === e.y ? t.x >= 0 && t.x <= n && t.y >= 0 && t.y <= o : Vi(t, e, 0, 0, n, o);
}
function Gi(t, e, n, o, i, r, l) {
  if (!i || n.length === 0) return [];
  const s = o === 3;
  if (s && !Hl(t, e, r, l)) return [];
  const c = 12, a = 18, f = 8, h = 12, d = n.map((L) => xt(L.text, c));
  let p = (d.length ? Math.max(...d) : 0) + h * 2 + a + h;
  Math.round(p) % 2 !== 0 && (p = Math.round(p) + 1);
  const y = a * n.length + f * (n.length - 1) + h * 2, x = { x: (t.x + e.x) / 2, y: (t.y + e.y) / 2 }, g = o === 0 ? t : o === 2 ? e : x, b = e.y < t.y && e.x < t.x || e.y > t.y && e.x > t.x;
  let m = g.x + 12, w = b ? g.y - 12 - y : g.y + 12;
  s && (t.x !== e.x || t.y !== e.y) && (m < 0 ? m = 0 : m + p > r && (m = r - p), w < 0 ? w = 0 : w + y > l && (w = l - y), Vi(t, e, m, w, p, y) && (w = b ? x.y + 12 : x.y - 12 - y, m = Math.min(x.x, r) - p));
  const k = Math.floor(m), v = Math.floor(w), M = [{ t: "rect", x: k, y: v, w: p, h: y, rx: 4, ry: 4, fill: "#464646", fillOpacity: 230 / 255 }];
  return n.forEach((L, A) => {
    const C = v + h + A * (a + f);
    M.push({ t: "path", d: Nl[L.icon], transform: `translate(${k + h}, ${C})`, fill: "#F9F9F9", fillRule: "evenodd" }), M.push({ t: "text", x: k + h + a + h, y: C + a / 2, text: L.text, size: c, fill: "#FFFFFF", baseline: "central" });
  }), [{ t: "group", inert: !0, items: M }];
}
function Pn(t, e, n) {
  const o = Math.hypot(e.x - t.x, e.y - t.y) || 1, i = (e.x - t.x) / o, r = (e.y - t.y) / o, l = 5 * n, s = e.x - i * l, c = e.y - r * l;
  return `M ${s - r * l} ${c + i * l} L ${e.x} ${e.y} L ${s + r * l} ${c - i * l}`;
}
function yn(t, e, n) {
  return Math.hypot(e.x - t.x, e.y - t.y) < 1 ? [] : [{
    t: "path",
    d: Pn(t, e, n.width),
    fill: "none",
    stroke: n.color,
    strokeWidth: n.width,
    dash: R(n),
    join: "round",
    cap: (n.lineStyle ?? "solid") === "solid" ? "round" : "butt",
    inert: !0
  }];
}
function Xi(t) {
  return { ...t, horzLabelsAlign: t.horzLabelsAlign ?? "center", vertLabelsAlign: t.vertLabelsAlign ?? "bottom" };
}
function Yl(t, e, n) {
  return Yi(t, e, t, e, Xi(n), (n.fontSize ?? 14) / 3, !1);
}
function bo(t, e) {
  return e && e.length ? { items: [{ t: "clip", name: t, polys: [e] }], clip: t } : { items: [], clip: void 0 };
}
function Ul(t, e, n) {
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
function Vl(t, e, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center", i = { y: t.y, text: n.text, fs: n.fontSize ?? 12, bold: n.bold, italic: n.italic, vert: n.vertLabelsAlign ?? "top", horz: o };
  if (o === "right") {
    const r = K({ ...i, x: 0 }).box.width;
    return t.x + r + 3 >= e ? K({ ...i, x: t.x + r + 3 }) : K({ ...i, x: e, offsetX: 3 });
  }
  return K({ ...i, x: o === "center" ? (t.x + e) / 2 : t.x });
}
function mo(t, e) {
  return t && e === "middle" && Ve(t.lines) ? t.poly : null;
}
const gn = (t) => (t.lineStyle ?? "solid") === "solid" ? "round" : "butt";
function le(t, e, n, o, i, r) {
  const l = n.extendLeft ?? o.left, s = n.extendRight ?? o.right;
  return { ...go(t, e, l, s, (i + r) * 2), extended: l || s };
}
function bn(t, e, n, o) {
  return { t: "line", a: t.l, b: t.r, stroke: e.color, strokeWidth: e.width, dash: R(e), cap: n, clip: o };
}
function Yn(t, e, n) {
  return [...n.leftEnd === 1 ? yn(e, t, n) : [], ...n.rightEnd === 1 ? yn(t, e, n) : []];
}
function Gl(t, e, n, o, i, r, l, s, c) {
  if (!t.points[0] || !t.points[1]) return [];
  const a = Ui(t, e, n, o, l, !0), f = o.statsPosition ?? (t.kind === "info-line" ? 1 : 2), h = s || !!o.showStats, d = [{
    t: "group",
    clip: c,
    items: Yn(e, n, o)
  }];
  return o.showMiddlePoint && s && d.push({ t: "anchors", pts: [{ x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 }] }), d.push(...Cn(e, n, e, n, Xi(o), (o.fontSize ?? 14) / 3)), d.push(...Gi(e, n, a, f, h, i, r)), d;
}
function Xl(t, e, n, o, i, r = t.style) {
  const [l, s] = e, c = Yl(l, s, r), a = c != null && c.length ? "cut" : void 0, f = le(l, s, r, o, n.w, n.h);
  return [
    { t: "hit", a: l, b: s, width: 12 },
    ...a ? [{ t: "clip", name: a, polys: [c] }] : [],
    bn(f, r, i(r, f.extended), a),
    ...Gl(t, l, s, r, n.w, n.h, n.coords, n.selected || n.hovered, a),
    ...n.selected ? [{ t: "anchors", pts: e }] : []
  ];
}
function ji(t, e, n, o, i) {
  const r = B(e, n);
  if (r) return r;
  const { l, r: s } = le(e[0], e[1], t.style, i, o.w, o.h);
  return Y(n.x, n.y, l, s) <= O(t.style) ? { hit: "body" } : null;
}
function qi(t) {
  const [e, n, o] = t, i = n.x - e.x === 0 ? 0 : (o.x - e.x) / (n.x - e.x), r = o.y - (e.y + (n.y - e.y) * i), l = { x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 };
  return {
    anchors: [e, n, { x: e.x, y: e.y + r }, { x: n.x, y: n.y + r }, { x: l.x, y: l.y + r }, l],
    dy: r
  };
}
function Zi(t) {
  const [e, n, o] = t, i = { x: n.x, y: o.y }, r = { x: e.x, y: o.y + (n.y - e.y) };
  return { anchors: [e, n, i, r], P: i, A: r };
}
function jl(t, e, n, o, i) {
  const r = (i.vertLabelsAlign ?? "bottom") === "middle", l = r ? 0 : o.length > 0 ? o[0].coeff : 0, s = r ? 1 : o.length > 0 ? o[o.length - 1].coeff : 0;
  return { e: { x: t.x, y: t.y + n * l }, t: { x: e.x, y: e.y + n * l }, i: { x: t.x, y: t.y + n * s }, n: { x: e.x, y: e.y + n * s } };
}
function ql(t, e, n, o, i) {
  const [r, l] = t, { anchors: s, dy: c } = qi(t), a = (n.levels ?? An).filter((b) => b.visible), f = (o + i) * 2, h = (b) => go({ x: r.x, y: r.y + c * b }, { x: l.x, y: l.y + c * b }, !!n.extendLeft, !!n.extendRight, f), d = tt(n), u = n.backgroundColor ?? n.color, p = jl(r, l, c, a, n), y = Yi(p.e, p.t, p.i, p.n, n, void 0, !0), x = y && y.length ? "cut" : void 0, g = [];
  x && g.push({ t: "clip", name: x, polys: [y] }), a.slice(1).forEach((b, m) => {
    const w = h(a[m].coeff), k = h(b.coeff);
    g.push({ t: "polygon", pts: [w.l, w.r, k.r, k.l], fill: u, fillOpacity: d, stroke: "transparent" });
  });
  for (const b of a) {
    const m = h(b.coeff);
    g.push({ t: "hit", a: m.l, b: m.r, width: 12 }), g.push({ t: "line", a: m.l, b: m.r, stroke: b.color, strokeWidth: bt(b, n), dash: Et(b, n), clip: x });
  }
  return g.push(...Cn(p.e, p.t, p.i, p.n, n)), e && g.push({ t: "anchors", pts: s, squares: ce.parallelChannel }), g;
}
function _o(t, e, n, o, i) {
  const r = (s, c, a) => K({ x: s.x, y: s.y, text: a, fs: i.priceLabelFontSize ?? 12, bold: i.priceLabelBold, italic: i.priceLabelItalic, vert: "middle", horz: s.x > c.x ? "left" : "right", offsetX: 6, padH: 0, padV: 0 }), l = i.priceLabelTextColor ?? i.color;
  return [
    X(r(t, e, n), l, i.priceLabelBold, i.priceLabelItalic),
    X(r(e, t, o), l, i.priceLabelBold, i.priceLabelItalic)
  ];
}
function Ki(t, e, n, o, i, r, l, s, c, a, f) {
  var x, g;
  const h = le(e, n, s, { left: !1, right: !1 }, c, a), d = le(o, i, s, { left: !1, right: !1 }, c, a), u = Math.max(0, Math.min(8, Math.round(-Math.log10((f == null ? void 0 : f.pipSize()) ?? 0.01)))), p = (b) => G(f, { id: "price", text: re(b, u), price: b, digits: u }), y = [];
  return s.fillBackground !== !1 && y.push({ t: "polygon", pts: [h.l, h.r, d.r, d.l], fill: s.backgroundColor ?? s.color, fillOpacity: tt(s), stroke: "transparent" }), y.push(
    { t: "hit", a: e, b: n, width: 12 },
    { t: "hit", a: o, b: i, width: 12 },
    bn(h, s, gn(s)),
    bn(d, s, gn(s)),
    ...Yn(e, n, s),
    ...Yn(o, i, s)
  ), s.showPrices && (y.push(..._o(e, n, p(((x = t.points[0]) == null ? void 0 : x.price) ?? 0), p(((g = t.points[1]) == null ? void 0 : g.price) ?? 0), s)), y.push(..._o(i, o, p(r), p(l), s))), y;
}
function Zl(t, e, n, o, i, r, l) {
  var u, p;
  const [s, c] = e, { anchors: a, P: f, A: h } = Zi(e), d = ((u = t.points[2]) == null ? void 0 : u.price) ?? t.points[0].price;
  return [
    ...Ki(t, s, c, h, f, d, d + ((((p = t.points[1]) == null ? void 0 : p.price) ?? 0) - t.points[0].price), o, i, r, l),
    ...Cn(s, c, h, f, o),
    ...n ? [{ t: "anchors", pts: a, squares: ce.disjointChannel }] : []
  ];
}
function Kl(t, e, n, o, i, r, l) {
  var u;
  const [s, c, a] = e, f = { x: s.x, y: a.y }, h = { x: c.x, y: a.y }, d = ((u = t.points[2]) == null ? void 0 : u.price) ?? t.points[0].price;
  return [
    ...Ki(t, s, c, f, h, d, d, o, i, r, l),
    ...Cn(s, c, f, h, o),
    ...n ? [{ t: "anchors", pts: e }] : []
  ];
}
function wo(t, e, n, o, { w: i, h: r }) {
  const l = B(e, o);
  if (l) return l;
  const s = O(t.style);
  return n.some(([a, f]) => {
    const { l: h, r: d } = le(a, f, t.style, { left: !1, right: !1 }, i, r);
    return Y(o.x, o.y, h, d) <= s;
  }) ? { hit: "body" } : null;
}
function Ql(t, e, n, o) {
  const [i, r] = e, l = t.style, { anchors: s, dy: c } = qi(e), a = (l.levels ?? An).filter((u) => u.visible), f = a.map(({ coeff: u }) => [{ x: i.x, y: i.y + c * u }, { x: r.x, y: r.y + c * u }]), h = wo(t, s, f, n, o);
  return h || !a.length || l.fillBackground === !1 ? h : uo(n, i, r, { x: 0, y: c }, a[0].coeff, a[a.length - 1].coeff, !!l.extendLeft, !!l.extendRight) ? Z() : null;
}
function Jl(t, e, n, o) {
  const { anchors: i, P: r, A: l } = Zi(e);
  return wo(t, i, [[e[0], e[1]], [l, r]], n, o);
}
function ts(t, e, n, o) {
  const [i, r, l] = e;
  return wo(t, e, [[i, r], [{ x: i.x, y: l.y }, { x: r.x, y: l.y }]], n, o);
}
const ln = {
  "parallel-channel": {
    // Label factory: blue (#2962ff) text, 14px, left, bottom.
    spec: { kind: "parallel-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: An, fillBackground: !0, transparency: 80, textColor: S, fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom" } },
    scene: (t, e, { w: n, h: o, selected: i }) => ql(e, i, t.style, n, o),
    hit: Ql
  },
  "disjoint-channel": {
    // Label factory: text in the line colour, 14px, left, bottom.
    // Factory: fill in the line colour at 0.2, prices off (12px, line
    // colour), no line ends, no extend.
    spec: { kind: "disjoint-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#089981", width: 2, fillBackground: !0, backgroundColor: "#089981", transparency: 80, textColor: "#089981", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#089981", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => Zl(t, e, r, t.style, n, o, i),
    hit: Jl
  },
  "flat-top-bottom": {
    spec: { kind: "flat-top-bottom", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#ff9800", width: 2, fillBackground: !0, backgroundColor: "#ff9800", transparency: 80, textColor: "#ff9800", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#ff9800", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => Kl(t, e, r, t.style, n, o, i),
    hit: ts
  }
}, Qi = [0.236, 0.382, 0.5, 0.618, 1];
function Bn(t, e, n, o) {
  const i = t.style;
  if (t.kind === "fib-retracement" && e.length >= 2 && t.points.length >= 2) {
    const [r, l] = e, s = t.points[0].price, c = t.points[1].price, a = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0, f = (d) => {
      const u = i.reverse ? s : c, p = i.reverse ? c : s;
      return a ? Math.exp(Math.log(u) + d * (Math.log(p) - Math.log(u))) : u + d * (p - u);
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
  if (t.kind === "trend-based-fib-extension" && e.length >= 3 && t.points.length >= 3) {
    const [, r, l] = e, s = t.points[0].price, c = t.points[1].price, a = t.points[2].price, f = i.reverse ? s - c : c - s, h = i.reverse ? e[0].y - e[1].y : e[1].y - e[0].y, d = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0 && a > 0, u = (y) => {
      if (!d) return a + f * y;
      const x = i.reverse ? Math.log(s) - Math.log(c) : Math.log(c) - Math.log(s);
      return Math.exp(Math.log(a) + y * x);
    }, p = (y) => l.y + h * y;
    return {
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (y) => d ? p(y) : (o == null ? void 0 : o.priceToY(u(y))) ?? p(y),
      priceOf: u
    };
  }
  return null;
}
function Ji(t, e, n, o) {
  const [i, r, l] = e;
  if (!i || !r || !l) return [];
  const [s, c, a] = t.points, f = n && s ? n.timeToBarIndex(s.time) : null, h = n && c ? n.timeToBarIndex(c.time) : null, d = n && a ? n.timeToBarIndex(a.time) : null;
  return f != null && h != null && f === h ? [] : o.map((u) => {
    let p = null;
    if (n && f != null && h != null && d != null) {
      const y = n.barIndexToTime(Math.round(d + u.coeff * (h - f)));
      p = y != null ? n.timeToX(y) : null;
    }
    return { ...u, x: p ?? l.x + u.coeff * (r.x - i.x) };
  });
}
function tr(t, e, n, o) {
  const [i, r] = e, l = (t.style.levels ?? o).filter((k) => k.visible), s = (t.style.vLevels ?? t.style.levels ?? o).filter((k) => k.visible), c = !!t.style.reverse, a = t.points[0], f = t.points[1] ?? t.points[0], h = c ? a.price : f.price, d = c ? f.price - a.price : a.price - f.price, u = c ? i.y : r.y, p = c ? r.y - i.y : i.y - r.y, y = l.map((k) => {
    const v = (n == null ? void 0 : n.priceToY(h + k.coeff * d)) ?? u + k.coeff * p;
    return { coeff: k.coeff, color: k.color, y: v };
  }), x = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, g = (n == null ? void 0 : n.timeToBarIndex(f.time)) ?? null, b = c ? i.x : r.x, m = c ? r.x - i.x : i.x - r.x, w = s.map((k) => {
    let v = null;
    if (n && x != null && g != null) {
      const M = n.barIndexToTime(Math.round((c ? x : g) + k.coeff * (c ? g - x : x - g)));
      v = M != null ? n.timeToX(M) : null;
    }
    return { coeff: k.coeff, color: k.color, x: v ?? b + k.coeff * m };
  });
  return {
    h: y,
    v: w,
    box: { left: Math.min(i.x, r.x), top: Math.min(i.y, r.y), right: Math.max(i.x, r.x), bottom: Math.max(i.y, r.y) }
  };
}
function Un(t, e, n, o) {
  const i = e.x - t.x, r = e.y - t.y, l = Math.hypot(i, r);
  if (l < 1e-9) return e;
  const s = Math.max(1, 2 * (n + o) / l);
  return { x: t.x + i * s, y: t.y + r * s };
}
function ko(t, e) {
  return e ? Le(100 * t, 2, !1) : nt(Math.round(t * 1e4) / 1e4);
}
function es(t, e, n, o, i, r, l, s) {
  let c = "";
  return i && (c += ko(t, e)), r && n != null && (c += ` (${re(n, o)})`), c && G(l, {
    id: "fib-level",
    text: c,
    coeff: t,
    price: r ? n : null,
    digits: o
  });
}
function mn(t) {
  if (!t.text) return null;
  let e, n;
  return t.horz === "left" ? (e = t.extendLeft ? 0 : t.left, n = t.extendLeft ? "left" : "right") : t.horz === "right" ? (e = t.extendRight ? t.paneW : t.right, n = t.extendRight ? "right" : "left") : (e = ((t.extendLeft ? 0 : t.left) + (t.extendRight ? t.paneW : t.right)) / 2, n = "center"), K({ x: e, y: t.y, text: t.text, fs: t.fs, vert: t.vert, horz: n, offsetX: 4 });
}
function Nt(t) {
  const e = t.toFixed(3).replace(/0+$/, "").replace(/\.$/, "") || "0";
  return nt(Number(e), e);
}
const pt = (t, e) => t ? [{ t: "anchors", pts: e }] : [], Mo = (t) => Math.max(0, Math.min(8, Math.round(-Math.log10((t == null ? void 0 : t.pipSize()) ?? 0.01))));
function vo(t, e) {
  const n = e.filter((o) => !!o && o.length > 0);
  return n.length ? { items: [{ t: "clip", name: t, polys: n }], clip: t } : { items: [], clip: void 0 };
}
function se(t, e, n, o = !1) {
  const i = n.fibTrendLine ?? (o ? Bl : Li);
  return i.visible ? [{ t: "line", a: t, b: e, stroke: i.color, strokeWidth: i.width, dash: R({ ...n, lineStyle: i.style }), cap: i.style === "solid" ? "round" : "butt", inert: !0 }] : [];
}
function er(t, e, n, o, i, r, l, s, c, a) {
  const f = { y: n, left: o, right: i, extendLeft: !!s.extendLeft, extendRight: !!s.extendRight, paneW: c, fs: s.labelFontSize ?? 12 }, h = s.showCoeffs !== !1, d = s.showPrices !== !1, u = es(e.coeff, !!s.fibLevelsAsPercents, r, l, h, d, a), p = mn({ ...f, text: u, horz: s.horzLabelsAlign ?? "left", vert: s.vertLabelsAlign ?? "middle" }), y = s.showText !== !1 && e.text ? mn({ ...f, text: e.text, horz: s.horzTextAlign ?? "center", vert: s.vertTextAlign ?? "middle" }) : null, x = vo(t, [(p == null ? void 0 : p.poly) ?? null, y == null ? void 0 : y.poly]);
  return [
    { t: "hit", a: { x: o, y: n }, b: { x: i, y: n }, width: 10 },
    ...x.items,
    { t: "line", a: { x: o, y: n }, b: { x: i, y: n }, stroke: e.color, strokeWidth: bt(e, s), dash: Et(e, s), clip: x.clip },
    ...p ? [X(p, e.color)] : [],
    ...y ? [X(y, e.color)] : []
  ];
}
function nr(t, e, n, o, i) {
  return i > 0 ? t.slice(1).map((r, l) => {
    const s = e(t[l].coeff), c = e(r.coeff);
    return { t: "rect", x: n, y: Math.min(s, c), w: Math.max(1, o - n), h: Math.abs(c - s), fill: r.color, fillOpacity: i, stroke: "none", inert: !0 };
  }) : [];
}
function Ih(t, e, n, o, i) {
  const r = t.style, l = Bn(t, e, o, i);
  if (!l) return null;
  const { left: s, right: c, yOf: a } = l;
  if (n.x < s - 6 || n.x > c + 6) return null;
  const f = r.levels ?? zt;
  let h = null;
  if (f.forEach((x, g) => {
    if (!x.visible) return;
    const b = a(x.coeff), m = Math.abs(n.y - b);
    m <= 6 && (!h || m < h.dist) && (h = { index: g, y: b, dist: m });
  }), !h) return null;
  const { index: d, y: u } = h, p = r.horzTextAlign ?? "center", y = p === "left" ? s : p === "right" ? c : (s + c) / 2;
  return { index: d, y: u, left: s, right: c, textX: y };
}
function ns(t, e, n, o, i, r) {
  if (t.kind !== "fib-retracement") return [];
  const l = Bn(t, e, o, r);
  if (!l) return [];
  const [s, c] = e, { left: a, right: f, yOf: h, priceOf: d } = l, u = lt(i, zt), p = Mo(r);
  return [
    ...nr(u, h, a, f, tt(i)),
    ...u.flatMap((y, x) => er(`l${x}`, y, h(y.coeff), a, f, d(y.coeff), p, i, o, r)),
    // The trend line is drawn after the levels, before the labels.
    ...se(s, c, i),
    ...pt(n, e)
  ];
}
function os(t, e, n, o, i, r) {
  if (t.kind !== "trend-based-fib-extension") return [];
  const l = Bn(t, e, o, r);
  if (!l) return [];
  const { left: s, right: c, yOf: a, priceOf: f } = l, h = lt(i, zt), d = Mo(r);
  return [
    ...nr(h, a, s, c, tt(i)),
    ...h.flatMap((u, p) => er(`l${p}`, u, a(u.coeff), s, c, f(u.coeff), d, i, o, r)),
    // Trend line: the measured move and the projection leg.
    ...se(e[0], e[1], i),
    ...se(e[1], e[2], i),
    ...pt(n, e)
  ];
}
function is(t, e, n, o, i, r, l) {
  if (t.kind !== "fib-channel") return [];
  const [s, c, a] = e, f = a.x - s.x, h = a.y - s.y, d = (r + l) * 2, u = (k) => ({ l: { x: s.x + f * k, y: s.y + h * k }, r: { x: c.x + f * k, y: c.y + h * k } }), p = (k) => {
    const v = u(k);
    return go(v.l, v.r, !!o.extendLeft, !!o.extendRight, d);
  }, y = lt(o, zt), x = tt(o), g = Mo(i), b = (k, v) => (i == null ? void 0 : i.yToPrice(v)) ?? t.points[0].price + (t.points[2].price - t.points[0].price) * k, m = (k, v) => {
    const M = o.showCoeffs !== !1, L = o.showPrices !== !1;
    if (!M && !L) return null;
    const A = b(k.coeff, v.l.y), C = o.fibLevelsAsPercents ? Le(100 * k.coeff, 2, !1) : Nt(k.coeff);
    let T = "";
    M && (T += C), L && (T += ` (${re(A, g)})`);
    const E = G(i, {
      id: "fib-level",
      text: T,
      coeff: k.coeff,
      price: L ? A : null,
      digits: g
    }), D = o.horzLabelsAlign ?? "left", W = D === "left" ? v.l : D === "right" ? v.r : { x: (v.l.x + v.r.x) / 2, y: (v.l.y + v.r.y) / 2 };
    return K({ x: W.x, y: W.y, text: E, fs: o.labelFontSize ?? 12, vert: o.vertLabelsAlign ?? "middle", horz: D === "left" ? "right" : D === "right" ? "left" : "center", offsetX: 4 });
  }, w = [];
  return x > 0 && y.slice(1).forEach((k, v) => {
    const M = p(y[v].coeff), L = p(k.coeff);
    w.push({ t: "polygon", pts: [M.l, M.r, L.r, L.l], fill: y[v].color, fillOpacity: x, stroke: "none", inert: !0 });
  }), y.forEach((k, v) => {
    const M = u(k.coeff), L = p(k.coeff), A = m(k, M), C = vo(`l${v}`, [A ? A.poly : null]);
    w.push({ t: "hit", a: M.l, b: M.r, width: 12 }, ...C.items), w.push({ t: "line", a: L.l, b: L.r, stroke: k.color, strokeWidth: bt(k, o), dash: Et(k, o), clip: C.clip }), A && w.push(X(A, k.color));
  }), w.push(...pt(n, e)), w;
}
function or(t, e, n, o, i, r, l) {
  const s = vo(t, [l]);
  return [
    { t: "hit", a: { x: n, y: 0 }, b: { x: n, y: o }, width: 8 },
    ...s.items,
    { t: "line", a: { x: n, y: 0 }, b: { x: n, y: o }, stroke: e.color, strokeWidth: bt(e, i), dash: Et(e, i), clip: s.clip },
    ...r ? [X(r, e.color)] : []
  ];
}
function rs(t, e, n, o, i, r) {
  const [l, s, c] = e, a = i.fibTrendLine ?? lo, f = R({ ...i, lineStyle: a.style, width: a.width }), h = Ji(t, e, r, lt(i, ro)), d = tt(i), u = i.vertLabelsAlign ?? "bottom", p = i.horzLabelsAlign ?? "right", y = p === "left" ? "right" : p === "right" ? "left" : "center", x = (b, m) => i.showLabels === !1 ? null : K({ x: b, y: u === "top" ? 0 : u === "middle" ? 0.5 * o : o, text: nt(m), fs: 12, vert: u, horz: y, offsetX: 2 }), g = [];
  return a.visible && (g.push({ t: "line", a: l, b: s, stroke: a.color, strokeWidth: a.width, dash: f }), c && g.push({ t: "line", a: s, b: c, stroke: a.color, strokeWidth: a.width, dash: f })), d > 0 && h.slice(1).forEach((b, m) => {
    const w = h[m].x;
    g.push({ t: "rect", x: Math.min(w, b.x), y: 0, w: Math.max(1, Math.abs(b.x - w)), h: o, fill: b.color, fillOpacity: d, stroke: "none", inert: !0 });
  }), h.forEach((b, m) => {
    const w = x(b.x, b.coeff);
    g.push(...or(`l${m}`, b, b.x, o, i, w, w && p === "center" ? w.poly : null));
  }), g.push(...pt(n, e)), g;
}
function ls(t, e, n, o) {
  const [i, r] = t, l = o.vertLabelsAlign ?? "bottom", s = o.horzLabelsAlign ?? "right", c = s === "left" ? "right" : s === "right" ? "left" : "center", a = (p, y) => o.showLabels === !1 ? null : K({ x: p, y: l === "top" ? 0 : l === "middle" ? 0.5 * n : n, text: nt(y), fs: 12, vert: l, horz: c, offsetX: 2 }), f = r.x - i.x, h = lt(o, so), d = tt(o), u = [{ t: "line", a: i, b: r, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  return d > 0 && h.slice(1).forEach((p, y) => {
    const x = i.x + f * h[y].coeff, g = i.x + f * p.coeff;
    u.push({ t: "rect", x: Math.min(x, g), y: 0, w: Math.max(1, Math.abs(g - x)), h: n, fill: p.color, fillOpacity: d, stroke: "none", inert: !0 });
  }), h.forEach((p, y) => {
    const x = i.x + f * p.coeff, g = a(x, p.coeff);
    u.push(...or(`l${y}`, p, x, n, o, g, g && l === "middle" && Ve(g.lines) ? g.poly : null));
  }), u.push(...pt(e, t)), u;
}
function ss(t, e, n, o) {
  const [i, r] = e;
  if (t.fmt !== 2) {
    const p = Math.hypot(r.x - i.x, r.y - i.y), y = R(o);
    return [
      ...Qi.map((x) => ({ t: "circle", cx: i.x, cy: i.y, r: p * x, fill: "none", stroke: o.color, strokeWidth: o.width, dash: y, strokeOpacity: x === 1 ? 1 : 0.55 })),
      { t: "line", a: i, b: r, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3" },
      ...pt(n, e)
    ];
  }
  const l = (i.x + r.x) / 2, s = (i.y + r.y) / 2, c = Math.abs(r.x - i.x) / 2, a = Math.abs(r.y - i.y) / 2, f = (o.levels ?? fo).filter((p) => p.visible), h = tt(o), d = (p) => `M ${l - c * p} ${s} a ${c * p} ${a * p} 0 1 0 ${2 * c * p} 0 a ${c * p} ${a * p} 0 1 0 ${-2 * c * p} 0 Z`, u = [];
  h > 0 && f.forEach((p, y) => u.push({ t: "path", d: d(p.coeff) + (y > 0 ? " " + d(f[y - 1].coeff) : ""), fill: p.color, fillOpacity: h, fillRule: "evenodd", stroke: "none", inert: !0 }));
  for (const p of f) {
    const y = o.showCoeffs !== !1 ? mn({ text: ko(p.coeff, !!o.fibLevelsAsPercents), y: s + a * p.coeff, left: l, right: l, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 }) : null;
    u.push({ t: "ellipse", cx: l, cy: s, rx: c * p.coeff, ry: a * p.coeff, fill: "none", stroke: p.color, strokeWidth: bt(p, o), dash: Et(p, o) }), y && u.push(X(y, p.color));
  }
  return u.push(...se(i, r, o), ...pt(n, e)), u;
}
function cs(t, e, n, o, i, r, l) {
  const [s, c] = e, a = tr(t, e, l, fn), f = R(r), h = tt(r), d = a.h.map((M) => ({ color: M.color, far: Un(s, { x: c.x, y: M.y }, o, i) })), u = a.v.map((M) => ({ color: M.color, far: Un(s, { x: M.x, y: c.y }, o, i) })), p = (M) => M.slice(1).map((L, A) => ({ color: L.color, pts: [s, L.far, M[A].far] })), { left: y, top: x, right: g, bottom: b } = a.box, m = r.fanGrid ?? Ai, w = R({ ...r, lineStyle: m.style, width: m.width }), k = (M, L, A, C, T, E, D) => K({ x: M, y: L, text: Nt(A), fs: 12, vert: C, horz: T, offsetX: E, offsetY: D }), v = [];
  if (h > 0)
    for (const M of [...p(d), ...p(u)]) v.push({ t: "polygon", pts: M.pts, fill: M.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const M of a.h)
    m.visible && v.push({ t: "line", a: { x: y, y: M.y }, b: { x: g, y: M.y }, stroke: m.color, strokeWidth: m.width, dash: w, inert: !0 }), r.showLeftLabels !== !1 && v.push(X(k(y, M.y, M.coeff, "middle", "right", 5, 0), M.color)), r.showRightLabels !== !1 && v.push(X(k(g, M.y, M.coeff, "middle", "left", 5, 0), M.color));
  for (const M of a.v)
    m.visible && v.push({ t: "line", a: { x: M.x, y: x }, b: { x: M.x, y: b }, stroke: m.color, strokeWidth: m.width, dash: w, inert: !0 }), r.showTopLabels !== !1 && v.push(X(k(M.x, x, M.coeff, "bottom", "center", 0, 5), M.color)), r.showBottomLabels !== !1 && v.push(X(k(M.x, b, M.coeff, "top", "center", 0, 5), M.color));
  for (const M of [...d, ...u])
    v.push({ t: "hit", a: s, b: M.far, width: 12 }), v.push({ t: "line", a: s, b: M.far, stroke: M.color, strokeWidth: r.width, dash: f, cap: "round" });
  return v.push(...pt(n, e)), v;
}
function as(t, e, n) {
  const [o, i] = t, r = Math.hypot(i.x - o.x, i.y - o.y), l = i.y >= o.y ? 1 : -1, s = R(n), c = lt(n, ao), a = tt(n), f = !!n.fullCircles, h = (u) => f ? `M ${o.x - u} ${o.y} A ${u} ${u} 0 1 0 ${o.x + u} ${o.y} A ${u} ${u} 0 1 0 ${o.x - u} ${o.y}` : `M ${o.x - u} ${o.y} A ${u} ${u} 0 0 ${l > 0 ? 0 : 1} ${o.x + u} ${o.y}`, d = [];
  if (r >= 1e-6) {
    a > 0 && c.slice(1).forEach((u, p) => {
      const y = r * c[p].coeff, x = r * u.coeff, g = f ? `${h(x)} Z ${h(y)} Z` : `M ${o.x - x} ${o.y} A ${x} ${x} 0 0 ${l > 0 ? 0 : 1} ${o.x + x} ${o.y} L ${o.x + y} ${o.y} A ${y} ${y} 0 0 ${l > 0 ? 1 : 0} ${o.x - y} ${o.y} Z`;
      d.push({ t: "path", d: g, fill: u.color, fillOpacity: a, fillRule: "evenodd", stroke: "none", inert: !0 });
    });
    for (const u of c) {
      const p = r * u.coeff;
      if (d.push({ t: "hitPath", d: h(p), width: 12 }), d.push({ t: "path", d: h(p), fill: "none", stroke: u.color, strokeWidth: bt(u, n), dash: Et(u, n) ?? s }), n.showCoeffs !== !1) {
        const y = mn({ text: ko(u.coeff, !1), y: o.y + l * p, left: o.x, right: o.x, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 });
        y && d.push(X(y, u.color));
      }
    }
    d.push(...se(o, i, n));
  }
  return d.push(...pt(e, t)), d;
}
function fs(t, e, n, o, i) {
  const [r, l] = t, s = Si(r, l, !!i.counterclockwise), c = R(i), a = l.x - r.x, f = l.y - r.y, h = Math.hypot(a, f) || 1, d = (n + o) * 2, u = { x: l.x + a / h * d, y: l.y + f / h * d };
  return [
    ...s.length >= 2 ? [
      { t: "line", a: r, b: u, stroke: i.color, strokeWidth: i.width, dash: c },
      { t: "polyline", pts: s, fill: "none", stroke: i.color, strokeWidth: i.width, dash: c, join: "round", cap: "round" }
    ] : [],
    ...pt(e, t)
  ];
}
function hs(t, e, n) {
  const [o, i, r] = t, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (l < 1e-6) return pt(e, t);
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = R(n), d = lt(n, io), u = tt(n), p = 24, y = (g) => {
    const b = [];
    for (let m = 0; m <= p; m++) {
      const w = s + f * m / p;
      b.push({ x: o.x + Math.cos(w) * g, y: o.y + Math.sin(w) * g });
    }
    return b;
  }, x = [
    { t: "hit", a: o, b: i, width: 12 },
    { t: "hit", a: o, b: a, width: 12 }
  ];
  u > 0 && d.slice(1).forEach((g, b) => {
    const m = y(l * g.coeff), w = y(l * d[b].coeff).reverse();
    x.push({ t: "polygon", pts: [...m, ...w], fill: g.color, fillOpacity: u, stroke: "none", inert: !0 });
  }), x.push(...se(o, i, n, !0), ...se(o, a, n, !0));
  for (const g of d) {
    const b = l * g.coeff, m = s + f / 2;
    x.push({ t: "polyline", pts: y(b), fill: "none", stroke: g.color, strokeWidth: bt(g, n), dash: Et(g, n) ?? h }), n.showCoeffs !== !1 && x.push({ t: "text", x: o.x + Math.cos(m) * (b + 8), y: o.y + Math.sin(m) * (b + 8), text: Nt(g.coeff), size: 11, fill: g.color, anchor: "middle", inert: !0 });
  }
  return x.push(...pt(e, t)), x;
}
function us(t, e, n, o) {
  const [i, r, l] = t, s = { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, c = { x: (l.x - r.x) / 2, y: (l.y - r.y) / 2 }, a = R(o), f = lt(o, Rt), h = tt(o), d = n * 4, u = (x) => {
    const g = x.x - i.x, b = x.y - i.y, m = Math.hypot(g, b) || 1;
    return { x: i.x + g / m * d, y: i.y + b / m * d };
  }, p = [
    ...f.slice().reverse().map((x) => ({ t: { x: s.x - c.x * x.coeff, y: s.y - c.y * x.coeff }, color: x.color, lvl: x })),
    { t: s, color: o.color },
    ...f.map((x) => ({ t: { x: s.x + c.x * x.coeff, y: s.y + c.y * x.coeff }, color: x.color, lvl: x }))
  ], y = [{ t: "line", a: r, b: l, stroke: o.color, strokeWidth: o.width, dash: a }];
  for (const x of p) y.push({ t: "hit", a: i, b: u(x.t), width: 12 });
  h > 0 && p.slice(1).forEach((x, g) => y.push({ t: "polygon", pts: [i, u(p[g].t), u(x.t)], fill: x.color, fillOpacity: h, stroke: "none", inert: !0 }));
  for (const x of p)
    y.push({ t: "line", a: i, b: u(x.t), stroke: x.color, strokeWidth: x.lvl ? bt(x.lvl, o) : o.width, dash: x.lvl ? Et(x.lvl, o) : a });
  return y.push(...pt(e, t)), y;
}
const ft = { hit: "body" }, Vt = (t, e, n) => t.some(([o, i]) => Y(e.x, e.y, o, i) <= n);
function ir(t, e, n) {
  const o = t.style.fibTrendLine ?? Li;
  return o.visible && Vt(e, n, ne(t.style, o.width));
}
function No(t, e, n, { w: o, coords: i }) {
  const r = B(e, n);
  if (r) return r;
  const l = t.style, s = Bn(t, e, o, i);
  if (!s) return null;
  const c = lt(l, zt).map((h) => ({ y: s.yOf(h.coeff), tol: ne(l, bt(h, l)) }));
  if (c.some((h) => Ut(n, h.y, s.left, s.right, h.tol))) return ft;
  const a = t.kind === "trend-based-fib-extension" ? [[e[0], e[1]], [e[1], e[2]]] : [[e[0], e[1]]];
  if (ir(t, a, n)) return ft;
  if (!st(t) || c.length < 2) return null;
  const f = c.map((h) => h.y);
  return ie(n, s.left, Math.min(...f), s.right, Math.max(...f)) ? Z() : null;
}
function ds(t, e, n, { w: o, h: i }) {
  const r = B(e, n);
  if (r) return r;
  const [l, s, c] = e, a = t.style, f = O(a);
  if (!c) return Vt([[l, s]], n, f) ? ft : null;
  const h = { x: c.x - l.x, y: c.y - l.y }, d = lt(a, zt).map((p) => p.coeff);
  if (!d.length) return null;
  const u = d.map((p) => {
    const { l: y, r: x } = le({ x: l.x + h.x * p, y: l.y + h.y * p }, { x: s.x + h.x * p, y: s.y + h.y * p }, a, { left: !1, right: !1 }, o, i);
    return [y, x];
  });
  return Vt(u, n, f) ? ft : a.fillBackground === !1 ? null : uo(n, l, s, h, d[0], d[d.length - 1], !!a.extendLeft, !!a.extendRight) ? Z() : null;
}
const rr = (t, e, n) => t.some((o) => Math.abs(e.x - o.x) <= Math.max(n, (o.width ?? 1) / 2 + 2));
function ps(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const [i, r] = e, l = O(t.style), s = lt(t.style, so).map((c) => ({ x: i.x + (r.x - i.x) * c.coeff, width: c.width }));
  return rr(s, n, l) || Vt([[i, r]], n, l) ? ft : null;
}
function xs(t, e, n, { coords: o }) {
  const i = B(e, n);
  if (i) return i;
  const [r, l, s] = e, c = O(t.style);
  if (Vt(s ? [[r, l], [l, s]] : [[r, l]], n, c)) return ft;
  const a = lt(t.style, ro);
  return rr(Ji(t, e, o, a), n, c) ? ft : null;
}
function ys(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const i = t.style, [r, l] = e;
  if (t.fmt !== 2) {
    const u = Math.hypot(l.x - r.x, l.y - r.y), p = Math.hypot(n.x - r.x, n.y - r.y);
    return Qi.some((x) => Math.abs(p - u * x) <= O(i)) || Vt([[r, l]], n, _()) ? ft : null;
  }
  const s = Math.abs(l.x - r.x) / 2, c = Math.abs(l.y - r.y) / 2, a = n.x - (r.x + l.x) / 2, f = n.y - (r.y + l.y) / 2, h = lt(i, fo);
  if (h.some((u) => Ei(a, f, s * u.coeff, c * u.coeff, ne(i, bt(u, i)))) || ir(t, [[r, l]], n)) return ft;
  if (!st(t) || !h.length) return null;
  const d = h[h.length - 1].coeff;
  return s * d > 0 && c * d > 0 && (a / (s * d)) ** 2 + (f / (c * d)) ** 2 <= 1 ? Z() : null;
}
function gs(t, e, n, { w: o, coords: i }) {
  const r = B(e, n);
  if (r) return r;
  const [l, s] = e, c = tr(t, e, i, fn), a = Math.max(o, Math.abs(s.y - l.y) + Math.max(l.y, s.y)), f = [...c.h.map((p) => ({ x: s.x, y: p.y })), ...c.v.map((p) => ({ x: p.x, y: s.y }))], h = { x: s.x, y: l.y }, d = { x: l.x, y: s.y }, u = [...f.map((p) => [l, Un(l, p, o, a)]), [l, h], [h, s], [s, d], [d, l]];
  return Vt(u, n, _()) ? ft : null;
}
function bs(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const [i, r] = e, l = Math.hypot(r.x - i.x, r.y - i.y);
  if (l < 1e-6 || (n.y - i.y) * (r.y >= i.y ? 1 : -1) < -_()) return null;
  const s = Math.hypot(n.x - i.x, n.y - i.y);
  return lt(t.style, ao).some((c) => Math.abs(s - l * c.coeff) <= _()) ? ft : null;
}
function Ho(t) {
  let e = t;
  for (; e > Math.PI; ) e -= 2 * Math.PI;
  for (; e < -Math.PI; ) e += 2 * Math.PI;
  return e;
}
function ms(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const [i, r, l] = e, s = Math.hypot(r.x - i.x, r.y - i.y);
  if (!l || s < 1e-6) return null;
  const c = Math.atan2(r.y - i.y, r.x - i.x), a = Math.atan2(l.y - i.y, l.x - i.x);
  if (Vt([[i, r], [i, { x: i.x + Math.cos(a) * s, y: i.y + Math.sin(a) * s }]], n, _())) return ft;
  const f = Ho(a - c), h = Ho(Math.atan2(n.y - i.y, n.x - i.x) - c) * (f >= 0 ? 1 : -1);
  if (h < -0.05 || h > Math.abs(f) + 0.05) return null;
  const d = Math.hypot(n.x - i.x, n.y - i.y);
  return lt(t.style, io).some((u) => Math.abs(d - s * u.coeff) <= _()) ? ft : null;
}
const kt = {
  "fib-retracement": {
    spec: { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + F", defaults: { width: 2, levels: zt, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, coords: o, selected: i }) => ns(t, e, i, n, t.style, o),
    hit: No
  },
  "trend-based-fib-extension": {
    spec: { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: zt, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { w: n, coords: o, selected: i }) => os(t, e, i, n, t.style, o),
    hit: No
  },
  "fib-channel": {
    spec: { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: zt, fillBackground: !0, transparency: 80, showPrices: !0, showCoeffs: !0, fibLevelsAsPercents: !1, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => is(t, e, r, t.style, i, n, o),
    hit: ds
  },
  "trend-based-fib-time": {
    spec: { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: ro, fibTrendLine: lo, fillBackground: !0, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (t, e, { h: n, coords: o, selected: i }) => rs(t, e, i, n, t.style, o),
    hit: xs
  },
  "fib-time-zone": {
    spec: { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: so, fillBackground: !1, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (t, e, { h: n, selected: o }) => ls(e, o, n, t.style),
    hit: ps
  },
  "fib-circles": {
    spec: { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: Q, width: 2, levels: fo, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => ss(t, e, n, t.style),
    hit: ys
  },
  "fib-speed-resistance-fan": {
    spec: { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: fn, vLevels: fn, fillBackground: !0, transparency: 80, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, reverse: !1, fanGrid: Ai } },
    scene: (t, e, { w: n, h: o, coords: i, selected: r }) => cs(t, e, r, n, o, t.style, i),
    hit: gs
  },
  "fib-speed-resistance-arcs": {
    spec: { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: ao, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => as(e, n, t.style),
    hit: bs
  },
  "fib-spiral": {
    spec: { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: ot, width: 2 } },
    scene: (t, e, { w: n, h: o, selected: i }) => fs(e, i, n, o, t.style),
    hit: (t, e, n) => ze(Si(e[0], e[1], !!t.style.counterclockwise), e, n, O(t.style))
  },
  "fib-wedge": {
    spec: { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: io, fillBackground: !0, transparency: 80 } },
    scene: (t, e, { selected: n }) => hs(e, n, t.style),
    hit: ms
  }
}, We = { left: !1, right: !1 }, lr = (t, e) => e ? void 0 : gn(t), Ie = { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom" };
function $e(t, e = We, n = lr, o = (i) => i) {
  return {
    spec: { pointCount: 2, preview: "line", isBbox: !1, ...t },
    scene: (i, r, l) => Xl(i, r, l, e, n, o(i.style)),
    hit: (i, r, l, s) => ji(i, r, l, s, e)
  };
}
function ws(t, e, { w: n, h: o, coords: i, selected: r, hovered: l }) {
  const s = t.style, c = r || l, [a, f] = e, h = f.x - a.x, d = f.y - a.y, u = s.angle ?? Math.atan2(-d, h) * 180 / Math.PI, p = u * Math.PI / 180, y = _l, x = { x: a.x + y * Math.cos(p), y: a.y - y * Math.sin(p) }, g = `M ${a.x} ${a.y} L ${a.x + y} ${a.y} A ${y} ${y} 0 ${Math.abs(p) > Math.PI ? 1 : 0} ${p > 0 ? 0 : 1} ${x.x} ${x.y}`, b = s.fontSize ?? 12, m = le(a, f, s, We, n, o);
  return [
    { t: "hit", a, b: f, width: 12 },
    bn(m, s, gn(s)),
    ...s.showMiddlePoint && c ? [{ t: "anchors", pts: [{ x: (a.x + f.x) / 2, y: (a.y + f.y) / 2 }] }] : [],
    { t: "path", d: g, fill: "none", stroke: s.color, strokeWidth: 1, dash: "1 2", inert: !0 },
    {
      t: "text",
      x: a.x + y + 5 + b / 3,
      y: a.y,
      text: `${nt(Math.round(u * 100) / 100)}º`,
      size: b,
      anchor: "start",
      baseline: "central",
      weight: s.bold ? 700 : 400,
      fontStyle: s.italic ? "italic" : "normal",
      fill: s.color,
      inert: !0
    },
    // Price / bars stats (factory off) at the second point (`statsPosition`
    // 2), on hover / selection / always.
    ...Gi(a, f, Ui(t, a, f, s, i, !1), s.statsPosition ?? 2, c || !!s.showStats, n, o),
    ...r ? [{ t: "anchors", pts: e }] : []
  ];
}
const Kt = {
  "trend-line": $e({ kind: "trend-line", hotkey: "Alt + T", defaults: Ie }),
  // The extension is in the defaults and in the tool: a saved drawing without the flags is extended too.
  ray: $e({ kind: "ray", defaults: { ...Ie, extendRight: !0 } }, { left: !1, right: !0 }, () => {
  }),
  "extended-line": $e({ kind: "extended-line", defaults: { ...Ie, extendLeft: !0, extendRight: !0 } }, { left: !0, right: !0 }, () => {
  }),
  // The trend line whose identity is the stats box, every row on.
  "info-line": $e({
    kind: "info-line",
    defaults: {
      ...Ie,
      showStats: !0,
      showPriceRange: !0,
      showPercentPriceRange: !0,
      showPipsPriceRange: !0,
      showBarsRange: !0,
      showDateTimeRange: !0,
      showDistance: !0,
      showAngle: !0
    }
  }, We, () => "round"),
  // The trend line with an arrow on its second point; saves from before the line-end rows keep that arrow.
  arrow: $e(
    { kind: "arrow", defaults: { ...Ie, leftEnd: 0, rightEnd: 1 } },
    We,
    lr,
    (t) => ({ ...t, leftEnd: t.leftEnd ?? 0, rightEnd: t.rightEnd ?? 1 })
  ),
  "trend-angle": {
    spec: { kind: "trend-angle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fontSize: 12 } },
    scene: ws,
    hit: (t, e, n, o) => ji(t, e, n, o, We)
  }
}, wn = 0.9, He = (t, e) => ({ t: "hit", a: t, b: e, width: 12 });
function ks(t, e, { w: n, selected: o }) {
  const i = t.style, r = e[0], l = Ul(r.y, n, i), s = bo("cut", mo(l, i.vertLabelsAlign ?? "middle"));
  return [
    He({ x: 0, y: r.y }, { x: n, y: r.y }),
    ...s.items,
    { t: "line", a: { x: 0, y: r.y }, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: R(i), clip: s.clip },
    ...l ? [X(l, i.textColor ?? i.color, i.bold, i.italic)] : [],
    // Horizontal line: the anchor sits at 90% of the pane width.
    ...o ? [{ t: "anchors", pts: [{ x: wn * n, y: r.y }], squares: ce.single }] : []
  ];
}
function Ms(t, e, { h: n, selected: o }) {
  var d;
  const i = t.style, r = e[0], l = i.vertLabelsAlign ?? "middle", s = i.horzLabelsAlign ?? "center", c = i.textOrientation === "horizontal", a = l === "top" ? n : l === "middle" ? n / 2 : 0, f = i.text ? K(c ? {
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
  }) : null, h = bo("cut", c ? f && ((d = i.text) != null && d.trim()) ? f.poly : null : mo(f, l));
  return [
    He({ x: r.x, y: 0 }, { x: r.x, y: n }),
    ...h.items,
    { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: n }, stroke: i.color, strokeWidth: i.width, dash: R(i), clip: h.clip },
    ...f ? [X(f, i.textColor ?? i.color, i.bold, i.italic)] : [],
    // Vertical line: the anchor sits at 90% of the pane height.
    ...o ? [{ t: "anchors", pts: [{ x: r.x, y: wn * n }], squares: ce.single }] : []
  ];
}
function vs(t, e, { w: n, h: o, selected: i }) {
  const r = t.style, l = e[0], s = R(r);
  return [
    He({ x: 0, y: l.y }, { x: n, y: l.y }),
    He({ x: l.x, y: 0 }, { x: l.x, y: o }),
    { t: "line", a: { x: 0, y: l.y }, b: { x: n, y: l.y }, stroke: r.color, strokeWidth: r.width, dash: s },
    { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: o }, stroke: r.color, strokeWidth: r.width, dash: s },
    ...i ? [{ t: "anchors", pts: [l] }] : []
  ];
}
function Ls(t, e, { w: n, selected: o }) {
  const i = t.style, r = e[0], l = Vl(r, n, i), s = bo("cut", mo(l, i.vertLabelsAlign ?? "top"));
  return [
    He(r, { x: n, y: r.y }),
    ...s.items,
    { t: "line", a: r, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: R(i), clip: s.clip },
    ...l ? [X(l, i.textColor ?? i.color, i.bold, i.italic)] : [],
    ...o ? [{ t: "anchors", pts: [r] }] : []
  ];
}
const Qe = (t, e, n) => B([t], e) ?? (n ? { hit: "body" } : null), Oe = {
  "horizontal-line": {
    spec: { kind: "horizontal-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + H", defaults: { width: 2, textColor: "#2962ff", showPriceLabels: !0 } },
    scene: ks,
    hit: (t, [e], n, { w: o }) => Qe({ x: wn * o, y: e.y }, n, Math.abs(n.y - e.y) <= O(t.style))
  },
  "horizontal-ray": {
    spec: { kind: "horizontal-ray", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + J", defaults: { width: 2, showPriceLabels: !0 } },
    scene: Ls,
    // Only from the anchor to the right, where the ray is.
    hit: (t, [e], n) => Qe(e, n, n.x >= e.x - Bt() && Math.abs(n.y - e.y) <= O(t.style))
  },
  "vertical-line": {
    spec: { kind: "vertical-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + V", defaults: { width: 2, textColor: "#2962ff", showTime: !0, extendLine: !0 } },
    scene: Ms,
    hit: (t, [e], n, { h: o }) => Qe({ x: e.x, y: wn * o }, n, Math.abs(n.x - e.x) <= O(t.style))
  },
  "cross-line": {
    spec: { kind: "cross-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + C", defaults: { width: 2, textColor: "#ffffff", showPriceLabels: !0, showTime: !0 } },
    scene: vs,
    hit: (t, [e], n) => Qe(e, n, Math.min(Math.abs(n.y - e.y), Math.abs(n.x - e.x)) <= O(t.style))
  }
};
function sr(t, e, n) {
  const [o, i] = e;
  if (!t.text || !o || !i) return null;
  const r = t.style, l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y), f = !!r.extendLeft, h = !!r.extendRight, d = (l <= n || f) && (s >= 0 || h), u = r.fontSize ?? 14, p = u / 3, y = r.horzLabelsAlign ?? "center", x = r.vertLabelsAlign ?? "middle", g = x === "middle", b = g ? p : 0, w = {
    x: y === "left" ? f ? d ? 0 : s : l : y === "right" ? h ? d ? n : l : s : ((f && d ? 0 : l) + (h && d ? n : s)) / 2,
    y: g ? (c + a) / 2 : x === "top" ? a : c,
    text: t.text,
    fs: u,
    bold: r.bold,
    italic: r.italic,
    vert: x,
    horz: y,
    padV: p,
    padH: b,
    wrapWidth: g ? (h ? n : s) - (f ? 0 : l) - 2 * b : void 0,
    maxHeight: g ? a - c : void 0
  }, k = K(w);
  if (y === "left" && f || y === "right" && h) {
    const v = f ? 0 : Math.max(l, 0), L = (h ? n : Math.min(s, n)) - v - k.box.width;
    if (L < 0) return K({ ...w, offsetX: L });
  }
  return k;
}
function cr(t, e) {
  const [n, o, i] = t, r = o.x - n.x, l = o.y - n.y, s = Math.hypot(r, l) || 1, c = l / s, a = -r / s;
  if (e) {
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
const As = 0.06;
function En(t, e) {
  const n = Ue(t);
  return e && n.fillOpacity > 0 ? { fill: n.fill, fillOpacity: Math.min(1, n.fillOpacity + As) } : n;
}
function ar(t, e, n, o) {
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
function Ts(t, e) {
  if (t.length < 2) return [];
  const n = [];
  return e.leftEnd === 1 && n.push(...yn(t[1], t[0], e)), e.rightEnd === 1 && n.push(...yn(t[t.length - 2], t[t.length - 1], e)), n;
}
const Vn = (t) => t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" "), gt = (t, e, n) => t ? [n ? { t: "anchors", pts: e, squares: n } : { t: "anchors", pts: e }] : [];
function Ss(t, e, n, o, i, r) {
  const [l, s] = e, c = i.extendLeft ? -i.width : Math.min(l.x, s.x), a = i.extendRight ? o + i.width : Math.max(l.x, s.x), f = Math.min(l.y, s.y), h = Math.max(l.y, s.y), d = En(i, r), u = sr(t, e, o), p = i.rectMiddleLine, y = [{
    t: "rect",
    x: c,
    y: f,
    w: a - c,
    h: h - f,
    fill: d.fill,
    fillOpacity: d.fillOpacity,
    stroke: i.color,
    strokeWidth: i.width,
    dash: R(i)
  }];
  if (p != null && p.visible) {
    const x = u && (i.vertLabelsAlign ?? "middle") === "middle" && Ve(u.lines) ? u.poly : null, g = x && x.length ? "mid" : void 0;
    g && y.push({ t: "clip", name: g, polys: [x] });
    const b = Math.floor((f + h) / 2);
    y.push({
      t: "line",
      a: { x: c, y: b },
      b: { x: a, y: b },
      stroke: p.color,
      strokeWidth: p.width,
      dash: R({ ...i, lineStyle: p.style, width: p.width }),
      cap: "butt",
      clip: g,
      inert: !0
    });
  }
  return u && y.push(X(u, i.textColor ?? i.color, i.bold, i.italic)), y.push(...gt(n, [...dt(l, s), ...Bi(l, s)], ce.rectangle)), y;
}
function Cs(t, e, n, o) {
  const i = t.fmt === 2, r = cr(e, i), l = Ue(o), s = i ? [e[0], e[1], ...r] : e;
  return [
    { t: "polygon", pts: r, fill: l.fill, fillOpacity: l.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: R(o), join: "round" },
    ...gt(n, s)
  ];
}
function Ps(t, e, n, o, i) {
  const [r, l] = e, s = Math.hypot(l.x - r.x, l.y - r.y), c = En(o, i);
  return [
    { t: "circle", cx: r.x, cy: r.y, r: Math.max(0, s), fill: c.fill, fillOpacity: c.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: R(o) },
    ...ar(t, r.x, r.y, o),
    ...gt(n, e)
  ];
}
function Bs(t, e, n, o, i) {
  const [r, l, s] = e, c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), d = -Math.sin(h), u = Math.cos(h), p = Math.max(1, Math.abs((s.x - c) * d + (s.y - a) * u)), y = h * 180 / Math.PI, x = En(o, i);
  return [
    {
      t: "group",
      transform: `rotate(${y} ${c} ${a})`,
      items: [
        { t: "ellipse", cx: c, cy: a, rx: f, ry: p, fill: "transparent", stroke: "transparent", strokeWidth: 12 },
        { t: "ellipse", cx: c, cy: a, rx: f, ry: p, fill: x.fill, fillOpacity: x.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: R(o) }
      ]
    },
    ...ar(t, c, a, o),
    ...gt(n, e)
  ];
}
function Es(t, e, n, o) {
  const i = En(n, o);
  return [
    { t: "polygon", pts: t, fill: i.fill, fillOpacity: i.fillOpacity, stroke: n.color, strokeWidth: n.width, dash: R(n), join: "round" },
    ...gt(e, t)
  ];
}
function Is(t, e, n) {
  const [o, i] = t, r = R(n), l = t.length === 3 ? Pi(o, i, t[2]) : null;
  if (!l)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" }, ...gt(e, t)];
  const s = Vn(l), c = Ue(n);
  return [
    // fill closes back to the chord start; only the arc itself is stroked
    { t: "path", d: `${s} Z`, fill: c.fill, fillOpacity: c.fillOpacity, stroke: "none" },
    { t: "path", d: s, fill: "none", stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" },
    ...gt(e, t)
  ];
}
function fr(t, e, n, o, i, r) {
  const l = [];
  if (n.fillBackground) {
    const s = Ue(n);
    l.push({ t: "path", d: Vn(i) + " Z", fill: s.fill, fillOpacity: s.fillOpacity, stroke: "none" });
  }
  if (l.push({ t: "path", d: Vn(o), fill: "none", stroke: n.color, strokeWidth: n.width, dash: R(n), cap: "round" }), l.push(...Ts(i, n)), e) {
    for (const [s, c] of r) l.push({ t: "line", a: s, b: c, stroke: n.color, strokeOpacity: 0.3, dash: "3 3" });
    l.push({ t: "anchors", pts: t });
  }
  return l;
}
function $s(t, e, n) {
  const o = t.length >= 3 ? t : [t[0], { x: (t[0].x + t[1].x) / 2, y: (t[0].y + t[1].y) / 2 }, t[1]], [i, r, l] = o, s = Nn(o, !!n.extendLeft, !!n.extendRight), c = n.extendLeft || n.extendRight ? Nn(o) : s;
  return fr(t, e, n, s, c, [[i, r], [l, r]]);
}
function Rs(t, e, n) {
  const o = t.length >= 4 ? t : [
    t[0],
    { x: t[0].x + (t[1].x - t[0].x) / 3, y: t[0].y + (t[1].y - t[0].y) / 3 },
    { x: t[0].x + (t[1].x - t[0].x) * 2 / 3, y: t[0].y + (t[1].y - t[0].y) * 2 / 3 },
    t[1]
  ], [i, r, l, s] = o, c = Hn(o, !!n.extendLeft, !!n.extendRight), a = n.extendLeft || n.extendRight ? Hn(o) : c;
  return fr(t, e, n, c, a, [[i, r], [s, l]]);
}
function zs(t, e, n) {
  const [o, i, r] = t, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (!r || l < 1e-6)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width }, ...gt(e, t)];
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = [];
  for (let u = 0; u <= 32; u++) {
    const p = s + f * u / 32;
    h.push({ x: o.x + Math.cos(p) * l, y: o.y + Math.sin(p) * l });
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
    ...gt(e, t)
  ];
}
function Ds(t, e, n, o, i) {
  const [r, l] = t, s = l.x - r.x, c = R(i), a = [{ t: "line", a: r, b: l, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  if (Math.abs(s) >= 2)
    for (let f = r.x; s > 0 ? f <= n + 2 : f >= -2; f += s)
      a.push({ t: "line", a: { x: f, y: 0 }, b: { x: f, y: o }, stroke: i.color, strokeWidth: i.width, dash: c });
  return a.push(...gt(e, t)), a;
}
function Os(t, e, n, o) {
  const i = Ci(t[0], t[1], n), r = [];
  return i.length >= 2 && r.push({ t: "polyline", pts: i, fill: "none", stroke: o.color, strokeWidth: o.width, dash: R(o) }), r.push(...gt(e, t)), r;
}
function Ws(t, e, n, o) {
  const [i, r] = t, l = Math.abs(r.x - i.x), s = l / 2, c = R(o), a = Ue(o), f = i.y, h = [];
  if (l >= 2) {
    const d = Math.min(i.x, r.x), u = Math.floor(-d / l) - 1, p = Math.ceil((n - d) / l) + 1;
    for (let y = u; y <= p; y++) {
      const x = d + y * l;
      a.fillOpacity > 0 && h.push({ t: "path", d: `M ${x} ${f} A ${s} ${s} 0 0 1 ${x + l} ${f} Z`, fill: a.fill, fillOpacity: a.fillOpacity, stroke: "none", inert: !0 }), h.push({ t: "path", d: `M ${x} ${f} A ${s} ${s} 0 0 1 ${x + l} ${f}`, fill: "none", stroke: o.color, strokeWidth: o.width, dash: c });
    }
  }
  return h.push(...gt(e, t)), h;
}
function Fs(t, e, n, o, i) {
  var x;
  const r = $i(e, n, !0);
  if ((r == null ? void 0 : r.hit) === "handle") return r;
  const l = t.style, [s, c] = e, a = l.width ?? 1, f = l.extendLeft ? -a : Math.min(s.x, c.x), h = l.extendRight ? o + a : Math.max(s.x, c.x), d = Math.min(s.y, c.y), u = Math.max(s.y, c.y);
  if (Tn(n, [{ x: f, y: d }, { x: h, y: d }, { x: h, y: u }, { x: f, y: u }], i)) return { hit: "body" };
  const y = (x = sr(t, e, o)) == null ? void 0 : x.box;
  return y && St(n, y) ? { hit: "body" } : st(t) && n.x >= f && n.x <= h && n.y >= d && n.y <= u ? Z() : null;
}
function _s(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l] = e, s = Math.hypot(l.x - r.x, l.y - r.y), c = Math.hypot(n.x - r.x, n.y - r.y);
  return Math.abs(c - s) <= o ? { hit: "body" } : c < s && st(t) ? Z() : null;
}
function Ns(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l, s] = e;
  if (!s) return null;
  const c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), d = -Math.sin(h), u = Math.cos(h), p = Math.max(1, Math.abs((s.x - c) * d + (s.y - a) * u)), y = n.x - c, x = n.y - a, g = y * Math.cos(-h) - x * Math.sin(-h), b = y * Math.sin(-h) + x * Math.cos(-h);
  return (g / (f + o)) ** 2 + (b / (p + o)) ** 2 > 1 ? null : f > o && p > o && (g / (f - o)) ** 2 + (b / (p - o)) ** 2 < 1 ? st(t) ? Z() : null : { hit: "body" };
}
function Hs(t, e, n, o) {
  const i = t.fmt === 2, r = cr(e, i), l = i ? [e[0], e[1], ...r] : e, s = B(l, n);
  return s || (Tn(n, r, o) ? { hit: "body" } : st(t) && xe(n.x, n.y, r) ? Z() : null);
}
function Ys(t, e, n, o) {
  const i = B(e, n);
  return i || (Tn(n, e, o) ? { hit: "body" } : st(t) && e.length >= 3 && xe(n.x, n.y, e) ? Z() : null);
}
function Us(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l, s] = e;
  if (!s) return Y(n.x, n.y, r, l) <= o ? { hit: "body" } : null;
  const c = Math.hypot(l.x - r.x, l.y - r.y);
  if (c < 1e-6) return null;
  const a = Math.atan2(l.y - r.y, l.x - r.x), f = Math.atan2(s.y - r.y, s.x - r.x), h = { x: r.x + Math.cos(f) * c, y: r.y + Math.sin(f) * c };
  if (Y(n.x, n.y, r, l) <= o || Y(n.x, n.y, r, h) <= o) return { hit: "body" };
  let d = f - a;
  for (; d > Math.PI; ) d -= 2 * Math.PI;
  for (; d < -Math.PI; ) d += 2 * Math.PI;
  const u = Math.hypot(n.x - r.x, n.y - r.y);
  let p = Math.atan2(n.y - r.y, n.x - r.x) - a;
  for (; p > Math.PI; ) p -= 2 * Math.PI;
  for (; p < -Math.PI; ) p += 2 * Math.PI;
  return (d >= 0 ? p >= -0.05 && p <= d + 0.05 : p <= 0.05 && p >= d - 0.05) ? Math.abs(u - c) <= o ? { hit: "body" } : u < c && st(t) ? Z() : null : null;
}
function Vs(t, e, n, o) {
  const i = B(t, e);
  if (i) return i;
  const [r, l] = t, s = l.x - r.x;
  if (Math.abs(s) < 1e-3) return null;
  for (let c = r.x; s > 0 ? c <= n + o : c >= -o; c += s)
    if (Math.abs(e.x - c) <= o) return { hit: "body" };
  return Y(e.x, e.y, r, l) <= o ? { hit: "body" } : null;
}
function Gs(t, e, n, o) {
  const i = B(t, e);
  if (i) return i;
  const [r, l] = t, s = Math.abs(l.x - r.x);
  if (s < 1e-3) return null;
  const c = r.y;
  if (e.y - c > o) return null;
  const a = s / 2, f = Math.min(r.x, l.x), h = Math.floor(-f / s) - 1, d = Math.ceil((n - f) / s) + 1;
  for (let u = h; u <= d; u++) {
    const p = f + u * s + a, y = Math.hypot(e.x - p, e.y - c);
    if (Math.abs(y - a) <= o) return { hit: "body" };
  }
  return null;
}
const ut = {
  rectangle: {
    spec: { kind: "rectangle", pointCount: 2, preview: "rect", isBbox: !0, hotkey: "Alt + Shift + R", defaults: { color: "#9c27b0", width: 2, fillBackground: !0, backgroundColor: "#9c27b0", transparency: 50, rectMiddleLine: { visible: !1, color: "#9c27b0", width: 1, style: "dashed" } } },
    scene: (t, e, { w: n, selected: o, hovered: i }) => Ss(t, e, o, n, t.style, i),
    hit: (t, e, n, { w: o, coords: i, selected: r }) => Qt(Fs(t, e, n, (i == null ? void 0 : i.timeAxis().width) || o, O(t.style)), r)
  },
  "rotated-rectangle": {
    spec: { kind: "rotated-rectangle", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#4caf50", width: 2, fillBackground: !0, backgroundColor: "#4caf50", transparency: 50 } },
    scene: (t, e, { selected: n }) => Cs(t, e, n, t.style),
    hit: (t, e, n) => Hs(t, e, n, O(t.style))
  },
  circle: {
    spec: { kind: "circle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#ff9800", fillBackground: !0, backgroundColor: "#ff9800", transparency: 80 } },
    scene: (t, e, { selected: n, hovered: o }) => Ps(t, e, n, t.style, o),
    hit: (t, e, n, { selected: o }) => Qt(_s(t, e, n, O(t.style)), o)
  },
  ellipse: {
    spec: { kind: "ellipse", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#f23645", fillBackground: !0, backgroundColor: "#f23645", transparency: 50 } },
    scene: (t, e, { selected: n, hovered: o }) => Bs(t, e, n, t.style, o),
    hit: (t, e, n, { selected: o }) => Qt(Ns(t, e, n, O(t.style)), o)
  },
  triangle: {
    spec: { kind: "triangle", pointCount: 3, preview: "none", isBbox: !1, defaults: { width: 2, color: "#089981", fillBackground: !0, backgroundColor: "#089981", transparency: 80 } },
    scene: (t, e, { selected: n, hovered: o }) => Es(e, n, t.style, o),
    hit: (t, e, n) => Ys(t, e, n, O(t.style))
  },
  arc: {
    spec: { kind: "arc", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#e91e63", fillBackground: !0, backgroundColor: "#e91e63", transparency: 80 } },
    scene: (t, e, { selected: n }) => Is(e, n, t.style),
    hit: (t, e, n) => ze((e.length === 3 ? Pi(e[0], e[1], e[2]) : null) ?? [e[0], e[1]], e, n, O(t.style))
  },
  curve: {
    spec: { kind: "curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fillBackground: !1, backgroundColor: "#2962ff", transparency: 50 } },
    scene: (t, e, { selected: n }) => $s(e, n, t.style),
    hit: (t, e, n) => ze(Nn(e, !!t.style.extendLeft, !!t.style.extendRight), e, n, O(t.style))
  },
  "double-curve": {
    spec: { kind: "double-curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#673ab7", width: 2, fillBackground: !1, backgroundColor: "#673ab7", transparency: 80 } },
    scene: (t, e, { selected: n }) => Rs(e, n, t.style),
    hit: (t, e, n) => ze(Hn(e, !!t.style.extendLeft, !!t.style.extendRight), e, n, O(t.style))
  },
  sector: {
    spec: { kind: "sector", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#9c9c9c", width: 2, fillBackground: !0, transparency: 80, sectorColor1: "#2962ff", sectorColor2: "#9c27b0" } },
    scene: (t, e, { selected: n }) => zs(e, n, t.style),
    hit: (t, e, n) => Us(t, e, n, O(t.style))
  },
  "cyclic-lines": {
    spec: { kind: "cyclic-lines", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#80ccdb", width: 2 } },
    scene: (t, e, { w: n, h: o, selected: i }) => Ds(e, i, n, o, t.style),
    hit: (t, e, n, { w: o }) => Vs(e, n, o, O(t.style))
  },
  "sine-line": {
    spec: { kind: "sine-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2 } },
    scene: (t, e, { w: n, selected: o }) => Os(e, o, n, t.style),
    hit: (t, e, n, { w: o }) => ze(Ci(e[0], e[1], o), e, n, O(t.style))
  },
  "time-cycles": {
    spec: { kind: "time-cycles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2, fillBackground: !0, backgroundColor: "#6aa84f", transparency: 50 } },
    scene: (t, e, { w: n, selected: o }) => Ws(e, o, n, t.style),
    hit: (t, e, n, { w: o }) => Gs(e, n, o, O(t.style))
  }
}, In = {
  // 1-point
  "horizontal-line": Oe["horizontal-line"].spec,
  "horizontal-ray": Oe["horizontal-ray"].spec,
  "vertical-line": Oe["vertical-line"].spec,
  "cross-line": Oe["cross-line"].spec,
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
  "trend-line": Kt["trend-line"].spec,
  ray: Kt.ray.spec,
  "extended-line": Kt["extended-line"].spec,
  "info-line": Kt["info-line"].spec,
  "trend-angle": Kt["trend-angle"].spec,
  // Risk / reward factory style: lines #808080 1px, text white 12px,
  // stop #F23645 / target #089981 at 80 transparency, price labels on.
  "long-position": { kind: "long-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: Q, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "short-position": { kind: "short-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: Q, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "gann-fan": { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: oo, fillBackground: !0, transparency: 80 } },
  // Factory: price and time levels alike, all four label sides on, both
  // backgrounds on at 80, angles off (#9C9C9C).
  "gann-box": { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: !0, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: pn, vLevels: pn, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, fillBackground: !0, transparency: 80, fillVertBackground: !0, vertTransparency: 80, fans: { visible: !1, color: "#9C9C9C" }, reverse: !1 } },
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": kt["fib-time-zone"].spec,
  "fib-circles": kt["fib-circles"].spec,
  "fib-speed-resistance-fan": kt["fib-speed-resistance-fan"].spec,
  "fib-speed-resistance-arcs": kt["fib-speed-resistance-arcs"].spec,
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": kt["fib-spiral"].spec,
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": kt["trend-based-fib-time"].spec,
  "gann-square-fixed": { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: hn, gannFans: un, gannArcs: dn, fillBackground: !0, transparency: 80, reverse: !1 } },
  "gann-square": { kind: "gann-square", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: hn, gannFans: un, gannArcs: dn, fillBackground: !0, transparency: 80, reverse: !1, showLabels: !0, labelFontSize: 12 } },
  sector: ut.sector.spec,
  "fib-wedge": kt["fib-wedge"].spec,
  pitchfan: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Rl, fillBackground: !0, transparency: 80 } },
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": ut["cyclic-lines"].spec,
  "sine-line": ut["sine-line"].spec,
  "time-cycles": ut["time-cycles"].spec,
  "fib-retracement": kt["fib-retracement"].spec,
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: Kt.arrow.spec,
  rectangle: ut.rectangle.spec,
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: ut.circle.spec,
  ellipse: ut.ellipse.spec,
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
  triangle: ut.triangle.spec,
  "parallel-channel": ln["parallel-channel"].spec,
  pitchfork: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Rt, fillBackground: !0, transparency: 80 } },
  "trend-based-fib-extension": kt["trend-based-fib-extension"].spec,
  "disjoint-channel": ln["disjoint-channel"].spec,
  "flat-top-bottom": ln["flat-top-bottom"].spec,
  "schiff-pitchfork": { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Rt, fillBackground: !0, transparency: 80 } },
  "modified-schiff-pitchfork": { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Rt, fillBackground: !0, transparency: 80 } },
  "inside-pitchfork": { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Rt, fillBackground: !0, transparency: 80 } },
  "fib-channel": kt["fib-channel"].spec,
  "rotated-rectangle": ut["rotated-rectangle"].spec,
  // Bezier factory: fill off by default, blue back @ 50.
  curve: ut.curve.spec,
  // Model: p0/p1 = chord ends, p2 = bulge; a 60° circular cap scaled to the
  // bulge height, filled to the chord (factory: pink #e91e63, fill at
  // transparency 80).
  arc: ut.arc.spec,
  // 4-point
  "double-curve": ut["double-curve"].spec,
  // N-point pattern / Elliott family (labeled polylines/polygons).
  // Factories: abcd teal green + white labels; xabcd / cypher blue line +
  // background @ transparency 85, white labels.
  "abcd-pattern": { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: J, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "xabcd-pattern": { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "cypher-pattern": { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: S, width: 2, textColor: "#ffffff", backgroundColor: S, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "head-and-shoulders": { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: J, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: J, transparency: 85 } },
  "triangle-pattern": { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: rn, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: rn, transparency: 85 } },
  "three-drives-pattern": { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: rn, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "elliott-impulse": { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-correction": { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-triangle": { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: rt, width: 2 } },
  "elliott-double-combo": { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  "elliott-triple-combo": { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: { kind: "polyline", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { color: ot, width: 2, fillBackground: !0, transparency: 80 } },
  // Path factory: width 2, no left end, arrow right end.
  path: { kind: "path", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
  // cyan at transparency 80), no line ends.
  brush: { kind: "brush", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: ot, width: 2, fillBackground: !1, backgroundColor: ot, transparency: 80, leftEnd: 0, rightEnd: 0 } },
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
  "regression-trend": { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: !1, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: !0, useLowerDeviation: !0, regressionSource: "close", showPearsons: !0, fillBackground: !0, transparency: 70, regressionLines: Ti } },
  // fillBackground defined (off) so the Settings Background checkbox shows —
  // the renderer's band-interior fill gates on it.
  // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
  // transparency 95 between the upper and lower band #1, on.
  "anchored-vwap": { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: co, fillBackground: !0, backgroundColor: "#4caf50", transparency: 95 } },
  "fixed-range-volume-profile": { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: !0 },
  "anchored-volume-profile": { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: !1 }
}, Xs = new Set(Object.keys(In));
function Gn(t) {
  if (t && Xs.has(t))
    return In[t];
}
function ye(t) {
  const e = { ...no, ...In[t].defaults, ...hr(t) };
  return e.levels && (e.levels = e.levels.map((n) => ({ ...n }))), e;
}
function $h(t) {
  const e = { ...no, ...In[t].defaults };
  return e.levels && (e.levels = e.levels.map((n) => ({ ...n }))), e;
}
let hr = () => {
};
function Rh(t) {
  hr = t;
}
const js = { ...Kt, ...Oe, ...ut, ...ln, ...kt }, ur = (t) => js[t];
function qs(t, e) {
  const n = t[0];
  return Math.hypot(n.x - e.x, n.y - e.y) <= Bt() ? { hit: "handle", handleIndex: 0 } : Math.abs(e.x - n.x) <= Do + _() && Math.abs(e.y - n.y) <= Do + _() ? { hit: "body" } : null;
}
const Zs = [
  { font: 11, circle: 14, bold: !0 },
  { font: 16, circle: 22, bold: !1 },
  { font: 18, circle: 22, bold: !1 },
  { font: 20, circle: 28, bold: !1 },
  { font: 24, circle: 36, bold: !0 }
], Ks = {
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, Yo = ["0", "i", "ii", "iii", "iv", "v"];
function Qs(t, e) {
  const n = Ks[t] ?? [];
  return t === "elliott-impulse" ? e === 1 ? Yo : e === 3 ? Yo.map((o) => o.toUpperCase()) : n : e % 2 === 1 ? n.map((o) => o.toLowerCase()) : n;
}
function dr(t, e, n) {
  const i = 14 - Math.max(0, Math.min(14, Math.round(t.style.elliottDegree ?? El))), r = Math.floor(i / 3), l = ["", "brackets", "circle"][i % 3], s = Zs[r], c = Qs(t.kind, r), a = 10 + s.circle / 2, f = e.length > 2 ? Math.sign(e[2].y - e[1].y) : 1, h = [];
  return e.forEach((d, u) => {
    if (u === 0 && !n) return;
    const p = u % 2 === 0 ? f : -f, y = c[u] ?? String(u);
    h.push({
      index: u,
      text: l === "brackets" ? `(${y})` : y,
      cx: d.x,
      cy: d.y + (p === 1 ? a : -a),
      radius: s.circle / 2,
      font: s.font,
      bold: s.bold,
      deco: l
    });
  }), h;
}
const Js = [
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
function sn(t, e) {
  var o;
  return ((o = t.positionStats) == null ? void 0 : o[e]) ?? Js.find((i) => i[0] === e)[2];
}
function Je(t, e) {
  return Wi(t, e);
}
function tc(t, e) {
  return Oi(t, e);
}
function Uo(t, e, n, o, i, r, l, s, c) {
  const a = (x) => sn(t, e + x), f = !!t.compactStats, h = Je(n, r), d = o !== 0 ? 100 * n / o : 0, u = Le(o !== 0 ? Math.round(100 * 1e3 * n / o) / 1e3 : 0, 3, !1), p = Math.round(n / i);
  let y = "";
  return a("PriceOffset") && (y += f ? h : `${e === "tp" ? "Target" : "Stop"}: ${h}`), a("PercentOffset") && (y += y !== "" ? ` (${u})` : u), a("TickOffset") && (y += (y !== "" ? " " : "") + Je(p, 0)), a("Amount") && (y += f ? (y !== "" ? " " : "") + nt(l) : (y !== "" ? ", " : "") + `Amount: ${nt(l)}`), a("PL") && (y += f ? (y !== "" ? " " : "") + Je(s, r) : (y !== "" ? ", " : "") + `PnL: ${Je(s, r)}`), y && G(c, {
    id: e === "tp" ? "position-target" : "position-stop",
    text: y,
    distance: n,
    percent: d,
    ticks: p,
    amount: l,
    pnl: s,
    digits: r
  });
}
function ec(t, e, n, o, i, r, l) {
  const s = !!t.compactStats, c = e != null ? tc(e, r) : null;
  let a = "";
  return sn(t, "openClosePL") && c && (a += s ? c : `${n ? "Closed" : "Open"} PnL: ${c}`), sn(t, "qty") && (a += (a !== "" ? s ? " ~ " : ", " : "") + (s ? nt(o) : `Qty: ${nt(o)}`)), sn(t, "riskRewardRatio") && (a += (a !== "" ? `
` : "") + (s ? nt(i) : `Risk/reward ratio: ${nt(i)}`)), a && G(l, {
    id: "position-middle",
    text: a,
    pnl: e,
    closed: n,
    qty: o,
    ratio: i
  });
}
const Fe = { accountSize: 1e3, risk: 25, leverage: 1e4 };
function pr(t, e) {
  const n = t.points[0], o = t.points[1], i = n && o ? Math.abs(o.price - n.price) : 0;
  return {
    stop: t.style.stopLevel ?? (i || e * 100),
    profit: t.style.profitLevel ?? (i || e * 100)
  };
}
function nc(t) {
  const e = t.accountSize ?? Fe.accountSize;
  return t.riskDisplayMode === "money" ? Math.min(t.riskAmount ?? e * (t.riskPercent ?? Fe.risk) / 100, e) : (t.riskPercent ?? Fe.risk) / 100 * e;
}
function oc(t, e) {
  if (!e || e === "default") return Math.floor(t);
  const n = Math.pow(10, parseInt(e, 10));
  return Math.round(t * n) / n;
}
function ic(t, e, n) {
  const o = t.accountSize ?? Fe.accountSize, i = t.leverage ?? Fe.leverage, r = n > 0 ? nc(t) / n : 1 / 0, l = e > 0 ? i * o / e : 1 / 0, s = Math.min(r, l), c = Number.isFinite(s) ? s : 0, a = t.lotSize && t.lotSize > 0 ? t.lotSize : 1;
  return { qty: c, shown: oc(c / a, t.qtyPrecision) };
}
function Lo(t, e, n) {
  if (t.kind !== "long-position" && t.kind !== "short-position") return null;
  const [o, i] = e, r = t.points[0].price, { stop: l, profit: s } = pr(t, (n == null ? void 0 : n.pipSize()) ?? 0.01), c = t.kind === "long-position" ? 1 : -1, a = (n == null ? void 0 : n.priceToY(r + c * s)) ?? o.y - 40, f = (n == null ? void 0 : n.priceToY(r - c * l)) ?? o.y + 40;
  return a == null || f == null ? null : {
    anchors: [o, { x: i.x, y: o.y }, { x: o.x, y: f }, { x: o.x, y: a }],
    yStop: f,
    yTarget: a,
    stop: l,
    profit: s
  };
}
function rc(t, e, n, o, i) {
  if (!i || t.points.length < 2) return null;
  const r = i.bars();
  if (r.length === 0) return null;
  const l = r.length - 1, s = i.timeToBarIndex(t.points[0].time), c = t.points[1];
  if (!c) return null;
  const a = i.timeToBarIndex(c.time);
  if (s == null || a == null || a < 0) return null;
  const f = t.points[0].price, h = Math.min(l, a - 1);
  let d = null;
  for (let x = Math.max(s, 0); x <= h; x++)
    if (r[x].high >= f && r[x].low <= f) {
      d = x;
      break;
    }
  let u = null, p = null;
  if (d != null)
    for (let x = d; x <= h; x++) {
      const g = r[x];
      if (e === "long" ? g.low <= n ? p = n : g.high >= o && (p = o) : g.high >= n ? p = n : g.low <= o && (p = o), p != null) {
        u = x;
        break;
      }
    }
  if (u != null && p != null)
    return { entryIndex: d, closeIndex: u, closed: !0, closePrice: p, barIndex: Math.min(l, u) };
  const y = Math.min(l, a);
  return { entryIndex: d, closeIndex: null, closed: !1, closePrice: r[y].close, barIndex: y };
}
function xr(t, e) {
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
function yr(t, e) {
  return e.map((n, o) => ({ l: n, t: o / 5 })).filter((n) => n.l.visible).map(({ l: n, t: o }) => ({ color: n.color, width: n.width, x: t.start.x + o * t.dx, y: t.start.y + o * t.dy }));
}
function gr(t, e) {
  return e.filter((n) => n.visible).map((n) => {
    const o = n.x > n.y ? { x: t.end.x, y: t.start.y + n.y / n.x * t.dy } : { x: t.start.x + n.x / n.y * t.dx, y: t.end.y };
    return { color: n.color, width: n.width, from: t.start, to: o };
  });
}
function br(t, e) {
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
function lc(t, e, n) {
  const o = t.dx < 0 ? -1 : 1, i = t.dy < 0 ? -1 : 1, r = t.dx !== 0 ? Math.abs(t.dy / t.dx) : 1, l = o * i > 0 ? 1 : 0, { x: s, y: c } = t.start, a = `M ${s + o * e} ${c} A ${e} ${e * r} 0 0 ${l} ${s} ${c + i * e * r}`, f = n > 0 ? `L ${s} ${c + i * n * r} A ${n} ${n * r} 0 0 ${1 - l} ${s + o * n} ${c}` : `L ${s} ${c}`, h = `M ${s + o * n} ${c} L ${s + o * e} ${c} A ${e} ${e * r} 0 0 ${l} ${s} ${c + i * e * r} ${f} Z`;
  return { stroke: a, fill: h };
}
function mr(t) {
  return {
    left: Math.min(t.start.x, t.end.x),
    top: Math.min(t.start.y, t.end.y),
    right: Math.max(t.start.x, t.end.x),
    bottom: Math.max(t.start.y, t.end.y)
  };
}
function wr(t, e, n) {
  var w;
  const o = t.style, [i, r] = e, l = Math.min(i.x, r.x), s = Math.max(i.x, r.x), c = Math.min(i.y, r.y), a = Math.max(i.y, r.y), f = o.levels ?? pn, h = o.vLevels ?? pn, [d, u] = t.points, p = !!o.reverse, y = (k) => {
    const v = p ? u.price : d.price, M = p ? d.price - u.price : u.price - d.price;
    return (n == null ? void 0 : n.priceToY(v + k * M)) ?? (p ? r.y + k * (i.y - r.y) : i.y + k * (r.y - i.y));
  }, x = (n == null ? void 0 : n.timeToBarIndex(d.time)) ?? null, g = (n == null ? void 0 : n.timeToBarIndex(u.time)) ?? null, b = (k) => {
    if (n && x != null && g != null) {
      const v = p ? g : x, M = p ? x - g : g - x, L = n.barIndexToTime(Math.round(v + k * M)), A = L != null ? n.timeToX(L) : null;
      if (A != null) return A;
    }
    return p ? r.x + k * (i.x - r.x) : i.x + k * (r.x - i.x);
  }, m = [];
  if ((w = o.fans) != null && w.visible)
    for (let k = 0; k < f.length; k++) {
      const v = b(f[k].coeff);
      m.push([{ x: l, y: a }, { x: v, y: c }], [{ x: s, y: a }, { x: v, y: c }], [{ x: l, y: c }, { x: v, y: a }], [{ x: s, y: c }, { x: v, y: a }]);
      const M = h[k];
      if (!M) continue;
      const L = y(M.coeff);
      m.push([{ x: l, y: a }, { x: s, y: L }], [{ x: s, y: a }, { x: l, y: L }], [{ x: l, y: c }, { x: s, y: L }], [{ x: s, y: c }, { x: l, y: L }]);
    }
  return {
    left: l,
    right: s,
    top: c,
    bottom: a,
    h: f.filter((k) => k.visible).map((k) => ({ ...k, y: y(k.coeff) })),
    v: h.filter((k) => k.visible).map((k) => ({ ...k, x: b(k.coeff) })),
    fanLines: m
  };
}
function kr(t, e, n) {
  const o = e.x - t.x || 1, i = e.y - t.y;
  return { x: o * n, y: i };
}
function Mr(t, e) {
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
function pe(t, e, n) {
  if (e.x <= 0) return t;
  const o = (n - t.x) / e.x;
  return { x: n, y: t.y + e.y * o };
}
function vr(t, e, n, o) {
  const [i, r] = e, l = t.points[0];
  if (!i || !r || !l) return null;
  const s = Math.round(Math.atan2(r.y - i.y, r.x - i.x) * 180 / Math.PI), [c, a] = s >= -135 && s <= -45 ? ["center", "bottom"] : s > -45 && s < 45 ? ["left", "middle"] : s >= 45 && s <= 135 ? ["center", "top"] : ["right", "middle"], f = t.style, h = re(l.price, n), d = G(o, {
    id: "price",
    text: h,
    price: l.price,
    digits: n
  });
  return K({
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
function tn(t, e) {
  return Math.floor(t / e + 0.5 + 1e-7);
}
function Lr(t) {
  const e = new Array(t.length);
  let n = NaN, o = !0;
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    let l;
    r.close > r.open ? l = !0 : r.close < r.open ? l = !1 : r.close > n ? l = !0 : r.close < n ? l = !1 : l = o, e[i] = l, n = r.close, o = l;
  }
  return e;
}
function sc(t, e, n, o) {
  const i = Math.max(1, Math.round(o)), r = Math.max(0, e - t);
  if (n === "Ticks Per Row") {
    const l = Math.floor(t / i) * i;
    return { start: l, tpr: i, count: Math.max(1, Math.ceil((e - l) / i)) };
  }
  return { start: t, ...cc(r, i) };
}
function cc(t, e) {
  const n = (l) => Math.max(1, Math.ceil(t / l)), o = Math.max(1, Math.floor(t / e)), i = Math.max(1, Math.ceil(t / e)), r = Math.abs(n(o) - e) <= Math.abs(n(i) - e) ? o : i;
  return { tpr: r, count: n(r) };
}
function ac(t) {
  let e = 0;
  const n = (t.length - 1) / 2;
  for (let o = 1; o < t.length; o++)
    (t[o] > t[e] || t[o] === t[e] && Math.abs(o - n) <= Math.abs(e - n)) && (e = o);
  return e;
}
function fc(t, e, n) {
  let o = 0;
  for (const a of t) o += a;
  const i = o * Math.max(0, Math.min(100, n)) / 100;
  let r = e, l = e, s = t[e] ?? 0;
  const c = t.length;
  for (; r > 0 || l < c - 1; ) {
    const a = l < c - 1 ? t[l + 1] : -1, f = r > 0 ? t[r - 1] : -1;
    let h;
    a !== f ? h = a > f : h = l + 1 - e <= e - (r - 1);
    const d = h ? a : f;
    if (s + d > i) break;
    s += d, h ? l++ : r--;
  }
  return [r, l];
}
function Vo(t, e, n, o, i, r, l) {
  if (o < n) return null;
  let s = 1 / 0, c = -1 / 0;
  for (let b = n; b <= o; b++) {
    const m = tn(t[b].low, i), w = tn(t[b].high, i);
    m < s && (s = m), w > c && (c = w);
  }
  if (!Number.isFinite(s) || !Number.isFinite(c)) return null;
  let a, f, h;
  "fixedTpr" in r ? (f = Math.max(1, r.fixedTpr), a = Math.floor(s / f) * f, h = Math.max(1, Math.ceil((c - a) / f))) : { start: a, tpr: f, count: h } = sc(s, c, r.layout, r.rowSize);
  const d = new Array(h).fill(0), u = new Array(h).fill(0);
  for (let b = n; b <= o; b++) {
    const m = t[b], w = m.volume ?? 0;
    if (!(w > 0)) continue;
    const k = e[b] ? d : u, v = tn(m.low, i) - a, M = tn(m.high, i) - a;
    if (M <= v) {
      k[Math.min(h - 1, Math.max(0, Math.floor(v / f)))] += w;
      continue;
    }
    const L = M - v, A = Math.max(0, Math.floor(v / f)), C = Math.min(h - 1, Math.ceil(M / f) - 1);
    for (let T = A; T <= C; T++) {
      const E = Math.max(v, T * f), D = Math.min(M, (T + 1) * f);
      D > E && (k[T] += w * (D - E) / L);
    }
  }
  const p = d.map((b, m) => b + u[m]), y = ac(p), [x, g] = fc(p, y, l);
  return { lo: a * i, step: f * i, up: d, down: u, poc: y, vaLo: x, vaHi: g, boxLo: s * i, boxHi: c * i };
}
function hc(t) {
  return { poc: t.lo + (t.poc + 0.5) * t.step, vah: t.lo + (t.vaHi + 1) * t.step, val: t.lo + t.vaLo * t.step };
}
const uc = [["1", 60], ["5", 300], ["15", 900], ["30", 1800], ["60", 3600], ["240", 14400], ["1D", 86400]];
function dc(t, e) {
  if (e || t <= 300) return "1S";
  for (const [n, o] of uc) if (t / o < 5e3) return n;
  return "1D";
}
function Go(t, e) {
  let n = 0, o = t.length;
  for (; n < o; ) {
    const i = n + o >> 1;
    t[i].time < e ? n = i + 1 : o = i;
  }
  return n;
}
function $n(t, e, n) {
  const o = Math.min(e, n), i = Math.max(e, n);
  let r = 0, l = t.length;
  for (; r < l; ) {
    const c = r + l >> 1;
    (F(t[c].time) ?? -1 / 0) < o ? r = c + 1 : l = c;
  }
  let s = r;
  for (; s < t.length && (F(t[s].time) ?? 1 / 0) <= i; ) s++;
  return t.slice(r, s);
}
function pc(t) {
  const e = t.length;
  if (e < 2) return null;
  let n = 0, o = 0, i = 0, r = 0, l = 0;
  for (let u = 0; u < e; u++) {
    const p = t[u];
    n += u, o += p, i += u * u, r += u * p, l += p * p;
  }
  const s = e * i - n * n;
  if (Math.abs(s) < 1e-9) return null;
  const c = (e * r - n * o) / s, a = (o - c * n) / e;
  let f = 0;
  for (let u = 0; u < e; u++) {
    const p = t[u] - (a + c * u);
    f += p * p;
  }
  const h = e * l - o * o, d = h > 1e-12 ? (e * r - n * o) / Math.sqrt(s * h) : 0;
  return { m: c, b: a, sd: Math.sqrt(f / (e - 1)), r: d };
}
function xc(t, e) {
  const [n, o] = t;
  if (o.x <= n.x || e <= o.x) return t;
  const i = (e - n.x) / (o.x - n.x);
  return [n, { x: e, y: n.y + (o.y - n.y) * i }];
}
function Ar(t, e, n) {
  const o = t.points[1], i = F(t.points[0].time), r = o ? F(o.time) : null;
  if (!e || i == null || r == null) return null;
  const l = $n(e.bars(), i, r), s = t.style.regressionSource ?? "close", c = pc(l.map((L) => Tr(L, s)));
  if (!c) return null;
  const a = l.length, f = c.b, h = c.b + c.m * (a - 1);
  let d = -1 / 0, u = -1 / 0;
  for (let L = 0; L < a; L++) {
    const A = c.b + c.m * L;
    d = Math.max(d, l[L].high - A), u = Math.max(u, A - l[L].low);
  }
  const p = t.style.useUpperDeviation === !1 ? d : (t.style.upperDeviation ?? 2) * c.sd, y = t.style.useLowerDeviation === !1 ? -u : (t.style.lowerDeviation ?? -2) * c.sd, x = (L, A) => {
    const C = e.timeToX(L), T = e.priceToY(A);
    return C == null || T == null ? null : { x: C, y: T };
  }, g = x(l[0].time, f), b = x(l[a - 1].time, h);
  if (!g || !b) return null;
  const m = x(l[0].time, f + p), w = x(l[a - 1].time, h + p), k = x(l[0].time, f + y), v = x(l[a - 1].time, h + y), M = (L) => t.style.extendRight && n != null ? xc(L, n) : L;
  return {
    center: M([g, b]),
    upper: m && w ? M([m, w]) : null,
    lower: k && v ? M([k, v]) : null,
    pearsons: c.r,
    anchors: i <= r ? [g, b] : [b, g]
  };
}
function Tr(t, e) {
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
function Xn(t, e, n) {
  const o = n === "upper" ? t.vwapUpper : t.vwapLower, i = (t.levels ?? co)[e], r = Oo[e] ?? Oo[0];
  return (o == null ? void 0 : o[e]) ?? { ...r, color: (i == null ? void 0 : i.color) ?? r.color, width: (i == null ? void 0 : i.width) ?? r.width };
}
const Xo = /* @__PURE__ */ new WeakMap();
function Sr(t, e, n, o) {
  const i = e[e.length - 1], r = `${n}|${o}|${e.length}|${i ? `${F(i.time)}:${i.close}:${i.volume}` : ""}`;
  let l = Xo.get(e);
  l || (l = /* @__PURE__ */ new Map(), Xo.set(e, l));
  const s = l.get(t.id);
  if (s && s.key === r) return s.data;
  let c = 0, a = e.length;
  for (; c < a; ) {
    const g = c + a >> 1, b = F(e[g].time);
    b != null && b < n ? c = g + 1 : a = g;
  }
  const f = e.length - c, h = new Float64Array(Math.max(0, f)), d = new Float64Array(Math.max(0, f));
  let u = 0, p = 0, y = 0;
  for (let g = 0; g < f; g++) {
    const b = e[c + g], m = Tr(b, o), w = b.volume && b.volume > 0 ? b.volume : 1;
    u += m * w, p += m * m * w, y += w;
    const k = u / y;
    h[g] = k, d[g] = Math.sqrt(Math.max(0, p / y - k * k));
  }
  const x = { start: c, vwap: h, sd: d };
  return l.set(t.id, { key: r, data: x }), x;
}
function jo(t, e) {
  let n = 0, o = t.length;
  for (; n < o; ) {
    const i = n + o >> 1, r = F(t[i].time);
    r != null && r < e ? n = i + 1 : o = i;
  }
  return n;
}
function yc(t, e) {
  var n;
  return e ? ((n = gc(t, e.bars())) == null ? void 0 : n.vwap) ?? null : null;
}
function gc(t, e) {
  const n = t.points[0] ? F(t.points[0].time) : null;
  if (n == null || e.length === 0) return null;
  const o = Sr(t, e, n, t.style.vwapSource ?? "hlc3"), i = o.vwap.length - 1;
  return i >= 0 ? { vwap: o.vwap[i], sd: o.sd[i] } : null;
}
function Cr(t, e) {
  const n = F(t.points[0].time), o = { line: [], bands: [] };
  if (!e || n == null) return o;
  const i = t.style.vwapSource ?? "hlc3";
  o.bands = (t.style.levels ?? co).map((h, d) => ({ level: h, index: d, upper: [], lower: [] })).filter((h) => h.level.visible);
  const r = t.style.vwapBandsMode === "percent", l = e.bars();
  if (l.length === 0) return o;
  const s = Sr(t, l, n, i);
  let c = s.start, a = l.length;
  const f = e.visibleTimeRange();
  f && (c = Math.max(c, jo(l, f.from) - 1), a = Math.min(a, jo(l, f.to) + 2));
  for (let h = c; h < a; h++) {
    const d = h - s.start, u = l[h], p = s.vwap[d], y = e.timeToX(u.time), x = e.priceToY(p);
    if (!(y == null || x == null) && (o.line.push({ x: y, y: x }), o.bands.length > 0)) {
      const g = r ? p * 0.01 : s.sd[d];
      for (const b of o.bands) {
        const m = e.priceToY(p + b.level.coeff * g), w = e.priceToY(p - b.level.coeff * g);
        m != null && b.upper.push({ x: y, y: m }), w != null && b.lower.push({ x: y, y: w });
      }
    }
  }
  return o;
}
function Pr(t, e, n = 32) {
  const o = e.x - t.x, i = e.y - t.y;
  if (Math.abs(o) < 1 || Math.abs(i) < 1) return [t, e];
  const r = Math.abs(o), l = Math.abs(i), s = i < 0 ? Math.PI / 2 : -Math.PI / 2, c = o > 0 ? 0 : i < 0 ? Math.PI : -Math.PI, a = [];
  for (let f = 0; f <= n; f++) {
    const h = s + (c - s) * f / n;
    a.push({ x: t.x + r * Math.cos(h), y: e.y + l * Math.sin(h) });
  }
  return a;
}
function bc(t, e) {
  const n = t.points[1];
  if (!e || !n) return "waiting";
  const o = F(n.time);
  if (o == null) return "waiting";
  const i = e.bars();
  if (i.length === 0) return "waiting";
  const r = F(i[i.length - 1].time);
  if (r == null || o > r) return "waiting";
  let l = null, s = !1;
  for (let a = i.length - 1; a >= 0; a--) {
    const f = F(i[a].time);
    if (f != null && f <= o) {
      l = i[a], s = a === i.length - 1;
      break;
    }
  }
  return l ? (n.price > t.points[0].price ? l.high >= n.price : l.low <= n.price) ? "success" : s ? "waiting" : "failure" : "waiting";
}
const qo = /* @__PURE__ */ new WeakMap();
function mc(t) {
  let e = qo.get(t);
  return (!e || e.length !== t.length) && (e = Lr(t), qo.set(t, e)), e;
}
function Br(t, e, n, o = {}) {
  const i = $n(t, e, n);
  if (i.length === 0) return null;
  const r = Math.min(1, Math.max(0, o.vaShare ?? 0.7)) * 100, l = o.tick && o.tick > 0 ? o.tick : 0.01, s = { layout: o.rowsLayout === "ticks" ? "Ticks Per Row" : "Number Of Rows", rowSize: Math.max(1, Math.round(o.rows ?? 24)) }, c = F(i[0].time) ?? 0, a = F(i[i.length - 1].time) ?? c;
  let f = i, h = 0, d = i.length - 1;
  const u = o.lower;
  if (u) {
    const m = u.barEnd(a), w = u.bars(dc(m - c, u.seconds), c);
    if (w && w.length) {
      const k = w, v = Go(k, c), M = Go(k, m) - 1;
      M >= v && (f = w, h = v, d = M);
    }
  }
  const p = f === i ? Lr(i) : mc(f), y = Vo(f, p, h, d, l, s, r);
  if (!y) return null;
  let x = null;
  if (o.developing) {
    x = [];
    let m = h;
    for (let w = 0; w < i.length; w++) {
      const k = w + 1 < i.length ? F(i[w + 1].time) ?? 1 / 0 : 1 / 0;
      for (; m + 1 <= d && (F(f[m + 1].time) ?? 0) < k; ) m++;
      if ((F(f[h].time) ?? 0) >= k) continue;
      const v = m === d ? y : Vo(f, p, h, m, l, s, r);
      if (!v) continue;
      const M = hc(v);
      x.push({ time: i[w].time, poc: M.poc, vah: M.vah, val: M.val });
    }
  }
  const g = y.up.map((m, w) => ({ up: m, down: y.down[w] })), b = g.map((m) => m.up + m.down);
  return {
    lo: y.lo,
    hi: y.lo + g.length * y.step,
    step: y.step,
    rows: g,
    poc: y.poc,
    vaFrom: y.vaLo,
    vaTo: y.vaHi,
    maxTotal: Math.max(...b),
    maxDelta: Math.max(...g.map((m) => Math.abs(m.up - m.down))),
    lastTime: i[i.length - 1].time,
    developing: x
  };
}
function Er(t, e) {
  const n = ho(t.kind, t.style);
  return {
    rowsLayout: n.rowsLayout,
    rows: n.rows,
    tick: e.pipSize(),
    vaShare: n.vaVolume / 100,
    developing: n.developingPoc.visible || n.developingVah.visible || n.developingVal.visible,
    lower: e.lowerTimeframe
  };
}
function Ir(t, e, n) {
  if (!n) return null;
  const o = n.bars();
  if (o.length === 0) return null;
  const i = F(t.points[0].time), r = F(o[o.length - 1].time);
  if (i == null || r == null) return null;
  const l = Br(o, i, r, Er(t, n));
  if (!l) return null;
  const s = n.timeToX(l.lastTime), c = n.priceToY(l.hi), a = n.priceToY(l.lo);
  return s == null || c == null || a == null ? null : { left: e[0].x, right: s, top: Math.min(c, a), bottom: Math.max(c, a), vp: l };
}
function $r(t, e, n) {
  if (!n || t.points.length < 2 || e.length < 2) return null;
  const o = F(t.points[0].time), i = F(t.points[1].time);
  if (o == null || i == null) return null;
  const r = n.bars(), l = ho(t.kind, t.style).extendRight, s = r.length ? F(r[r.length - 1].time) : null, c = Math.min(o, i), a = l && s != null ? Math.max(s, c) : Math.max(o, i), f = Br(r, c, a, Er(t, n));
  if (!f) return null;
  const h = n.priceToY(f.hi), d = n.priceToY(f.lo);
  if (h == null || d == null) return null;
  const u = Math.min(e[0].x, e[1].x), p = l ? n.timeToX(f.lastTime) : null, y = p != null ? Math.max(u, p) : Math.max(e[0].x, e[1].x);
  return { left: u, right: y, top: Math.min(h, d), bottom: Math.max(h, d), vp: f };
}
const wc = ["bars", "oc", "line", "line-open", "line-high", "line-low", "line-hl2"];
function Zo(t, e) {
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
function Ko(t, e, n, o) {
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
function Rr(t, e, n) {
  var D;
  if (t.kind !== "bar-pattern" || !n) return null;
  const o = ((D = t.pattern) == null ? void 0 : D.bars) ?? [];
  if (o.length === 0 || e.length < 2) return null;
  const i = t.style, [r, l] = e, s = wc.includes(i.patternMode ?? "") ? i.patternMode : "bars";
  let c = o;
  if (i.mirrored) {
    let W = 1 / 0, H = -1 / 0;
    for (const I of c)
      W = Math.min(W, I[2], I[1]), H = Math.max(H, I[1], I[2]);
    if (W < H) {
      const I = (W + H) / 2, P = ($) => I - ($ - I);
      c = c.map(([$, V, j, Lt]) => [P($), P(V), P(j), P(Lt)]);
    }
  }
  i.flipped && (c = [...c].reverse());
  const a = !!i.mirrored != !!i.flipped, f = a ? t.points[1].price : t.points[0].price, h = a ? t.points[0].price : t.points[1].price, d = n.priceToY(f), u = n.priceToY(h), p = Ko(c[0], s, !0, !!i.flipped), y = Ko(c[c.length - 1], s, !1, !!i.flipped), x = n.priceToY(p), g = n.priceToY(y);
  if (d == null || u == null || x == null || g == null) return null;
  const b = g !== x ? +((u - d) / (g - x)).toFixed(8) : 1, m = (W) => (n.priceToY(W) ?? 0) * b, w = n.timeToBarIndex(t.points[0].time), k = n.timeToBarIndex(t.points[1].time), M = w == null || k == null || w <= k ? { x: r.x, y: d } : { x: l.x, y: u }, L = c.length, A = L > 1 ? Math.abs(r.x - l.x) / (L - 1) : 0, C = M.y - m(p), T = c.map((W, H) => Math.round(M.x + H * A + 0.5)), E = s !== "bars" && s !== "oc";
  return E ? { lineMode: E, bars: [], line: c.map((W, H) => ({ x: T[H], y: Math.round(m(Zo(W, s)[0])) + C })) } : {
    lineMode: E,
    line: [],
    bars: c.map((W, H) => {
      const [I, P] = Zo(W, s), $ = Math.round(m(I)) + C, V = Math.round(m(P)) + C;
      return { x: T[H], top: Math.min($, V), bottom: Math.max($, V) };
    })
  };
}
const kc = {
  "arrow-mark-up": "up",
  "arrow-mark-down": "down",
  "arrow-mark-left": "left",
  "arrow-mark-right": "right"
}, zr = (t) => kc[t], en = 22, Ft = 19.5 / 2;
function Mc(t, e) {
  switch (t) {
    case "up":
      return { left: e.x - Ft, top: e.y, right: e.x + Ft, bottom: e.y + en };
    case "down":
      return { left: e.x - Ft, top: e.y - en, right: e.x + Ft, bottom: e.y };
    case "left":
      return { left: e.x, top: e.y - Ft, right: e.x + en, bottom: e.y + Ft };
    case "right":
      return { left: e.x - en, top: e.y - Ft, right: e.x, bottom: e.y + Ft };
  }
}
let Re = null;
function vc(t, e) {
  return Re || (Re = document.createElement("canvas").getContext("2d")), Re ? (Re.font = e, Re.measureText(t).width) : t.length * 8;
}
function Dr(t, e) {
  const n = t.text ?? "", o = zr(t.kind);
  if (n === "" || !o) return null;
  const i = t.style, r = i.fontSize ?? 14, l = r / 3, s = Math.ceil(r), c = n.split(`
`), a = `${i.italic ? "italic " : ""}${i.bold ? "bold " : ""}${r}px ${getComputedStyle(document.body).fontFamily}`;
  let f = Math.round(Math.max(...c.map((u) => vc(u, a))) + 2 * l);
  f % 2 && (f += 1);
  const h = c.length * s + 2 * l;
  if (o === "left" || o === "right")
    return { left: o === "left" ? e.x + 26 : e.x - 26 - f, top: e.y - h / 2, width: f, height: h, lines: c, lineH: s, pad: l };
  const d = o === "up" ? e.y + 20 : e.y - 20 - h;
  return { left: e.x - f / 2, top: d, width: f, height: h, lines: c, lineH: s, pad: l };
}
const oe = 8, Mt = 1, Lc = 2, Or = 120, Wr = 1.3, Ac = "#2962ff", Tc = "rgba(41, 98, 255, 0.2)", Qo = 3, ge = 1024;
function Sc(t) {
  return ge + (t.row == null ? 0 : t.row + 1) * ge + (t.col == null ? 0 : t.col + 1);
}
function Fr(t) {
  if (t < ge) return null;
  const e = t - ge, n = Math.floor(e / ge), o = e % ge;
  return { row: n === 0 ? null : n - 1, col: o === 0 ? null : o - 1 };
}
function Xt(t) {
  return t.tableCells ?? [["", "", ""], ["", "", ""], ["", "", ""]];
}
function Ge(t) {
  var o;
  const e = ((o = Xt(t)[0]) == null ? void 0 : o.length) ?? 0, n = t.tableColWidths ?? [];
  return Array.from({ length: e }, (i, r) => n[r] ?? Or);
}
function Ao(t) {
  const e = Xt(t).length, n = t.tableRowHeights ?? [];
  return Array.from({ length: e }, (o, i) => n[i] ?? 0);
}
const _r = (t) => t.fontSize ?? 14, Nr = (t) => Gt("0", t, !1, !1);
function Cc(t) {
  return Nr(t) + 2 * oe + 2 * Mt;
}
function Hr(t) {
  return t + 2 * oe + Mt;
}
function Pc(t, e) {
  return Math.max(t - 2 * oe - 2 * Mt, Nr(e));
}
function Yr(t, e, n) {
  return t === "" ? [] : Sn(t, n, !1, !1, Pc(e, n));
}
function Bc(t, e) {
  return t * e + (t - 1) * e * (Wr - 1) + 2 * oe + 2 * Mt;
}
function Ur(t, e = Xt(t), n = Ge(t)) {
  const o = _r(t), i = Ao(t), r = [];
  return { heights: i.map((s, c) => {
    var f;
    let a = Hr(o);
    for (let h = 0; h < n.length; h++) a = Math.max(a, Bc(Yr(((f = e[c]) == null ? void 0 : f[h]) ?? "", n[h], o).length, o));
    return r.push(a), Math.max(s, a);
  }), mins: r };
}
function To(t, e) {
  const n = t.style, o = _r(n), i = Xt(n), r = Ge(n), { heights: l } = Ur(n, i, r), s = [Math.round(e.x)];
  let c = 0;
  for (const h of r)
    c += h, s.push(Math.round(e.x + c));
  const a = [Math.round(e.y)];
  c = 0;
  for (const h of l)
    c += h, a.push(Math.round(e.y + c));
  const f = i.map((h) => h.map((d, u) => Yr(d, r[u], o)));
  return { left: s[0], top: a[0], right: s[s.length - 1], bottom: a[a.length - 1], xs: s, ys: a, cells: i, lines: f, fs: o };
}
function Vr(t) {
  return [
    { x: t.left, y: t.top },
    { x: t.left, y: t.bottom },
    { x: t.right, y: t.top },
    { x: t.right, y: t.bottom }
  ];
}
function Ec(t, e, n) {
  if (n) {
    let o = null, i = null;
    if (e.x >= t.left && e.x <= t.right) {
      for (let r = 0; r < t.ys.length - 1; r++) if (Math.abs(e.y - t.ys[r + 1]) <= Qo + we()) {
        o = r;
        break;
      }
    }
    if (e.y >= t.top && e.y <= t.bottom) {
      for (let r = 0; r < t.xs.length - 1; r++) if (Math.abs(e.x - t.xs[r + 1]) <= Qo + we()) {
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
function jn(t, e, n) {
  const o = (c) => c.reduce((a, f) => a + f, 0);
  let i = o(t), r = Math.max(n, o(e));
  if (i === r) return [...t];
  if (r < i)
    for (let c = 0; c < t.length; c++) t[c] === e[c] && (i -= t[c], r -= t[c]);
  const l = r / i, s = t.map((c, a) => Math.max(e[a], c * l));
  return o(s) > r + 0.01 ? jn(s, e, n) : s;
}
function Ic(t, e, n) {
  var c;
  const o = Xt(t).map((a) => [...a]), i = Ge(t), r = Ao(t), [l, s] = n ?? [o.length - 1, (((c = o[0]) == null ? void 0 : c.length) ?? 1) - 1];
  if (e === "row") {
    const a = l + 1;
    o.splice(a, 0, new Array(i.length).fill("")), r.splice(a, 0, 0);
  } else {
    const a = s + 1;
    for (const f of o) f.splice(a, 0, "");
    i.splice(a, 0, Or);
  }
  return { tableCells: o, tableColWidths: i, tableRowHeights: r };
}
function $c(t, e) {
  var o;
  const n = Xt(t);
  return e === "row" ? n.length > 1 : (((o = n[0]) == null ? void 0 : o.length) ?? 0) > 1;
}
function Rc(t, e, n) {
  const o = Xt(t).map((a) => [...a]), i = Ge(t), r = Ao(t), [l, s] = n;
  if (e === "row")
    o.splice(l, 1), r.splice(l, 1);
  else {
    for (const a of o) a.splice(s, 1);
    i.splice(s, 1);
  }
  const c = [Math.min(l, o.length - 1), Math.min(s, i.length - 1)];
  return { patch: { tableCells: o, tableColWidths: i, tableRowHeights: r }, cell: c };
}
function zc(t, e, n) {
  const o = Xt(t).map((i) => [...i]);
  return o[e[0]] && (o[e[0]][e[1]] = n), { tableCells: o };
}
const zh = 2e6, Jo = 2e3, Dh = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }, Ht = /* @__PURE__ */ new Map();
let Gr = () => Promise.reject(new Error("no image reader"));
const qn = /* @__PURE__ */ new Set();
function Oh(t) {
  Gr = t;
}
function Dc(t) {
  return qn.add(t), () => qn.delete(t);
}
function Xr() {
  for (const t of qn) t();
}
function Oc(t) {
  return new Promise((e, n) => {
    const o = new Image();
    o.onload = () => e({ url: t, width: o.naturalWidth, height: o.naturalHeight }), o.onerror = () => n(new Error("image decode failed")), o.src = t;
  });
}
function So(t) {
  if (!t) return null;
  const e = Ht.get(t);
  return e && e !== "loading" && e !== "error" ? e : (e || (Ht.set(t, "loading"), Gr(t).then((n) => Oc(URL.createObjectURL(n))).then(
    (n) => Ht.set(t, n),
    (n) => {
      Ht.set(t, "error"), console.warn("[image] read failed:", n);
    }
  ).then(Xr)), null);
}
function Wc(t) {
  return !!t && Ht.get(t) === "error";
}
function jr(t, e) {
  const n = t.image, o = So(n == null ? void 0 : n.name);
  if (!n || !o || o.width > Jo || o.height > Jo) return null;
  const i = e.x + (n.dx ?? 0);
  return { left: i - n.cssWidth / 2, top: e.y - n.cssHeight / 2, right: i + n.cssWidth / 2, bottom: e.y + n.cssHeight / 2 };
}
function qr(t) {
  return [
    { x: t.left + 1, y: t.top + 1 },
    { x: t.right - 1, y: t.top + 1 },
    { x: t.left + 1, y: t.bottom - 1 },
    { x: t.right - 1, y: t.bottom - 1 }
  ];
}
const Fc = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
function _c(t, e, n, o) {
  const i = Math.min(Math.min(1, n / 4 / t), Math.min(1, o / 4 / e));
  return { cssWidth: Math.round(i * t), cssHeight: Math.round(i * e) };
}
function Wh(t, e) {
  (!Ht.has(t) || Ht.get(t) === "error") && Ht.set(t, e), Xr();
}
const Zr = (t, e) => G(t, { id: "caption", text: e }), Nc = "Add text", Hc = {
  text: "Text",
  note: "Add text",
  pin: "Note",
  comment: "Comment",
  "price-note": "Price note",
  signpost: "Signpost",
  callout: "Callout"
};
function Yc(t, e) {
  const n = !!(t.text && t.text.length > 0);
  return { txt: n ? t.text : Zr(e, Hc[t.kind] ?? "Text"), faint: !n };
}
function Kr(t, e, n, o, i) {
  const { txt: r, faint: l } = Yc(t, i), s = e.fontSize ?? 14, c = Gt(r, s, !1, !1) + 16, a = s + 12, f = Math.round(180 * Math.atan2(o.y - n.y, o.x - n.x) / Math.PI);
  let h = o.x, d = o.y - a / 2;
  return f >= -135 && f <= -45 ? (h = o.x - c / 2, d = o.y - a) : f > -45 && f < 45 ? h = o.x : f >= 45 && f <= 135 ? (h = o.x - c / 2, d = o.y) : h = o.x - c, { txt: r, faint: l, fs: s, box: { left: h, top: d, width: c, height: a } };
}
function It(t, e) {
  return t.text ? { text: t.text, faint: !1 } : { text: Zr(e, Nc), faint: !0 };
}
function Qr(t, e, n) {
  const o = t.style, i = o.fontSize ?? 14, r = i / 6;
  return K({
    x: e.x,
    y: e.y,
    text: It(t, n).text,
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
function Jr(t, e, n) {
  const i = t.style.fontSize ?? 16, r = Math.round(i / 1.3), l = K({ x: e.x, y: e.y, text: It(t, n).text, fs: i, vert: "bottom", horz: "left", padV: r, padH: 12 }), s = Math.min(l.box.width, i + 2 * r) / 2;
  return { l, r: s };
}
function Uc(t, e, n, o, [i, r, l, s]) {
  return `M ${t + i} ${e} H ${t + n - r} A ${r} ${r} 0 0 1 ${t + n} ${e + r} V ${e + o - l} A ${l} ${l} 0 0 1 ${t + n - l} ${e + o} H ${t + s} A ${s} ${s} 0 0 1 ${t} ${e + o - s} V ${e + i} A ${i} ${i} 0 0 1 ${t + i} ${e} Z`;
}
const Vc = "m12 30 .88-.77C20.25 22.73 24 17.07 24 12.09 24 5.04 18.54 0 12 0S0 5.04 0 12.1c0 4.97 3.75 10.64 11.12 17.13L12 30Zm0-13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z";
function tl(t, e, n, o) {
  const i = t.style, r = i.fontSize ?? 14, l = Math.min(236, n), s = Sn(It(t, o).text, r, !!i.bold, !!i.italic, l - 24);
  let c = s.length * r + 24;
  s.length > 1 && (c += 5 * (s.length - 1));
  let a = Math.round(e.x - l / 2), f = Math.round(e.y - 30 - c - 13);
  const h = e.x < 24 || e.x + 24 > n;
  let d = h ? null : "top";
  return f < 10 ? f = e.y + 13 : h || (d = "bottom"), a < 10 ? a = 10 : a + l + 10 > n && (a = n - l - 10), { fs: r, width: l, height: c, left: a, top: f, lines: s, caret: d, marker: { left: e.x - 12, top: e.y - 30, right: e.x + 12, bottom: e.y } };
}
function ti(t, e) {
  const { left: n, top: o, width: i, height: r, caret: l } = t, s = 4, c = e - 6, a = e + 6;
  let f = `M ${n} ${o + s} A ${s} ${s} 0 0 1 ${n + s} ${o}`;
  return l === "top" && (f += ` L ${c} ${o} L ${e} ${o - 10} L ${a} ${o}`), f += ` L ${n + i - s} ${o} A ${s} ${s} 0 0 1 ${n + i} ${o + s} L ${n + i} ${o + r - s} A ${s} ${s} 0 0 1 ${n + i - s} ${o + r}`, l === "bottom" && (f += ` L ${a} ${o + r} L ${e} ${o + r + 10} L ${c} ${o + r}`), f += ` L ${n + s} ${o + r} A ${s} ${s} 0 0 1 ${n} ${o + r - s} Z`, f;
}
function Gc(t) {
  const e = (t == null ? void 0 : t.pipSize()) ?? 0.01;
  return Math.max(0, Math.min(8, Math.round(-Math.log10(e))));
}
function el(t, e) {
  const n = Gc(e), o = re(t, n);
  return G(e, { id: "price", text: o, price: t, digits: n });
}
function nl(t, e, n) {
  const o = Gt(t, n, !0, !1) + 20, i = n + 10, r = e.x + 9, l = e.y - (i + 15);
  return { x: r, y: l, w: o, h: i, fs: n };
}
function Xc(t) {
  const { x: e, y: n, w: o, h: i } = t, r = 3;
  return `M ${e + 12} ${n + i} L ${e - 9} ${n + i + 15} L ${e + 5} ${n + i} L ${e + r} ${n + i} A ${r} ${r} 0 0 1 ${e} ${n + i - r} L ${e} ${n + r} A ${r} ${r} 0 0 1 ${e + r} ${n} L ${e + o - r} ${n} A ${r} ${r} 0 0 1 ${e + o} ${n + r} L ${e + o} ${n + i - r} A ${r} ${r} 0 0 1 ${e + o - r} ${n + i} Z`;
}
function ol(t, e, n) {
  const o = t.style, i = o.fontSize ?? 14, r = o.wordWrap ? o.wordWrapWidth ?? 200 : void 0, l = Sn(It(t, n).text, i, !!o.bold, !!o.italic, r), s = r ?? Math.max(0, ...l.map((u) => Gt(u, i, !!o.bold, !!o.italic))), c = i * l.length, a = s + 20, f = c + 20, h = e.x - a / 2, d = e.y - f / 2;
  return { fs: i, lines: l, textW: s, textH: c, x: h, y: d, w: a, h: f, wrap: r };
}
function jc(t, e, n) {
  const { x: o, y: i, w: r, h: l, textW: s, textH: c } = t, a = e.x - o, f = e.y - i, h = n.x - o, d = n.y - i;
  let u = 0;
  e.x > o + r ? u = 20 : e.x > o && (u = 10), e.y > i + l ? u += 2 : e.y > i && (u += 1);
  const p = s + 4 > 16, y = c + 4 > 16, x = (m, w) => `${o + m} ${i + w}`, g = (m, w) => `A 8 8 0 0 1 ${x(m, w)}`;
  let b = `M ${x(8, 0)}`;
  return u === 10 ? b += p ? ` L ${x(h - 8, 0)} L ${x(a, f)} L ${x(h + 8, 0)} L ${x(r - 8, 0)}` : ` L ${x(a, f)} L ${x(r - 8, 0)}` : b += ` L ${x(r - 8, 0)}`, b += u === 20 ? ` L ${x(a, f)} L ${x(r, 8)}` : ` ${g(r, 8)}`, u === 21 ? b += y ? ` L ${x(r, d - 8)} L ${x(a, f)} L ${x(r, d + 8)} L ${x(r, l - 8)}` : ` L ${x(a, f)} L ${x(r, l - 8)}` : b += ` L ${x(r, l - 8)}`, b += u === 22 ? ` L ${x(a, f)} L ${x(r - 8, l)}` : ` ${g(r - 8, l)}`, u === 12 ? b += p ? ` L ${x(h + 8, l)} L ${x(a, f)} L ${x(h - 8, l)} L ${x(8, l)}` : ` L ${x(a, f)} L ${x(8, l)}` : b += ` L ${x(8, l)}`, b += u === 2 ? ` L ${x(a, f)} L ${x(0, l - 8)}` : ` ${g(0, l - 8)}`, u === 1 ? b += y ? ` L ${x(0, d + 8)} L ${x(a, f)} L ${x(0, d - 8)} L ${x(0, 8)}` : ` L ${x(a, f)} L ${x(0, 8)}` : b += ` L ${x(0, 8)}`, b += u === 0 ? ` L ${x(a, f)} L ${x(8, 0)}` : ` ${g(8, 0)}`, b + " Z";
}
const Zt = { pole: "#808080", labelBg: "#0f0f0f", labelBorder: "#2e2e2e", labelText: "#dbdbdb", plateBorder: "#0f0f0f" };
function il(t, e) {
  const n = t.barAt(e.time);
  return n ? { high: n.high, low: n.low } : null;
}
function rl(t, e, n) {
  const o = il(t, e), i = t.priceToY(e.price);
  if (i == null) return 50;
  let r = 1, l = n / 2;
  o ? (r = e.price >= o.low ? 1 : -1, l = t.priceToY(r === 1 ? o.high : o.low) ?? l) : r = i <= n / 2 ? 1 : -1;
  const s = r === 1 ? l : n - l, c = Math.min(n, Math.abs(i - l));
  return s > 0 ? Math.max(0, Math.min(100, 100 * c / s)) * r : 50 * r;
}
function qc(t, e, n, o) {
  const i = Math.min(e, Math.max(0, o === 1 ? n : e - n));
  return n - o * Math.abs(i * t / 100);
}
function Co(t, e, n, o) {
  const i = t.style, r = i.signpostPosition ?? 50, l = r >= 0 ? 1 : -1, s = il(n, t.points[0]), c = s ? n.priceToY(l === 1 ? s.high : s.low) : null, a = c != null, f = a ? c : o / 2, h = a ? f - l * 3 : o, d = i.fontSize ?? 12, u = (v) => K({
    x: e.x,
    y: v,
    text: It(t, n).text,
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
  let p = qc(r, o, f, l), y = u(p);
  const x = y.box.height, g = l === 1 ? Math.min(h - x, p) : Math.max(h + x, p);
  g !== p && (p = g, y = u(p));
  const b = i.showImage ? 80 : 0, m = p + (x + b) * l, w = p + (x + 10 + 35) * l, k = i.showImage ? [p + x * l, p + x * l + 10 * l] : null;
  return { l: y, anchor: { x: e.x, y: p }, poleStart: h, poleEnd: m, plateY: w, gap: k, n: l, x: e.x };
}
function ei(t, e, n, o) {
  const i = e.yToPrice(o);
  return i == null ? null : rl(e, { time: t.points[0].time, price: i }, n);
}
function ni(t, e, n = {}) {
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
function Zc(t, e, n = _()) {
  const o = t[0];
  return Math.hypot(o.x - e.x, o.y - e.y) <= Bt() ? { hit: "handle", handleIndex: 0 } : e.x >= o.x - Bt() && Math.abs(e.y - o.y) <= n ? { hit: "body" } : null;
}
function Kc(t, e, n, o) {
  if (!t.points[0] || !t.points[1]) return null;
  const i = Lo(t, e, o);
  if (!i) return null;
  const { anchors: r, yStop: l, yTarget: s } = i, [c, a] = e, f = B(r, n);
  if (f) return f;
  const h = Math.min(c.x, a.x), d = Math.max(c.x, a.x), u = O(t.style);
  for (const p of [c.y, s, l]) if (Ut(n, p, h, d, u)) return { hit: "body" };
  return ie(n, h, s, h + Math.max(8, d - h), l) ? Z() : null;
}
function Qc(t, e, n, o, i) {
  const r = B(e, n);
  if (r) return r;
  const l = Mr(t.kind, e);
  if (!l) return null;
  const s = t.style, c = (p) => pe(p, l.dir, o), a = (o + i) * 2, f = Math.hypot(l.dir.x, l.dir.y) || 1, h = (p) => s.extendLines ? { x: p.x - l.dir.x / f * a, y: p.y - l.dir.y / f * a } : p, d = [
    [h(l.pivot), c(l.pivot)],
    [e[1], e[2]]
  ], u = (s.levels ?? Rt).filter((p) => p.visible);
  for (const p of u)
    for (const y of [1, -1]) {
      const x = { x: l.mid.x + l.half.x * p.coeff * y, y: l.mid.y + l.half.y * p.coeff * y };
      d.push([h(x), c(x)]);
    }
  for (const [p, y] of d)
    if (Y(n.x, n.y, p, y) <= _()) return { hit: "body" };
  if (s.fillBackground !== !1 && u.length > 0) {
    const p = Math.max(...u.map((x) => x.coeff)), y = { x: l.mid.x + l.dir.x, y: l.mid.y + l.dir.y };
    if (uo(n, l.mid, y, l.half, -p, p, !!s.extendLines, !0)) return Z();
  }
  return null;
}
function Jc(t, e, n, o, i) {
  const r = B(e, n);
  if (r) return r;
  const [l, s] = e, c = (o + i) * 2, a = (t.style.levels ?? oo).filter((f) => f.visible);
  for (const f of a) {
    const h = kr(l, s, f.coeff), d = Math.hypot(h.x, h.y) || 1, u = { x: l.x + h.x / d * c, y: l.y + h.y / d * c };
    if (Y(n.x, n.y, l, u) <= _()) return { hit: "body" };
  }
  return null;
}
function ta(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l] = e, s = t.style.extendLeft ? 0 : Math.min(r.x, l.x), c = t.style.extendRight ? o : Math.max(r.x, l.x), a = O(t.style);
  return Ut(n, r.y, s, c, a) || Ut(n, l.y, s, c, a) ? { hit: "body" } : ke(n, Math.round((r.x + l.x) / 2), r.y, l.y, a) ? { hit: "body" } : st(t) && ie(n, s, r.y, c, l.y) ? Z() : null;
}
function ea(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l] = e, s = t.style.extendTop ? 0 : Math.min(r.y, l.y), c = t.style.extendBottom ? o : Math.max(r.y, l.y), a = O(t.style);
  return ke(n, r.x, s, c, a) || ke(n, l.x, s, c, a) ? { hit: "body" } : Ut(n, Math.round((r.y + l.y) / 2), r.x, l.x, a) ? { hit: "body" } : st(t) && ie(n, r.x, s, l.x, c) ? Z() : null;
}
function na(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const i = t.style, [r, l] = e, s = O(i);
  return Ut(n, Math.round((r.y + l.y) / 2), r.x, l.x, s) || ke(n, Math.round((r.x + l.x) / 2), r.y, l.y, s) ? { hit: "body" } : i.drawBorder && Tn(n, dt(r, l), ne(i, i.borderWidth ?? 1)) ? { hit: "body" } : st(t) && ie(n, r.x, r.y, l.x, l.y) ? Z() : null;
}
function oa(t, e, n, o, i = _()) {
  const r = B(e, n);
  if (r) return r;
  const l = Rr(t, e, o);
  if (!l) {
    const [s, c] = e;
    return Math.abs(n.x - s.x) <= i || Math.abs(n.x - c.x) <= i ? { hit: "body" } : Y(n.x, n.y, s, c) <= i ? { hit: "body" } : null;
  }
  if (l.lineMode) {
    for (let s = 1; s < l.line.length; s++)
      if (Y(n.x, n.y, l.line[s - 1], l.line[s]) <= i) return { hit: "body" };
    return null;
  }
  for (const s of l.bars)
    if (Math.abs(n.x - s.x) <= 1 + i && n.y >= s.top - i && n.y <= s.bottom + i) return { hit: "body" };
  return null;
}
function ia(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const i = e[0], r = Mc(zr(t.kind) ?? "up", i);
  if (Jt(n, r.left, r.top, r.right, r.bottom)) return { hit: "body" };
  const l = Dr(t, i);
  return l && St(n, l) ? { hit: "body" } : null;
}
function ra(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  const [r, l, s] = e;
  if (!s) return null;
  const c = { x: (l.x + s.x) / 2, y: (l.y + s.y) / 2 }, a = { x: (s.x - l.x) / 2, y: (s.y - l.y) / 2 }, f = o * 4, h = [c], d = (t.style.levels ?? Rt).filter((u) => u.visible);
  for (const u of d)
    h.push({ x: c.x + a.x * u.coeff, y: c.y + a.y * u.coeff }), h.push({ x: c.x - a.x * u.coeff, y: c.y - a.y * u.coeff });
  for (const u of h) {
    const p = u.x - r.x, y = u.y - r.y, x = Math.hypot(p, y) || 1, g = { x: r.x + p / x * f, y: r.y + y / x * f };
    if (Y(n.x, n.y, r, g) <= _()) return { hit: "body" };
  }
  return Y(n.x, n.y, l, s) <= _() ? { hit: "body" } : null;
}
function la(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const i = xr(t, e);
  if (!i) return null;
  const r = t.style;
  for (const u of yr(i, r.gannLevels ?? hn)) {
    const p = ne(r, u.width);
    if (ke(n, u.x, i.start.y, i.end.y, p) || Ut(n, u.y, i.start.x, i.end.x, p)) return { hit: "body" };
  }
  for (const u of gr(i, r.gannFans ?? un))
    if (Y(n.x, n.y, u.from, u.to) <= ne(r, u.width)) return { hit: "body" };
  const l = mr(i), s = i.dx !== 0 ? Math.abs(i.dy / i.dx) : 1, c = n.x - i.start.x, a = n.y - i.start.y, f = br(i, r.gannArcs ?? dn), h = (u) => n.x >= l.left - u && n.x <= l.right + u && n.y >= l.top - u && n.y <= l.bottom + u;
  for (const u of f) {
    const p = ne(r, u.width);
    if (h(p) && Ei(c, a, u.r, u.r * s, p)) return { hit: "body" };
  }
  if (!st(t) || f.length === 0 || !h(0)) return null;
  const d = Math.max(...f.map((u) => u.r));
  return d > 0 && d * s > 0 && (c / d) ** 2 + (a / (d * s)) ** 2 <= 1 ? Z() : null;
}
function sa(t, e, n, o) {
  const i = B(dt(e[0], e[1]), n);
  if (i) return i;
  const r = t.style, l = wr(t, e, o), s = O(r);
  if (l.h.some((f) => Ut(n, f.y, l.left, l.right, s))) return { hit: "body" };
  if (l.v.some((f) => ke(n, f.x, l.top, l.bottom, s))) return { hit: "body" };
  if (l.fanLines.some(([f, h]) => Y(n.x, n.y, f, h) <= s)) return { hit: "body" };
  const c = l.h.map((f) => f.y), a = l.v.map((f) => f.x);
  return r.fillBackground !== !1 && c.length >= 2 && ie(n, l.left, Math.min(...c), l.right, Math.max(...c)) || r.fillVertBackground !== !1 && a.length >= 2 && ie(n, Math.min(...a), l.top, Math.max(...a), l.bottom) ? Z() : null;
}
const ca = /* @__PURE__ */ new Set([
  "triangle-pattern"
]);
function aa(t, e, n) {
  const o = B(e, n);
  if (o) return o;
  const i = O(t.style);
  for (let r = 1; r < e.length; r++)
    if (Y(n.x, n.y, e[r - 1], e[r]) <= i) return { hit: "body" };
  if (t.kind === "xabcd-pattern" || t.kind === "cypher-pattern")
    return st(t) && (e.length >= 3 && xe(n.x, n.y, [e[0], e[1], e[2]]) || e.length >= 5 && xe(n.x, n.y, [e[2], e[3], e[4]])) ? Z() : null;
  if (ca.has(t.kind) && st(t) && e.length >= 3 && xe(n.x, n.y, e))
    return Z();
  if (t.kind === "polyline" && t.closed === !0 && st(t) && e.length >= 2) {
    if (Y(n.x, n.y, e[e.length - 1], e[0]) <= i) return { hit: "body" };
    if (e.length >= 3 && xe(n.x, n.y, e)) return Z();
  }
  return null;
}
function fa(t, e, n, o) {
  const i = B(e, n);
  if (i) return i;
  for (const l of dr(t, e, o))
    if (Jt(n, l.cx - l.radius, l.cy - l.radius, l.cx + l.radius, l.cy + l.radius)) return { hit: "handle", handleIndex: l.index };
  if (t.style.showWave === !1) return null;
  const r = O(t.style);
  for (let l = 1; l < e.length; l++)
    if (Y(n.x, n.y, e[l - 1], e[l]) <= r) return { hit: "body" };
  return null;
}
function ha(t, e, n = _()) {
  if (t.length === 0) return null;
  const o = t.length - 1, i = B([t[0], t[o]], e);
  return (i == null ? void 0 : i.hit) === "handle" ? { hit: "handle", handleIndex: i.handleIndex === 0 ? 0 : o } : be(t, e, n);
}
function ua(t, e, n, o) {
  var s;
  const i = B(e, n);
  if (i) return i;
  if (e[1] && Y(n.x, n.y, e[0], e[1]) <= _()) return { hit: "body" };
  const r = (o == null ? void 0 : o.pipSize()) ?? 0.01, l = (s = vr(t, e, Math.max(0, Math.min(8, Math.round(-Math.log10(r)))), o)) == null ? void 0 : s.box;
  return l && St(n, l) ? { hit: "body" } : null;
}
function da(t, e, n, o, i) {
  const r = Ar(t, i, o), l = B(r ? r.anchors : e, n);
  if (l) return l;
  if (!r) return Ii(e, n);
  const s = [r.center, r.upper, r.lower];
  for (const c of s)
    if (c && Y(n.x, n.y, c[0], c[1]) <= _())
      return { hit: "body" };
  return null;
}
function pa(t, e, n, o) {
  if (Math.hypot(e[0].x - n.x, e[0].y - n.y) <= Bt())
    return { hit: "handle", handleIndex: 0 };
  const i = Cr(t, o);
  if (i.line.length < 2) return Zc(e, n);
  const r = be(i.line, n);
  if (r) return r;
  for (const l of i.bands) {
    if (l.upper.length >= 2 && Xn(t.style, l.index, "upper").visible && be(l.upper, n)) return { hit: "body" };
    if (l.lower.length >= 2 && Xn(t.style, l.index, "lower").visible && be(l.lower, n)) return { hit: "body" };
  }
  return null;
}
function xa(t, e, n = _()) {
  const o = B(t, e);
  return o || be(Pr(t[0], t[1]), e, n);
}
function ya(t, e) {
  const n = t[0];
  return Math.hypot(n.x - e.x, n.y - e.y) <= Bt() ? { hit: "handle", handleIndex: 0 } : e.x >= n.x - _() && e.x <= n.x + 17 + _() && e.y >= n.y - 22 - _() && e.y <= n.y + _() ? { hit: "body" } : null;
}
function ga(t, e, n, o) {
  if (!t.ghost) return $i(e, n);
  const i = B(e, n);
  if (i) return i;
  let r = _();
  if (o) {
    const l = o.priceToY(t.points[0].price), s = o.priceToY(t.points[0].price + t.ghost.amplitude);
    l != null && s != null && (r = Math.max(r, Math.abs(s - l)));
  }
  for (let l = 1; l < e.length; l++)
    if (Y(n.x, n.y, e[l - 1], e[l]) <= r) return { hit: "body" };
  return null;
}
function ba(t, e, n, o, i, r, l = !1, s) {
  const c = () => Ri(r, t, () => ma(t, e, n, o, i, r, l));
  return s == null ? c() : Cl(s, c);
}
function ma(t, e, n, o, i, r, l) {
  const s = O(t.style), c = ur(t.kind);
  if (c) return c.hit(t, e, n, { w: o, h: i, coords: r, selected: l });
  switch (t.kind) {
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "arrow-mark-left":
    case "arrow-mark-right":
      return ia(t, e, n);
    case "font-icon":
      return qs(e, n);
    case "table": {
      const a = To(t, e[0]), f = B(Vr(a), n);
      if (f) return f;
      const h = Ec(a, n, l);
      return h ? "edge" in h ? { hit: "handle", handleIndex: Sc(h.edge) } : { hit: "body", cell: h.cell } : null;
    }
    case "image": {
      const a = jr(t, e[0]);
      if (!a) return null;
      const f = B(qr(a), n);
      return f || (Jt(n, a.left, a.top, a.right, a.bottom) ? { hit: "body" } : null);
    }
    case "price-label": {
      const a = B(e, n);
      if (a) return a;
      const f = nl(el(t.points[0].price, r), e[0], t.style.fontSize ?? 14);
      return St(n, { left: f.x, top: f.y, width: f.w, height: f.h }) ? { hit: "body" } : null;
    }
    case "flag-mark":
      return ya(e, n);
    case "arrow-marker":
      return Ii(e, n, s);
    case "position-forecast":
      return xa(e, n, s);
    case "long-position":
    case "short-position":
      return Qt(Kc(t, e, n, r), l);
    case "bar-pattern":
      return oa(t, e, n, r, s);
    case "ghost-feed":
      return ga(t, e, n, r);
    case "gann-box":
      return sa(t, e, n, r);
    case "gann-fan":
      return Jc(t, e, n, o, i);
    case "pitchfan":
      return ra(t, e, n, o);
    case "gann-square-fixed":
    case "gann-square":
      return la(t, e, n);
    case "text": {
      const a = Qr(t, e[0], r);
      if (l && t.style.wordWrap) {
        const f = B([e[0], { x: a.box.left + a.box.width, y: a.box.top + a.box.height / 2 }], n);
        if (f && f.hit === "handle" && f.handleIndex === 1) return f;
      }
      return St(n, a.box) ? { hit: "body" } : null;
    }
    case "comment": {
      const a = B(e, n);
      return a || (St(n, Jr(t, e[0], r).l.box) ? { hit: "body" } : null);
    }
    case "pin": {
      const a = B(e, n);
      if (a) return a;
      const f = tl(t, e[0], o, r), h = f.marker;
      return Jt(n, h.left, h.top, h.right, h.bottom) ? { hit: "body" } : l && St(n, { left: f.left, top: f.top, width: f.width, height: f.height }) ? { hit: "body" } : null;
    }
    case "signpost": {
      if (!r) return null;
      const a = Co(t, e[0], r, i);
      return Math.hypot(a.anchor.x - n.x, a.anchor.y - n.y) <= Bt() ? { hit: "handle", handleIndex: 0 } : Y(n.x, n.y, { x: a.x, y: a.poleStart }, { x: a.x, y: a.poleEnd }) < 3 + we() ? { hit: "body" } : t.style.showImage && Math.hypot(n.x - a.x, n.y - a.plateY) <= 38 + we() ? { hit: "body" } : St(n, a.l.box) ? { hit: "body" } : null;
    }
    case "note": {
      const a = B(e, n);
      return a || (e[1] && Y(n.x, n.y, e[0], e[1]) <= _() ? { hit: "body" } : e[1] && St(n, Kr(t, t.style, e[0], e[1], r).box) ? { hit: "body" } : null);
    }
    case "price-note":
      return ua(t, e, n, r);
    case "callout": {
      const a = ol(t, e[1], r);
      return Math.hypot(e[0].x - n.x, e[0].y - n.y) <= Bt() ? { hit: "handle", handleIndex: 0 } : l && a.wrap != null && Math.hypot(e[1].x + a.wrap / 2 + 10 - n.x, e[1].y - n.y) <= Bt() ? { hit: "handle", handleIndex: 1 } : St(n, { left: a.x, top: a.y, width: a.w, height: a.h }) ? { hit: "body" } : null;
    }
    case "regression-trend":
      return da(t, e, n, o, r);
    case "fixed-range-volume-profile": {
      const a = B(e, n);
      if (a) return a;
      const f = $r(t, e, r);
      return f && Jt(n, f.left, f.top, f.right, f.bottom) ? { hit: "body" } : null;
    }
    case "anchored-volume-profile": {
      const a = B([e[0]], n);
      if (a) return a;
      const f = Ir(t, e, r);
      return f && Jt(n, f.left, f.top, f.right, f.bottom) ? { hit: "body" } : null;
    }
    case "anchored-vwap":
      return pa(t, e, n, r);
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
      return fa(t, e, n, l);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "polyline":
    case "path":
      return aa(t, e, n);
    case "brush":
    case "highlighter":
      return ha(e, n, s);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return Qc(t, e, n, o, i);
    case "price-range":
      return Qt(ta(t, e, n, o), l);
    case "date-range":
      return Qt(ea(t, e, n, i), l);
    case "date-and-price-range":
      return Qt(na(t, e, n), l);
  }
  return null;
}
function wa(t) {
  const e = t.replace("#", ""), n = e.length === 3 ? e.split("").map((o) => o + o).join("") : e;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}
function yt(t) {
  if (/^rgba?\(/.test(t)) {
    const e = t.match(/[\d.]+/g);
    if (e && e.length >= 3)
      return { hex: ("#" + e.slice(0, 3).map((o) => Number(o).toString(16).padStart(2, "0")).join("")).toUpperCase(), opacity: e[3] != null ? Math.round(Number(e[3]) * 100) : 100 };
  }
  return { hex: (t || "#000000").toUpperCase(), opacity: 100 };
}
function Dt(t, e) {
  if (e >= 100) return t;
  const [n, o, i] = wa(t);
  return `rgba(${n}, ${o}, ${i}, ${(e / 100).toFixed(2)})`;
}
function ka(t) {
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
const he = (t, e) => ({ ...t, back: e, color: ka(e) });
function Ma(t, e, n) {
  const o = t.style, i = [], r = [];
  if ((t.kind === "vertical-line" || t.kind === "cross-line") && o.showTime && t.points[0] && r.push(he({ time: t.points[0].time }, yt(o.color).hex)), t.kind === "long-position" || t.kind === "short-position") {
    if (o.showPriceLabels !== !1) {
      const l = Lo(t, e, n);
      if (l) {
        const s = t.points[0].price, c = t.kind === "long-position" ? 1 : -1;
        i.push(he({ price: s }, "#787b86"), he({ price: s + c * l.profit }, "#089981"), he({ price: s - c * l.stop }, "#f23645"));
      }
    }
    return { price: i, time: r };
  }
  if (t.kind === "anchored-vwap") {
    if (o.vwapPriceLabel !== !1) {
      const l = yc(t, n);
      l != null && i.push(he({ price: l }, yt(o.color).hex));
    }
    return { price: i, time: r };
  }
  if (o.showPriceLabels && t.kind !== "vertical-line")
    for (const l of t.points) i.push(he({ price: l.price }, yt(o.color).hex));
  return { price: i, time: r };
}
const Ye = (t, e) => t ? [{ t: "anchors", pts: e }] : [];
function va(t, e, n, o, i) {
  var b;
  const r = xr(t, e);
  if (!r) return Ye(n, e);
  const l = o.gannLevels ?? hn, s = yr(r, l), c = gr(r, o.gannFans ?? un), a = br(r, o.gannArcs ?? dn), f = mr(r), h = o.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)), d = (() => {
    if (t.kind !== "gann-square" || o.showLabels === !1 || !i) return [];
    const [m, w] = t.points, k = i.timeToBarIndex(m.time), v = i.timeToBarIndex(w.time);
    if (k == null || v == null) return [];
    const M = o.reverse ? -1 : 1, L = (w.price - m.price) * M, A = (v - k) * M, C = Math.max(0, Math.min(8, Math.round(-Math.log10(i.pipSize())))), T = o.labelFontSize ?? 12, E = ($, V, j, Lt, Ot, mt) => K({ x: $, y: V, text: j, fs: T, bold: o.bold, italic: o.italic, horz: Lt, vert: Ot, offsetX: 10, offsetY: mt }), D = Me(L, C), W = G(i, { id: "price", text: D, price: L, digits: C }), H = nt(A), I = G(i, { id: "bars-range", text: H, bars: A }), P = [
      E(r.start.x, r.end.y, W, A > 0 ? "right" : "left", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10),
      E(r.end.x, r.start.y, I, A > 0 ? "left" : "right", L > 0 ? "top" : "bottom", L > 0 ? 10 : 8)
    ];
    if (A !== 0) {
      const $ = Math.abs(L / A), V = nt(Number($.toFixed(7))), j = G(i, { id: "gann-ratio", text: V, ratio: $ });
      P.push(E(r.end.x, r.end.y, j, A > 0 ? "left" : "right", L > 0 ? "bottom" : "top", L > 0 ? 8 : 10));
    }
    return P;
  })(), u = ((b = l[l.length - 1]) == null ? void 0 : b.color) ?? "#808080", p = f.right - f.left, y = f.bottom - f.top, x = [
    { t: "clipRect", name: "box", x: f.left, y: f.top, w: p, h: y, idPrefix: "gann-clip-" },
    { t: "rect", x: f.left, y: f.top, w: p, h: y, fill: "transparent" }
  ];
  for (const m of s)
    x.push({ t: "line", a: { x: m.x, y: r.start.y }, b: { x: m.x, y: r.end.y }, stroke: m.color, strokeWidth: m.width, inert: !0 }), x.push({ t: "line", a: { x: r.start.x, y: m.y }, b: { x: r.end.x, y: m.y }, stroke: m.color, strokeWidth: m.width, inert: !0 });
  for (const m of c) x.push({ t: "line", a: m.from, b: m.to, stroke: m.color, strokeWidth: m.width, cap: "round", inert: !0 });
  const g = [];
  for (const m of a) {
    const w = lc(r, m.r, m.prev);
    h > 0 && g.push({ t: "path", d: w.fill, fill: m.color, fillOpacity: h, stroke: "none" }), g.push({ t: "path", d: w.stroke, fill: "none", stroke: m.color, strokeWidth: m.width });
  }
  x.push({ t: "group", clip: "box", inert: !0, items: g });
  for (const m of d) x.push(X(m, u, o.bold, o.italic));
  return x.push(...Ye(n, e)), x;
}
function La(t, e, n, o, i) {
  const [r, l] = t, s = (n + o) * 2, c = l.x - r.x, a = l.y - r.y, f = (i.levels ?? oo).map((g, b) => ({ ...g, index: b + 1 })).filter((g) => g.visible), h = tt(i), d = (g) => g > 1 ? { x: l.x, y: r.y + a / g } : { x: r.x + c * g, y: l.y }, u = (g) => {
    const b = kr(r, l, g), m = Math.hypot(b.x, b.y) || 1;
    return { x: r.x + b.x / m * s, y: r.y + b.y / m * s };
  }, p = [];
  f.forEach((g, b) => {
    g.index < 4 && b < f.length - 1 ? p.push({ from: g.coeff, to: f[b + 1].coeff, color: g.color }) : g.index > 4 && b > 0 && p.push({ from: g.coeff, to: f[b - 1].coeff, color: g.color });
  });
  const y = 12 / 3, x = [{ t: "hit", a: r, b: l, width: 12 }];
  for (const g of f) x.push({ t: "hit", a: r, b: u(g.coeff), width: 12 });
  if (h > 0) for (const g of p) x.push({ t: "polygon", pts: [r, u(g.from), u(g.to)], fill: g.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const g of f) {
    const b = u(g.coeff), m = d(g.coeff);
    x.push({ t: "line", a: r, b, stroke: g.color, strokeWidth: bt(g, i), dash: Et(g, i) }), i.showLabels !== !1 && x.push({ t: "text", x: m.x + y, y: m.y, text: g.label ?? Nt(g.coeff), size: 12, fill: g.color, anchor: "start", baseline: "central", inert: !0 });
  }
  return x.push(...Ye(e, t)), x;
}
function Aa(t, e, n, o, i) {
  const { left: r, right: l, top: s, bottom: c, h: a, v: f, fanLines: h } = wr(t, e, i), d = dt(e[0], e[1]), u = R(o), p = o.fillBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)) : 0, y = o.fillVertBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.vertTransparency ?? 80)) / 100)) : 0, x = o.fans ?? { color: "#9C9C9C" }, g = (m, w, k, v, M, L, A, C) => X(K({ x: m, y: w, text: k, fs: 12, horz: M, vert: L, offsetX: A, offsetY: C }), v), b = [{ t: "rect", x: r, y: s, w: Math.max(1, l - r), h: Math.max(1, c - s), fill: "transparent" }];
  a.forEach((m, w) => {
    w > 0 && p > 0 && b.push({ t: "rect", x: r, y: Math.min(m.y, a[w - 1].y), w: l - r, h: Math.abs(m.y - a[w - 1].y), fill: m.color, fillOpacity: p, inert: !0 }), b.push({ t: "line", a: { x: r, y: m.y }, b: { x: l, y: m.y }, stroke: m.color, strokeWidth: o.width, dash: u }), o.showLeftLabels !== !1 && b.push(g(r, m.y, Nt(m.coeff), m.color, "right", "middle", 5, 0)), o.showRightLabels !== !1 && b.push(g(l, m.y, Nt(m.coeff), m.color, "left", "middle", 5, 0));
  }), f.forEach((m, w) => {
    w > 0 && y > 0 && b.push({ t: "rect", x: Math.min(m.x, f[w - 1].x), y: s, w: Math.abs(m.x - f[w - 1].x), h: c - s, fill: m.color, fillOpacity: y, inert: !0 }), b.push({ t: "line", a: { x: m.x, y: s }, b: { x: m.x, y: c }, stroke: m.color, strokeWidth: o.width, dash: u }), o.showTopLabels !== !1 && b.push(g(m.x, s, Nt(m.coeff), m.color, "center", "bottom", 0, 3)), o.showBottomLabels !== !1 && b.push(g(m.x, c, Nt(m.coeff), m.color, "center", "top", 0, 5));
  });
  for (const [m, w] of h) b.push({ t: "line", a: m, b: w, stroke: x.color, strokeWidth: o.width, dash: u, inert: !0 });
  return b.push(...Ye(n, d)), b;
}
function Ta(t, e, n, o, i) {
  const r = Mr(t, e);
  if (!r) return [];
  const l = pe(r.pivot, r.dir, o), s = Math.hypot(r.dir.x, r.dir.y) || 1, c = (g) => i.extendLines ? { x: g.x - r.dir.x / s * o * 4, y: g.y - r.dir.y / s * o * 4 } : g, a = R(i), f = lt(i, Rt), h = tt(i), d = (g, b) => ({ x: r.mid.x + r.half.x * g * b, y: r.mid.y + r.half.y * g * b }), u = [];
  let p = 0;
  for (const g of f)
    u.push({ from: p, to: g.coeff, color: g.color }), p = g.coeff;
  const y = [1, -1], x = [{ t: "hit", a: r.pivot, b: l, width: 12 }];
  for (const g of y) for (const b of f) {
    const m = d(b.coeff, g);
    x.push({ t: "hit", a: m, b: pe(m, r.dir, o), width: 12 });
  }
  if (h > 0)
    for (const g of y) for (const b of u) {
      const m = d(b.from, g), w = d(b.to, g);
      x.push({ t: "polygon", pts: [c(m), pe(m, r.dir, o), pe(w, r.dir, o), c(w)], fill: b.color, fillOpacity: h, stroke: "none", inert: !0 });
    }
  x.push({ t: "line", a: e[1], b: e[2], stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" }), x.push({ t: "line", a: c(r.pivot), b: l, stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" });
  for (const g of y) for (const b of f)
    x.push({ t: "line", a: c(d(b.coeff, g)), b: pe(d(b.coeff, g), r.dir, o), stroke: b.color, strokeWidth: bt(b, i), dash: Et(b, i), cap: "round" });
  return x.push(...Ye(n, e)), x;
}
const Po = {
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
}, Sa = /* @__PURE__ */ new Set([
  "polyline"
]);
function Ca(t, e, n, o) {
  const i = [];
  if (o.showWave !== !1)
    i.push({ t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, o.width) }), i.push({ t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: R(o), join: "round", cap: "round" });
  else
    for (const r of e) i.push({ t: "circle", cx: r.x, cy: r.y, r: 12, fill: "transparent", stroke: "none" });
  for (const r of dr(t, e, n))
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
function ll(t, e) {
  const n = t[e - 1] ?? t[e + 1] ?? t[e], o = t[e + 1] ?? t[e - 1] ?? t[e];
  return t[e].y <= Math.min(n.y, o.y) ? -8 : 16;
}
function kn(t, e, n, o, i) {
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
function Ct(t, e, n, o) {
  const i = e - t;
  if (Math.abs(i) < 1e-12) return "∞";
  const r = Math.pow(10, o);
  return nt(Math.round(Math.abs((n - e) / i) * r) / r);
}
function Zn(t, e, n, o) {
  return [
    { t: "hit", a: t, b: e, width: 12 },
    { t: "line", a: t, b: e, stroke: n, strokeWidth: o, dash: "2 3" }
  ];
}
function ve(t, e, n, o, i, r) {
  return [
    ...Zn(t[e], t[n], r.bg, o),
    kn((t[e].x + t[n].x) / 2, (t[e].y + t[n].y) / 2, 0, i, r)
  ];
}
const Ae = (t) => ({ bg: t.color, fg: t.textColor ?? "#ffffff", fontSize: t.fontSize ?? 12, bold: t.bold, italic: t.italic });
function sl(t, e, n) {
  const o = Ae(n), i = [];
  return t.forEach((r, l) => {
    e[l] && i.push(kn(r.x, r.y, ll(t, l) < 0 ? -5 : 5, e[l], o));
  }), i;
}
const Xe = (t) => ({ t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: 12 });
function Pa(t, e, n, o) {
  const i = Ae(o), r = t.points.map((s) => s.price), l = [
    Xe(e),
    { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: R(o), join: "round" }
  ];
  return e.length >= 3 && l.push(...ve(e, 0, 2, o.width, Ct(r[0], r[1], r[2], 3), i)), e.length >= 4 && l.push(...ve(e, 1, 3, o.width, Ct(r[1], r[2], r[3], 3), i)), l.push(...sl(e, Po[t.kind], o)), n && l.push({ t: "anchors", pts: e }), l;
}
function Ba(t, e, n, o) {
  const i = t.kind === "cypher-pattern", r = Ae(o), l = o.backgroundColor ?? o.color, s = o.fillBackground === !1 ? 0 : tt(o), c = t.points.map((f) => f.price), a = [];
  if (s > 0 && e.length >= 3 && a.push({ t: "polygon", pts: [e[0], e[1], e[2]], fill: l, fillOpacity: s, stroke: "none" }), s > 0 && e.length >= 5 && a.push({ t: "polygon", pts: [e[2], e[3], e[4]], fill: l, fillOpacity: s, stroke: "none" }), a.push(Xe(e), { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: R(o), join: "round" }), e.length >= 3 && a.push(...ve(e, 0, 2, 1, Ct(c[0], c[1], c[2], 3), r)), e.length >= 4 && a.push(...ve(e, 1, 3, 1, i ? Ct(c[1], c[0], c[3], 3) : Ct(c[1], c[2], c[3], 3), r)), e.length >= 5) {
    const f = i ? Ct(c[0], c[2], c[4], 3) : Ct(c[0], c[1], c[4], 3);
    a.push(
      ...Zn(e[0], e[4], o.color, 1),
      ...Zn(e[2], e[4], o.color, 1),
      kn((e[2].x + e[4].x) / 2, (e[2].y + e[4].y) / 2, 0, Ct(c[2], c[3], c[4], 3), r),
      kn((e[0].x + e[4].x) / 2, (e[0].y + e[4].y) / 2, 0, f, r)
    );
  }
  return a.push(...sl(e, Po[t.kind], o)), n && a.push({ t: "anchors", pts: e }), a;
}
function Ea(t, e, n, o) {
  const i = Ae(o), r = t.points.map((s) => s.price), l = [
    Xe(e),
    { t: "polyline", pts: e, fill: "none", stroke: o.color, strokeWidth: o.width, dash: R(o), join: "round" }
  ];
  return e.length >= 4 && l.push(...ve(e, 1, 3, o.width, Ct(r[1], r[2], r[3], 2), i)), e.length >= 6 && l.push(...ve(e, 3, 5, o.width, Ct(r[3], r[4], r[5], 2), i)), n && l.push({ t: "anchors", pts: e }), l;
}
function te(t, e, n, o) {
  const i = o.fontSize / 3, r = Gt(n, o.fontSize, !!o.bold, !!o.italic) + 2 * i, l = o.fontSize + 2 * i, s = e ? t.y - 5 - l : t.y + 5;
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
function Ia(t, e, n) {
  const [o, i, r, l] = t, s = Ae(n);
  let c = null;
  if (Math.abs(r.x - o.x) >= 1 && Math.abs(l.x - i.x) >= 1) {
    const f = (r.y - o.y) / (r.x - o.x), h = (l.y - i.y) / (l.x - i.x);
    if (Math.abs(f - h) >= 1e-6) {
      let d = Math.min(o.x, i.x, r.x, l.x), u = { x: d, y: o.y + (d - o.x) * f }, p = { x: d, y: i.y + (d - i.x) * h };
      const y = (i.y - o.y + (o.x * f - i.x * h)) / (f - h);
      y < d && (d = Math.max(o.x, i.x, r.x, l.x), u = { x: d, y: o.y + (d - o.x) * f }, p = { x: d, y: i.y + (d - i.x) * h }), c = [u, p, { x: y, y: o.y + (y - o.x) * f }];
    }
  }
  const a = [Xe(t)];
  return c && a.push({
    t: "polygon",
    pts: c,
    fill: n.fillBackground === !1 ? "none" : n.backgroundColor ?? n.color,
    fillOpacity: tt({ ...n, transparency: n.transparency ?? 85 }),
    stroke: n.color,
    strokeWidth: n.width,
    dash: R({ ...n, lineStyle: "dotted" }),
    inert: !0
  }), a.push(
    { t: "polyline", pts: t, fill: "none", stroke: n.color, strokeWidth: n.width, join: "round" },
    te(o, i.y > o.y, "A", s),
    te(i, i.y < o.y, "B", s),
    te(r, r.y < i.y, "C", s),
    te(l, l.y < r.y, "D", s)
  ), e && a.push({ t: "anchors", pts: t }), a;
}
function oi(t, e, n, o) {
  const i = { x: e.x - t.x, y: e.y - t.y }, r = { x: o.x - n.x, y: o.y - n.y }, l = i.x * r.y - i.y * r.x;
  if (Math.abs(l) < 1e-9) return null;
  const s = ((n.x - t.x) * i.y - (n.y - t.y) * i.x) / l;
  return s < 0 || s > 1 ? null : { x: n.x + r.x * s, y: n.y + r.y * s };
}
function $a(t, e, n, o = null) {
  const i = tt({ ...n, transparency: n.transparency ?? 85 }), r = n.backgroundColor ?? n.color, [l, s, c, a, f, h, d] = t, u = oi(c, f, l, s), p = oi(c, f, h, d), y = (m, w) => ({ x: m.x + (w.x - m.x) * 10, y: m.y + (w.y - m.y) * 10 }), x = Ae(n), g = (m, w, k) => ({ t: "polygon", pts: [m, w, k], fill: r, fillOpacity: i, stroke: "none", inert: !0 }), b = [Xe(t)];
  return n.fillBackground !== !1 && (b.push(g(c, a, f)), u && b.push(g(u, s, c)), p && b.push(g(f, h, p))), b.push(
    { t: "line", a: u ?? y(f, c), b: p ?? y(c, f), stroke: n.color, strokeWidth: n.width, dash: R({ ...n, lineStyle: "dotted" }), inert: !0 },
    { t: "polyline", pts: t, fill: "none", stroke: n.color, strokeWidth: n.width, dash: R(n), join: "round" },
    te(s, s.y < l.y, G(o, { id: "caption", text: "Left Shoulder" }), x),
    te(a, a.y < c.y, G(o, { id: "caption", text: "Head" }), x),
    te(h, h.y < f.y, G(o, { id: "caption", text: "Right Shoulder" }), x)
  ), e && b.push({ t: "anchors", pts: t }), b;
}
function Ra(t, e = 5) {
  if (t.length < 2) return t;
  const n = Math.max(1, e), o = [t[0]];
  for (let r = 1; r < t.length; r++) {
    const l = t[r].x - t[r - 1].x, s = t[r].y - t[r - 1].y, c = Math.hypot(l, s), a = Math.min(5, Math.floor(c / n));
    for (let f = 0; f < a - 1; f++) o.push({ x: t[r - 1].x + l / a * f, y: t[r - 1].y + s / a * f });
    o.push(t[r]);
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
function za(t, e, n, o, i = null) {
  if (t.kind === "triangle-pattern" && e.length >= 4) return Ia(e, n, o);
  if (t.kind === "head-and-shoulders" && e.length >= 7) return $a(e, n, o, i);
  if (t.kind === "abcd-pattern" && e.length >= 2) return Pa(t, e, n, o);
  if ((t.kind === "xabcd-pattern" || t.kind === "cypher-pattern") && e.length >= 2) return Ba(t, e, n, o);
  if (t.kind === "three-drives-pattern" && e.length >= 2) return Ea(t, e, n, o);
  if (t.kind.startsWith("elliott-")) return Ca(t, e, n, o);
  const r = Po[t.kind], l = Sa.has(t.kind) && t.closed === !0, s = t.kind === "highlighter", c = t.kind === "brush" || s, a = o.width, f = c ? Ra(e) : e, h = c ? void 0 : R(o), d = c && e.length > 1 ? [e[0], e[e.length - 1]] : e, u = [];
  if (l) {
    const p = o.backgroundColor ?? o.color, y = o.fillBackground !== void 0 ? tt(o) : 0.08;
    u.push(
      { t: "polygon", pts: f, fill: p, fillOpacity: y, stroke: "transparent", strokeWidth: 12 },
      { t: "polygon", pts: f, fill: p, fillOpacity: y, stroke: o.color, strokeWidth: o.width, dash: h, join: "round" }
    );
  } else {
    t.kind === "brush" && o.fillBackground === !0 && u.push({ t: "polygon", pts: f, fill: o.backgroundColor ?? o.color, fillOpacity: tt(o), stroke: "none", inert: !0 }), u.push(
      { t: "polyline", pts: f, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, a) },
      { t: "polyline", pts: f, fill: "none", stroke: o.color, strokeWidth: a, strokeOpacity: s ? 0.2 : 1, dash: h, join: "round", cap: "round" }
    );
    const p = (x, g) => {
      const b = Math.hypot(g.x - x.x, g.y - x.y), w = (o.lineStyle ?? "solid") === "solid" && b >= 1 ? { x: x.x + (g.x - x.x) * (b + o.width / 2) / b, y: x.y + (g.y - x.y) * (b + o.width / 2) / b } : g;
      return { t: "path", d: Pn(x, w, o.width), fill: "none", stroke: o.color, strokeWidth: o.width, dash: h, join: "round", cap: "round", inert: !0 };
    }, y = t.kind === "path" || t.kind === "brush";
    y && f.length > 1 && (o.leftEnd ?? 0) === 1 && u.push(p(f[1], f[0])), y && f.length > 1 && (o.rightEnd ?? (t.kind === "path" ? 1 : 0)) === 1 && u.push(p(f[f.length - 2], f[f.length - 1]));
  }
  return r && e.forEach((p, y) => {
    u.push({ t: "text", x: p.x, y: p.y + ll(e, y), text: r[y] ?? String(y + 1), size: 11, fill: o.color, anchor: "middle" });
  }), n && u.push({ t: "anchors", pts: d }), u;
}
function Da(t) {
  return t < 92 ? 18 : Math.min(Math.max(t * 0.25, 18), 106, t * 0.9);
}
function Oa(t, e, n) {
  const [o, i] = t, r = Math.hypot(i.x - o.x, i.y - o.y), l = n.fontSize ?? 16, s = (T, E, D) => n.text ? [{
    t: "text",
    x: T,
    y: E,
    text: n.text,
    anchor: D,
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
  const a = i.x - c.x, f = i.y - c.y, h = Math.hypot(a, f), d = a / h, u = f / h, p = -u, y = d, x = Da(h), g = h >= 35 ? 0.1 : 0, b = [
    { x: 0, y: 0 },
    { x: h - x + x * g, y: 1.22 * x / 4 },
    { x: h - x, y: 1.22 * x / 2 },
    { x: h, y: 0 }
  ], m = (T, E) => ({ x: c.x + d * T.x + p * T.y * E, y: c.y + u * T.x + y * T.y * E }), w = [
    ...b.map((T) => m(T, 1)),
    ...b.slice(0, b.length - 1).reverse().map((T) => m(T, -1))
  ], k = Math.min(5, Math.max(2, Math.round(0.02 * h))), v = Math.atan2(a, f);
  let M = o.x, L = o.y, A = "middle";
  v > -Math.PI / 4 && v < Math.PI / 4 ? L -= 8 : v > 3 * Math.PI / 4 || v < -3 * Math.PI / 4 ? L += 8 + l : v < 0 ? (M += 10, A = "start", L += l * 0.35) : (M -= 10, A = "end", L += l * 0.35);
  const C = [
    { t: "hit", a: c, b: i, width: Math.max(12, 1.22 * x / 2) },
    { t: "polygon", pts: w, fill: n.color, stroke: n.color, strokeWidth: k, join: "round", cap: "round" },
    ...s(M, L, A)
  ];
  return e && C.push({ t: "anchors", pts: t }), C;
}
function Wa(t, e) {
  if (e === "left" || e === "right") {
    const s = e === "left" ? 1 : -1, c = 19.5 / 2;
    return `M ${t.x} ${t.y} L ${t.x + s * 12} ${t.y + c} L ${t.x + s * 12} ${t.y + 5} L ${t.x + s * 22} ${t.y + 5} L ${t.x + s * 22} ${t.y - 5} L ${t.x + s * 12} ${t.y - 5} L ${t.x + s * 12} ${t.y - c} Z`;
  }
  const n = e === "up" ? 1 : -1, o = n * 12, i = n * 10, r = 19.5 / 2, l = 5;
  return `M ${t.x} ${t.y} L ${t.x + r} ${t.y + o} L ${t.x + l} ${t.y + o} L ${t.x + l} ${t.y + o + i} L ${t.x - l} ${t.y + o + i} L ${t.x - l} ${t.y + o} L ${t.x - r} ${t.y + o} Z`;
}
function nn(t, e, n, o, i) {
  const r = e[0], l = Dr(t, r), s = o.fontSize ?? 14, c = [{ t: "path", d: Wa(r, i), fill: o.color }];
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
const ii = 22, on = 17, zn = 12, Fa = 5;
function _a(t, e, n) {
  const o = t[0], i = o.y - ii, r = o.x, l = [
    { x: r, y: i },
    { x: r + on, y: i },
    { x: r + on - Fa, y: i + zn / 2 },
    { x: r + on, y: i + zn },
    { x: r, y: i + zn }
  ], s = [
    // fat transparent hit target over pole + banner
    { t: "rect", x: r - 6, y: i - 6, w: on + 12, h: ii + 12, fill: "transparent" },
    { t: "line", a: { x: r, y: i }, b: { x: r, y: o.y }, stroke: n.color, strokeWidth: Math.max(2, n.width + 1), cap: "round" },
    { t: "polygon", pts: l, fill: n.color, stroke: n.color, strokeWidth: 1, join: "round" }
  ];
  return e && s.push({ t: "anchors", pts: [o] }), s;
}
function Na(t, e, n, o, i) {
  const r = e[0], l = el(t.points[0].price, i), s = o.fontSize ?? 14, c = nl(l, r, s), a = 100 - (o.transparency ?? 0), f = o.borderColor ?? o.color, h = [
    { t: "path", d: Xc(c), fill: Dt(yt(o.backgroundColor ?? o.color).hex, a), stroke: f, strokeWidth: 2, join: "round" },
    { t: "text", x: c.x + 10, y: c.y + c.h / 2 + Math.floor(0.35 * s), text: l, size: s, weight: "bold", fill: o.textColor ?? "#ffffff", pre: !0 },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: Dt(yt(f).hex, a), stroke: "#0f0f0f", strokeWidth: 1 }
  ];
  return n && h.push({ t: "anchors", pts: [r] }), h;
}
const Ha = 28;
function Ya(t, e, n) {
  const [o] = e, i = t.style.fontSize ?? Ha, r = i / 2, l = [];
  return n && l.push({ t: "rect", x: o.x - r - 2, y: o.y - r - 2, w: i + 4, h: i + 4, fill: "none", stroke: "#2962ff", strokeWidth: 1, dash: "3 3", rx: 3 }), l.push({ t: "glyph", x: o.x - r, y: o.y - r, size: i, glyph: t.glyph ?? "", color: t.style.color }), [{ t: "group", items: l }];
}
const Ua = "#089981", Va = "#f23645";
function Ga(t, e) {
  const n = [];
  for (const o of t) {
    const i = o.up ? Ua : Va, r = Math.min(o.openY, o.closeY), l = Math.max(1, Math.abs(o.closeY - o.openY));
    n.push(
      { t: "line", a: { x: o.x, y: o.highY }, b: { x: o.x, y: o.lowY }, stroke: i, strokeWidth: 1 },
      { t: "rect", x: o.x - e / 2, y: r, w: e, h: l, fill: i }
    );
  }
  return n;
}
function Xa(t, e, n, o, i) {
  if (t.kind !== "bar-pattern") return [];
  const [r, l] = e, s = Rr(t, e, i), c = n ? [{ t: "anchors", pts: e }] : [];
  if (!s) {
    const h = { stroke: "#808080", strokeWidth: 1, inert: !0 };
    return [
      { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: 99999 }, ...h },
      { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: 99999 }, ...h },
      { t: "line", a: r, b: l, ...h },
      ...c
    ];
  }
  const a = o.color, f = O(o);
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
function ri(t) {
  let e = t >>> 0;
  return () => {
    e += 1831565813;
    let n = Math.imul(e ^ e >>> 15, 1 | e);
    return n ^= n + Math.imul(n ^ n >>> 7, 61 | n), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
const li = 14;
function ja(t, e, n, o, i) {
  if (t.kind !== "ghost-feed") return [];
  if (t.ghost && i && t.points.length >= 2) {
    const v = t.ghost.amplitude, M = Math.max(0, Math.min(1, (o.variance ?? 50) / 100)), L = [];
    let A = 8, C = !1;
    for (let T = 0; T < t.points.length - 1; T++) {
      const E = i.timeToBarIndex(t.points[T].time), D = i.timeToBarIndex(t.points[T + 1].time);
      if (E == null || D == null || E === D) continue;
      C = !0;
      const W = e[T].x <= e[T + 1].x, H = i.priceToY(W ? t.points[T].price : t.points[T + 1].price), I = i.priceToY(W ? t.points[T + 1].price : t.points[T].price);
      if (H == null || I == null) continue;
      const P = Math.min(E, D), $ = Math.abs(D - E) - (T === 0 ? 0 : 1), V = $ > 1 ? (I - H) / ($ - 1) : 0;
      for (let j = 0; j < $; j++) {
        const Lt = i.barIndexToTime(P + j), Ot = Lt == null ? null : i.timeToX(Lt);
        if (Ot == null) continue;
        if (j > 0) {
          const Ce = i.barIndexToTime(P + j - 1), Pe = Ce == null ? null : i.timeToX(Ce);
          Pe != null && (A = Math.abs(Ot - Pe) || A);
        }
        const mt = i.yToPrice(H + j * V);
        if (mt == null) continue;
        const ae = ri((t.ghost.seed ^ Math.imul(T, 2654435769) ^ Math.imul(j, 2654435761)) >>> 0), Te = v * (1 - 2 * ae()) * M, At = Math.max(1e-9, v * (1 + (0.5 - ae()) * M)), wt = Te - At / 2, jt = wt + ae() * At, qt = wt + ae() * At, Se = i.priceToY(mt + jt), Wt = i.priceToY(mt + wt + At), qe = i.priceToY(mt + wt), Ze = i.priceToY(mt + qt);
        Se == null || Wt == null || qe == null || Ze == null || L.push({ x: Ot, openY: Se, highY: Wt, lowY: qe, closeY: Ze, up: qt >= jt });
      }
    }
    if (C) {
      const T = Math.floor(0.3 * A), E = o.ghostCandle ?? Il, D = i.priceToY(t.points[0].price), W = i.priceToY(t.points[0].price + v), H = D != null && W != null ? Math.abs(W - D) : 10, I = [];
      for (const $ of L)
        E.drawWick && I.push({ t: "line", a: { x: $.x, y: $.highY }, b: { x: $.x, y: $.lowY }, stroke: E.wickColor, strokeWidth: 1 }), I.push({
          t: "rect",
          x: Math.round($.x) - T - 0.5,
          y: Math.min($.openY, $.closeY),
          w: 2 * T + 1,
          h: Math.max(1, Math.abs($.closeY - $.openY)),
          fill: $.up ? E.upColor : E.downColor,
          stroke: E.drawBorder ? $.up ? E.borderUpColor : E.borderDownColor : "none",
          strokeWidth: 1
        });
      const P = [
        { t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, H * 2) },
        { t: "polyline", pts: e, fill: "none", stroke: "#808080", strokeWidth: 1, inert: !0 },
        { t: "group", inert: !0, opacity: 1 - (o.transparency ?? 50) / 100, items: I }
      ];
      return n && P.push({ t: "anchors", pts: e }), P;
    }
  }
  const [r, l] = e, s = Math.min(r.x, l.x), c = Math.max(r.x, l.x), a = Math.min(r.y, l.y), f = Math.max(r.y, l.y), h = c - s, d = f - a, u = Math.round((t.points[0].price + t.points[1].price) * 1e3) ^ ((F(t.points[0].time) ?? 0) | 0), p = ri(u), y = h / li, x = Math.max(1, y * 0.6), g = d * 0.06, b = d * 0.12;
  let m = a + d / 2;
  const w = [];
  for (let v = 0; v < li; v++) {
    const M = m, L = (p() - 0.5) * 2 * b;
    let A = M + L;
    A = Math.max(a + g, Math.min(f - g, A));
    const C = Math.min(M, A) - p() * g, T = Math.max(M, A) + p() * g;
    w.push({ x: s + y * (v + 0.5), openY: M, highY: C, lowY: T, closeY: A, up: A <= M }), m = A;
  }
  const k = [
    { t: "rect", x: s, y: a, w: h, h: d, fill: o.color, fillOpacity: 0.04, stroke: o.color, strokeWidth: o.width, dash: "4 3" },
    // dotted guide line through the walk's midline (matches the icon)
    { t: "line", a: { x: s, y: a + d / 2 }, b: { x: c, y: a + d / 2 }, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3", inert: !0 },
    { t: "group", inert: !0, items: Ga(w, x) }
  ];
  if (n)
    for (const v of dt(r, l))
      k.push({ t: "circle", cx: v.x, cy: v.y, r: 6, fill: "#fff", stroke: o.color, strokeWidth: 1.5, cursor: "nwse-resize" });
  return k;
}
const qa = "#2e2e2e", Za = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" };
function Ka(t, e, n, o) {
  const i = n / 2, r = 10 + i, l = Math.min(t.y, e.y), s = Math.max(t.y, e.y);
  let c;
  if (t.y > e.y) {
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
function Bo(t, e, n, o, i) {
  const r = (f) => f !== !1, l = [], s = (f, h) => l.push(G(n, { id: "stats-row", text: f, row: l.length, parts: h })), [c, a] = t.points;
  if (!c || !a) return l;
  if (o) {
    const f = c.price, h = a.price, d = h - f, u = (n == null ? void 0 : n.pipSize()) ?? 0.01, p = Math.max(0, Math.min(8, Math.round(-Math.log10(u)))), y = r(e.showPriceRange), x = r(e.showPercentPriceRange), g = r(e.showPipsPriceRange);
    let b = "";
    const m = f !== 0 ? 100 * d / Math.abs(f) : null;
    if (y && (b += Me(d, p)), x) {
      const k = m ?? 0;
      y && (b += " ("), b += Le(Math.round(k * 100) / 100, 2), y && (b += ")");
    }
    const w = Math.round(d / u);
    if (g && (y ? b += x ? " " : ", " : x && (b += ", "), b += Me(w, 0)), b) {
      const k = Pt(n, { id: "price-range", text: b, change: d, percent: m, pips: w, digits: p, price0: f, price1: h });
      s(k.text, [k]);
    }
  }
  if (i) {
    const f = r(e.showBarsRange), h = r(e.showDateTimeRange), d = r(e.showVolume), u = F(c.time), p = F(a.time), y = (n == null ? void 0 : n.timeToBarIndex(c.time)) ?? null, x = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, g = [];
    if (f && y != null && x != null) {
      const b = x - y, m = `${nt(b)} bars`;
      g.push({ kind: "bars", part: Pt(n, { id: "bars-range", text: m, bars: b }) });
    }
    if (h && u != null && p != null) {
      const b = xo(u, p, (n == null ? void 0 : n.timeInfo().intraday) ?? !0), m = yo(b);
      g.push({ kind: "span", part: Pt(n, { id: "time-span", text: m, seconds: b }) });
    }
    if (g.length) {
      const b = g.map((m) => m.part);
      if (g.every((m) => m.part.text === "")) s("", b);
      else {
        let m = "";
        for (const w of g)
          w.part.text && (w.kind === "bars" ? m += w.part.text : m += (m ? ", " : "") + w.part.text);
        m && s(m, b);
      }
    }
    if (d && n && u != null && p != null) {
      const b = $n(n.bars(), Math.min(u, p), Math.max(u, p));
      let m = 0, w = !1;
      for (const k of b)
        k.volume != null && (m += k.volume, w = !0);
      if (w) {
        const k = `Vol ${Fl(m)}`, v = Pt(n, { id: "volume", text: k, volume: m });
        s(v.text, [v]);
      }
    }
  }
  return l;
}
function Qa(t, e, n, o, i, r) {
  if (!i.length) return [];
  const l = r.fontSize ?? 12, s = l * 0.4 + l / 3, c = l * 0.2 + l / 3, a = i.map((p) => xt(p, l)), f = (a.length ? Math.max(...a) : 0) + s * 2, h = l * i.length + 8 * Math.max(0, i.length - 1) + c * 2, d = Ka(e, n, h, o), u = [];
  return r.fillLabelBackground !== !1 && u.push({ t: "rect", x: t - f / 2, y: d - h / 2, w: f, h, rx: 4, fill: r.labelBackgroundColor ?? qa, shadow: Za }), i.forEach((p, y) => {
    u.push({ t: "text", x: t, y: d - h / 2 + c + y * (l + 8) + l / 2, text: p, size: l, fill: r.textColor ?? "#ffffff", anchor: "middle", baseline: "central" });
  }), [{ t: "group", inert: !0, items: u }];
}
function cl(t, e, n) {
  const o = n.text ?? "";
  if (o === "") return null;
  const i = n.customTextSize ?? 12, r = o.split(`
`), l = Math.ceil(i), s = Math.round((t.y + e.y) / 2);
  return { x: (t.x + e.x) / 2, cy: s, top: s - r.length * l / 2, lines: r, lineH: l, fs: i };
}
function Ja(t, e, n) {
  const o = cl(t, e, n);
  if (!o || !Ve(o.lines)) return { items: [], clip: void 0 };
  const i = o.fs / 3, r = Ni({ x: o.x, y: o.cy }, 0, o.lines, o.fs, o.lineH, i, i, "middle", "center", !!n.customTextBold, !!n.customTextItalic);
  return r.length ? { items: [{ t: "clip", name: "text", polys: [r] }], clip: "text" } : { items: [], clip: void 0 };
}
function tf(t, e, n) {
  const o = cl(t, e, n);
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
function ef(t) {
  return t.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (t.transparency ?? 85)) / 100));
}
function Eo(t, e, n, o, i) {
  const r = ef(i);
  return { t: "rect", x: t, y: e, w: n, h: o, fill: r > 0 ? i.backgroundColor ?? i.color : "transparent", fillOpacity: r > 0 ? r : 1 };
}
const Yt = (t, e, n) => ({ t: "line", a: t, b: e, stroke: n.color, strokeWidth: n.width, cap: "round" }), Mn = (t, e, n) => ({
  t: "path",
  d: Pn(t, e, n.width),
  fill: "none",
  stroke: n.color,
  strokeWidth: n.width,
  cap: "round",
  join: "round"
});
function Io(t, e, n, o, i, r, l, s, c) {
  const a = Ja(n, o, s), f = [
    ...a.items,
    ...t,
    { t: "group", clip: a.clip, items: e },
    ...Qa((n.x + o.x) / 2, n, o, l, c, s),
    ...tf(i[0], i[1], s)
  ];
  return r && f.push({ t: "anchors", pts: i }), f;
}
function nf(t, e, n, o, i, r, l) {
  if (t.kind !== "price-range") return [];
  const [s, c] = e, a = r.extendLeft ? 0 : Math.min(s.x, c.x), f = r.extendRight ? o : Math.max(s.x, c.x), h = Math.round((s.x + c.x) / 2), d = Bo(t, r, l, !0, !1), u = [Yt({ x: h, y: s.y }, { x: h, y: c.y }, r)];
  Math.abs(c.y - s.y) >= 15 * r.width && u.push(Mn({ x: h, y: s.y }, { x: h, y: c.y }, r));
  const p = [
    Eo(a, Math.min(s.y, c.y), Math.max(1, f - a), Math.abs(c.y - s.y), r),
    Yt({ x: a, y: s.y }, { x: f, y: s.y }, r),
    Yt({ x: a, y: c.y }, { x: f, y: c.y }, r)
  ];
  return Io(p, u, s, c, e, n, i, r, d);
}
function of(t, e, n, o, i, r) {
  if (t.kind !== "date-range") return [];
  const [l, s] = e, c = i.extendTop ? 0 : Math.min(l.y, s.y), a = i.extendBottom ? o : Math.max(l.y, s.y), f = Math.round((l.y + s.y) / 2), h = Bo(t, i, r, !1, !0), d = [Yt({ x: l.x, y: f }, { x: s.x, y: f }, i)];
  Math.abs(s.x - l.x) >= 15 * i.width && d.push(Mn({ x: l.x, y: f }, { x: s.x, y: f }, i));
  const u = [
    Eo(Math.min(l.x, s.x), c, Math.max(1, Math.abs(s.x - l.x)), Math.max(1, a - c), i),
    Yt({ x: l.x, y: c }, { x: l.x, y: a }, i),
    Yt({ x: s.x, y: c }, { x: s.x, y: a }, i)
  ];
  return Io(u, d, l, s, e, n, o, i, h);
}
function rf(t, e, n, o, i, r) {
  if (t.kind !== "date-and-price-range") return [];
  const [l, s] = e, c = Math.round((l.y + s.y) / 2), a = Math.round((l.x + s.x) / 2), f = Bo(t, i, r, !0, !0), h = i.drawBorder ? i.borderWidth ?? 1 : 0, d = h / 2, u = l.x + Math.sign(s.x - l.x) * d, p = s.x + Math.sign(l.x - s.x) * d, y = l.y + Math.sign(s.y - l.y) * d, x = s.y + Math.sign(l.y - s.y) * d, g = [Eo(Math.min(l.x, s.x), Math.min(l.y, s.y), Math.max(1, Math.abs(s.x - l.x)), Math.max(1, Math.abs(s.y - l.y)), i)];
  h > 0 && g.push({ t: "rect", x: Math.min(l.x, s.x), y: Math.min(l.y, s.y), w: Math.abs(s.x - l.x), h: Math.abs(s.y - l.y), fill: "none", stroke: i.borderColor ?? i.color, strokeWidth: h });
  const b = [
    Yt({ x: u, y: c }, { x: p, y: c }, i),
    Yt({ x: a, y }, { x: a, y: x }, i)
  ];
  return Math.abs(s.x - l.x) >= 25 * i.width && b.push(Mn({ x: u, y: c }, { x: p, y: c }, i)), Math.abs(s.y - l.y) >= 25 * i.width && b.push(Mn({ x: a, y }, { x: a, y: x }, i)), Io(g, b, l, s, e, n, o, i, f);
}
function lf(t, e, n, o, i, r) {
  const l = i.regressionLines ?? Ti, s = Ar(t, r, o);
  if (!s) {
    const d = [{ t: "line", a: e[0], b: e[1], stroke: l.base.color, strokeWidth: l.base.width, dash: R({ ...i, lineStyle: l.base.style }), cap: "round" }];
    return n && d.push({ t: "anchors", pts: e }), d;
  }
  const c = [
    { seg: s.lower, st: l.down },
    { seg: s.center, st: l.base },
    { seg: s.upper, st: l.up }
  ].filter((d) => !!d.seg && d.st.visible), a = tt(i), f = [];
  a > 0 && c.slice(1).forEach((d, u) => {
    const p = c[u].seg;
    f.push({ t: "polygon", pts: [p[0], p[1], d.seg[1], d.seg[0]], fill: d.st.color, fillOpacity: a, stroke: "none", inert: !0 });
  });
  for (const d of c)
    f.push(
      { t: "hit", a: d.seg[0], b: d.seg[1], width: 12 },
      { t: "line", a: d.seg[0], b: d.seg[1], stroke: d.st.color, strokeWidth: d.st.width, dash: R({ ...i, lineStyle: d.st.style }), cap: "round" }
    );
  const h = s.lower;
  if (i.showPearsons !== !1 && h) {
    const d = G(r, {
      id: "pearson",
      text: nt(s.pearsons),
      r: s.pearsons
    });
    f.push({ t: "text", x: h[0].x, y: h[0].y + 4, text: d, anchor: "middle", baseline: "hanging", size: 12, fill: l.down.color, inert: !0 });
  }
  return n && f.push({ t: "anchors", pts: s.anchors }), f;
}
function sf(t, e, n, o, i, r) {
  const l = R(i), s = Cr(t, r), c = [{ t: "circle", cx: e[0].x, cy: e[0].y, r: 12, fill: "transparent" }];
  if (n && c.push({ t: "anchors", pts: e }), s.line.length < 2) {
    const h = { x: o, y: e[0].y };
    return [
      { t: "hit", a: e[0], b: h, width: 12 },
      { t: "line", a: e[0], b: h, stroke: i.color, strokeWidth: i.width, dash: l },
      ...c
    ];
  }
  const a = [], f = (h, d, u, p) => [
    { t: "polyline", pts: h, fill: "none", stroke: "transparent", strokeWidth: 12, join: "round" },
    { t: "polyline", pts: h, fill: "none", stroke: d, strokeWidth: u, dash: p, join: "round" }
  ];
  for (const h of s.bands)
    if (!(h.upper.length < 2 || h.lower.length < 2)) {
      i.fillBackground !== !1 && h.index === 0 && a.push({ t: "polygon", pts: [...h.upper, ...h.lower.slice().reverse()], fill: i.backgroundColor ?? "#4caf50", fillOpacity: tt({ ...i, transparency: i.transparency ?? 95 }), stroke: "none", inert: !0 });
      for (const [d, u] of [["upper", h.upper], ["lower", h.lower]]) {
        const p = Xn(i, h.index, d);
        p.visible && a.push(...f(u, p.color, p.width));
      }
    }
  return a.push(...f(s.line, i.color, i.width, l), ...c), a;
}
const si = (t) => t === "dashed" ? "6 4" : t === "dotted" ? "2 3" : void 0;
function cf(t) {
  return Fi(t, af);
}
function af(t) {
  const e = Math.abs(t), n = (o, i) => `${(t < 0 ? -o : o).toFixed(o >= 100 ? 0 : o >= 10 ? 1 : 2)}${i}`;
  return e >= 1e9 ? n(e / 1e9, "B") : e >= 1e6 ? n(e / 1e6, "M") : e >= 1e3 ? n(e / 1e3, "K") : String(Math.round(t));
}
function al(t, e, n) {
  const o = ho(n.kind, n.style), { left: i, right: r, top: l, bottom: s, vp: c } = t, a = Math.max(1, r - i), f = Math.max(0, Math.min(100, o.percentWidth)) / 100 * a, h = o.placement === "right", d = (y) => {
    const x = e.priceToY(c.lo + (y + 1) * c.step) ?? l, g = e.priceToY(c.lo + y * c.step) ?? s;
    return { y: Math.min(x, g), h: Math.abs(g - x) };
  }, u = [];
  if (o.visible) {
    const y = o.volume === "delta" ? c.maxDelta : c.maxTotal, x = 11;
    c.rows.forEach((g, b) => {
      const m = d(b), w = b >= c.vaFrom && b <= c.vaTo, k = w ? o.vaUpColor : o.upColor, v = w ? o.vaDownColor : o.downColor, M = Math.max(1, m.h - 1), L = (T) => y > 0 ? T / y * f : 0, A = o.volume === "total" ? [{ w: L(g.up + g.down), color: k }] : o.volume === "delta" ? [{ w: L(Math.abs(g.up - g.down)), color: g.up >= g.down ? k : v }] : [{ w: L(g.up), color: k }, { w: L(g.down), color: v }];
      let C = 0;
      for (const T of A) {
        const E = h ? r - C - T.w : i + C;
        u.push({ t: "rect", x: E, y: m.y, w: T.w, h: M, fill: T.color }), C += T.w;
      }
      if (o.showValues && m.h >= x - 2) {
        const T = o.volume === "delta" ? g.up - g.down : g.up + g.down, E = cf(T), D = G(e, { id: "volume", text: E, volume: T });
        u.push({
          t: "text",
          x: h ? r - C - 4 : i + C + 4,
          y: m.y + m.h / 2,
          text: D,
          size: x,
          fill: o.valuesColor,
          anchor: h ? "end" : "start",
          baseline: "central"
        });
      }
    });
  }
  const p = (y, x) => {
    const g = e.priceToY(y);
    g != null && u.push({ t: "line", a: { x: i, y: g }, b: { x: r, y: g }, stroke: x.color, strokeWidth: x.width, dash: si(x.style) });
  };
  if (o.vah.visible && p(c.lo + (c.vaTo + 1) * c.step, o.vah), o.val.visible && p(c.lo + c.vaFrom * c.step, o.val), o.poc.visible && p(c.lo + (c.poc + 0.5) * c.step, o.poc), c.developing) {
    const y = (x, g) => {
      if (!g.visible) return;
      const b = [];
      for (const m of c.developing) {
        const w = e.timeToX(m.time), k = e.priceToY(x(m));
        w == null || k == null || (b.length && b.push({ x: w, y: b[b.length - 1].y }), b.push({ x: w, y: k }));
      }
      b.length > 1 && u.push({ t: "polyline", pts: b, fill: "none", stroke: g.color, strokeWidth: g.width, dash: si(g.style) });
    };
    y((x) => x.poc, o.developingPoc), y((x) => x.vah, o.developingVah), y((x) => x.val, o.developingVal);
  }
  return [
    { t: "rect", x: i, y: l, w: a, h: Math.max(1, s - l), fill: o.boxColor },
    { t: "group", inert: !0, items: u }
  ];
}
function ff(t, e, n, o) {
  const i = $r(t, e, o), r = i && o ? al(i, o, t) : [];
  return n && r.push({ t: "anchors", pts: e }), r;
}
function hf(t, e, n, o) {
  const i = Ir(t, e, o), r = i && o ? al(i, o, t) : [];
  return n && r.push({ t: "anchors", pts: [e[0]] }), r;
}
const ci = /* @__PURE__ */ new Map();
function uf(t, e) {
  let n = ci.get(e);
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
  }), ci.set(e, n));
  const o = n.formatToParts(new Date(t * 1e3)), i = (r) => {
    var l;
    return ((l = o.find((s) => s.type === r)) == null ? void 0 : l.value) ?? "";
  };
  return { y: Number(i("year")), m: Number(i("month")), d: Number(i("day")), wd: i("weekday"), hh: i("hour"), mi: i("minute"), ss: i("second") };
}
const Dn = (t, e) => String(t).padStart(e, "0");
function df(t, e) {
  const n = uf(t, e);
  return { date: `${Dn(n.y, 4)}-${Dn(n.m, 2)}-${Dn(n.d, 2)}`, time: `${n.hh}:${n.mi}` };
}
const cn = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABrSURBVAjXZY6hEYNAAAT3qSDiC8C/oAdmMoPE4BH0AzpVxNPGv6YBKsAsgoGInFyxewHASE+i8A07ALZqdjGrLWBUB1BfDmrEyQwXArNTRWLl2sealVRReAPQcLDRUR4XgKMaf8X5Lob/Xyfn/EVVT/SYuwAAAABJRU5ErkJggg==", w: 9, h: 9 }, pf = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAQAAADI+WwIAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABmSURBVAjXbc69DYJgGEXhl1hIgh2dC1iygiVxCJiGhiVYwebrmIEhbCwd4bEgBvm53T05N7kRh8n2SHPgecAWVuC2hldwn0uSnCMUPmh/TsLkYkS3TE8GvPH0/0ymx0u+fRBq5dK/9HY/yav86zUAAAAASUVORK5CYII=", w: 11, h: 10 }, xf = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaNRspWkcAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NTMrMDA6MDBfVQ5CAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjUzKzAwOjAwLgi2/gAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo1MyswMDowMHkdlyEAAAA+SURBVAjXbc6xDcAwDANBQqt4RQ1kTXopnCox28c/mNxmaZUkSltJNLZSNvqwjTEH5RUGjErqnv+Lt/znxAO9NkjVcyALswAAAABJRU5ErkJggg==", w: 9, h: 9 };
function On(t, e, n, o, i, r, l, s) {
  const c = l.fontSize ?? 12, a = 4, f = c / 3, h = Math.max(...i.map((p) => xt(p, c))) + a * 2, d = c * i.length + f * 2, u = n === "bottom" ? e - o - d : n === "top" ? e + o : e - d / 2 + o;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: t - h / 2, y: u, w: h, h: d, rx: 4, fill: r, stroke: s ?? "none", strokeWidth: s ? 1 : 0 },
      ...i.map((p, y) => ({
        t: "text",
        x: t,
        y: u + f + y * c + c / 2,
        text: p,
        anchor: "middle",
        baseline: "central",
        size: c,
        fill: l.textColor ?? "#ffffff"
      }))
    ]
  };
}
function ai(t, e, n, o, i, r) {
  const l = Lo(t, e, r);
  if (!l) return [];
  const [s, c] = e, a = t.points[0].price, f = Math.min(s.x, c.x), h = Math.max(s.x, c.x), d = Math.max(8, h - f), u = (f + h) / 2, p = yt(i.stopColor ?? "#f23645").hex, y = yt(i.targetColor ?? "#089981").hex, x = i.stopTransparency ?? 80, g = i.targetTransparency ?? 80, b = Dt(y, 100 - g), m = Dt(p, 100 - x), { yStop: w, yTarget: k, stop: v, profit: M } = l, L = i.accountSize ?? 1e3, { qty: A, shown: C } = ic(i, a, v), T = (Be) => parseFloat(Be.toFixed(2)), E = T(L + M * A), D = T(L - v * A), W = v > 0 ? Math.round(100 * M / v) / 100 : 0, H = o === "long" ? 1 : -1, I = rc(t, o, a - H * v, a + H * M, r), P = I ? (I.closePrice - a) * H : null, $ = (r == null ? void 0 : r.pipSize()) ?? 0.01, V = Math.max(0, Math.min(8, Math.round(-Math.log10($)))), j = Uo(i, "tp", M, a, $, V, E, M * A, r), Lt = Uo(i, "sl", v, a, $, V, D, -v * A, r), Ot = ec(i, P, !!(I != null && I.closed), C, W, V, r), mt = Ot ? Ot.split(`
`) : [], ae = P != null && P < 0 ? p : P != null && P > 0 ? y : i.color, Te = (Be) => {
    var zo;
    const Ro = (zo = ((r == null ? void 0 : r.bars()) ?? [])[Be]) == null ? void 0 : zo.time;
    return Ro != null && r ? r.timeToX(Ro) : null;
  }, At = I && r ? r.priceToY(I.closePrice) : null, wt = (I == null ? void 0 : I.entryIndex) != null ? Te(I.entryIndex) : c.x, jt = (I == null ? void 0 : I.closeIndex) != null ? Te(I.closeIndex) : c.x, qt = wt != null && jt != null && At != null && wt !== jt ? { x: Math.min(wt, jt), y: Math.min(s.y, At), w: Math.abs(jt - wt), h: Math.abs(At - s.y) } : null, Se = I ? Te(I.closed ? I.closeIndex : I.barIndex) : null, Wt = (I == null ? void 0 : I.entryIndex) != null && wt != null && Se != null && At != null ? { from: { x: wt, y: s.y }, to: { x: Se, y: At } } : null, qe = n || !!i.showStats, Ze = Math.max(
    0,
    xt(j, i.fontSize ?? 12),
    xt(Lt, i.fontSize ?? 12),
    ...mt.map((Be) => xt(Be, i.fontSize ?? 12))
  ) + 8, Ce = h - f - Ze - 6 <= 8, Pe = Ce ? 14 : 0, Al = Ce ? (k < w ? 1 : -1) * (M > v ? -1 : 1) * (0.5 * ((i.fontSize ?? 12) * 2 + 2 * (i.fontSize ?? 12) / 3) + 6 + 8) : 0, Tt = [
    { t: "rect", x: f, y: Math.min(k, w), w: d, h: Math.abs(k - w), fill: "transparent" },
    // profit + stop zones; the P&L zone from the actual entry to the actual
    // close (or the close point) between the entry and close prices, alpha
    // 1 − (transparency / 100)^3
    { t: "rect", x: f, y: Math.min(s.y, w), w: d, h: Math.abs(w - s.y), fill: m }
  ];
  return qt && P != null && P < 0 && Tt.push({ t: "rect", ...qt, fill: p, fillOpacity: 1 - (x / 100) ** 3 }), Tt.push({ t: "rect", x: f, y: Math.min(s.y, k), w: d, h: Math.abs(k - s.y), fill: b }), qt && P != null && P > 0 && Tt.push({ t: "rect", ...qt, fill: y, fillOpacity: 1 - (g / 100) ** 3 }), Wt && Tt.push(
    { t: "line", a: Wt.from, b: Wt.to, stroke: i.color, strokeWidth: 1, dash: "6 4", inert: !0 },
    { t: "path", d: Pn(Wt.from, Wt.to, 1), fill: "none", stroke: i.color, strokeWidth: 1, inert: !0 }
  ), Tt.push(
    { t: "line", a: { x: f, y: s.y }, b: { x: h, y: s.y }, stroke: i.color, strokeWidth: i.width },
    { t: "line", a: { x: f, y: k }, b: { x: h, y: k }, stroke: b, strokeWidth: i.width },
    { t: "line", a: { x: f, y: w }, b: { x: h, y: w }, stroke: m, strokeWidth: i.width }
  ), qe && (j && Tt.push(On(u, k, k < s.y ? "bottom" : "top", Pe, [j], y, i)), mt.length > 0 && Tt.push(On(u, s.y, "middle", Al, mt, ae, i, "#ffffff")), Lt && Tt.push(On(u, w, w > s.y ? "top" : "bottom", Pe, [Lt], p, i))), n && Tt.push({ t: "anchors", pts: l.anchors, squares: ce.position }), Tt;
}
const yf = "#202020", fi = cn.w;
function hi(t, e, n) {
  const o = F(t);
  if (o == null) return "";
  const i = (n == null ? void 0 : n.timeInfo()) ?? { timeZone: "UTC", intraday: !0 }, { date: r, time: l } = df(o, i.timeZone), s = i.intraday ? `${r}${e}${l}` : r;
  return G(n, {
    id: "forecast-date",
    text: s,
    time: o,
    timeZone: i.timeZone,
    intraday: i.intraday
  });
}
function ui(t) {
  const e = (d) => xt(d.text, d.size) + (d.clockThen ? fi + 2 * xt(" ", d.size) + xt(d.clockThen, d.size) : 0), n = Math.max(...t.rows.map(e)) + 12, o = t.height, i = Math.max(20, Math.min(n - 15, t.cx + n - t.paneW + 5)), r = t.cx - i, l = t.below ? t.y + 11 : t.y - 11 - o, s = t.below ? l : l + o, c = t.y + (t.below ? 3 : -3);
  let a = l + 4;
  const f = [
    { t: "rect", x: r, y: l, w: n, h: o, rx: 3, fill: t.bg, fillOpacity: t.opacity, stroke: t.stroke, strokeOpacity: t.opacity, strokeWidth: 2 },
    { t: "path", d: `M ${t.cx - 5} ${s} L ${t.cx} ${c} L ${t.cx + 5} ${s} Z`, fill: t.bg, fillOpacity: t.opacity },
    { t: "circle", cx: t.cx, cy: t.y, r: 3, fill: yf }
  ];
  for (const d of t.rows) {
    const u = d.dy != null ? l + d.dy : a;
    if (a = u + d.size + 4, f.push({ t: "text", x: r + 6, y: u, text: d.text, size: d.size, fill: t.fg, baseline: "hanging" }), d.clockThen) {
      const p = r + 6 + xt(d.text, d.size) + xt(" ", d.size);
      f.push(
        { t: "image", href: cn.href, x: p, y: u + 1, w: cn.w, h: cn.h },
        { t: "text", x: p + fi + xt(" ", d.size), y: u, text: d.clockThen, size: d.size, fill: t.fg, baseline: "hanging" }
      );
    }
  }
  const h = t.banner;
  if (h) {
    const u = h.above ? l - 18 - 2 : l + o + 2, p = Wl(h.text, 14), y = r + Math.round((n - p) / 2), x = h.icon, g = h.above ? u + Math.abs(18 - x.h) / 2 : u + 8 - Math.abs(18 - x.h) / 2;
    f.push(
      { t: "rect", x: r - 1, y: u, w: n + 2, h: 18, rx: 5, fill: h.bg, fillOpacity: t.opacity },
      { t: "text", x: y, y: u + 3, text: h.text, size: 14, weight: "bold", fill: h.fg, baseline: "hanging" },
      { t: "image", href: x.href, x: y - x.w - 4, y: g, w: x.w, h: x.h }
    );
  }
  return { t: "group", inert: !0, items: f };
}
function gf(t, e, n, o, i, r) {
  if (t.kind !== "position-forecast") return [];
  const [l, s] = e, c = s.y <= l.y, a = Pr(l, s), f = a[a.length - 2] ?? l, h = Math.hypot(s.x - f.x, s.y - f.y) || 1, d = (s.x - f.x) / h, u = (s.y - f.y) / h, p = Math.max(8, 4 * i.width), y = s.x - d * p, x = s.y - u * p, g = [s, { x: y - u * (p / 2), y: x + d * (p / 2) }, { x: y + u * (p / 2), y: x - d * (p / 2) }], b = t.points[1].price - t.points[0].price, m = t.points[0].price !== 0 ? b / Math.abs(t.points[0].price) * 100 : 0, w = F(t.points[0].time), k = F(t.points[1].time), v = w != null && k != null ? xo(w, k, (r == null ? void 0 : r.timeInfo().intraday) ?? !0) : null, M = v != null ? yo(v) : "", L = (r == null ? void 0 : r.pipSize()) ?? 0.01, A = Math.max(0, Math.min(8, Math.round(-Math.log10(L)))), C = bc(t, r), T = t.points[0].price, E = t.points[1].price, D = G(r, {
    id: "forecast",
    text: `${Me(b, A)} (${Le(Math.round(m * 100) / 100, 2)})${M ? ` in ${M}` : ""}`,
    change: b,
    percent: m,
    seconds: v,
    digits: A
  }), W = G(r, {
    id: "price",
    text: re(T, A),
    price: T,
    digits: A
  }), H = G(r, {
    id: "price",
    text: re(E, A),
    price: E,
    digits: A
  }), I = Math.max(0, Math.min(1, (100 - (i.transparency ?? 10)) / 100)), P = [
    { t: "polyline", pts: a, fill: "none", stroke: "transparent", strokeWidth: 12 },
    { t: "polyline", pts: a, fill: "none", stroke: i.color, strokeWidth: i.width, join: "round" },
    { t: "polygon", pts: g, fill: i.color, stroke: i.color, strokeWidth: 1, join: "round" },
    // source balloon on the direction side; target balloon opposite
    ui({
      cx: l.x,
      y: l.y,
      below: c,
      paneW: o,
      height: 32,
      rows: [
        { text: W, size: 12, dy: 4 },
        { text: hi(t.points[0].time, " ", r), size: 10, dy: 18 }
      ],
      bg: i.sourceBackColor ?? "#2962FF",
      stroke: i.sourceStrokeColor ?? "#2962FF",
      fg: i.sourceTextColor ?? "#ffffff",
      opacity: I
    }),
    ui({
      cx: s.x,
      y: s.y,
      below: !c,
      paneW: o,
      height: 38,
      rows: [
        { text: D, size: 14, dy: 5 },
        { text: H, size: 11, dy: 22, clockThen: hi(t.points[1].time, "  ", r) }
      ],
      bg: i.targetBackColor ?? "#2962FF",
      stroke: i.targetStrokeColor ?? "#2962FF",
      fg: i.targetTextColor ?? "#ffffff",
      opacity: I,
      banner: C === "waiting" ? void 0 : {
        text: G(r, { id: "caption", text: C === "success" ? "SUCCESS" : "FAILURE" }),
        icon: C === "success" ? pf : xf,
        bg: C === "success" ? i.successBackground ?? "#4caf50" : i.failureBackground ?? "#F23645",
        fg: C === "success" ? i.successTextColor ?? "#ffffff" : i.failureTextColor ?? "#ffffff",
        above: c
      }
    })
  ];
  return n && P.push({ t: "anchors", pts: e }), P;
}
const fl = { dx: 0, dy: 2, blur: 4, color: "rgba(0,0,0,0.4)" }, bf = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" }, je = (t) => Dt(yt(t).hex, 50);
function mf(t, e, n, o, i = null) {
  const r = t.style, l = Qr(t, e, i), s = It(t).faint, c = Math.max(1, Math.round(Math.max((r.fontSize ?? 14) / 12, 1))), a = n ? "#2962ff" : o ? "rgba(41, 98, 255, 0.4)" : null, f = l.box, h = [
    {
      t: "rect",
      x: f.left,
      y: f.top,
      w: f.width,
      h: f.height,
      fill: r.fillBackground ? Dt(yt(r.backgroundColor ?? r.color).hex, 100 - (r.transparency ?? 75)) : "transparent"
    }
  ];
  if (r.drawBorder && h.push({ t: "rect", x: f.left - c / 2, y: f.top - c / 2, w: f.width + c, h: f.height + c, fill: "none", stroke: r.borderColor ?? "#707070", strokeWidth: c, inert: !0 }), h.push(X(l, s ? je(r.color) : r.color, r.bold, r.italic)), a) {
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
function wf(t, e, n, o, i = null) {
  const r = t.style, l = [{ t: "path", d: Vc, transform: `translate(${e.x - 12} ${e.y - 30})`, fill: r.color, fillRule: "evenodd" }];
  if (!n) return l;
  const s = tl(t, e, o, i), c = It(t).faint, a = r.textColor ?? "#dbdbdb", f = [];
  return r.fillBackground !== !1 && f.push({ t: "path", d: ti(s, e.x), fill: Dt(yt(r.backgroundColor ?? "#2e2e2e").hex, 100 - (r.transparency ?? 0)), shadow: fl }), r.drawBorder && f.push({ t: "path", d: ti(s, e.x), fill: "none", stroke: r.borderColor ?? "#4a4a4a", strokeWidth: 1, inert: !0 }), s.lines.forEach((h, d) => {
    f.push({
      t: "text",
      x: s.left + 12,
      y: s.top + 12 + s.fs / 2 + d * (s.fs + 5),
      text: h,
      baseline: "central",
      size: s.fs,
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: c ? je(a) : a,
      pre: !0,
      inert: !0
    });
  }), l.push({ t: "group", items: f }, { t: "anchors", pts: [e] }), l;
}
function kf(t, e, n, o, i = null) {
  const [r, l] = e;
  if (!l) return [];
  const { txt: s, faint: c, fs: a, box: f } = Kr(t, o, r, l, i), h = f.left, d = f.top, u = f.width, p = f.height, y = o.color ?? "#dbdbdb", x = [
    { t: "hit", a: r, b: l, width: 12 },
    { t: "line", a: r, b: l, stroke: y, strokeWidth: 1 },
    { t: "circle", cx: r.x, cy: r.y, r: 2, fill: y },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#1f1f1f", strokeWidth: 1 },
    {
      t: "rect",
      x: h,
      y: d,
      w: u,
      h: p,
      rx: 4,
      fill: o.fillBackground === !1 ? "transparent" : o.backgroundColor ?? "#2e2e2e",
      stroke: o.drawBorder ? o.borderColor ?? "#4a4a4a" : void 0,
      strokeWidth: o.drawBorder ? 1 : void 0,
      shadow: o.fillBackground === !1 && !o.drawBorder ? void 0 : fl
    },
    {
      t: "text",
      x: h + 8,
      y: d + p / 2,
      text: s,
      size: a,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? "#dbdbdb",
      baseline: "central",
      opacity: c ? 0.6 : 1
    }
  ];
  return n && x.push({ t: "anchors", pts: e }), x;
}
function Mf(t, e, n, o, i = null) {
  const [r] = e, { l, r: s } = Jr(t, r, i), c = It(t).faint, a = o.textColor ?? "#ffffff", f = l.box, h = [
    {
      t: "path",
      d: Uc(f.left, f.top, f.width, f.height, [s, s, s, 2]),
      fill: Dt(yt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 0)),
      stroke: o.borderColor ?? o.color,
      strokeWidth: 2
    },
    X(l, c ? je(a) : a)
  ];
  return n && h.push({ t: "anchors", pts: e }), h;
}
function vf(t, e, n, o, i) {
  const r = n ? Co(t, e, n, o) : null;
  if (!r) return [];
  const l = [{ t: "line", a: { x: r.x, y: r.poleStart }, b: { x: r.x, y: r.poleEnd }, stroke: Zt.pole, strokeWidth: 1 }];
  r.gap && l.push({ t: "line", a: { x: r.x, y: r.gap[0] }, b: { x: r.x, y: r.gap[1] }, stroke: Zt.pole, strokeWidth: 1 }), t.style.showImage && l.push(
    { t: "circle", cx: r.x, cy: r.plateY, r: 35, fill: t.style.plateColor ?? "#2962ff", stroke: Zt.plateBorder, strokeWidth: 1, shadow: bf },
    { t: "text", x: r.x, y: r.plateY, text: t.glyph || "🙂", anchor: "middle", baseline: "central", size: 32, inert: !0 }
  );
  const s = r.l.box;
  return l.push(
    { t: "rect", x: s.left, y: s.top, w: s.width, h: s.height, rx: 4, fill: Zt.labelBg, stroke: Zt.labelBorder, strokeWidth: 1 },
    X(r.l, It(t).faint ? je(Zt.labelText) : Zt.labelText, t.style.bold, t.style.italic)
  ), i && l.push({ t: "anchors", pts: [r.anchor], squares: ce.single }), l;
}
function Lf(t, e, n, o, i) {
  const [r, l] = e, s = (i == null ? void 0 : i.pipSize()) ?? 0.01, c = Math.max(0, Math.min(8, Math.round(-Math.log10(s)))), a = vr(t, e, c, i), f = (() => {
    if (!t.text) return null;
    const p = r.x < l.x ? r : l, y = p === r ? l : r, x = o.horzLabelsAlign ?? "center", g = x === "left" ? p : x === "right" ? y : { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, b = Math.atan((y.y - p.y) / (y.x - p.x));
    return K({ x: g.x, y: g.y, text: t.text, fs: o.fontSize ?? 14, bold: o.bold, italic: o.italic, vert: o.vertLabelsAlign ?? "bottom", horz: x, angle: Number.isNaN(b) ? 0 : b });
  })(), h = f && (o.vertLabelsAlign ?? "bottom") === "middle" ? f.poly : null, d = h && h.length ? "text" : void 0, u = [{ t: "hit", a: r, b: l, width: 12 }];
  if (f && u.push(X(f, o.textColor ?? "#2962ff", o.bold, o.italic)), u.push({ t: "circle", cx: r.x, cy: r.y, r: 2, fill: o.color }), d && u.push({ t: "clip", name: d, polys: [h] }), u.push({ t: "line", a: r, b: l, stroke: o.color, strokeWidth: 1, cap: "round", clip: d }), a) {
    const p = a.box;
    u.push(
      { t: "rect", x: p.left, y: p.top, w: p.width, h: p.height, rx: 4, fill: o.priceLabelBackgroundColor ?? "#2962ff", stroke: o.priceLabelBorderColor ?? "#2962ff", strokeWidth: 1 },
      X(a, o.priceLabelTextColor ?? "#ffffff", o.priceLabelBold, o.priceLabelItalic)
    );
  }
  return u.push({ t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#0f0f0f", strokeWidth: 1, inert: !0 }), n && u.push({ t: "anchors", pts: e }), u;
}
function Af(t, e, n, o, i = null) {
  const [r, l] = e, s = ol(t, l, i), c = It(t).faint, a = o.textColor ?? "#ffffff", f = [{
    t: "path",
    d: jc(s, r, l),
    fill: Dt(yt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 50)),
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
      fill: c ? je(a) : a,
      pre: !0
    });
  }), n && f.push({ t: "anchors", pts: s.wrap != null ? [r, { x: l.x + s.wrap / 2 + 10, y: l.y }] : [r] }), f;
}
function Tf(t, e, n, o) {
  const i = To(t, e), r = t.style, l = i.right - i.left, s = i.bottom - i.top;
  let c = "";
  for (const p of i.ys) c += `M${i.left} ${p}h${l}v${Mt}h${-l}Z`;
  for (const p of i.xs) c += `M${p} ${i.top}h${Mt}v${s}h${-Mt}Z`;
  let a = "";
  if (o != null && o.cell && o.cell[0] < i.ys.length - 1 && o.cell[1] < i.xs.length - 1) {
    const [p, y] = o.cell, x = i.xs[y], g = i.xs[y + 1], b = i.ys[p], m = i.ys[p + 1], w = Mt, k = Lc;
    a = [
      [x + w, b + w, g - x - w, k],
      [x + w, m - k, g - x - w, k],
      [x + w, b + w, k, m - b - w],
      [g - k, b + w, k, m - b - w]
    ].map(([M, L, A, C]) => `M${M} ${L}h${A}v${C}h${-A}Z`).join("");
  }
  let f = "";
  o != null && o.edge && (o.edge.col != null && i.xs[o.edge.col + 1] != null && (f += `M${i.xs[o.edge.col + 1] - 3} ${i.top}h7v${i.bottom - i.top}h-7Z`), o.edge.row != null && i.ys[o.edge.row + 1] != null && (f += `M${i.left} ${i.ys[o.edge.row + 1] - 3}h${i.right - i.left}v7h${-(i.right - i.left)}Z`));
  const h = r.horzLabelsAlign ?? "left", d = [];
  i.cells.forEach((p, y) => {
    p.forEach((x, g) => {
      var M;
      const b = o != null && o.editing && o.cell && o.cell[0] === y && o.cell[1] === g ? [] : ((M = i.lines[y]) == null ? void 0 : M[g]) ?? [], m = i.xs[g], w = i.xs[g + 1], k = h === "right" ? w - Mt - oe : h === "center" ? m + (w - m) / 2 : m + Mt + oe, v = i.ys[y] + Mt + oe + i.fs / 2 + 0.05 * i.fs;
      b.forEach((L, A) => {
        d.push({
          t: "text",
          x: k,
          y: v + A * i.fs * Wr,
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
  return a && u.push({ t: "path", d: a, fill: Ac, crisp: !0 }), u.push({ t: "group", inert: !0, items: d }), f && u.push({ t: "path", d: f, fill: Tc, inert: !0 }), n && u.push({ t: "anchors", pts: Vr(i) }), u;
}
function Sf(t, e, n) {
  var r, l;
  const o = jr(t, e);
  if (!o) return [];
  const i = [{
    t: "image",
    href: ((l = So((r = t.image) == null ? void 0 : r.name)) == null ? void 0 : l.url) ?? "",
    x: o.left,
    y: o.top,
    w: o.right - o.left,
    h: o.bottom - o.top,
    stretch: !0,
    opacity: (100 - (t.style.transparency ?? 0)) / 100
  }];
  return n && i.push({ t: "anchors", pts: qr(o) }), i;
}
function Wn(t, e, n) {
  return Ri(n.coords, t, () => Cf(t, e, n));
}
function Cf(t, e, n) {
  const { w: o, h: i, coords: r, selected: l } = n, s = !!n.hovered, c = t.style, a = ur(t.kind);
  if (a) return a.scene(t, e, { w: o, h: i, coords: r, selected: l, hovered: s });
  switch (t.kind) {
    case "long-position":
      return ai(t, e, l, "long", c, r);
    case "short-position":
      return ai(t, e, l, "short", c, r);
    case "position-forecast":
      return gf(t, e, l, o, c, r);
    case "pitchfan":
      return us(e, l, o, c);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return Ta(t.kind, e, l, o, c);
    case "gann-fan":
      return La(e, l, o, i, c);
    case "gann-box":
      return Aa(t, e, l, c, r);
    case "gann-square-fixed":
    case "gann-square":
      return va(t, e, l, c, r);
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
      return za(t, e, l, c, r);
    case "arrow-marker":
      return Oa(e, l, c);
    case "arrow-mark-up":
      return nn(t, e, l, c, "up");
    case "arrow-mark-down":
      return nn(t, e, l, c, "down");
    case "arrow-mark-left":
      return nn(t, e, l, c, "left");
    case "arrow-mark-right":
      return nn(t, e, l, c, "right");
    case "flag-mark":
      return _a(e, l, c);
    case "price-label":
      return Na(t, e, l, c, r);
    case "font-icon":
      return Ya(t, e, l);
    case "bar-pattern":
      return Xa(t, e, l, c, r);
    case "ghost-feed":
      return ja(t, e, l, c, r);
    case "price-range":
      return nf(t, e, l, o, i, c, r);
    case "date-range":
      return of(t, e, l, i, c, r);
    case "date-and-price-range":
      return rf(t, e, l, i, c, r);
    case "regression-trend":
      return lf(t, e, l, o, c, r);
    case "anchored-vwap":
      return sf(t, e, l, o, c, r);
    case "fixed-range-volume-profile":
      return ff(t, e, l, r);
    case "anchored-volume-profile":
      return hf(t, e, l, r);
    case "text":
      return mf(t, e[0], n.textSelected ?? l, s, r);
    case "pin":
      return wf(t, e[0], l, o, r);
    case "note":
      return kf(t, e, l, c, r);
    case "comment":
      return Mf(t, e, l, c, r);
    case "price-note":
      return Lf(t, e, l, c, r);
    case "signpost":
      return vf(t, e[0], r, i, l);
    case "callout":
      return Af(t, e, l, c, r);
    case "table":
      return Tf(t, e[0], l, n.tableUi ?? null);
    case "image":
      return Sf(t, e[0], l);
  }
  return [];
}
function Pf(t, e) {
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
function Bf(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t)
    !n || typeof n != "object" || typeof n.id != "string" || typeof n.kind != "string" || !Array.isArray(n.points) || n.points.length === 0 || !n.points.every(
      (i) => i != null && typeof i == "object" && "time" in i && "price" in i && typeof i.price == "number"
    ) || ((!n.style || typeof n.style != "object") && (n.style = { ...no }), e.push(Ef(n)));
  return e;
}
function Ef(t) {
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
      const i = t.style, { middleLine: r, ...l } = i, s = An.map((c) => ({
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
const di = 3, hl = 5, If = 2, $f = 10, Rf = 240, ul = 50;
function ue(t, e, n) {
  return e.anchored ? [{ x: e.anchored.x * n.w, y: e.anchored.y * n.h }] : dl(t, e.points);
}
function Kn(t, e, n, o, i, r) {
  if (e.anchored && r && r.w > 0 && r.h > 0)
    return { ...e, anchored: { x: (n[0].x + o) / r.w, y: (n[0].y + i) / r.h } };
  const l = [];
  for (const s of n) {
    const c = N(t, { x: s.x + o, y: s.y + i });
    if (!c) return null;
    l.push(c);
  }
  return zf(t, e.points, l) ? U(e, l.map((s, c) => {
    var a;
    return { time: ((a = e.points[c]) == null ? void 0 : a.time) ?? s.time, price: s.price };
  })) : U(e, l);
}
function zf(t, e, n) {
  if (e.length !== n.length) return !1;
  for (let o = 0; o < e.length; o++) {
    if (e[o].time === n[o].time) continue;
    const i = t.timeToBarIndex(e[o].time), r = t.timeToBarIndex(n[o].time);
    if (i == null || r == null || i !== r) return !1;
  }
  return !0;
}
function et(t, e) {
  const n = t.timeToX(e.time), o = t.priceToY(e.price);
  return n == null || o == null ? null : { x: n, y: o };
}
function dl(t, e) {
  const n = [];
  for (const o of e) {
    const i = et(t, o);
    if (!i) return null;
    n.push(i);
  }
  return n;
}
function N(t, e) {
  const n = t.xToTime(e.x), o = t.yToPrice(e.y);
  return n == null || o == null ? null : { time: n, price: o };
}
function Df(t, e, n, o, i = !0) {
  const r = e.barAt(t.time);
  if (!r) return null;
  const l = i ? [r.open, r.high, r.low, r.close] : [];
  if (l.length === 0) return null;
  const s = e.priceToY(t.price);
  let c = l[0], a = 1 / 0;
  for (const f of l) {
    const h = e.priceToY(f), d = s != null && h != null ? Math.abs(h - s) : Math.abs(t.price - f);
    d < a && (a = d, c = f);
  }
  return n === "weak" && s != null && a >= ul ? null : { time: t.time, price: c };
}
function Of(t, e, n, o) {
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
    const f = e.priceToY(a), h = l != null && f != null ? Math.abs(f - l) : Math.abs(t.price - a);
    h < c && (c = h, s = a);
  }
  return n === "weak" && l != null && c >= ul ? null : { time: i.time, price: s };
}
function U(t, e) {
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
function pl(t, e) {
  return Math.atan2(-(e.y - t.y), e.x - t.x) * 180 / Math.PI;
}
const Wf = /* @__PURE__ */ new Set([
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
function Qn(t, e) {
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
      return { kind: t, points: [e[0], n, e[1]] };
    }
    case "double-curve": {
      const n = Number(e[0].time), o = Number(e[1].time), i = { time: n + (o - n) / 3, price: e[0].price + (e[1].price - e[0].price) / 3 }, r = { time: n + (o - n) * 2 / 3, price: e[0].price + (e[1].price - e[0].price) * 2 / 3 };
      return { kind: t, points: [e[0], i, r, e[1]] };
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
function Ff(t, e, n, o, i) {
  const r = t.points[0], l = n.pipSize(), s = n.yToPrice(0), c = n.yToPrice(Math.max(1, i)), a = s != null && c != null ? Math.abs(s - c) : 0, f = Math.max(l, Math.round((a || l * 500) * 0.2 / l) * l), h = n.bars(), d = n.timeToBarIndex(r.time) ?? h.length, u = n.barIndexToTime(d), p = n.barIndexToTime(d + 1), y = u != null ? n.timeToX(u) : null, x = p != null ? n.timeToX(p) : null, g = y != null && x != null ? Math.abs(x - y) : 0, b = g > 0 ? Math.round(o / g) : 0, m = d + Math.max(3, Math.round(0.15 * b)), w = n.barIndexToTime(m) ?? r.time, k = { ...ye(e), stopLevel: f, profitLevel: f };
  return {
    ...t,
    points: [r, { time: w, price: r.price }],
    style: k
  };
}
function _f(t, e, n) {
  const o = t.points[1];
  if (!o) return t;
  const i = F(t.points[0].time), r = F(o.time);
  if (i == null || r == null) return t;
  const l = $n(e.bars(), Math.min(i, r), Math.max(i, r));
  if (l.length === 0) return t;
  const s = l[0], c = l[l.length - 1], a = e.priceToY(s.high), f = a != null ? e.yToPrice(a - 0.05 * n) ?? s.high : s.high, h = f + (c.low - s.high);
  return {
    ...t,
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
function Nf(t, e) {
  const n = e.bars(), o = e.pipSize(), i = n.length > 0 ? n.reduce((l, s) => l + (s.high - s.low), 0) / n.length : 0, r = i > 0 ? Math.max(1, Math.round(i / o)) * o : Math.abs(t.points[0].price) * 0.01 || 1;
  return {
    ...t,
    ghost: { seed: Math.floor(Math.random() * 2147483647), amplitude: r }
  };
}
function Hf(t, e) {
  const n = t.points[0], o = t.points[t.points.length - 1];
  if (!n || !o) return t;
  const i = et(e, n), r = et(e, o);
  if (!i || !r) return t;
  const l = r.x - i.x, s = r.y - i.y, c = Math.hypot(l, s) || 1, a = -s / c * c * 0.15, f = l / c * c * 0.15, h = (d) => N(e, { x: i.x + l * d + a, y: i.y + s * d + f });
  if (t.kind === "curve") {
    const d = h(0.5);
    return d ? { ...t, points: [t.points[0], d, t.points[2]] } : t;
  }
  if (t.kind === "double-curve") {
    const d = h(0.3333333333333333), u = h(2 / 3);
    return !d || !u ? t : { ...t, points: [t.points[0], d, u, t.points[3]] };
  }
  return t;
}
function Yf(t, e) {
  const n = et(e, t.points[0]), o = t.points[1] ? et(e, t.points[1]) : null;
  return !n || !o ? t : {
    ...t,
    style: { ...t.style ?? ye("trend-angle"), angle: pl(n, o) }
  };
}
function xl(t, e) {
  const [n, o] = t.points;
  if (!n || !o || e.isLog()) return t;
  const i = e.timeToBarIndex(n.time), r = e.timeToBarIndex(o.time);
  if (i == null || r == null) return t;
  const l = e.priceToY(n.price), s = e.priceToY(n.price + 1), c = e.barIndexToTime(i), a = e.barIndexToTime(i + 1), f = c != null ? e.timeToX(c) : null, h = a != null ? e.timeToX(a) : null;
  if (l == null || s == null || f == null || h == null || l === s) return t;
  const d = Math.abs(h - f) / Math.abs(s - l), u = o.price - n.price >= 0 ? 1 : -1;
  return { ...t, points: [n, { ...o, price: n.price + u * Math.abs(r - i) * d }] };
}
function pi(t, e, n, o, i = {}) {
  let r = Qn(t, e);
  return r ? ((t === "long-position" || t === "short-position") && n && (r = Ff(r, t, n, o.w, o.h)), (t === "curve" || t === "double-curve") && n && (r = Hf(r, n)), t === "gann-square" && n && (r = xl(r, n)), t === "bar-pattern" && n && (r = _f(r, n, Math.max(1, o.h))), t === "trend-angle" && n && (r = Yf(r, n)), t === "polyline" && i.closed !== void 0 && (r = { ...r, closed: i.closed }), t === "ghost-feed" && n && (r = Nf(r, n)), t === "font-icon" && (r = { ...r, glyph: i.glyph }), r) : null;
}
const yl = /* @__PURE__ */ new Set([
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
]), Uf = /* @__PURE__ */ new Set(["parallel-channel", "flat-top-bottom", "disjoint-channel"]);
function an(t, e) {
  const n = t.barIndexToTime(e), o = n == null ? null : t.timeToX(n);
  return n == null || o == null ? null : { i: e, time: n, x: o };
}
function vn(t, e) {
  const n = t.xToTime(e), o = n == null ? null : t.timeToBarIndex(n);
  return o == null ? null : an(t, o);
}
function me(t, e, n) {
  const o = t.timeToX(n.time), i = t.timeToX(e.time), r = t.priceToY(n.price), l = t.priceToY(e.price);
  if (o == null || i == null || r == null || l == null) return e;
  const s = i - o, c = l - r, a = Math.round(Math.atan2(s, c) / Math.PI * 4);
  if (Math.abs(a) === 2) return { time: e.time, price: n.price };
  if (a === 0 || Math.abs(a) === 4) return { time: n.time, price: e.price };
  const f = Math.hypot(s, c), h = s < 0 ? -1 : 1, d = c < 0 ? -1 : 1;
  let u = Math.max(Math.abs(c), Math.abs(s));
  u /= u * Math.SQRT2 / f;
  const p = vn(t, o + u * h);
  if (!p) return e;
  const y = t.yToPrice(r + Math.abs(p.x - o) * d);
  return y == null ? e : { time: p.time, price: y };
}
function gl(t, e, n) {
  const o = et(t, e), i = et(t, n);
  if (!o || !i) return e;
  const r = o.x - i.x, l = o.y - i.y, s = Math.max(Math.abs(r), Math.abs(l)), c = vn(t, i.x + s * (r < 0 ? -1 : 1));
  if (!c) return e;
  const a = t.yToPrice(i.y + Math.abs(c.x - i.x) * (l < 0 ? -1 : 1));
  return a == null ? e : { time: c.time, price: a };
}
const _t = [4.5, 9, 11.25, 18, 22.5, 36, 45], Fn = (() => {
  const t = [], e = _t.length - 1;
  let n = 1, o = 0, i = 0;
  for (; i < 1e10; )
    i = _t[o] * n, t.push(Math.round(i)), t.push(Math.ceil(-i)), o === e - 1 && (n *= 10), o = (o + 1) % e;
  return t.sort((r, l) => r - l);
})();
function bl(t, e, n) {
  let o = e.time;
  const i = t.timeToBarIndex(e.time), r = t.timeToBarIndex(n.time);
  if (i != null && r != null) {
    const c = i - r;
    if (c !== 0) {
      let a = Fn.length - 2;
      for (; a >= 0 && !(Fn[a] < c); --a) ;
      a += c > 0 ? 1 : 0, o = t.barIndexToTime(r + Fn[a]) ?? o;
    }
  }
  let l = e.price;
  const s = Math.round(1e6 * (e.price - n.price)) / 1e6;
  if (s !== 0) {
    const c = _t[0], a = _t[_t.length - 1];
    let f = 1;
    const h = Math.abs(s);
    for (; h < c * f || a * f < h; )
      h < c * f ? f *= 0.1 : a * f < h && (f *= 10);
    let d = a * f;
    for (let u = _t.length - 2; u >= 0 && !(_t[u] * f < h); --u) d = _t[u] * f;
    l = n.price + (s >= 0 ? d : -d);
  }
  return { time: o, price: l };
}
function ml(t, e, n, o) {
  const i = Math.atan2(n.y - e.y, n.x - e.x) + Math.PI / 2, r = o ?? Math.hypot(n.x - e.x, n.y - e.y) / 2;
  return N(t, { x: (e.x + n.x) / 2 + Math.cos(i) * r, y: (e.y + n.y) / 2 + Math.sin(i) * r });
}
function xi(t, e, n, o) {
  const i = e.length;
  if (i === 0) return { point: n };
  if (yl.has(t)) return { point: me(o, n, e[i - 1]) };
  if (Uf.has(t)) return { point: i === 1 ? me(o, n, e[0]) : n };
  if (t === "rectangle") return { point: i === 1 ? gl(o, n, e[0]) : n };
  if (t === "gann-box") return { point: bl(o, n, e[0]) };
  if (t === "ellipse" && i === 1) {
    const r = me(o, n, e[0]), l = et(o, e[0]), s = et(o, r), c = l && s ? ml(o, l, s) : null;
    return c ? { point: r, extra: c } : { point: r };
  }
  return { point: n };
}
function $o(t, e) {
  const n = Math.abs(t), o = Math.abs(e);
  return n < 10 && o < 10 ? { dx: t, dy: e } : n < o ? { dx: 0, dy: e } : { dx: t, dy: 0 };
}
function yi(t, e, n) {
  return e && et(t, e) || n;
}
function Vf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return { cursor: e };
  const i = t.mode.handleIndex, r = o.points, l = t.startScreen, s = (f) => N(n, f), c = (f, h = me) => {
    const d = s(e);
    return f ? { cursor: d ? yi(n, h(n, d, f), e) : e } : { cursor: e };
  }, a = (f, h) => {
    if (!h) return { cursor: e };
    const d = { x: f.x + e.x - t.startCursor.x, y: f.y + e.y - t.startCursor.y }, u = s(d);
    if (!u) return { cursor: e };
    const p = yi(n, me(n, u, h), d);
    return { cursor: { x: t.startCursor.x + p.x - f.x, y: t.startCursor.y + p.y - f.y } };
  };
  switch (o.kind) {
    case "circle": {
      if (i === 1) return c(r[0]);
      if (i === 0 && l[0]) {
        const f = $o(e.x - l[0].x, e.y - l[0].y);
        return { cursor: { x: l[0].x + f.dx, y: l[0].y + f.dy } };
      }
      return { cursor: e };
    }
    case "rotated-rectangle":
      return c(i === 0 ? r[1] : r[i === 1 ? 0 : 1]);
    case "parallel-channel": {
      const [f, h, d] = l;
      if (!f || !h || !d) return { cursor: e };
      const u = { x: h.x + d.x - f.x, y: h.y + d.y - f.y }, p = s(u);
      return i === 0 ? a(f, r[1]) : i === 1 ? a(h, r[0]) : i === 2 && p ? a(d, p) : i === 3 ? a(u, r[2]) : { cursor: e };
    }
    case "flat-top-bottom":
    case "disjoint-channel":
      return i === 1 ? c(r[0]) : { cursor: e };
    case "ellipse":
      return { cursor: e, drawing: i <= 1 ? wl(t, e, n, !0) : void 0 };
    case "rectangle": {
      if (l.length !== 2) return { cursor: e };
      const f = dt(l[0], l[1]);
      if (i < 4) {
        const h = s(f[(i + 2) % 4]);
        return h ? c(h, gl) : { cursor: e };
      }
      return { cursor: e, drawing: Xf(t, e, n) };
    }
    case "gann-box": {
      if (l.length !== 2 || i >= 4) return { cursor: e };
      const f = s(dt(l[0], l[1])[(i + 2) % 4]);
      return f ? c(f, bl) : { cursor: e };
    }
    case "gann-square":
      return { cursor: e, drawing: i <= 1 ? Gf(t, e, n) : void 0 };
  }
  return yl.has(o.kind) && i <= 1 && r.length >= 2 ? c(r[i === 0 ? 1 : 0]) : { cursor: e };
}
function wl(t, e, n, o, i = (r) => r) {
  const r = t.start;
  if (r.kind !== "ellipse" || t.mode.hit !== "handle") return null;
  const l = t.mode.handleIndex, [s, c, a] = t.startScreen;
  if (!s || !c || !a || l > 1) return null;
  const f = N(n, e);
  if (!f) return null;
  const h = r.points[l === 0 ? 1 : 0], d = o ? me(n, f, h) : i(f), u = [...r.points];
  u[l] = d;
  const p = et(n, u[0]), y = et(n, u[1]);
  if (!p || !y) return null;
  const x = c.x - s.x, g = c.y - s.y, b = Math.hypot(x, g) || 1, m = Math.abs(((a.x - s.x) * g - (a.y - s.y) * x) / b), w = ml(n, p, y, o ? void 0 : m);
  if (!w) return null;
  if (u[2] = w, o && n.timeToBarIndex(u[0].time) === n.timeToBarIndex(u[1].time)) {
    const k = u[l], v = u[l === 0 ? 1 : 0], M = et(n, k), L = et(n, v), A = n.timeToX(k.time), C = n.timeToX(w.time);
    if (M && L && A != null && C != null) {
      const T = 2 * Math.abs(A - C) * (v.price > k.price ? 1 : -1), E = n.yToPrice(L.y + T);
      E != null && (u[l] = { time: k.time, price: E });
    }
  }
  return U(r, u);
}
function Gf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return null;
  const i = t.mode.handleIndex, [r, l] = o.points, s = n.timeToBarIndex(r.time), c = n.timeToBarIndex(l.time), a = N(n, e);
  if (!a || s == null || c == null || s === c) return null;
  const f = Math.abs(l.price - r.price) / Math.abs(c - s), h = i === 0 ? l : r, d = n.timeToBarIndex(a.time), u = n.timeToBarIndex(h.time);
  if (d == null || u == null) return null;
  const p = [...o.points];
  return p[i] = { time: a.time, price: h.price + (a.price - h.price > 0 ? 1 : -1) * Math.abs(d - u) * f }, U(o, p);
}
function Xf(t, e, n) {
  const o = t.start;
  if (t.mode.hit !== "handle") return null;
  const [i, , r] = dt(t.startScreen[0], t.startScreen[1]);
  let { x: l, y: s } = i, { x: c, y: a } = r;
  const f = t.mode.handleIndex;
  if (f === 5 || f === 7) {
    const u = f === 5 ? e.x - c : l - e.x;
    f === 5 ? c += u : l -= u, s -= u / 2, a += u / 2;
  } else {
    const u = f === 4 ? s - e.y : e.y - a, p = vn(n, l), y = vn(n, c);
    if (!p || !y) return null;
    const x = an(n, y.i + 1), g = x ? x.x - y.x : 0;
    if (g <= 0) return null;
    const b = Math.round(u / g), m = an(n, p.i - b), w = an(n, y.i + b);
    if (!m || !w) return null;
    const k = w.x - y.x;
    l = m.x, c = w.x, f === 4 ? s -= k : a += k;
  }
  const h = N(n, { x: l, y: s }), d = N(n, { x: c, y: a });
  return !h || !d ? null : U(o, [h, d]);
}
function jf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "long-position" && i.kind !== "short-position" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, [l, s] = i.points, c = n.pipSize(), a = i.kind === "long-position" ? 1 : -1, { stop: f, profit: h } = pr(i, c);
  if (r === 0) {
    const u = N(n, e);
    if (!u) return null;
    const p = o(u);
    return U(i, [p, { time: s.time, price: p.price }]);
  }
  if (r === 1) {
    const u = n.xToTime(e.x);
    return u == null ? null : U(i, [l, { time: u, price: l.price }]);
  }
  const d = n.yToPrice(e.y);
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
function qf(t, e, n) {
  const o = t.start;
  if (o.kind !== "parallel-channel" || t.mode.hit !== "handle") return null;
  const [i, r, l] = t.startScreen;
  if (!i || !r || !l) return null;
  const s = t.mode.handleIndex, c = e.x - t.startCursor.x, a = e.y - t.startCursor.y, f = (d) => N(n, d), h = o.points;
  if (s === 0 || s === 2) {
    const d = f({ x: i.x + c, y: i.y + a }), u = f({ x: l.x + c, y: l.y + a });
    return !d || !u ? null : U(o, [d, h[1], u]);
  }
  if (s === 1 || s === 3) {
    const d = f({ x: r.x + c, y: r.y + a });
    return d ? U(o, [h[0], d, h[2]]) : null;
  }
  if (s === 4) {
    const d = f({ x: l.x, y: l.y + a });
    return d ? U(o, [h[0], h[1], d]) : null;
  }
  if (s === 5) {
    const d = f({ x: i.x, y: i.y + a }), u = f({ x: r.x, y: r.y + a }), p = f({ x: l.x, y: l.y + a });
    return !d || !u || !p ? null : U(o, [d, u, p]);
  }
  return null;
}
function Zf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "disjoint-channel" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, l = i.points;
  if (r === 0 || r === 1) {
    const c = N(n, e);
    if (!c) return null;
    const a = l.slice();
    return a[r] = o(c), U(i, a);
  }
  const s = n.yToPrice(e.y);
  if (s == null) return null;
  if (r === 2)
    return U(i, [l[0], l[1], { time: l[2].time, price: s }]);
  if (r === 3) {
    const c = l[2].price + l[1].price - s;
    return U(i, [{ time: l[0].time, price: c }, l[1], l[2]]);
  }
  return null;
}
function Kf(t, e, n, o) {
  const i = t.start;
  if (i.kind !== "rotated-rectangle" || t.mode.hit !== "handle") return null;
  const r = t.mode.handleIndex, l = N(n, e);
  if (!l) return null;
  const s = i.points.slice();
  if (r >= 2)
    return s[2] = l, U(i, s);
  const [c, a, f] = t.startScreen, h = a.x - c.x, d = a.y - c.y, u = Math.hypot(h, d) || 1, p = Math.abs(((f.x - c.x) * d - (f.y - c.y) * h) / u), y = o(l);
  s[r] = y;
  const x = r === 0 ? et(n, y) : c, g = r === 1 ? et(n, y) : a;
  if (!x || !g) return null;
  const b = Math.hypot(g.x - x.x, g.y - x.y) || 1, m = N(n, { x: x.x + (g.y - x.y) / b * p, y: x.y - (g.x - x.x) / b * p });
  return m ? (s[2] = m, U(i, s)) : null;
}
function Qf(t, e, n, o, i = !1) {
  return Jf(n, t.start, th(t, e, n, o, i));
}
function Jf(t, e, n) {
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
function th(t, e, n, o, i) {
  var f, h;
  const r = Gn(t.start.kind);
  if (i && t.mode.hit === "handle") {
    const d = Vf(t, e, n);
    if (d.drawing !== void 0) return d.drawing;
    e = d.cursor;
  }
  if (i && t.mode.hit === "body") {
    const d = $o(e.x - t.startCursor.x, e.y - t.startCursor.y);
    e = { x: t.startCursor.x + d.dx, y: t.startCursor.y + d.dy };
  }
  if (t.mode.hit === "handle")
    switch (t.start.kind) {
      case "long-position":
      case "short-position":
        return jf(t, e, n, o);
      case "parallel-channel":
        return qf(t, e, n);
      case "table":
        return eh(t, e, n);
      case "signpost": {
        const d = ((f = t.pane) == null ? void 0 : f.h) ?? 0, u = ei(t.start, n, d, e.y);
        return u == null ? null : { ...t.start, style: { ...t.start.style, signpostPosition: u } };
      }
      // Text: anchor 1 = the wrap width (min 100), from the point.
      case "text": {
        if (t.mode.handleIndex !== 1) break;
        const d = t.start.style.fontSize ?? 14;
        return { ...t.start, style: { ...t.start.style, wordWrapWidth: Math.max(100, e.x - t.startScreen[0].x - Math.floor(d / 6)) } };
      }
      // Callout: anchor 1 = the wrap width (min 100) with the box's left
      // edge kept; the balloon centre follows.
      case "callout": {
        if (t.mode.handleIndex !== 1) break;
        const d = t.start.style, u = d.wordWrapWidth ?? 200, p = t.startScreen[1].x - u / 2 - 10, y = Math.max(100, e.x - p - 10), x = N(n, { x: p + y / 2 + 10, y: t.startScreen[1].y });
        return x ? { ...U(t.start, [t.start.points[0], x]), style: { ...d, wordWrapWidth: y } } : null;
      }
      case "image":
        return nh(t, e, n);
      // Anchored pin (Anchor drawing): its one anchor moves the fixed pane
      // position like a body move (a fixed drawing takes no point change;
      // the pin has a single point).
      case "pin":
        if (t.start.anchored) return Kn(n, t.start, t.startScreen, e.x - t.startCursor.x, e.y - t.startCursor.y, t.pane);
        break;
      case "polyline": {
        const d = t.mode.handleIndex, u = t.startScreen.length;
        if (u > 2 && (d === 0 || d === u - 1)) {
          const p = t.startScreen[d === 0 ? u - 1 : 0];
          if (Math.hypot(e.x - p.x, e.y - p.y) < hl) {
            const y = N(n, e);
            if (!y) return null;
            const x = t.start.points.slice();
            return x[d] = o(y), { ...U(t.start, x), closed: !0 };
          }
        }
        break;
      }
      case "disjoint-channel":
        return Zf(t, e, n, o);
      // Ellipse: moving an end rebuilds the minor-axis point at the radius
      // the ellipse had when the drag started (Shift: see ./shift).
      case "ellipse":
        if (t.mode.handleIndex <= 1) return wl(t, e, n, !1, o);
        break;
      case "rotated-rectangle":
        if (t.start.fmt === 2) return Kf(t, e, n, o);
        break;
      // The h-line anchor is a vertical resize (price only), the v-line
      // anchor a horizontal resize (time only).
      case "horizontal-line": {
        const d = N(n, e);
        return d ? U(t.start, [{ time: t.start.points[0].time, price: o(d).price }]) : null;
      }
      case "vertical-line": {
        const d = N(n, e);
        return d ? U(t.start, [{ time: o(d).time, price: t.start.points[0].price }]) : null;
      }
    }
  if (t.mode.hit === "body" && t.start.kind === "signpost") {
    const d = e.x - t.startCursor.x, u = e.y - t.startCursor.y, p = N(n, { x: t.startScreen[0].x + d, y: t.startScreen[0].y }), y = ((h = t.pane) == null ? void 0 : h.h) ?? 0, x = Co(t.start, t.startScreen[0], n, y);
    if (!p) return null;
    const g = U(t.start, [{ time: p.time, price: t.start.points[0].price }]), b = ei(g, n, y, x.anchor.y + u);
    return b == null ? g : { ...g, style: { ...g.style, signpostPosition: b } };
  }
  if (t.mode.hit === "body")
    return Kn(n, t.start, t.startScreen, e.x - t.startCursor.x, e.y - t.startCursor.y, t.pane);
  if (t.start.kind === "rectangle" && t.mode.handleIndex >= 4 && t.startScreen.length === 2) {
    const [d, , u] = dt(t.startScreen[0], t.startScreen[1]);
    let { x: p, y } = d, { x, y: g } = u;
    switch (t.mode.handleIndex) {
      case 4:
        y = e.y;
        break;
      case 5:
        x = e.x;
        break;
      case 6:
        g = e.y;
        break;
      case 7:
        p = e.x;
        break;
    }
    const b = N(n, { x: p, y }), m = N(n, { x, y: g });
    return !b || !m ? null : U(t.start, [b, m]);
  }
  if (r != null && r.isBbox && t.startScreen.length === 2 && t.mode.handleIndex < 4) {
    const u = dt(t.startScreen[0], t.startScreen[1])[(t.mode.handleIndex + 2) % 4], p = N(n, e), y = N(n, u);
    return !p || !y ? null : U(t.start, [o(p), y]);
  }
  const l = N(n, e);
  if (!l) return null;
  const s = t.mode.handleIndex, c = t.start.points.slice();
  if (s < 0 || s >= c.length) return null;
  c[s] = o(l);
  const a = U(t.start, c);
  if (a.kind === "trend-angle" && t.startScreen.length === 2 && s <= 1) {
    const d = s === 0 ? e : t.startScreen[0], u = s === 1 ? e : t.startScreen[1];
    return { ...a, style: { ...a.style, angle: pl(d, u) } };
  }
  return a;
}
function kl(t, e) {
  const n = t.xToTime(e);
  if (n == null) return null;
  const o = t.timeToX(n);
  if (o == null || o <= e + 1e-6) return n;
  const i = t.timeToBarIndex(n);
  return i == null ? n : t.barIndexToTime(i - 1) ?? n;
}
function eh(t, e, n) {
  if (t.mode.hit !== "handle") return null;
  const o = t.start, i = o.style, r = t.mode.handleIndex, l = t.startScreen[0], s = i.fontSize ?? 14, c = Ge(i), { heights: a, mins: f } = Ur(i), h = Cc(s), d = c.map(() => h), u = (P) => P.reduce(($, V) => $ + V, 0), p = u(c), y = u(a), x = Fr(r);
  if (x) {
    const P = {};
    if (x.col != null) {
      const $ = l.x + u(c.slice(0, x.col));
      P.tableColWidths = c.map((V, j) => j === x.col ? Math.max(h, e.x - $) : V);
    }
    if (x.row != null) {
      const $ = l.y + u(a.slice(0, x.row));
      P.tableRowHeights = a.map((V, j) => j === x.row ? Math.max(f[j], e.y - $) : V);
    }
    return { ...o, style: { ...i, ...P } };
  }
  if (r > 3) return null;
  const g = r === 0 || r === 1, b = r === 0 || r === 2, m = { x: l.x + (g ? 0 : p), y: l.y + (b ? 0 : y) }, w = { x: m.x + (g ? p : -p), y: m.y + (b ? y : -y) }, k = h * c.length, v = u(f);
  let M = g ? Math.min(e.x, w.x - k) : Math.max(e.x, w.x + k);
  const L = b ? Math.min(e.y, w.y - v) : Math.max(e.y, w.y + v);
  let A = o.points[0].time;
  const C = o.anchored && t.pane && t.pane.w > 0 && t.pane.h > 0 ? t.pane : null;
  if (g && !C) {
    const P = kl(n, M), $ = P == null ? null : n.timeToX(P);
    if (P == null || $ == null) return null;
    A = P, M = $;
  }
  let T = o.points[0].price;
  if (b && !C) {
    const P = n.yToPrice(L);
    if (P == null) return null;
    T = P;
  }
  const E = m.x - M, D = m.y - L, W = jn(c, d, g ? p + E : p - E);
  g && (W[W.length - 1] += Math.round(l.x + p) - M - u(W));
  const H = jn(a, f, b ? y + D : y - D), I = Hr(s);
  if (C) {
    const P = g ? M : l.x, $ = b ? L : l.y;
    return {
      ...o,
      anchored: { x: P / C.w, y: $ / C.h },
      style: { ...i, tableColWidths: W.map((V) => Math.max(V, h)), tableRowHeights: H.map((V) => Math.max(V, I)) }
    };
  }
  return {
    ...o,
    points: [{ time: A, price: T }],
    style: { ...i, tableColWidths: W.map((P) => Math.max(P, h)), tableRowHeights: H.map((P) => Math.max(P, I)) }
  };
}
function nh(t, e, n) {
  const o = t.start, i = o.image, r = So(i == null ? void 0 : i.name);
  if (!i || !r || t.mode.hit !== "handle" || t.mode.handleIndex > 3) return null;
  const [l, s] = Fc[t.mode.handleIndex], c = { x: t.startScreen[0].x + (i.dx ?? 0), y: t.startScreen[0].y }, a = { x: c.x - l * i.cssWidth / 2, y: c.y - s * i.cssHeight / 2 }, f = Math.max(Math.abs(a.x - e.x) / r.width, Math.abs(a.y - e.y) / r.height), h = Math.round(r.width * f), d = Math.round(r.height * f), u = { x: a.x + l * h / 2, y: a.y + s * d / 2 }, p = N(n, u);
  if (!p) return null;
  const y = n.timeToX(p.time);
  return { ...o, points: [p], image: { ...i, cssWidth: h, cssHeight: d, dx: y == null ? 0 : u.x - y } };
}
function oh(t, e) {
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
const ih = /* @__PURE__ */ new Set(["text", "pin", "table"]);
function rh(t) {
  return ih.has(t);
}
function lh(t, e, n) {
  if (!rh(t.kind) || n.w <= 0 || n.h <= 0) return null;
  if (!t.anchored) {
    const a = et(e, t.points[0]);
    return a ? { ...t, anchored: { x: a.x / n.w, y: a.y / n.h } } : null;
  }
  const o = t.anchored.x * n.w, i = t.anchored.y * n.h, r = kl(e, o), l = e.yToPrice(i);
  if (r == null || l == null) return null;
  const { anchored: s, ...c } = t;
  return U(c, [{ time: r, price: l }]);
}
const sh = 320, ch = /* @__PURE__ */ new Set([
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
function gi(t, e, n) {
  if (!ch.has(t.kind) || e.length === 0) return !0;
  const o = t.style;
  if (o.extendLeft || o.extendRight || t.anchored) return !0;
  let i = 1 / 0, r = 1 / 0, l = -1 / 0, s = -1 / 0;
  for (const h of e) {
    if (!Number.isFinite(h.x) || !Number.isFinite(h.y)) return !0;
    h.x < i && (i = h.x), h.x > l && (l = h.x), h.y < r && (r = h.y), h.y > s && (s = h.y);
  }
  let c = 1;
  for (const h of o.levels ?? []) h.visible !== !1 && Math.abs(h.coeff) > c && (c = Math.abs(h.coeff));
  const a = typeof t.text == "string" ? t.text.length * (o.fontSize ?? 14) : 0, f = Math.hypot(l - i, s - r) * c + sh + a;
  return l + f >= n.x0 && i - f <= n.x1 && s + f >= n.y0 && r - f <= n.y1;
}
const ah = 1;
function fh(t, e, n, o = () => [], i = () => ({ timeZone: "UTC", intraday: !0 }), r = () => null) {
  return {
    priceToY: (l) => e.priceToCoordinate(l),
    yToPrice: (l) => e.coordinateToPrice(l),
    isLog: () => e.priceScale().options().mode === ah,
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
      const a = it(l);
      if (a == null) return null;
      const f = Jn(c, a, r());
      return f == null ? null : Ml(t, f);
    },
    xToTime: (l) => {
      const s = t.timeScale().coordinateToTime(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = t.timeScale().coordinateToLogical(l), f = it(c[c.length - 1].time);
      if (a == null || f == null) return null;
      const h = r();
      if (h && a > c.length - 1) {
        const p = Math.round(a - (c.length - 1));
        if (p <= 0) return c[c.length - 1].time;
        const y = h.time(p, f);
        if (y != null) return y;
      }
      const d = it(c[0].time);
      if (h != null && h.pastTime && d != null && a < 0) {
        const p = Math.round(-a);
        if (p <= 0) return c[0].time;
        const y = h.pastTime(p, d);
        if (y != null) return y;
      }
      const u = Ln(c);
      return u <= 0 ? null : a > c.length - 1 ? f + Math.max(1, Math.round(a - (c.length - 1))) * u : Math.round(f + (a - (c.length - 1)) * u);
    },
    barAt: (l) => dh(n(), l),
    timeToBarIndex: (l) => {
      const s = n();
      if (s.length === 0) return null;
      const c = it(l);
      if (c == null) return null;
      const a = Jn(s, c, r());
      return a == null ? null : Math.round(a);
    },
    barIndexToTime: (l) => {
      const s = n();
      if (s.length === 0) return null;
      if (l >= 0 && l < s.length) return s[l].time;
      const c = s.length - 1, a = it(s[c].time);
      if (a == null) return null;
      const f = r();
      if (f && l > c) {
        const u = f.time(l - c, a);
        if (u != null) return u;
      }
      const h = it(s[0].time);
      if (f != null && f.pastTime && h != null && l < 0) {
        const u = f.pastTime(-l, h);
        if (u != null) return u;
      }
      const d = Ln(s);
      return Math.round(a + (l - c) * d);
    },
    bars: n,
    visibleTimeRange: () => {
      const l = t.timeScale().getVisibleRange();
      if (!l) return null;
      const s = it(l.from), c = it(l.to);
      return s == null || c == null ? null : { from: s, to: c };
    },
    indicatorValuesAt: (l) => o(it(l)),
    pipSize: () => {
      const l = e.options().priceFormat;
      return l && typeof l.minMove == "number" && l.minMove > 0 ? l.minMove : 0.01;
    },
    addPriceLine: (l) => e.createPriceLine(l),
    removePriceLine: (l) => e.removePriceLine(l),
    zoomToScreenRect: (l, s, c, a) => {
      const f = t.timeScale(), h = f.coordinateToLogical(Math.min(l, s)), d = f.coordinateToLogical(Math.max(l, s));
      h != null && d != null && d > h && f.setVisibleLogicalRange({ from: h, to: d });
      const u = e.coordinateToPrice(c), p = e.coordinateToPrice(a);
      if (u != null && p != null) {
        const y = Math.min(u, p), x = Math.max(u, p);
        if (x > y) {
          const g = e.priceScale();
          g.setAutoScale(!1), g.setVisibleRange({ from: y, to: x });
        }
      }
    },
    formatTime: (l) => {
      const s = t.options(), c = s.localization.timeFormatter;
      if (c) return c(l);
      const a = it(l);
      if (a == null) return String(l);
      const f = new Date(a * 1e3), h = hh(s.localization.locale).format(f), d = `${f.getUTCDate()} ${h} '${String(f.getUTCFullYear() % 100).padStart(2, "0")}`;
      if (!s.timeScale.timeVisible) return d;
      const u = (y) => String(y).padStart(2, "0"), p = `${u(f.getUTCHours())}:${u(f.getUTCMinutes())}${s.timeScale.secondsVisible ? `:${u(f.getUTCSeconds())}` : ""}`;
      return `${d}   ${p}`;
    },
    timeInfo: () => i(),
    timeAxis: () => {
      const l = t.options().layout;
      return { height: t.timeScale().height(), width: t.timeScale().width(), fontSize: l.fontSize, fontFamily: l.fontFamily };
    }
  };
}
const bi = /* @__PURE__ */ new Map();
function hh(t) {
  let e = bi.get(t);
  return e || (e = new Intl.DateTimeFormat(t, { month: "short", timeZone: "UTC" }), bi.set(t, e)), e;
}
function it(t) {
  if (typeof t == "number") return t;
  if (typeof t == "string") {
    const e = Date.parse(t);
    return Number.isFinite(e) ? e / 1e3 : null;
  }
  return typeof t == "object" && t !== null && "year" in t ? Date.UTC(t.year, t.month - 1, t.day) / 1e3 : null;
}
function Ln(t) {
  if (t.length < 2) return 86400;
  const e = [];
  for (let n = Math.max(1, t.length - 50); n < t.length; n++) {
    const o = it(t[n - 1].time), i = it(t[n].time);
    o != null && i != null && i > o && e.push(i - o);
  }
  return e.length === 0 ? 86400 : (e.sort((n, o) => n - o), e[Math.floor(e.length / 2)]);
}
function Jn(t, e, n) {
  const o = t.length, i = it(t[0].time), r = it(t[o - 1].time);
  if (i == null || r == null) return null;
  const l = (n == null ? void 0 : n.timeKey) ?? ((c) => c), s = l(e);
  if (s >= l(r)) {
    if (n) return o - 1 + n.slots(e, r);
    if (e <= r) return o - 1;
    const c = Ln(t);
    return c > 0 ? o - 1 + Math.floor((e - r) / c) : null;
  }
  if (s < l(i)) {
    if (n != null && n.pastSlots) return -n.pastSlots(e, i);
    const c = Ln(t);
    return c > 0 ? (e - i) / c : null;
  }
  return uh(t, s, l);
}
function uh(t, e, n) {
  let o = 0, i = t.length - 1;
  for (; o < i; ) {
    const r = o + i + 1 >> 1, l = it(t[r].time);
    l != null && n(l) <= e ? o = r : i = r - 1;
  }
  return o;
}
function Ml(t, e) {
  const n = t.timeScale(), o = Math.floor(e), i = n.logicalToCoordinate(o);
  if (i == null) return null;
  const r = e - o;
  if (r === 0) return i;
  const l = n.logicalToCoordinate(o + 1);
  return l == null ? i : i + r * (l - i);
}
function Fh(t, e, n, o) {
  if (n.length === 0) return null;
  const i = Jn(n, e, o);
  return i == null ? null : Ml(t, i);
}
function dh(t, e) {
  if (t.length === 0) return null;
  const n = it(e);
  if (n == null) return t[0];
  let o = t[0], i = 1 / 0;
  for (const r of t) {
    const l = it(r.time);
    if (l == null) continue;
    const s = Math.abs(l - n);
    s < i && (o = r, i = s);
  }
  return o;
}
const mi = "#1e53e5";
function ph(t, e, n) {
  const o = { clips: /* @__PURE__ */ new Map(), grads: /* @__PURE__ */ new Map() };
  for (const i of e) to(t, i, n, o);
}
function to(t, e, n, o) {
  switch (e.t) {
    case "clip": {
      const l = e.polys;
      o.clips.set(e.name, (s) => {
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
      const { x: l, y: s, w: c, h: a } = e;
      o.clips.set(e.name, (f) => {
        const h = new Path2D();
        h.rect(l, s, c, a), f.clip(h);
      });
      return;
    }
    case "radialGradient": {
      const l = t.createRadialGradient(e.cx, e.cy, 0, e.cx, e.cy, e.r);
      for (const s of e.stops) l.addColorStop(s.offset, Ll(s.color, s.opacity));
      o.grads.set(e.name, l);
      return;
    }
    case "hit":
    case "hitPath":
      return;
    case "anchors":
      kh(t, e.pts, e.squares, n.anchors);
      return;
  }
  const i = "clip" in e && e.clip ? o.clips.get(e.clip) : void 0, r = !!i || e.t === "group" || "transform" in e && !!e.transform;
  switch (r && t.save(), i && i(t), e.t) {
    case "line": {
      const l = new Path2D();
      l.moveTo(e.a.x, e.a.y), l.lineTo(e.b.x, e.b.y), de(t, l, e, o, !1);
      break;
    }
    case "polyline":
    case "polygon": {
      const l = new Path2D();
      e.pts.forEach((s, c) => c === 0 ? l.moveTo(s.x, s.y) : l.lineTo(s.x, s.y)), e.t === "polygon" && e.pts.length && l.closePath(), de(t, l, e, o, !0);
      break;
    }
    case "path": {
      e.transform && _n(t, e.transform), de(t, new Path2D(e.d), e, o, !0);
      break;
    }
    case "rect": {
      if (e.w < 0 || e.h < 0) break;
      const l = new Path2D(), s = Math.min(e.rx ?? e.ry ?? 0, e.w / 2), c = Math.min(e.ry ?? e.rx ?? 0, e.h / 2);
      s > 0 || c > 0 ? eo(l, e.x, e.y, e.w, e.h, s, c) : l.rect(e.x, e.y, e.w, e.h), de(t, l, e, o, !0);
      break;
    }
    case "circle": {
      if (e.r <= 0) break;
      const l = new Path2D();
      l.arc(e.cx, e.cy, e.r, 0, Math.PI * 2), de(t, l, e, o, !0);
      break;
    }
    case "ellipse": {
      if (e.transform && _n(t, e.transform), e.rx <= 0 || e.ry <= 0) break;
      const l = new Path2D();
      l.ellipse(e.cx, e.cy, e.rx, e.ry, 0, 0, Math.PI * 2), de(t, l, e, o, !0);
      break;
    }
    case "text":
      gh(t, e, n);
      break;
    case "image":
      mh(t, e, n);
      break;
    case "glyph":
      wh(t, e, n);
      break;
    case "group": {
      if (e.transform && _n(t, e.transform), e.opacity != null && e.opacity < 1) {
        const l = xh(t);
        if (l) {
          for (const s of e.items) to(l, s, n, o);
          t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.globalAlpha *= e.opacity, t.drawImage(l.canvas, 0, 0), t.restore();
          break;
        }
        t.globalAlpha *= e.opacity;
      }
      for (const l of e.items) to(t, l, n, o);
      break;
    }
  }
  r && t.restore();
}
function xh(t) {
  const e = t.canvas.width, n = t.canvas.height;
  if (!e || !n) return null;
  const o = document.createElement("canvas");
  o.width = e, o.height = n;
  const i = o.getContext("2d");
  return i ? (i.setTransform(t.getTransform()), i) : null;
}
function de(t, e, n, o, i) {
  const r = n.fillRef ? o.grads.get(n.fillRef) ?? null : i ? n.fill ?? "#000000" : null, l = n.stroke, s = n.shadow;
  if (r && r !== "none" && r !== "transparent" && (t.save(), s && wi(t, s), t.globalAlpha *= n.fillOpacity ?? 1, t.fillStyle = r, t.fill(e, n.fillRule === "evenodd" ? "evenodd" : "nonzero"), t.restore()), l && l !== "none" && l !== "transparent") {
    const c = n.strokeWidth ?? 1;
    if (c <= 0) return;
    t.save(), s && (!r || r === "none" || r === "transparent") && wi(t, s), t.globalAlpha *= n.strokeOpacity ?? 1, t.strokeStyle = l, t.lineWidth = c, t.lineCap = n.cap ?? "butt", t.lineJoin = n.join ?? "miter", t.setLineDash(yh(n.dash)), t.stroke(e), t.restore();
  }
}
function wi(t, e) {
  t.shadowOffsetX = e.dx, t.shadowOffsetY = e.dy, t.shadowBlur = e.blur, t.shadowColor = e.color;
}
function yh(t) {
  if (!t || t === "none") return [];
  const e = t.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
  return !e.length || e.every((n) => n === 0) ? [] : e.length % 2 ? [...e, ...e] : e;
}
function eo(t, e, n, o, i, r, l) {
  t.moveTo(e + r, n), t.lineTo(e + o - r, n), t.ellipse(e + o - r, n + l, r, l, 0, -Math.PI / 2, 0), t.lineTo(e + o, n + i - l), t.ellipse(e + o - r, n + i - l, r, l, 0, 0, Math.PI / 2), t.lineTo(e + r, n + i), t.ellipse(e + r, n + i - l, r, l, 0, Math.PI / 2, Math.PI), t.lineTo(e, n + l), t.ellipse(e + r, n + l, r, l, 0, Math.PI, 3 * Math.PI / 2), t.closePath();
}
function _n(t, e) {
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
function gh(t, e, n) {
  const o = e.pre ? e.text : e.text.replace(/\s+/g, " ").trim();
  if (!o) return;
  t.save(), e.opacity != null && (t.globalAlpha *= e.opacity);
  const i = e.weight === "bold" ? 700 : e.weight ?? 400;
  t.font = `${e.fontStyle === "italic" ? "italic " : ""}${i} ${e.size}px ${e.family ?? n.fontFamily}`, t.textAlign = e.anchor === "middle" ? "center" : e.anchor === "end" ? "right" : "left";
  let r = e.y;
  e.baseline === "central" ? (t.textBaseline = "alphabetic", r += bh(t)) : t.textBaseline = e.baseline === "middle" ? "middle" : e.baseline === "hanging" ? "hanging" : "alphabetic", t.fillStyle = e.fill ?? "#000000", t.fillText(o, e.x, r), t.restore();
}
const ki = /* @__PURE__ */ new Map();
function bh(t) {
  let e = ki.get(t.font);
  if (e == null) {
    const n = t.measureText("H");
    e = (n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2, ki.set(t.font, e);
  }
  return e;
}
const Mi = /* @__PURE__ */ new Map();
function vl(t, e) {
  let n = Mi.get(t);
  return n || (n = new Image(), n.onload = () => {
    var o;
    return (o = e.onAsyncLoad) == null ? void 0 : o.call(e);
  }, n.src = t, Mi.set(t, n)), n.complete && n.naturalWidth > 0 ? n : null;
}
function mh(t, e, n) {
  if (!e.href) return;
  const o = vl(e.href, n);
  if (o) {
    if (t.save(), e.opacity != null && (t.globalAlpha *= e.opacity), e.stretch) t.drawImage(o, e.x, e.y, e.w, e.h);
    else {
      const i = Math.min(e.w / o.naturalWidth, e.h / o.naturalHeight), r = o.naturalWidth * i, l = o.naturalHeight * i;
      t.drawImage(o, e.x + (e.w - r) / 2, e.y + (e.h - l) / 2, r, l);
    }
    t.restore();
  }
}
function wh(t, e, n) {
  const o = e.glyph.trim();
  if (o) {
    if (o.startsWith("<svg")) {
      let i = o.replace(/currentColor/g, e.color);
      /xmlns=/.test(i) || (i = i.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
      const r = vl(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`, n);
      r && t.drawImage(r, e.x, e.y, e.size, e.size);
      return;
    }
    t.save(), t.font = `${e.size - 4}px ${n.fontFamily}`, t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = e.color, t.fillText(o, e.x + e.size / 2, e.y + e.size / 2), t.restore();
  }
}
function kh(t, e, n, o) {
  const i = o.selected ? 2 : 1;
  e.forEach((r, l) => {
    const s = !!(n != null && n.includes(l));
    if (t.save(), o.hovered === l) {
      t.strokeStyle = Ll(mi, 0.2), t.lineWidth = 3;
      const a = new Path2D();
      s ? eo(a, r.x - 6 - 1.5, r.y - 6 - 1.5, 15, 15, 4.5, 4.5) : a.arc(r.x, r.y, 6 + 1.5, 0, Math.PI * 2), t.stroke(a);
    }
    const c = new Path2D();
    if (s) {
      const a = 12 - i;
      eo(c, r.x - 6 + i / 2, r.y - 6 + i / 2, a, a, 3, 3);
    } else c.arc(r.x, r.y, 6 - i / 2, 0, Math.PI * 2);
    t.fillStyle = o.fillAt(r.y), t.fill(c), t.strokeStyle = mi, t.lineWidth = i, t.stroke(c), t.restore();
  });
}
function Ll(t, e) {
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
const $t = (t) => t.pointerType === "touch" || t.pointerType === "pen", Mh = () => `dw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
class _h {
  constructor(e, n, o = {}) {
    z(this, "chart");
    z(this, "series");
    z(this, "opts");
    z(this, "coords");
    z(this, "primitive");
    z(this, "el");
    z(this, "listeners", { change: /* @__PURE__ */ new Set(), add: /* @__PURE__ */ new Set(), update: /* @__PURE__ */ new Set(), remove: /* @__PURE__ */ new Set(), selection: /* @__PURE__ */ new Set(), tool: /* @__PURE__ */ new Set(), visibility: /* @__PURE__ */ new Set(), textEdit: /* @__PURE__ */ new Set(), gestureEnd: /* @__PURE__ */ new Set(), tableEdit: /* @__PURE__ */ new Set() });
    z(this, "list", []);
    z(this, "selected", []);
    /** "Hide all drawings": off = nothing is drawn or hit (not saved). */
    z(this, "visible", !0);
    z(this, "hovered", null);
    z(this, "spec", null);
    z(this, "glyph");
    z(this, "pending", []);
    z(this, "cursor", null);
    z(this, "gesture", null);
    /** UI state of the selected table: active cell, open editor, hovered
     *  resize edge. */
    z(this, "tableUi", null);
    /** Cursor over the hovered drawing (pointer, move when selected, resize
     *  cursors on anchors and table edges), null = the chart's own. */
    z(this, "hoverCursor", null);
    /** Modifiers held on the keyboard (used when `keyboard !== false`) and on the latest pointer event (used when `keyboard: false`). */
    z(this, "keyShift", !1);
    z(this, "keyCtrl", !1);
    z(this, "ptrShift", !1);
    z(this, "ptrCtrl", !1);
    z(this, "savedScroll", null);
    /** Removers of the active gesture's window / document listeners (destroy() runs them). */
    z(this, "gestureOff", []);
    /** Remover of the touchmove guard of a touch / pen hold. */
    z(this, "touchGuardOff", null);
    /** Touch / pen pointers down while the chart is held (pointerId): the chart is given back once they have all
     *  lifted (not with secondFingerPinch). */
    z(this, "heldTouches", null);
    z(this, "heldTouchesOff", null);
    /** The gesture asked for the chart back while a finger was still down. */
    z(this, "releaseWanted", !1);
    /** The last press was a touch: the double-click that follows it hits fills. */
    z(this, "lastTouch", !1);
    /** The last press was a touch or a pen: the double-click that follows it is hit with touchHitTolerance. */
    z(this, "lastTouchLike", !1);
    /** Drops the pending tap of a touch press on an unselected drawing (a second finger). */
    z(this, "cancelTap", null);
    z(this, "off", []);
    this.chart = e, this.series = n, this.opts = { magnet: "off", ...o };
    const i = o.bars ?? (() => Lh(n));
    this.coords = fh(e, n, i, () => [], o.timeInfo), o.formatLabel && (this.coords.formatLabel = o.formatLabel), this.primitive = new Th(this), n.attachPrimitive(this.primitive), this.el = e.chartElement(), this.listen(this.el, "pointerdown", (r) => this.onPointerDown(r), !0), this.listen(this.el, "pointermove", (r) => this.onHover(r)), this.listen(this.el, "pointerleave", () => {
      this.hoverCursor = null, this.setHover(null);
    }), this.listen(this.el, "dblclick", (r) => this.onDoubleClick(r), !0), o.keyboard !== !1 && (this.listen(window, "keydown", (r) => this.onKey(r)), this.listen(window, "keyup", (r) => this.onKey(r))), this.listen(window, "blur", () => {
      this.keyShift = this.keyCtrl = this.ptrShift = this.ptrCtrl = !1;
    }), this.off.push(Dc(() => {
      var r;
      for (const l of this.list) l.kind === "image" && Wc((r = l.image) == null ? void 0 : r.name) && this.remove(l.id);
      this.redraw();
    }));
  }
  on(e, n) {
    return this.listeners[e].add(n), () => this.listeners[e].delete(n);
  }
  /** Arm a tool (a DrawingKind of the core specs) or disarm (null). `glyph`:
   *  the font-icon glyph to place. */
  setTool(e, n = {}) {
    const o = e ? Gn(e) ?? null : null;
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
    const n = { id: Mh(), style: ye(e.kind), ...e };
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
    const r = ye("image"), l = this.add({
      kind: "image",
      points: [i],
      image: { name: e.name, ..._c(e.width, e.height, n, o) },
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
    const o = lh(n, this.coords, this.paneSize());
    return o ? (this.update(o), this.emit("gestureEnd"), !0) : !1;
  }
  /** The table UI state (active cell, editor open, hovered edge) or null. */
  tableState() {
    return this.tableUi;
  }
  setTableCellText(e, n, o) {
    const i = this.get(e);
    (i == null ? void 0 : i.kind) === "table" && this.update({ ...i, style: { ...i.style, ...zc(i.style, n, o) } });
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
      this.update({ ...o, style: { ...o.style, ...Ic(o.style, n === "insert-row" ? "row" : "column", i) } });
    else {
      const s = n === "remove-row" ? "row" : "column";
      if (!i || !$c(o.style, s)) return;
      const c = Rc(o.style, s, i);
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
    return this.list = Bf(n), this.select([]), this.changed(), this.list.length;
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
      const f = ue(i, a, r);
      if (!f) continue;
      const h = this.selected.includes(a.id), d = ((s = this.hovered) == null ? void 0 : s.id) === a.id && !a.locked;
      if (!h && !d && !gi(a, f, { x0: 0, y0: 0, x1: e, y1: n })) continue;
      const u = h || d && !this.spec, p = a.kind === "table" && h && ((c = this.tableUi) == null ? void 0 : c.id) === a.id ? this.tableUi : null, y = Wn(a, f, { w: e, h: n, coords: i, selected: u && !a.locked, hovered: d, textSelected: h, tableUi: p });
      o.push({ scene: y, selected: h, hoveredAnchor: d ? this.hovered.anchor : -1 }), h && a.locked && o.push({ scene: Pf(f, a.style.color), selected: h, hoveredAnchor: -1 });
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
      const s = ue(o, l, i);
      if (!s) continue;
      const c = Ma(l, s, o);
      for (const a of c.price) {
        const f = o.priceToY(a.price);
        f != null && e.push(vi(f, r.format(a.price), a.back, a.color));
      }
      for (const a of c.time) {
        const f = o.timeToX(a.time);
        f != null && n.push(vi(f, o.formatTime(a.time), a.back, a.color));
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
    return o.type === "gradient" && o.topColor && o.bottomColor ? Ah(o.topColor, o.bottomColor, n > 0 ? Math.max(0, Math.min(1, e / n)) : 0) : o.color ?? "#ffffff";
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
    return this.visible && !e.hidden && (this.opts.interval == null || Pl(e.visibility, this.opts.interval));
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
    return o ? Of(e, this.coords, n, o) : Df(e, this.coords, n);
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
    return i && et(this.coords, i) || e;
  }
  /** `touch`: a fill counts as the drawing's body; a mouse or pen press on
   *  a fill passes through to the chart.
   *  `touchLike`: a touch / pen pointer, hit with `touchHitTolerance`. */
  hitTopmost(e, n, o) {
    const { w: i, h: r } = this.paneSize();
    if (e.x < 0 || e.x > i || e.y < 0 || e.y > r) return null;
    const l = (f) => (h) => {
      if (!this.shown(h)) return null;
      const d = ue(this.coords, h, { w: i, h: r });
      if (!d) return null;
      const u = Math.max(f ?? 0, 6) + 16;
      return gi(h, d, { x0: e.x - u, y0: e.y - u, x1: e.x + u, y1: e.y + u }) ? ba(h, d, e, i, r, this.coords, this.selected.includes(h.id), f) : null;
    }, s = o ? this.opts.touchHitTolerance : void 0;
    let c = null;
    if (s != null && s > 6) {
      const f = ni(this.list, l(), { fills: !1 });
      f && (c = { item: f.item, hit: l(s)(f.item) ?? f.hit });
    }
    c ?? (c = ni(this.list, l(s), { fills: n }));
    const a = c && ue(this.coords, c.item, { w: i, h: r });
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
    if (this.savedScroll = { handleScroll: structuredClone(n.handleScroll), handleScale: structuredClone(n.handleScale) }, this.chart.applyOptions({ handleScroll: !1, handleScale: !1 }), $t(e)) {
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
      !$t(i) || !this.heldTouches || (this.heldTouches.delete(i.pointerId), !this.heldTouches.size && this.releaseWanted && this.releaseChart());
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
    const o = this.hitTopmost(n, e.pointerType === "touch", $t(e));
    this.setHover(o ? { id: o.drawing.id, anchor: o.mode.hit === "handle" ? o.mode.handleIndex : -1 } : null);
    const i = (o == null ? void 0 : o.drawing.kind) === "table" && o.mode.hit === "handle" ? Fr(o.mode.handleIndex) : null, r = this.tableUi;
    (o == null ? void 0 : o.drawing.kind) === "table" && this.selected.includes(o.drawing.id) ? ((((l = r == null ? void 0 : r.edge) == null ? void 0 : l.row) ?? -1) !== ((i == null ? void 0 : i.row) ?? -1) || (((s = r == null ? void 0 : r.edge) == null ? void 0 : s.col) ?? -1) !== ((i == null ? void 0 : i.col) ?? -1) || (r == null ? void 0 : r.id) !== o.drawing.id) && (this.tableUi = r && r.id === o.drawing.id ? { ...r, edge: i } : { id: o.drawing.id, cell: null, editing: !1, edge: i }, this.redraw()) : r != null && r.edge && (this.tableUi = { ...r, edge: null }, this.redraw()), this.hoverCursor = o ? o.drawing.locked ? "default" : i ? i.col != null && i.row != null ? "default" : i.col != null ? "ew-resize" : "ns-resize" : o.mode.hit === "handle" ? oh(o.pts[o.mode.handleIndex] ?? n, o.pts) : this.selected.includes(o.drawing.id) ? "move" : "pointer" : null;
  }
  onPointerDown(e) {
    var r, l, s;
    if (this.opts.interactive === !1 || e.button !== 0) return;
    if ($t(e) && e.isPrimary === !1) {
      (r = this.heldTouches) == null || r.add(e.pointerId), this.spec && this.cancelPlacement(), (l = this.cancelTap) == null || l.call(this);
      return;
    }
    $t(e) && this.heldTouches && this.releaseChart(!0), this.lastTouch = e.pointerType === "touch", this.lastTouchLike = $t(e), this.pointerMods(e);
    let n = this.panePoint(e);
    const { w: o, h: i } = this.paneSize();
    if (n.x < 0 || n.x > o || n.y < 0 || n.y > i) {
      if (!(this.opts.clampToPane && this.spec && this.pending.length)) return;
      n = this.toPane(n);
    }
    if (this.spec) {
      if (e.stopPropagation(), this.holdChart(e), this.spec.freehand) this.startFreehand(n);
      else if ($t(e) && !(this.pending.length === 0 && (this.spec.variableLength || this.spec.pointCount > 1)))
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
    n && ((i = Gn(n.drawing.kind)) != null && i.textEditable) && (e.stopPropagation(), this.emit("textEdit", n.drawing, vh(n.drawing, n.pts)));
  }
  placementClick(e) {
    const n = this.spec;
    if (n.kind === "image") return;
    const o = e, i = this.pending, r = this.coords;
    if (n.variableLength && i.length >= 1) {
      const u = (p) => {
        const y = et(r, p);
        return !!y && Math.hypot(y.x - o.x, y.y - o.y) < hl;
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
    const s = this.shift ? xi(n.kind, i, l, r) : { point: l }, c = s.point, a = s.extra ? [...i, c, s.extra] : [...i, c];
    if (n.variableLength || a.length < n.pointCount) {
      this.pending = a, this.cursor = o, this.redraw();
      return;
    }
    const { w: f, h } = this.paneSize();
    let d = pi(n.kind, a, r, { w: f, h }, { glyph: this.glyph });
    d && n.kind === "signpost" && (d = { ...d, style: { ...ye("signpost"), signpostPosition: rl(r, a[0], h) } }), this.pending = [], this.cursor = null, d ? this.placeNew(d, n.textEditable ? o : null) : this.afterPlacement();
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
      Math.hypot(r.x - n.x, r.y - n.y) >= di && this.placementClick(r);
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
    const r = (f) => {
      const h = this.panePoint(f);
      return Math.hypot(h.x - n.x, h.y - n.y) >= $f;
    }, l = this.gestureListen(document, "pointermove", (f) => {
      r(f) && (i = !0);
    }), s = () => {
      l(), c(), a(), this.cancelTap = null;
    }, c = this.gestureListen(document, "pointerup", (f) => {
      s();
      const h = performance.now() - o > (this.opts.tapMaxDuration ?? Rf);
      i || h || r(f) || !this.get(e) || (this.select([e]), this.emit("gestureEnd"));
    }), a = this.gestureListen(document, "pointercancel", s);
    this.cancelTap = s;
  }
  finishVariable(e) {
    const n = this.spec;
    if (!(n != null && n.variableLength) || this.pending.length < 2) return;
    const { w: o, h: i } = this.paneSize(), r = pi(n.kind, this.pending, this.coords, { w: o, h: i }, { closed: e });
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
      if (this.cursor = c, Math.hypot(c.x - i.x, c.y - i.y) < If) return;
      const a = N(this.coords, c);
      a && (i = c, this.pending = [...this.pending, a], this.redraw());
    }, l = this.gestureListen(document, "pointermove", (s) => r(s));
    this.onRelease(document, (s) => {
      l(), this.releaseChart();
      const c = s.type === "pointercancel" ? [] : this.pending;
      this.pending = [], this.cursor = null;
      const a = c.length >= 2 ? Qn(n.kind, c) : null;
      a ? this.placeNew(a, null) : this.afterPlacement();
    });
  }
  selectionDown(e, n) {
    const o = this.hitTopmost(n, e.pointerType === "touch", $t(e)), i = e.ctrlKey || e.metaKey;
    if (!o) {
      !i && this.selected.length && this.select([]);
      return;
    }
    if ($t(e) && !this.selected.includes(o.drawing.id)) {
      this.tapSelect(o.drawing.id, n);
      return;
    }
    e.stopPropagation(), this.holdChart(e);
    const r = this.selected, l = r.includes(o.drawing.id), s = l && r.length > 1;
    if (!i && !l && this.select([o.drawing.id]), o.drawing.locked) {
      i ? this.toggle(o.drawing.id) : s && this.select([o.drawing.id]), this.onRelease(window, () => this.releaseChart());
      return;
    }
    const c = this.paneSize(), a = s && o.mode.hit === "body" ? r.map((u) => this.get(u)).filter((u) => !!u && !u.locked && this.shown(u)).map((u) => ({ start: u, startScreen: ue(this.coords, u, c) })).filter((u) => !!u.startScreen) : void 0;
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
      const p = this.panePoint(u);
      this.dragMove(this.opts.clampToPane ? this.toPane(p) : p);
    }, h = this.gestureListen(document, "pointermove", (u) => f(u)), d = () => {
      var p, y;
      h();
      const u = this.gesture;
      if (u && !u.active && (u.pendingToggle ? this.toggle(u.id) : u.pendingCollapse && this.select([u.id]), u.start.kind === "table" && !i && (u.mode.hit === "body" && u.mode.cell && l ? this.openCell(u.start, u.mode.cell) : u.mode.hit === "handle" && u.mode.handleIndex < 4 && ((p = this.tableUi) == null ? void 0 : p.id) === u.id && (this.tableUi = { ...this.tableUi, cell: null, editing: !1 }, this.redraw()))), u != null && u.active && u.start.kind === "image") {
        const x = this.get(u.id);
        if (((y = x == null ? void 0 : x.image) == null ? void 0 : y.dx) != null) {
          const { dx: g, ...b } = x.image;
          this.update({ ...x, image: b });
        }
      }
      this.endGesture(), this.emit("gestureEnd");
    };
    this.onRelease(document, d);
  }
  dragMove(e) {
    const n = this.gesture;
    if (!n) return;
    if (!n.active) {
      if (!n.canDrag || Math.hypot(e.x - n.startCursor.x, e.y - n.startCursor.y) < di) return;
      if (n.pendingToggle && n.mode.hit === "body" && !n.group) {
        const { id: i, ...r } = n.start;
        this.add(r), this.select([n.id]);
      }
      n.active = !0, n.pendingToggle = !1, n.pendingCollapse = !1;
    }
    if (n.group) {
      const i = { dx: e.x - n.startCursor.x, dy: e.y - n.startCursor.y }, { dx: r, dy: l } = this.shift ? $o(i.dx, i.dy) : i;
      for (const s of n.group) {
        const c = Kn(this.coords, s.start, s.startScreen, r, l, this.paneSize());
        c && this.update(c);
      }
      return;
    }
    const o = Qf(n, e, this.coords, this.snapFn(), this.shift);
    o && this.update(o);
  }
  endGesture() {
    this.gesture = null, this.releaseChart();
  }
  openCell(e, n) {
    this.tableUi = { id: e.id, cell: n, editing: !0, edge: null }, this.redraw();
    const o = ue(this.coords, e, this.paneSize());
    if (!o) return;
    const i = To(e, o[0]), [r, l] = n;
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
    const l = this.coords, s = i.map((u) => et(l, u)).filter((u) => !!u);
    if (!s.length) return null;
    const c = ye(o.kind), a = this.aimAt(r), f = s.map((u) => ({ t: "circle", cx: u.x, cy: u.y, r: 3, fill: c.color }));
    if (!o.variableLength && !o.freehand && !Wf.has(o.kind) && s.length === i.length && s.length < o.pointCount) {
      const u = this.dataAt(a), p = u && this.shift ? xi(o.kind, i, u, l) : null, y = p ? p.point : u;
      if (y) {
        const x = [...i, y];
        for (p != null && p.extra && x.push(p.extra); x.length < o.pointCount; ) x.push(y);
        const g = Qn(o.kind, x), b = g && o.kind === "gann-square" ? xl(g, l) : g, m = b ? { ...b, id: "__preview__", style: c } : null, w = m ? dl(l, m.points) : null;
        if (m && w) return [...Wn(m, w, { w: e, h: n, coords: l, selected: !1 }), ...f];
      }
    }
    if (o.freehand && s.length >= 2)
      return Wn({ id: "__preview__", kind: o.kind, points: i, style: c }, s, { w: e, h: n, coords: l, selected: !1 });
    const h = s[s.length - 1], d = [];
    return s.length >= 2 && d.push({ t: "polyline", pts: s, fill: "none", stroke: c.color, strokeWidth: c.width, cap: "round" }), d.push({ t: "line", a: h, b: a, stroke: c.color, strokeWidth: c.width, cap: "round" }), [...d, ...f];
  }
}
function vh(t, e) {
  return (t.kind === "callout" || t.kind === "note") && e[1] ? e[1] : t.kind === "price-note" && e[1] ? { x: (e[0].x + e[1].x) / 2, y: (e[0].y + e[1].y) / 2 } : e[0];
}
function Lh(t) {
  return t.data().map((e) => {
    const n = e, o = n.value ?? n.close ?? 0;
    return { time: n.time, open: n.open ?? o, high: n.high ?? o, low: n.low ?? o, close: n.close ?? o, volume: n.volume };
  });
}
function Ah(t, e, n) {
  const o = /^#([0-9a-f]{6})$/i.exec(t), i = /^#([0-9a-f]{6})$/i.exec(e);
  if (!o || !i) return t;
  const r = parseInt(o[1], 16), l = parseInt(i[1], 16), s = (c) => Math.round((r >> c & 255) + ((l >> c & 255) - (r >> c & 255)) * n);
  return "#" + (s(16) << 16 | s(8) << 8 | s(0)).toString(16).padStart(6, "0");
}
function vi(t, e, n, o) {
  return { coordinate: () => t, text: () => e, backColor: () => n, textColor: () => o, visible: () => !0, tickVisible: () => !0 };
}
class Th {
  constructor(e) {
    z(this, "m");
    z(this, "request", null);
    z(this, "view");
    z(this, "axis", { price: [], time: [] });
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
        ph(n, a.scene, { fontFamily: l, anchors: { fillAt: s, selected: a.selected, hovered: a.hoveredAnchor }, onAsyncLoad: c });
      n.restore();
    });
  }
}
const Nh = {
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
}, Hh = "0.12.2";
export {
  ih as ANCHORABLE_KINDS,
  mi as ANCHOR_COLOR,
  ch as BOUNDED_KINDS,
  no as DEFAULT_STYLE,
  _h as DrawingManager,
  Bh as ENGLISH_NUMBER_FORMAT,
  zh as IMAGE_MAX_BYTES,
  Jo as IMAGE_MAX_SIDE,
  Dh as IMAGE_TYPES,
  sh as LABEL_MARGIN,
  In as OVERLAY_SPECS,
  Nh as STYLE_FIELDS,
  Hh as VERSION,
  oh as anchorCursor,
  Qf as applyDrag,
  Qn as buildNewDrawing,
  Wh as cacheImage,
  po as cachedTextWidth,
  Eh as clearTextWidthCache,
  Oc as decodeImage,
  ye as defaultStyleFor,
  ph as drawScene,
  Ma as drawingAxisLabels,
  $h as factoryStyleFor,
  Ih as fibLevelAt,
  Gn as findOverlaySpec,
  pi as finishPlacement,
  zl as getNumberFormat,
  ba as hitTestKind,
  rh as isAnchorable,
  Pl as isVisibleOnInterval,
  fh as makeCoords,
  gi as mayReach,
  Ef as migrateDrawing,
  Dc as onImagesChanged,
  Bf as parseDrawings,
  ni as pickTopmostHit,
  Pf as sceneLockedAnchors,
  Wn as sceneOf,
  Rh as setDefaultStyleOverride,
  Oh as setImageReader,
  Ph as setNumberFormat,
  Fh as timeToXFallback,
  lh as toggleAnchored,
  $l as volumeProfileDefaults,
  ho as volumeProfileStyle
};
//# sourceMappingURL=lightweight-charts-drawing.es.js.map
