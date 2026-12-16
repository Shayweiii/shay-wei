import {
  $e,
  Ae,
  Ce,
  Dp,
  Fe,
  Ge,
  He,
  Ie,
  Je,
  Ke,
  Me,
  Oe,
  Qe,
  Re,
  Se,
  Ve,
  We,
  Xe,
  Ye,
  a,
  et,
  gp,
  gt,
  ht,
  je,
  mt,
  n,
  pt,
  r as r2,
  rt,
  we,
  y,
  ze
} from "./chunk-AUSEVQYM.js";
import {
  r,
  t
} from "./chunk-K6TZHZNF.js";

var te, E, ne, re, ie, ae, oe, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se2, Ce2, we2, Te, Ee, De, Oe2, ke, Ae2 = t((() => {
  te = Object.create, E = Object.defineProperty, ne = Object.getOwnPropertyDescriptor, re = Object.getOwnPropertyNames, ie = Object.getPrototypeOf, ae = Object.prototype.hasOwnProperty, oe = (e, t2) => (t2 = Symbol[e]) ? t2 : Symbol.for("Symbol." + e), se = (e) => {
    throw TypeError(e);
  }, ce = (e, t2, n2) => t2 in e ? E(e, t2, { enumerable: !0, configurable: !0, writable: !0, value: n2 }) : e[t2] = n2, le = (e, t2) => E(e, "name", { value: t2, configurable: !0 }), ue = ((t2) => r === void 0 ? typeof Proxy < "u" ? new Proxy(t2, { get: (t3, n2) => (r === void 0 ? t3 : r)[n2] }) : t2 : r)(function(t2) {
    if (r !== void 0) return r.apply(this, arguments);
    throw Error('Dynamic require of "' + t2 + '" is not supported');
  }), de = (e, t2) => function() {
    try {
      return t2 || (0, e[re(e)[0]])((t2 = { exports: {} }).exports, t2), t2.exports;
    } catch (e2) {
      throw t2 = 0, e2;
    }
  }, fe = (e, t2) => {
    for (var n2 in t2) E(e, n2, { get: t2[n2], enumerable: !0 });
  }, pe = (e, t2, n2, r3) => {
    if (t2 && typeof t2 == "object" || typeof t2 == "function") for (let i of re(t2)) !ae.call(e, i) && i !== n2 && E(e, i, { get: () => t2[i], enumerable: !(r3 = ne(t2, i)) || r3.enumerable });
    return e;
  }, me = (e, t2, n2) => (n2 = e == null ? {} : te(ie(e)), pe(t2 || !e || !e.__esModule ? E(n2, "default", { value: e, enumerable: !0 }) : n2, e)), he = (e) => [, , , te(e?.[oe("metadata")] ?? null)], ge = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], _e = (e) => e !== void 0 && typeof e != "function" ? se("Function expected") : e, ve = (e, t2, n2, r3, i) => ({ kind: ge[e], name: t2, metadata: r3, addInitializer: (e2) => n2._ ? se("Already initialized") : i.push(_e(e2 || null)) }), ye = (e, t2) => ce(t2, oe("metadata"), e[3]), be = (e, t2, n2, r3) => {
    for (var i = 0, a2 = e[t2 >> 1], o = a2 && a2.length; i < o; i++) t2 & 1 ? a2[i].call(n2) : r3 = a2[i].call(n2, r3);
    return r3;
  }, xe = (e, t2, n2, r3, i, a2) => {
    var o, s, c, l, u, d = t2 & 7, f = !!(t2 & 8), p = !!(t2 & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = ge[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && ne(d < 4 ? i : { get [n2]() {
      return Te(this, a2);
    }, set [n2](e2) {
      return Ee(this, a2, e2);
    } }, n2));
    d ? p && d < 4 && le(a2, (d > 2 ? "set " : d > 1 ? "get " : "") + n2) : le(i, n2);
    for (var y2 = r3.length - 1; y2 >= 0; y2--) l = ve(d, n2, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e2) => we2(i, e2) : (e2) => n2 in e2 }, d ^ 3 && (u.get = p ? (e2) => (d ^ 1 ? Te : De)(e2, i, d ^ 4 ? a2 : v.get) : (e2) => e2[n2]), d > 2 && (u.set = p ? (e2, t3) => Ee(e2, i, t3, d ^ 4 ? a2 : v.set) : (e2, t3) => e2[n2] = t3)), s = (0, r3[y2])(d ? d < 4 ? p ? a2 : v[h] : d > 4 ? void 0 : { get: v.get, set: v.set } : i, l), c._ = 1, d ^ 4 || s === void 0 ? _e(s) && (d > 4 ? g.unshift(s) : d ? p ? a2 = s : v[h] = s : i = s) : typeof s != "object" || !s ? se("Object expected") : (_e(o = s.get) && (v.get = o), _e(o = s.set) && (v.set = o), _e(o = s.init) && g.unshift(o));
    return d || ye(e, i), v && E(i, n2, v), p ? d ^ 4 ? a2 : v : i;
  }, Se2 = (e, t2, n2) => ce(e, typeof t2 == "symbol" ? t2 : t2 + "", n2), Ce2 = (e, t2, n2) => t2.has(e) || se("Cannot " + n2), we2 = (e, t2) => Object(t2) === t2 ? e.has(t2) : se('Cannot use the "in" operator on this value'), Te = (e, t2, n2) => (Ce2(e, t2, "read from private field"), n2 ? n2.call(e) : t2.get(e)), Ee = (e, t2, n2, r3) => (Ce2(e, t2, "write to private field"), r3 ? r3.call(e, n2) : t2.set(e, n2), n2), De = (e, t2, n2) => (Ce2(e, t2, "access private method"), n2), Oe2 = (e, t2, n2) => {
    if (t2 != null) {
      typeof t2 != "object" && typeof t2 != "function" && se("Object expected");
      var r3, i;
      n2 && (r3 = t2[oe("asyncDispose")]), r3 === void 0 && (r3 = t2[oe("dispose")], n2 && (i = r3)), typeof r3 != "function" && se("Object not disposable"), i && (r3 = function() {
        try {
          i.call(this);
        } catch (e2) {
          return Promise.reject(e2);
        }
      }), e.push([n2, r3, t2]);
    } else n2 && e.push([n2]);
    return t2;
  }, ke = (e, t2, n2) => {
    var r3 = typeof SuppressedError == "function" ? SuppressedError : function(e2, t3, n3, r4) {
      return r4 = Error(n3), r4.name = "SuppressedError", r4.error = e2, r4.suppressed = t3, r4;
    }, i = (e2) => t2 = n2 ? new r3(e2, t2, "An error was suppressed during disposal") : (n2 = !0, e2), a2 = (r4) => {
      for (; r4 = e.pop(); ) try {
        var o = r4[1] && r4[1].call(r4[2]);
        if (r4[0]) return Promise.resolve(o).then(a2, (e2) => (i(e2), a2()));
      } catch (e2) {
        i(e2);
      }
      if (n2) throw t2;
    };
    return a2();
  };
}));
function je2(e, t2) {
  e.indexOf(t2) === -1 && e.push(t2);
}
function Me2(e, t2) {
  let n2 = e.indexOf(t2);
  n2 > -1 && e.splice(n2, 1);
}
function Ne([...e], t2, n2) {
  let r3 = t2 < 0 ? e.length + t2 : t2;
  if (r3 >= 0 && r3 < e.length) {
    let r4 = n2 < 0 ? e.length + n2 : n2, [i] = e.splice(t2, 1);
    e.splice(r4, 0, i);
  }
  return e;
}
function Pe(e) {
  let t2;
  return () => (t2 === void 0 && (t2 = e()), t2);
}
function Fe2(e, t2, n2, r3, i) {
  let a2, o, s = 0;
  do
    o = t2 + (n2 - t2) / 2, a2 = Hs(o, r3, i) - e, a2 > 0 ? n2 = o : t2 = o;
  while (Math.abs(a2) > Us && ++s < Ws);
  return o;
}
function Ie2(e, t2, n2, r3) {
  if (e === t2 && n2 === r3) return F;
  let i = (t3) => Fe2(t3, 0, 1, e, n2);
  return (e2) => e2 === 0 || e2 === 1 ? e2 : Hs(i(e2), t2, r3);
}
function Le(e, t2) {
  return rc(e) ? e[Vs(0, e.length, t2)] : e;
}
function Re2(e) {
  let t2 = /* @__PURE__ */ new Set(), n2 = /* @__PURE__ */ new Set(), r3 = !1, i = !1, a2 = /* @__PURE__ */ new WeakSet(), o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t3) {
    a2.has(t3) && (c.schedule(t3), e()), t3(o);
  }
  let c = { schedule: (e2, i2 = !1, o2 = !1) => {
    let s2 = o2 && r3 ? t2 : n2;
    return i2 && a2.add(e2), s2.add(e2), e2;
  }, cancel: (e2) => {
    n2.delete(e2), a2.delete(e2);
  }, process: (e2) => {
    if (o = e2, r3) {
      i = !0;
      return;
    }
    r3 = !0;
    let a3 = t2;
    t2 = n2, n2 = a3, t2.forEach(s), t2.clear(), r3 = !1, i && (i = !1, c.process(e2));
  } };
  return c;
}
function ze2(e, t2) {
  let n2 = !1, r3 = !0, i = { delta: 0, timestamp: 0, isProcessing: !1 }, a2 = () => n2 = !0, o = cc.reduce((e2, t3) => (e2[t3] = Re2(a2), e2), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
    let a3 = P.useManualTiming, o2 = a3 ? i.timestamp : performance.now();
    n2 = !1, a3 || (i.delta = r3 ? 1e3 / 60 : Math.max(Math.min(o2 - i.timestamp, lc), 1)), i.timestamp = o2, i.isProcessing = !0, s.process(i), c.process(i), l.process(i), u.process(i), d.process(i), f.process(i), p.process(i), m.process(i), i.isProcessing = !1, n2 && t2 && (r3 = !1, e(h));
  }, g = () => {
    n2 = !0, r3 = !0, i.isProcessing || e(h);
  };
  return { schedule: cc.reduce((e2, t3) => {
    let r4 = o[t3];
    return e2[t3] = (e3, t4 = !1, i2 = !1) => (n2 || g(), r4.schedule(e3, t4, i2)), e2;
  }, {}), cancel: (e2) => {
    for (let t3 = 0; t3 < cc.length; t3++) o[cc[t3]].cancel(e2);
  }, state: i, steps: o };
}
function Be() {
  dc = void 0;
}
function Ve2(e) {
  return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
function He2(e) {
  return e == null;
}
function Ue(e) {
  let t2 = "", n2 = "", r3 = "", i = "";
  return e.length > 5 ? (t2 = e.substring(1, 3), n2 = e.substring(3, 5), r3 = e.substring(5, 7), i = e.substring(7, 9)) : (t2 = e.substring(1, 2), n2 = e.substring(2, 3), r3 = e.substring(3, 4), i = e.substring(4, 5), t2 += t2, n2 += n2, r3 += r3, i += i), { red: parseInt(t2, 16), green: parseInt(n2, 16), blue: parseInt(r3, 16), alpha: i ? parseInt(i, 16) / 255 : 1 };
}
function We2(e) {
  return isNaN(e) && typeof e == "string" && (e.match(xc)?.length || 0) + (e.match(Pc)?.length || 0) > 0;
}
function Ge2(e) {
  let t2 = e.toString(), n2 = [], r3 = { color: [], number: [], var: [] }, i = [], a2 = 0;
  return { values: n2, split: t2.replace(Bc, (e2) => (G.test(e2) ? (r3.color.push(a2), i.push(Ic), n2.push(G.parse(e2))) : e2.startsWith(Rc) ? (r3.var.push(a2), i.push(Lc), n2.push(e2)) : (r3.number.push(a2), i.push(Fc), n2.push(parseFloat(e2))), ++a2, zc)).split(zc), indexes: r3, types: i };
}
function Ke2(e) {
  return Ge2(e).values;
}
function qe({ split: e, types: t2 }) {
  let n2 = e.length;
  return (r3) => {
    let i = "";
    for (let a2 = 0; a2 < n2; a2++) if (i += e[a2], r3[a2] !== void 0) {
      let e2 = t2[a2];
      e2 === Fc ? i += bc(r3[a2]) : e2 === Ic ? i += G.transform(r3[a2]) : i += r3[a2];
    }
    return i;
  };
}
function Je2(e) {
  return qe(Ge2(e));
}
function Ye2(e) {
  let t2 = Ge2(e);
  return qe(t2)(t2.values.map((e2, n2) => Hc(e2, t2.split[n2])));
}
function Xe2(e, t2, n2) {
  return n2 < 0 && (n2 += 1), n2 > 1 && --n2, n2 < 1 / 6 ? e + (t2 - e) * 6 * n2 : n2 < 1 / 2 ? t2 : n2 < 2 / 3 ? e + (t2 - e) * (2 / 3 - n2) * 6 : e;
}
function Ze({ hue: e, saturation: t2, lightness: n2, alpha: r3 }) {
  e /= 360, t2 /= 100, n2 /= 100;
  let i = 0, a2 = 0, o = 0;
  if (!t2) i = a2 = o = n2;
  else {
    let r4 = n2 < 0.5 ? n2 * (1 + t2) : n2 + t2 - n2 * t2, s = 2 * n2 - r4;
    i = Xe2(s, r4, e + 1 / 3), a2 = Xe2(s, r4, e), o = Xe2(s, r4, e - 1 / 3);
  }
  return { red: Math.round(i * 255), green: Math.round(a2 * 255), blue: Math.round(o * 255), alpha: r3 };
}
function Qe2(e, t2) {
  return (n2) => n2 > 0 ? t2 : e;
}
function $e2(e) {
  let t2 = Gc(e);
  if ("".concat(e), !t2) return !1;
  let n2 = t2.parse(e);
  return t2 === Nc && (n2 = Ze(n2)), n2;
}
function et2(e, t2) {
  return qc.has(e) ? (n2) => n2 <= 0 ? e : t2 : (n2) => n2 >= 1 ? t2 : e;
}
function tt(e, t2) {
  return (n2) => q(e, t2, n2);
}
function nt(e) {
  return typeof e == "number" ? tt : typeof e == "string" ? hc(e) ? Qe2 : G.test(e) ? Kc : Jc : Array.isArray(e) ? rt2 : typeof e == "object" ? G.test(e) ? Kc : it : Qe2;
}
function rt2(e, t2) {
  let n2 = [...e], r3 = n2.length, i = e.map((e2, n3) => nt(e2)(e2, t2[n3]));
  return (e2) => {
    for (let t3 = 0; t3 < r3; t3++) n2[t3] = i[t3](e2);
    return n2;
  };
}
function it(e, t2) {
  let n2 = { ...e, ...t2 }, r3 = {};
  for (let i in n2) e[i] !== void 0 && t2[i] !== void 0 && (r3[i] = nt(e[i])(e[i], t2[i]));
  return (e2) => {
    for (let t3 in r3) n2[t3] = r3[t3](e2);
    return n2;
  };
}
function at(e, t2) {
  let n2 = [], r3 = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t2.values.length; i++) {
    let a2 = t2.types[i], o = e.indexes[a2][r3[a2]];
    n2[i] = e.values[o] ?? 0, r3[a2]++;
  }
  return n2;
}
function ot(e, t2, n2) {
  return typeof e == "number" && typeof t2 == "number" && typeof n2 == "number" ? q(e, t2, n2) : nt(e)(e, t2);
}
function st(e) {
  let t2 = 0, n2 = e.next(t2);
  for (; !n2.done && t2 < 2e4; ) t2 += 50, n2 = e.next(t2);
  return t2 >= 2e4 ? 1 / 0 : t2;
}
function ct(e, t2 = 100, n2) {
  let r3 = n2({ ...e, keyframes: [0, t2] }), i = Math.min(st(r3), Xc);
  return { type: "keyframes", ease: (e2) => r3.next(i * e2).value / t2, duration: L(i) };
}
function lt(e, t2) {
  return e * Math.sqrt(1 - t2 * t2);
}
function ut(e, t2, n2) {
  let r3 = n2;
  for (let n3 = 1; n3 < Zc; n3++) r3 -= e(r3) / t2(r3);
  return r3;
}
function dt({ duration: e = J.duration, bounce: t2 = J.bounce, velocity: n2 = J.velocity, mass: r3 = J.mass }) {
  let i, a2;
  J.maxDuration;
  let o = 1 - t2;
  o = N(J.minDamping, J.maxDamping, o), e = N(J.minDuration, J.maxDuration, L(e)), o < 1 ? (i = (t3) => {
    let r4 = t3 * o, i2 = r4 * e, a3 = r4 - n2, s2 = lt(t3, o), c2 = Math.exp(-i2);
    return Qc - a3 / s2 * c2;
  }, a2 = (t3) => {
    let r4 = t3 * o * e, a3 = r4 * n2 + n2, s2 = o ** 2 * t3 ** 2 * e, c2 = Math.exp(-r4), l = lt(t3 ** 2, o);
    return (-i(t3) + Qc > 0 ? -1 : 1) * ((a3 - s2) * c2) / l;
  }) : (i = (t3) => {
    let r4 = Math.exp(-t3 * e), i2 = (t3 - n2) * e + 1;
    return -Qc + r4 * i2;
  }, a2 = (t3) => Math.exp(-t3 * e) * ((n2 - t3) * (e * e)));
  let s = 5 / e, c = ut(i, a2, s);
  if (e = I(e), isNaN(c)) return { stiffness: J.stiffness, damping: J.damping, duration: e };
  {
    let t3 = c ** 2 * r3;
    return { stiffness: t3, damping: o * 2 * Math.sqrt(r3 * t3), duration: e };
  }
}
function ft(e, t2) {
  return t2.some((t3) => e[t3] !== void 0);
}
function pt2(e) {
  let t2 = { velocity: J.velocity, stiffness: J.stiffness, damping: J.damping, mass: J.mass, isResolvedFromDuration: !1, ...e };
  if (!ft(e, el) && ft(e, $c)) if (t2.velocity = 0, e.visualDuration) {
    let n2 = e.visualDuration, r3 = 2 * Math.PI / (n2 * 1.2), i = r3 * r3, a2 = 2 * N(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
    t2 = { ...t2, mass: J.mass, stiffness: i, damping: a2 };
  } else {
    let n2 = dt({ ...e, velocity: 0 });
    t2 = { ...t2, ...n2, mass: J.mass }, t2.isResolvedFromDuration = !0;
  }
  return t2;
}
function mt2(e = J.visualDuration, t2 = J.bounce) {
  let n2 = typeof e == "object" ? e : { visualDuration: e, keyframes: [0, 1], bounce: t2 }, { restSpeed: r3, restDelta: i } = n2, a2 = n2.keyframes[0], o = n2.keyframes[n2.keyframes.length - 1], s = { done: !1, value: a2 }, { stiffness: c, damping: l, mass: u, duration: d, velocity: f, isResolvedFromDuration: p } = pt2({ ...n2, velocity: -L(n2.velocity || 0) }), m = f || 0, h = l / (2 * Math.sqrt(c * u)), g = o - a2, _ = L(Math.sqrt(c / u)), v = Math.abs(g) < 5;
  r3 ||= v ? J.restSpeed.granular : J.restSpeed.default, i ||= v ? J.restDelta.granular : J.restDelta.default;
  let y2, b, x, S, C, w;
  if (h < 1) x = lt(_, h), S = (m + h * _ * g) / x, y2 = (e2) => {
    let t3 = Math.exp(-h * _ * e2);
    return o - t3 * (S * Math.sin(x * e2) + g * Math.cos(x * e2));
  }, C = h * _ * S + g * x, w = h * _ * g - S * x, b = (e2) => Math.exp(-h * _ * e2) * (C * Math.sin(x * e2) + w * Math.cos(x * e2));
  else if (h === 1) {
    y2 = (e3) => o - Math.exp(-_ * e3) * (g + (m + _ * g) * e3);
    let e2 = m + _ * g;
    b = (t3) => Math.exp(-_ * t3) * (_ * e2 * t3 - m);
  } else {
    let e2 = _ * Math.sqrt(h * h - 1);
    y2 = (t4) => {
      let n4 = Math.exp(-h * _ * t4), r5 = Math.min(e2 * t4, 300);
      return o - n4 * ((m + h * _ * g) * Math.sinh(r5) + e2 * g * Math.cosh(r5)) / e2;
    };
    let t3 = (m + h * _ * g) / e2, n3 = h * _ * t3 - g * e2, r4 = h * _ * g - t3 * e2;
    b = (t4) => {
      let i2 = Math.exp(-h * _ * t4), a3 = Math.min(e2 * t4, 300);
      return i2 * (n3 * Math.sinh(a3) + r4 * Math.cosh(a3));
    };
  }
  let ee = { calculatedDuration: p && d || null, velocity: (e2) => I(b(e2)), next: (e2) => {
    if (!p && h < 1) {
      let t4 = Math.exp(-h * _ * e2), n3 = Math.sin(x * e2), a3 = Math.cos(x * e2), c2 = o - t4 * (S * n3 + g * a3), l2 = I(t4 * (C * n3 + w * a3));
      return s.done = Math.abs(l2) <= r3 && Math.abs(o - c2) <= i, s.value = s.done ? o : c2, s;
    }
    let t3 = y2(e2);
    if (p) s.done = e2 >= d;
    else {
      let n3 = I(b(e2));
      s.done = Math.abs(n3) <= r3 && Math.abs(o - t3) <= i;
    }
    return s.value = s.done ? o : t3, s;
  }, toString: () => {
    let e2 = Math.min(st(ee), Xc), t3 = Yc((t4) => ee.next(e2 * t4).value, e2, 30);
    return e2 + "ms " + t3;
  }, toTransition: () => {
  } };
  return ee;
}
function ht2(e, t2, n2) {
  let r3 = Math.max(t2 - tl, 0);
  return Bs(n2 - e(r3), t2 - r3);
}
function gt2({ keyframes: e, velocity: t2 = 0, power: n2 = 0.8, timeConstant: r3 = 325, bounceDamping: i = 10, bounceStiffness: a2 = 500, modifyTarget: o, min: s, max: c, restDelta: l = 0.5, restSpeed: u }) {
  let d = e[0], f = { done: !1, value: d }, p = (e2) => s !== void 0 && e2 < s || c !== void 0 && e2 > c, m = (e2) => s === void 0 ? c : c === void 0 || Math.abs(s - e2) < Math.abs(c - e2) ? s : c, h = n2 * t2, g = d + h, _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e2) => -h * Math.exp(-e2 / r3), y2 = (e2) => _ + v(e2), b = (e2) => {
    let t3 = v(e2), n3 = y2(e2);
    f.done = Math.abs(t3) <= l, f.value = f.done ? _ : n3;
  }, x, S, C = (e2) => {
    p(f.value) && (x = e2, S = mt2({ keyframes: [f.value, m(f.value)], velocity: ht2(y2, e2, f.value), damping: i, stiffness: a2, restDelta: l, restSpeed: u }));
  };
  return C(0), { calculatedDuration: null, next: (e2) => {
    let t3 = !1;
    return !S && x === void 0 && (t3 = !0, b(e2), C(e2)), x !== void 0 && e2 >= x ? S.next(e2 - x) : (!t3 && b(e2), f);
  } };
}
function _t(e, t2, n2) {
  let r3 = [], i = n2 || P.mix || ot, a2 = e.length - 1;
  for (let n3 = 0; n3 < a2; n3++) {
    let a3 = i(e[n3], e[n3 + 1]);
    t2 && (a3 = Ls(Array.isArray(t2) ? t2[n3] || F : t2, a3)), r3.push(a3);
  }
  return r3;
}
function vt(e, t2, { clamp: n2 = !0, ease: r3, mixer: i } = {}) {
  let a2 = e.length;
  if (t2.length, a2 === 1) return () => t2[0];
  if (a2 === 2 && t2[0] === t2[1]) return () => t2[1];
  let o = e[0] === e[1];
  e[0] > e[a2 - 1] && (e = [...e].reverse(), t2 = [...t2].reverse());
  let s = _t(t2, r3, i), c = s.length, l = (n3) => {
    if (o && n3 < e[0]) return t2[0];
    let r4 = 0;
    if (c > 1) for (; r4 < e.length - 2 && !(n3 < e[r4 + 1]); r4++) ;
    let i2 = Rs(e[r4], e[r4 + 1], n3);
    return s[r4](i2);
  };
  return n2 ? (t3) => l(N(e[0], e[a2 - 1], t3)) : l;
}
function yt(e, t2) {
  let n2 = e[e.length - 1];
  for (let r3 = 1; r3 <= t2; r3++) {
    let i = Rs(0, t2, r3);
    e.push(q(n2, 1, i));
  }
}
function bt(e) {
  let t2 = [0];
  return yt(t2, e.length - 1), t2;
}
function xt(e, t2) {
  return e.map((e2) => e2 * t2);
}
function St(e, t2) {
  return e.map(() => t2 || nc).splice(0, e.length - 1);
}
function Ct({ duration: e = 300, keyframes: t2, times: n2, ease: r3 = "easeInOut" }) {
  let i = rc(r3) ? r3.map(sc) : sc(r3), a2 = { done: !1, value: t2[0] }, o = vt(xt(n2 && n2.length === t2.length ? n2 : bt(t2), e), t2, { ease: Array.isArray(i) ? i : St(t2, i) });
  return { calculatedDuration: e, next: (t3) => (a2.value = o(t3), a2.done = t3 >= e, a2) };
}
function wt(e, { repeat: t2, repeatType: n2 = "loop" }, r3, i = 1) {
  let a2 = e.filter(nl), o = i < 0 || t2 && n2 !== "loop" && t2 % 2 == 1 ? 0 : a2.length - 1;
  return !o || r3 === void 0 ? a2[o] : r3;
}
function Tt(e) {
  typeof e.type == "string" && (e.type = il[e.type]);
}
function Et(e) {
  return new sl(e);
}
function Dt(e) {
  for (let t2 = 1; t2 < e.length; t2++) e[t2] ?? (e[t2] = e[t2 - 1]);
}
function Ot(e) {
  return +!!e.includes("scale");
}
function kt(e, t2) {
  if (!e || e === "none") return Ot(t2);
  let n2 = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u), r3, i;
  if (n2) r3 = hl, i = n2;
  else {
    let t3 = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r3 = ul, i = t3;
  }
  if (!i) return Ot(t2);
  let a2 = r3[t2], o = i[1].split(",").map(At);
  return typeof a2 == "function" ? a2(o) : o[a2];
}
function At(e) {
  return parseFloat(e.trim());
}
function jt(e) {
  let t2 = [];
  return xl.forEach((n2) => {
    let r3 = e.getValue(n2);
    r3 !== void 0 && (t2.push([n2, r3.get()]), r3.set(+!!n2.startsWith("scale")));
  }), t2;
}
function Mt() {
  if (wl) {
    let e = Array.from(Sl).filter((e2) => e2.needsMeasurement), t2 = new Set(e.map((e2) => e2.element)), n2 = /* @__PURE__ */ new Map();
    t2.forEach((e2) => {
      let t3 = jt(e2);
      t3.length && (n2.set(e2, t3), e2.render());
    }), e.forEach((e2) => e2.measureInitialState()), t2.forEach((e2) => {
      e2.render();
      let t3 = n2.get(e2);
      t3 && t3.forEach(([t4, n3]) => {
        e2.getValue(t4)?.set(n3);
      });
    }), e.forEach((e2) => e2.measureEndState()), e.forEach((e2) => {
      e2.suspendedScrollY !== void 0 && r2.scrollTo(0, e2.suspendedScrollY);
    });
  }
  wl = !1, Cl = !1, Sl.forEach((e) => e.complete(Tl)), Sl.clear();
}
function Nt() {
  Sl.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (wl = !0);
  });
}
function Pt() {
  Tl = !0, Nt(), Mt(), Tl = !1;
}
function Ft(e, t2, n2) {
  Dl(t2) ? e.style.setProperty(t2, n2) : e.style[t2] = n2;
}
function It(e, t2) {
  let n2 = Pe(e);
  return () => Ol[t2] ?? n2();
}
function Lt(e, t2) {
  if (e) return typeof e == "function" ? jl() ? Yc(e, t2) : "ease-out" : ic(e) ? Ml(e) : Array.isArray(e) ? e.map((e2) => Lt(e2, t2) || Nl.easeOut) : Nl[e];
}
function Rt(e, t2, n2, { delay: r3 = 0, duration: i = 300, repeat: a2 = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
  let u = { [t2]: n2 };
  c && (u.offset = c);
  let d = Lt(s, i);
  Array.isArray(d) && (u.easing = d);
  let f = { delay: r3, duration: i, easing: Array.isArray(d) ? "linear" : d, fill: "both", iterations: a2 + 1, direction: o === "reverse" ? "alternate" : "normal" };
  return l && (f.pseudoElement = l), e.animate(u, f);
}
function zt(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Bt({ type: e, ...t2 }) {
  return zt(e) && jl() ? e.applyToOptions(t2) : (t2.duration ??= 300, t2.ease ??= "easeOut", t2);
}
function Vt(e) {
  return e in Fl;
}
function Ht(e) {
  typeof e.ease == "string" && Vt(e.ease) && (e.ease = Fl[e.ease]);
}
function Ut(e) {
  e.duration = 0, e.type = "keyframes";
}
function Wt(e) {
  for (let t2 = 0; t2 < e.length; t2++) if (typeof e[t2] == "string" && zl.test(e[t2])) return !0;
  return !1;
}
function Gt(e) {
  let { motionValue: t2, name: n2, repeatDelay: r3, repeatType: i, damping: a2, type: o, keyframes: s } = e;
  if (!(t2?.owner?.current instanceof HTMLElement)) return !1;
  let { onUpdate: c, transformTemplate: l } = t2.owner.getProps();
  return Vl() && n2 && (Rl.has(n2) || Bl.has(n2) && Wt(s)) && (n2 !== "transform" || !l) && !c && !r3 && i !== "mirror" && a2 !== 0 && o !== "inertia";
}
function Kt(e) {
  let t2 = e[0];
  if (e.length === 1) return !0;
  for (let n2 = 0; n2 < e.length; n2++) if (e[n2] !== t2) return !0;
}
function qt(e, t2, n2, r3) {
  let i = e[0];
  if (i === null) return !1;
  if (t2 === "display" || t2 === "visibility") return !0;
  let a2 = e[e.length - 1], o = Hl(i, t2), s = Hl(a2, t2);
  return "".concat(t2).concat(i).concat(a2).concat(o ? a2 : i), !o || !s ? !1 : Kt(e) || (n2 === "spring" || zt(n2)) && r3;
}
function Jt(e, t2) {
  let n2 = 0;
  for (let r3 = 0; r3 < e.length; r3++) {
    let i = e[r3][t2];
    i !== null && i > n2 && (n2 = i);
  }
  return n2;
}
function Yt(e, t2, n2, r3 = 0, i = 1) {
  let a2 = Array.from(e).sort((e2, t3) => e2.sortNodePosition(t3)).indexOf(t2), o = e.size, s = (o - 1) * r3;
  return typeof n2 == "function" ? n2(a2, o) : i === 1 ? a2 * r3 : s - a2 * r3;
}
function D(e, t2) {
  return new Xl(e, t2);
}
function Xt(e, t2) {
  if (e?.inherit && t2) {
    let { inherit: n2, ...r3 } = e;
    return { ...t2, ...r3 };
  }
  return e;
}
function Zt(e, t2) {
  let n2 = e?.[t2] ?? e?.default ?? e;
  return n2 === e ? n2 : Xt(n2, e);
}
function Qt(e) {
  for (let t2 in e) if (!nu.has(t2)) return !0;
  return !1;
}
function $t(e) {
  let t2 = iu.exec(e);
  if (!t2) return [,];
  let [, n2, r3, i] = t2;
  return ["--".concat(n2 ?? r3), i];
}
function en(e, t2, n2 = 1) {
  "".concat(e);
  let [r3, i] = $t(e);
  if (!r3) return;
  let a2 = r2.getComputedStyle(t2).getPropertyValue(r3);
  if (a2) {
    let e2 = a2.trim();
    return Ps(e2) ? parseFloat(e2) : e2;
  }
  return hc(i) ? en(i, t2, n2 + 1) : i;
}
function tn(e) {
  let t2 = [{}, {}];
  return e?.values.forEach((e2, n2) => {
    t2[0][n2] = e2.get(), t2[1][n2] = e2.getVelocity();
  }), t2;
}
function nn(e, t2, n2, r3) {
  if (typeof t2 == "function") {
    let [i, a2] = tn(r3);
    t2 = t2(n2 === void 0 ? e.custom : n2, i, a2);
  }
  if (typeof t2 == "string" && (t2 = e.variants && e.variants[t2]), typeof t2 == "function") {
    let [i, a2] = tn(r3);
    t2 = t2(n2 === void 0 ? e.custom : n2, i, a2);
  }
  return t2;
}
function rn(e, t2, n2) {
  let r3 = e.getProps();
  return nn(r3, t2, n2 === void 0 ? r3.custom : n2, e);
}
function an(e, t2, n2) {
  e.hasValue(t2) ? e.getValue(t2).set(n2) : e.addValue(t2, D(n2));
}
function on(e) {
  return ou(e) ? e[e.length - 1] || 0 : e;
}
function sn(e, t2) {
  let { transitionEnd: n2 = {}, transition: r3 = {}, ...i } = rn(e, t2) || {};
  i = { ...i, ...n2 };
  for (let t3 in i) an(e, t3, on(i[t3]));
}
function cn(e) {
  return !!(X(e) && e.add);
}
function ln(e, t2) {
  let n2 = e.getValue("willChange");
  if (cn(n2)) return n2.add(t2);
  if (!n2 && P.WillChange) {
    let n3 = new P.WillChange("auto");
    e.addValue("willChange", n3), n3.add(t2);
  }
}
function un(e) {
  return e.replace(/([A-Z])/g, (e2) => "-".concat(e2.toLowerCase()));
}
function dn(e) {
  return e.props[cu];
}
function fn({ protectedKeys: e, needsAnimating: t2 }, n2) {
  let r3 = e.hasOwnProperty(n2) && t2[n2] !== !0;
  return t2[n2] = !1, r3;
}
function pn(e, t2, { delay: n2 = 0, transitionOverride: r3, type: i } = {}) {
  let { transition: a2, transitionEnd: o, ...s } = t2, c = e.getDefaultTransition();
  a2 = a2 ? Xt(a2, c) : c;
  let l = a2?.reduceMotion, u = a2?.skipAnimations;
  r3 && (a2 = r3);
  let d = [], f = i && e.animationState && e.animationState.getState()[i], p = a2?.path;
  p && p.animateVisualElement(e, s, a2, n2, d);
  for (let t3 in s) {
    let r4 = e.getValue(t3, e.latestValues[t3] ?? null), i2 = s[t3];
    if (i2 === void 0 || f && fn(f, t3)) continue;
    let o2 = { delay: n2, ...Zt(a2 || {}, t3) };
    u && (o2.skipAnimations = !0);
    let c2 = r4.get();
    if (c2 !== void 0 && !r4.isAnimating() && !Array.isArray(i2) && i2 === c2 && !o2.velocity) {
      R.update(() => r4.set(i2));
      continue;
    }
    let p2 = !1;
    if (r2.MotionHandoffAnimation) {
      let n3 = dn(e);
      if (n3) {
        let e2 = r2.MotionHandoffAnimation(n3, t3, R);
        e2 !== null && (o2.startTime = e2, p2 = !0);
      }
    }
    ln(e, t3);
    let m = l ?? e.shouldReduceMotion;
    r4.start(ru(t3, r4, i2, m && au.has(t3) ? { type: !1 } : o2, e, p2));
    let h = r4.animation;
    h && d.push(h);
  }
  if (o) {
    let t3 = () => R.update(() => {
      o && sn(e, o);
    });
    d.length ? Promise.all(d).then(t3) : t3();
  }
  return d;
}
function mn(e, t2, n2 = {}) {
  let r3 = rn(e, t2, n2.type === "exit" ? e.presenceContext?.custom : void 0), { transition: i = e.getDefaultTransition() || {} } = r3 || {};
  n2.transitionOverride && (i = n2.transitionOverride);
  let a2 = r3 ? () => Promise.all(pn(e, r3, n2)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (r4 = 0) => {
    let { delayChildren: a3 = 0, staggerChildren: o2, staggerDirection: s2 } = i;
    return hn(e, t2, r4, a3, o2, s2, n2);
  } : () => Promise.resolve(), { when: s } = i;
  if (s) {
    let [e2, t3] = s === "beforeChildren" ? [a2, o] : [o, a2];
    return e2().then(() => t3());
  } else return Promise.all([a2(), o(n2.delay)]);
}
function hn(e, t2, n2 = 0, r3 = 0, i = 0, a2 = 1, o) {
  let s = [];
  for (let c of e.variantChildren) c.notify("AnimationStart", t2), s.push(mn(c, t2, { ...o, delay: n2 + (typeof r3 == "function" ? 0 : r3) + Yt(e.variantChildren, c, r3, i, a2) }).then(() => c.notify("AnimationComplete", t2)));
  return Promise.all(s);
}
function gn(e, t2, n2 = {}) {
  e.notify("AnimationStart", t2);
  let r3;
  if (Array.isArray(t2)) {
    let i = t2.map((t3) => mn(e, t3, n2));
    r3 = Promise.all(i);
  } else if (typeof t2 == "string") r3 = mn(e, t2, n2);
  else {
    let i = typeof t2 == "function" ? rn(e, t2, n2.custom) : t2;
    r3 = Promise.all(pn(e, i, n2));
  }
  return r3.then(() => {
    e.notify("AnimationComplete", t2);
  });
}
function _n(e) {
  let [t2, n2] = e.slice(0, -1).split("(");
  if (t2 === "drop-shadow") return e;
  let [r3] = n2.match(xc) || [];
  if (!r3) return e;
  let i = n2.replace(r3, ""), a2 = +!!hu.has(t2);
  return r3 !== n2 && (a2 *= 100), t2 + "(" + a2 + i + ")";
}
function vn(e, t2) {
  let n2 = bu(e);
  return xu.has(n2) || (n2 = K), n2.getAnimatableNone ? n2.getAnimatableNone(t2) : void 0;
}
function yn(e) {
  return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || Is(e);
}
function bn(e, t2, n2) {
  let r3 = 0, i;
  for (; r3 < e.length && !i; ) {
    let t3 = e[r3];
    typeof t3 == "string" && !Su.has(t3) && Ge2(t3).values.length && (i = e[r3]), r3++;
  }
  if (i && n2) for (let r4 of t2) e[r4] = vn(n2, i);
}
function xn(e, t2, n2) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    let r3 = document;
    t2 && (r3 = t2.current);
    let i = n2?.[e] ?? r3.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((e2) => e2 != null);
}
function Sn(e) {
  return Fs(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function Cn() {
  return Z.x || Z.y;
}
function wn(e) {
  return e === "x" || e === "y" ? Z[e] ? null : (Z[e] = !0, () => {
    Z[e] = !1;
  }) : Z.x || Z.y ? null : (Z.x = Z.y = !0, () => {
    Z.x = Z.y = !1;
  });
}
function Tn(e, t2) {
  let n2 = xn(e), r3 = new AbortController();
  return [n2, { passive: !0, ...t2, signal: r3.signal }, () => r3.abort()];
}
function En(e) {
  return !(e.pointerType === "touch" || Cn());
}
function Dn(e, t2, n2 = {}) {
  let [r3, i, a2] = Tn(e, n2);
  return r3.forEach((e2) => {
    let n3 = !1, r4 = !1, a3, o = () => {
      e2.removeEventListener("pointerleave", u);
    }, s = (e3) => {
      a3 &&= (a3(e3), void 0), o();
    }, c = (e3) => {
      n3 = !1, r2.removeEventListener("pointerup", c), r2.removeEventListener("pointercancel", c), r4 && (r4 = !1, s(e3));
    }, l = () => {
      n3 = !0, r2.addEventListener("pointerup", c, i), r2.addEventListener("pointercancel", c, i);
    }, u = (e3) => {
      if (e3.pointerType !== "touch") {
        if (n3) {
          r4 = !0;
          return;
        }
        s(e3);
      }
    };
    e2.addEventListener("pointerenter", (n4) => {
      if (!En(n4)) return;
      r4 = !1;
      let o2 = t2(e2, n4);
      typeof o2 == "function" && (a3 = o2, e2.addEventListener("pointerleave", u, i));
    }, i), e2.addEventListener("pointerdown", l, i);
  }), a2;
}
function On(e) {
  return Au.has(e.tagName) || e.isContentEditable === !0;
}
function kn(e) {
  return ju.has(e.tagName) || e.isContentEditable === !0;
}
function An(e) {
  return (t2) => {
    t2.key === "Enter" && e(t2);
  };
}
function jn(e, t2) {
  e.dispatchEvent(new PointerEvent("pointer" + t2, { isPrimary: !0, bubbles: !0 }));
}
function Mn(e) {
  return ku(e) && !Cn();
}
function Nn(e, t2, n2 = {}) {
  let [r3, i, a2] = Tn(e, n2), o = (e2) => {
    let r4 = e2.currentTarget;
    if (!Mn(e2) || Pu.has(e2)) return;
    Mu.add(r4), n2.stopPropagation && Pu.add(e2);
    let a3 = t2(r4, e2), o2 = { ...i, capture: !0 }, s = (e3, t3) => {
      r2.removeEventListener("pointerup", c, o2), r2.removeEventListener("pointercancel", l, o2), Mu.has(r4) && Mu.delete(r4), Mn(e3) && typeof a3 == "function" && a3(e3, { success: t3 });
    }, c = (e3) => {
      s(e3, r4 === r2 || r4 === document || n2.useGlobalTarget || Ou(r4, e3.target));
    }, l = (e3) => {
      s(e3, !1);
    };
    r2.addEventListener("pointerup", c, o2), r2.addEventListener("pointercancel", l, o2);
  };
  return r3.forEach((e2) => {
    (n2.useGlobalTarget ? r2 : e2).addEventListener("pointerdown", o, i), Sn(e2) && (e2.addEventListener("focus", (e3) => Nu(e3, i)), !On(e2) && !e2.hasAttribute("tabindex") && (e2.tabIndex = 0));
  }), a2;
}
function Pn(e) {
  return Fs(e) && "ownerSVGElement" in e;
}
function Fn({ target: e, borderBoxSize: t2 }) {
  Fu.get(e)?.forEach((n2) => {
    n2(e, { get width() {
      return Ru(e, t2);
    }, get height() {
      return zu(e, t2);
    } });
  });
}
function In(e) {
  e.forEach(Fn);
}
function Ln() {
  typeof ResizeObserver > "u" || (Iu = new ResizeObserver(In));
}
function Rn(e, t2) {
  Iu || Ln();
  let n2 = xn(e);
  return n2.forEach((e2) => {
    let n3 = Fu.get(e2);
    n3 || (n3 = /* @__PURE__ */ new Set(), Fu.set(e2, n3)), n3.add(t2), Iu?.observe(e2);
  }), () => {
    n2.forEach((e2) => {
      let n3 = Fu.get(e2);
      n3?.delete(t2), n3?.size || Iu?.unobserve(e2);
    });
  };
}
function zn() {
  Vu = () => {
    let e = { get width() {
      return r2.innerWidth;
    }, get height() {
      return r2.innerHeight;
    } };
    Bu.forEach((t2) => t2(e));
  }, r2.addEventListener("resize", Vu);
}
function Bn(e) {
  return Bu.add(e), Vu || zn(), () => {
    Bu.delete(e), !Bu.size && typeof Vu == "function" && (r2.removeEventListener("resize", Vu), Vu = void 0);
  };
}
function Vn(e, t2) {
  return typeof e == "function" ? Bn(e) : Rn(e, t2);
}
function Hn(e, t2) {
  let n2, r3 = () => {
    let { currentTime: r4 } = t2, i = (r4 === null ? 0 : r4.value) / 100;
    n2 !== i && e(i), n2 = i;
  };
  return R.preUpdate(r3, !0), () => z(r3);
}
function Un(e) {
  return Pn(e) && e.tagName === "svg";
}
function Wn(e, t2) {
  if (e === "first") return 0;
  {
    let n2 = t2 - 1;
    return e === "last" ? n2 : n2 / 2;
  }
}
function Gn(e = 0.1, { startDelay: t2 = 0, from: n2 = 0, ease: r3 } = {}) {
  return (i, a2) => {
    let o = typeof n2 == "number" ? n2 : Wn(n2, a2), s = e * Math.abs(o - i);
    if (r3) {
      let t3 = a2 * e;
      s = sc(r3)(s / t3) * t3;
    }
    return t2 + s;
  };
}
function Kn(...e) {
  let t2 = !Array.isArray(e[0]), n2 = t2 ? 0 : -1, r3 = e[0 + n2], i = e[1 + n2], a2 = e[2 + n2], o = e[3 + n2], s = vt(i, a2, o);
  return t2 ? s(r3) : s;
}
function qn(e, t2, n2 = {}) {
  let r3 = e.get(), i = null, a2 = r3, o, s = typeof r3 == "string" ? r3.replace(/[\d.-]/g, "") : void 0, c = () => {
    i &&= (i.stop(), null), e.animation = void 0;
  }, l = () => {
    let t3 = Yn(e.get()), r4 = Yn(a2);
    if (t3 === r4) {
      c();
      return;
    }
    let s2 = i ? i.getGeneratorVelocity() : e.getVelocity();
    c(), i = new sl({ keyframes: [t3, r4], velocity: s2, type: "spring", restDelta: 1e-3, restSpeed: 0.01, ...n2, onUpdate: o });
  }, u = () => {
    l(), e.animation = i ?? void 0, e.events.animationStart?.notify(), i?.then(() => {
      e.animation = void 0, e.events.animationComplete?.notify();
    });
  };
  if (e.attach((e2, t3) => {
    a2 = e2, o = (e3) => t3(Jn(e3, s)), R.postRender(u);
  }, c), X(t2)) {
    let r4 = n2.skipInitialAnimation === !0, i2 = t2.on("change", (t3) => {
      r4 ? (r4 = !1, e.jump(Jn(t3, s), !1)) : e.set(Jn(t3, s));
    }), a3 = e.on("destroy", i2);
    return () => {
      i2(), a3();
    };
  }
  return c;
}
function Jn(e, t2) {
  return t2 ? e + t2 : e;
}
function Yn(e) {
  return typeof e == "number" ? e : parseFloat(e);
}
function Xn(e, t2, n2) {
  let r3 = () => t2.set(n2()), i = () => R.preRender(r3, !1, !0), a2 = e.map((e2) => e2.on("change", i));
  t2.on("destroy", () => {
    a2.forEach((e2) => e2()), z(r3);
  });
}
function Zn(e) {
  let t2 = [];
  Yl.current = t2;
  let n2 = e();
  Yl.current = void 0;
  let r3 = D(n2);
  return Xn(t2, r3, e), r3;
}
function Qn(e) {
  return typeof e == "object" && !!e && typeof e.start == "function";
}
function $n(e) {
  return typeof e == "string" || Array.isArray(e);
}
function er(e) {
  return Qn(e.animate) || Xu.some((t2) => $n(e[t2]));
}
function tr(e) {
  return !!(er(e) || e.variants);
}
function nr(e, t2, n2) {
  for (let r3 in t2) {
    let i = t2[r3], a2 = n2[r3];
    if (X(i)) e.addValue(r3, i);
    else if (X(a2)) e.addValue(r3, D(i, { owner: e }));
    else if (a2 !== i) if (e.hasValue(r3)) {
      let t3 = e.getValue(r3);
      t3.liveStyle === !0 ? t3.jump(i) : t3.hasAnimated || t3.set(i);
    } else {
      let t3 = e.getStaticValue(r3);
      e.addValue(r3, D(t3 === void 0 ? i : t3, { owner: e }));
    }
  }
  for (let r3 in n2) t2[r3] === void 0 && e.removeValue(r3);
  return t2;
}
function rr() {
  if (Qu.current = !0, $u) if (r2.matchMedia) {
    let e = r2.matchMedia("(prefers-reduced-motion)"), t2 = () => Zu.current = e.matches;
    e.addEventListener("change", t2), t2();
  } else Zu.current = !1;
}
function ir(e) {
  td = e;
}
function ar() {
  return td;
}
function or({ top: e, left: t2, right: n2, bottom: r3 }) {
  return { x: { min: t2, max: n2 }, y: { min: e, max: r3 } };
}
function sr({ x: e, y: t2 }) {
  return { top: t2.min, right: e.max, bottom: t2.max, left: e.min };
}
function cr(e, t2) {
  if (!t2) return e;
  let n2 = t2({ x: e.left, y: e.top }), r3 = t2({ x: e.right, y: e.bottom });
  return { top: n2.y, left: n2.x, bottom: r3.y, right: r3.x };
}
function lr(e) {
  return e === void 0 || e === 1;
}
function ur({ scale: e, scaleX: t2, scaleY: n2 }) {
  return !lr(e) || !lr(t2) || !lr(n2);
}
function dr(e) {
  return ur(e) || fr(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function fr(e) {
  return pr(e.x) || pr(e.y);
}
function pr(e) {
  return e && e !== "0%";
}
function mr(e, t2, n2) {
  return n2 + t2 * (e - n2);
}
function hr(e, t2, n2, r3, i) {
  return i !== void 0 && (e = mr(e, i, r3)), mr(e, n2, r3) + t2;
}
function gr(e, t2 = 0, n2 = 1, r3, i) {
  e.min = hr(e.min, t2, n2, r3, i), e.max = hr(e.max, t2, n2, r3, i);
}
function _r(e, { x: t2, y: n2 }) {
  gr(e.x, t2.translate, t2.scale, t2.originPoint), gr(e.y, n2.translate, n2.scale, n2.originPoint);
}
function vr(e, t2, n2, r3 = !1) {
  let i = n2.length;
  if (!i) return;
  t2.x = t2.y = 1;
  let a2, o;
  for (let s = 0; s < i; s++) {
    a2 = n2[s], o = a2.projectionDelta;
    let { visualElement: i2 } = a2.options;
    i2 && i2.props.style && i2.props.style.display === "contents" || (r3 && a2.options.layoutScroll && a2.scroll && a2 !== a2.root && (O(e.x, -a2.scroll.offset.x), O(e.y, -a2.scroll.offset.y)), o && (t2.x *= o.x.scale, t2.y *= o.y.scale, _r(e, o)), r3 && dr(a2.latestValues) && xr(e, a2.latestValues, a2.layout?.layoutBox));
  }
  t2.x < od && t2.x > ad && (t2.x = 1), t2.y < od && t2.y > ad && (t2.y = 1);
}
function O(e, t2) {
  e.min += t2, e.max += t2;
}
function yr(e, t2, n2, r3, i = 0.5) {
  gr(e, t2, n2, q(e.min, e.max, i), r3);
}
function br(e, t2) {
  return typeof e == "string" ? parseFloat(e) / 100 * (t2.max - t2.min) : e;
}
function xr(e, t2, n2) {
  let r3 = n2 ?? e;
  yr(e.x, br(t2.x, r3.x), t2.scaleX, t2.scale, t2.originX), yr(e.y, br(t2.y, r3.y), t2.scaleY, t2.scale, t2.originY);
}
function Sr(e, t2) {
  return or(cr(e.getBoundingClientRect(), t2));
}
function Cr(e, t2, n2) {
  let r3 = Sr(e, n2), { scroll: i } = t2;
  return i && (O(r3.x, i.offset.x), O(r3.y, i.offset.y)), r3;
}
function wr(e, t2, n2) {
  let r3 = "", i = !0;
  for (let a3 = 0; a3 < cd; a3++) {
    let o = _l[a3], s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (typeof s == "number") c = s === +!!o.startsWith("scale");
    else {
      let e2 = parseFloat(s);
      c = o.startsWith("scale") ? e2 === 1 : e2 === 0;
    }
    if (!c || n2) {
      let e2 = Tu(s, mu[o]);
      if (!c) {
        i = !1;
        let t3 = sd[o] || o;
        r3 += "".concat(t3, "(").concat(e2, ") ");
      }
      n2 && (t2[o] = e2);
    }
  }
  let a2 = e.pathRotation;
  return a2 && (i = !1, r3 += "rotate(".concat(Tu(a2, mu.pathRotation), ") ")), r3 = r3.trim(), n2 ? r3 = n2(t2, i ? "" : r3) : i && (r3 = "none"), r3;
}
function Tr(e, t2, n2) {
  let { style: r3, vars: i, transformOrigin: a2 } = e, o = !1, s = !1;
  for (let e2 in t2) {
    let n3 = t2[e2];
    if (vl.has(e2)) {
      o = !0;
      continue;
    } else if (pc(e2)) {
      i[e2] = n3;
      continue;
    } else {
      let t3 = Tu(n3, mu[e2]);
      e2.startsWith("origin") ? (s = !0, a2[e2] = t3) : r3[e2] = t3;
    }
  }
  if (t2.transform || (o || n2 ? r3.transform = wr(t2, e.transform, n2) : r3.transform &&= "none"), s) {
    let { originX: e2 = "50%", originY: t3 = "50%", originZ: n3 = 0 } = a2;
    r3.transformOrigin = "".concat(e2, " ").concat(t3, " ").concat(n3);
  }
}
function Er(e, { style: t2, vars: n2 }, r3, i) {
  let a2 = e.style, o;
  for (o in t2) a2[o] = t2[o];
  for (o in i?.applyProjectionStyles(a2, r3), n2) a2.setProperty(o, n2[o]);
}
function Dr(e, t2) {
  return t2.max === t2.min ? 0 : e / (t2.max - t2.min) * 100;
}
function Or(e) {
  for (let t2 in e) dd[t2] = e[t2], pc(t2) && (dd[t2].isCSSVariable = !0);
}
function kr(e, { layout: t2, layoutId: n2 }) {
  return vl.has(e) || e.startsWith("origin") || (t2 || n2 !== void 0) && (!!dd[e] || e === "opacity");
}
function Ar(e, t2, n2) {
  let r3 = e.style, i = t2?.style, a2 = {};
  if (!r3) return a2;
  for (let t3 in r3) (X(r3[t3]) || i && X(i[t3]) || kr(t3, e) || n2?.getValue(t3)?.liveStyle !== void 0) && (a2[t3] = r3[t3]);
  return a2;
}
function jr(e) {
  return r2.getComputedStyle(e);
}
function Mr(e, t2) {
  return e in t2;
}
function Nr(e, t2, n2 = 1, r3 = 0, i = !0) {
  e.pathLength = 1;
  let a2 = i ? md : hd;
  e[a2.offset] = "".concat(-r3), e[a2.array] = "".concat(t2, " ").concat(n2);
}
function Pr(e, { attrX: t2, attrY: n2, attrScale: r3, pathLength: i, pathSpacing: a2 = 1, pathOffset: o = 0, ...s }, c, l, u) {
  if (Tr(e, s, l), c) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  let { attrs: d, style: f } = e;
  d.transform && (f.transform = d.transform, delete d.transform), (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox);
  for (let e2 of gd) d[e2] !== void 0 && (f[e2] = d[e2], delete d[e2]);
  t2 !== void 0 && (d.x = t2), n2 !== void 0 && (d.y = n2), r3 !== void 0 && (d.scale = r3), i !== void 0 && Nr(d, i, a2, o, !1);
}
function Fr(e, t2, n2, r3) {
  Er(e, t2, void 0, r3);
  for (let n3 in t2.attrs) e.setAttribute(_d.has(n3) ? n3 : un(n3), t2.attrs[n3]);
}
function Ir(e, t2, n2) {
  let r3 = Ar(e, t2, n2);
  for (let n3 in e) if (X(e[n3]) || X(t2[n3])) {
    let t3 = _l.indexOf(n3) === -1 ? n3 : "attr" + n3.charAt(0).toUpperCase() + n3.substring(1);
    r3[t3] = e[n3];
  }
  return r3;
}
function Lr(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    let t3 = e.parent && Lr(e.parent) || {};
    return e.props.initial !== void 0 && (t3.initial = e.props.initial), t3;
  }
  let t2 = {};
  for (let n2 = 0; n2 < bd; n2++) {
    let r3 = Xu[n2], i = e.props[r3];
    ($n(i) || i === !1) && (t2[r3] = i);
  }
  return t2;
}
function Rr(e, t2) {
  if (!Array.isArray(t2)) return !1;
  let n2 = t2.length;
  if (n2 !== e.length) return !1;
  for (let r3 = 0; r3 < n2; r3++) if (t2[r3] !== e[r3]) return !1;
  return !0;
}
function zr(e) {
  return (t2) => Promise.all(t2.map(({ animation: t3, options: n2 }) => gn(e, t3, n2)));
}
function Br(e) {
  let t2 = zr(e), n2 = Ur(), r3 = !0, i = !1, a2 = (t3) => (n3, r4) => {
    let i2 = rn(e, r4, t3 === "exit" ? e.presenceContext?.custom : void 0);
    if (i2) {
      let { transition: e2, transitionEnd: t4, ...r5 } = i2;
      n3 = { ...n3, ...r5, ...t4 };
    }
    return n3;
  };
  function o(n3) {
    t2 = n3(e);
  }
  function s(o2) {
    let { props: s2 } = e, c2 = Lr(e.parent) || {}, l = [], u = /* @__PURE__ */ new Set(), d = {}, f = 1 / 0;
    for (let t3 = 0; t3 < Sd; t3++) {
      let p2 = xd[t3], m = n2[p2], h = s2[p2] === void 0 ? c2[p2] : s2[p2], g = $n(h), _ = p2 === o2 ? m.isActive : null;
      _ === !1 && (f = t3);
      let v = h === c2[p2] && h !== s2[p2] && g;
      if (v && (r3 || i) && e.manuallyAnimateOnMount && (v = !1), m.protectedKeys = { ...d }, !m.isActive && _ === null || !h && !m.prevProp || Qn(h) || typeof h == "boolean") continue;
      if (p2 === "exit" && m.isActive && _ !== !0) {
        m.prevResolvedValues && (d = { ...d, ...m.prevResolvedValues });
        continue;
      }
      let y2 = Vr(m.prevProp, h), b = y2 || p2 === o2 && m.isActive && !v && g || t3 > f && g, x = !1, S = Array.isArray(h) ? h : [h], C = S.reduce(a2(p2), {});
      _ === !1 && (C = {});
      let { prevResolvedValues: w = {} } = m, ee = { ...w, ...C }, T = (t4) => {
        b = !0, u.has(t4) && (x = !0, u.delete(t4)), m.needsAnimating[t4] = !0;
        let n3 = e.getValue(t4);
        n3 && (n3.liveStyle = !1);
      };
      for (let e2 in ee) {
        let t4 = C[e2], n3 = w[e2];
        if (d.hasOwnProperty(e2)) continue;
        let r4 = !1;
        r4 = ou(t4) && ou(n3) ? !Rr(t4, n3) || y2 : t4 !== n3, r4 ? t4 == null ? u.add(e2) : T(e2) : t4 !== void 0 && u.has(e2) ? T(e2) : m.protectedKeys[e2] = !0;
      }
      m.prevProp = h, m.prevResolvedValues = C, m.isActive && (d = { ...d, ...C }), (r3 || i) && e.blockInitialAnimation && (b = !1);
      let te2 = v && y2;
      b && (!te2 || x) && l.push(...S.map((t4) => {
        let n3 = { type: p2 };
        if (typeof t4 == "string" && (r3 || i) && !te2 && e.manuallyAnimateOnMount && e.parent) {
          let { parent: r4 } = e, i2 = rn(r4, t4);
          if (r4.enteringChildren && i2) {
            let { delayChildren: t5 } = i2.transition || {};
            n3.delay = Yt(r4.enteringChildren, e, t5);
          }
        }
        return { animation: t4, options: n3 };
      }));
    }
    if (u.size) {
      let t3 = {};
      if (typeof s2.initial != "boolean") {
        let n3 = rn(e, Array.isArray(s2.initial) ? s2.initial[0] : s2.initial);
        n3 && n3.transition && (t3.transition = n3.transition);
      }
      u.forEach((n3) => {
        let r4 = e.getBaseTarget(n3), i2 = e.getValue(n3);
        i2 && (i2.liveStyle = !0), t3[n3] = r4 ?? null;
      }), l.push({ animation: t3 });
    }
    let p = !!l.length;
    return r3 && (s2.initial === !1 || s2.initial === s2.animate) && !e.manuallyAnimateOnMount && (p = !1), r3 = !1, i = !1, p ? t2(l) : Promise.resolve();
  }
  function c(t3, r4) {
    if (n2[t3].isActive === r4) return Promise.resolve();
    e.variantChildren?.forEach((e2) => e2.animationState?.setActive(t3, r4)), n2[t3].isActive = r4;
    let i2 = s(t3);
    for (let e2 in n2) n2[e2].protectedKeys = {};
    return i2;
  }
  return { animateChanges: s, setActive: c, setAnimateFunction: o, getState: () => n2, reset: () => {
    n2 = Ur(), i = !0;
  } };
}
function Vr(e, t2) {
  return typeof t2 == "string" ? t2 !== e : Array.isArray(t2) ? !Rr(t2, e) : !1;
}
function Hr(e = !1) {
  return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function Ur() {
  return { animate: Hr(!0), whileInView: Hr(), whileHover: Hr(), whileTap: Hr(), whileDrag: Hr(), whileFocus: Hr(), exit: Hr() };
}
function Wr(e, t2) {
  e.min = t2.min, e.max = t2.max;
}
function k(e, t2) {
  Wr(e.x, t2.x), Wr(e.y, t2.y);
}
function Gr(e, t2) {
  e.translate = t2.translate, e.scale = t2.scale, e.originPoint = t2.originPoint, e.origin = t2.origin;
}
function A(e) {
  return e.max - e.min;
}
function Kr(e, t2, n2) {
  return Math.abs(e - t2) <= n2;
}
function qr(e, t2, n2, r3 = 0.5) {
  e.origin = r3, e.originPoint = q(t2.min, t2.max, e.origin), e.scale = A(n2) / A(t2), e.translate = q(n2.min, n2.max, e.origin) - e.originPoint, (e.scale >= wd && e.scale <= Td || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Dd && e.translate <= Od || isNaN(e.translate)) && (e.translate = 0);
}
function Jr(e, t2, n2, r3) {
  qr(e.x, t2.x, n2.x, r3 ? r3.originX : void 0), qr(e.y, t2.y, n2.y, r3 ? r3.originY : void 0);
}
function Yr(e, t2, n2, r3 = 0) {
  e.min = (r3 ? q(n2.min, n2.max, r3) : n2.min) + t2.min, e.max = e.min + A(t2);
}
function Xr(e, t2, n2, r3) {
  Yr(e.x, t2.x, n2.x, r3?.x), Yr(e.y, t2.y, n2.y, r3?.y);
}
function Zr(e, t2, n2, r3 = 0) {
  let i = r3 ? q(n2.min, n2.max, r3) : n2.min;
  e.min = t2.min - i, e.max = e.min + A(t2);
}
function Qr(e, t2, n2, r3) {
  Zr(e.x, t2.x, n2.x, r3?.x), Zr(e.y, t2.y, n2.y, r3?.y);
}
function $r(e, t2, n2, r3, i) {
  return e -= t2, e = mr(e, 1 / n2, r3), i !== void 0 && (e = mr(e, 1 / i, r3)), e;
}
function ei(e, t2 = 0, n2 = 1, r3 = 0.5, i, a2 = e, o = e) {
  if (U.test(t2) && (t2 = parseFloat(t2), t2 = q(o.min, o.max, t2 / 100) - o.min), typeof t2 != "number") return;
  let s = q(a2.min, a2.max, r3);
  e === a2 && (s -= t2), e.min = $r(e.min, t2, n2, s, i), e.max = $r(e.max, t2, n2, s, i);
}
function ti(e, t2, [n2, r3, i], a2, o) {
  ei(e, t2[n2], t2[r3], t2[i], t2.scale, a2, o);
}
function ni(e, t2, n2, r3) {
  ti(e.x, t2, kd, n2 ? n2.x : void 0, r3 ? r3.x : void 0), ti(e.y, t2, Ad, n2 ? n2.y : void 0, r3 ? r3.y : void 0);
}
function ri(e) {
  return e.translate === 0 && e.scale === 1;
}
function ii(e) {
  return ri(e.x) && ri(e.y);
}
function ai(e, t2) {
  return e.min === t2.min && e.max === t2.max;
}
function oi(e, t2) {
  return ai(e.x, t2.x) && ai(e.y, t2.y);
}
function si(e, t2) {
  return Math.round(e.min) === Math.round(t2.min) && Math.round(e.max) === Math.round(t2.max);
}
function ci(e, t2) {
  return si(e.x, t2.x) && si(e.y, t2.y);
}
function li(e) {
  return A(e.x) / A(e.y);
}
function ui(e, t2) {
  return e.translate === t2.translate && e.scale === t2.scale && e.originPoint === t2.originPoint;
}
function j(e) {
  return [e("x"), e("y")];
}
function di(e, t2, n2) {
  let r3 = "", i = e.x.translate / t2.x, a2 = e.y.translate / t2.y, o = n2?.z || 0;
  if ((i || a2 || o) && (r3 = "translate3d(".concat(i, "px, ").concat(a2, "px, ").concat(o, "px) ")), (t2.x !== 1 || t2.y !== 1) && (r3 += "scale(".concat(1 / t2.x, ", ").concat(1 / t2.y, ") ")), n2) {
    let { transformPerspective: e2, rotate: t3, pathRotation: i2, rotateX: a3, rotateY: o2, skewX: s2, skewY: c2 } = n2;
    e2 && (r3 = "perspective(".concat(e2, "px) ").concat(r3)), t3 && (r3 += "rotate(".concat(t3, "deg) ")), i2 && (r3 += "rotate(".concat(i2, "deg) ")), a3 && (r3 += "rotateX(".concat(a3, "deg) ")), o2 && (r3 += "rotateY(".concat(o2, "deg) ")), s2 && (r3 += "skewX(".concat(s2, "deg) ")), c2 && (r3 += "skewY(".concat(c2, "deg) "));
  }
  let s = e.x.scale * t2.x, c = e.y.scale * t2.y;
  return (s !== 1 || c !== 1) && (r3 += "scale(".concat(s, ", ").concat(c, ")")), r3 || "none";
}
function fi(e, t2, n2, r3, i, a2) {
  i ? (e.opacity = q(0, n2.opacity ?? 1, Pd(r3)), e.opacityExit = q(t2.opacity ?? 1, 0, Fd(r3))) : a2 && (e.opacity = q(t2.opacity ?? 1, n2.opacity ?? 1, r3));
  for (let i2 = 0; i2 < jd; i2++) {
    let a3 = wu[i2], o = pi(t2, a3), s = pi(n2, a3);
    o === void 0 && s === void 0 || (o ||= 0, s ||= 0, o === 0 || s === 0 || Nd(o) === Nd(s) ? (e[a3] = Math.max(q(Md(o), Md(s), r3), 0), (U.test(s) || U.test(o)) && (e[a3] += "%")) : e[a3] = s);
  }
  (t2.rotate || n2.rotate) && (e.rotate = q(t2.rotate || 0, n2.rotate || 0, r3));
}
function pi(e, t2) {
  return e[t2] === void 0 ? e.borderRadius : e[t2];
}
function mi(e, t2, n2) {
  return (r3) => r3 < e ? 0 : r3 > t2 ? 1 : n2(Rs(e, t2, r3));
}
function hi(e, t2, n2) {
  let r3 = X(e) ? e : D(e);
  return r3.start(ru("", r3, t2, n2)), r3.animation;
}
function gi(e, t2, n2, r3 = { passive: !0 }) {
  return e.addEventListener(t2, n2, r3), () => e.removeEventListener(t2, n2, r3);
}
function _i(e, t2) {
  let n2 = V.now(), r3 = ({ timestamp: i }) => {
    let a2 = i - n2;
    a2 >= t2 && (z(r3), e(a2 - t2));
  };
  return R.setup(r3, !0), () => z(r3);
}
function vi(e) {
  return X(e) ? e.get() : e;
}
function yi(e, t2, n2, r3) {
  let { latestValues: i } = t2;
  i[e] && (n2[e] = i[e], t2.setStaticValue(e, 0), r3 && (r3[e] = 0));
}
function bi(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
  let { visualElement: t2 } = e.options;
  if (!t2) return;
  let n2 = dn(t2);
  if (r2.MotionHasOptimisedAnimation(n2, "transform")) {
    let { layout: t3, layoutId: r4 } = e.options;
    r2.MotionCancelOptimisedAnimation(n2, "transform", R, !(t3 || r4));
  }
  let { parent: r3 } = e;
  r3 && !r3.hasCheckedOptimisedAppear && bi(r3);
}
function xi({ attachResizeListener: e, defaultParent: t2, measureScroll: n2, checkIsScrollRoot: r3, resetTransform: i }) {
  return class {
    constructor(e2 = {}, n3 = t2?.()) {
      this.id = Ud++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, Hu.value && (Bd.nodes = Bd.calculatedTargetDeltas = Bd.calculatedProjections = 0), this.nodes.forEach(wi), this.nodes.forEach(Ni), this.nodes.forEach(Pi), this.nodes.forEach(Ti), Hu.addProjectionMetrics && Hu.addProjectionMetrics(Bd);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e2, this.root = n3 ? n3.root || n3 : this, this.path = n3 ? [...n3.path, n3] : [], this.parent = n3, this.depth = n3 ? n3.depth + 1 : 0;
      for (let e3 = 0; e3 < this.path.length; e3++) this.path[e3].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Ld());
    }
    addEventListener(e2, t3) {
      return this.eventHandlers.has(e2) || this.eventHandlers.set(e2, new zs()), this.eventHandlers.get(e2).add(t3);
    }
    notifyListeners(e2, ...t3) {
      let n3 = this.eventHandlers.get(e2);
      n3 && n3.notify(...t3);
    }
    hasListeners(e2) {
      return this.eventHandlers.has(e2);
    }
    mount(t3) {
      if (this.instance) return;
      this.isSVG = Pn(t3) && !Un(t3), this.instance = t3;
      let { layoutId: n3, layout: r4, visualElement: i2 } = this.options;
      if (i2 && !i2.current && i2.mount(t3), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (r4 || n3) && (this.isLayoutDirty = !0), e) {
        let n4, r5 = 0, i3 = () => this.root.updateBlockedByResize = !1;
        R.read(() => {
          r5 = r2.innerWidth;
        }), e(t3, () => {
          let e2 = r2.innerWidth;
          e2 !== r5 && (r5 = e2, this.root.updateBlockedByResize = !0, n4 && n4(), n4 = _i(i3, 250), zd.hasAnimatedSinceResize && (zd.hasAnimatedSinceResize = !1, this.nodes.forEach(Mi)));
        });
      }
      n3 && this.root.registerSharedNode(n3, this), this.options.animate !== !1 && i2 && (n3 || r4) && this.addEventListener("didUpdate", ({ delta: e2, hasLayoutChanged: t4, hasRelativeLayoutChanged: n4, layout: r5 }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        let a2 = this.options.transition || i2.getDefaultTransition() || Wd, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = i2.getProps(), c = !this.targetLayout || !ci(this.targetLayout, r5), l = !t4 && n4;
        if (this.options.layoutRoot || this.resumeFrom || l || t4 && (c || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          let t5 = { ...Zt(a2, "layout"), onPlay: o, onComplete: s };
          (i2.shouldReduceMotion || this.options.layoutRoot) && (t5.delay = 0, t5.type = !1), this.startAnimation(t5), this.setAnimationOrigin(e2, l, t5.path);
        } else t4 || Mi(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = r5;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      let e2 = this.getStack();
      e2 && e2.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), z(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Fi), this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e2 } = this.options;
      return e2 && e2.getProps().transformTemplate;
    }
    willUpdate(e2 = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (r2.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && bi(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
      this.isLayoutDirty = !0;
      for (let e3 = 0; e3 < this.path.length; e3++) {
        let t4 = this.path[e3];
        t4.shouldResetTransform = !0, (typeof t4.latestValues.x == "string" || typeof t4.latestValues.y == "string") && (t4.isLayoutDirty = !0), t4.updateScroll("snapshot"), t4.options.layoutRoot && t4.willUpdate(!1);
      }
      let { layoutId: t3, layout: n3 } = this.options;
      if (t3 === void 0 && !n3) return;
      let r4 = this.getTransformTemplate();
      this.prevTransformTemplateValue = r4 ? r4(this.latestValues, "") : void 0, this.updateSnapshot(), e2 && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        let e3 = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e3 && this.nodes.forEach(Oi), this.nodes.forEach(Di);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ki);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Ai), this.nodes.forEach(ji), this.nodes.forEach(Si), this.nodes.forEach(Ci)) : this.nodes.forEach(ki), this.clearAllSnapshots();
      let e2 = V.now();
      B.delta = N(0, 1e3 / 60, e2 - B.timestamp), B.timestamp = e2, B.isProcessing = !0, uc.update.process(B), uc.preRender.process(B), uc.render.process(B), B.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Eu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Ei), this.sharedNodes.forEach(Ii);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, R.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      R.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !A(this.snapshot.measuredBox.x) && !A(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
      if (this.resumeFrom && !this.resumeFrom.instance) for (let e3 = 0; e3 < this.path.length; e3++) this.path[e3].updateScroll();
      let e2 = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected ||= Q(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      let { visualElement: t3 } = this.options;
      t3 && t3.notify("LayoutMeasure", this.layout.layoutBox, e2 ? e2.layoutBox : void 0);
    }
    updateScroll(e2 = "measure") {
      let t3 = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e2 && (t3 = !1), t3 && this.instance) {
        let t4 = r3(this.instance);
        this.scroll = { animationId: this.root.animationId, phase: e2, isRoot: t4, offset: n2(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : t4 };
      }
    }
    resetTransform() {
      if (!i) return;
      let e2 = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, t3 = this.projectionDelta && !ii(this.projectionDelta), n3 = this.getTransformTemplate(), r4 = n3 ? n3(this.latestValues, "") : void 0, a2 = r4 !== this.prevTransformTemplateValue;
      e2 && this.instance && (t3 || dr(this.latestValues) || a2) && (i(this.instance, r4), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(e2 = !0) {
      let t3 = this.measurePageBox(), n3 = this.removeElementScroll(t3);
      return e2 && (n3 = this.removeTransform(n3)), Hi(n3), { animationId: this.root.animationId, measuredBox: t3, layoutBox: n3, latestValues: {}, source: this.id };
    }
    measurePageBox() {
      let { visualElement: e2 } = this.options;
      if (!e2) return Q();
      let t3 = e2.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Wi))) {
        let { scroll: e3 } = this.root;
        e3 && (O(t3.x, e3.offset.x), O(t3.y, e3.offset.y));
      }
      return t3;
    }
    removeElementScroll(e2) {
      let t3 = Q();
      if (k(t3, e2), this.scroll?.wasRoot) return t3;
      for (let n3 = 0; n3 < this.path.length; n3++) {
        let r4 = this.path[n3], { scroll: i2, options: a2 } = r4;
        r4 !== this.root && i2 && a2.layoutScroll && (i2.wasRoot && k(t3, e2), O(t3.x, i2.offset.x), O(t3.y, i2.offset.y));
      }
      return t3;
    }
    applyTransform(e2, t3 = !1, n3) {
      let r4 = n3 || Q();
      k(r4, e2);
      for (let e3 = 0; e3 < this.path.length; e3++) {
        let n4 = this.path[e3];
        !t3 && n4.options.layoutScroll && n4.scroll && n4 !== n4.root && (O(r4.x, -n4.scroll.offset.x), O(r4.y, -n4.scroll.offset.y)), dr(n4.latestValues) && xr(r4, n4.latestValues, n4.layout?.layoutBox);
      }
      return dr(this.latestValues) && xr(r4, this.latestValues, this.layout?.layoutBox), r4;
    }
    removeTransform(e2) {
      let t3 = Q();
      k(t3, e2);
      for (let e3 = 0; e3 < this.path.length; e3++) {
        let n3 = this.path[e3];
        if (!dr(n3.latestValues)) continue;
        let r4;
        n3.instance && (ur(n3.latestValues) && n3.updateSnapshot(), r4 = Q(), k(r4, n3.measurePageBox())), ni(t3, n3.latestValues, n3.snapshot?.layoutBox, r4);
      }
      return dr(this.latestValues) && ni(t3, this.latestValues), t3;
    }
    setTargetDelta(e2) {
      this.targetDelta = e2, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(e2) {
      this.options = { ...this.options, ...e2, crossfade: e2.crossfade === void 0 || e2.crossfade };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== B.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e2 = !1) {
      let t3 = this.getLead();
      this.isProjectionDirty ||= t3.isProjectionDirty, this.isTransformDirty ||= t3.isTransformDirty, this.isSharedProjectionDirty ||= t3.isSharedProjectionDirty;
      let n3 = !!this.resumingFrom || this !== t3;
      if (!(e2 || n3 && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
      let { layout: r4, layoutId: i2 } = this.options;
      if (!this.layout || !(r4 || i2)) return;
      this.resolvedRelativeTargetAt = B.timestamp;
      let a2 = this.getClosestProjectingParent();
      a2 && this.linkedParentVersion !== a2.layoutVersion && !a2.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a2 && a2.layout ? this.createRelativeTarget(a2, this.layout.layoutBox, a2.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Q(), this.targetWithTransforms = Q()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Xr(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : k(this.target, this.layout.layoutBox), _r(this.target, this.targetDelta)) : k(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a2 && !!a2.resumingFrom == !!this.resumingFrom && !a2.options.layoutScroll && a2.target && this.animationProgress !== 1 ? this.createRelativeTarget(a2, this.target, a2.target) : this.relativeParent = this.relativeTarget = void 0), Hu.value && Bd.calculatedTargetDeltas++);
    }
    getClosestProjectingParent() {
      if (!(!this.parent || ur(this.parent.latestValues) || fr(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(e2, t3, n3) {
      this.relativeParent = e2, this.linkedParentVersion = e2.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Q(), this.relativeTargetOrigin = Q(), Qr(this.relativeTargetOrigin, t3, n3, this.options.layoutAnchor || void 0), k(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      let e2 = this.getLead(), t3 = !!this.resumingFrom || this !== e2, n3 = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n3 = !1), t3 && (this.isSharedProjectionDirty || this.isTransformDirty) && (n3 = !1), this.resolvedRelativeTargetAt === B.timestamp && (n3 = !1), n3) return;
      let { layout: r4, layoutId: i2 } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r4 || i2)) return;
      k(this.layoutCorrected, this.layout.layoutBox);
      let a2 = this.treeScale.x, o = this.treeScale.y;
      vr(this.layoutCorrected, this.treeScale, this.path, t3), e2.layout && !e2.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e2.target = e2.layout.layoutBox, e2.targetWithTransforms = Q());
      let { target: s } = e2;
      if (!s) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Gr(this.prevProjectionDelta.x, this.projectionDelta.x), Gr(this.prevProjectionDelta.y, this.projectionDelta.y)), Jr(this.projectionDelta, this.layoutCorrected, s, this.latestValues), (this.treeScale.x !== a2 || this.treeScale.y !== o || !ui(this.projectionDelta.x, this.prevProjectionDelta.x) || !ui(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", s)), Hu.value && Bd.calculatedProjections++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e2 = !0) {
      if (this.options.visualElement?.scheduleRender(), e2) {
        let e3 = this.getStack();
        e3 && e3.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Ku(), this.projectionDelta = Ku(), this.projectionDeltaWithTransform = Ku();
    }
    setAnimationOrigin(e2, t3 = !1, n3) {
      let r4 = this.snapshot, i2 = r4 ? r4.latestValues : {}, a2 = { ...this.latestValues }, o = Ku();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t3;
      let s = Q(), c = (r4 ? r4.source : void 0) !== (this.layout ? this.layout.source : void 0), l = this.getStack(), u = !l || l.members.length <= 1, d = !!(c && !u && this.options.crossfade === !0 && !this.path.some(Bi));
      this.animationProgress = 0;
      let f, p = n3?.interpolateProjection(e2);
      this.mixTargetDelta = (t4) => {
        let n4 = t4 / 1e3, r5 = p?.(n4);
        r5 ? (o.x.translate = r5.x, o.x.scale = q(e2.x.scale, 1, n4), o.x.origin = e2.x.origin, o.x.originPoint = e2.x.originPoint, o.y.translate = r5.y, o.y.scale = q(e2.y.scale, 1, n4), o.y.origin = e2.y.origin, o.y.originPoint = e2.y.originPoint) : (Li(o.x, e2.x, n4), Li(o.y, e2.y, n4)), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Qr(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), zi(this.relativeTarget, this.relativeTargetOrigin, s, n4), f && oi(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= Q(), k(f, this.relativeTarget)), c && (this.animationValues = a2, fi(a2, i2, this.latestValues, n4, d, u)), r5 && r5.rotate !== void 0 && (this.animationValues ||= a2, this.animationValues.pathRotation = r5.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n4;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(e2) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation &&= (z(this.pendingAnimation), void 0), this.pendingAnimation = R.update(() => {
        zd.hasAnimatedSinceResize = !0, this.motionValue ||= D(0), this.motionValue.jump(0, !1), this.currentAnimation = hi(this.motionValue, [0, 1e3], { ...e2, velocity: 0, isSync: !0, onUpdate: (t3) => {
          this.mixTargetDelta(t3), e2.onUpdate && e2.onUpdate(t3);
        }, onComplete: () => {
          e2.onComplete && e2.onComplete(), this.completeAnimation();
        } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      let e2 = this.getStack();
      e2 && e2.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Hd), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      let e2 = this.getLead(), { targetWithTransforms: t3, target: n3, layout: r4, latestValues: i2 } = e2;
      if (!(!t3 || !n3 || !r4)) {
        if (this !== e2 && this.layout && r4 && Ui(this.options.animationType, this.layout.layoutBox, r4.layoutBox)) {
          n3 = this.target || Q();
          let t4 = A(this.layout.layoutBox.x);
          n3.x.min = e2.target.x.min, n3.x.max = n3.x.min + t4;
          let r5 = A(this.layout.layoutBox.y);
          n3.y.min = e2.target.y.min, n3.y.max = n3.y.min + r5;
        }
        k(t3, n3), xr(t3, i2), Jr(this.projectionDeltaWithTransform, this.layoutCorrected, t3, i2);
      }
    }
    registerSharedNode(e2, t3) {
      this.sharedNodes.has(e2) || this.sharedNodes.set(e2, new Rd()), this.sharedNodes.get(e2).add(t3);
      let n3 = t3.options.initialPromotionConfig;
      t3.promote({ transition: n3 ? n3.transition : void 0, preserveFollowOpacity: n3 && n3.shouldPreserveFollowOpacity ? n3.shouldPreserveFollowOpacity(t3) : void 0 });
    }
    isLead() {
      let e2 = this.getStack();
      return !e2 || e2.lead === this;
    }
    getLead() {
      let { layoutId: e2 } = this.options;
      return e2 && this.getStack()?.lead || this;
    }
    getPrevLead() {
      let { layoutId: e2 } = this.options;
      return e2 ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e2 } = this.options;
      if (e2) return this.root.sharedNodes.get(e2);
    }
    promote({ needsReset: e2, transition: t3, preserveFollowOpacity: n3 } = {}) {
      let r4 = this.getStack();
      r4 && r4.promote(this, n3), e2 && (this.projectionDelta = void 0, this.needsReset = !0), t3 && this.setOptions({ transition: t3 });
    }
    relegate() {
      let e2 = this.getStack();
      return e2 ? e2.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e2 } = this.options;
      if (!e2) return;
      let t3 = !1, { latestValues: n3 } = e2;
      if ((n3.z || n3.rotate || n3.rotateX || n3.rotateY || n3.rotateZ || n3.skewX || n3.skewY) && (t3 = !0), !t3) return;
      let r4 = {};
      n3.z && yi("z", e2, r4, this.animationValues);
      for (let t4 = 0; t4 < Vd.length; t4++) yi("rotate".concat(Vd[t4]), e2, r4, this.animationValues), yi("skew".concat(Vd[t4]), e2, r4, this.animationValues);
      e2.render();
      for (let t4 in r4) e2.setStaticValue(t4, r4[t4]), this.animationValues && (this.animationValues[t4] = r4[t4]);
      e2.scheduleRender();
    }
    applyProjectionStyles(e2, t3) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        e2.visibility = "hidden";
        return;
      }
      let n3 = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, e2.visibility = "", e2.opacity = "", e2.pointerEvents = vi(t3?.pointerEvents) || "", e2.transform = n3 ? n3(this.latestValues, "") : "none";
        return;
      }
      let r4 = this.getLead();
      if (!this.projectionDelta || !this.layout || !r4.target) {
        this.options.layoutId && (e2.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity, e2.pointerEvents = vi(t3?.pointerEvents) || ""), this.hasProjected && !dr(this.latestValues) && (e2.transform = n3 ? n3({}, "") : "none", this.hasProjected = !1);
        return;
      }
      e2.visibility = "";
      let i2 = r4.animationValues || r4.latestValues;
      this.applyTransformsToTarget();
      let a2 = di(this.projectionDeltaWithTransform, this.treeScale, i2);
      n3 && (a2 = n3(i2, a2)), e2.transform = a2;
      let { x: o, y: s } = this.projectionDelta;
      e2.transformOrigin = "".concat(o.origin * 100, "% ").concat(s.origin * 100, "% 0"), r4.animationValues ? e2.opacity = r4 === this ? i2.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i2.opacityExit : e2.opacity = r4 === this ? i2.opacity === void 0 ? "" : i2.opacity : i2.opacityExit === void 0 ? 0 : i2.opacityExit;
      for (let t4 in dd) {
        if (i2[t4] === void 0) continue;
        let { correct: n4, applyTo: o2, isCSSVariable: s2 } = dd[t4], c = a2 === "none" ? i2[t4] : n4(i2[t4], r4);
        if (o2) {
          let t5 = o2.length;
          for (let n5 = 0; n5 < t5; n5++) e2[o2[n5]] = c;
        } else s2 ? this.options.visualElement.renderState.vars[t4] = c : e2[t4] = c;
      }
      this.options.layoutId && (e2.pointerEvents = r4 === this ? vi(t3?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((e2) => e2.currentAnimation?.stop()), this.root.nodes.forEach(Di), this.root.sharedNodes.clear();
    }
  };
}
function Si(e) {
  e.updateLayout();
}
function Ci(e) {
  let t2 = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t2 && e.hasListeners("didUpdate")) {
    let { layoutBox: n2, measuredBox: r3 } = e.layout, { animationType: i } = e.options, a2 = t2.source !== e.layout.source;
    if (i === "size") j((e2) => {
      let r4 = a2 ? t2.measuredBox[e2] : t2.layoutBox[e2], i2 = A(r4);
      r4.min = n2[e2].min, r4.max = r4.min + i2;
    });
    else if (i === "x" || i === "y") {
      let e2 = i === "x" ? "y" : "x";
      Wr(a2 ? t2.measuredBox[e2] : t2.layoutBox[e2], n2[e2]);
    } else Ui(i, t2.layoutBox, n2) && j((r4) => {
      let i2 = a2 ? t2.measuredBox[r4] : t2.layoutBox[r4], o2 = A(n2[r4]);
      i2.max = i2.min + o2, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[r4].max = e.relativeTarget[r4].min + o2);
    });
    let o = Ku();
    Jr(o, n2, t2.layoutBox);
    let s = Ku();
    a2 ? Jr(s, e.applyTransform(r3, !0), t2.measuredBox) : Jr(s, n2, t2.layoutBox);
    let c = !ii(o), l = !1;
    if (!e.resumeFrom) {
      let r4 = e.getClosestProjectingParent();
      if (r4 && !r4.resumeFrom) {
        let { snapshot: i2, layout: a3 } = r4;
        if (i2 && a3) {
          let o2 = e.options.layoutAnchor || void 0, s2 = Q();
          Qr(s2, t2.layoutBox, i2.layoutBox, o2);
          let c2 = Q();
          Qr(c2, n2, a3.layoutBox, o2), ci(s2, c2) || (l = !0), r4.options.layoutRoot && (e.relativeTarget = c2, e.relativeTargetOrigin = s2, e.relativeParent = r4);
        }
      }
    }
    e.notifyListeners("didUpdate", { layout: n2, snapshot: t2, delta: s, layoutDelta: o, hasLayoutChanged: c, hasRelativeLayoutChanged: l });
  } else if (e.isLead()) {
    let { onExitComplete: t3 } = e.options;
    t3 && t3();
  }
  e.options.transition = void 0;
}
function wi(e) {
  Hu.value && Bd.nodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function Ti(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Ei(e) {
  e.clearSnapshot();
}
function Di(e) {
  e.clearMeasurements();
}
function Oi(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
function ki(e) {
  e.isLayoutDirty = !1;
}
function Ai(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = !0);
}
function ji(e) {
  let { visualElement: t2 } = e.options;
  t2 && t2.getProps().onBeforeLayoutMeasure && t2.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Mi(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Ni(e) {
  e.resolveTargetDelta();
}
function Pi(e) {
  e.calcProjection();
}
function Fi(e) {
  e.resetSkewAndRotation();
}
function Ii(e) {
  e.removeLeadSnapshot();
}
function Li(e, t2, n2) {
  e.translate = q(t2.translate, 0, n2), e.scale = q(t2.scale, 1, n2), e.origin = t2.origin, e.originPoint = t2.originPoint;
}
function Ri(e, t2, n2, r3) {
  e.min = q(t2.min, n2.min, r3), e.max = q(t2.max, n2.max, r3);
}
function zi(e, t2, n2, r3) {
  Ri(e.x, t2.x, n2.x, r3), Ri(e.y, t2.y, n2.y, r3);
}
function Bi(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
function Vi(e) {
  e.min = Kd(e.min), e.max = Kd(e.max);
}
function Hi(e) {
  Vi(e.x), Vi(e.y);
}
function Ui(e, t2, n2) {
  return e === "position" || e === "preserve-aspect" && !Kr(li(t2), li(n2), 0.2);
}
function Wi(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
function Gi() {
  let e = /* @__PURE__ */ new Set(), t2 = /* @__PURE__ */ new WeakMap(), n2 = () => e.forEach(Jd);
  return { add: (r3) => {
    e.add(r3), t2.set(r3, r3.addEventListener("willUpdate", n2));
  }, remove: (r3) => {
    e.delete(r3);
    let i = t2.get(r3);
    i && (i(), t2.delete(r3)), n2();
  }, dirty: n2 };
}
function Ki(e, t2) {
  if (typeof e == "function") return e(t2);
  e != null && (e.current = t2);
}
function qi(...e) {
  return (t2) => {
    let n2 = !1, r3 = e.map((e2) => {
      let r4 = Ki(e2, t2);
      return !n2 && typeof r4 == "function" && (n2 = !0), r4;
    });
    if (n2) return () => {
      for (let t3 = 0; t3 < r3.length; t3++) {
        let n3 = r3[t3];
        typeof n3 == "function" ? n3() : Ki(e[t3], null);
      }
    };
  };
}
function Ji(...e) {
  return Ve(qi(...e), e);
}
function Yi({ children: e, isPresent: t2, anchorX: r3, anchorY: i, root: a2, pop: o }) {
  let s = Ke(), c = Qe(null), u = Qe({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0, direction: "ltr" }), { nonce: d } = He($), m = Ji(c, e.props?.ref ?? e?.ref);
  return Je(() => {
    let { width: e2, height: n2, top: l, left: f, right: p, bottom: m2, direction: h } = u.current;
    if (t2 || o === !1 || !c.current || !e2 || !n2) return;
    let g = h === "rtl", _ = r3 === "left" ? g ? "right: ".concat(p) : "left: ".concat(f) : g ? "left: ".concat(f) : "right: ".concat(p), v = i === "bottom" ? "bottom: ".concat(m2) : "top: ".concat(l);
    c.current.dataset.motionPopId = s;
    let y2 = document.createElement("style");
    d && (y2.nonce = d);
    let b = a2 ?? document.head;
    return b.appendChild(y2), y2.sheet && y2.sheet.insertRule('\n          [data-motion-pop-id="'.concat(s, '"] {\n            position: absolute !important;\n            width: ').concat(e2, "px !important;\n            height: ").concat(n2, "px !important;\n            ").concat(_, "px !important;\n            ").concat(v, "px !important;\n          }\n        ")), () => {
      c.current?.removeAttribute("data-motion-pop-id"), b.contains(y2) && b.removeChild(y2);
    };
  }, [t2]), mt(Zd, { isPresent: t2, childRef: c, sizeRef: u, pop: o, children: o === !1 ? e : Ae(e, { ref: m }) });
}
function M(e) {
  let t2 = Qe(null);
  return t2.current === null && (t2.current = e()), t2.current;
}
function Xi() {
  return /* @__PURE__ */ new Map();
}
function Zi(e = !0) {
  let t2 = He(Ns);
  if (t2 === null) return [!0, null];
  let { isPresent: r3, onExitComplete: i, register: a2 } = t2, o = Ke();
  Ge(() => {
    if (e) return a2(o);
  }, [e]);
  let l = Ve(() => e && i && i(o), [o, i, e]);
  return !r3 && i ? [!1, l] : [!0];
}
function Qi(e) {
  let t2 = [];
  return Se.forEach(e, (e2) => {
    Ie(e2) && t2.push(e2);
  }), t2;
}
function $i() {
  let e = Qe(!1);
  return Ms(() => (e.current = !0, () => {
    e.current = !1;
  }), []), e;
}
function ea() {
  let e = $i(), [t2, n2] = $e(0), r3 = Ve(() => {
    e.current && n2(t2 + 1);
  }, [t2]);
  return [Ve(() => R.postRender(r3), [r3]), t2];
}
function ta() {
  if (cf) return;
  let e = {};
  for (let t2 in sf) e[t2] = { isEnabled: (e2) => sf[t2].some((t3) => !!e2[t3]) };
  ir(e), cf = !0;
}
function na() {
  return ta(), ar();
}
function ra(e) {
  let t2 = na();
  for (let n2 in e) t2[n2] = { ...t2[n2], ...e[n2] };
  ir(t2);
}
function ia(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || lf.has(e);
}
function aa(e) {
  typeof e == "function" && (uf = (t2) => t2.startsWith("on") ? !ia(t2) : e(t2));
}
function oa(e, t2, n2) {
  let r3 = {};
  for (let i in e) i === "values" && typeof e.values == "object" || X(e[i]) || (uf(i) || n2 === !0 && ia(i) || !t2 && !ia(i) || e.draggable && i.startsWith("onDrag")) && (r3[i] = e[i]);
  return r3;
}
function sa({ children: e, isValidProp: t2, ...r3 }) {
  t2 && aa(t2);
  let i = He($);
  r3 = { ...i, ...r3 }, r3.transition = Xt(r3.transition, i.transition), r3.isStatic = M(() => r3.isStatic);
  let a2 = Xe(() => r3, [JSON.stringify(r3.transition), r3.transformPagePoint, r3.reducedMotion, r3.skipAnimations]);
  return mt($.Provider, { value: a2, children: e });
}
function ca({ scrapeMotionValuesFromProps: e, createRenderState: t2 }, n2, r3, i) {
  return { latestValues: la(n2, r3, i, e), renderState: t2() };
}
function la(e, t2, n2, r3) {
  let i = {}, a2 = r3(e, {});
  for (let e2 in a2) i[e2] = vi(a2[e2]);
  let { initial: o, animate: s } = e, c = er(e), l = tr(e);
  t2 && l && !c && e.inherit !== !1 && (o === void 0 && (o = t2.initial), s === void 0 && (s = t2.animate));
  let u = n2 ? n2.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != "boolean" && !Qn(d)) {
    let t3 = Array.isArray(d) ? d : [d];
    for (let n3 = 0; n3 < t3.length; n3++) {
      let r4 = nn(e, t3[n3]);
      if (r4) {
        let { transitionEnd: e2, transition: t4, ...n4 } = r4;
        for (let e3 in n4) {
          let t5 = n4[e3];
          if (Array.isArray(t5)) {
            let e4 = u ? t5.length - 1 : 0;
            t5 = t5[e4];
          }
          t5 !== null && (i[e3] = t5);
        }
        for (let t5 in e2) i[t5] = e2[t5];
      }
    }
  }
  return i;
}
function ua(e, t2) {
  if (er(e)) {
    let { initial: t3, animate: n2 } = e;
    return { initial: t3 === !1 || $n(t3) ? t3 : void 0, animate: $n(n2) ? n2 : void 0 };
  }
  return e.inherit === !1 ? {} : t2;
}
function da(e) {
  let { initial: t2, animate: r3 } = ua(e, He(df));
  return Xe(() => ({ initial: t2, animate: r3 }), [fa(t2), fa(r3)]);
}
function fa(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
function pa(e, t2, n2) {
  for (let r3 in t2) !X(t2[r3]) && !kr(r3, n2) && (e[r3] = t2[r3]);
}
function ma({ transformTemplate: e }, t2) {
  return Xe(() => {
    let n2 = mf();
    return Tr(n2, t2, e), Object.assign({}, n2.vars, n2.style);
  }, [t2]);
}
function ha(e, t2) {
  let n2 = e.style || {}, r3 = {};
  return pa(r3, n2, e), Object.assign(r3, ma(e, t2)), r3;
}
function ga(e, t2) {
  let n2 = {}, r3 = ha(e, t2);
  return e.drag && e.dragListener !== !1 && (n2.draggable = !1, r3.userSelect = r3.WebkitUserSelect = r3.WebkitTouchCallout = "none", r3.touchAction = e.drag === !0 ? "none" : "pan-".concat(e.drag === "x" ? "y" : "x")), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n2.tabIndex = 0), n2.style = r3, n2;
}
function _a(e, t2, n2, r3) {
  let i = Xe(() => {
    let n3 = hf();
    return Pr(n3, t2, vd(r3), e.transformTemplate, e.style), { ...n3.attrs, style: { ...n3.style } };
  }, [t2]);
  if (e.style) {
    let t3 = {};
    pa(t3, e.style, e), i.style = { ...t3, ...i.style };
  }
  return i;
}
function va(e) {
  return typeof e != "string" || e.includes("-") ? !1 : !!(gf.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function ya(e, t2, n2, { latestValues: r3 }, i, a2 = !1, o) {
  let s = (o ?? va(e) ? _a : ga)(t2, r3, i, e), c = oa(t2, typeof e == "string", a2), l = e === we ? {} : { ...c, ...s, ref: n2 }, { children: d } = t2, f = Xe(() => X(d) ? d.get() : d, [d]);
  return Me(e, { ...l, children: f });
}
function ba(e, t2, n2) {
  let r3 = Qe(n2);
  Je(() => {
    r3.current = n2;
  });
  let i = Qe(null);
  return Ve((n3) => {
    n3 && e.onMount?.(n3), t2 && (n3 ? t2.mount(n3) : t2.unmount());
    let a2 = r3.current;
    if (typeof a2 == "function") if (n3) {
      let e2 = a2(n3);
      typeof e2 == "function" && (i.current = e2);
    } else i.current ? (i.current(), i.current = null) : a2(n3);
    else a2 && (a2.current = n3);
  }, [t2]);
}
function xa(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Sa(e, t2, r3, i, a2, o) {
  let { visualElement: s } = He(df), u = He(of), d = He(Ns), p = He($), m = p.reducedMotion, h = p.skipAnimations, g = Qe(null), _ = Qe(!1);
  i ||= u.renderer, !g.current && i && (g.current = i(e, { visualState: t2, parent: s, props: r3, presenceContext: d, blockInitialAnimation: d ? d.initial === !1 : !1, reducedMotionConfig: m, skipAnimations: h, isSVG: o }), _.current && g.current && (g.current.manuallyAnimateOnMount = !0));
  let v = g.current, y2 = He(pf);
  v && !v.projection && a2 && (v.type === "html" || v.type === "svg") && Ca(g.current, r3, a2, y2);
  let b = Qe(!1);
  Je(() => {
    v && b.current && v.update(r3, d);
  });
  let x = r3[cu], S = Qe(!!x && r2 !== void 0 && !r2.MotionHandoffIsComplete?.(x) && r2.MotionHasOptimisedAnimation?.(x));
  return Ms(() => {
    _.current = !0, v && (b.current = !0, r2.MotionIsMounted = !0, v.updateFeatures(), v.scheduleRenderMicrotask(), S.current && v.animationState && v.animationState.animateChanges());
  }), Ge(() => {
    v && (!S.current && v.animationState && v.animationState.animateChanges(), S.current &&= (queueMicrotask(() => {
      r2.MotionHandoffMarkAsComplete?.(x);
    }), !1), v.enteringChildren = void 0);
  }), v;
}
function Ca(e, t2, n2, r3) {
  let { layoutId: i, layout: a2, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l, layoutAnchor: u, layoutCrossfade: d } = t2;
  e.projection = new n2(e.latestValues, t2["data-framer-portal-id"] ? void 0 : wa(e.parent)), e.projection.setOptions({ layoutId: i, layout: a2, alwaysMeasureLayout: !!o || s && xa(s), visualElement: e, animationType: typeof a2 == "string" ? a2 : "both", initialPromotionConfig: r3, crossfade: d, layoutScroll: c, layoutRoot: l, layoutAnchor: u });
}
function wa(e) {
  if (e) return e.options.allowProjection === !1 ? wa(e.parent) : e.projection;
}
function Ta(e, { forwardMotionProps: t2 = !1, type: r3 } = {}, i, a2) {
  i && ra(i);
  let o = r3 ? r3 === "svg" : va(e), s = o ? vf : _f;
  function c(r4, c2) {
    let l2, u = { ...He($), ...r4, layoutId: Ea(r4) }, { isStatic: d } = u, f = da(r4), m = s(r4, d);
    if (!d && r2 !== void 0) {
      Da(u, i);
      let t3 = Oa(u);
      l2 = t3.MeasureLayout, f.visualElement = Sa(e, m, u, a2, t3.ProjectionNode, o);
    }
    return ht(df.Provider, { value: f, children: [l2 && f.visualElement ? mt(l2, { visualElement: f.visualElement, ...u }) : null, ya(e, r4, ba(m, f.visualElement, c2), m, d, t2, o)] });
  }
  c.displayName = "motion.".concat(typeof e == "string" ? e : "create(".concat(e.displayName ?? e.name ?? "", ")"));
  let l = Fe(c);
  return l[yf] = e, l;
}
function Ea({ layoutId: e }) {
  let t2 = He(As).id;
  return t2 && e !== void 0 ? t2 + "-" + e : e;
}
function Da(e, t2) {
  He(of).strict;
}
function Oa(e) {
  let { drag: t2, layout: n2 } = na();
  if (!t2 && !n2) return {};
  let r3 = { ...t2, ...n2 };
  return { MeasureLayout: t2?.isEnabled(e) || n2?.isEnabled(e) ? r3.MeasureLayout : void 0, ProjectionNode: r3.ProjectionNode };
}
function ka(e, t2) {
  if (typeof Proxy > "u") return Ta;
  let n2 = /* @__PURE__ */ new Map(), r3 = (n3, r4) => Ta(n3, r4, e, t2);
  return new Proxy((e2, t3) => r3(e2, t3), { get: (i, a2) => a2 === "create" ? r3 : (n2.has(a2) || n2.set(a2, Ta(a2, void 0, e, t2)), n2.get(a2)) });
}
function Aa(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
function ja(e, t2, n2, r3) {
  return gi(e, t2, wf(n2), r3);
}
function Ma(e, t2) {
  let n2 = Tf(e.x, t2.x), r3 = Tf(e.y, t2.y);
  return Math.sqrt(n2 ** 2 + r3 ** 2);
}
function Na(e, t2) {
  return t2 ? { point: t2(e.point) } : e;
}
function Pa(e, t2) {
  return { x: e.x - t2.x, y: e.y - t2.y };
}
function Fa({ point: e }, t2) {
  return { point: e, delta: Pa(e, La(t2)), offset: Pa(e, Ia(t2)), velocity: Ra(t2, 0.1) };
}
function Ia(e) {
  return e[0];
}
function La(e) {
  return e[e.length - 1];
}
function Ra(e, t2) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n2 = e.length - 1, r3 = null, i = La(e);
  for (; n2 >= 0 && (r3 = e[n2], !(i.timestamp - r3.timestamp > I(t2))); ) n2--;
  if (!r3) return { x: 0, y: 0 };
  r3 === e[0] && e.length > 2 && i.timestamp - r3.timestamp > I(t2) * 2 && (r3 = e[1]);
  let a2 = L(i.timestamp - r3.timestamp);
  if (a2 === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r3.x) / a2, y: (i.y - r3.y) / a2 };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function za(e, { min: t2, max: n2 }, r3) {
  return t2 !== void 0 && e < t2 ? e = r3 ? q(t2, e, r3.min) : Math.max(e, t2) : n2 !== void 0 && e > n2 && (e = r3 ? q(n2, e, r3.max) : Math.min(e, n2)), e;
}
function Ba(e, t2, n2) {
  return { min: t2 === void 0 ? void 0 : e.min + t2, max: n2 === void 0 ? void 0 : e.max + n2 - (e.max - e.min) };
}
function Va(e, { top: t2, left: n2, bottom: r3, right: i }) {
  return { x: Ba(e.x, n2, i), y: Ba(e.y, t2, r3) };
}
function Ha(e, t2) {
  let n2 = t2.min - e.min, r3 = t2.max - e.max;
  return t2.max - t2.min < e.max - e.min && ([n2, r3] = [r3, n2]), { min: n2, max: r3 };
}
function Ua(e, t2) {
  return { x: Ha(e.x, t2.x), y: Ha(e.y, t2.y) };
}
function Wa(e, t2) {
  let n2 = 0.5, r3 = A(e), i = A(t2);
  return i > r3 ? n2 = Rs(t2.min, t2.max - r3, e.min) : r3 > i && (n2 = Rs(e.min, e.max - i, t2.min)), N(0, 1, n2);
}
function Ga(e, t2) {
  let n2 = {};
  return t2.min !== void 0 && (n2.min = t2.min - e.min), t2.max !== void 0 && (n2.max = t2.max - e.min), n2;
}
function Ka(e = Af) {
  return e === !1 ? e = 0 : e === !0 && (e = Af), { x: qa(e, "left", "right"), y: qa(e, "top", "bottom") };
}
function qa(e, t2, n2) {
  return { min: Ja(e, t2), max: Ja(e, n2) };
}
function Ja(e, t2) {
  return typeof e == "number" ? e : e[t2] || 0;
}
function Ya(e) {
  let t2 = !0;
  return () => {
    if (t2) {
      t2 = !1;
      return;
    }
    e();
  };
}
function Xa(e, t2, n2) {
  let r3 = Vn(e, Ya(n2)), i = Vn(t2, Ya(n2));
  return () => {
    r3(), i();
  };
}
function Za(e, t2, n2) {
  return (t2 === !0 || t2 === e) && (n2 === null || n2 === e);
}
function Qa(e, t2 = 10) {
  let n2 = null;
  return Math.abs(e.y) > t2 ? n2 = "y" : Math.abs(e.x) > t2 && (n2 = "x"), n2;
}
function $a(e) {
  let [t2, r3] = Zi(), i = He(As);
  return mt(Lf, { ...e, layoutGroup: i, switchLayoutGroup: He(pf), isPresent: t2, safeToRemove: r3 });
}
function eo(e, t2, n2) {
  let { props: r3 } = e;
  e.animationState && r3.whileHover && e.animationState.setActive("whileHover", n2 === "Start");
  let i = r3["onHover" + n2];
  i && R.postRender(() => i(t2, Aa(t2)));
}
function to(e, t2, n2) {
  let { props: r3 } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && r3.whileTap && e.animationState.setActive("whileTap", n2 === "Start");
  let i = r3["onTap" + (n2 === "End" ? "" : n2)];
  i && R.postRender(() => i(t2, Aa(t2)));
}
function no({ root: e, ...t2 }) {
  let n2 = e || document;
  Uf.has(n2) || Uf.set(n2, {});
  let r3 = Uf.get(n2), i = JSON.stringify(t2);
  return r3[i] || (r3[i] = new IntersectionObserver(Gf, { root: e, ...t2 })), r3[i];
}
function ro(e, t2, n2) {
  let r3 = no(t2);
  return Hf.set(e, n2), r3.observe(e), () => {
    Hf.delete(e), r3.unobserve(e);
  };
}
function io({ viewport: e = {} }, { viewport: t2 = {} } = {}) {
  return (n2) => e[n2] !== t2[n2];
}
function ao(e, t2, n2, r3) {
  let i = n2[t2], { length: a2, position: o } = tp[t2], s = i.current, c = n2.time;
  i.current = Math.abs(e["scroll".concat(o)]), i.scrollLength = e["scroll".concat(a2)] - e["client".concat(a2)], i.offset.length = 0, i.offset[0] = 0, i.offset[1] = i.scrollLength, i.progress = Rs(0, i.scrollLength, i.current);
  let l = r3 - c;
  i.velocity = l > Qf ? 0 : Bs(i.current - s, l);
}
function oo(e, t2, n2) {
  ao(e, "x", t2, n2), ao(e, "y", t2, n2), t2.time = n2;
}
function so(e, t2) {
  let n2 = { x: 0, y: 0 }, r3 = e;
  for (; r3 && r3 !== t2; ) if (Sn(r3)) n2.x += r3.offsetLeft, n2.y += r3.offsetTop, r3 = r3.offsetParent;
  else if (r3.tagName === "svg") {
    let e2 = r3.getBoundingClientRect();
    r3 = r3.parentElement;
    let t3 = r3.getBoundingClientRect();
    n2.x += e2.left - t3.left, n2.y += e2.top - t3.top;
  } else if (r3 instanceof SVGGraphicsElement) {
    let { x: e2, y: t3 } = r3.getBBox();
    n2.x += e2, n2.y += t3;
    let i = null, a2 = r3.parentNode;
    for (; !i; ) a2.tagName === "svg" && (i = a2), a2 = r3.parentNode;
    r3 = i;
  } else break;
  return n2;
}
function co(e, t2, n2 = 0) {
  let r3 = 0;
  if (e in np && (e = np[e]), typeof e == "string") {
    let t3 = parseFloat(e);
    e.endsWith("px") ? r3 = t3 : e.endsWith("%") ? e = t3 / 100 : e.endsWith("vw") ? r3 = t3 / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? r3 = t3 / 100 * document.documentElement.clientHeight : e = t3;
  }
  return typeof e == "number" && (r3 = t2 * e), n2 + r3;
}
function lo(e, t2, n2, r3) {
  let i = Array.isArray(e) ? e : rp, a2 = 0, o = 0;
  return typeof e == "number" ? i = [e, e] : typeof e == "string" && (e = e.trim(), i = e.includes(" ") ? e.split(" ") : [e, np[e] ? e : "0"]), a2 = co(i[0], n2, r3), o = co(i[1], t2), a2 - o;
}
function uo(e) {
  return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : { width: e.clientWidth, height: e.clientHeight };
}
function fo(e, t2, n2) {
  let { offset: r3 = ip.All } = n2, { target: i = e, axis: a2 = "y" } = n2, o = a2 === "y" ? "height" : "width", s = i === e ? ap : so(i, e), c = i === e ? { width: e.scrollWidth, height: e.scrollHeight } : uo(i), l = { width: e.clientWidth, height: e.clientHeight };
  t2[a2].offset.length = 0;
  let u = !t2[a2].interpolate, d = r3.length;
  for (let e2 = 0; e2 < d; e2++) {
    let n3 = lo(r3[e2], l[o], c[o], s[a2]);
    !u && n3 !== t2[a2].interpolatorOffsets[e2] && (u = !0), t2[a2].offset[e2] = n3;
  }
  u && (t2[a2].interpolate = vt(t2[a2].offset, bt(r3), { clamp: !1 }), t2[a2].interpolatorOffsets = [...t2[a2].offset]), t2[a2].progress = N(0, 1, t2[a2].interpolate(t2[a2].current));
}
function po(e, t2 = e, n2) {
  if (n2.x.targetOffset = 0, n2.y.targetOffset = 0, t2 !== e) {
    let r3 = t2;
    for (; r3 && r3 !== e; ) n2.x.targetOffset += r3.offsetLeft, n2.y.targetOffset += r3.offsetTop, r3 = r3.offsetParent;
  }
  n2.x.targetLength = t2 === e ? t2.scrollWidth : t2.clientWidth, n2.y.targetLength = t2 === e ? t2.scrollHeight : t2.clientHeight, n2.x.containerLength = e.clientWidth, n2.y.containerLength = e.clientHeight;
}
function mo(e, t2, n2, r3 = {}) {
  return { measure: (t3) => {
    po(e, r3.target, n2), oo(e, n2, t3), (r3.offset || r3.target) && fo(e, n2, r3);
  }, notify: () => t2(n2) };
}
function ho(e, { container: t2 = document.scrollingElement, trackContentSize: n2 = !1, ...r3 } = {}) {
  if (!t2) return F;
  let i = cp.get(t2);
  i || (i = /* @__PURE__ */ new Set(), cp.set(t2, i));
  let a2 = mo(t2, e, ep(), r3);
  if (i.add(a2), !op.has(t2)) {
    let e2 = () => {
      for (let e3 of i) e3.measure(B.timestamp);
      R.preUpdate(n3);
    }, n3 = () => {
      for (let e3 of i) e3.notify();
    }, r4 = () => R.read(e2);
    op.set(t2, r4);
    let a3 = dp(t2);
    r2.addEventListener("resize", r4), t2 !== document.documentElement && sp.set(t2, Vn(t2, r4)), a3.addEventListener("scroll", r4), r4();
  }
  if (n2 && !up.has(t2)) {
    let e2 = op.get(t2), n3 = { width: t2.scrollWidth, height: t2.scrollHeight };
    lp.set(t2, n3);
    let r4 = R.read(() => {
      let r5 = t2.scrollWidth, i2 = t2.scrollHeight;
      (n3.width !== r5 || n3.height !== i2) && (e2(), n3.width = r5, n3.height = i2);
    }, !0);
    up.set(t2, r4);
  }
  let o = op.get(t2);
  return R.read(o, !1, !0), () => {
    z(o);
    let e2 = cp.get(t2);
    if (!e2 || (e2.delete(a2), e2.size)) return;
    let n3 = op.get(t2);
    op.delete(t2), n3 && (dp(t2).removeEventListener("scroll", n3), sp.get(t2)?.(), r2.removeEventListener("resize", n3));
    let r4 = up.get(t2);
    r4 && (z(r4), up.delete(t2)), lp.delete(t2);
  };
}
function go(e) {
  return r2 === void 0 ? !1 : e ? Al() : kl();
}
function _o(e) {
  let t2 = e.trim().split(/\s+/);
  if (t2.length !== 2) return;
  let n2 = pp[t2[0]], r3 = pp[t2[1]];
  if (!(n2 === void 0 || r3 === void 0)) return [n2, r3];
}
function vo(e) {
  if (e.length !== 2) return;
  let t2 = [];
  for (let n2 of e) if (Array.isArray(n2)) t2.push(n2);
  else if (typeof n2 == "string") {
    let e2 = _o(n2);
    if (!e2) return;
    t2.push(e2);
  } else return;
  return t2;
}
function yo(e, t2) {
  let n2 = vo(e);
  if (!n2) return !1;
  for (let e2 = 0; e2 < 2; e2++) {
    let r3 = n2[e2], i = t2[e2];
    if (r3[0] !== i[0] || r3[1] !== i[1]) return !1;
  }
  return !0;
}
function bo(e) {
  if (!e) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (let [t2, n2] of fp) if (yo(e, t2)) return { rangeStart: "".concat(n2, " 0%"), rangeEnd: "".concat(n2, " 100%") };
}
function xo(e) {
  let t2 = { value: 0 };
  return { currentTime: t2, cancel: ho((n2) => {
    t2.value = n2[e.axis].progress * 100;
  }, e) };
}
function So({ source: e, container: t2, ...n2 }) {
  let { axis: r3 } = n2;
  e && (t2 = e);
  let i = mp.get(t2);
  i || (i = /* @__PURE__ */ new Map(), mp.set(t2, i));
  let a2 = n2.target ?? "self", o = i.get(a2);
  o || (o = {}, i.set(a2, o));
  let s = r3 + (n2.offset ?? []).join(",");
  return o[s] || (n2.target && go(n2.target) ? bo(n2.offset) ? o[s] = new ViewTimeline({ subject: n2.target, axis: r3 }) : o[s] = xo({ container: t2, ...n2 }) : go() ? o[s] = new ScrollTimeline({ source: t2, axis: r3 }) : o[s] = xo({ container: t2, ...n2 })), o[s];
}
function Co(e, t2) {
  let n2 = So(t2), r3 = t2.target ? bo(t2.offset) : void 0, i = t2.target ? go(t2.target) && !!r3 : go();
  return e.attachTimeline({ timeline: i ? n2 : void 0, ...r3 && i && { rangeStart: r3.rangeStart, rangeEnd: r3.rangeEnd }, observe: (e2) => (e2.pause(), Hn((t3) => {
    e2.time = e2.iterationDuration * t3;
  }, n2)) });
}
function wo(e) {
  return e && (e.target || e.offset);
}
function To(e) {
  return e.length === 2;
}
function Eo(e, t2) {
  return To(e) || wo(t2) ? ho((n2) => {
    e(n2[t2.axis].progress, n2);
  }, t2) : Hn(e, So(t2));
}
function Do(e, { axis: t2 = "y", container: n2 = document.scrollingElement, ...r3 } = {}) {
  if (!n2) return F;
  let i = { axis: t2, container: n2, ...r3 };
  return typeof e == "function" ? Eo(e, i) : Co(e, i);
}
function Oo(e, t2, n2, r3) {
  return { factory: (i) => {
    let a2, o = () => {
      if (gp2(n2) || gp2(r3)) {
        Eu.read(o);
        return;
      }
      a2 = Do(i, { ...t2, axis: e, container: n2?.current || void 0, target: r3?.current || void 0 });
    };
    return Eu.read(o), () => {
      Du(o), a2?.();
    };
  }, times: [0, 1], keyframes: [0, 1], ease: (e2) => e2, duration: 1 };
}
function ko(e, t2) {
  return r2 === void 0 ? !1 : e ? Al() && !!bo(t2) : kl();
}
function Ao({ container: e, target: t2, ...n2 } = {}) {
  let r3 = M(hp);
  ko(t2, n2.offset) && (r3.scrollXProgress.accelerate = Oo("x", n2, e, t2), r3.scrollYProgress.accelerate = Oo("y", n2, e, t2));
  let i = Qe(null), a2 = Qe(!1), o = Ve(() => (i.current = Do((e2, { x: t3, y: n3 }) => {
    r3.scrollX.set(t3.current), r3.scrollXProgress.set(t3.progress), r3.scrollY.set(n3.current), r3.scrollYProgress.set(n3.progress);
  }, { ...n2, container: e?.current || void 0, target: t2?.current || void 0 }), () => {
    i.current?.();
  }), [e, t2, JSON.stringify(n2.offset)]);
  return Ms(() => {
    if (a2.current = !1, gp2(e) || gp2(t2)) {
      a2.current = !0;
      return;
    } else return o();
  }, [o]), Ge(() => {
    if (!a2.current) return;
    let n3, r4 = () => {
      let r5 = gp2(e), i2 = gp2(t2);
      !r5 && !i2 && (n3 = o());
    };
    return Eu.read(r4), () => {
      Du(r4), n3?.();
    };
  }, [o]), r3;
}
function jo(e) {
  let t2 = M(() => D(e)), { isStatic: r3 } = He($);
  if (r3) {
    let [, n2] = $e(e);
    Ge(() => t2.on("change", n2), []);
  }
  return t2;
}
function Mo(e, t2) {
  let n2 = jo(t2()), r3 = () => n2.set(t2());
  return r3(), Ms(() => {
    let t3 = () => R.preRender(r3, !1, !0), n3 = e.map((e2) => e2.on("change", t3));
    return () => {
      n3.forEach((e2) => e2()), z(r3);
    };
  }), n2;
}
function No(e) {
  Yl.current = [], e();
  let t2 = Mo(Yl.current, e);
  return Yl.current = void 0, t2;
}
function Po(e, t2, n2, r3) {
  if (typeof e == "function") return No(e);
  if (n2 !== void 0 && !Array.isArray(n2) && typeof t2 != "function") return Io(e, t2, n2, r3);
  let i = typeof t2 == "function" ? t2 : Kn(t2, n2, r3), a2 = Array.isArray(e) ? Fo(e, i) : Fo([e], ([e2]) => i(e2)), o = Array.isArray(e) ? void 0 : e.accelerate;
  return o && !o.isTransformed && typeof t2 != "function" && Array.isArray(n2) && r3?.clamp !== !1 && (a2.accelerate = { ...o, times: t2, keyframes: n2, isTransformed: !0, ...r3?.ease ? { ease: r3.ease } : {} }), a2;
}
function Fo(e, t2) {
  let n2 = M(() => []);
  return Mo(e, () => {
    n2.length = 0;
    let r3 = e.length;
    for (let t3 = 0; t3 < r3; t3++) n2[t3] = e[t3].get();
    return t2(n2);
  });
}
function Io(e, t2, n2, r3) {
  let i = M(() => Object.keys(n2)), a2 = M(() => ({}));
  for (let o of i) a2[o] = Po(e, t2, n2[o], r3);
  return a2;
}
function Lo(e, t2 = {}) {
  let { isStatic: r3 } = He($), i = () => X(e) ? e.get() : e;
  if (r3) return Po(i);
  let a2 = jo(i());
  return Je(() => qn(a2, e, t2), [a2, JSON.stringify(t2)]), a2;
}
function Ro(e, t2 = {}) {
  return Lo(e, { type: "spring", ...t2 });
}
function zo() {
  !Qu.current && rr();
  let [e] = $e(Zu.current);
  return e;
}
function Bo() {
  let e = zo(), { reducedMotion: t2 } = He($);
  return t2 === "never" ? !1 : t2 === "always" || e;
}
function Vo(e) {
  e.values.forEach((e2) => e2.stop());
}
function Ho(e, t2) {
  [...t2].reverse().forEach((n2) => {
    let r3 = e.getVariant(n2);
    r3 && sn(e, r3), e.variantChildren && e.variantChildren.forEach((e2) => {
      Ho(e2, t2);
    });
  });
}
function Uo(e, t2) {
  if (Array.isArray(t2)) return Ho(e, t2);
  if (typeof t2 == "string") return Ho(e, [t2]);
  sn(e, t2);
}
function Wo() {
  let e = /* @__PURE__ */ new Set(), t2 = { subscribe(t3) {
    return e.add(t3), () => void e.delete(t3);
  }, start(t3, n2) {
    let r3 = [];
    return e.forEach((e2) => {
      r3.push(gn(e2, t3, { transitionOverride: n2 }));
    }), Promise.all(r3);
  }, set(t3) {
    return e.forEach((e2) => {
      Uo(e2, t3);
    });
  }, stop() {
    e.forEach((e2) => {
      Vo(e2);
    });
  }, mount() {
    return () => {
      t2.stop();
    };
  } };
  return t2;
}
function Go(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function Ko(e, t2, n2, r3) {
  return e == null ? [] : typeof e == "string" && Go(t2) ? xn(e, n2, r3) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e2) => e2 != null) : [e];
}
function qo(e, t2, n2) {
  return e * (t2 + 1) + n2 * t2;
}
function Jo(e, t2, n2, r3) {
  return typeof t2 == "number" ? t2 : t2.startsWith("-") || t2.startsWith("+") ? Math.max(0, e + parseFloat(t2)) : t2 === "<" ? n2 : t2.startsWith("<") ? Math.max(0, n2 + parseFloat(t2.slice(1))) : r3.get(t2) ?? e;
}
function Yo(e, t2, n2) {
  for (let r3 = 0; r3 < e.length; r3++) {
    let i = e[r3];
    i.at > t2 && i.at < n2 && (Me2(e, i), r3--);
  }
}
function Xo(e, t2, n2, r3, i, a2) {
  Yo(e, i, a2);
  for (let o = 0; o < t2.length; o++) e.push({ value: t2[o], at: q(i, a2, r3[o]), easing: Le(n2, o) });
}
function Zo(e, t2, n2 = 0) {
  let r3 = t2 + 1 + t2 * n2;
  for (let t3 = 0; t3 < e.length; t3++) e[t3] = e[t3] / r3;
}
function Qo(e, t2) {
  return e.at === t2.at ? e.value === null ? 1 : t2.value === null ? -1 : 0 : e.at - t2.at;
}
function $o(e, { defaultTransition: t2 = {}, ...n2 } = {}, r3, i) {
  let a2 = t2.duration || 0.3, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = {}, l = /* @__PURE__ */ new Map(), u = 0, d = 0, f = 0;
  for (let n3 = 0; n3 < e.length; n3++) {
    let o2 = e[n3];
    if (typeof o2 == "string") {
      l.set(o2, d);
      continue;
    } else if (!Array.isArray(o2)) {
      l.set(o2.name, Jo(d, o2.at, u, l));
      continue;
    }
    let [p, m, h = {}] = o2;
    h.at !== void 0 && (d = Jo(d, h.at, u, l));
    let g = 0, _ = (e2, n4, r4, o3 = 0, s2 = 0) => {
      let c2 = ns(e2), { delay: l2 = 0, times: u2 = bt(c2), type: p2 = t2.type || "keyframes", repeat: m2, repeatType: h2, repeatDelay: _2 = 0, ...v } = n4, { ease: y2 = t2.ease || "easeOut", duration: b } = n4, x = typeof l2 == "function" ? l2(o3, s2) : l2, S = c2.length, C = zt(p2) ? p2 : i?.[p2 || "keyframes"];
      if (S <= 2 && C) {
        let e3 = 100;
        if (S === 2 && xp(c2)) {
          let t3 = c2[1] - c2[0];
          e3 = Math.abs(t3);
        }
        let n5 = { ...t2, ...v };
        b !== void 0 && (n5.duration = I(b));
        let r5 = ct(n5, e3, C);
        y2 = r5.ease, b = r5.duration;
      }
      b ??= a2;
      let w = d + x;
      u2.length === 1 && u2[0] === 0 && (u2[1] = 1);
      let ee = u2.length - c2.length;
      if (ee > 0 && yt(u2, ee), c2.length === 1 && c2.unshift(null), m2 && "".concat(m2).concat(yp), m2 && m2 < yp) {
        let e3 = b > 0 ? _2 / b : 0;
        b = qo(b, m2, _2);
        let t3 = [...c2], n5 = [...u2];
        y2 = Array.isArray(y2) ? [...y2] : [y2];
        let r5 = [...y2], i2 = h2 === "reverse" || h2 === "mirror", a3 = t3, o4 = r5;
        i2 && (a3 = [...t3].reverse(), h2 === "reverse" && (o4 = [...r5].reverse().map((e4) => typeof e4 == "function" ? Ks(e4) : e4)));
        for (let s3 = 0; s3 < m2; s3++) {
          let l3 = i2 && s3 % 2 == 0, d2 = l3 ? a3 : t3, f2 = l3 ? o4 : r5, p3 = (s3 + 1) * (1 + e3);
          e3 > 0 && (c2.push(c2[c2.length - 1]), u2.push(p3), y2.push("linear")), c2.push(...d2);
          for (let e4 = 0; e4 < d2.length; e4++) u2.push(n5[e4] + p3), y2.push(e4 === 0 ? "linear" : Le(f2, e4 - 1));
        }
        Zo(u2, m2, e3);
      }
      let T = w + b;
      Xo(r4, c2, y2, u2, w, T), g = Math.max(x + b, g), f = Math.max(T, f);
    };
    if (X(p)) {
      let e2 = es(p, s);
      _(m, h, ts("default", e2));
    } else {
      let e2 = Ko(p, m, r3, c), t3 = e2.length;
      for (let n4 = 0; n4 < t3; n4++) {
        m = m, h = h;
        let r4 = e2[n4], i2 = es(r4, s);
        for (let e3 in m) _(m[e3], rs(h, e3), ts(e3, i2), n4, t3);
      }
    }
    u = d, d += g;
  }
  return s.forEach((e2, r4) => {
    for (let i2 in e2) {
      let a3 = e2[i2];
      a3.sort(Qo);
      let s2 = [], c2 = [], l2 = [];
      for (let e3 = 0; e3 < a3.length; e3++) {
        let { at: t3, value: n3, easing: r5 } = a3[e3];
        s2.push(n3), c2.push(Rs(0, f, t3)), l2.push(r5 || "easeOut");
      }
      c2[0] !== 0 && (c2.unshift(0), s2.unshift(s2[0]), l2.unshift(vp)), c2[c2.length - 1] !== 1 && (c2.push(1), s2.push(null)), o.has(r4) || o.set(r4, { keyframes: {}, transition: {} });
      let u2 = o.get(r4);
      u2.keyframes[i2] = s2;
      let { type: d2, ...p } = t2;
      u2.transition[i2] = { ...p, duration: f, ease: l2, times: c2, ...n2 };
    }
  }), o;
}
function es(e, t2) {
  return !t2.has(e) && t2.set(e, {}), t2.get(e);
}
function ts(e, t2) {
  return t2[e] || (t2[e] = []), t2[e];
}
function ns(e) {
  return Array.isArray(e) ? e : [e];
}
function rs(e, t2) {
  return e && e[t2] ? { ...e, ...e[t2] } : { ...e };
}
function is(e) {
  let t2 = { presenceContext: null, props: {}, visualState: { renderState: { transform: {}, transformOrigin: {}, style: {}, vars: {}, attrs: {} }, latestValues: {} } }, n2 = Pn(e) && !Un(e) ? new yd(t2) : new fd(t2);
  n2.mount(e), Ju.set(e, n2);
}
function as(e) {
  let t2 = new pd({ presenceContext: null, props: {}, visualState: { renderState: { output: {} }, latestValues: {} } });
  t2.mount(e), Ju.set(e, t2);
}
function os(e, t2) {
  return X(e) || typeof e == "number" || typeof e == "string" && !Go(t2);
}
function ss(e, t2, n2, r3) {
  let i = [];
  if (os(e, t2)) i.push(hi(e, Go(t2) && t2.default || t2, n2 && (n2.default || n2)));
  else {
    if (e == null) return i;
    let a2 = Ko(e, t2, r3), o = a2.length;
    for (let e2 = 0; e2 < o; e2++) {
      let r4 = a2[e2], s = r4 instanceof Element ? is : as;
      Ju.has(r4) || s(r4);
      let c = Ju.get(r4), l = { ...n2 };
      "delay" in l && typeof l.delay == "function" && (l.delay = l.delay(e2, o)), i.push(...pn(c, { ...t2, transition: l }, {}));
    }
  }
  return i;
}
function cs(e, t2, n2) {
  let r3 = [];
  return $o(e.map((e2) => {
    if (Array.isArray(e2) && typeof e2[0] == "function") {
      let t3 = e2[0], n3 = D(0);
      return n3.on("change", t3), e2.length === 1 ? [n3, [0, 1]] : e2.length === 2 ? [n3, [0, 1], e2[1]] : [n3, e2[1], e2[2]];
    }
    return e2;
  }), t2, n2, { spring: mt2 }).forEach(({ keyframes: e2, transition: t3 }, n3) => {
    r3.push(...ss(n3, e2, t3));
  }), r3;
}
function ls(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function us(e = {}) {
  let { scope: t2, reduceMotion: n2, skipAnimations: r3 } = e;
  function i(e2, i2, a2) {
    let o = [], s, c = {};
    if (n2 !== void 0 && (c.reduceMotion = n2), r3 !== void 0 && (c.skipAnimations = r3), ls(e2)) {
      let { onComplete: n3, ...r4 } = i2 || {};
      typeof n3 == "function" && (s = n3), o = cs(e2, { ...c, ...r4 }, t2);
    } else {
      let { onComplete: n3, ...r4 } = a2 || {};
      typeof n3 == "function" && (s = n3), o = ss(e2, i2, { ...c, ...r4 }, t2);
    }
    let l = new Kl(o);
    return s && l.finished.then(s), t2 && (t2.animations.push(l), l.finished.then(() => {
      Me2(t2.animations, l);
    })), l;
  }
  return i;
}
function ds() {
  let e = M(Wo);
  return Ms(e.mount, []), e;
}
function fs(e) {
  return typeof e == "object" && !!e && yf in e;
}
function ps(e) {
  if (fs(e)) return e[yf];
}
function ms() {
  return hs;
}
function hs(e) {
  Yd.current && (Yd.current.isUpdating = !1, Yd.current.blockUpdate(), e && e());
}
function gs() {
  return Ve(() => {
    let e = Yd.current;
    e && e.resetTree();
  }, []);
}
function _s(e, t2, { root: n2, margin: r3, amount: i = "some" } = {}) {
  let a2 = xn(e), o = /* @__PURE__ */ new WeakMap(), s = new IntersectionObserver((e2) => {
    e2.forEach((e3) => {
      let n3 = o.get(e3.target);
      if (e3.isIntersecting !== !!n3) if (e3.isIntersecting) {
        let n4 = t2(e3.target, e3);
        typeof n4 == "function" ? o.set(e3.target, n4) : s.unobserve(e3.target);
      } else typeof n3 == "function" && (n3(e3), o.delete(e3.target));
    });
  }, { root: n2, rootMargin: r3, threshold: typeof i == "number" ? i : wp[i] });
  return a2.forEach((e2) => s.observe(e2)), () => s.disconnect();
}
function vs(e, { root: t2, margin: n2, amount: r3, once: a2 = !1, initial: o = !1 } = {}) {
  let [s, l] = $e(o);
  return Ge(() => {
    if (!e.current || a2 && s) return;
    let i = () => (l(!0), a2 ? void 0 : () => l(!1)), o2 = { root: t2 && t2.current || void 0, margin: n2, amount: r3 };
    return _s(e.current, i, o2);
  }, [t2, e, n2, a2, r3]), s;
}
function ys() {
  let [e, t2] = ea(), n2 = ms(), r3 = Qe(-1);
  return Ge(() => {
    R.postRender(() => R.postRender(() => {
      t2 === r3.current && (P.instantAnimations = !1);
    }));
  }, [t2]), (i) => {
    n2(() => {
      P.instantAnimations = !0, e(), i(), r3.current = t2 + 1;
    });
  };
}
function bs(e, t2, n2, r3) {
  if (!r3) return e;
  let i = e.findIndex((e2) => e2.value === t2);
  if (i === -1) return e;
  let a2 = r3 > 0 ? 1 : -1, o = e[i + a2];
  if (!o) return e;
  let s = e[i], c = o.layout, l = q(c.min, c.max, 0.5);
  return a2 === 1 && s.layout.max + n2 > l || a2 === -1 && s.layout.min + n2 < l ? Ne(e, i, i + a2) : e;
}
function xs({ children: e, as: t2 = "ul", axis: n2 = "y", onReorder: r3, values: i, ...a2 }, o) {
  let s = M(() => Xf[t2]), u = [], d = Qe(!1), f = Qe(null), m = { axis: n2, groupRef: f, registerItem: (e2, t3) => {
    let r4 = u.findIndex((t4) => e2 === t4.value);
    r4 === -1 ? u.push({ value: e2, layout: t3[n2] }) : u[r4].layout = t3[n2], u.sort(Ss);
  }, updateOrder: (e2, t3, n3) => {
    if (d.current) return;
    let a3 = bs(u, e2, t3, n3);
    if (u !== a3) {
      d.current = !0;
      let e3 = [...i];
      for (let t4 = 0; t4 < a3.length; t4++) if (u[t4].value !== a3[t4].value) {
        let n4 = i.indexOf(u[t4].value), r4 = i.indexOf(a3[t4].value);
        n4 !== -1 && r4 !== -1 && ([e3[n4], e3[r4]] = [e3[r4], e3[n4]]);
        break;
      }
      r3(e3);
    }
  } };
  Ge(() => {
    d.current = !1;
  });
  let h = (e2) => {
    f.current = e2, typeof o == "function" ? o(e2) : o && (o.current = e2);
  }, g = { overflowAnchor: "none", ...a2.style };
  return mt(s, { ...a2, style: g, ref: h, ignoreStrict: !0, children: mt(Dp2.Provider, { value: m, children: e }) });
}
function Ss(e, t2) {
  return e.layout.min - t2.layout.min;
}
function Cs() {
  if (Pp) {
    let e = Ts(Pp, "y");
    e && (Np.delete(e), Mp.delete(e));
    let t2 = Ts(Pp, "x");
    t2 && t2 !== e && (Np.delete(t2), Mp.delete(t2)), Pp = null;
  }
}
function ws(e, t2) {
  let n2 = getComputedStyle(e), r3 = t2 === "x" ? n2.overflowX : n2.overflowY, i = e === document.body || e === document.documentElement;
  return jp.has(r3) || i;
}
function Ts(e, t2) {
  let n2 = e?.parentElement;
  for (; n2; ) {
    if (ws(n2, t2)) return n2;
    n2 = n2.parentElement;
  }
  return null;
}
function Es(e, t2, n2) {
  let r3 = t2.getBoundingClientRect(), i = n2 === "x" ? Math.max(0, r3.left) : Math.max(0, r3.top), a2 = n2 === "x" ? Math.min(r2.innerWidth, r3.right) : Math.min(r2.innerHeight, r3.bottom), o = e - i, s = a2 - e;
  if (o < kp) {
    let e2 = 1 - o / kp;
    return { amount: -Ap * e2 * e2, edge: "start" };
  } else if (s < kp) {
    let e2 = 1 - s / kp;
    return { amount: Ap * e2 * e2, edge: "end" };
  }
  return { amount: 0, edge: null };
}
function Ds(e, t2, n2, r3) {
  if (!e) return;
  Pp = e;
  let i = Ts(e, n2);
  if (!i) return;
  let { amount: a2, edge: o } = Es(t2 - (n2 === "x" ? r2.scrollX : r2.scrollY), i, n2);
  if (o === null) {
    Np.delete(i), Mp.delete(i);
    return;
  }
  let s = Np.get(i), c = i === document.body || i === document.documentElement;
  if (s !== o) {
    if (!(o === "start" && r3 < 0 || o === "end" && r3 > 0)) return;
    Np.set(i, o);
    let e2 = n2 === "x" ? i.scrollWidth - (c ? r2.innerWidth : i.clientWidth) : i.scrollHeight - (c ? r2.innerHeight : i.clientHeight);
    Mp.set(i, e2);
  }
  if (a2 > 0) {
    let e2 = Mp.get(i);
    if ((n2 === "x" ? c ? r2.scrollX : i.scrollLeft : c ? r2.scrollY : i.scrollTop) >= e2) return;
  }
  n2 === "x" ? c ? r2.scrollBy({ left: a2 }) : i.scrollLeft += a2 : c ? r2.scrollBy({ top: a2 }) : i.scrollTop += a2;
}
function Os(e, t2 = 0) {
  return X(e) ? e : jo(t2);
}
function ks({ children: e, style: t2 = {}, value: r3, as: i = "li", onDrag: a2, onDragEnd: o, layout: s = !0, ...c }, l) {
  let u = M(() => Xf[i]), d = He(Dp2), f = { x: Os(t2.x), y: Os(t2.y) }, m = Po([f.x, f.y], ([e2, t3]) => e2 || t3 ? 1 : "unset"), { axis: h, registerItem: g, updateOrder: _, groupRef: v } = d;
  return mt(u, { drag: h, ...c, dragSnapToOrigin: !0, style: { ...t2, x: f.x, y: f.y, zIndex: m }, layout: s, onDrag: (e2, t3) => {
    let { velocity: n2, point: i2 } = t3, o2 = f[h].get();
    _(r3, o2, n2[h]), Ds(v.current, i2[h], h, n2[h]), a2 && a2(e2, t3);
  }, onDragEnd: (e2, t3) => {
    Cs(), o && o(e2, t3);
  }, onLayoutMeasure: (e2) => {
    g(r3, e2);
  }, ref: l, ignoreStrict: !0, children: e });
}
var As, js, Ms, Ns, N, P, Ps, Fs, Is, F, Ls, Rs, zs, I, L, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ic, ac, oc, sc, cc, lc, R, z, B, uc, dc, V, fc, pc, mc, hc, gc, _c, vc, yc, bc, xc, Sc, Cc, wc, Tc, Ec, Dc, Oc, kc, H, U, W, Ac, jc, Mc, Nc, G, Pc, Fc, Ic, Lc, Rc, zc, Bc, Vc, Hc, K, q, Uc, Wc, Gc, Kc, qc, Jc, Yc, Xc, J, Zc, Qc, $c, el, tl, nl, rl, il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl, gl, _l, vl, yl, bl, xl, Y, Sl, Cl, wl, Tl, El, Dl, Ol, kl, Al, jl, Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Vl, Hl, Ul, Wl, Gl, Kl, ql, Jl, Yl, Xl, Zl, Ql, $l, eu, tu, nu, ru, iu, au, ou, X, su, cu, lu, uu, du, fu, pu, mu, hu, gu, _u, vu, yu, bu, xu, Su, Cu, wu, Tu, Eu, Du, Z, Ou, ku, Au, ju, Mu, Nu, Pu, Fu, Iu, Lu, Ru, zu, Bu, Vu, Hu, Uu, Wu, Gu, Ku, qu, Q, Ju, Yu, Xu, Zu, Qu, $u, ed, td, nd, rd, id, ad, od, sd, cd, ld, ud, dd, fd, pd, md, hd, gd, _d, vd, yd, bd, xd, Sd, Cd, wd, Td, Ed, Dd, Od, kd, Ad, jd, Md, Nd, Pd, Fd, Id, Ld, Rd, zd, Bd, Vd, Hd, Ud, Wd, Gd, Kd, qd, Jd, Yd, Xd, $, Zd, Qd, $d, ef, tf, nf, rf, af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, Df, Of, kf, Af, jf, Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf, qf, Jf, Yf, Xf, Zf, Qf, $f, ep, tp, np, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp2, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp2, Op, kp, Ap, jp, Mp, Np, Pp, Fp, Ip = t((() => {
  a(), Ae2(), rt(), gt(), As = je({}), js = r2 !== void 0, Ms = js ? Ye : Ge, Ns = je(null), N = (e, t2, n2) => n2 > t2 ? t2 : n2 < e ? e : n2, P = {}, Ps = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Fs = (e) => typeof e == "object" && !!e, Is = (e) => /^0[^.\s]+$/u.test(e), F = (e) => e, Ls = (...e) => e.reduce((e2, t2) => (n2) => t2(e2(n2))), Rs = (e, t2, n2) => {
    let r3 = t2 - e;
    return r3 ? (n2 - e) / r3 : 1;
  }, zs = class {
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      return je2(this.subscriptions, e), () => Me2(this.subscriptions, e);
    }
    notify(e, t2, n2) {
      let r3 = this.subscriptions.length;
      if (r3) if (r3 === 1) this.subscriptions[0](e, t2, n2);
      else for (let i = 0; i < r3; i++) {
        let r4 = this.subscriptions[i];
        r4 && r4(e, t2, n2);
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  }, I = (e) => e * 1e3, L = (e) => e / 1e3, Bs = (e, t2) => t2 ? 1e3 / t2 * e : 0, Vs = (e, t2, n2) => {
    let r3 = t2 - e;
    return ((n2 - e) % r3 + r3) % r3 + e;
  }, Hs = (e, t2, n2) => (((1 - 3 * n2 + 3 * t2) * e + (3 * n2 - 6 * t2)) * e + 3 * t2) * e, Us = 1e-7, Ws = 12, Gs = (e) => (t2) => t2 <= 0.5 ? e(2 * t2) / 2 : (2 - e(2 * (1 - t2))) / 2, Ks = (e) => (t2) => 1 - e(1 - t2), qs = Ie2(0.33, 1.53, 0.69, 0.99), Js = Ks(qs), Ys = Gs(Js), Xs = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Js(e) : 0.5 * (2 - 2 ** (-10 * (e - 1))), Zs = (e) => 1 - Math.sin(Math.acos(e)), Qs = Ks(Zs), $s = Gs(Zs), ec = Ie2(0.42, 0, 1, 1), tc = Ie2(0, 0, 0.58, 1), nc = Ie2(0.42, 0, 0.58, 1), rc = (e) => Array.isArray(e) && typeof e[0] != "number", ic = (e) => Array.isArray(e) && typeof e[0] == "number", ac = { linear: F, easeIn: ec, easeInOut: nc, easeOut: tc, circIn: Zs, circInOut: $s, circOut: Qs, backIn: Js, backInOut: Ys, backOut: qs, anticipate: Xs }, oc = (e) => typeof e == "string", sc = (e) => {
    if (ic(e)) {
      e.length;
      let [t2, n2, r3, i] = e;
      return Ie2(t2, n2, r3, i);
    } else if (oc(e)) return ac[e], "".concat(e), ac[e];
    return e;
  }, cc = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"], lc = 40, { schedule: R, cancel: z, state: B, steps: uc } = ze2(typeof requestAnimationFrame < "u" ? requestAnimationFrame : F, !0), V = { now: () => (dc === void 0 && V.set(B.isProcessing || P.useManualTiming ? B.timestamp : performance.now()), dc), set: (e) => {
    dc = e, queueMicrotask(Be);
  } }, fc = (e) => (t2) => typeof t2 == "string" && t2.startsWith(e), pc = fc("--"), mc = fc("var(--"), hc = (e) => mc(e) ? gc.test(e.split("/*")[0].trim()) : !1, gc = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, _c = { test: (e) => typeof e == "number", parse: parseFloat, transform: (e) => e }, vc = { ..._c, transform: (e) => N(0, 1, e) }, yc = { ..._c, default: 1 }, bc = (e) => Math.round(e * 1e5) / 1e5, xc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu, Sc = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Cc = (e, t2) => (n2) => !!(typeof n2 == "string" && Sc.test(n2) && n2.startsWith(e) || t2 && !He2(n2) && Object.prototype.hasOwnProperty.call(n2, t2)), wc = (e, t2, n2) => (r3) => {
    if (typeof r3 != "string") return r3;
    let [i, a2, o, s] = r3.match(xc);
    return { [e]: parseFloat(i), [t2]: parseFloat(a2), [n2]: parseFloat(o), alpha: s === void 0 ? 1 : parseFloat(s) };
  }, Tc = (e) => N(0, 255, e), Ec = { ..._c, transform: (e) => Math.round(Tc(e)) }, Dc = { test: Cc("rgb", "red"), parse: wc("red", "green", "blue"), transform: ({ red: e, green: t2, blue: n2, alpha: r3 = 1 }) => "rgba(" + Ec.transform(e) + ", " + Ec.transform(t2) + ", " + Ec.transform(n2) + ", " + bc(vc.transform(r3)) + ")" }, Oc = { test: Cc("#"), parse: Ue, transform: Dc.transform }, kc = (e) => ({ test: (t2) => typeof t2 == "string" && t2.endsWith(e) && t2.split(" ").length === 1, parse: parseFloat, transform: (t2) => "".concat(t2).concat(e) }), H = kc("deg"), U = kc("%"), W = kc("px"), Ac = kc("vh"), jc = kc("vw"), Mc = { ...U, parse: (e) => U.parse(e) / 100, transform: (e) => U.transform(e * 100) }, Nc = { test: Cc("hsl", "hue"), parse: wc("hue", "saturation", "lightness"), transform: ({ hue: e, saturation: t2, lightness: n2, alpha: r3 = 1 }) => "hsla(" + Math.round(e) + ", " + U.transform(bc(t2)) + ", " + U.transform(bc(n2)) + ", " + bc(vc.transform(r3)) + ")" }, G = { test: (e) => Dc.test(e) || Oc.test(e) || Nc.test(e), parse: (e) => Dc.test(e) ? Dc.parse(e) : Nc.test(e) ? Nc.parse(e) : Oc.parse(e), transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Dc.transform(e) : Nc.transform(e), getAnimatableNone: (e) => {
    let t2 = G.parse(e);
    return t2.alpha = 0, G.transform(t2);
  } }, Pc = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, Fc = "number", Ic = "color", Lc = "var", Rc = "var(", zc = "${}", Bc = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu, Vc = (e) => typeof e == "number" ? 0 : G.test(e) ? G.getAnimatableNone(e) : e, Hc = (e, t2) => typeof e == "number" ? t2?.trim().endsWith("/") ? e : 0 : Vc(e), K = { test: We2, parse: Ke2, createTransformer: Je2, getAnimatableNone: Ye2 }, q = (e, t2, n2) => e + (t2 - e) * n2, Uc = (e, t2, n2) => {
    let r3 = e * e, i = n2 * (t2 * t2 - r3) + r3;
    return i < 0 ? 0 : Math.sqrt(i);
  }, Wc = [Oc, Dc, Nc], Gc = (e) => Wc.find((t2) => t2.test(e)), Kc = (e, t2) => {
    let n2 = $e2(e), r3 = $e2(t2);
    if (!n2 || !r3) return Qe2(e, t2);
    let i = { ...n2 };
    return (e2) => (i.red = Uc(n2.red, r3.red, e2), i.green = Uc(n2.green, r3.green, e2), i.blue = Uc(n2.blue, r3.blue, e2), i.alpha = q(n2.alpha, r3.alpha, e2), Dc.transform(i));
  }, qc = /* @__PURE__ */ new Set(["none", "hidden"]), Jc = (e, t2) => {
    let n2 = K.createTransformer(t2), r3 = Ge2(e), i = Ge2(t2);
    return r3.indexes.var.length === i.indexes.var.length && r3.indexes.color.length === i.indexes.color.length && r3.indexes.number.length >= i.indexes.number.length ? qc.has(e) && !i.values.length || qc.has(t2) && !r3.values.length ? et2(e, t2) : Ls(rt2(at(r3, i), i.values), n2) : ("".concat(e).concat(t2), Qe2(e, t2));
  }, Yc = (e, t2, n2 = 10) => {
    let r3 = "", i = Math.max(Math.round(t2 / n2), 2);
    for (let t3 = 0; t3 < i; t3++) r3 += Math.round(e(t3 / (i - 1)) * 1e4) / 1e4 + ", ";
    return "linear(".concat(r3.substring(0, r3.length - 2), ")");
  }, Xc = 2e4, J = { stiffness: 100, damping: 10, mass: 1, velocity: 0, duration: 800, bounce: 0.3, visualDuration: 0.3, restSpeed: { granular: 0.01, default: 2 }, restDelta: { granular: 5e-3, default: 0.5 }, minDuration: 0.01, maxDuration: 10, minDamping: 0.05, maxDamping: 1 }, Zc = 12, Qc = 1e-3, $c = ["duration", "bounce"], el = ["stiffness", "damping", "mass"], mt2.applyToOptions = (e) => {
    let t2 = ct(e, 100, mt2);
    return e.ease = t2.ease, e.duration = I(t2.duration), e.type = "keyframes", e;
  }, tl = 5, nl = (e) => e !== null, rl = (e) => {
    let t2 = ({ timestamp: t3 }) => e(t3);
    return { start: (e2 = !0) => R.update(t2, e2), stop: () => z(t2), now: () => B.isProcessing ? B.timestamp : V.now() };
  }, il = { decay: gt2, inertia: gt2, tween: Ct, keyframes: Ct, spring: mt2 }, al = class {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((e) => {
        this.resolve = e;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(e, t2) {
      return this.finished.then(e, t2);
    }
  }, ol = (e) => e / 100, sl = class extends al {
    constructor(e) {
      super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = { done: !1, value: void 0 }, this.stop = () => {
        let { motionValue: e2 } = this.options;
        e2 && e2.updatedAt !== V.now() && this.tick(V.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
    }
    initAnimation() {
      let { options: e } = this;
      Tt(e);
      let { type: t2 = Ct, repeat: n2 = 0, repeatDelay: r3 = 0, repeatType: i, velocity: a2 = 0 } = e, { keyframes: o } = e, s = t2 || Ct;
      s !== Ct && typeof o[0] != "number" && (this.mixKeyframes = Ls(ol, ot(o[0], o[1])), o = [0, 100]);
      let c = s({ ...e, keyframes: o });
      i === "mirror" && (this.mirroredGenerator = s({ ...e, keyframes: [...o].reverse(), velocity: -a2 })), c.calculatedDuration === null && (c.calculatedDuration = st(c));
      let { calculatedDuration: l } = c;
      this.calculatedDuration = l, this.resolvedDuration = l + r3, this.totalDuration = this.resolvedDuration * (n2 + 1) - r3, this.generator = c;
    }
    updateTime(e) {
      let t2 = Math.round(e - this.startTime) * this.playbackSpeed;
      this.holdTime === null ? this.currentTime = t2 : this.currentTime = this.holdTime;
    }
    tick(e, t2 = !1) {
      let { generator: n2, totalDuration: r3, mixKeyframes: i, mirroredGenerator: a2, resolvedDuration: o, calculatedDuration: s } = this;
      if (this.startTime === null) return n2.next(0);
      let { delay: c = 0, keyframes: l, repeat: u, repeatType: d, repeatDelay: f, type: p, onUpdate: m, finalKeyframe: h } = this.options;
      this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r3 / this.speed, this.startTime)), t2 ? this.currentTime = e : this.updateTime(e);
      let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1), _ = this.playbackSpeed >= 0 ? g < 0 : g > r3;
      this.currentTime = Math.max(g, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r3);
      let v = this.currentTime, y2 = n2;
      if (u) {
        let e2 = Math.min(this.currentTime, r3) / o, t3 = Math.floor(e2), n3 = e2 % 1;
        !n3 && e2 >= 1 && (n3 = 1), n3 === 1 && t3--, t3 = Math.min(t3, u + 1), t3 % 2 && (d === "reverse" ? (n3 = 1 - n3, f && (n3 -= f / o)) : d === "mirror" && (y2 = a2)), v = N(0, 1, n3) * o;
      }
      let b;
      _ ? (this.delayState.value = l[0], b = this.delayState) : b = y2.next(v), i && !_ && (b.value = i(b.value));
      let { done: x } = b;
      !_ && s !== null && (x = this.playbackSpeed >= 0 ? this.currentTime >= r3 : this.currentTime <= 0);
      let S = this.holdTime === null && (this.state === "finished" || this.state === "running" && x);
      return S && p !== gt2 && (b.value = wt(l, this.options, h, this.speed)), m && m(b.value), S && this.finish(), b;
    }
    then(e, t2) {
      return this.finished.then(e, t2);
    }
    get duration() {
      return L(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + L(e);
    }
    get time() {
      return L(this.currentTime);
    }
    set time(e) {
      e = I(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
    }
    getGeneratorVelocity() {
      let e = this.currentTime;
      if (e <= 0) return this.options.velocity || 0;
      if (this.generator.velocity) return this.generator.velocity(e);
      let t2 = this.generator.next(e).value;
      return ht2((e2) => this.generator.next(e2).value, e, t2);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t2 = this.playbackSpeed !== e;
      t2 && this.driver && this.updateTime(V.now()), this.playbackSpeed = e, t2 && this.driver && (this.time = L(this.currentTime));
    }
    play() {
      if (this.isStopped) return;
      let { driver: e = rl, startTime: t2 } = this.options;
      this.driver ||= e((e2) => this.tick(e2)), this.options.onPlay?.();
      let n2 = this.driver.now();
      this.state === "finished" ? (this.updateFinished(), this.startTime = n2) : this.holdTime === null ? this.startTime ||= t2 ?? n2 : this.startTime = n2 - this.holdTime, this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
    }
    pause() {
      this.state = "paused", this.updateTime(V.now()), this.holdTime = this.currentTime;
    }
    complete() {
      this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
    }
    finish() {
      this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
    }
    cancel() {
      this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
    }
    teardown() {
      this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), void 0);
    }
    sample(e) {
      return this.startTime = 0, this.tick(e, !0);
    }
    attachTimeline(e) {
      return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
    }
  }, cl = (e) => e * 180 / Math.PI, ll = (e) => dl(cl(Math.atan2(e[1], e[0]))), ul = { x: 4, y: 5, translateX: 4, translateY: 5, scaleX: 0, scaleY: 3, scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2, rotate: ll, rotateZ: ll, skewX: (e) => cl(Math.atan(e[1])), skewY: (e) => cl(Math.atan(e[2])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2 }, dl = (e) => (e %= 360, e < 0 && (e += 360), e), fl = ll, pl = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), ml = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), hl = { x: 12, y: 13, z: 14, translateX: 12, translateY: 13, translateZ: 14, scaleX: pl, scaleY: ml, scale: (e) => (pl(e) + ml(e)) / 2, rotateX: (e) => dl(cl(Math.atan2(e[6], e[5]))), rotateY: (e) => dl(cl(Math.atan2(-e[2], e[0]))), rotateZ: fl, rotate: fl, skewX: (e) => cl(Math.atan(e[4])), skewY: (e) => cl(Math.atan(e[1])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2 }, gl = (e, t2) => {
    let { transform: n2 = "none" } = getComputedStyle(e);
    return kt(n2, t2);
  }, _l = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], vl = /* @__PURE__ */ new Set([..._l, "pathRotation"]), yl = (e) => e === _c || e === W, bl = /* @__PURE__ */ new Set(["x", "y", "z"]), xl = _l.filter((e) => !bl.has(e)), Y = { width: ({ x: e }, { paddingLeft: t2 = "0", paddingRight: n2 = "0", boxSizing: r3 }) => {
    let i = e.max - e.min;
    return r3 === "border-box" ? i : i - parseFloat(t2) - parseFloat(n2);
  }, height: ({ y: e }, { paddingTop: t2 = "0", paddingBottom: n2 = "0", boxSizing: r3 }) => {
    let i = e.max - e.min;
    return r3 === "border-box" ? i : i - parseFloat(t2) - parseFloat(n2);
  }, top: (e, { top: t2 }) => parseFloat(t2), left: (e, { left: t2 }) => parseFloat(t2), bottom: ({ y: e }, { top: t2 }) => parseFloat(t2) + (e.max - e.min), right: ({ x: e }, { left: t2 }) => parseFloat(t2) + (e.max - e.min), x: (e, { transform: t2 }) => kt(t2, "x"), y: (e, { transform: t2 }) => kt(t2, "y") }, Y.translateX = Y.x, Y.translateY = Y.y, Sl = /* @__PURE__ */ new Set(), Cl = !1, wl = !1, Tl = !1, El = class {
    constructor(e, t2, n2, r3, i, a2 = !1) {
      this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t2, this.name = n2, this.motionValue = r3, this.element = i, this.isAsync = a2;
    }
    scheduleResolve() {
      this.state = "scheduled", this.isAsync ? (Sl.add(this), Cl || (Cl = !0, R.read(Nt), R.resolveKeyframes(Mt))) : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, name: t2, element: n2, motionValue: r3 } = this;
      if (e[0] === null) {
        let i = r3?.get(), a2 = e[e.length - 1];
        if (i !== void 0) e[0] = i;
        else if (n2 && t2) {
          let r4 = n2.readValue(t2, a2);
          r4 != null && (e[0] = r4);
        }
        e[0] === void 0 && (e[0] = a2), r3 && i === void 0 && r3.set(e[0]);
      }
      Dt(e);
    }
    setFinalKeyframe() {
    }
    measureInitialState() {
    }
    renderEndStyles() {
    }
    measureEndState() {
    }
    complete(e = !1) {
      this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Sl.delete(this);
    }
    cancel() {
      this.state === "scheduled" && (Sl.delete(this), this.state = "pending");
    }
    resume() {
      this.state === "pending" && this.scheduleResolve();
    }
  }, Dl = (e) => e.startsWith("--"), Ol = {}, kl = It(() => r2.ScrollTimeline !== void 0, "scrollTimeline"), Al = It(() => r2.ViewTimeline !== void 0, "viewTimeline"), jl = It(() => {
    try {
      document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"), Ml = ([e, t2, n2, r3]) => "cubic-bezier(".concat(e, ", ").concat(t2, ", ").concat(n2, ", ").concat(r3, ")"), Nl = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: Ml([0, 0.65, 0.55, 1]), circOut: Ml([0.55, 0, 1, 0.45]), backIn: Ml([0.31, 0.01, 0.66, -0.59]), backOut: Ml([0.33, 1.53, 0.69, 0.99]) }, Pl = class extends al {
    constructor(e) {
      if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
      let { element: t2, name: n2, keyframes: r3, pseudoElement: i, allowFlatten: a2 = !1, finalKeyframe: o, onComplete: s } = e;
      this.isPseudoElement = !!i, this.allowFlatten = a2, this.options = e, e.type;
      let c = Bt(e);
      this.animation = Rt(t2, n2, r3, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
        if (this.finishedTime = this.time, !i) {
          let e2 = wt(r3, this.options, o, this.speed);
          this.updateMotionValue && this.updateMotionValue(e2), Ft(t2, n2, e2), this.animation.cancel();
        }
        s?.(), this.notifyFinished();
      };
    }
    play() {
      this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {
      }
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      let { state: e } = this;
      e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      let e = this.options?.element;
      !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
    }
    get duration() {
      let e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return L(Number(e));
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + L(e);
    }
    get time() {
      return L(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      let t2 = this.finishedTime !== null;
      this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = I(e), t2 && this.animation.pause();
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
    }
    get state() {
      return this.finishedTime === null ? this.animation.playState : "finished";
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({ timeline: e, rangeStart: t2, rangeEnd: n2, observe: r3 }) {
      return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && kl() ? (this.animation.timeline = e, t2 && (this.animation.rangeStart = t2), n2 && (this.animation.rangeEnd = n2), F) : r3(this);
    }
  }, Fl = { anticipate: Xs, backInOut: Ys, circInOut: $s }, Il = 10, Ll = class extends Pl {
    constructor(e) {
      Ht(e), Tt(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
    }
    updateMotionValue(e) {
      let { motionValue: t2, onUpdate: n2, onComplete: r3, element: i, ...a2 } = this.options;
      if (!t2) return;
      if (e !== void 0) {
        t2.set(e);
        return;
      }
      let o = new sl({ ...a2, autoplay: !1 }), s = Math.max(Il, V.now() - this.startTime), c = N(0, Il, s - Il), l = o.sample(s).value, { name: u } = this.options;
      i && u && Ft(i, u, l), t2.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c), o.stop();
    }
  }, Rl = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform"]), zl = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, Bl = /* @__PURE__ */ new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), Vl = Pe(() => Object.hasOwnProperty.call(Element.prototype, "animate")), Hl = (e, t2) => t2 !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (K.test(e) || e === "0") && !e.startsWith("url(")), Ul = 40, Wl = class extends al {
    constructor({ autoplay: e = !0, delay: t2 = 0, type: n2 = "keyframes", repeat: r3 = 0, repeatDelay: i = 0, repeatType: a2 = "loop", keyframes: o, name: s, motionValue: c, element: l, ...u }) {
      super(), this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
      }, this.createdAt = V.now();
      let d = { autoplay: e, delay: t2, type: n2, repeat: r3, repeatDelay: i, repeatType: a2, name: s, motionValue: c, element: l, ...u }, f = l?.KeyframeResolver || El;
      this.keyframeResolver = new f(o, (e2, t3, n3) => this.onKeyframesResolved(e2, t3, d, !n3), s, c, l), this.keyframeResolver?.scheduleResolve();
    }
    onKeyframesResolved(e, t2, n2, r3) {
      this.keyframeResolver = void 0;
      let { name: i, type: a2, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n2;
      this.resolvedAt = V.now();
      let u = !0;
      qt(e, i, a2, o) || (u = !1, (P.instantAnimations || !s) && l?.(wt(e, n2, t2)), e[0] = e[e.length - 1], Ut(n2), n2.repeat = 0);
      let d = { startTime: r3 ? this.resolvedAt && this.resolvedAt - this.createdAt > Ul ? this.resolvedAt : this.createdAt : void 0, finalKeyframe: t2, ...n2, keyframes: e }, f = u && !c && Gt(d), p = d.motionValue?.owner?.current, m;
      if (f) try {
        m = new Ll({ ...d, element: p });
      } catch {
        m = new sl(d);
      }
      else m = new sl(d);
      m.finished.then(() => {
        this.notifyFinished();
      }).catch(F), this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), void 0), this._animation = m;
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(e, t2) {
      return this.finished.finally(e).then(() => {
      });
    }
    get animation() {
      return this._animation || (this.keyframeResolver?.resume(), Pt()), this._animation;
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
    }
  }, Gl = class {
    constructor(e) {
      this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
    }
    get finished() {
      return Promise.all(this.animations.map((e) => e.finished));
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t2) {
      for (let n2 = 0; n2 < this.animations.length; n2++) this.animations[n2][e] = t2;
    }
    attachTimeline(e) {
      let t2 = this.animations.map((t3) => t3.attachTimeline(e));
      return () => {
        t2.forEach((e2, t3) => {
          e2 && e2(), this.animations[t3].stop();
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(e) {
      this.setAll("time", e);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(e) {
      this.setAll("speed", e);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return Jt(this.animations, "duration");
    }
    get iterationDuration() {
      return Jt(this.animations, "iterationDuration");
    }
    runAll(e) {
      this.animations.forEach((t2) => t2[e]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  }, Kl = class extends Gl {
    then(e, t2) {
      return this.finished.finally(e).then(() => {
      });
    }
  }, ql = 30, Jl = (e) => !isNaN(parseFloat(e)), Yl = { current: void 0 }, Xl = class {
    constructor(e, t2 = {}) {
      this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e2) => {
        let t3 = V.now();
        if (this.updatedAt !== t3 && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e2), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (let e3 of this.dependents) e3.dirty();
      }, this.hasAnimated = !1, this.setCurrent(e), this.owner = t2.owner;
    }
    setCurrent(e) {
      this.current = e, this.updatedAt = V.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Jl(this.current));
    }
    setPrevFrameValue(e = this.current) {
      this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
    }
    onChange(e) {
      return this.on("change", e);
    }
    on(e, t2) {
      this.events[e] || (this.events[e] = new zs());
      let n2 = this.events[e].add(t2);
      return e === "change" ? () => {
        n2(), R.read(() => {
          this.events.change.getSize() || this.stop();
        });
      } : n2;
    }
    clearListeners() {
      for (let e in this.events) this.events[e].clear();
    }
    attach(e, t2) {
      this.passiveEffect = e, this.stopPassiveEffect = t2;
    }
    set(e) {
      this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
    }
    setWithVelocity(e, t2, n2) {
      this.set(t2), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n2;
    }
    jump(e, t2 = !0) {
      this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t2 && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      this.events.change?.notify(this.current);
    }
    addDependent(e) {
      this.dependents ||= /* @__PURE__ */ new Set(), this.dependents.add(e);
    }
    removeDependent(e) {
      this.dependents && this.dependents.delete(e);
    }
    get() {
      return Yl.current && Yl.current.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = V.now();
      if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > ql) return 0;
      let t2 = Math.min(this.updatedAt - this.prevUpdatedAt, ql);
      return Bs(parseFloat(this.current) - parseFloat(this.prevFrameValue), t2);
    }
    start(e) {
      return this.stop(), new Promise((t2) => {
        this.hasAnimated = !0, this.animation = e(t2), this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
      });
    }
    stop() {
      this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
  }, Zl = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, Ql = (e) => ({ type: "spring", stiffness: 550, damping: e === 0 ? 2 * Math.sqrt(550) : 30, restSpeed: 10 }), $l = { type: "keyframes", duration: 0.8 }, eu = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, tu = (e, { keyframes: t2 }) => t2.length > 2 ? $l : vl.has(e) ? e.startsWith("scale") ? Ql(t2[1]) : Zl : eu, nu = /* @__PURE__ */ new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]), ru = (e, t2, n2, r3 = {}, i, a2) => (o) => {
    let s = Zt(r3, e) || {}, c = s.delay || r3.delay || 0, { elapsed: l = 0 } = r3;
    l -= I(c);
    let u = { keyframes: Array.isArray(n2) ? n2 : [null, n2], ease: "easeOut", velocity: t2.getVelocity(), ...s, delay: -l, onUpdate: (e2) => {
      t2.set(e2), s.onUpdate && s.onUpdate(e2);
    }, onComplete: () => {
      o(), s.onComplete && s.onComplete();
    }, name: e, motionValue: t2, element: a2 ? void 0 : i };
    Qt(s) || Object.assign(u, tu(e, u)), u.duration &&= I(u.duration), u.repeatDelay &&= I(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
    let d = !1;
    if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Ut(u), u.delay === 0 && (d = !0)), (P.instantAnimations || P.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, Ut(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a2 && t2.get() !== void 0) {
      let e2 = wt(u.keyframes, s);
      if (e2 !== void 0) {
        R.update(() => {
          u.onUpdate(e2), u.onComplete();
        });
        return;
      }
    }
    return s.isSync ? new sl(u) : new Wl(u);
  }, iu = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u, au = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ..._l]), ou = (e) => Array.isArray(e), X = (e) => !!(e && e.getVelocity), su = "framerAppearId", cu = "data-" + un(su), lu = (e) => (t2) => t2.test(e), uu = [_c, W, U, H, jc, Ac, { test: (e) => e === "auto", parse: (e) => e }], du = (e) => uu.find(lu(e)), fu = { rotate: H, pathRotation: H, rotateX: H, rotateY: H, rotateZ: H, scale: yc, scaleX: yc, scaleY: yc, scaleZ: yc, skew: H, skewX: H, skewY: H, distance: W, translateX: W, translateY: W, translateZ: W, x: W, y: W, z: W, perspective: W, transformPerspective: W, opacity: vc, originX: Mc, originY: Mc, originZ: W }, pu = { ..._c, transform: Math.round }, mu = { borderWidth: W, borderTopWidth: W, borderRightWidth: W, borderBottomWidth: W, borderLeftWidth: W, borderRadius: W, borderTopLeftRadius: W, borderTopRightRadius: W, borderBottomRightRadius: W, borderBottomLeftRadius: W, width: W, maxWidth: W, height: W, maxHeight: W, top: W, right: W, bottom: W, left: W, inset: W, insetBlock: W, insetBlockStart: W, insetBlockEnd: W, insetInline: W, insetInlineStart: W, insetInlineEnd: W, padding: W, paddingTop: W, paddingRight: W, paddingBottom: W, paddingLeft: W, paddingBlock: W, paddingBlockStart: W, paddingBlockEnd: W, paddingInline: W, paddingInlineStart: W, paddingInlineEnd: W, margin: W, marginTop: W, marginRight: W, marginBottom: W, marginLeft: W, marginBlock: W, marginBlockStart: W, marginBlockEnd: W, marginInline: W, marginInlineStart: W, marginInlineEnd: W, fontSize: W, backgroundPositionX: W, backgroundPositionY: W, ...fu, zIndex: pu, fillOpacity: vc, strokeOpacity: vc, numOctaves: pu }, hu = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]), gu = /\b([a-z-]*)\(.*?\)/gu, _u = { ...K, getAnimatableNone: (e) => {
    let t2 = e.match(gu);
    return t2 ? t2.map(_n).join(" ") : e;
  } }, vu = { ...K, getAnimatableNone: (e) => {
    let t2 = K.parse(e);
    return K.createTransformer(e)(t2.map((e2) => typeof e2 == "number" ? 0 : typeof e2 == "object" ? { ...e2, alpha: 1 } : e2));
  } }, yu = { ...mu, color: G, backgroundColor: G, outlineColor: G, fill: G, stroke: G, borderColor: G, borderTopColor: G, borderRightColor: G, borderBottomColor: G, borderLeftColor: G, filter: _u, WebkitFilter: _u, mask: vu, WebkitMask: vu }, bu = (e) => yu[e], xu = /* @__PURE__ */ new Set([_u, vu]), Su = /* @__PURE__ */ new Set(["auto", "none", "0"]), Cu = class extends El {
    constructor(e, t2, n2, r3, i) {
      super(e, t2, n2, r3, i, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, element: t2, name: n2 } = this;
      if (!t2 || !t2.current) return;
      super.readKeyframes();
      for (let n3 = 0; n3 < e.length; n3++) {
        let r4 = e[n3];
        if (typeof r4 == "string" && (r4 = r4.trim(), hc(r4))) {
          let i2 = en(r4, t2.current);
          i2 !== void 0 && (e[n3] = i2), n3 === e.length - 1 && (this.finalKeyframe = r4);
        }
      }
      if (this.resolveNoneKeyframes(), !au.has(n2) || e.length !== 2) return;
      let [r3, i] = e, a2 = du(r3), o = du(i);
      if (Ve2(r3) !== Ve2(i) && Y[n2]) {
        this.needsMeasurement = !0;
        return;
      }
      if (a2 !== o) if (yl(a2) && yl(o)) for (let t3 = 0; t3 < e.length; t3++) {
        let n3 = e[t3];
        typeof n3 == "string" && (e[t3] = parseFloat(n3));
      }
      else Y[n2] && (this.needsMeasurement = !0);
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: e, name: t2 } = this, n2 = [];
      for (let t3 = 0; t3 < e.length; t3++) (e[t3] === null || yn(e[t3])) && n2.push(t3);
      n2.length && bn(e, n2, t2);
    }
    measureInitialState() {
      let { element: e, unresolvedKeyframes: t2, name: n2 } = this;
      if (!e || !e.current) return;
      n2 === "height" && (this.suspendedScrollY = r2.pageYOffset), this.measuredOrigin = Y[n2](e.measureViewportBox(), r2.getComputedStyle(e.current)), t2[0] = this.measuredOrigin;
      let r3 = t2[t2.length - 1];
      r3 !== void 0 && e.getValue(n2, r3).jump(r3, !1);
    }
    measureEndState() {
      let { element: e, name: t2, unresolvedKeyframes: n2 } = this;
      if (!e || !e.current) return;
      let r3 = e.getValue(t2);
      r3 && r3.jump(this.measuredOrigin, !1);
      let i = n2.length - 1, a2 = n2[i];
      n2[i] = Y[t2](e.measureViewportBox(), r2.getComputedStyle(e.current)), a2 !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a2), this.removedTransforms?.length && this.removedTransforms.forEach(([t3, n3]) => {
        e.getValue(t3).set(n3);
      }), this.resolveNoneKeyframes();
    }
  }, wu = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"], [...wu], Tu = (e, t2) => t2 && typeof e == "number" ? t2.transform(e) : e, { schedule: Eu, cancel: Du } = ze2(queueMicrotask, !1), Z = { x: !1, y: !1 }, Ou = (e, t2) => t2 ? e === t2 || Ou(e, t2.parentElement) : !1, ku = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Au = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]), ju = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]), Mu = /* @__PURE__ */ new WeakSet(), Nu = (e, t2) => {
    let n2 = e.currentTarget;
    if (!n2) return;
    let r3 = An(() => {
      if (Mu.has(n2)) return;
      jn(n2, "down");
      let e2 = An(() => {
        jn(n2, "up");
      });
      n2.addEventListener("keyup", e2, t2), n2.addEventListener("blur", () => jn(n2, "cancel"), t2);
    });
    n2.addEventListener("keydown", r3, t2), n2.addEventListener("blur", () => n2.removeEventListener("keydown", r3), t2);
  }, Pu = /* @__PURE__ */ new WeakSet(), Fu = /* @__PURE__ */ new WeakMap(), Lu = (e, t2, n2) => (r3, i) => i && i[0] ? i[0][e + "Size"] : Pn(r3) && "getBBox" in r3 ? r3.getBBox()[t2] : r3[n2], Ru = Lu("inline", "width", "offsetWidth"), zu = Lu("block", "height", "offsetHeight"), Bu = /* @__PURE__ */ new Set(), Hu = { value: null, addProjectionMetrics: null }, Uu = [...uu, G, K], Wu = (e) => Uu.find(lu(e)), Gu = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), Ku = () => ({ x: Gu(), y: Gu() }), qu = () => ({ min: 0, max: 0 }), Q = () => ({ x: qu(), y: qu() }), Ju = /* @__PURE__ */ new WeakMap(), Yu = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], Xu = ["initial", ...Yu], Zu = { current: null }, Qu = { current: !1 }, $u = r2 !== void 0, ed = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"], td = {}, nd = class {
    scrapeMotionValuesFromProps(e, t2, n2) {
      return {};
    }
    constructor({ parent: e, props: t2, presenceContext: n2, reducedMotionConfig: r3, skipAnimations: i, blockInitialAnimation: a2, visualState: o }, s = {}) {
      this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = El, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
        let e2 = V.now();
        this.renderScheduledAt < e2 && (this.renderScheduledAt = e2, R.render(this.render, !1, !0));
      };
      let { latestValues: c, renderState: l } = o;
      this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t2.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t2, this.presenceContext = n2, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r3, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a2, this.isControllingVariants = er(t2), this.isVariantNode = tr(t2), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
      let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t2, {}, this);
      for (let e2 in d) {
        let t3 = d[e2];
        c[e2] !== void 0 && X(t3) && t3.set(c[e2]);
      }
    }
    mount(e) {
      if (this.hasBeenMounted) for (let e2 in this.initialValues) this.values.get(e2)?.jump(this.initialValues[e2]), this.latestValues[e2] = this.initialValues[e2];
      this.current = e, Ju.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e2, t2) => this.bindToMotionValue(t2, e2)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Qu.current || rr(), this.shouldReduceMotion = Zu.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
    }
    unmount() {
      this.projection && this.projection.unmount(), z(this.notifyUpdate), z(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
      for (let e in this.events) this.events[e].clear();
      for (let e in this.features) {
        let t2 = this.features[e];
        t2 && (t2.unmount(), t2.isMounted = !1);
      }
      this.current = null;
    }
    addChild(e) {
      this.children.add(e), this.enteringChildren ??= /* @__PURE__ */ new Set(), this.enteringChildren.add(e);
    }
    removeChild(e) {
      this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
    }
    bindToMotionValue(e, t2) {
      if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), t2.accelerate && Rl.has(e) && this.current instanceof HTMLElement) {
        let { factory: n3, keyframes: r4, times: i2, ease: a2, duration: o } = t2.accelerate, s = new Pl({ element: this.current, name: e, keyframes: r4, times: i2, ease: a2, duration: I(o) }), c = n3(s);
        this.valueSubscriptions.set(e, () => {
          c(), s.cancel();
        });
        return;
      }
      let n2 = vl.has(e);
      n2 && this.onBindTransform && this.onBindTransform();
      let r3 = t2.on("change", (t3) => {
        this.latestValues[e] = t3, this.props.onUpdate && R.preRender(this.notifyUpdate), n2 && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
      }), i;
      r2 !== void 0 && r2.MotionCheckAppearSync && (i = r2.MotionCheckAppearSync(this, e, t2)), this.valueSubscriptions.set(e, () => {
        r3(), i && i();
      });
    }
    sortNodePosition(e) {
      return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = "animation";
      for (e in td) {
        let t2 = td[e];
        if (!t2) continue;
        let { isEnabled: n2, Feature: r3 } = t2;
        if (!this.features[e] && r3 && n2(this.props) && (this.features[e] = new r3(this)), this.features[e]) {
          let t3 = this.features[e];
          t3.isMounted ? t3.update() : (t3.mount(), t3.isMounted = !0);
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Q();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t2) {
      this.latestValues[e] = t2;
    }
    update(e, t2) {
      (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t2;
      for (let t3 = 0; t3 < ed.length; t3++) {
        let n2 = ed[t3];
        this.propEventSubscriptions[n2] && (this.propEventSubscriptions[n2](), delete this.propEventSubscriptions[n2]);
        let r3 = e["on" + n2];
        r3 && (this.propEventSubscriptions[n2] = this.on(n2, r3));
      }
      this.prevMotionValues = nr(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
    }
    addVariantChild(e) {
      let t2 = this.getClosestVariantNode();
      if (t2) return t2.variantChildren && t2.variantChildren.add(e), () => t2.variantChildren.delete(e);
    }
    addValue(e, t2) {
      let n2 = this.values.get(e);
      t2 !== n2 && (n2 && this.removeValue(e), this.bindToMotionValue(e, t2), this.values.set(e, t2), this.latestValues[e] = t2.get());
    }
    removeValue(e) {
      this.values.delete(e);
      let t2 = this.valueSubscriptions.get(e);
      t2 && (t2(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t2) {
      if (this.props.values && this.props.values[e]) return this.props.values[e];
      let n2 = this.values.get(e);
      return n2 === void 0 && t2 !== void 0 && (n2 = D(t2 === null ? void 0 : t2, { owner: this }), this.addValue(e, n2)), n2;
    }
    readValue(e, t2) {
      let n2 = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
      return n2 != null && (typeof n2 == "string" && (Ps(n2) || Is(n2)) ? n2 = parseFloat(n2) : !Wu(n2) && K.test(t2) && (n2 = vn(e, t2)), this.setBaseTarget(e, X(n2) ? n2.get() : n2)), X(n2) ? n2.get() : n2;
    }
    setBaseTarget(e, t2) {
      this.baseTarget[e] = t2;
    }
    getBaseTarget(e) {
      let { initial: t2 } = this.props, n2;
      if (typeof t2 == "string" || typeof t2 == "object") {
        let r4 = nn(this.props, t2, this.presenceContext?.custom);
        r4 && (n2 = r4[e]);
      }
      if (t2 && n2 !== void 0) return n2;
      let r3 = this.getBaseTargetFromProps(this.props, e);
      return r3 !== void 0 && !X(r3) ? r3 : this.initialValues[e] !== void 0 && n2 === void 0 ? void 0 : this.baseTarget[e];
    }
    on(e, t2) {
      return this.events[e] || (this.events[e] = new zs()), this.events[e].add(t2);
    }
    notify(e, ...t2) {
      this.events[e] && this.events[e].notify(...t2);
    }
    scheduleRenderMicrotask() {
      Eu.render(this.render);
    }
  }, rd = class extends nd {
    constructor() {
      super(...arguments), this.KeyframeResolver = Cu;
    }
    sortInstanceNodePosition(e, t2) {
      return e.compareDocumentPosition(t2) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t2) {
      let n2 = e.style;
      return n2 ? n2[t2] : void 0;
    }
    removeValueFromRenderState(e, { vars: t2, style: n2 }) {
      delete t2[e], delete n2[e];
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      let { children: e } = this.props;
      X(e) && (this.childSubscription = e.on("change", (e2) => {
        this.current && (this.current.textContent = "".concat(e2));
      }));
    }
  }, id = class {
    constructor(e) {
      this.isMounted = !1, this.node = e;
    }
    update() {
    }
  }, ad = 0.999999999999, od = 1.0000000000001, sd = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, cd = _l.length, ld = { correct: (e, t2) => {
    if (!t2.target) return e;
    if (typeof e == "string") if (W.test(e)) e = parseFloat(e);
    else return e;
    return "".concat(Dr(e, t2.target.x), "% ").concat(Dr(e, t2.target.y), "%");
  } }, ud = { correct: (e, { treeScale: t2, projectionDelta: n2 }) => {
    let r3 = e, i = K.parse(e);
    if (i.length > 5) return r3;
    let a2 = K.createTransformer(e), o = typeof i[0] == "number" ? 0 : 1, s = n2.x.scale * t2.x, c = n2.y.scale * t2.y;
    i[0 + o] /= s, i[1 + o] /= c;
    let l = q(s, c, 0.5);
    return typeof i[2 + o] == "number" && (i[2 + o] /= l), typeof i[3 + o] == "number" && (i[3 + o] /= l), a2(i);
  } }, dd = { borderRadius: { ...ld, applyTo: [...wu] }, borderTopLeftRadius: ld, borderTopRightRadius: ld, borderBottomLeftRadius: ld, borderBottomRightRadius: ld, boxShadow: ud }, fd = class extends rd {
    constructor() {
      super(...arguments), this.type = "html", this.renderInstance = Er;
    }
    readValueFromInstance(e, t2) {
      if (vl.has(t2)) return this.projection?.isProjecting ? Ot(t2) : gl(e, t2);
      {
        let n2 = jr(e), r3 = (pc(t2) ? n2.getPropertyValue(t2) : n2[t2]) || 0;
        return typeof r3 == "string" ? r3.trim() : r3;
      }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t2 }) {
      return Sr(e, t2);
    }
    build(e, t2, n2) {
      Tr(e, t2, n2.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t2, n2) {
      return Ar(e, t2, n2);
    }
  }, pd = class extends nd {
    constructor() {
      super(...arguments), this.type = "object";
    }
    readValueFromInstance(e, t2) {
      if (Mr(t2, e)) {
        let n2 = e[t2];
        if (typeof n2 == "string" || typeof n2 == "number") return n2;
      }
    }
    getBaseTargetFromProps() {
    }
    removeValueFromRenderState(e, t2) {
      delete t2.output[e];
    }
    measureInstanceViewportBox() {
      return Q();
    }
    build(e, t2) {
      Object.assign(e.output, t2);
    }
    renderInstance(e, { output: t2 }) {
      Object.assign(e, t2);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  }, md = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, hd = { offset: "strokeDashoffset", array: "strokeDasharray" }, gd = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"], _d = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]), vd = (e) => typeof e == "string" && e.toLowerCase() === "svg", yd = class extends rd {
    constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Q;
    }
    getBaseTargetFromProps(e, t2) {
      return e[t2];
    }
    readValueFromInstance(e, t2) {
      if (vl.has(t2)) {
        let e2 = bu(t2);
        return e2 && e2.default || 0;
      }
      return t2 = _d.has(t2) ? t2 : un(t2), e.getAttribute(t2);
    }
    scrapeMotionValuesFromProps(e, t2, n2) {
      return Ir(e, t2, n2);
    }
    build(e, t2, n2) {
      Pr(e, t2, this.isSVGTag, n2.transformTemplate, n2.style);
    }
    renderInstance(e, t2, n2, r3) {
      Fr(e, t2, n2, r3);
    }
    mount(e) {
      this.isSVGTag = vd(e.tagName), super.mount(e);
    }
  }, bd = Xu.length, xd = [...Yu].reverse(), Sd = Yu.length, Cd = 1e-4, wd = 1 - Cd, Td = 1 + Cd, Ed = 0.01, Dd = 0 - Ed, Od = 0 + Ed, kd = ["x", "scaleX", "originX"], Ad = ["y", "scaleY", "originY"], jd = wu.length, Md = (e) => typeof e == "string" ? parseFloat(e) : e, Nd = (e) => typeof e == "number" || W.test(e), Pd = mi(0, 0.5, Qs), Fd = mi(0.5, 0.95, F), Id = (e, t2) => e.depth - t2.depth, Ld = class {
    constructor() {
      this.children = [], this.isDirty = !1;
    }
    add(e) {
      je2(this.children, e), this.isDirty = !0;
    }
    remove(e) {
      Me2(this.children, e), this.isDirty = !0;
    }
    forEach(e) {
      this.isDirty && this.children.sort(Id), this.isDirty = !1, this.children.forEach(e);
    }
  }, Rd = class {
    constructor() {
      this.members = [];
    }
    add(e) {
      je2(this.members, e);
      for (let t2 = this.members.length - 1; t2 >= 0; t2--) {
        let n2 = this.members[t2];
        if (n2 === e || n2 === this.lead || n2 === this.prevLead) continue;
        let r3 = n2.instance;
        (!r3 || r3.isConnected === !1) && !n2.snapshot && (Me2(this.members, n2), n2.unmount());
      }
      e.scheduleRender();
    }
    remove(e) {
      if (Me2(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
        let e2 = this.members[this.members.length - 1];
        e2 && this.promote(e2);
      }
    }
    relegate(e) {
      for (let t2 = this.members.indexOf(e) - 1; t2 >= 0; t2--) {
        let e2 = this.members[t2];
        if (e2.isPresent !== !1 && e2.instance?.isConnected !== !1) return this.promote(e2), !0;
      }
      return !1;
    }
    promote(e, t2) {
      let n2 = this.lead;
      if (e !== n2 && (this.prevLead = n2, this.lead = e, e.show(), n2)) {
        n2.updateSnapshot(), e.scheduleRender();
        let { layoutDependency: r3 } = n2.options, { layoutDependency: i } = e.options;
        (r3 === void 0 || r3 !== i) && (e.resumeFrom = n2, t2 && (n2.preserveOpacity = !0), n2.snapshot && (e.snapshot = n2.snapshot, e.snapshot.latestValues = n2.animationValues || n2.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n2.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((e) => {
        e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach((e) => e.instance && e.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  }, zd = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 }, Bd = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 }, Vd = ["", "X", "Y", "Z"], Hd = 1e3, Ud = 0, Wd = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, Gd = (e) => n !== void 0 && n.userAgent && n.userAgent.toLowerCase().includes(e), Kd = Gd("applewebkit/") && !Gd("chrome/") ? Math.round : F, qd = xi({ attachResizeListener: (e, t2) => gi(e, "resize", t2), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0, y: document.documentElement.scrollTop || document.body?.scrollTop || 0 }), checkIsScrollRoot: () => !0 }), Jd = (e) => !e.isLayoutDirty && e.willUpdate(!1), Yd = { current: void 0 }, Xd = xi({ measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }), defaultParent: () => {
    if (!Yd.current) {
      let e = new qd({});
      e.mount(r2), e.setOptions({ layoutScroll: !0 }), Yd.current = e;
    }
    return Yd.current;
  }, resetTransform: (e, t2) => {
    e.style.transform = t2 === void 0 ? "none" : t2;
  }, checkIsScrollRoot: (e) => r2.getComputedStyle(e).position === "fixed" }), cc.reduce((e, t2) => (e[t2] = (e2) => z(e2), e), {}), $ = je({ transformPagePoint: (e) => e, isStatic: !1, reducedMotion: "never" }), Zd = class extends Ce {
    getSnapshotBeforeUpdate(e) {
      let t2 = this.props.childRef.current;
      if (Sn(t2) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
        let e2 = t2.offsetParent, n2 = Sn(e2) && e2.offsetWidth || 0, r3 = Sn(e2) && e2.offsetHeight || 0, i = getComputedStyle(t2), a2 = this.props.sizeRef.current;
        a2.height = parseFloat(i.height), a2.width = parseFloat(i.width), a2.top = t2.offsetTop, a2.left = t2.offsetLeft, a2.right = n2 - a2.width - a2.left, a2.bottom = r3 - a2.height - a2.top, a2.direction = i.direction;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }, Qd = ({ children: e, initial: t2, isPresent: n2, onExitComplete: r3, custom: i, presenceAffectsLayout: a2, mode: o, anchorX: s, anchorY: u, root: d }) => {
    let f = M(Xi), m = Ke(), h = Qe(n2), g = Qe(r3);
    Ms(() => {
      h.current = n2, g.current = r3;
    });
    let v = !0, y2 = Xe(() => (v = !1, { id: m, initial: t2, isPresent: n2, custom: i, onExitComplete: (e2) => {
      f.set(e2, !0);
      for (let e3 of f.values()) if (!e3) return;
      r3 && r3();
    }, register: (e2) => (f.set(e2, !1), () => {
      f.delete(e2), !h.current && !f.size && g.current?.();
    }) }), [n2, f, r3]);
    return a2 && v && (y2 = { ...y2 }), Xe(() => {
      f.forEach((e2, t3) => f.set(t3, !1));
    }, [n2]), Ge(() => {
      !n2 && !f.size && r3 && r3();
    }, [n2]), e = mt(Yi, { pop: o === "popLayout", isPresent: n2, anchorX: s, anchorY: u, root: d, children: e }), mt(Ns.Provider, { value: y2, children: e });
  }, $d = (e) => e.key || "", ef = ({ children: e, custom: t2, initial: r3 = !0, onExitComplete: a2, presenceAffectsLayout: o = !0, mode: s = "sync", propagate: c = !1, anchorX: u = "left", anchorY: d = "top", root: f }) => {
    let [m, h] = Zi(c), g = Xe(() => Qi(e), [e]), v = c && !m ? [] : g.map($d), y2 = Qe(!0), b = Qe(g), S = M(() => /* @__PURE__ */ new Map()), C = Qe(/* @__PURE__ */ new Set()), [w, ee] = $e(g), [T, te2] = $e(g);
    Ms(() => {
      y2.current = !1, b.current = g;
      for (let e2 = 0; e2 < T.length; e2++) {
        let t3 = $d(T[e2]);
        v.includes(t3) ? (S.delete(t3), C.current.delete(t3)) : S.get(t3) !== !0 && S.set(t3, !1);
      }
    }, [T, v.length, v.join("-")]);
    let E2 = [];
    if (g !== w) {
      let e2 = [...g];
      for (let t3 = 0; t3 < T.length; t3++) {
        let n2 = T[t3], r4 = $d(n2);
        v.includes(r4) || (e2.splice(t3, 0, n2), E2.push(n2));
      }
      return s === "wait" && E2.length && (e2 = E2), te2(Qi(e2)), ee(g), null;
    }
    let { forceRender: ne2 } = He(As);
    return mt(pt, { children: T.map((e2) => {
      let n2 = $d(e2), i = c && !m ? !1 : g === T || v.includes(n2);
      return mt(Qd, { isPresent: i, initial: !y2.current || r3 ? void 0 : !1, custom: t2, presenceAffectsLayout: o, mode: s, root: f, onExitComplete: i ? void 0 : () => {
        if (C.current.has(n2)) return;
        if (S.has(n2)) C.current.add(n2), S.set(n2, !0);
        else return;
        let e3 = !0;
        S.forEach((t3) => {
          t3 || (e3 = !1);
        }), e3 && (ne2?.(), te2(b.current), c && h?.(), a2 && a2());
      }, anchorX: u, anchorY: d, children: e2 }, n2);
    }) });
  }, tf = je(null), nf = (e) => e === !0, rf = (e) => nf(e === !0) || e === "id", af = ({ children: e, id: t2, inherit: r3 = !0 }) => {
    let i = He(As), a2 = He(tf), [o, s] = ea(), c = Qe(null), u = i.id || a2;
    c.current === null && (rf(r3) && u && (t2 = t2 ? u + "-" + t2 : u), c.current = { id: t2, group: nf(r3) && i.group || Gi() });
    let d = Xe(() => ({ ...c.current, forceRender: o }), [s]);
    return mt(As.Provider, { value: d, children: e });
  }, of = je({ strict: !1 }), sf = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] }, cf = !1, lf = new Set("animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport".split(".")), uf = (e) => !ia(e);
  try {
    aa(ue("@emotion/is-prop-valid").default);
  } catch {
  }
  df = je({}), ff = (e) => (t2, r3) => {
    let i = He(df), a2 = He(Ns), o = () => ca(e, t2, i, a2);
    return r3 ? o() : M(o);
  }, pf = je({}), mf = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }), hf = () => ({ ...mf(), attrs: {} }), gf = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"], _f = ff({ scrapeMotionValuesFromProps: Ar, createRenderState: mf }), vf = ff({ scrapeMotionValuesFromProps: Ir, createRenderState: hf }), yf = Symbol.for("motionComponentSymbol"), bf = class extends id {
    constructor(e) {
      super(e), e.animationState ||= Br(e);
    }
    updateAnimationControlsSubscription() {
      let { animate: e } = this.node.getProps();
      Qn(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e } = this.node.getProps(), { animate: t2 } = this.node.prevProps || {};
      e !== t2 && this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  }, xf = 0, Sf = class extends id {
    constructor() {
      super(...arguments), this.id = xf++, this.isExitComplete = !1;
    }
    update() {
      if (!this.node.presenceContext) return;
      let { isPresent: e, onExitComplete: t2 } = this.node.presenceContext, { isPresent: n2 } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || e === n2) return;
      if (e && n2 === !1) {
        if (this.isExitComplete) {
          let { initial: e2, custom: t3 } = this.node.getProps();
          if (typeof e2 == "string" || typeof e2 == "object" && e2 && !Array.isArray(e2)) {
            let n3 = rn(this.node, e2, t3);
            if (n3) {
              let { transition: e3, transitionEnd: t4, ...r4 } = n3;
              for (let e4 in r4) this.node.getValue(e4)?.jump(r4[e4]);
            }
          }
          this.node.animationState.reset(), this.node.animationState.animateChanges();
        } else this.node.animationState.setActive("exit", !1);
        this.isExitComplete = !1;
        return;
      }
      let r3 = this.node.animationState.setActive("exit", !e);
      t2 && !e && r3.then(() => {
        this.isExitComplete = !0, t2(this.id);
      });
    }
    mount() {
      let { register: e, onExitComplete: t2 } = this.node.presenceContext || {};
      t2 && t2(this.id), e && (this.unmount = e(this.id));
    }
    unmount() {
    }
  }, Cf = { animation: { Feature: bf }, exit: { Feature: Sf } }, wf = (e) => (t2) => ku(t2) && e(t2, Aa(t2)), Tf = (e, t2) => Math.abs(e - t2), Ef = (e, t2) => t2.isSVG ?? va(e) ? new yd(t2) : new fd(t2, { allowProjection: e !== we }), Df = ({ current: e }) => e ? e.ownerDocument.defaultView : null, Of = /* @__PURE__ */ new Set(["auto", "scroll"]), kf = class {
    constructor(e, t2, { transformPagePoint: n2, contextWindow: r3 = r2, dragSnapToOrigin: i = !1, distanceThreshold: a2 = 3, element: o } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = r2, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (e2) => {
        this.handleScroll(e2.target);
      }, this.onWindowScroll = () => {
        this.handleScroll(r2);
      }, this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Na(this.lastRawMoveEventInfo, this.transformPagePoint));
        let e2 = Fa(this.lastMoveEventInfo, this.history), t3 = this.startEvent !== null, n3 = Ma(e2.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!t3 && !n3) return;
        let { point: r4 } = e2, { timestamp: i2 } = B;
        this.history.push({ ...r4, timestamp: i2 });
        let { onStart: a3, onMove: o2 } = this.handlers;
        t3 || (a3 && a3(this.lastMoveEvent, e2), this.startEvent = this.lastMoveEvent), o2 && o2(this.lastMoveEvent, e2);
      }, this.handlePointerMove = (e2, t3) => {
        this.lastMoveEvent = e2, this.lastRawMoveEventInfo = t3, this.lastMoveEventInfo = Na(t3, this.transformPagePoint), R.update(this.updatePoint, !0);
      }, this.handlePointerUp = (e2, t3) => {
        this.end();
        let { onEnd: n3, onSessionEnd: r4, resumeAnimation: i2 } = this.handlers;
        if ((this.dragSnapToOrigin || !this.startEvent) && i2 && i2(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let a3 = Fa(e2.type === "pointercancel" ? this.lastMoveEventInfo : Na(t3, this.transformPagePoint), this.history);
        this.startEvent && n3 && n3(e2, a3), r4 && r4(e2, a3);
      }, !ku(e)) return;
      this.dragSnapToOrigin = i, this.handlers = t2, this.transformPagePoint = n2, this.distanceThreshold = a2, this.contextWindow = r3 || r2;
      let s = Na(Aa(e), this.transformPagePoint), { point: c } = s, { timestamp: l } = B;
      this.history = [{ ...c, timestamp: l }];
      let { onSessionStart: u } = t2;
      u && u(e, Fa(s, this.history));
      let d = { passive: !0, capture: !0 };
      this.removeListeners = Ls(ja(this.contextWindow, "pointermove", this.handlePointerMove, d), ja(this.contextWindow, "pointerup", this.handlePointerUp, d), ja(this.contextWindow, "pointercancel", this.handlePointerUp, d)), o && this.startScrollTracking(o);
    }
    startScrollTracking(e) {
      let t2 = e.parentElement;
      for (; t2; ) {
        let e2 = getComputedStyle(t2);
        (Of.has(e2.overflowX) || Of.has(e2.overflowY)) && this.scrollPositions.set(t2, { x: t2.scrollLeft, y: t2.scrollTop }), t2 = t2.parentElement;
      }
      this.scrollPositions.set(r2, { x: r2.scrollX, y: r2.scrollY }), r2.addEventListener("scroll", this.onElementScroll, { capture: !0 }), r2.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
        r2.removeEventListener("scroll", this.onElementScroll, { capture: !0 }), r2.removeEventListener("scroll", this.onWindowScroll);
      };
    }
    handleScroll(e) {
      let t2 = this.scrollPositions.get(e);
      if (!t2) return;
      let n2 = e === r2, r3 = n2 ? { x: r2.scrollX, y: r2.scrollY } : { x: e.scrollLeft, y: e.scrollTop }, i = { x: r3.x - t2.x, y: r3.y - t2.y };
      i.x === 0 && i.y === 0 || (n2 ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r3), R.update(this.updatePoint, !0));
    }
    updateHandlers(e) {
      this.handlers = e;
    }
    end() {
      this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), z(this.updatePoint);
    }
  }, Af = 0.35, jf = /* @__PURE__ */ new WeakMap(), Mf = class {
    constructor(e) {
      this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Q(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
    }
    start(e, { snapToCursor: t2 = !1, distanceThreshold: n2 } = {}) {
      let { presenceContext: r3 } = this.visualElement;
      if (r3 && r3.isPresent === !1) return;
      let i = (e2) => {
        t2 && this.snapToCursor(Aa(e2).point), this.stopAnimation();
      }, a2 = (e2, t3) => {
        let { drag: n3, dragPropagation: r4, onDragStart: i2 } = this.getProps();
        if (n3 && !r4 && (this.openDragLock && this.openDragLock(), this.openDragLock = wn(n3), !this.openDragLock)) return;
        this.latestPointerEvent = e2, this.latestPanInfo = t3, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), j((e3) => {
          let t4 = this.getAxisMotionValue(e3).get() || 0;
          if (U.test(t4)) {
            let { projection: n4 } = this.visualElement;
            if (n4 && n4.layout) {
              let r5 = n4.layout.layoutBox[e3];
              r5 && (t4 = A(r5) * (parseFloat(t4) / 100));
            }
          }
          this.originPoint[e3] = t4;
        }), i2 && R.update(() => i2(e2, t3), !1, !0), ln(this.visualElement, "transform");
        let { animationState: a3 } = this.visualElement;
        a3 && a3.setActive("whileDrag", !0);
      }, o = (e2, t3) => {
        this.latestPointerEvent = e2, this.latestPanInfo = t3;
        let { dragPropagation: n3, dragDirectionLock: r4, onDirectionLock: i2, onDrag: a3 } = this.getProps();
        if (!n3 && !this.openDragLock) return;
        let { offset: o2 } = t3;
        if (r4 && this.currentDirection === null) {
          this.currentDirection = Qa(o2), this.currentDirection !== null && i2 && i2(this.currentDirection);
          return;
        }
        this.updateAxis("x", t3.point, o2), this.updateAxis("y", t3.point, o2), this.visualElement.render(), a3 && R.update(() => a3(e2, t3), !1, !0);
      }, s = (e2, t3) => {
        this.latestPointerEvent = e2, this.latestPanInfo = t3, this.stop(e2, t3), this.latestPointerEvent = null, this.latestPanInfo = null;
      }, c = () => {
        let { dragSnapToOrigin: e2 } = this.getProps();
        (e2 || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      }, { dragSnapToOrigin: l } = this.getProps();
      this.panSession = new kf(e, { onSessionStart: i, onStart: a2, onMove: o, onSessionEnd: s, resumeAnimation: c }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: l, distanceThreshold: n2, contextWindow: Df(this.visualElement), element: this.visualElement.current });
    }
    stop(e, t2) {
      let n2 = e || this.latestPointerEvent, r3 = t2 || this.latestPanInfo, i = this.isDragging;
      if (this.cancel(), !i || !r3 || !n2) return;
      let { velocity: a2 } = r3;
      this.startAnimation(a2);
      let { onDragEnd: o } = this.getProps();
      o && R.postRender(() => o(n2, r3));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: e, animationState: t2 } = this.visualElement;
      e && (e.isAnimationBlocked = !1), this.endPanSession();
      let { dragPropagation: n2 } = this.getProps();
      !n2 && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t2 && t2.setActive("whileDrag", !1);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), this.panSession = void 0;
    }
    updateAxis(e, t2, n2) {
      let { drag: r3 } = this.getProps();
      if (!n2 || !Za(e, r3, this.currentDirection)) return;
      let i = this.getAxisMotionValue(e), a2 = this.originPoint[e] + n2[e];
      this.constraints && this.constraints[e] && (a2 = za(a2, this.constraints[e], this.elastic[e])), i.set(a2);
    }
    resolveConstraints() {
      let { dragConstraints: e, dragElastic: t2 } = this.getProps(), n2 = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, r3 = this.constraints;
      e && xa(e) ? this.constraints ||= this.resolveRefConstraints() : e && n2 ? this.constraints = Va(n2.layoutBox, e) : this.constraints = !1, this.elastic = Ka(t2), r3 !== this.constraints && !xa(e) && n2 && this.constraints && !this.hasMutatedConstraints && j((e2) => {
        this.constraints !== !1 && this.getAxisMotionValue(e2) && (this.constraints[e2] = Ga(n2.layoutBox[e2], this.constraints[e2]));
      });
    }
    resolveRefConstraints() {
      let { dragConstraints: e, onMeasureDragConstraints: t2 } = this.getProps();
      if (!e || !xa(e)) return !1;
      let n2 = e.current, { projection: r3 } = this.visualElement;
      if (!r3 || !r3.layout) return !1;
      r3.root && (r3.root.scroll = void 0, r3.root.updateScroll());
      let i = Cr(n2, r3.root, this.visualElement.getTransformPagePoint()), a2 = Ua(r3.layout.layoutBox, i);
      if (t2) {
        let e2 = t2(sr(a2));
        this.hasMutatedConstraints = !!e2, e2 && (a2 = or(e2));
      }
      return a2;
    }
    startAnimation(e) {
      let { drag: t2, dragMomentum: n2, dragElastic: r3, dragTransition: i, dragSnapToOrigin: a2, onDragTransitionEnd: o } = this.getProps(), s = this.constraints || {}, c = j((o2) => {
        if (!Za(o2, t2, this.currentDirection)) return;
        let c2 = s && s[o2] || {};
        (a2 === !0 || a2 === o2) && (c2 = { min: 0, max: 0 });
        let l = r3 ? 200 : 1e6, u = r3 ? 40 : 1e7, d = { type: "inertia", velocity: n2 ? e[o2] : 0, bounceStiffness: l, bounceDamping: u, timeConstant: 750, restDelta: 1, restSpeed: 10, ...i, ...c2 };
        return this.startAxisValueAnimation(o2, d);
      });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t2) {
      let n2 = this.getAxisMotionValue(e);
      return ln(this.visualElement, e), n2.start(ru(e, n2, 0, t2, this.visualElement, !1));
    }
    stopAnimation() {
      j((e) => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
      let t2 = "_drag".concat(e.toUpperCase());
      return this.visualElement.getProps()[t2] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
    }
    snapToCursor(e) {
      j((t2) => {
        let { drag: n2 } = this.getProps();
        if (!Za(t2, n2, this.currentDirection)) return;
        let { projection: r3 } = this.visualElement, i = this.getAxisMotionValue(t2);
        if (r3 && r3.layout) {
          let { min: n3, max: a2 } = r3.layout.layoutBox[t2], o = i.get() || 0;
          i.set(e[t2] - q(n3, a2, 0.5) + o);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e, dragConstraints: t2 } = this.getProps(), { projection: n2 } = this.visualElement;
      if (!xa(t2) || !n2 || !this.constraints) return;
      this.stopAnimation();
      let r3 = { x: 0, y: 0 };
      j((e2) => {
        let t3 = this.getAxisMotionValue(e2);
        if (t3 && this.constraints !== !1) {
          let n3 = t3.get();
          r3[e2] = Wa({ min: n3, max: n3 }, this.constraints[e2]);
        }
      });
      let { transformTemplate: i } = this.visualElement.getProps();
      this.visualElement.current.style.transform = i ? i({}, "") : "none", n2.root && n2.root.updateScroll(), n2.updateLayout(), this.constraints = !1, this.resolveConstraints(), j((t3) => {
        if (!Za(t3, e, null)) return;
        let n3 = this.getAxisMotionValue(t3), { min: i2, max: a2 } = this.constraints[t3];
        n3.set(q(i2, a2, r3[t3]));
      }), this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) return;
      jf.set(this.visualElement, this);
      let e = this.visualElement.current, t2 = ja(e, "pointerdown", (t3) => {
        let { drag: n3, dragListener: r4 = !0 } = this.getProps(), i2 = t3.target, a3 = i2 !== e && kn(i2);
        n3 && r4 && !a3 && this.start(t3);
      }), n2, r3 = () => {
        let { dragConstraints: t3 } = this.getProps();
        xa(t3) && t3.current && (this.constraints = this.resolveRefConstraints(), n2 ||= Xa(e, t3.current, () => this.scalePositionWithinConstraints()));
      }, { projection: i } = this.visualElement, a2 = i.addEventListener("measure", r3);
      i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), R.read(r3);
      let o = gi(r2, "resize", () => this.scalePositionWithinConstraints()), s = i.addEventListener("didUpdate", (({ delta: e2, hasLayoutChanged: t3 }) => {
        this.isDragging && t3 && (j((t4) => {
          let n3 = this.getAxisMotionValue(t4);
          n3 && (this.originPoint[t4] += e2[t4].translate, n3.set(n3.get() + e2[t4].translate));
        }), this.visualElement.render());
      }));
      return () => {
        o(), t2(), a2(), s && s(), n2 && n2();
      };
    }
    getProps() {
      let e = this.visualElement.getProps(), { drag: t2 = !1, dragDirectionLock: n2 = !1, dragPropagation: r3 = !1, dragConstraints: i = !1, dragElastic: a2 = Af, dragMomentum: o = !0 } = e;
      return { ...e, drag: t2, dragDirectionLock: n2, dragPropagation: r3, dragConstraints: i, dragElastic: a2, dragMomentum: o };
    }
  }, Nf = class extends id {
    constructor(e) {
      super(e), this.removeGroupControls = F, this.removeListeners = F, this.controls = new Mf(e);
    }
    mount() {
      let { dragControls: e } = this.node.getProps();
      e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || F;
    }
    update() {
      let { dragControls: e } = this.node.getProps(), { dragControls: t2 } = this.node.prevProps || {};
      e !== t2 && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
    }
  }, Pf = (e) => (t2, n2) => {
    e && R.update(() => e(t2, n2), !1, !0);
  }, Ff = class extends id {
    constructor() {
      super(...arguments), this.removePointerDownListener = F;
    }
    onPointerDown(e) {
      this.session = new kf(e, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: Df(this.node) });
    }
    createPanHandlers() {
      let { onPanSessionStart: e, onPanStart: t2, onPan: n2, onPanEnd: r3 } = this.node.getProps();
      return { onSessionStart: Pf(e), onStart: Pf(t2), onMove: Pf(n2), onEnd: (e2, t3) => {
        delete this.session, r3 && R.postRender(() => r3(e2, t3));
      } };
    }
    mount() {
      this.removePointerDownListener = ja(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  }, If = !1, Lf = class extends Ce {
    componentDidMount() {
      let { visualElement: e, layoutGroup: t2, switchLayoutGroup: n2, layoutId: r3 } = this.props, { projection: i } = e;
      i && (t2.group && t2.group.add(i), n2 && n2.register && r3 && n2.register(i), If && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }), i.setOptions({ ...i.options, layoutDependency: this.props.layoutDependency, onExitComplete: () => this.safeToRemove() })), zd.hasEverUpdated = !0;
    }
    getSnapshotBeforeUpdate(e) {
      let { layoutDependency: t2, visualElement: n2, drag: r3, isPresent: i } = this.props, { projection: a2 } = n2;
      return a2 && (a2.isPresent = i, e.layoutDependency !== t2 && a2.setOptions({ ...a2.options, layoutDependency: t2 }), If = !0, r3 || e.layoutDependency !== t2 || t2 === void 0 || e.isPresent !== i ? a2.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? a2.promote() : a2.relegate() || R.postRender(() => {
        let e2 = a2.getStack();
        (!e2 || !e2.members.length) && this.safeToRemove();
      }))), null;
    }
    componentDidUpdate() {
      let { visualElement: e, layoutAnchor: t2 } = this.props, { projection: n2 } = e;
      n2 && (n2.options.layoutAnchor = t2, n2.root.didUpdate(), Eu.postRender(() => {
        !n2.currentAnimation && n2.isLead() && this.safeToRemove();
      }));
    }
    componentWillUnmount() {
      let { visualElement: e, layoutGroup: t2, switchLayoutGroup: n2 } = this.props, { projection: r3 } = e;
      If = !0, r3 && (r3.scheduleCheckAfterUnmount(), t2 && t2.group && t2.group.remove(r3), n2 && n2.deregister && n2.deregister(r3));
    }
    safeToRemove() {
      let { safeToRemove: e } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  }, Rf = { pan: { Feature: Ff }, drag: { Feature: Nf, ProjectionNode: Xd, MeasureLayout: $a } }, zf = class extends id {
    mount() {
      let { current: e } = this.node;
      e && (this.unmount = Dn(e, (e2, t2) => (eo(this.node, t2, "Start"), (e3) => eo(this.node, e3, "End"))));
    }
    unmount() {
    }
  }, Bf = class extends id {
    constructor() {
      super(...arguments), this.isActive = !1;
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(":focus-visible");
      } catch {
        e = !0;
      }
      !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
    }
    onBlur() {
      !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
    }
    mount() {
      this.unmount = Ls(gi(this.node.current, "focus", () => this.onFocus()), gi(this.node.current, "blur", () => this.onBlur()));
    }
    unmount() {
    }
  }, Vf = class extends id {
    mount() {
      let { current: e } = this.node;
      if (!e) return;
      let { globalTapTarget: t2, propagate: n2 } = this.node.props;
      this.unmount = Nn(e, (e2, t3) => (to(this.node, t3, "Start"), (e3, { success: t4 }) => to(this.node, e3, t4 ? "End" : "Cancel")), { useGlobalTarget: t2, stopPropagation: n2?.tap === !1 });
    }
    unmount() {
    }
  }, Hf = /* @__PURE__ */ new WeakMap(), Uf = /* @__PURE__ */ new WeakMap(), Wf = (e) => {
    let t2 = Hf.get(e.target);
    t2 && t2(e);
  }, Gf = (e) => {
    e.forEach(Wf);
  }, Kf = { some: 0, all: 1 }, qf = class extends id {
    constructor() {
      super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
    }
    startObserver() {
      this.stopObserver?.();
      let { viewport: e = {} } = this.node.getProps(), { root: t2, margin: n2, amount: r3 = "some", once: i } = e, a2 = { root: t2 ? t2.current : void 0, rootMargin: n2, threshold: typeof r3 == "number" ? r3 : Kf[r3] }, o = (e2) => {
        let { isIntersecting: t3 } = e2;
        if (this.isInView === t3 || (this.isInView = t3, i && !t3 && this.hasEnteredView)) return;
        t3 && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t3);
        let { onViewportEnter: n3, onViewportLeave: r4 } = this.node.getProps(), a3 = t3 ? n3 : r4;
        a3 && a3(e2);
      };
      this.stopObserver = ro(this.node.current, a2, o);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > "u") return;
      let { props: e, prevProps: t2 } = this.node;
      ["amount", "margin", "root"].some(io(e, t2)) && this.startObserver();
    }
    unmount() {
      this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
    }
  }, Jf = { inView: { Feature: qf }, tap: { Feature: Vf }, focus: { Feature: Bf }, hover: { Feature: zf } }, Yf = { layout: { ProjectionNode: Xd, MeasureLayout: $a } }, Xf = ka({ ...Cf, ...Jf, ...Rf, ...Yf }, Ef), Zf = { renderer: Ef, ...Cf, ...Jf }, { ...Zf, ...Rf, ...Yf }, { ...Cf }, Qf = 50, $f = () => ({ current: 0, offset: [], progress: 0, scrollLength: 0, targetOffset: 0, targetLength: 0, containerLength: 0, velocity: 0 }), ep = () => ({ time: 0, x: $f(), y: $f() }), tp = { x: { length: "Width", position: "Left" }, y: { length: "Height", position: "Top" } }, np = { start: 0, center: 0.5, end: 1 }, rp = [0, 0], ip = { Enter: [[0, 1], [1, 1]], Exit: [[0, 0], [1, 0]], Any: [[1, 0], [0, 1]], All: [[0, 0], [1, 1]] }, ap = { x: 0, y: 0 }, op = /* @__PURE__ */ new WeakMap(), sp = /* @__PURE__ */ new WeakMap(), cp = /* @__PURE__ */ new WeakMap(), lp = /* @__PURE__ */ new WeakMap(), up = /* @__PURE__ */ new WeakMap(), dp = (e) => e === document.scrollingElement ? r2 : e, fp = [[ip.Enter, "entry"], [ip.Exit, "exit"], [ip.Any, "cover"], [ip.All, "contain"]], pp = { start: 0, end: 1 }, mp = /* @__PURE__ */ new Map(), hp = () => ({ scrollX: D(0), scrollY: D(0), scrollXProgress: D(0), scrollYProgress: D(0) }), gp2 = (e) => e ? !e.current : !1, _p = class extends Xl {
    constructor() {
      super(...arguments), this.isEnabled = !1;
    }
    add(e) {
      (vl.has(e) || Rl.has(e)) && (this.isEnabled = !0, this.update());
    }
    update() {
      this.set(this.isEnabled ? "transform" : "auto");
    }
  }, vp = "easeInOut", yp = 20, bp = (e) => typeof e == "number", xp = (e) => e.every(bp), Sp = us(), Cp = ds, wp = { some: 0, all: 1 }, Tp = () => ({}), ff({ scrapeMotionValuesFromProps: Tp, createRenderState: Tp }), Ep = {}, fe(Ep, { Group: () => Op, Item: () => Fp }), Dp2 = je(null), Op = Fe(xs), kp = 50, Ap = 25, jp = /* @__PURE__ */ new Set(["auto", "scroll"]), Mp = /* @__PURE__ */ new WeakMap(), Np = /* @__PURE__ */ new WeakMap(), Pp = null, Fp = Fe(ks);
})), Lp = t((() => {
  Ip();
}));

function Je3(e) {
  return typeof e == "function";
}
function Ye3(e) {
  return typeof e == "boolean";
}
function R2(e) {
  return typeof e == "string";
}
function z2(e) {
  return Number.isFinite(e);
}
function Xe3(e) {
  return Array.isArray(e);
}
function B2(e) {
  return typeof e == "object" && !!e && !Xe3(e);
}
function Ze2(e) {
  for (let t2 in e) return !1;
  return !0;
}
function Qe3(e) {
  return e === void 0;
}
function $e3(e) {
  return e === null;
}
function et3(e) {
  return e == null;
}
function tt3(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function nt2(e) {
  return B2(e) && Je3(e.return);
}
function rt3(e) {
  return B2(e) && Je3(e.then);
}
function it2(e) {
  return e instanceof Promise;
}
function at2(e) {
  return "url('".concat(ot2(e), "')");
}
function ot2(e) {
  return "data:image/svg+xml,".concat(e.replaceAll("#", "%23").replaceAll("'", "%27").replaceAll('"', "%22"));
}
function st2(e, t2) {
  let n2 = t2 instanceof Error ? t2.stack ?? t2.message : t2;
  return "".concat(e ? "".concat(e, "\n") : "", "In case the issue persists, report this to the Framer team via https://www.framer.com/contact/").concat(n2 ? ":\n".concat(n2) : ".");
}
function ct2(e, t2, n2) {
  if (m_.has(e)) return;
  let r3 = Promise.resolve().then(t2).then((t3) => (m_.set(e, t3), t3)).catch((t3) => {
    throw m_.delete(e), console.warn("Failed to preload lazy module from ".concat(n2), t3), t3;
  });
  r3.catch(o_), m_.set(e, r3);
}
function lt2(e, t2) {
  s_ && (h_.set(e, t2), g_.has(e) && ct2(e, t2, "registered loader ".concat(e)));
}
function ut2() {
  if (!s_) return;
  let e = document.querySelectorAll('[rel="modulepreload"][data-framer-lazy]');
  for (let t2 of e) {
    let e2 = t2.getAttribute("data-framer-lazy"), n2 = t2.getAttribute("href");
    if (!e2 || !n2) continue;
    let r3 = e2.startsWith(__), i = r3 ? e2.slice(__.length) : e2;
    if (!i) continue;
    g_.add(i);
    let a2 = h_.get(i);
    a2 ? ct2(i, a2, "registered loader ".concat(i)) : r3 && ct2(i, () => import(n2), n2);
  }
}
function dt2(e) {
  return typeof e == "object" && !!e && !Ie(e) && y_ in e;
}
function ft2(e, t2) {
  if (t2 in e) return e[t2];
  throw Error("Module does not contain export '".concat(t2, "'"));
}
function pt3(e, t2 = "default", n2) {
  n2 && lt2(n2, e);
  let r3, i, a2, o = () => {
    if (i || !n2 || !m_.has(n2)) return;
    let e2 = m_.get(n2);
    it2(e2) ? s(() => e2) : i = ft2(e2, t2);
  }, s = (e2) => i ? Promise.resolve(i) : (r3 ||= e2().then((e3) => {
    let n3 = ft2(e3, t2);
    return i = n3, n3;
  }).catch((e3) => {
    a2 = e3;
  }), r3), l = !1, u = Fe(function(t3, r4) {
    if (Ge(() => {
      l = !0;
    }, []), a2) throw a2;
    if (o(), n2 !== void 0 && v_ !== void 0 && v_.add(n2), !i) throw s(e);
    return mt(i, { ref: r4, ...t3 });
  });
  return u.preload = () => (o(), s(e)), u.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: l }), u;
}
function mt3(e, t2) {
  return Object.prototype.hasOwnProperty.call(e, t2);
}
function ht3(e) {
  return e === null || !(x_ in e) ? !1 : typeof e.equals == "function";
}
function gt3(e, t2) {
  return e === t2 || e !== e && t2 !== t2;
}
function _t2(e, t2) {
  let n2 = e.length;
  if (n2 !== t2.length) return !1;
  for (let r3 = n2; r3-- !== 0; ) if (!gt3(e[r3], t2[r3])) return !1;
  return !0;
}
function vt2(e, t2) {
  let n2 = e.length;
  if (n2 !== t2.length) return !1;
  for (let r3 = n2; r3-- !== 0; ) if (!wt2(e[r3], t2[r3], !0)) return !1;
  return !0;
}
function yt2(e, t2) {
  if (e.size !== t2.size) return !1;
  for (let [n2, r3] of e.entries()) if (!gt3(r3, t2.get(n2))) return !1;
  return !0;
}
function bt2(e, t2) {
  if (e.size !== t2.size) return !1;
  for (let [n2, r3] of e.entries()) if (!wt2(r3, t2.get(n2), !0)) return !1;
  return !0;
}
function xt2(e, t2) {
  if (e.size !== t2.size) return !1;
  for (let n2 of e.keys()) if (!t2.has(n2)) return !1;
  return !0;
}
function St2(e, t2) {
  let n2 = b_(e);
  if (n2.length !== b_(t2).length) return !1;
  for (let r3 of n2) if (!mt3(t2, r3) || !(r3 === "_owner" && mt3(e, "$$typeof") && e.$$typeof) && !gt3(e[r3], t2[r3])) return !1;
  return !0;
}
function Ct2(e, t2) {
  let n2 = b_(e);
  if (n2.length !== b_(t2).length) return !1;
  for (let r3 of n2) if (!mt3(t2, r3) || !(r3 === "_owner" && mt3(e, "$$typeof") && e.$$typeof) && !wt2(e[r3], t2[r3], !0)) return !1;
  return !0;
}
function wt2(e, t2, n2) {
  if (e === t2) return !0;
  if (!e || !t2) return e !== e && t2 !== t2;
  let r3 = typeof e;
  if (r3 !== typeof t2 || r3 !== "object") return !1;
  let i = Array.isArray(e), a2 = Array.isArray(t2);
  if (i && a2) return n2 ? vt2(e, t2) : _t2(e, t2);
  if (i !== a2) return !1;
  let o = e instanceof Map, s = t2 instanceof Map;
  if (o && s) return n2 ? bt2(e, t2) : yt2(e, t2);
  if (o !== s) return !1;
  let c = e instanceof Set, l = t2 instanceof Set;
  if (c && l) return xt2(e, t2);
  if (c !== l) return !1;
  let u = e instanceof Date, d = t2 instanceof Date;
  if (u && d) return e.getTime() === t2.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp, p = t2 instanceof RegExp;
  return f && p ? e.toString() === t2.toString() : f === p ? ht3(e) && ht3(t2) ? e.equals(t2) : n2 ? Ct2(e, t2) : St2(e, t2) : !1;
}
function Tt2(e, t2, n2 = !0) {
  try {
    return wt2(e, t2, n2);
  } catch (e2) {
    if (e2 instanceof Error && /stack|recursion/iu.exec(e2.message)) return console.warn("Warning: isEqual does not handle circular references.", e2.name, e2.message), !1;
    throw e2;
  }
}
function Et2(e) {
  return y.useCallback((t2) => e[t2], [e]);
}
function Dt2({ api: e, children: t2 }) {
  return mt(S_.Provider, { value: e, children: t2 });
}
function Ot2() {
  return y.useContext(S_);
}
function kt2({ routes: e, children: t2 }) {
  let n2 = Et2(e), r3 = Xe(() => ({ getRoute: n2 }), [n2]);
  return mt(S_.Provider, { value: r3, children: t2 });
}
function At2() {
  let e = Ot2(), n2 = He(C_), r3 = n2?.routeId ?? e.currentRouteId, i = n2?.routeId ? n2.pathVariables : e.currentPathVariables, a2 = n2?.routeId ? void 0 : e.currentCanonicalPathVariables, o = r3 ? e.getRoute?.(r3) : void 0;
  return Xe(() => {
    if (!(!r3 || !o)) return { ...o, id: r3, pathVariables: i, canonicalPathVariables: a2 };
  }, [a2, r3, i, o]);
}
function jt2() {
  let e = At2();
  if (e) return "".concat(e.id, "-").concat(JSON.stringify(e.pathVariables));
}
function Mt2(e) {
  let t2 = At2(), n2 = y.useRef(t2);
  Tt2(n2.current, t2) || !t2 || (n2.current = t2, e(t2));
}
function Nt2(e) {
  let t2 = Ot2();
  if (e) return t2.getRoute?.(e);
}
function Pt2(e, t2) {
  if (t2 && e) return e.elements && t2 in e.elements ? e.elements[t2] : t2;
}
function Ft2(e) {
  let t2 = ["pointerdown", "pointerup", "keydown", "keyup"], n2 = (e2) => {
    let n3 = e2.type;
    t2.includes(n3) && performance.mark("framer-navigation-input", { detail: { type: n3 } });
  };
  for (let r3 = 0; r3 < t2.length; r3++) document.addEventListener(t2[r3], n2, { signal: e });
  return () => {
    for (let e2 = 0; e2 < t2.length; e2++) document.removeEventListener(t2[e2], n2);
  };
}
function It2(e, t2) {
  let n2 = At2(), r3 = Nt2(t2) ?? n2;
  return y.useMemo(() => r3 ? Pt2(r3, e) : e, [e, r3]);
}
function V2(e, t2) {
  if (e) return;
  if (typeof t2 == "function") try {
    t2 = t2();
  } catch {
    t2 = "(assert message threw)";
  }
  typeof t2 == "string" && t2.length > 2048 && (t2 = t2.slice(0, 2048) + "\u2026");
  let n2 = Error(t2 ? "Assertion Error: " + t2 : "Assertion Error");
  if (n2.stack) try {
    let e2 = n2.stack.split("\n");
    e2[1]?.includes("assert") ? (e2.splice(1, 1), n2.stack = e2.join("\n")) : e2[0]?.includes("assert") && (e2.splice(0, 1), n2.stack = e2.join("\n"));
  } catch {
  }
  throw n2;
}
function H2(e, t2) {
  throw t2 instanceof Error ? t2 : Error(t2 === void 0 ? e ? "Unexpected value: ".concat(e) : "Application entered invalid state" : String(t2));
}
function Rt2(e) {
  return e === null || typeof e != "object" && typeof e != "function";
}
function zt2(e) {
  let t2 = Object.getPrototypeOf(e);
  return t2 === Object.prototype || t2 === null || Object.getPrototypeOf(t2) === null || Object.getOwnPropertyNames(t2).sort().join("\0") === R_;
}
function Bt2(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function Vt2(e) {
  switch (e) {
    case '"':
      return '\\"';
    case "<":
      return "\\u003C";
    case "\\":
      return "\\\\";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return e < " " ? "\\u".concat(e.charCodeAt(0).toString(16).padStart(4, "0")) : "";
  }
}
function Ht2(e) {
  let t2 = "", n2 = 0, r3 = e.length;
  for (let i = 0; i < r3; i += 1) {
    let r4 = e[i], a2 = Vt2(r4);
    a2 && (t2 += e.slice(n2, i) + a2, n2 = i + 1);
  }
  return '"'.concat(n2 === 0 ? e : t2 + e.slice(n2), '"');
}
function Ut2(e) {
  return Object.getOwnPropertySymbols(e).filter((t2) => Object.getOwnPropertyDescriptor(e, t2).enumerable);
}
function Wt2(e) {
  return z_.test(e) ? "." + e : "[" + JSON.stringify(e) + "]";
}
function Gt2(e) {
  return !(!Number.isInteger(e) || e < 0 || e > I_);
}
function Kt2(e) {
  return !(!Number.isInteger(e) || e < 0 || e > F_);
}
function qt2(e) {
  if (e.length === 0 || e.length > 1 && e.charCodeAt(0) === 48) return !1;
  for (let t2 = 0; t2 < e.length; t2++) {
    let n2 = e.charCodeAt(t2);
    if (n2 < 48 || n2 > 57) return !1;
  }
  return Gt2(+e);
}
function Jt2(e) {
  let t2 = Object.keys(e);
  for (var n2 = t2.length - 1; n2 >= 0 && !qt2(t2[n2]); n2--) ;
  return t2.length = n2 + 1, t2;
}
function Yt2(e) {
  return new Uint8Array(e).toBase64();
}
function Xt2(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Zt2(e) {
  return Buffer.from(e).toString("base64");
}
function Qt2(e) {
  return Uint8Array.from(Buffer.from(e, "base64")).buffer;
}
function $t2(e) {
  let t2 = new Uint8Array(e), n2 = "", r3 = 32768;
  for (let e2 = 0; e2 < t2.length; e2 += r3) {
    let i = t2.subarray(e2, e2 + r3);
    n2 += String.fromCharCode.apply(null, i);
  }
  return btoa(n2);
}
function en2(e) {
  let t2 = atob(e), n2 = t2.length, r3 = new Uint8Array(n2);
  for (let e2 = 0; e2 < n2; e2++) r3[e2] = t2.charCodeAt(e2);
  return r3.buffer;
}
function tn2(e, t2) {
  return nn2(JSON.parse(e), t2);
}
function nn2(e, t2) {
  if (typeof e == "number") return a2(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error("Invalid input");
  let n2 = e, r3 = Array(n2.length), i = null;
  function a2(e2, o = !1) {
    if (e2 === O_) return;
    if (e2 === A_) return NaN;
    if (e2 === j_) return 1 / 0;
    if (e2 === M_) return -1 / 0;
    if (e2 === N_) return -0;
    if (o || typeof e2 != "number") throw Error("Invalid input");
    if (e2 in r3) return r3[e2];
    let s = n2[e2];
    if (!s || typeof s != "object") r3[e2] = s;
    else if (Array.isArray(s)) if (typeof s[0] == "string") {
      let o2 = s[0], c = t2 && Object.hasOwn(t2, o2) ? t2[o2] : void 0;
      if (c) {
        let t3 = s[1];
        if (typeof t3 != "number" && (t3 = n2.push(s[1]) - 1), i ??= /* @__PURE__ */ new Set(), i.has(t3)) throw Error("Invalid circular reference");
        return i.add(t3), r3[e2] = c(a2(t3)), i.delete(t3), r3[e2];
      }
      switch (o2) {
        case "Date":
          r3[e2] = new Date(s[1]);
          break;
        case "Set":
          let t3 = /* @__PURE__ */ new Set();
          r3[e2] = t3;
          for (let e3 = 1; e3 < s.length; e3 += 1) t3.add(a2(s[e3]));
          break;
        case "Map":
          let i2 = /* @__PURE__ */ new Map();
          r3[e2] = i2;
          for (let e3 = 1; e3 < s.length; e3 += 2) i2.set(a2(s[e3]), a2(s[e3 + 1]));
          break;
        case "RegExp":
          r3[e2] = new RegExp(s[1], s[2]);
          break;
        case "Object": {
          let t4 = s[1];
          if (typeof n2[t4] == "object" && n2[t4][0] !== "BigInt") throw Error("Invalid input");
          r3[e2] = Object(a2(t4));
          break;
        }
        case "BigInt":
          r3[e2] = BigInt(s[1]);
          break;
        case "null":
          let c2 = /* @__PURE__ */ Object.create(null);
          r3[e2] = c2;
          for (let e3 = 1; e3 < s.length; e3 += 2) {
            if (s[e3] === "__proto__") throw Error("Cannot parse an object with a `__proto__` property");
            c2[s[e3]] = a2(s[e3 + 1]);
          }
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
        case "DataView": {
          if (n2[s[1]][0] !== "ArrayBuffer") throw Error("Invalid data");
          let t4 = globalThis[o2], i3 = a2(s[1]);
          r3[e2] = s[2] === void 0 ? new t4(i3) : new t4(i3, s[2], s[3]);
          break;
        }
        case "ArrayBuffer": {
          let t4 = s[1];
          if (typeof t4 != "string") throw Error("Invalid ArrayBuffer encoding");
          let n3 = U_(t4);
          r3[e2] = n3;
          break;
        }
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime": {
          let t4 = o2.slice(9);
          r3[e2] = Temporal[t4].from(s[1]);
          break;
        }
        case "URL": {
          let t4 = new URL(s[1]);
          r3[e2] = t4;
          break;
        }
        case "URLSearchParams": {
          let t4 = new URLSearchParams(s[1]);
          r3[e2] = t4;
          break;
        }
        default:
          throw Error("Unknown type ".concat(o2));
      }
    } else if (s[0] === P_) {
      let t3 = s[1];
      if (!Kt2(t3)) throw Error("Invalid input");
      let n3 = [];
      r3[e2] = n3, n3[I_] = void 0, delete n3[I_];
      for (let e3 = 2; e3 < s.length; e3 += 2) {
        let r4 = s[e3];
        if (!Gt2(r4) || r4 >= t3) throw Error("Invalid input");
        n3[r4] = a2(s[e3 + 1]);
      }
      n3.length = t3;
    } else {
      let t3 = Array(s.length);
      r3[e2] = t3;
      for (let e3 = 0; e3 < s.length; e3 += 1) {
        let n3 = s[e3];
        n3 !== k_ && (t3[e3] = a2(n3));
      }
    }
    else {
      let t3 = {};
      r3[e2] = t3;
      for (let e3 of Object.keys(s)) {
        if (e3 === "__proto__") throw Error("Cannot parse an object with a `__proto__` property");
        let n3 = s[e3];
        t3[e3] = a2(n3);
      }
    }
    return r3[e2];
  }
  return a2(0);
}
function rn2(e, t2) {
  let n2 = an2(!1, e, t2);
  return typeof n2 == "string" ? n2 : "[".concat(n2.join(","), "]");
}
function an2(e, t2, n2) {
  let r3 = [], i = /* @__PURE__ */ new Map(), a2 = [];
  if (n2) for (let e2 of Object.getOwnPropertyNames(n2)) a2.push({ key: e2, fn: n2[e2] });
  let o = [], s = 0;
  function c(n3, l2) {
    if (n3 === void 0) return O_;
    if (Number.isNaN(n3)) return A_;
    if (n3 === 1 / 0) return j_;
    if (n3 === -1 / 0) return M_;
    if (n3 === 0 && 1 / n3 < 0) return N_;
    if (i.has(n3)) return i.get(n3);
    l2 ??= s++, i.set(n3, l2);
    for (let { key: e2, fn: t3 } of a2) {
      let i2 = t3(n3);
      if (i2) return r3[l2] = '["'.concat(e2, '",').concat(c(i2), "]"), l2;
    }
    if (typeof n3 == "function") throw new L_("Cannot stringify a function", o, n3, t2);
    if (typeof n3 == "symbol") throw new L_("Cannot stringify a Symbol primitive", o, n3, t2);
    let u = "";
    if (Rt2(n3)) u = on2(n3);
    else if (typeof n3.then == "function") {
      if (!e) throw new L_("Cannot stringify a Promise or thenable \u2014 use stringifyAsync instead", o, n3, t2);
      u = Promise.resolve(n3).then((e2) => {
        let t3 = c(e2, l2);
        t3 < 0 && (r3[l2] = t3);
      });
    } else {
      let e2 = Bt2(n3);
      switch (e2) {
        case "Number":
        case "String":
        case "Boolean":
        case "BigInt":
          u = '["Object",'.concat(c(n3.valueOf()), "]");
          break;
        case "Date":
          u = '["Date","'.concat(isNaN(n3.getDate()) ? "" : n3.toISOString(), '"]');
          break;
        case "URL":
          u = '["URL",'.concat(Ht2(n3.toString()), "]");
          break;
        case "URLSearchParams":
          u = '["URLSearchParams",'.concat(Ht2(n3.toString()), "]");
          break;
        case "RegExp":
          let { source: r4, flags: i2 } = n3;
          u = i2 ? '["RegExp",'.concat(Ht2(r4), ',"').concat(i2, '"]') : '["RegExp",'.concat(Ht2(r4), "]");
          break;
        case "Array": {
          let e3 = !1;
          u = "[";
          for (let t3 = 0; t3 < n3.length; t3 += 1) if (t3 > 0 && (u += ","), Object.hasOwn(n3, t3)) o.push("[".concat(t3, "]")), u += c(n3[t3]), o.pop();
          else if (e3) u += k_;
          else {
            let t4 = Jt2(n3), r5 = t4.length, i3 = String(n3.length).length;
            if ((n3.length - r5) * 3 > 4 + i3 + r5 * (i3 + 1)) {
              u = "[" + P_ + "," + n3.length;
              for (let e4 = 0; e4 < t4.length; e4++) {
                let r6 = t4[e4];
                o.push("[".concat(r6, "]")), u += "," + r6 + "," + c(n3[r6]), o.pop();
              }
              break;
            } else e3 = !0, u += k_;
          }
          u += "]";
          break;
        }
        case "Set":
          u = '["Set"';
          for (let e3 of n3) u += ",".concat(c(e3));
          u += "]";
          break;
        case "Map":
          u = '["Map"';
          for (let [e3, t3] of n3) o.push(".get(".concat(Rt2(e3) ? on2(e3) : "...", ")")), u += ",".concat(c(e3), ",").concat(c(t3)), o.pop();
          u += "]";
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
        case "DataView": {
          let t3 = n3;
          u = '["' + e2 + '",' + c(t3.buffer), t3.byteLength !== t3.buffer.byteLength && (u += ",".concat(t3.byteOffset, ",").concat(t3.length)), u += "]";
          break;
        }
        case "ArrayBuffer":
          u = '["ArrayBuffer","'.concat(H_(n3), '"]');
          break;
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          u = '["'.concat(e2, '",').concat(Ht2(n3.toString()), "]");
          break;
        default:
          if (!zt2(n3)) throw new L_("Cannot stringify arbitrary non-POJOs", o, n3, t2);
          if (Ut2(n3).length > 0) throw new L_("Cannot stringify POJOs with symbolic keys", o, n3, t2);
          if (Object.getPrototypeOf(n3) === null) {
            u = '["null"';
            for (let e3 of Object.keys(n3)) {
              if (e3 === "__proto__") throw new L_("Cannot stringify objects with __proto__ keys", o, n3, t2);
              o.push(Wt2(e3)), u += ",".concat(Ht2(e3), ",").concat(c(n3[e3])), o.pop();
            }
            u += "]";
          } else {
            u = "{";
            let e3 = !1;
            for (let r5 of Object.keys(n3)) {
              if (r5 === "__proto__") throw new L_("Cannot stringify objects with __proto__ keys", o, n3, t2);
              e3 && (u += ","), e3 = !0, o.push(Wt2(r5)), u += "".concat(Ht2(r5), ":").concat(c(n3[r5])), o.pop();
            }
            u += "}";
          }
      }
    }
    return r3[l2] = u, l2;
  }
  let l = c(t2);
  return l < 0 ? "".concat(l) : r3;
}
function on2(e) {
  let t2 = typeof e;
  return t2 === "string" ? Ht2(e) : e === void 0 ? O_.toString() : e === 0 && 1 / e < 0 ? N_.toString() : t2 === "bigint" ? '["BigInt","'.concat(e, '"]') : String(e);
}
function sn2(e, t2, n2 = "lazy") {
  switch (q2.__framer_events?.push([e, t2, n2]), e) {
    case "published_site_click": {
      let { trackingId: e2, href: n3 } = t2;
      e2 && document.dispatchEvent(new CustomEvent("framer:click", { detail: { trackingId: e2, href: n3 } }));
      break;
    }
    case "published_site_form_submit": {
      let { trackingId: e2 } = t2;
      e2 && document.dispatchEvent(new CustomEvent("framer:formsubmit", { detail: { trackingId: e2 } }));
      break;
    }
    case "published_site_pageview": {
      let { framerLocale: e2 } = t2;
      document.dispatchEvent(new CustomEvent("framer:pageview", { detail: { framerLocale: e2 } }));
      break;
    }
    case "published_site_trigger_invoke": {
      let { trackingId: e2 } = t2;
      e2 && document.dispatchEvent(new CustomEvent("framer:triggerinvoke", { detail: { trackingId: e2 } }));
      break;
    }
  }
}
function cn2(e) {
  return R2(e) && (e === "" || G_.test(e));
}
function ln2() {
  return { [K_.QueryCache]: /* @__PURE__ */ new Map(), [K_.CollectionUtilsCache]: /* @__PURE__ */ new Map() };
}
function un2() {
  if (!s_) return;
  if (q_ !== void 0) return q_;
  let e = document.getElementById("__framer__handoverData");
  if (e) {
    try {
      q_ = tn2(e.text) ?? ln2();
    } catch (e2) {
      q_ = ln2(), console.warn("Failed to parse handover data. Falling back to network.", e2);
    }
    return u_(() => {
      e?.remove(), e = null;
    }), q_;
  }
}
function dn2(e, t2) {
  if (console.warn(st2("Failed to resolve raw query result from DOM during hydration for: ".concat(t2, ". This might make the page load slightly slower."))), Math.random() < 0.01) {
    let t3 = e instanceof Error && typeof e.stack == "string" ? e.stack : null;
    sn2("published_site_load_error", { message: String(e), stack: t3 });
  }
}
function fn2(e, t2) {
  let n2 = un2();
  return n2 ? n2[e].has(t2) : !1;
}
function pn2(e, t2) {
  let n2 = un2();
  if (!n2) return;
  let r3 = n2[e];
  if (!r3.has(t2)) return;
  let i = r3.get(t2);
  return r3.delete(t2), i;
}
function mn2(e) {
  return e?.id ?? T_;
}
function hn2(e, t2, n2, r3) {
  return "".concat(e, "|").concat(t2, "|").concat(n2, "|").concat(r3);
}
function gn2(e) {
  return (t2) => {
    if (!e) return;
    let n2 = e[t2];
    if (!n2) return;
    if (Z_.has(n2)) return Z_.get(n2);
    let r3 = new $_(n2, t2);
    return Z_.set(n2, r3), r3;
  };
}
function _n2({ children: e, collectionUtils: t2 }) {
  let n2 = Xe(() => ({ get: gn2(t2) }), [t2]);
  return mt(Q_.Provider, { value: n2, children: e });
}
function vn2() {
  return He(Q_);
}
function yn2(e) {
  return new Promise((t2) => {
    setTimeout(t2, e);
  });
}
function bn2() {
  return n === void 0 ? void 0 : n;
}
function xn2() {
  let e = bn2();
  return e ? ev.test(e.platform) : !1;
}
function Sn2() {
  let e = bn2();
  return e ? tv.test(e.platform) ? !0 : nv.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2 : !1;
}
function Cn2() {
  return xn2() || Sn2();
}
function wn2() {
  let e = bn2();
  return e ? rv.test(e.userAgent) : !1;
}
function Tn2() {
  let e = bn2();
  return e ? iv.test(e.userAgent) && av.test(e.vendor) && !wn2() : !1;
}
function En2() {
  let e = bn2();
  return e ? ov.test(e.userAgent) && sv.test(e.vendor) : !1;
}
function Dn2() {
  let e = bn2();
  return e ? cv.test(e.userAgent) : !1;
}
function On2() {
  return typeof document == "object";
}
function kn2() {
  let e = bn2();
  if (!e) return -1;
  let t2 = lv.exec(e.userAgent);
  return t2?.[1] ? parseFloat(t2[1]) : -1;
}
function An2() {
  let e = bn2();
  return e ? uv.test(e.userAgent) : !1;
}
function jn2() {
  return !1;
}
function Mn2() {
  let e = bn2();
  return e && dv.test(e.userAgent) ? "tablet" : e && fv.test(e.userAgent) ? "phone" : "desktop";
}
function Nn2() {
  return Mn2() === "desktop";
}
function Pn2(e) {
  return Cn2() ? e.metaKey : e.ctrlKey;
}
function Fn2() {
}
async function In2() {
}
function Ln2(e) {
  return typeof e == "function" ? e() : e;
}
function Rn2(e, t2) {
  return gv[e] > gv[t2];
}
function zn2() {
  if (!(typeof scheduler > "u")) return scheduler;
}
function Bn2(e, t2) {
  let n2 = e?.priority, r3 = zn2();
  return n2 === "background" ? t2?.() ?? yn2(1) : r3?.yield ? r3.yield(e).catch(Fn2) : r3?.postTask ? r3.postTask(Fn2, e).catch(Fn2) : t2 ? t2() : n2 === "user-blocking" ? _v : yn2(0);
}
function Vn2(e, t2, n2) {
  let r3 = -1 / 0, i, a2 = /* @__PURE__ */ new Set();
  function o() {
    for (let e2 of a2) e2();
    a2.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    On2() && (document.addEventListener("visibilitychange", s), r2.addEventListener("pagehide", o));
  }
  function l(n3) {
    return new Promise((r4) => {
      setTimeout(r4, vv), e(() => {
        Bn2(n3, t2).then(r4);
      });
    });
  }
  function u(e2) {
    return On2() ? new Promise((t3) => {
      let n3 = !0, r4 = () => {
        n3 && (n3 = !1, a2.delete(r4), t3());
      };
      a2.add(r4), s() || c(), e2.then(r4, r4);
    }) : e2;
  }
  function d(e2, n3) {
    let { continueAfter: r4, ensureContinueBeforeUnload: i2, ...a3 } = e2, o2 = n3 ?? r4 === "paint" ? l(a3) : Bn2(a3, t2);
    return i2 ? u(o2) : o2;
  }
  function f(e2, t3, n3) {
    n3 && e2.pendingPaintYieldCount++;
    let a3 = d(t3, n3), o2 = t3.signal, s2 = !0, c2 = (t4) => {
      s2 && (s2 = !1, o2?.removeEventListener("abort", l2), t4 && (r3 = performance.now()), n3 && e2.pendingPaintYieldCount--, i === e2 && e2.pendingPaintYieldCount === 0 && (i = void 0));
    }, l2 = () => c2(!1);
    return o2?.aborted ? l2() : o2?.addEventListener("abort", l2, { once: !0 }), a3.then(() => c2(!0), () => c2(!0)), a3;
  }
  function p(e2, t3) {
    let a3 = i;
    if (!a3) {
      let n3 = performance.now(), o3 = t3 ?? (e2.priority === "user-blocking" ? pv : mv), s2 = On2() && document.hidden ? hv : o3;
      if (n3 - r3 < s2) return;
      a3 = { pendingPaintYieldCount: 0 }, i = a3;
    }
    let o2 = e2.continueAfter === "paint" && (a3.pendingPaintYieldCount > 0 || n2?.() !== !1);
    return f(a3, e2, o2);
  }
  function m(e2) {
    let { batch: n3, batchDuration: r4, ...i2 } = e2 ?? {};
    return !On2() && !t2 ? n3 ? void 0 : _v : n3 ? p(i2, r4) : d(i2);
  }
  return m;
}
function Hn2(e, t2 = !1) {
  let n2 = "";
  if (r2 !== void 0) if (t2) n2 = r2.location.search;
  else {
    let e2 = r2.history?.state?.queryParamBackAnchorSearch;
    n2 = e2 === void 0 ? r2.location.search : e2 === "" ? "" : "?".concat(e2);
  }
  return n2 ? Un2(n2, e) : e;
}
function Un2(e, t2) {
  let n2 = t2.indexOf("#"), r3 = n2 === -1 ? t2 : t2.substring(0, n2), i = n2 === -1 ? "" : t2.substring(n2), a2 = r3.indexOf("?"), o = a2 === -1 ? r3 : r3.substring(0, a2), s = a2 === -1 ? "" : r3.substring(a2), c = new URLSearchParams(s), l = new URLSearchParams(e);
  for (let [e2, t3] of l) c.has(e2) || e2 !== xv && c.append(e2, t3);
  let u = c.toString();
  return u === "" ? r3 + i : o + "?" + u + i;
}
async function Wn2(e, t2, n2, r3, i, a2, o) {
  let s = e, c = !1, l = { ...a2 }, u = Array.from(s.matchAll(Sv)), d = await Promise.all(u.map(async (e2) => {
    let s2 = e2?.[0], u2 = e2?.[1];
    if (!s2 || !u2) throw Error("Failed to replace path variables: unexpected regex match group");
    let d2 = a2[u2];
    if (!d2 || !R2(d2)) throw Error("No slug found for path variable ".concat(u2));
    let f2 = o?.get(i);
    if (!f2 || !t2) return d2;
    let p2 = f2.getRecordIdBySlug(d2, t2), m2 = it2(p2) ? await p2 : p2;
    if (!m2) return d2;
    let h = f2.getSlugByRecordId(m2, n2), g = it2(h) ? await h : h;
    if (!g) {
      c = !0;
      let e3 = f2.getSlugByRecordId(m2, r3), t3 = it2(e3) ? await e3 : e3;
      return t3 && (l[u2] = t3), t3 ?? d2;
    }
    return l[u2] = g, g;
  })), f = 0, p = "", m = !1;
  for (let e2 = 0; e2 < u.length; e2++) {
    let t3 = u[e2], n3 = d[e2];
    !t3 || !n3 || (p += s.substring(f, t3.index), f = (t3.index ?? 0) + (t3[0]?.length ?? 0), p += d[e2], m = !0);
  }
  return m && (p += s.substring(f), s = p), { path: s, pathVariables: l, isMissingInLocale: c };
}
function Gn2(e, t2) {
  return t2 ? "/".concat(t2).concat(e) : e;
}
async function Kn2({ currentLocale: e, nextLocale: t2, defaultLocale: n2, route: r3, pathVariables: i, collectionUtils: a2, preserveQueryParams: o }) {
  let { path: s, pathLocalized: c } = r3, l = c?.[t2.id] ?? s, u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r3.collectionId) try {
    u = await Wn2(l, e, t2, n2, r3.collectionId, i, a2);
  } catch {
  }
  return u.path !== void 0 && (u.path = Gn2(u.path, t2.slug)), o && u.path && (u.path = Hn2(u.path, !0)), u;
}
async function qn2({ activeLocale: e, collectionUtils: t2, currentRoute: n2, pathVariables: r3 }) {
  let i = n2?.collectionId;
  if (!i) return;
  let a2 = t2?.get(i);
  if (!a2 || !r3 || !n2?.path) return;
  let o = Array.from(n2.path.matchAll(Sv)).at(-1)?.[1];
  if (!o) return;
  let s = r3[o];
  if (R2(s)) return a2.getRecordIdBySlug(s, e ?? void 0);
}
async function Jn2({ activeLocale: e, collectionUtils: t2, currentRoute: n2, pathVariables: r3 }) {
  if (!e || e.id === T_) return;
  let i = n2?.collectionId;
  if (!i) return;
  let a2 = t2?.get(i);
  if (!a2?.getContentLocaleIdByRecordId) return;
  let o = await qn2({ activeLocale: e, collectionUtils: t2, currentRoute: n2, pathVariables: r3 });
  if (o) return a2.getContentLocaleIdByRecordId(o, e);
}
async function Yn2({ activeLocale: e, defaultLocale: t2, collectionUtilsCache: n2, locales: r3, pathVariables: i, route: a2, routeId: o }) {
  if (!e || !a2) return {};
  let s = await Jn2({ activeLocale: e, collectionUtils: n2, currentRoute: a2, pathVariables: i }) ?? a2.canonicalLocaleIdByLocaleId?.[e.id], c = s ? r3.find(({ id: e2 }) => e2 === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await Kn2({ currentLocale: e, nextLocale: c, defaultLocale: t2, route: a2, routeId: o, pathVariables: i, collectionUtils: n2, preserveQueryParams: !1 });
  return Tt2(l ?? {}, i ?? {}, !1) ? { contentLocaleId: s } : { contentLocaleId: s, canonicalPathVariables: l };
}
function Xn2() {
  return y.useContext(Tv);
}
function Zn2() {
  return Xn2().activeLocale?.code ?? "en-US";
}
function Qn2() {
  let e = vn2(), { getRoute: t2 } = Ot2(), { activeLocale: n2, locales: r3 } = Xn2();
  return Ve((i, a2, o) => {
    if (!i || !t2) return;
    let s = t2(i), { pathVariables: c } = a2;
    return er2(s, { routeId: i, pathVariables: c, locale: a2.locale ?? n2 ?? void 0, locales: r3, collectionUtils: e }, o);
  }, [t2, e, n2, r3]);
}
function $n2(e, t2 = !0) {
  let n2 = Qn2();
  Ge(() => {
    if (!(!t2 || !Dv)) for (let t3 of e) n2(t3, {});
  }, [e, t2, n2]);
}
async function er2(e, t2, n2 = {}) {
  if (!Dv || !e) return;
  let { priority: r3 = "background", yieldBeforePreload: i = !0, shouldLoadRouteData: a2 = !0 } = n2, o = e.page;
  if (!o || !dt2(o)) return;
  let s = a2 && !!t2;
  if (!(o.getStatus().hasLoaded && !s)) {
    i && await bv({ priority: r3 });
    try {
      let n3 = await o.preload();
      s && t2 && n3 && await tr2(n3, e, t2, r3);
    } catch {
    }
  }
}
async function tr2(e, t2, n2, r3) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a2 } = await Yn2({ activeLocale: n2.locale ?? null, defaultLocale: n2.locales?.find((e2) => e2.id === T_), collectionUtilsCache: n2.collectionUtils, locales: n2.locales ?? [], pathVariables: n2.pathVariables, route: t2, routeId: n2.routeId }), o = { signal: n2.signal ?? new AbortController().signal, pathVariables: n2.pathVariables ?? {}, canonicalPathVariables: a2, routeId: n2.routeId, locale: n2.locale, priority: r3, collectionUtils: n2.collectionUtils };
  try {
    await i.load({}, o);
  } catch {
  }
}
function nr2(e, t2) {
  return e.replace(Sv, (e2, n2) => {
    let r3 = t2[n2];
    return typeof r3 != "string" || r3.length === 0 ? e2 : encodeURIComponent(r3);
  });
}
function rr2() {
  if (Ov) return;
  Ov = !0;
  let e = !1, t2 = () => {
    e = !0;
  };
  r2.addEventListener("popstate", t2, { once: !0 }), queueMicrotask(() => {
    if (r2.removeEventListener("popstate", t2), e) {
      let e2 = "Popstate called synchronously during pushState(). Please report this to the Framer team.";
      console.error(e2), sn2("published_site_load_recoverable_error", { message: e2 });
    }
  });
}
function ir2({ children: e, value: t2 }) {
  return mt(kv.Provider, { value: t2, children: e });
}
function ar2() {
  return y.useContext(kv);
}
function or2(e, t2, { global: n2, routes: r3 }) {
  return r3[e]?.[t2] || n2;
}
function sr2(e) {
  let t2 = Av, n2 = e.next(0), r3 = [n2.value];
  for (; !n2.done && t2 < jv; ) n2 = e.next(t2), r3.push(n2.value), t2 += Av;
  return r3.length === 1 && r3.push(n2.value), { easing: "linear(".concat(r3.join(","), ")"), duration: t2 - Av };
}
function cr2(e) {
  return [parseFloat(e), e.endsWith("px") ? "px" : "%"];
}
function lr2(e) {
  let { innerWidth: t2, innerHeight: n2 } = r2, [r3, i] = cr2(e.x), [a2, o] = cr2(e.y);
  return { x: i === "px" ? r3 : r3 / 100 * t2, y: o === "px" ? a2 : a2 / 100 * n2 };
}
function ur2(e) {
  let [t2, n2] = cr2(e);
  return n2 === "px" ? "calc(100% - ".concat(t2, "px)") : "".concat(100 - t2, "%");
}
function dr2(e) {
  let { x: t2, y: n2 } = lr2(e);
  return Math.hypot(Math.max(t2, r2.innerWidth - t2), Math.max(n2, r2.innerHeight - n2));
}
function fr2(e, t2, n2, r3) {
  let i = "\n      opacity: ".concat(e.opacity, ";\n      transform: translate(").concat(e.x, ", ").concat(e.y, ") scale(").concat(e.scale, ") rotateX(").concat(e.rotateX, "deg) rotateY(").concat(e.rotateY, "deg) rotateZ(").concat(e.rotate, "deg);\n    ");
  return e.mask && (i += r3?.makeKeyframe?.(e.mask, t2, n2) || ""), i;
}
function pr2(e) {
  return e ? Pv[e] : void 0;
}
function mr2(e, { transition: t2, ...n2 }) {
  let r3 = "view-transition-" + e, i = { duration: "0s", easing: "linear" };
  if (t2.type === "tween") i.duration = t2.duration + "s", i.easing = "cubic-bezier(".concat(t2.ease.join(","), ")");
  else if (hr2(t2)) {
    let { easing: e2, duration: n3 } = sr2(mt2({ keyframes: [0, 1], ...gr2(t2), restDelta: 1e-3, restSpeed: 1e-4 }));
    i.duration = n3 + "ms", i.easing = e2;
  }
  let a2 = pr2(n2?.mask?.type), o = fr2(n2, "start", e, a2), s = fr2({ ...Fv, mask: n2.mask }, "end", e, a2);
  return e === "exit" && ([o, s] = [s, o]), "\n        ".concat(n2.mask && a2?.makePropertyRules ? a2.makePropertyRules(n2.mask) : "", "\n\n        @keyframes ").concat(r3, " {\n            0% {\n                ").concat(o, "\n            }\n\n            100% {\n                ").concat(s, "\n            }\n        }\n\n        ::view-transition-").concat(e === "enter" ? "new" : "old", "(root) {\n            animation-name: ").concat(r3, ";\n            animation-duration: ").concat(i.duration, ";\n            animation-delay: ").concat(t2.delay, "s;\n            animation-timing-function: ").concat(i.easing, ";\n            animation-fill-mode: both;\n            ").concat(n2.mask && a2?.makeStyles ? a2.makeStyles(n2.mask, e) : "", "\n        }\n    ");
}
function hr2(e) {
  return e.type === "spring";
}
function gr2(e) {
  return e.durationBasedSpring ? { duration: e.duration * 1e3, bounce: e.bounce } : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function _r2({ exit: e = Lv, enter: t2 }) {
  let n2 = document.createElement("style");
  n2.id = Iv;
  let r3 = "\n        @media (prefers-reduced-motion) {\n            ::view-transition-group(*),\n            ::view-transition-old(*),\n            ::view-transition-new(*) {\n                animation: none !important;\n            }\n        }\n    ";
  (e.mask || t2.mask || e.opacity || t2.opacity || e.transition.delay || t2.transition.delay) && (r3 += "\n            ::view-transition-old(*),\n            ::view-transition-new(*) {\n                mix-blend-mode: normal;\n            }\n        "), r3 += "\n        ::view-transition-old(*),\n        ::view-transition-new(*) {\n            backface-visibility: hidden;\n        }\n    ", r3 += mr2("exit", e), r3 += mr2("enter", t2), n2.textContent = r3, document.head.appendChild(n2);
}
function vr2() {
  u_(() => {
    R.render(() => {
      performance.mark("framer-vt-remove");
      let e = document.getElementById(Iv);
      e && document.head.removeChild(e);
    });
  });
}
function yr2() {
  return !!document.startViewTransition;
}
function br2(e) {
  return new Promise((t2) => {
    R.render(() => {
      performance.mark("framer-vt-style"), _r2(e), t2();
    });
  });
}
async function xr2(e, t2, n2) {
  if (!yr2()) {
    e();
    return;
  }
  if (await br2(t2), n2?.aborted) return;
  performance.mark("framer-vt");
  let r3 = document.startViewTransition(async () => {
    performance.mark("framer-vt-freeze"), !n2?.aborted && (n2?.addEventListener("abort", () => r3.skipTransition()), await e());
  });
  return r3.updateCallbackDone.then(() => {
    performance.mark("framer-vt-unfreeze");
  }).catch(Rv), Promise.all([r3.ready, r3.finished]).then(() => {
    performance.mark("framer-vt-finished"), vr2();
  }).catch(Rv), r3;
}
function Sr2() {
  let e = ar2(), t2 = Qe(void 0);
  return Ge(() => {
    t2.current &&= (t2.current(), void 0);
  }), Ve((n2, r3, i, a2) => {
    let o = or2(n2, r3, e);
    if (o) {
      let e2 = new Promise((e3) => {
        t2.current = e3;
      });
      return xr2(async () => {
        i(), await e2;
      }, o, a2);
    }
    i();
  }, [e]);
}
function Cr2(e, t2) {
  u_(() => {
    let n2 = document.querySelector("link[rel='canonical']");
    if (!n2) return;
    let r3 = new URL(e, t2);
    r3.search = "", n2.setAttribute("href", r3.toString());
  });
}
function wr2(e, t2) {
  u_(() => {
    let n2 = document.querySelector("link[rel='canonical'][data-framer-generated-canonical]");
    if (!e || document.querySelector("link[rel='canonical']:not([data-framer-generated-canonical])")) {
      n2?.remove();
      return;
    }
    let r3 = new URL(e, t2 ?? document.baseURI);
    r3.search = "", r3.hash = "";
    let i = n2 ?? document.createElement("link");
    i.setAttribute("rel", "canonical"), i.setAttribute("data-framer-generated-canonical", ""), i.setAttribute("href", r3.toString()), document.head.append(i);
  });
}
function Tr2(e) {
  u_(() => {
    let t2 = Array.from(document.querySelectorAll("link[rel='alternate'][hreflang][data-framer-generated-hreflang]"));
    if (document.querySelector("link[rel='canonical']:not([data-framer-generated-canonical])")) {
      for (let e2 of t2) e2.remove();
      return;
    }
    let n2 = /* @__PURE__ */ new Map();
    for (let e2 of t2) {
      let t3 = e2.getAttribute("hreflang");
      t3 && n2.set(t3, e2);
    }
    let r3 = /* @__PURE__ */ new Set();
    for (let { href: t3, hrefLang: i } of e) {
      r3.add(i);
      let e2 = n2.get(i) ?? document.createElement("link");
      e2.setAttribute("rel", "alternate"), e2.setAttribute("data-framer-generated-hreflang", ""), e2.setAttribute("href", t3), e2.setAttribute("hreflang", i), document.head.append(e2);
    }
    for (let e2 of t2) {
      let t3 = e2.getAttribute("hreflang");
      (!t3 || !r3.has(t3)) && e2.remove();
    }
  });
}
function Er2(e, t2, n2, r3 = Ye) {
  r3(() => {
    let t3 = async (e2) => (await bv({ ...n2, continueAfter: "paint" }), e2()), r4 = t3(e);
    return () => {
      (async () => {
        let e2 = await r4;
        e2 && t3(e2);
      })();
    };
  }, t2);
}
function Dr2(e) {
  let t2 = Qe(/* @__PURE__ */ new Set());
  return Er2(() => {
    for (let e2 of t2.current) e2();
    t2.current.clear();
  }, void 0, { priority: "user-blocking" }), Ve((n2) => {
    let r3, i = new Promise((e2) => {
      r3 = e2, t2.current.add(e2);
    });
    if (!e) return { promise: i, measureDetail: n2, ignore: null };
    let a2 = "".concat(e, "-start"), o = "".concat(e, "-end"), s = !1;
    return performance.mark(a2), i.finally(() => {
      s || (performance.mark(o), performance.measure(e, { start: a2, end: o, detail: n2 }));
    }).catch((e2) => {
      console.error(e2);
    }), { promise: i, measureDetail: n2, ignore: () => {
      s = !0, r3 && (t2.current.delete(r3), r3());
    } };
  }, [e]);
}
function Or2(e) {
  return B2(e) && "routeId" in e;
}
function kr2(e = r2.history.state) {
  return Or2(e) ? e : void 0;
}
function Ar2(e) {
  return e?.entryId;
}
function jr2(e) {
  Vv = e;
}
function Mr2() {
  return Vv;
}
function Nr2() {
  return "".concat(Date.now().toString(36), "-").concat(Math.random().toString(36).slice(2));
}
function Pr2(e, t2) {
  return Fr2(e, Ar2(e) ?? Ar2(t2));
}
function Fr2(e, t2 = Nr2()) {
  return { ...e, entryId: t2 };
}
function Ir2(e, t2) {
  performance.mark("framer-history-replace"), jr2(Pr2(e, kr2())), t2 && Cr2(t2, r2.location.href);
  let n2 = !t2 || t2 === r2.location.href ? r2.History.prototype.replaceState.bind(r2.history) : r2.history.replaceState.bind(r2.history);
  try {
    n2(Vv, "", t2);
  } catch {
  }
}
function Lr2(e) {
  performance.mark("framer-history-replace"), jr2(Fr2(e)), History.prototype.replaceState.call(r2.history, Vv, "", void 0);
}
function zr2(e, t2) {
  performance.mark("framer-history-push"), jr2(Fr2(e)), Cr2(t2, r2.location.href), rr2();
  try {
    r2.history.pushState(Vv, "", t2);
  } catch {
  }
}
function Br2({ disabled: e, routeId: t2, initialPathVariables: n2, initialLocaleId: r3, initialContentLocaleId: i, initialCanonicalPathVariables: a2 }) {
  Ye(() => {
    if (e) return;
    performance.mark("framer-history-set-initial-state");
    let o = r2.location.hash ? r2.location.hash.slice(1) : void 0;
    Ir2({ ...kr2(), routeId: t2, hash: o, pathVariables: n2, localeId: r3, contentLocaleId: i, canonicalPathVariables: a2 });
  }, []);
}
function Vr2(e, t2, n2) {
  let r3 = Sr2(), i = Dr2("framer-route-change"), { onHistoryTraversal: a2, usesCustomScrollRestoration: o } = e, u = o ? "manual" : "after-transition", d = Qe(void 0), f = Ve(() => {
    d.current?.resolve(), d.current = void 0;
  }, []), p = Ve(async ({ state: e2 }) => {
    if (!Or2(e2)) return;
    let o2 = i({ popstate: !0 }), s = Ft2();
    o2.promise.finally(s), Ar2(Mr2()) !== (Ar2(e2) ?? Ar2(kr2())) && a2(), jr2(e2);
    let { routeId: c, hash: l, pathVariables: d2, localeId: p2, contentLocaleId: m2, canonicalPathVariables: h } = e2, g = R2(l) ? l : r2.location.hash ? r2.location.hash.slice(1) : void 0, _ = !1, v = () => {
      _ ||= (n2(c, R2(p2) ? p2 : void 0, g, r2.location.pathname + r2.location.search + r2.location.hash, B2(d2) ? d2 : void 0, m2, h, !0, o2, !1), !0);
    }, y2 = u === "after-transition";
    await Promise.resolve(r3(t2.current, c, v)).then((e3) => e3?.updateCallbackDone).catch(v).finally(() => {
      y2 || f();
    }), await o2.promise, y2 && f(), await r2.navigation?.transition?.finished.catch(o_), Bv(), Cr2(r2.location.href);
  }, [t2, i, a2, f, n2, r3, u]), m = Ve((e2) => {
    if (e2.navigationType !== "traverse" || !e2.canIntercept) return;
    let t3 = e2.destination?.getState();
    Or2(t3) && e2.intercept({ async handler() {
      await new Promise((e3, t4) => {
        d.current = { resolve: e3, reject: t4 };
      }), d.current = void 0;
    }, scroll: u });
  }, [u]);
  Ge(() => (r2.addEventListener("popstate", p), Hv && r2.navigation.addEventListener("navigate", m), () => {
    r2.removeEventListener("popstate", p), Hv && r2.navigation.removeEventListener("navigate", m);
  }), [p, m]);
}
async function Hr2(e, t2, n2, r3) {
  if (!e.path || !t2) return !1;
  let i = r3 + Gn2(nr2(e.path, t2), n2.slug);
  return (await fetch(i, { method: "HEAD", redirect: "manual" })).type === "opaqueredirect" ? (r2.location.href = r2.location.origin + i, !0) : !1;
}
function Ur2() {
  let e = vn2();
  return Ve((t2) => Wr2({ ...t2, collectionUtils: e }), [e]);
}
async function Wr2({ sitePrefix: e, ...t2 }) {
  let n2 = await Kn2(t2);
  if (n2) {
    try {
      localStorage.preferredLocale = t2.nextLocale.code;
    } catch {
    }
    try {
      if (!R2(n2.path)) throw Error("Expected result.path to be a string");
      if (n2.isMissingInLocale && await Hr2(t2.route, n2.pathVariables, t2.nextLocale, e)) return;
    } catch {
    }
    return n2;
  }
}
function Kr2(e) {
  let t2 = Qe(Promise.resolve()), n2 = Qe(), r3 = Ve((r4) => {
    if (r4.navigationType === "traverse" || !r4.canIntercept) return;
    let i = n2.current;
    i?.signal.addEventListener("abort", () => {
      i.abort("user aborted");
    }), r4.intercept({ handler: () => t2.current, scroll: e ? "manual" : "after-transition" });
  }, [e]);
  return Ve((e2, i, a2) => {
    if (!Hv) {
      a2?.();
      return;
    }
    t2.current = e2, n2.current = i, r2.navigation.addEventListener("navigate", r3), a2?.(), e2.finally(() => {
      t2.current === e2 && (n2.current = void 0, r2.navigation.removeEventListener("navigate", r3));
    });
  }, [r3]);
}
function qr2(e) {
  let t2 = 0, n2 = e.length;
  for (; t2 < n2 && e[t2] === "-"; ) t2++;
  for (; n2 > t2 && e[n2 - 1] === "-"; ) n2--;
  return e.slice(t2, n2);
}
function Jr2(e) {
  return qr2(e.trim().toLowerCase().replace(Uv, "-"));
}
function Yr2({ children: e, value: t2 }) {
  return mt(Gv.Provider, { value: t2, children: e });
}
function Xr2() {
  return He(Gv);
}
function Zr2(e, t2) {
  let n2 = $e(() => ({ inputs: t2, result: e() }))[0], r3 = Qe(!0), a2 = Qe(n2), o = r3.current || t2 && a2.current.inputs && Tt2(t2, a2.current.inputs, !1) ? a2.current : { inputs: t2, result: e() };
  return Ge(() => {
    r3.current = !1, a2.current = o;
  }, [o]), o.result;
}
function Qr2(e, t2) {
  return Zr2(() => e, t2);
}
function $r2() {
  return r2.location.search;
}
function ei2() {
  return "";
}
function ti2(e) {
  return qv.add(e), r2.addEventListener("popstate", e), () => {
    qv.delete(e), r2.removeEventListener("popstate", e);
  };
}
function ni2() {
  for (let e of qv) e();
}
function ri2({ children: e, routerRenderKey: t2, isNavigationCommitPending: n2 }) {
  let a2 = Xr2() === "preview", [o, c] = $e(""), u = Qe(t2);
  Kv(() => {
    u.current = t2;
  }, [t2]);
  let d = et(ti2, $r2, ei2), f = We(d), p = t2 !== We(t2), m = a2 ? o : p ? d : f, h = Ve(async (e2) => {
    if (a2) {
      ze(() => {
        c((t3) => e2(new URLSearchParams(t3)).toString());
      });
      return;
    }
    let r3 = n2(), i = t2;
    if (await bv({ continueAfter: "paint" }), r3 || n2() || u.current !== i) return;
    let o2 = kr2();
    if (!o2) return;
    let s = new URL(r2.location.href), l = e2(s.searchParams).toString();
    s.search = l;
    let d2 = o2.queryParamBackAnchorSearch, f2 = r2.location.search.slice(1), p2 = d2 === void 0 && l !== f2, m2 = d2 !== void 0 && l === d2, h2 = { ...o2, queryParamBackAnchorSearch: m2 ? void 0 : d2 ?? (p2 ? f2 : void 0) }, g = s.toString();
    p2 || m2 ? zr2(h2, g) : Ir2(h2, g), ni2();
  }, [n2, a2, t2]), _ = Zr2(() => ({ urlSearchParams: new URLSearchParams(m), replaceSearchParams: h }), [m, h]);
  return mt(Jv.Provider, { value: _, children: e });
}
function ii2(e, t2) {
  if (!e.startsWith("/") || !t2.startsWith("/")) throw Error("from/to paths are expected to be absolute");
  let [n2] = ai2(e), [r3, i] = ai2(t2), a2 = oi2(n2, r3);
  return a2 === "" && (a2 = "."), !a2.startsWith(".") && !a2.startsWith("/") && (a2 = "./" + a2), a2 + "/" + i;
}
function ai2(e) {
  let t2 = e.lastIndexOf("/");
  return [e.substring(0, t2 + 1), e.substring(t2 + 1)];
}
function oi2(e, t2) {
  if (e === t2 || (e = "/" + si2(e), t2 = "/" + si2(t2), e === t2)) return "";
  let n2 = e.length, r3 = n2 - 1, i = t2.length - 1, a2 = r3 < i ? r3 : i, o = -1, s = 0;
  for (; s < a2; s++) {
    let n3 = Zv(e, 1 + s);
    if (n3 !== Zv(t2, 1 + s)) break;
    n3 === Xv && (o = s);
  }
  if (s === a2) if (i > a2) {
    if (Zv(t2, 1 + s) === Xv) return $v(t2, 1 + s + 1);
    if (s === 0) return $v(t2, 1 + s);
  } else r3 > a2 && (Zv(e, 1 + s) === Xv ? o = s : s === 0 && (o = 0));
  let c = "";
  for (s = 1 + o + 1; s <= n2; ++s) (s === n2 || Zv(e, s) === Xv) && (c += c.length === 0 ? ".." : "/..");
  return "".concat(c).concat($v(t2, 1 + o));
}
function si2(e) {
  let t2 = "", n2 = 0, r3 = -1, i = 0, a2 = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a2 = Zv(e, o);
    else {
      if (ny(a2)) break;
      a2 = Xv;
    }
    if (ny(a2)) {
      if (!(r3 === o - 1 || i === 1)) if (i === 2) {
        if (t2.length < 2 || n2 !== 2 || Zv(t2, t2.length - 1) !== Yv || Zv(t2, t2.length - 2) !== Yv) {
          if (t2.length > 2) {
            let e2 = Qv(t2, ty);
            e2 === -1 ? (t2 = "", n2 = 0) : (t2 = $v(t2, 0, e2), n2 = t2.length - 1 - Qv(t2, ty)), r3 = o, i = 0;
            continue;
          } else if (t2.length !== 0) {
            t2 = "", n2 = 0, r3 = o, i = 0;
            continue;
          }
        }
        ey && (t2 += t2.length > 0 ? "".concat(ty, "..") : "..", n2 = 2);
      } else t2.length > 0 ? t2 += "".concat(ty).concat($v(e, r3 + 1, o)) : t2 = $v(e, r3 + 1, o), n2 = o - r3 - 1;
      r3 = o, i = 0;
    } else a2 === Yv && i !== -1 ? ++i : i = -1;
  }
  return t2;
}
function ci2(e) {
  if (!e) return "";
  let t2;
  try {
    t2 = new URL(e);
  } catch {
    return "";
  }
  return t2.pathname === "/" || r2.location.origin !== t2.origin ? "" : t2.pathname.endsWith("/") ? t2.pathname.slice(0, -1) : t2.pathname;
}
function li2(e, t2) {
  let n2 = e.replace(Sv, (e2, n3) => t2[n3] ?? e2);
  if (!n2.includes(":")) return n2;
}
function ui2(e, t2, n2) {
  let r3 = Object.assign({}, t2.elements, n2);
  if (e.startsWith(":")) {
    let n3 = e.slice(1), i2 = t2.elementPatterns?.[n3];
    if (i2) return li2(i2, r3);
  }
  if (e.includes(":")) return li2(e, r3);
  let i = t2.elements?.[e];
  return i ? li2(i, r3) : e;
}
function di2(e, { currentRoutePath: t2, currentRoutePathLocalized: n2, currentPathVariables: r3, hash: i, pathVariables: a2, hashVariables: o, relative: s = !0, preserveQueryParams: c, onlyHash: l = !1, siteCanonicalURL: u, localeId: d, localeSlug: f }) {
  let p;
  if (i && e && (p = ui2(i, e, o)), l) return p ?? "";
  let m = t2 ?? "/";
  n2 && d && (m = n2[d] ?? m), r3 && (m = m.replace(Sv, (e2, t3) => String(r3[t3] || e2)));
  let h = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? "/";
  a2 && (h = h.replace(Sv, (e2, t3) => String(a2[t3] || e2)));
  let g = !!(m === h && p), _ = !g && a2 !== void 0 && t2 !== void 0 && e?.path !== void 0 && t2 === e.path && m !== h;
  if (s) if (ry.has(m) && r2 !== void 0) {
    let e2 = ci2(u);
    h = ii2(r2.location.pathname, e2 + h);
  } else h = ii2(m, h);
  else h = Gn2(h, f);
  let v = g || _;
  return (c || v) && (h = Hn2(h, v)), p && (h = "".concat(h, "#").concat(p)), h;
}
function fi2(e) {
  return iy in e && e[iy] === 1;
}
function pi2() {
  if (!ay) return;
  sy = !0, performance.mark("framer-react-event-handling-start");
  let e = { capture: !0 }, t2 = document.body;
  ay.forEach((n2) => t2.addEventListener(n2, oy, e));
}
function mi2() {
  return Ge(() => {
    if (!sy || !ay) return;
    let e = { capture: !0 }, t2 = document.body;
    ay.forEach((n2) => t2.removeEventListener(n2, oy, e)), ay = void 0, performance.mark("framer-react-event-handling-end");
  }, []), null;
}
function hi2(e) {
  let t2 = !1;
  return function(...n2) {
    if (!t2) return t2 = !0, e.apply(this, n2);
  };
}
function gi2(e, t2, n2) {
  try {
    performance.measure(e, t2, n2);
  } catch (t3) {
    console.warn("Could not measure ".concat(e), t3);
  }
}
function _i2() {
  Dy = new Ey(), Dy.render.markStart();
}
function vi2() {
  Je(() => {
    Dy?.useInsertionEffects.markRouterStart();
  }, []), Ye(() => {
    Dy?.useLayoutEffects.markRouterStart();
  }, []), Ge(() => {
    Dy?.useEffects.markRouterStart();
  }, []);
}
function yi2() {
  Je(() => {
    Dy?.render.markEnd(), Dy?.useInsertionEffects.markStart();
  }, []), Ye(() => {
    if (Dy?.useLayoutEffects.markStart(), document.visibilityState !== "visible") {
      Oy = !0;
      return;
    }
    R.read(() => {
      Dy?.browserRendering.requestAnimationFrame.markStart(), Dy?.unattributedHydrationOverhead.measure();
    });
  }, []), Ge(() => {
    Dy?.useEffects.markStart(), Dy?.browserRendering.hasStarted || (Dy?.mutationEffects.measure(), Dy?.useEffects.markAreSynchronous());
  }, []);
}
function bi2() {
  Je(() => {
    Dy?.useInsertionEffects.markEnd();
  }, []), Ye(() => {
    Dy?.useLayoutEffects.markEnd(), !(Oy || document.visibilityState !== "visible") && R.read(() => {
      Dy?.browserRendering.requestAnimationFrame.markEnd(), bv().then(() => {
        Dy?.browserRendering.layoutStylePaint.markEnd();
      });
    });
  }, []), Ge(() => {
    Dy?.useEffects.markEnd();
  }, []);
}
function xi2() {
  return yi2(), null;
}
function Si2() {
  return bi2(), null;
}
function Ci2(e, t2) {
  let n2 = { style: t2, "data-framer-root": "" };
  return y.isValidElement(e) ? y.cloneElement(e, n2) : mt(e, { ...n2 });
}
function wi2() {
  return My;
}
function Ti2(e) {
  if (Ny?.lastRoutes !== e) {
    let t2 = {}, n2 = {}, r3 = [], i = {}, a2 = e;
    for (let r4 in e) {
      let i2 = e[r4];
      V2(i2, "route must be defined");
      let { path: a3, pathLocalized: o } = i2;
      if (a3 && (t2[a3] = { path: a3, depth: Oi2(a3), routeId: r4 }, o)) for (let e2 in o) {
        let t3 = o[e2];
        V2(t3, "localizedPath must be defined");
        let i3 = Oi2(t3), a4 = n2[e2] ||= {};
        a4[t3] = { path: t3, depth: i3, routeId: r4 };
      }
    }
    r3 = Object.values(t2), r3.sort(({ depth: e2 }, { depth: t3 }) => t3 - e2);
    for (let e2 in n2) {
      let t3 = n2[e2];
      if (!t3) continue;
      let r4 = Object.values(t3);
      r4.sort(({ depth: e3 }, { depth: t4 }) => t4 - e3), i[e2] = r4;
    }
    Ny = { pathRoutes: t2, pathRoutesLocalized: n2, paths: r3, pathsLocalized: i, lastRoutes: a2 };
  }
  return { pathRoutes: Ny.pathRoutes, paths: Ny.paths, pathRoutesLocalized: Ny.pathRoutesLocalized, pathsLocalized: Ny.pathsLocalized };
}
function Ei2(e, t2, n2 = !0, r3 = wi2()) {
  return Di2(e, t2, r3, n2);
}
function Di2(e, t2, n2, r3 = !0) {
  let { pathRoutes: i, paths: a2, pathRoutesLocalized: o, pathsLocalized: s } = Ti2(e), c, l, u = !1;
  if (n2.length > 0) {
    let e2 = t2.split("/").find(Boolean);
    if (e2 && (c = n2.find(({ slug: t3 }) => t3 === e2), c && (l = c.id, t2 = t2.substring(c.slug.length + 1), u = !0)), !l) {
      let e3 = n2.find(({ slug: e4 }) => e4 === "");
      e3 && (l = e3.id);
    }
  }
  if (l && u) {
    let e2 = o[l], n3 = e2 ? e2[t2] : void 0;
    if (n3) {
      let e3 = ki2(t2, n3.path);
      if (e3.isMatch) return { routeId: n3.routeId, localeId: l, pathVariables: e3.pathVariables };
    }
  }
  let d = i[t2];
  if (d) {
    let e2 = ki2(t2, d.path);
    if (e2.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e2.pathVariables };
  }
  if (l && u) {
    let e2 = s[l];
    if (e2) for (let { path: n3, routeId: r4 } of e2) {
      let e3 = ki2(t2, n3);
      if (e3.isMatch) return { routeId: r4, localeId: l, pathVariables: e3.pathVariables };
    }
  }
  for (let { path: e2, routeId: n3 } of a2) {
    let r4 = ki2(t2, e2);
    if (r4.isMatch) return { routeId: n3, localeId: l, pathVariables: r4.pathVariables };
  }
  if (!r3) throw Error("No exact match found for path");
  let f = i["/"];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error("Router should not have undefined routes");
  return { routeId: p, localeId: l };
}
function Oi2(e) {
  let t2 = e.replace(/^\/|\/$/gu, "");
  return t2 === "" ? 0 : t2.split("/").length;
}
function ki2(e, t2) {
  let n2 = [], r3 = Ai2(t2).replace(Sv, (e2, t3) => (n2.push(t3), "([^/]+)")), i = RegExp(r3 + "$"), a2 = e.match(i);
  if (!a2) return { isMatch: !1 };
  if (a2.length === 1) return { isMatch: !0 };
  let o = {}, s = a2.slice(1);
  for (let e2 = 0; e2 < n2.length; ++e2) {
    let t3 = n2[e2];
    if (t3 === void 0) continue;
    let r4 = s[e2], i2 = o[t3];
    if (i2) {
      if (i2 !== r4) return { isMatch: !1 };
      continue;
    }
    if (r4 === void 0) throw Error("Path variable values cannot be undefined");
    o[t3] = r4;
  }
  return { isMatch: !0, pathVariables: o };
}
function Ai2(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, "\\$&").replace(/-/gu, "\\x2d");
}
function ji2(e) {
  return e.startsWith('"') && e.endsWith('"') ? e.slice(1, -1) : e;
}
function Mi2(e) {
  let t2 = /* @__PURE__ */ new Map();
  if (!e) return t2;
  for (let n2 of e.split(",")) {
    let [e2, ...r3] = n2.split(";"), i = e2?.trim().toLowerCase();
    if (!i) continue;
    let a2 = "";
    for (let e3 of r3) {
      let t3 = e3.indexOf("=");
      t3 !== -1 && e3.slice(0, t3).trim().toLowerCase() === "desc" && (a2 = ji2(e3.slice(t3 + 1).trim()));
    }
    t2.set(i, a2);
  }
  return t2;
}
function Ni2(e, t2) {
  let n2 = e.toLowerCase(), r3 = Mi2(t2).get(n2);
  if (r3 !== void 0) return { name: n2, description: r3 };
}
function Pi2(e) {
  if (r2 === void 0 || typeof performance > "u" || !("PerformanceServerTiming" in r2)) return;
  let t2 = performance.getEntriesByType("navigation")[0]?.serverTiming;
  if (!t2 || t2.length === 0) return;
  let n2 = t2.find((t3) => t3.name === e);
  if (n2) return { name: n2.name, description: n2.description };
}
function Fi2() {
  let e = Pi2("abtests");
  return new URLSearchParams(e?.description);
}
function Ii2(e, t2, n2) {
  let r3 = e[n2];
  if (!r3) return;
  let i = r3.abTestingParentId ?? n2, a2 = e[i];
  if (!a2) return;
  let { abTestingParentId: o, ...s } = r3, c = a2.elements || r3.elements ? { ...a2.elements, ...r3.elements } : void 0;
  e[i] = { ...s, includedLocales: a2.includedLocales, elements: c, abTestingVariantId: n2, abTestId: t2 };
}
function Li2(e, t2) {
  for (let [n2, r3] of t2) Ii2(e, n2, r3);
}
function Ri2(e) {
  for (let t2 in e) e[t2]?.abTestingParentId && delete e[t2];
}
function zi2(e, t2) {
  if (!e[t2] || !e[t2].abTestingParentId) return;
  let n2 = e[t2].abTestingParentId, r3 = e[n2], { abTestingParentId: i, ...a2 } = e[t2], o = r3?.elements || a2.elements ? { ...r3?.elements, ...a2.elements } : void 0;
  e[n2] = { ...a2, includedLocales: r3?.includedLocales, elements: o, abTestingVariantId: t2 };
}
function Bi2(e, t2) {
  if (r2 === void 0) return t2;
  let n2 = t2;
  if (t2) {
    zi2(e, t2);
    let r3 = e[t2]?.abTestingParentId;
    r3 && (n2 = r3);
  }
  return Li2(e, Fi2()), Ri2(e), n2;
}
function Hi2(e, ...t2) {
  Py.has(e) || (Py.add(e), console.warn(e, ...t2));
}
function Ui2(e, t2, n2) {
  Hi2("Deprecation warning: ".concat(e, " will be removed in version ").concat(t2).concat(n2 ? ", use ".concat(n2, " instead") : "", "."));
}
function Wi2(e) {
  return typeof e == "object" && !!e && Ly in e && e[Ly] instanceof Function && Ry in e && e[Ry] instanceof Function;
}
function Gi2(e, t2) {
  return { interpolate(e2, n2) {
    let r3 = e2.get(), i = n2.get(), a2 = Iy(r3);
    return (e3) => {
      let n3 = t2.interpolate(r3, i)(e3);
      return a2.set(n3), a2;
    };
  }, difference(e2, n2) {
    let r3 = e2.get();
    return t2.difference(r3, n2.get());
  } };
}
function Ki2(e, t2) {
  let n2 = 10 ** Math.round(Math.abs(t2));
  return Math.round(e * n2) / n2;
}
function qi2(e, t2) {
  return t2 === 0 ? Math.round(e) : (t2 -= t2 | 0, t2 < 0 && (t2 = 1 - t2), Math.round(e - t2) + t2);
}
function Ji2(e) {
  return Math.round(e * 2) / 2;
}
function Yi2(e, t2) {
  return { x: e, y: t2 };
}
function Xi2(e, t2, n2, r3 = !1) {
  let [i, a2] = t2, [o, s] = n2, c = a2 - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + (e - i) / c * l;
  if (r3 === !0) if (o < s) {
    if (u < o) return o;
    if (u > s) return s;
  } else {
    if (u > o) return o;
    if (u < s) return s;
  }
  return u;
}
function Zi2(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Qi2(e) {
  let t2 = $i2(e);
  return t2 === void 0 ? 0 : e.includes("%") ? t2 / 100 : t2;
}
function $i2(e) {
  let t2 = /\d?\.?\d+/u.exec(e);
  return t2 ? Number(t2[0]) : void 0;
}
function ea2(e, t2, n2) {
  return Hy.rgb_r = e / 255, Hy.rgb_g = t2 / 255, Hy.rgb_b = n2 / 255, Hy.rgbToHsluv(), { h: Hy.hsluv_h, s: Hy.hsluv_s, l: Hy.hsluv_l };
}
function ta2(e, t2, n2, r3 = 1) {
  return Hy.hsluv_h = e, Hy.hsluv_s = t2, Hy.hsluv_l = n2, Hy.hsluvToRgb(), { r: Hy.rgb_r * 255, g: Hy.rgb_g * 255, b: Hy.rgb_b * 255, a: r3 };
}
function na2(e, t2, n2, r3) {
  let i = Math.round(e), a2 = Math.round(t2 * 100), o = Math.round(n2 * 100);
  return r3 === void 0 || r3 === 1 ? "hsv(" + i + ", " + a2 + "%, " + o + "%)" : "hsva(" + i + ", " + a2 + "%, " + o + "%, " + r3 + ")";
}
function ra2(e, t2, n2) {
  return { r: Zi2(e) ? ua2(e, 255) * 255 : 0, g: Zi2(t2) ? ua2(t2, 255) * 255 : 0, b: Zi2(n2) ? ua2(n2, 255) * 255 : 0 };
}
function ia2(e, t2, n2, r3) {
  let i = [pa2(Math.round(e).toString(16)), pa2(Math.round(t2).toString(16)), pa2(Math.round(n2).toString(16))];
  return r3 && i[0].charAt(0) === i[0].charAt(1) && i[1].charAt(0) === i[1].charAt(1) && i[2].charAt(0) === i[2].charAt(1) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function aa2(e, t2, n2) {
  let r3, i, a2 = ua2(e, 255), o = ua2(t2, 255), s = ua2(n2, 255), c = Math.max(a2, o, s), l = Math.min(a2, o, s), u = i = r3 = (c + l) / 2;
  if (c === l) u = i = 0;
  else {
    let e2 = c - l;
    switch (i = r3 > 0.5 ? e2 / (2 - c - l) : e2 / (c + l), c) {
      case a2:
        u = (o - s) / e2 + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a2) / e2 + 2;
        break;
      case s:
        u = (a2 - o) / e2 + 4;
        break;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r3 };
}
function oa2(e, t2, n2) {
  return n2 < 0 && (n2 += 1), n2 > 1 && --n2, n2 < 1 / 6 ? e + (t2 - e) * 6 * n2 : n2 < 1 / 2 ? t2 : n2 < 2 / 3 ? e + (t2 - e) * (2 / 3 - n2) * 6 : e;
}
function sa2(e, t2, n2) {
  let r3, i, a2;
  if (e = ua2(e, 360), t2 = ua2(t2 * 100, 100), n2 = ua2(n2 * 100, 100), t2 === 0) r3 = i = a2 = n2;
  else {
    let o = n2 < 0.5 ? n2 * (1 + t2) : n2 + t2 - n2 * t2, s = 2 * n2 - o;
    r3 = oa2(s, o, e + 1 / 3), i = oa2(s, o, e), a2 = oa2(s, o, e - 1 / 3);
  }
  return { r: r3 * 255, g: i * 255, b: a2 * 255 };
}
function ca2(e, t2, n2) {
  e = ua2(e, 255), t2 = ua2(t2, 255), n2 = ua2(n2, 255);
  let r3 = Math.max(e, t2, n2), i = Math.min(e, t2, n2), a2 = r3 - i, o = 0, s = r3 === 0 ? 0 : a2 / r3, c = r3;
  if (r3 === i) o = 0;
  else {
    switch (r3) {
      case e:
        o = (t2 - n2) / a2 + (t2 < n2 ? 6 : 0);
        break;
      case t2:
        o = (n2 - e) / a2 + 2;
        break;
      case n2:
        o = (e - t2) / a2 + 4;
        break;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function la2(e, t2, n2) {
  e = ua2(e, 360) * 6, t2 = ua2(t2 * 100, 100), n2 = ua2(n2 * 100, 100);
  let r3 = Math.floor(e), i = e - r3, a2 = n2 * (1 - t2), o = n2 * (1 - i * t2), s = n2 * (1 - (1 - i) * t2), c = r3 % 6, l = [n2, o, a2, a2, s, n2][c], u = [s, n2, n2, o, a2, a2][c], d = [a2, a2, s, n2, n2, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function ua2(e, t2) {
  let n2, r3;
  if (n2 = typeof t2 == "string" ? parseFloat(t2) : t2, typeof e == "string") {
    da2(e) && (e = "100%");
    let t3 = fa2(e);
    r3 = Math.min(n2, Math.max(0, parseFloat(e))), t3 && (r3 = Math.floor(r3 * n2) / 100);
  } else r3 = e;
  return Math.abs(r3 - n2) < 1e-6 ? 1 : r3 % n2 / n2;
}
function da2(e) {
  return typeof e == "string" && e.includes(".") && parseFloat(e) === 1;
}
function fa2(e) {
  return typeof e == "string" && e.includes("%");
}
function pa2(e) {
  return e.length === 1 ? "0" + e : "" + e;
}
function ma2(e) {
  if (e.includes("gradient(") || e.includes("var(")) return !1;
  let t2 = e.replace(/^[\s,#]+/u, "").trimEnd().toLowerCase(), n2 = By[t2];
  if (n2 && (t2 = n2), t2 === "transparent") return { r: 0, g: 0, b: 0, a: 0, format: "name" };
  let r3;
  return (r3 = Uy.rgb.exec(t2)) ? { r: parseInt(r3[1] ?? ""), g: parseInt(r3[2] ?? ""), b: parseInt(r3[3] ?? ""), a: 1, format: "rgb" } : (r3 = Uy.rgba.exec(t2)) ? { r: parseInt(r3[1] ?? ""), g: parseInt(r3[2] ?? ""), b: parseInt(r3[3] ?? ""), a: parseFloat(r3[4] ?? ""), format: "rgb" } : (r3 = Uy.hsl.exec(t2)) ? { h: parseInt(r3[1] ?? ""), s: Qi2(r3[2] ?? ""), l: Qi2(r3[3] ?? ""), a: 1, format: "hsl" } : (r3 = Uy.hsla.exec(t2)) ? { h: parseInt(r3[1] ?? ""), s: Qi2(r3[2] ?? ""), l: Qi2(r3[3] ?? ""), a: parseFloat(r3[4] ?? ""), format: "hsl" } : (r3 = Uy.hsv.exec(t2)) ? { h: parseInt(r3[1] ?? ""), s: Qi2(r3[2] ?? ""), v: Qi2(r3[3] ?? ""), a: 1, format: "hsv" } : (r3 = Uy.hsva.exec(t2)) ? { h: parseInt(r3[1] ?? ""), s: Qi2(r3[2] ?? ""), v: Qi2(r3[3] ?? ""), a: parseFloat(r3[4] ?? ""), format: "hsv" } : (r3 = Uy.hex8.exec(t2)) ? { r: ha2(r3[1] ?? ""), g: ha2(r3[2] ?? ""), b: ha2(r3[3] ?? ""), a: ga2(r3[4] ?? ""), format: n2 ? "name" : "hex" } : (r3 = Uy.hex6.exec(t2)) ? { r: ha2(r3[1] ?? ""), g: ha2(r3[2] ?? ""), b: ha2(r3[3] ?? ""), a: 1, format: n2 ? "name" : "hex" } : (r3 = Uy.hex4.exec(t2)) ? { r: ha2("".concat(r3[1]).concat(r3[1])), g: ha2("".concat(r3[2]).concat(r3[2])), b: ha2("".concat(r3[3]).concat(r3[3])), a: ga2(r3[4] + "" + r3[4]), format: n2 ? "name" : "hex" } : (r3 = Uy.hex3.exec(t2)) ? { r: ha2("".concat(r3[1]).concat(r3[1])), g: ha2("".concat(r3[2]).concat(r3[2])), b: ha2("".concat(r3[3]).concat(r3[3])), a: 1, format: n2 ? "name" : "hex" } : !1;
}
function ha2(e) {
  return parseInt(e, 16);
}
function ga2(e) {
  return ha2(e) / 255;
}
function _a2(e) {
  let t2 = Wy.exec(e);
  if (!t2) return null;
  let { r: n2 = "0", g: r3 = "0", b: i = "0", a: a2 } = t2.groups ?? {};
  return { r: parseFloat(n2), g: parseFloat(r3), b: parseFloat(i), a: a2 ? parseFloat(a2) : 1 };
}
function va2(e = 0) {
  let t2 = Math.abs(e);
  return t2 <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t2 + 0.055) / 1.055) ** 2.4;
}
function ya2({ r: e, g: t2, b: n2, a: r3 }) {
  return { r: va2(e), g: va2(t2), b: va2(n2), a: r3 };
}
function ba2(e = 0) {
  let t2 = Math.abs(e);
  return t2 > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * t2 ** (1 / 2.4) - 0.055) : e * 12.92;
}
function xa2({ r: e, g: t2, b: n2, a: r3 }) {
  return { r: ba2(e), g: ba2(t2), b: ba2(n2), a: r3 };
}
function Sa2({ r: e, g: t2, b: n2, a: r3 }) {
  let i = Math.max(e, t2, n2), a2 = Math.min(e, t2, n2), o = { h: 0, s: i === 0 ? 0 : 1 - a2 / i, v: i, a: r3 };
  return i - a2 !== 0 && (o.h = (i === e ? (t2 - n2) / (i - a2) + (t2 < n2 ? 6 : 0) : i === t2 ? (n2 - e) / (i - a2) + 2 : (e - t2) / (i - a2) + 4) * 60), o;
}
function Ca2(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function wa2({ h: e = 0, s: t2 = 0, v: n2 = 0, a: r3 = 1 }) {
  let i = Ca2(e), a2 = Math.abs(i / 60 % 2 - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n2, g: n2 * (1 - t2 * a2), b: n2 * (1 - t2), a: r3 };
    case 1:
      return { r: n2 * (1 - t2 * a2), g: n2, b: n2 * (1 - t2), a: r3 };
    case 2:
      return { r: n2 * (1 - t2), g: n2, b: n2 * (1 - t2 * a2), a: r3 };
    case 3:
      return { r: n2 * (1 - t2), g: n2 * (1 - t2 * a2), b: n2, a: r3 };
    case 4:
      return { r: n2 * (1 - t2 * a2), g: n2 * (1 - t2), b: n2, a: r3 };
    case 5:
      return { r: n2, g: n2 * (1 - t2), b: n2 * (1 - t2 * a2), a: r3 };
    default:
      return { r: n2 * (1 - t2), g: n2 * (1 - t2), b: n2 * (1 - t2), a: r3 };
  }
}
function Ta2(e) {
  return Jy(qy(e));
}
function Ea2(e) {
  return Ky(Gy(e));
}
function Da2(e, t2, n2, r3 = 1) {
  let i;
  return typeof e == "number" && !Number.isNaN(e) && typeof t2 == "number" && !Number.isNaN(t2) && typeof n2 == "number" && !Number.isNaN(n2) ? i = Aa2({ r: e, g: t2, b: n2, a: r3 }) : typeof e == "string" ? i = Oa2(e) : typeof e == "object" && (i = e.hasOwnProperty("r") && e.hasOwnProperty("g") && e.hasOwnProperty("b") ? Aa2(e) : ja2(e)), i;
}
function Oa2(e) {
  let t2 = ma2(e);
  if (t2) return t2.format === "hsl" ? ja2(t2) : t2.format === "hsv" ? ka2(t2) : Aa2(t2);
}
function ka2(e) {
  let t2 = la2(e.h, e.s, e.v);
  return { ...aa2(t2.r, t2.g, t2.b), ...t2, format: "rgb", a: e.a === void 0 ? 1 : Ma2(e.a) };
}
function Aa2(e) {
  let t2 = ra2(e.r, e.g, e.b);
  return { ...aa2(t2.r, t2.g, t2.b), ...t2, format: "rgb", a: e.a === void 0 ? 1 : Ma2(e.a) };
}
function ja2(e) {
  let t2, n2, r3, i = { r: 0, g: 0, b: 0 }, a2 = { h: 0, s: 0, l: 0 };
  return t2 = Zi2(e.h) ? e.h : 0, t2 = (t2 + 360) % 360, n2 = Zi2(e.s) ? e.s : 1, typeof e.s == "string" && (n2 = $i2(e.s)), r3 = Zi2(e.l) ? e.l : 0.5, typeof e.l == "string" && (r3 = $i2(e.l)), i = sa2(t2, n2, r3), a2 = { h: t2, s: n2, l: r3 }, { ...i, ...a2, a: e.a === void 0 ? 1 : e.a, format: "hsl" };
}
function Ma2(e) {
  return e = parseFloat(e), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e;
}
function Na2() {
  return q2.location.origin === "https://screenshot.framer.invalid";
}
function Pa2({ children: e }) {
  if (He(cb).top) return mt(pt, { children: e });
  let n2 = Qe({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {}, count: { byId: {}, byName: {} } }), r3 = Qe({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }), i = Qe(/* @__PURE__ */ new Set()).current, a2 = Qe({ getLayoutId: Ve(({ id: e2, name: t2, duplicatedFrom: a3 }) => {
    if (!e2) return null;
    let o = t2 ? "byName" : "byId", s = n2.current[o][e2];
    if (s) return s;
    let c = t2 || e2;
    if (!a3 && !i.has(c) && (!n2.current.byLayoutId[c] || n2.current.byLayoutId[c] === c)) return n2.current.count[o][c] === void 0 && (n2.current.count[o][c] = 0, n2.current.byLayoutId[c] = c, r3.current[o][e2] = c), i.add(c), c;
    let l;
    if (a3?.length) for (let s2 = a3.length - 1; s2 >= 0; s2--) {
      let c2 = a3[s2];
      V2(!!c2, "duplicatedId must be defined");
      let u2 = n2.current[o][c2], d2 = n2.current.byLastId[c2];
      if (d2 && !l) {
        let e3 = n2.current.byLayoutId[d2], r4 = !e3 || e3 === t2;
        d2 && !i.has(d2) && (!t2 || r4) && (l = [d2, c2]);
      }
      let f2 = u2 ? n2.current.byLayoutId[u2] : void 0, p2 = !f2 || f2 === t2;
      if (u2 && !i.has(u2) && (!t2 || p2)) return r3.current[o][e2] = u2, r3.current.byLastId[c2] = u2, i.add(u2), u2;
    }
    let u = n2.current.byLastId[e2];
    if (u && !i.has(u)) return i.add(u), r3.current.byId[e2] = u, u;
    if (l) {
      let [t3, n3] = l;
      return r3.current[o][e2] = t3, r3.current.byLastId[n3] = t3, i.add(t3), t3;
    }
    let d = n2.current.byPossibleId[e2];
    if (d && !i.has(d)) return i.add(d), r3.current.byId[e2] = d, d;
    let f = a3?.[0], p = t2 || f || e2, { layoutId: m, value: h } = Fa2(p, (n2.current.count[o][p] ?? -1) + 1, i);
    if (n2.current.count[o][p] = h, r3.current[o][e2] = m, a3?.length && !t2) {
      let e3 = a3[a3.length - 1];
      if (e3 && (r3.current.byLastId[e3] = m), a3.length > 1) for (let e4 = 0; e4 < a3.length - 1; e4++) {
        let t3 = a3[e4];
        t3 !== void 0 && (r3.current.byPossibleId[t3] || (r3.current.byPossibleId[t3] = m));
      }
    }
    return r3.current.byLayoutId[m] = c, i.add(m), m;
  }, []), persistLayoutIdCache: Ve(() => {
    n2.current = { byId: { ...n2.current.byId, ...r3.current.byId }, byLastId: { ...n2.current.byLastId, ...r3.current.byLastId }, byPossibleId: { ...n2.current.byPossibleId, ...r3.current.byPossibleId }, byName: { ...n2.current.byName, ...r3.current.byName }, byLastName: { ...n2.current.byLastName, ...r3.current.byLastName }, byLayoutId: { ...n2.current.byLayoutId, ...r3.current.byLayoutId }, count: { ...n2.current.count, byName: {} } }, r3.current = { byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }, i.clear();
  }, []), top: !0, enabled: !0 }).current;
  return mt(cb.Provider, { value: a2, children: e });
}
function Fa2(e, t2, n2) {
  let r3 = t2, i = r3 ? "".concat(e, "-").concat(r3) : e;
  for (; n2.has(i); ) r3++, i = "".concat(e, "-").concat(r3);
  return { layoutId: i, value: r3 };
}
function Ia2({ enabled: e = !0, ...n2 }) {
  let r3 = He(cb), i = Xe(() => ({ ...r3, enabled: e }), [e]);
  return mt(cb.Provider, { ...n2, value: i });
}
function La2(e) {
  let t2 = Qe(null);
  return t2.current === null && (t2.current = e()), t2.current;
}
function Ra2(e) {
  let { error: t2, file: n2 } = e, r3 = n2 ? "Error in ".concat(za2(n2)) : "Error", i = t2 instanceof Error ? t2.message : "" + t2;
  return ht("div", { style: ub, children: [mt("div", { className: "text", style: fb, children: r3 }), i && mt("div", { className: "text", style: pb, children: i })] });
}
function za2(e) {
  return e.startsWith("./") ? e.replace("./", "") : e;
}
function Ba2() {
  let e = Y2.current();
  return e === Y2.canvas || e === Y2.export;
}
function Va2() {
  let [e] = $e(() => Ba2());
  return e;
}
function Ha2(e) {
  let t2 = Object.create(Object.prototype);
  return (n2) => (t2[n2] === void 0 && (t2[n2] = e(n2)), t2[n2]);
}
function Ua2(e, t2) {
  if (e === void 0 || t2 === void 0) return;
  let n2 = e, r3 = t2, i = 0;
  t2 > e && (n2 = t2, r3 = e, i = 1);
  let a2 = n2 / r3, o = [];
  for (let e2 of wb) {
    if (n2 <= e2) return o;
    o.push({ maxSideSize: e2, width: i === 0 ? e2 : Math.trunc(e2 / a2) });
  }
  return o;
}
function Wa2(e, t2) {
  try {
    let n2 = new URL(e);
    return t2 ? n2.searchParams.set("scale-down-to", "".concat(t2)) : n2.searchParams.delete("scale-down-to"), n2.toString();
  } catch {
    return e;
  }
}
function Ga2(e, t2, n2) {
  if (!n2 || n2.length === 0 || !t2.pixelWidth) return;
  let r3 = [];
  for (let t3 of n2) {
    if (t3.width < Tb) continue;
    let n3 = Wa2(e, t3.maxSideSize);
    r3.push("".concat(n3, " ").concat(t3.width, "w"));
  }
  return r3.push("".concat(Wa2(e, null), " ").concat(t2.pixelWidth, "w")), r3.join(", ") || void 0;
}
function Ka2(e, t2, n2) {
  if (!t2.pixelWidth || !t2.pixelHeight || !n2?.width || !n2?.height) return;
  let r3 = [], i = Math.max(t2.pixelWidth, t2.pixelHeight), a2 = Math.max(n2.width / t2.pixelWidth, n2.height / t2.pixelHeight);
  for (let t3 of Cb) {
    let n3 = Wa2(e, Math.round(i * t3 * a2));
    r3.push({ src: n3, scale: t3 });
  }
  return r3;
}
function qa2(e, t2, n2) {
  if (!["auto", "lossless"].includes(t2.preferredSize ?? "")) return { src: n2, srcSet: void 0 };
  if (e) {
    let r3 = Ka2(n2, t2, e);
    if (!r3?.length) return { src: n2, srcSet: void 0 };
    let [i, ...a2] = r3;
    return { src: i?.src, srcSet: a2.map(({ src: e2, scale: t3 }) => "".concat(e2, " ").concat(t3, "x")).join(", ") };
  } else return { src: n2, srcSet: Ga2(n2, t2, Ua2(t2.pixelWidth, t2.pixelHeight)) };
}
function Ja2() {
  return { backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: at2(xb.imagePlaceholderSvg) };
}
function Ya2(e) {
  switch (e) {
    case "fit":
      return "contain";
    case "stretch":
      return "fill";
    default:
      return "cover";
  }
}
function Xa2(e, t2) {
  let n2 = e ?? "center", r3 = t2 ?? "center";
  return n2 === "center" && r3 === "center" ? "center" : n2 + " " + r3;
}
function Za2(e) {
  return { display: "block", width: "100%", height: "100%", ...Sb, objectPosition: Xa2(e.positionX, e.positionY), objectFit: Ya2(e.fit) };
}
function Qa2(e) {
  let t2 = y.useRef(e ? "auto" : "async"), n2 = Ve((e2) => {
    t2.current = "auto", e2.decoding = "auto";
  }, []), r3 = Ve((e2) => {
    n2(e2.currentTarget);
  }, [n2]), i = Ve((e2) => {
    e2?.complete && n2(e2);
  }, [n2]);
  return { decoding: t2.current, onImageLoad: r3, onImageMount: i };
}
function $a2({ image: e, containerSize: t2, nodeId: n2, alt: r3, draggable: i, avoidAsyncDecoding: a2 }) {
  let o = xb.useImageSource(e, t2, n2), s = Za2(e), { decoding: c, onImageLoad: l, onImageMount: u } = Qa2(a2), { srcSet: d, src: f } = "srcSet" in e ? { src: o, srcSet: e.srcSet } : qa2(e.nodeFixedSize, e, o);
  return mt("img", { suppressHydrationWarning: !0, ref: u, decoding: c, fetchpriority: e.fetchPriority, loading: e.loading, width: e.pixelWidth, height: e.pixelHeight, sizes: d ? e.sizes : void 0, srcSet: d, src: f, onLoad: l, alt: r3 ?? e.alt ?? "", style: s, draggable: i });
}
function eo2({ image: e, containerSize: t2, nodeId: n2 }) {
  let r3 = y.useRef(null), i = xb.useImageElement(e, t2, n2), a2 = Za2(e);
  return y.useLayoutEffect(() => {
    let e2 = r3.current;
    if (e2 !== null) return e2.appendChild(i), () => {
      e2.removeChild(i);
    };
  }, [i]), Object.assign(i.style, a2), mt("div", { ref: r3, style: { display: "contents", ...Sb } });
}
function to2({ nodeId: e, image: t2, containerSize: n2 }) {
  let r3 = y.useRef(null), i = xb.useImageSource(t2, n2, e);
  return y.useLayoutEffect(() => {
    let n3 = r3.current;
    if (n3 === null) return;
    let a2 = Za2(t2);
    xb.renderOptimizedCanvasImage(n3, i, a2, e);
  }, [e, t2, i]), mt("div", { ref: r3, style: { display: "contents", ...Sb } });
}
function no2({ layoutId: e, image: t2, ...n2 }) {
  e && (e += "-background");
  let r3 = null, i = !!e, a2 = null;
  if (R2(t2.src)) if (t2.fit === "tile" && t2.pixelWidth && t2.pixelHeight) {
    let e2 = z2(t2.backgroundSize) ? t2.backgroundSize : 1, n3 = { width: Math.round(e2 * t2.pixelWidth), height: Math.round(e2 * t2.pixelHeight) }, o2 = Ji2(e2 * (t2.pixelWidth / 2)), s = xb.useImageSource(t2, n3);
    r3 = { ...Eb, backgroundImage: "url(".concat(s, ")"), backgroundRepeat: "repeat", backgroundPosition: Xa2(t2.positionX, t2.positionY), opacity: void 0, border: 0, backgroundSize: "".concat(o2, "px auto") }, a2 = null, i = !0;
  } else a2 = Y2.current() === Y2.canvas ? xb.canRenderOptimizedCanvasImage(xb.useImageSource(t2)) ? mt(to2, { image: t2, ...n2 }) : mt(eo2, { image: t2, ...n2 }) : mt($a2, { image: t2, avoidAsyncDecoding: Y2.current() === Y2.export, ...n2 });
  let o = a2 ? Eb : r3 ?? { ...Eb, ...Ja2() };
  return i ? mt(Xf.div, { layoutId: e, style: o, "data-framer-background-image-wrapper": !0, children: a2 }) : mt("div", { style: o, "data-framer-background-image-wrapper": !0, children: a2 });
}
function ro2(e, t2, n2 = !0) {
  let { borderWidth: r3, borderStyle: i, borderColor: a2 } = e;
  if (!r3) return;
  let o, s, c, l;
  if (typeof r3 == "number" ? o = s = c = l = r3 : (o = r3.top || 0, s = r3.bottom || 0, c = r3.left || 0, l = r3.right || 0), !(o === 0 && s === 0 && c === 0 && l === 0)) {
    if (n2 && o === s && o === c && o === l) {
      t2.border = "".concat(o, "px ").concat(i, " ").concat(a2);
      return;
    }
    t2.borderStyle = e.borderStyle, t2.borderColor = e.borderColor, t2.borderTopWidth = "".concat(o, "px"), t2.borderBottomWidth = "".concat(s, "px"), t2.borderLeftWidth = "".concat(c, "px"), t2.borderRightWidth = "".concat(l, "px");
  }
}
function io2(e) {
  let t2 = e.layoutId ? "".concat(e.layoutId, "-border") : void 0;
  if (!e.borderWidth) return null;
  let n2 = { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, ...Sb, pointerEvents: "none" };
  return e.border ? (n2.border = e.border, mt(Xf.div, { style: n2 })) : (ro2(e, n2, !1), mt(Xf.div, { "data-frame-border": !0, style: n2, layoutId: t2 }));
}
function ao2(e, t2) {
  let { _forwardedOverrideId: n2, _forwardedOverrides: r3, id: i } = t2, a2 = n2 ?? i, o = r3 && a2 ? r3[a2] : void 0;
  return o && typeof o == "string" && (e = { ...e, src: o }), e;
}
function oo2(e) {
  let { background: t2, image: n2 } = e;
  if (n2 !== void 0 && t2 && !Ob.isImageObject(t2)) return;
  let r3 = null;
  if (r3 = R2(n2) ? { alt: "", src: n2 } : Iy.get(t2, null), Ob.isImageObject(r3)) return ao2(r3, e);
}
function so2(e) {
  return !e || !Object.keys(e).length && e.constructor === Object;
}
function co2(e) {
  return typeof e != "string" && typeof e != "number";
}
function lo2(e) {
  return e != null && typeof e != "boolean" && !so2(e);
}
function U2(e) {
  return Number.isFinite(e);
}
function uo2(e) {
  return Math.PI / 180 * e;
}
function fo2(e) {
  return Qe3(e) ? !1 : e === 2 || e === 5;
}
function po2(e) {
  if (typeof e == "string") {
    let t2 = e.trim();
    if (t2 === "auto") return 2;
    if (t2.endsWith("fr")) return 3;
    if (t2.endsWith("%")) return 1;
    if (t2.endsWith("vw") || t2.endsWith("vh")) return 4;
  }
  return 0;
}
function mo2(e, t2, n2, r3) {
  if (typeof t2 == "string") {
    if (t2.endsWith("%") && n2) switch (e) {
      case "maxWidth":
      case "minWidth":
        return parseFloat(t2) / 100 * n2.width;
      case "maxHeight":
      case "minHeight":
        return parseFloat(t2) / 100 * n2.height;
      default:
        break;
    }
    if (t2.endsWith("vh")) {
      if (!r3) return ho2(e);
      switch (e) {
        case "maxWidth":
        case "minWidth":
          return parseFloat(t2) / 100 * r3.width;
        case "maxHeight":
        case "minHeight":
          return parseFloat(t2) / 100 * r3.height;
        default:
          break;
      }
    }
    return parseFloat(t2);
  }
  return t2;
}
function ho2(e) {
  switch (e) {
    case "minWidth":
    case "minHeight":
      return -1 / 0;
    case "maxWidth":
    case "maxHeight":
      return 1 / 0;
    default:
      H2(e, "unknown constraint key");
  }
}
function go2(e, t2, n2, r3) {
  return t2.minHeight && (e = Math.max(mo2("minHeight", t2.minHeight, n2, r3), e)), t2.maxHeight && (e = Math.min(mo2("maxHeight", t2.maxHeight, n2, r3), e)), e;
}
function _o2(e, t2, n2, r3) {
  return t2.minWidth && (e = Math.max(mo2("minWidth", t2.minWidth, n2, r3), e)), t2.maxWidth && (e = Math.min(mo2("maxWidth", t2.maxWidth, n2, r3), e)), e;
}
function vo2(e, t2, n2, r3, i) {
  let a2 = _o2(U2(e) ? e : Nb, n2, r3, i), o = go2(U2(t2) ? t2 : Pb, n2, r3, i);
  return U2(n2.aspectRatio) && n2.aspectRatio > 0 && (U2(n2.left) && U2(n2.right) ? o = a2 / n2.aspectRatio : U2(n2.top) && U2(n2.bottom) || n2.widthType === 0 ? a2 = o * n2.aspectRatio : o = a2 / n2.aspectRatio), { width: a2, height: o };
}
function yo2(e, t2) {
  return !U2(e) || !U2(t2) ? null : e + t2;
}
function bo2(e) {
  return typeof e.right == "string" || typeof e.bottom == "string" || typeof e.left == "string" && (!e.center || e.center === "y") || typeof e.top == "string" && (!e.center || e.center === "x");
}
function xo2(e) {
  return !e._constraints || bo2(e) ? !1 : e._constraints.enabled;
}
function So2(e) {
  let { size: t2 } = e, { width: n2, height: r3 } = e;
  return U2(t2) && (n2 === void 0 && (n2 = t2), r3 === void 0 && (r3 = t2)), U2(n2) && U2(r3) ? { width: n2, height: r3 } : null;
}
function Co2(e) {
  let t2 = So2(e);
  if (t2 === null) return null;
  let { left: n2, top: r3 } = e;
  return U2(n2) && U2(r3) ? { x: n2, y: r3, ...t2 } : null;
}
function wo2(e, t2, n2 = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r3 = t2 === 1 || t2 === 2;
  if (!xo2(e) || r3) return Co2(e);
  let i = To2(e), a2 = Eo2(t2), o = a2 ? { sizing: a2, positioning: a2, viewport: null } : null;
  return Mb.toRect(i, o, null, n2, null);
}
function To2(e) {
  let { left: t2, right: n2, top: r3, bottom: i, center: a2, _constraints: o, size: s } = e, { width: c, height: l } = e;
  c === void 0 && (c = s), l === void 0 && (l = s);
  let { aspectRatio: u, autoSize: d } = o, f = jb.quickfix({ left: U2(t2), right: U2(n2), top: U2(r3), bottom: U2(i), widthType: po2(c), heightType: po2(l), aspectRatio: u || null, fixedSize: d === !0 }), p = null, m = null, h = 0, g = 0;
  if (f.widthType !== 0 && typeof c == "string") {
    let e2 = parseFloat(c);
    c.endsWith("fr") ? (h = 3, p = e2) : c === "auto" ? h = 2 : (h = 1, p = e2 / 100);
  } else c !== void 0 && typeof c != "string" && (p = c);
  if (f.heightType !== 0 && typeof l == "string") {
    let e2 = parseFloat(l);
    l.endsWith("fr") ? (g = 3, m = e2) : l === "auto" ? g = 2 : (g = 1, m = parseFloat(l) / 100);
  } else l !== void 0 && typeof l != "string" && (m = l);
  let _ = 0.5, v = 0.5;
  return (a2 === !0 || a2 === "x") && (f.left = !1, typeof t2 == "string" && (_ = parseFloat(t2) / 100)), (a2 === !0 || a2 === "y") && (f.top = !1, typeof r3 == "string" && (v = parseFloat(r3) / 100)), { left: f.left ? t2 : null, right: f.right ? n2 : null, top: f.top ? r3 : null, bottom: f.bottom ? i : null, widthType: h, heightType: g, width: p, height: m, aspectRatio: f.aspectRatio || null, centerAnchorX: _, centerAnchorY: v, minHeight: e.minHeight, maxHeight: e.maxHeight, minWidth: e.minWidth, maxWidth: e.maxWidth };
}
function Eo2(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function Do2() {
  return y.useContext(Fb).parentSize;
}
function Oo2(e) {
  return typeof e == "object";
}
function ko2(e) {
  return Oo2(e) ? e.width : e;
}
function Ao2(e) {
  return Oo2(e) ? e.height : e;
}
function jo2(e, t2) {
  return mt(Ib, { parentSize: t2, children: e });
}
function Mo2(e) {
  return wo2(e, Do2(), !0);
}
function No2({ width: e, height: t2 }) {
  return e === "auto" || e === "min-content" || t2 === "auto" || t2 === "min-content";
}
function Po2(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function Fo2(e) {
  return e && e !== "search" && e !== "slot" && e !== "template" ? Xf[e] : Xf.div;
}
function Io2(e) {
  let t2 = !1, n2;
  return { get value() {
    return t2 ||= (n2 = e(), !0), n2;
  } };
}
function Lo2(e, t2, n2 = Rb) {
  if (!(!e || n2.has(e) || typeof document > "u")) {
    if (n2.add(e), !t2) {
      if (!zb) {
        let e2 = document.createElement("style");
        if (e2.setAttribute("type", "text/css"), e2.setAttribute("data-framer-css", "true"), !document.head) {
          console.warn("not injecting CSS: the document is missing a <head> element");
          return;
        }
        if (document.head.appendChild(e2), e2.sheet) zb = e2.sheet;
        else {
          console.warn("not injecting CSS: injected <style> element does not have a sheet", e2);
          return;
        }
      }
      t2 = zb;
    }
    try {
      t2.insertRule(e, t2.cssRules.length);
    } catch {
    }
  }
}
function Ro2() {
  return Na2() ? Y2.preview : Y2.current();
}
function zo2(e) {
  return typeof e == "number" ? e : e.startsWith("--") ? Yb.variable(e) : e === "" ? '""' : e;
}
function Bo2(e, t2, n2) {
  let r3 = e + Math.max(t2, 1) - 1;
  switch (n2) {
    case "decimal":
      return Vo2(r3);
    case "lower-alpha":
    case "upper-alpha":
    case "lower-latin":
    case "upper-latin":
      return Ho2(r3);
    case "lower-roman":
    case "upper-roman":
      return Wo2(r3);
    default:
      return Vo2(r3);
  }
}
function Vo2(e) {
  return String(e).length;
}
function Ho2(e) {
  let t2 = 1;
  for (; Uo2(t2) < e; ) t2++;
  return t2;
}
function Uo2(e) {
  let t2 = 0;
  for (let n2 = 0; n2 < e; n2++) t2 += 26 ** (n2 + 1);
  return t2;
}
function Wo2(e) {
  let t2 = 0;
  for (let n3 of Qb) {
    if (e < n3) return t2;
    t2++;
  }
  let n2 = Math.floor((e - 888) / 1e3);
  return n2 >= 1 ? Math.max(t2, n2 + 12) : t2;
}
function Go2(e, t2) {
  return Yb.variable(...e.flatMap((e2) => ["".concat(e2, "-rgb"), e2]), t2);
}
function Ko2(e, t2) {
  return "".concat(e, " > ").concat(t2, ", ").concat(e, " > .ssr-variant > ").concat(t2);
}
function qo2() {
  return Y2.current() === Y2.preview ? _x.value : gx.value;
}
function Jo2(e) {
  return Ub(e, qo2, "framer-lib-combinedCSSRules");
}
function Yo2(e, t2) {
  e["data-framer-layout-hint-center-x"] = t2 === !0 || t2 === "x" || void 0, e["data-framer-layout-hint-center-y"] = t2 === !0 || t2 === "y" || void 0;
}
function Xo2(e) {
  let t2 = {};
  return !e || !vx || Y2.current() !== Y2.canvas || Yo2(t2, e), t2;
}
function Zo2(e) {
  return e.replace(/^id_/u, "").replace(/\\/gu, "");
}
function Qo2(e, t2) {
  if (!t2 && (t2 = e.children, !t2)) return { props: e, children: t2 };
  let n2 = e._forwardedOverrides;
  return n2 && (t2 = y.Children.map(t2, (e2) => y.isValidElement(e2) ? y.cloneElement(e2, { _forwardedOverrides: n2 }) : e2)), { props: e, children: t2 };
}
function $o2(e) {
  return (t2, n2) => e === !0 ? "translate(-50%, -50%) ".concat(n2) : e === "x" ? "translateX(-50%) ".concat(n2) : e === "y" ? "translateY(-50%) ".concat(n2) : n2 || "none";
}
function es2(e, { specificLayoutId: n2, postfix: r3 } = {}) {
  let { name: i, layoutIdKey: a2, duplicatedFrom: o, __fromCodeComponentNode: s = !1, drag: c } = e, { getLayoutId: l, enabled: u } = He(cb);
  return Xe(() => {
    if (!u) return e.layoutId;
    let t2 = n2 || e.layoutId;
    if (!t2 && (c || !a2 || s)) return;
    let d = t2 || l({ id: a2, name: i, duplicatedFrom: o });
    if (d) return r3 ? "".concat(d, "-").concat(r3) : d;
  }, [u]);
}
function ts2() {
  let [e, t2] = y.useState(0);
  return y.useCallback(() => t2((e2) => e2 + 1), []);
}
function ns2(e) {
  let t2 = ts2();
  Ge(() => {
    let n2 = e?.current;
    if (n2) return xx?.observeElementWithCallback(e.current, t2), () => {
      xx?.unobserve(n2);
    };
  }, [e, t2]);
}
function rs2(e) {
  return [...e.firstElementChild && e.firstElementChild.hasAttribute(Sx) ? e.firstElementChild.children : e.children].filter(is2).map(as2);
}
function is2(e) {
  return e instanceof HTMLBaseElement || e instanceof HTMLHeadElement || e instanceof HTMLLinkElement || e instanceof HTMLMetaElement || e instanceof HTMLScriptElement || e instanceof HTMLStyleElement || e instanceof HTMLTitleElement ? !1 : e instanceof HTMLElement || e instanceof SVGElement;
}
function as2(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== "contents") return e;
  let t2 = [...e.children].find(is2);
  return t2 ? as2(t2) : e;
}
function os2(e, n2, r3 = () => [], i = {}) {
  let { id: a2, visible: o, _needsMeasure: s } = e, { skipHook: c = !1 } = i, l = He(yx), u = Y2.current() === Y2.canvas;
  Kv(() => {
    !u || l || c || n2.current && a2 && o && s && xb.queueMeasureRequest(Zo2(a2), n2.current, r3(n2.current));
  });
}
function ss2(e) {
  let t2 = e.closest("[data-framer-component-container]");
  t2 && xb.queueMeasureRequest(Zo2(t2.id), t2, rs2(t2));
}
function cs2(e) {
  e.willChange = "transform";
  let t2 = Y2.current() === Y2.canvas;
  Tx && t2 && (e.translateZ = Cx);
}
function ls2(e) {
  e.willChange = "transform", us2(e, !0);
}
function us2(e, t2) {
  let n2 = Y2.current() === Y2.canvas;
  if (!Tx || !n2) return;
  let r3 = R2(e.transform) && e.transform || "";
  t2 ? r3.includes(wx) || (e.transform = r3 + wx) : e.transform = r3.replace(wx, "");
}
function ds2(e, t2, n2, r3 = !0) {
  if (!e) return;
  let i = mb(e.style), a2 = n2 || i[t2], o = () => {
    fs2(a2) && (i[t2] = a2);
  };
  i[t2] = null, r3 ? Promise.resolve().then(o) : setTimeout(o, 0);
}
function fs2(e) {
  return R2(e) || z2(e) || $e3(e);
}
function ps2(e, t2) {
  if (e.size < t2) return;
  let n2 = Math.round(Math.random());
  for (let t3 of e.keys()) (++n2 & 1) != 1 && e.delete(t3);
}
function ms2(e, t2, n2, r3) {
  let i = t2.get(n2);
  if (i) return i;
  ps2(t2, e);
  let a2 = r3(n2);
  return t2.set(n2, a2), a2;
}
function hs2(e, t2) {
  let n2 = [e, t2];
  return kx.test(e) ? e : ms2(1e3, Ax, n2, () => Ox.multiplyAlpha(e, t2));
}
function gs2(e, t2 = 1) {
  let n2;
  return n2 = "stops" in e ? e.stops : [{ value: e.start, position: 0 }, { value: e.end, position: 1 }], t2 === 1 ? n2 : n2.map((e2) => ({ ...e2, value: hs2(e2.value, t2) }));
}
function _s2(e, t2) {
  let n2 = 0;
  return gs2(e, t2).forEach((e2) => {
    n2 ^= Dx(e2.value) ^ e2.position;
  }), n2;
}
function vs2(e) {
  return e && jx.every((t2) => t2 in e);
}
function ys2(e) {
  return e && Mx.every((t2) => t2 in e);
}
function bs2({ background: e, backgroundColor: t2 }, n2) {
  t2 ? typeof t2 == "string" || Zy(t2) ? n2.backgroundColor = t2 : J2.isColorObject(e) && (n2.backgroundColor = e.initialValue || J2.toRgbString(e)) : e && (e = Iy.get(e, null), typeof e == "string" || Zy(e) ? n2.background = e : Px.isLinearGradient(e) ? n2.background = Px.toCSS(e) : Ix.isRadialGradient(e) ? n2.background = Ix.toCSS(e) : J2.isColorObject(e) && (n2.backgroundColor = e.initialValue || J2.toRgbString(e)));
}
function W2(e, t2, n2, r3) {
  if (r3 === void 0 && (r3 = t2), e[t2] !== void 0) {
    n2[r3] = e[t2];
    return;
  }
}
function xs2(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Ss2(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Cs2(e) {
  if (!e) return {};
  let t2 = {};
  e.preserve3d === !0 ? t2.transformStyle = "preserve-3d" : e.preserve3d === !1 && (t2.transformStyle = "flat"), e.backfaceVisible === !0 ? t2.backfaceVisibility = "visible" : e.backfaceVisible === !1 && (t2.backfaceVisibility = "hidden"), t2.backfaceVisibility && (t2.WebkitBackfaceVisibility = t2.backfaceVisibility), e.perspective !== void 0 && (t2.perspective = t2.WebkitPerspective = e.perspective), e.__fromCanvasComponent || (e.center === !0 ? (t2.left = "50%", t2.top = "50%") : e.center === "x" ? t2.left = "50%" : e.center === "y" && (t2.top = "50%"));
  let { cornerShape: n2 } = e;
  return X(n2) ? t2.cornerShape = Zn(() => "superellipse(".concat(n2.get(), ")")) : n2 !== void 0 && (t2.cornerShape = "superellipse(".concat(n2, ")")), W2(e, "size", t2), W2(e, "width", t2), W2(e, "height", t2), W2(e, "minWidth", t2), W2(e, "minHeight", t2), W2(e, "top", t2), W2(e, "right", t2), W2(e, "bottom", t2), W2(e, "left", t2), W2(e, "position", t2), W2(e, "overflow", t2), W2(e, "opacity", t2), e._border?.borderWidth || W2(e, "border", t2), W2(e, "borderRadius", t2), W2(e, "radius", t2, "borderRadius"), W2(e, "color", t2), W2(e, "shadow", t2, "boxShadow"), W2(e, "x", t2), W2(e, "y", t2), W2(e, "z", t2), W2(e, "rotate", t2), W2(e, "rotateX", t2), W2(e, "rotateY", t2), W2(e, "rotateZ", t2), W2(e, "scale", t2), W2(e, "scaleX", t2), W2(e, "scaleY", t2), W2(e, "skew", t2), W2(e, "skewX", t2), W2(e, "skewY", t2), W2(e, "originX", t2), W2(e, "originY", t2), W2(e, "originZ", t2), bs2(e, t2), t2;
}
function ws2(e) {
  for (let t2 in e) if (t2 === "drag" || t2.startsWith("while") || typeof mb(e)[t2] == "function" && t2.startsWith("on") && !t2.includes("Animation")) return !0;
  return !1;
}
function Ts2(e) {
  if (e.drag) return "grab";
  for (let t2 in e) if (Rx.has(t2)) return "pointer";
}
function Es2(e) {
  return Ds2(e) ? !0 : e.style ? !!Ds2(e.style) : !1;
}
function Ds2(e) {
  return zx in e && (e[zx] === "scroll" || e[zx] === "auto");
}
function Os2(e) {
  let { left: t2, top: n2, bottom: r3, right: i, width: a2, height: o, center: s, _constraints: c, size: l, widthType: u, heightType: d, positionFixed: f, positionAbsolute: p } = e, m = vi(e.minWidth), h = vi(e.minHeight), g = vi(e.maxWidth), _ = vi(e.maxHeight);
  return { top: vi(n2), left: vi(t2), bottom: vi(r3), right: vi(i), width: vi(a2), height: vi(o), size: vi(l), center: s, _constraints: c, widthType: u, heightType: d, positionFixed: f, positionAbsolute: p, minWidth: m, minHeight: h, maxWidth: g, maxHeight: _ };
}
function ks2(e) {
  let n2 = He(yx), { style: r3, _initialStyle: i, __fromCanvasComponent: a2, size: o } = e, s = Os2(e), c = Mo2(s), l = { display: "block", flex: r3?.flex ?? "0 0 auto", userSelect: Y2.current() === Y2.preview ? void 0 : "none" };
  e.__fromCanvasComponent || (l.backgroundColor = e.background === void 0 ? "rgba(0, 170, 255, 0.3)" : void 0);
  let u = !ws2(e) && !e.__fromCanvasComponent && !Es2(e), d = !e.style || !("pointerEvents" in e.style);
  u && d && (l.pointerEvents = "none");
  let f = y.Children.count(e.children) > 0 && y.Children.toArray(e.children).every((e2) => typeof e2 == "string" || typeof e2 == "number") && { display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }, p = Cs2(e);
  o === void 0 && !a2 && (xs2(p) || (l.width = Bx.width), Ss2(p) || (l.height = Bx.height)), s.minWidth !== void 0 && (l.minWidth = s.minWidth), s.minHeight !== void 0 && (l.minHeight = s.minHeight);
  let m = {};
  xo2(s) && c && !No2(e) && (m = { left: c.x, top: c.y, width: c.width, height: c.height, right: void 0, bottom: void 0 }), Object.assign(l, f, i, p, m, r3), Object.assign(l, { overflowX: l.overflowX ?? l.overflow, overflowY: l.overflowY ?? l.overflow, overflow: void 0 }), Ex.applyWillChange(e, l, !0);
  let g = l;
  l.transform || (g = { x: 0, y: 0, ...l });
  let _ = Ba2();
  return e.positionSticky ? (!_ || xb.isOnPageCanvas || n2) && (g.position = "sticky", g.willChange = "transform", g.top = e.positionStickyTop, g.right = e.positionStickyRight, g.bottom = e.positionStickyBottom, g.left = e.positionStickyLeft) : _ && (e.positionFixed ? g.position = xb.isOnPageCanvas ? "fixed" : "absolute" : e.positionAbsolute && (g.position = "absolute")), "rotate" in g && g.rotate === void 0 && delete g.rotate, [g, c];
}
function As2(e) {
  let t2 = {};
  for (let n2 in e) (ia(n2) || gb(n2)) && !Vx.has(n2) ? t2[n2] = mb(e)[n2] : (n2 === "positionTransition" || n2 === "layoutTransition") && (t2.layout = !0, typeof mb(e)[n2] != "boolean" && !e.transition && (t2.transition = mb(e)[n2]));
  return t2;
}
function js2(e) {
  return "data-framer-name" in e;
}
function Ms2(e, t2, n2, r3) {
  if (r3) return n2 ? { width: n2.width, height: n2.height } : 1;
  let { _usesDOMRect: i } = e, { widthType: a2 = 0, heightType: o = 0, width: s, height: c } = t2;
  return n2 && !i ? n2 : a2 === 0 && o === 0 && typeof s == "number" && typeof c == "number" ? { width: s, height: c } : i || e.positionFixed || e.positionAbsolute ? 2 : 0;
}
function Ns2(e) {
  return mt(Xf.div, { layoutId: Wx, style: qx, children: e.children });
}
function Ps2(e, t2) {
  Je3(e) ? e(t2) : Fs2(e) && (e.current = t2);
}
function Fs2(e) {
  return B2(e) && "current" in e;
}
function Is2() {
  let e = La2(() => /* @__PURE__ */ new Set()), t2 = La2(() => /* @__PURE__ */ new Map());
  return La2(() => (n2, r3) => ({ get current() {
    return n2.current;
  }, set current(i) {
    if (i !== n2.current) {
      if (n2.current = i, r3 && r3(i), t2.forEach((e2, t3) => {
        e2 ? e2() : t3(null);
      }), i === null) {
        t2.clear(), e.clear();
        return;
      }
      e.forEach((e2) => {
        let n3 = e2(i);
        t2.set(e2, n3);
      });
    }
  }, observe(r4) {
    e.add(r4);
    let i = n2.current;
    if (i) {
      let e2 = r4(i);
      t2.set(r4, e2);
    }
  }, unobserve(n3) {
    if (!n3 || (e.delete(n3), !t2.has(n3))) return;
    let r4 = t2.get(n3);
    r4 ? r4() : n3(null), t2.delete(n3);
  } }));
}
function Ls2(e) {
  let t2 = Qe(null), n2 = Is2();
  return La2(() => Fs2(e) ? n2(e) : Je3(e) ? n2(t2, e) : n2(t2));
}
function Rs2(e, t2, n2) {
  let r3 = Qe(), i = Qe();
  Zr2(() => {
    i.current !== void 0 && (i.current = !0);
  }, n2 ?? [{}]), e && i.current !== !1 && (i.current = !1, e.unobserve(r3.current), e.observe(t2), r3.current = t2);
}
function zs2(e, t2, n2, r3, i, a2, o) {
  let s = e.get(t2);
  return (!s || s.root !== r3?.current) && (s = new Jx({ root: r3?.current, rootMargin: a2, threshold: o }), e.set(t2, s)), s.observeElementWithCallback(n2, i), () => {
    s.unobserve(n2);
  };
}
function Bs2(e, n2, r3) {
  let i = La2(() => "".concat(r3.rootMargin)), a2 = He(Yx), { enabled: o, root: s, rootMargin: c, threshold: l } = r3;
  Rs2(e, (e2) => {
    if (o && e2 !== null) return zs2(a2, i, e2, s, n2, c, l);
  }, [o, n2, s, c, l]);
}
function Vs2(e, t2, n2) {
  let r3 = y.useRef({ isInView: !1, hasAnimatedOnce: !1 }), { enabled: i, animateOnce: a2, threshold: o, rootMargin: s = "0px 0px 0px 0px" } = n2;
  Xx(e, y.useCallback((e2) => {
    let { isInView: n3, hasAnimatedOnce: i2 } = r3.current, s2 = Us2(e2, o?.y ?? 0);
    if (s2 && !n3) {
      if (a2 && i2) return;
      r3.current.hasAnimatedOnce = !0, r3.current.isInView = !0, t2(!0);
      return;
    }
    if (!s2 && n3) {
      if (r3.current.isInView = !1, a2) return;
      t2(!1);
      return;
    }
  }, [a2, o?.y, t2]), { threshold: Zx, rootMargin: s, enabled: i ?? !0 });
}
function Hs2(e, t2) {
  return t2.height === 0 ? 0 : e.height / Math.min(t2.height, q2.innerHeight);
}
function Us2({ boundingClientRect: e, intersectionRect: t2, isIntersecting: n2 }, r3) {
  return e.height === 0 ? n2 : n2 && Hs2(t2, e) >= r3;
}
function Ws2() {
  return He(tS);
}
function Gs2() {
  return /* @__PURE__ */ new Map();
}
function Ks2() {
  return La2(Gs2);
}
function qs2(e, n2 = []) {
  let { register: r3, deregister: i } = He(nS);
  Ge(() => {
    if (e) return r3(e), () => i(e);
  }, [r3, i, ...n2]);
}
function Js2(e, t2) {
  return !(t2.isCurrent === void 0 || e.isCurrent !== t2.isCurrent || e.isPrevious !== t2.isPrevious || t2.isCurrent && e.isOverlayed !== t2.isOverlayed);
}
function Ys2(e, t2, n2) {
  let r3 = { ...e };
  return t2 && (U2(t2.originX) && (r3.originX = t2.originX), U2(t2.originY) && (r3.originY = t2.originY), U2(t2.originZ) && (r3.originZ = t2.originZ)), n2 && (U2(n2.originX) && (r3.originX = n2.originX), U2(n2.originY) && (r3.originY = n2.originY), U2(n2.originZ) && (r3.originZ = n2.originZ)), r3;
}
function Xs2(e) {
  if (!e || !("rotateX" in e || "rotateY" in e || "z" in e)) return !1;
  let t2 = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0, n2 = e?.transition?.rotateX.from !== 0 || e?.transition?.rotateY.from !== 0 || e?.transition?.z.from !== 0;
  return t2 || n2;
}
function Zs2(e) {
  switch (e?.appearsFrom ? e.appearsFrom : "right") {
    case "right":
      return cS.PushLeft;
    case "left":
      return cS.PushRight;
    case "bottom":
      return cS.PushUp;
    case "top":
      return cS.PushDown;
  }
}
function Qs2(e) {
  switch (e?.appearsFrom ? e.appearsFrom : "bottom") {
    case "right":
      return cS.OverlayLeft;
    case "left":
      return cS.OverlayRight;
    case "bottom":
      return cS.OverlayUp;
    case "top":
      return cS.OverlayDown;
  }
}
function $s2(e) {
  switch (e?.appearsFrom ? e.appearsFrom : "bottom") {
    case "right":
      return cS.FlipLeft;
    case "left":
      return cS.FlipRight;
    case "bottom":
      return cS.FlipUp;
    case "top":
      return cS.FlipDown;
  }
}
function ec2(e, t2) {
  switch (t2.type) {
    case "addOverlay":
      return nc2(e, t2.transition, t2.component);
    case "removeOverlay":
      return rc2(e);
    case "add":
      return ic2(e, t2.key, t2.transition, t2.component);
    case "remove":
      return sc2(e);
    case "update":
      return tc2(e, t2.key, t2.component);
    case "back":
      return ac2(e);
    case "forward":
      return oc2(e);
    default:
      return;
  }
}
function tc2(e, t2, n2) {
  return { ...e, containers: { ...e.containers, [t2]: n2 } };
}
function nc2(e, t2, n2) {
  let r3 = e.overlayStack[e.currentOverlay];
  if (r3 && r3.component === n2) return;
  let i = e.overlayItemId + 1, a2 = [...e.overlayStack, { key: "stack-".concat(i), component: n2, transition: t2 }];
  return { ...e, overlayStack: a2, overlayItemId: i, currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a2.length - 1)), previousOverlay: e.currentOverlay };
}
function rc2(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function ic2(e, t2, n2, r3) {
  e.containers[t2] || (e.containers[t2] = r3), e.history = e.history.slice(0, e.current + 1), e.visualIndex = Math.max(e.history.length, 0);
  let i = e.history[e.history.length - 1], a2 = i?.key === t2;
  if (e.overlayStack = [], a2 && e.currentOverlay > -1) return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a2) return;
  let o = e.containerVisualIndex[t2], s = e.containerIsRemoved[t2], c = i?.key && n2.withMagicMotion ? fc2(t2, o, s, e.history) : !0;
  e.history.push({ key: t2, transition: n2, visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t2] });
  let l = e.current + 1, u = e.current;
  for (let t3 in e.containerIndex) e.containerIndex[t3] === l && (e.containerIndex[t3] = uc2(t3, e.history));
  e.containerIndex[t2] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = cc2(e, t2, c), p = dc2(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return { ...e, current: l, previous: u, containerVisualIndex: d, containerIsRemoved: f, transitionForContainer: p, previousTransition: null, currentOverlay: -1, historyItemId: e.historyItemId + 1, previousOverlay: e.currentOverlay };
}
function ac2(e) {
  let t2 = { ...e.containers }, n2 = sc2(e);
  if (n2) return n2.containers = t2, n2;
}
function oc2(e) {
  let t2 = e.history[e.current + 1];
  if (!t2) return;
  let { key: n2, transition: r3, component: i } = t2, a2 = [...e.history], o = ic2(e, n2, r3, i);
  if (o) return o.history = a2, o;
}
function sc2(e) {
  let t2 = e.history.slice(0, e.current + 1);
  if (t2.length === 1) return;
  let n2 = t2.pop();
  if (!n2) return;
  let r3 = t2[t2.length - 1];
  V2(r3, "The navigation history must have at least one component"), e.containerIndex[r3.key] = t2.length - 1, t2.every((e2) => e2.key !== n2.key) && delete e.containers[n2.key];
  let i = e.current - 1, a2 = e.current, { containerIsRemoved: o, containerVisualIndex: s, previousTransition: c, visualIndex: l } = lc2(e, r3, n2), u = dc2(i, a2, e.history, e.containerIndex, e.transitionForContainer);
  return { ...e, current: i, previous: a2, containerIsRemoved: o, containerVisualIndex: s, previousTransition: c, visualIndex: l, transitionForContainer: u };
}
function cc2(e, t2, n2) {
  let r3 = { containerVisualIndex: { ...e.containerVisualIndex }, containerIsRemoved: { ...e.containerIsRemoved } };
  if (n2) r3.containerVisualIndex[t2] = e.history.length - 1, r3.containerIsRemoved[t2] = !1;
  else {
    let n3 = e.containerVisualIndex[t2];
    for (let [t3, i] of Object.entries(e.containerVisualIndex)) n3 !== void 0 && i > n3 && (r3.containerIsRemoved[t3] = !0);
  }
  return r3;
}
function lc2(e, t2, n2) {
  let r3 = [t2.key, n2.key], i = e.history[e.history.length - 2], a2 = e.previousTransition === null ? null : { ...e.previousTransition }, o = { containerIsRemoved: { ...e.containerIsRemoved }, containerVisualIndex: { ...e.containerVisualIndex }, previousTransition: a2, visualIndex: e.visualIndex };
  i && r3.push(i.key);
  let s = e.containerVisualIndex[t2.key], c = e.containerVisualIndex[n2.key], l = s !== void 0 && c !== void 0 && s <= c || t2.visualIndex !== void 0 && t2.visualIndex < e.history.length - 1, u = t2.visualIndex;
  return l ? (o.containerIsRemoved[n2.key] = !0, o.containerVisualIndex[t2.key] = u === void 0 ? e.history.length - 1 : u) : (o.visualIndex = e.visualIndex + 1, o.containerVisualIndex[t2.key] = e.visualIndex + 1), n2.transition.withMagicMotion && (o.previousTransition = n2.transition || null), e.containerIsRemoved[t2.key] = !1, o;
}
function uc2(e, t2) {
  for (let n2 = t2.length; n2 > t2.length; n2--) if (t2[n2]?.key === e) return n2;
  return -1;
}
function dc2(e, t2, n2, r3, i) {
  let a2 = { ...i };
  for (let [i2, o] of Object.entries(r3)) {
    let r4 = pc2(o, { current: e, previous: t2, history: n2 });
    r4 && (a2[i2] = r4);
  }
  return a2;
}
function fc2(e, t2, n2, r3) {
  return n2 || t2 === void 0 ? !0 : t2 === 0 ? !1 : r3.slice(t2, r3.length).findIndex((t3) => t3.key === e) > -1 || !(r3.slice(0, t2 - 1).findIndex((t3) => t3.key === e) > -1);
}
function pc2(e, t2) {
  let { current: n2, previous: r3, history: i } = t2;
  if (!(e !== n2 && e !== r3)) {
    if (e === n2 && n2 > r3) {
      let t3 = i[e];
      return mc2("enter", t3?.transition.enter, t3?.transition.animation);
    }
    if (e === r3 && n2 > r3) {
      let t3 = i[e + 1];
      return mc2("exit", t3?.transition.exit, t3?.transition.animation);
    }
    if (e === n2 && n2 < r3) {
      let t3 = i[e + 1];
      return mc2("enter", t3?.transition.exit, t3?.transition.animation);
    }
    if (e === r3 && n2 < r3) {
      let t3 = i[e];
      return mc2("exit", t3?.transition.enter, t3?.transition.animation);
    }
  }
}
function mc2(e, t2, n2) {
  let r3 = {}, i = {};
  return uS.forEach((e2) => {
    r3[e2] = aS[e2], i[e2] = { ...n2, from: aS[e2] };
  }), t2 && Object.keys(t2).forEach((a2) => {
    if (t2[a2] === void 0) return;
    let o = t2[a2], s = typeof t2[a2] == "string" ? "".concat(mb(aS)[a2], "%") : mb(aS)[a2];
    mb(r3)[a2] = e === "enter" ? s : o, i[a2] = { ...n2, from: e === "enter" ? o : s, velocity: 0 };
  }), { ...r3, transition: { ...i } };
}
function hc2(e) {
  let t2, n2;
  return e.current === -1 ? n2 = e.history[e.previous] : t2 = e.history[e.current], { currentOverlayItem: t2, previousOverlayItem: n2 };
}
function gc2({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function _c2({ currentOverlayItem: e, previousOverlayItem: t2 }) {
  return e?.transition?.animation ? e.transition.animation : t2?.transition?.animation ? t2.transition.animation : mS;
}
function vc2({ currentOverlayItem: e, previousOverlayItem: t2 }) {
  return e ? e.transition.backfaceVisible : t2?.transition?.backfaceVisible;
}
function yc2(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return "rgba(4,4,15,.4)";
}
function bc2(e, t2) {
  let { current: n2, history: r3 } = t2;
  if (e === n2) {
    let t3 = r3[e];
    return !t3?.transition || t3.transition.backfaceVisible;
  } else if (e < n2) {
    let t3 = r3[e + 1];
    return !t3?.transition || t3.transition.backfaceVisible;
  } else {
    let t3 = r3[e];
    return !t3?.transition || t3.transition.backfaceVisible;
  }
}
function xc2(e, t2) {
  let n2 = t2.history[e];
  if (n2) return n2.transition.enter;
}
function Sc2(e, t2) {
  let { current: n2, previous: r3, history: i } = t2;
  return e === r3 && n2 > r3 || e === n2 && n2 < r3 ? i[e + 1]?.transition?.backfaceVisible : i[e]?.transition?.backfaceVisible;
}
function Cc2(e, t2) {
  let { current: n2, history: r3 } = t2;
  if (e !== n2) if (e < n2) {
    let t3 = r3[e + 1];
    if (t3?.transition) return t3.transition.exit;
  } else {
    let t3 = r3[e];
    if (t3?.transition) return t3.transition.enter;
  }
}
function wc2(e, t2) {
  let { current: n2, previous: r3, history: i } = t2, a2 = r3 > n2 ? r3 : n2;
  if (e < a2) {
    let t3 = i[e + 1];
    if (t3?.transition?.animation) return t3.transition.animation;
  } else if (e !== a2) {
    let t3 = i[e];
    if (t3?.transition?.animation) return t3.transition.animation;
  } else {
    let t3 = i[e];
    if (t3?.transition.animation) return t3.transition.animation;
  }
  return mS;
}
function Tc2(e, t2, n2) {
  let { current: r3, previous: i, history: a2 } = t2;
  return !!(n2 && a2.length > 1 || e !== i && e !== r3 || r3 === i);
}
function Ec2(e, t2) {
  let { current: n2, previous: r3 } = t2;
  return e > n2 && e > r3 ? !1 : e === n2;
}
function Dc2(e) {
  return y.Children.map(e.component, (t2) => {
    if (!lo2(t2) || !co2(t2) || !t2.props) return t2;
    let n2 = { style: t2.props.style ?? {} }, r3 = e?.transition?.position, i = !r3 || r3.left !== void 0 && r3.right !== void 0, a2 = !r3 || r3.top !== void 0 && r3.bottom !== void 0, o = "style" in t2.props ? B2(t2.props.style) : !0;
    return i && ("width" in t2.props && (n2.width = "100%"), o && (n2.style.width = "100%")), a2 && ("height" in t2.props && (n2.height = "100%"), o && (n2.style.height = "100%")), y.cloneElement(t2, n2);
  });
}
function Oc2(e, t2) {
  if (e.goBackOnTapOutside !== !1) return t2;
}
function kc2(e, t2) {
  let n2 = gs(), r3 = ms();
  return mt(pS, { ref: (e2) => {
    if (t2) {
      if (typeof t2 == "function") {
        t2(e2);
        return;
      }
      t2.current = e2;
    }
  }, ...e, resetProjection: n2, skipLayoutAnimation: r3, children: e.children });
}
function Ac2(e) {
  return B2(e) || Je3(e);
}
function jc2(e) {
  return !!e && _S in e && e[_S] === !0;
}
function Mc2(e) {
  try {
    switch (e.type) {
      case "string":
      case "collectionreference":
      case "color":
      case "date":
      case "link":
      case "boxshadow":
      case "padding":
      case "borderradius":
      case "gap":
        return R2(e.defaultValue) ? e.defaultValue : void 0;
      case "boolean":
        return Ye3(e.defaultValue) ? e.defaultValue : void 0;
      case "enum":
        return Qe3(e.defaultValue) ? void 0 : e.options.includes(e.defaultValue) ? e.defaultValue : void 0;
      case "fusednumber":
      case "number":
        return z2(e.defaultValue) ? e.defaultValue : void 0;
      case "transition":
        return B2(e.defaultValue) ? e.defaultValue : void 0;
      case "border":
        return B2(e.defaultValue) ? e.defaultValue : void 0;
      case "font":
      case "location":
        return B2(e.defaultValue) ? e.defaultValue : void 0;
      case "linkrelvalues":
        return Xe3(e.defaultValue) ? e.defaultValue : void 0;
      case "multicollectionreference":
        return Xe3(e.defaultValue) ? e.defaultValue : void 0;
      case "object": {
        let t2 = B2(e.defaultValue) ? e.defaultValue : {};
        return B2(e.controls) && Nc2(t2, e.controls), t2;
      }
      case "array":
        return Xe3(e.defaultValue) ? e.defaultValue : void 0;
      case "file":
      case "image":
      case "richtext":
      case "pagescope":
      case "eventhandler":
      case "changehandler":
      case "segmentedenum":
      case "responsiveimage":
      case "componentinstance":
      case "slot":
      case "scrollsectionref":
      case "customcursor":
      case "cursor":
      case "trackingid":
      case "vectorsetitem":
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function Nc2(e, t2) {
  for (let n2 in t2) {
    let r3 = t2[n2];
    if (!r3) continue;
    let i = e[n2];
    if (!Qe3(i) || jc2(r3)) continue;
    let a2 = Mc2(r3);
    Qe3(a2) || (e[n2] = a2);
  }
}
function Pc2(e) {
  if (B2(e.defaultProps)) return e.defaultProps;
  let t2 = {};
  return e.defaultProps = t2, t2;
}
function Fc2(e, t2) {
  Ac2(e) && Nc2(Pc2(e), t2);
}
function Ic2(e, t2) {
  Object.assign(e, { propertyControls: t2 }), Fc2(e, t2);
}
function Lc2(e) {
  return e.propertyControls;
}
function Rc2(e) {
  return CS in e;
}
function zc2(e, t2) {
  if (!Rc2(e)) return;
  let n2 = Iy.getNumber(e.opacity);
  n2 !== 1 && (t2.opacity = n2);
}
function Bc2(e) {
  let t2 = [];
  if (e && e.length) {
    let n2 = e.map((e2) => "drop-shadow(".concat(e2.x, "px ").concat(e2.y, "px ").concat(e2.blur, "px ").concat(e2.color, ")"));
    t2.push(...n2);
  }
  return t2;
}
function Vc2(e, t2) {
  if (!e.shadows || e.shadows.length === 0) return;
  let n2 = e.shadows.map((e2) => "".concat(e2.x, "px ").concat(e2.y, "px ").concat(e2.blur, "px ").concat(e2.color)).join(", ");
  n2 && (t2.textShadow = n2);
}
function Hc2(e, t2) {
  let n2 = [];
  U2(e.brightness) && n2.push("brightness(".concat(e.brightness / 100, ")")), U2(e.contrast) && n2.push("contrast(".concat(e.contrast / 100, ")")), U2(e.grayscale) && n2.push("grayscale(".concat(e.grayscale / 100, ")")), U2(e.hueRotate) && n2.push("hue-rotate(".concat(e.hueRotate, "deg)")), U2(e.invert) && n2.push("invert(".concat(e.invert / 100, ")")), U2(e.saturate) && n2.push("saturate(".concat(e.saturate / 100, ")")), U2(e.sepia) && n2.push("sepia(".concat(e.sepia / 100, ")")), U2(e.blur) && n2.push("blur(".concat(e.blur, "px)")), e.dropShadows && n2.push(...Bc2(e.dropShadows)), n2.length !== 0 && (t2.filter = t2.WebkitFilter = n2.join(" "));
}
function Uc2(e, t2) {
  U2(e.backgroundBlur) && (t2.backdropFilter = t2.WebkitBackdropFilter = "blur(".concat(e.backgroundBlur, "px)"));
}
function Wc2(e, t2) {
  Uc2(e, t2), Hc2(e, t2);
}
function Gc2(e, t2) {
  let n2, r3 = (...r4) => {
    q2.clearTimeout(n2), n2 = q2.setTimeout(e, t2, ...r4);
  };
  return r3.cancel = () => {
    q2.clearTimeout(n2);
  }, r3;
}
function Kc2(...e) {
  return e.filter(Boolean).join(" ");
}
function qc2() {
  let e = y.useContext(ES);
  return !Number.isNaN(e.update);
}
function Jc2(e, t2) {
  let n2 = {}, r3 = {};
  for (let i in e) {
    let a2 = Yc2(i);
    if (a2 && t2.has(a2)) {
      n2[a2] = e[i];
      continue;
    }
    r3[i] = e[i];
  }
  return [n2, r3];
}
function Yc2(e) {
  if (e.startsWith(OS)) return e.substr(kS);
}
function Xc2(e, t2, n2) {
  let r3 = Se.map(e, (e2) => Ie(e2) ? Ae(e2, t2) : e2);
  return n2 ? r3 : mt(pt, { children: r3 });
}
function Zc2(e) {
  let t2 = La2(() => Qc2(e));
  return t2.useSetup(e), t2.cloneAsElement;
}
function Qc2(e) {
  let t2 = { forwardedRef: e, childRef: null, ref: null };
  t2.ref = $c2(t2);
  let n2 = (e2, n3) => {
    if (!t2.forwardedRef && t2.forwardedRef === e2) {
      t2.ref = n3;
      return;
    }
    let r4 = !1;
    t2.childRef !== n3 && (t2.childRef = n3, r4 = !0), t2.forwardedRef !== e2 && (t2.forwardedRef = e2, r4 = !0), r4 && (t2.ref = $c2(t2));
  }, r3 = !1;
  function i(i2, a3) {
    if (r3) throw ReferenceError("useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.");
    return r3 = !0, Se.count(i2) > 1 && e && (t2.forwardedRef = void 0, t2.ref = t2.childRef), Se.map(i2, (e2) => {
      if (Ie(e2)) {
        let r4 = "ref" in e2 ? e2.ref : void 0;
        n2(t2.forwardedRef, r4);
        let i3 = Je3(a3) ? a3(e2.props) : a3;
        return Ae(e2, t2.ref === r4 ? i3 : { ...i3, ref: t2.ref });
      }
      return e2;
    });
  }
  let a2 = function(e2, t3) {
    return mt(pt, { children: i(e2, t3) });
  };
  return a2.cloneAsArray = i, { useSetup: (e2) => {
    r3 = !1, n2(e2, t2.childRef);
  }, cloneAsElement: a2 };
}
function $c2(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t2, childRef: n2 } = e;
  return (e2) => {
    Ps2(n2, e2), Ps2(t2, e2);
  };
}
function el2(e, t2, n2, r3, i, a2, o, s) {
  let c = y.Children.toArray(t2), l = c[0];
  if (c.length !== 1 || !y.isValidElement(l)) return console.warn("PropertyOverrides: expected exactly one React element for a child", t2), o(t2, n2);
  let u = [], d = [];
  for (let [t3] of Object.entries(r3)) {
    if (t3 === i) continue;
    let n3 = e[t3];
    if (!n3 || !il2(l.props, n3)) {
      d.push(t3);
      continue;
    }
    let r4 = rl2([t3], a2);
    r4.length && u.push({ variants: r4, propOverrides: n3 });
  }
  if (u.length === 0) return o(l, n2);
  let f = rl2([i, ...d], a2);
  f.length && u.unshift({ variants: f });
  let p = [];
  for (let { variants: e2, propOverrides: t3 } of u) {
    if (s && !e2.includes(s)) continue;
    let c2 = s ? "active-branch" : e2.join("+"), d2 = mt(jS.Provider, { value: { primaryVariantId: i, variants: new Set(e2) }, children: o(l, t3 ? { ...n2, ...t3 } : n2) }, c2), f2 = nl2(e2, a2, r3);
    f2.length ? (V2(u.length > 1, "Must branch out when there are hiddenClassNames"), d2 = mt("div", { className: "".concat(MS, " ").concat(f2.join(" ")), suppressHydrationWarning: !0, children: d2 }, c2)) : V2(u.length === 1, "Cannot branch out when hiddenClassNames is empty"), p.push(d2);
  }
  return V2(!s || p.length === 1, "Must render exactly one branch when activeVariantId is given"), s ? p : [...p, mt("div", { className: NS }, "property-overrides-separator")];
}
function tl2(e) {
  return e.split("-")[2];
}
function nl2(e, t2, n2) {
  let r3 = [];
  for (let [i, a2] of Object.entries(n2)) {
    let n3 = t2 && !t2.has(i);
    e.includes(i) || n3 || r3.push("hidden-".concat(tl2(a2)));
  }
  return r3;
}
function rl2(e, t2) {
  return t2 ? e.filter((e2) => t2.has(e2)) : e;
}
function il2(e, t2) {
  for (let n2 of Object.keys(t2)) if (!Tt2(e[n2], t2[n2], !0)) return !0;
  return !1;
}
function al2(e, t2, n2) {
  return !n2 || !e ? t2 : { ...t2, ...n2[e] };
}
function ol2(e) {
  return y.forwardRef(({ optimized: t2, ...n2 }, r3) => {
    let i = y.useContext(AS), a2 = y.useContext(jS)?.variants, o = n2[VS];
    o && !On2() && zS.setAll(o, a2, t2 ? n2 : null, i);
    let s = US(n2);
    return mt(e, { ref: r3, ...n2, ...s });
  });
}
function sl2(e) {
  return R2(e) || Array.isArray(e);
}
function cl2(e) {
  return e in KS;
}
function ll2(e, t2) {
  let n2 = La2(() => ({ values: GS(t2 ? e : void 0) }));
  return y.useEffect(() => {
    if (!t2) for (let e2 of WS) {
      let t3 = KS[e2];
      Qe3(t3) || n2.values[e2].set(t3);
    }
  }, [t2]), n2;
}
function ul2({ loopEffectEnabled: e, loopRepeatDelay: t2, loopTransition: n2, loopRepeatType: r3, loop: a2, loopPauseOffscreen: o }, u) {
  let d = Bo(), f = La2(GS), p = Qe(!1), m = XS(), h = Qe(null), g = Ve(async () => {
    if (!a2) return;
    let e2 = n2 || void 0, t3 = p.current && r3 === "mirror", i = t3 ? KS : a2, o2 = t3 ? a2 : KS;
    return p.current = !p.current, h.current = Promise.all(WS.map((t4) => {
      if (!(d && t4 !== "opacity")) return f[t4].jump(o2[t4] ?? KS[t4]), new Promise((n3) => {
        let r4 = { ...e2, onComplete: () => n3() }, a3 = i[t4] ?? o2[t4];
        typeof a3 == "number" && Sp(f[t4], a3, r4);
      });
    })), h.current;
  }, [a2, r3, n2, d]), [_, v] = $e(!1), b = Qe(!1), x = Ve(async () => {
    !e || !b.current || (await g(), await m(t2 ?? 0), x());
  }, [g, m, e, t2]), C = Ve(() => {
    b.current || (b.current = !0, ze(() => v(!0)), x());
  }, [x]), w = Ve((e2 = !0) => {
    WS.forEach((e3) => {
      f[e3].stop();
    }), WS.forEach((e3) => {
      f[e3].set(KS[e3]);
    }), p.current = !1, e2 && (b.current = !1, ze(() => v(!1)));
  }, []), T = e && a2, E2 = Ve(() => {
    document.hidden ? w(!1) : b.current && (b.current = !1, C());
  }, [C, w]);
  Ge(() => {
    if (T) return document.addEventListener("visibilitychange", E2), () => {
      document.removeEventListener("visibilitychange", E2);
    };
  }, [T, E2]), Ge(() => {
    T && o || (T ? C() : w());
  }, [C, w, o, T]), Ge(() => () => w(), [w]);
  let D2 = Qe(!1), O2 = Ve(async () => {
    h.current && (await h.current, !D2.current && w());
  }, [w]);
  Xx(u, Ve((e2) => {
    e2.isIntersecting ? (D2.current = !0, C()) : (D2.current = !1, O2());
  }, [C, O2]), { enabled: T && o });
  let k2 = _ || !o;
  return Xe(() => ({ values: f, style: T && k2 ? qS : JS }), [T, k2]);
}
function dl2(e, t2, n2, r3, i) {
  let a2 = n2 / 100 - 1;
  return (i ? (t2 - r3) * a2 : 0) + -e * a2;
}
function fl2(e, n2, r3) {
  let { speed: i = 100, offset: a2 = 0, adjustPosition: o = !1, parallaxTransformEnabled: s } = e, c = y.useRef(null), l = Bo(), u = y.useCallback((e2) => c.current === null || i === 100 ? 0 : dl2(e2, c.current, i, a2, o), [i, a2, o]), { scrollY: d } = Ao(), f = Po(d, u), p = jo(o && c.current === null ? "hidden" : r3), m = jo(0), g = He(Yx);
  return Rs2(n2, (e2) => {
    if (e2 === null || !s) return;
    let t2 = zs2(g, "undefined", e2, null, (e3) => {
      c.current = e3.boundingClientRect.top, R.update(() => {
        f.set(u(d.get())), o && p.set(r3 ?? "initial");
      }), t2();
    });
    return t2;
  }, [o, s]), Mt2(() => {
    s && f.set(0);
  }), { values: { y: l || !s ? m : f }, style: s ? { ...qS, visibility: p } : JS };
}
function pl2(e) {
  return typeof e == "object" && !!e;
}
function ml2(e) {
  if (pl2(e)) return e?.transition;
}
function hl2(e, t2, n2, r3, i, a2) {
  let o = ml2(e);
  return Promise.all(WS.map((s) => new Promise((c) => {
    if (n2 && s !== "opacity") return c();
    let l = t2.values[s];
    l.stop();
    let u = pl2(e) ? e?.[s] ?? KS[s] : KS[s];
    if (X(u) && (u = u.get()), !z2(u)) return c();
    let d = Ju.get(r3.current);
    d && d.setBaseTarget(s, u);
    let f;
    if (R2(i) && !l?.hasAnimated && q2.MotionHandoffAnimation) {
      let e2 = q2.MotionHandoffAnimation(i, s, R);
      e2 && (f = e2);
    }
    a2 ? l.set(u) : Sp(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
  })));
}
function gl2({ initial: e, animate: t2, exit: n2, presenceInitial: r3, presenceAnimate: i, presenceExit: a2 }, o, s, c, u) {
  let d = r3 ?? e, f = i ?? t2, p = a2 ?? n2, [m, h] = Zi(), g = Qe({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }), _ = La2(() => {
    let e2 = d ?? c;
    if (!B2(e2)) return { values: GS() };
    let t3 = {};
    for (let n3 in e2) {
      let r4 = B2(e2) ? e2[n3] : void 0;
      z2(r4) && (t3[n3] = r4);
    }
    return { values: GS(t3) };
  });
  Rs2(o, (e2) => {
    let { hasMounted: t3 } = g.current;
    if (t3 && f) return;
    let n3 = Ju.get(e2);
    if (n3) {
      Object.assign(g.current, { hasMounted: !0 });
      for (let e3 in _.values) {
        if (!cl2(e3)) continue;
        let t4 = c?.[e3];
        n3.setBaseTarget(e3, z2(t4) ? t4 : KS[e3]);
      }
    }
  }, [f]);
  let v = Bo();
  Rs2(o, (e2) => {
    if (!s) {
      h?.();
      return;
    }
    if (e2 === null) return;
    if (m !== g.current.lastPresence) {
      Object.assign(g.current, { lastPresence: m }), m ? d && f && (Object.assign(g.current, { running: !0 }), hl2(f, _, v, o, u).then(() => Object.assign(g.current, { running: !1 }))) : p ? (Object.assign(g.current, { running: !0 }), hl2(p, _, v, o, u).then(() => Object.assign(g.current, { running: !1 })).then(() => h())) : h();
      return;
    }
    let { lastAnimate: t3, running: n3 } = g.current;
    Tt2(f, t3) || !f || (Object.assign(g.current, { lastAnimate: f }), hl2(f, _, v, o, u, !n3).then(() => Object.assign(g.current, { running: !1 })));
  });
  let y2 = s && f;
  return Xe(() => ({ values: _.values, style: y2 ? qS : JS }), [y2]);
}
function _l2(e, t2) {
  let n2 = 0, r3 = e;
  for (; r3 && r3 !== t2 && r3 instanceof HTMLElement; ) n2 += r3.offsetTop, r3 = r3.offsetParent;
  return n2;
}
function vl2(e, t2 = 0, n2) {
  let r3 = [], i = [];
  for (let a2 = e.length; a2 >= 0; a2--) {
    let { ref: o, offset: s } = e[a2] ?? {};
    if (!o?.current) continue;
    let c = _l2(o.current, document.documentElement) - $S - (s ?? 0) - t2, l = o.current?.clientHeight ?? 0, u = r3[r3.length - 1], d = Math.max(c + l, 0);
    r3.push(c), i.unshift(Math.max(c, 0), u === void 0 ? d : Math.min(d, Math.max(u - 1, 0))), n2?.(a2);
  }
  return i;
}
function yl2(e, t2 = 0) {
  return e < t2 ? "up" : "down";
}
function bl2(e, t2, n2 = {}) {
  let { direction: r3, target: i } = e ?? {}, { repeat: a2 = !0, enabled: o = !0 } = n2, s = jt2();
  y.useEffect(() => {
    if (!r3 || !o) return;
    let e2, n3 = 0, s2, c;
    return Do((o2, { y: l }) => {
      if (!a2 && c === i || l.current > l.scrollLength || l.current < 0) return;
      let u = yl2(l.current, e2);
      e2 = l.current;
      let d = u !== s2;
      if (s2 = u, d) n3 = l.current;
      else {
        if (Math.abs(l.current - n3) < eC) return;
        let e3 = u === r3 ? i : void 0;
        e3 !== c && t2(e3), c = e3;
      }
    });
  }, [s, r3, a2, i, o, t2]);
}
function xl2(e, t2, n2) {
  let r3 = vl2(e, t2), i = [...nC], a2 = r3[0];
  if (!z2(a2)) return rC;
  if (a2 > 1 && (r3.unshift(0, a2 - 1), i.unshift("initial", "initial")), n2) {
    let e2 = r3[r3.length - 1];
    if (!z2(e2)) return rC;
    r3.push(e2 + 1), i.push("exit");
  }
  return { inputRange: r3, outputRange: i };
}
function Sl2(e) {
  return { x: e?.x ?? KS.x, y: e?.y ?? KS.y, scale: e?.scale ?? KS.scale, opacity: e?.opacity ?? KS.opacity, transformPerspective: e?.transformPerspective ?? KS.transformPerspective, rotate: e?.rotate ?? KS.rotate, rotateX: e?.rotateX ?? KS.rotateX, rotateY: e?.rotateY ?? KS.rotateY, skewX: e?.skewX ?? KS.skewX, skewY: e?.skewY ?? KS.skewY, transition: e?.transition ?? void 0 };
}
function Cl2({ opacity: e, targetOpacity: t2, perspective: n2, enter: r3, exit: i, animate: a2, ...o }) {
  return y.useMemo(() => ({ initial: r3 ?? Sl2({ ...o, opacity: e ?? t2 ?? 1, transformPerspective: n2 }), animate: a2 ?? Sl2({ opacity: t2 }), exit: i ?? Sl2() }), [a2, o, r3, i, e, t2, n2]);
}
function wl2(e, t2) {
  let n2 = Bo(), r3 = Cl2(e), i = e.styleAppearEffectEnabled, a2 = ll2(i ? r3.initial : r3.animate, i), o = y.useRef({ isPlaying: !1, scheduledAppearState: void 0, lastAppearState: !e.styleAppearEffectEnabled }), s = jt2(), c = y.useRef(), l = y.useCallback(async ({ transition: i2, ...o2 }, s2) => {
    let l2 = i2 ?? r3.animate.transition ?? e.transition;
    await c.current;
    let u2 = Ju.get(t2.current);
    c.current = Promise.all(WS.map((e2) => {
      s2 && a2.values[e2].set(r3.initial[e2] ?? KS[e2]);
      let t3 = o2[e2] ?? KS[e2];
      return u2 && typeof t3 != "object" && u2.setBaseTarget(e2, t3), new Promise((r4) => {
        if (n2 && e2 !== "opacity") z2(t3) && a2.values[e2].set(t3), r4();
        else {
          let n3 = { restDelta: e2 === "scale" ? 1e-3 : void 0, ...l2, onComplete: () => r4() };
          typeof t3 == "number" && Sp(a2.values[e2], t3, n3);
        }
      });
    }));
  }, []), u = e.animateOnce && o.current.lastAppearState === !0;
  Vs2(t2, (e2) => {
    let { isPlaying: t3, lastAppearState: n3 } = o.current;
    if (t3) {
      o.current.scheduledAppearState = e2;
      return;
    }
    o.current.scheduledAppearState = void 0, o.current.lastAppearState = e2, n3 !== e2 && l(e2 ? r3.animate : r3.exit, e2);
  }, { enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !u, animateOnce: !!e.animateOnce, threshold: { y: e.threshold } });
  let d = e.targets && i && !e.scrollDirection;
  return y.useEffect(() => {
    if (!d) return;
    let t3 = { initial: !0 }, n3 = "initial";
    return Do((i2, { y: a3 }) => {
      let { targets: o2 } = e;
      if (!o2 || !o2[0] || o2[0].ref && !o2[0].ref.current) return;
      let { inputRange: s2, outputRange: c2 } = xl2(o2, (e.threshold ?? 0) * a3.containerLength, !!e.exit);
      if (s2.length === 0 || s2.length !== c2.length) return;
      let u2 = Kn(a3.current, s2, c2);
      if (e.animateOnce && t3[u2] || (t3[u2] = !0, n3 === u2)) return;
      n3 = u2;
      let d2 = mb(r3)[u2];
      d2 && l(d2);
    });
  }, [s, d]), bl2(e.scrollDirection, (e2) => void l(e2 ?? r3.animate), { enabled: i, repeat: !e.animateOnce }), Mt2(() => {
    if (i && !(!e.targets && !e.scrollDirection)) for (let e2 of WS) a2.values[e2].set(r3.initial?.[e2] ?? KS[e2]);
  }), Xe(() => ({ values: a2.values, style: i ? qS : JS }), [i]);
}
function Tl2(e, t2) {
  let n2 = y.useRef({});
  y.useEffect(() => {
    if (t2 !== void 0) for (let r3 of b_(e)) {
      let i = function() {
        let e2 = n2.current[r3];
        e2 && e2.stop(), n2.current[r3] = Et({ keyframes: [a2.get(), s], velocity: a2.getVelocity(), ...t2, restDelta: 1e-3, onUpdate: o });
      }, a2 = e[r3], o, s;
      a2.attach((e2, t3) => (s = e2, o = t3, R.postRender(i), a2.get()));
    }
  }, [JSON.stringify(t2)]);
}
function El2(e, t2) {
  let n2 = oC();
  return { inputRange: vl2(e, t2, (t3) => {
    let r3 = e[t3 - 1]?.target, i = e[t3]?.target;
    for (let e2 of WS) n2[e2]?.unshift(r3?.[e2] ?? 0, i?.[e2] ?? 0);
  }), effectKeyOutputRange: n2 };
}
function Dl2(e) {
  let t2 = oC();
  for (let { target: n2 } of e) for (let e2 of WS) t2[e2]?.push(n2[e2]);
  return t2;
}
function Ol2({ transformTrigger: e, styleTransformEffectEnabled: t2, transformTargets: n2, spring: r3, transformViewportThreshold: i = 0 }, a2) {
  let o = Bo(), s = ll2(aC(n2, o), t2), c = !t2 || !n2, l = e === "onScrollTarget", u = jt2();
  return Ye(() => {
    if (!(c || !l)) return Do((e2, { y: t3 }) => {
      if (!n2[0] || n2[0].ref && !n2[0].ref.current) return;
      let { inputRange: r4, effectKeyOutputRange: a3 } = El2(n2, i * t3.containerLength);
      if (r4.length !== 0) for (let e3 of WS) o && e3 !== "opacity" || r4.length === a3[e3].length && a3[e3][0] !== void 0 && s.values[e3].set(Kn(t3.current, r4, a3[e3]));
    });
  }, [o, l, i, n2, c]), Rs2(a2, (t3) => {
    if (c || l || t3 === null) return;
    let r4 = Dl2(n2);
    return Do((e2, { y: t4 }) => {
      for (let e3 of WS) o && e3 !== "opacity" || sC.length === r4[e3].length && r4[e3][0] !== void 0 && s.values[e3].set(Kn(t4.progress, sC, r4[e3]));
    }, e === "onInView" ? { target: t3 ?? void 0, offset: ["start end", "end end"] } : void 0);
  }, [u, o, e, l, n2, c]), Tl2(s.values, r3), Mt2(() => {
    if (c) return;
    let e2 = aC(n2, o);
    for (let t3 of WS) s.values[t3].set(e2?.[t3] ?? KS[t3]);
  }), y.useMemo(() => ({ values: s.values, style: t2 ? qS : JS }), [t2]);
}
function kl2(e, t2, n2) {
  return !(e in n2) && t2 in n2 || n2[e] === !0;
}
function Al2(e) {
  let t2 = { parallax: {}, styleAppear: {}, styleTransform: {}, presence: { animate: e.animate, initial: e.initial, exit: e.exit }, loop: {}, forwardedProps: {}, targetOpacityValue: e.__targetOpacity, withPerspective: e.__perspectiveFX, inSmartComponent: e.__smartComponentFX };
  for (let n2 in e) {
    if (n2 === "__targetOpacity" || n2 === "__perspectiveFX" || n2 === "__smartComponentFX") continue;
    let r3 = Yc2(n2);
    if (r3) {
      for (let i of lC) if (cC[i]?.has(r3)) {
        t2[i][r3] = mb(e)[n2];
        break;
      }
    } else t2.forwardedProps[n2] = mb(e)[n2];
  }
  return t2.parallax.parallaxTransformEnabled = kl2("parallaxTransformEnabled", "speed", t2.parallax), t2.styleAppear.styleAppearEffectEnabled = kl2("styleAppearEffectEnabled", "animateOnce", t2.styleAppear), t2;
}
function jl2(e) {
  return B2(e) && fC in e;
}
function Ml2(e, t2) {
  if (!e || !B2(e)) return t2;
  for (let n2 in e) {
    let r3 = e[n2];
    !X(r3) || !cl2(n2) || z2(r3.get()) && t2[n2].push(r3);
  }
}
function Nl2(e) {
  return R2(e) || Array.isArray(e);
}
function Fl2({ componentIdentifier: e, children: n2 }) {
  return n2(He(mC)[e] ?? {});
}
function Il2() {
  return y.useContext(hC);
}
function Ll2(e) {
  return e instanceof Error && (e.message.includes("A component suspended while responding to synchronous input.") || e.message.includes("Minified React error #426"));
}
function Rl2() {
  if (r2 === void 0 || xC) return mt("div", { hidden: !0, dangerouslySetInnerHTML: { __html: "<!-- SuspenseThatPreservesDOM fallback rendered -->" } });
  throw CC;
}
function zl2({ children: e }) {
  return He(TC) ? mt(pt, { children: e }) : mt(Oe, { fallback: wC, children: e });
}
function Bl2() {
  return mt("div", { hidden: !0, dangerouslySetInnerHTML: { __html: "<!-- Code boundary fallback rendered -->" } });
}
function Vl2(e, t2) {
  if (!s_ || Math.random() > 0.01) return;
  let n2 = e instanceof Error && typeof e.stack == "string" ? e.stack : null, r3 = t2?.componentStack;
  sn2("published_site_load_recoverable_error", { message: String(e), stack: n2, componentStack: n2 ? void 0 : r3 });
}
function Hl2(...e) {
  console.error(...e);
}
function Ul2() {
  return Y2.current() !== Y2.canvas;
}
function Wl2({ getErrorMessage: e, fallback: t2, children: n2 }) {
  return Ul2() ? mt(Gl2, { fallback: t2, children: mt(DC, { fallback: t2, getErrorMessage: e, children: n2 }) }) : n2;
}
function Gl2({ children: e, fallback: t2 = EC }) {
  return r2 === void 0 ? mt(Oe, { fallback: t2, children: e }) : mt(zl2, { children: e });
}
function Kl2() {
  return y.useContext(kC);
}
function ql2() {
  let e = Kl2();
  return y.useMemo(() => {
    if (!e) return;
    let t2 = e;
    for (; t2.parent && t2.parent.level > 0; ) t2 = t2.parent;
    return t2;
  }, [e]);
}
function Jl2({ children: e, scopeId: t2, nodeId: n2 }) {
  let r3 = Kl2(), i = y.useMemo(() => ({ level: (r3?.level ?? 0) + 1, scopeId: t2, nodeId: n2, parent: r3 }), [t2, n2, r3]);
  return mt(kC.Provider, { value: i, children: e });
}
function Yl2(e, t2) {
  return "".concat(AC).concat(e, ":").concat(t2);
}
function Xl2(e, t2) {
  return Ql2("component", e, t2);
}
function Zl2(e, t2) {
  return Ql2("override", e, t2);
}
function Ql2(e, t2, n2) {
  return "A code ".concat(e, " crashed while rendering due to the error above. To find and fix it, open the project in the editor \u2192 open Quick Actions (press Cmd+K or Ctrl+K) \u2192 paste this: ").concat(Yl2(t2, n2), " \u2192 click \u201CShow Layer\u201D.");
}
function $l2(e, t2, n2, r3, i, a2) {
  let o = tu2(e, t2, n2, a2);
  return o && !i && r3 || o && i;
}
function eu2(e, t2, n2, r3) {
  return tu2(e, t2, n2, r3);
}
function tu2(e, t2, n2, r3) {
  return !!(Qe3(n2) || n2 === 1 && r3 && e === t2);
}
function nu2(e, t2, n2, r3, i, a2) {
  let o = Kl2();
  if (Qe3(t2) || Qe3(n2)) return mt(OC, { children: e });
  let { disableCustomCode: s } = yC();
  return s && r3 ? mt("div", { style: { padding: "12px 16px", borderWidth: 1, borderRadius: 6, borderStyle: "solid", borderColor: "rgba(149, 149, 149, 0.15)", backgroundColor: "rgba(149, 149, 149, 0.1)", fontSize: 12, color: "#a5a5a5" }, children: "Code component disabled" }) : ($l2(t2, o?.scopeId, o?.level, r3 ?? !1, i ?? !1, a2 ?? !1) && (e = mt(Wl2, { getErrorMessage: Xl2.bind(null, t2, n2), fallback: null, children: e })), i && (e = mt(Jl2, { scopeId: t2, nodeId: n2, children: e })), e);
}
function ru2(e, t2, n2) {
  let r3 = {};
  for (let [, i] of e) for (let e2 of i) {
    let i2 = r3[e2] ?? t2[e2] ?? n2[e2];
    i2 && (r3[e2] = i2);
  }
  return r3;
}
function iu2(e) {
  return !(!e || e.placement || e.alignment);
}
function au2(e) {
  switch (e) {
    case "start":
      return "0%";
    case "center":
      return "-50%";
    case "end":
      return "-100%";
    default:
      H2(e);
  }
}
function ou2(e, t2 = "center") {
  switch (e) {
    case "top":
      return "".concat(au2(t2), ", -100%");
    case "right":
      return "0%, ".concat(au2(t2));
    case "bottom":
      return "".concat(au2(t2), ", 0%");
    case "left":
      return "-100%, ".concat(au2(t2));
    default:
      return "-50%, -50%";
  }
}
function su2(e, t2) {
  let n2 = document.elementFromPoint(e, t2);
  for (; n2; ) {
    if (n2 === document.body) return;
    let e2 = n2.getAttribute("data-framer-cursor");
    if (e2) return e2;
    if (n2.hasAttribute(zC)) {
      let e3 = n2.getAttribute(zC);
      n2 = n2.parentElement, e3 && (n2 = document.getElementById(e3) ?? n2);
    } else n2 = n2.parentElement;
  }
}
function cu2(e) {
  let { registerCursors: n2 } = He(NC), r3 = La2(() => e), i = Ke();
  Ye(() => n2(r3, i), [n2, i]);
}
function lu2(e) {
  return !!(e && typeof e == "object" && VC in e);
}
function uu2(e) {
  return "".concat(e.scopeId, ":").concat(e.nodeId, ":").concat(e.furthestExternalComponent?.scopeId, ":").concat(e.furthestExternalComponent?.nodeId);
}
function du2() {
  return Y2.current() === Y2.canvas;
}
function fu2(e) {
  return e !== void 0 && !!(e.startsWith("#") || e.startsWith("/") || e.startsWith("."));
}
function pu2(e, t2) {
  try {
    return !!new URL(e).protocol;
  } catch {
  }
  return t2;
}
function mu2(e, t2, n2, r3) {
  if (R2(e)) {
    let i2 = fu2(e);
    if (!t2.routes || !t2.getRoute || !n2 || !i2) return;
    let [a2] = e.split("#", 2);
    if (a2 === void 0) return;
    let [o] = a2.split("?", 2);
    if (o === void 0) return;
    try {
      let { routeId: e2 } = Ei2(t2.routes, o, o === "", r3);
      return t2.getRoute(e2);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t2.getRoute?.(i);
}
function hu2(e) {
  return R2(e) && e.startsWith("data:".concat(JC));
}
function gu2(e) {
  if (hu2(e)) try {
    let t2 = new URL(e), n2 = t2.pathname.substring(JC.length), r3 = t2.searchParams, i = r3.has(WC) ? r3.get(WC) : void 0, a2, o = r3.get(GC), s = r3.get(KC), c = r3.get(qC);
    return o && s && c && (a2 = { collection: o, collectionItemId: s, pathVariables: Object.fromEntries(new URLSearchParams(c).entries()) }), { target: n2 === "none" ? null : n2, element: i === "none" ? void 0 : i, collectionItem: a2 };
  } catch {
    return;
  }
}
function _u2(e, t2, n2) {
  let r3 = t2.getAttribute("data-framer-page-link-target"), i, a2;
  if (r3) {
    i = t2.getAttribute("data-framer-page-link-element") ?? void 0;
    let e2 = t2.getAttribute("data-framer-page-link-path-variables");
    e2 && (a2 = Object.fromEntries(new URLSearchParams(e2).entries()));
  } else {
    let e2 = t2.getAttribute("href");
    if (!e2) return !1;
    let n3 = gu2(e2);
    if (!n3?.target) return !1;
    r3 = n3.target, i = n3.element ?? void 0, a2 = n3.collectionItem?.pathVariables;
  }
  let o = i ? t2.dataset.framerSmoothScroll !== void 0 : void 0;
  return e(r3, i, Object.assign({}, n2, a2), o), !0;
}
function vu2(e) {
  if (!hu2(e)) return e;
  let t2 = gu2(e);
  if (!t2) return;
  let { target: n2, element: r3, collectionItem: i } = t2;
  if (n2) return { webPageId: n2, hash: r3 ?? void 0, pathVariables: yu2(i) };
}
function yu2(e) {
  if (!e) return;
  let t2 = {};
  for (let n2 in e.pathVariables) {
    let r3 = e.pathVariables[n2];
    r3 && (t2[n2] = r3);
  }
  return t2;
}
function bu2(e, n2, r3, i, a2, o) {
  let c = He(YC), l = ql2(), u = Xe(() => ({ scopeId: n2, nodeId: r3, furthestExternalComponent: l }), [n2, r3, l]), d = Ot2(), f = At2(), { locales: p } = Xn2(), m = Xe(() => {
    let e2 = lu2(i) ? i : vu2(i);
    if (e2) return mu2(e2, d, f, p);
  }, [f, i, d, p]), h = !!(!du2() && c?.nodeId && u.nodeId), _ = Ve((e2) => {
    if (a2.href) {
      if (e2.preventDefault(), e2.stopPropagation(), Pn2(e2)) {
        Cu2(a2.href, "", "_blank");
        return;
      }
      m ? a2.navigate?.() : Cu2(a2.href, a2.rel, a2.target);
    }
  }, [a2, m]), v = Ve((e2) => {
    a2.href && (e2.preventDefault(), e2.stopPropagation(), Cu2(a2.href, "", "_blank"));
  }, [a2]), y2 = Ve((e2) => {
    a2.href && e2.key === "Enter" && (e2.preventDefault(), e2.stopPropagation(), m ? a2.navigate?.() : Cu2(a2.href, a2.rel, a2.target));
  }, [a2, m]);
  Rs2(o, (e2) => {
    e2 !== null && h && (e2.dataset.hydrated = "true");
  }, [h]);
  let b = e;
  return h && (Se.forEach(e, (e2) => {
    Su2(e2) && (V2(xu2(c), "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"), V2(xu2(u), "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"), UC.collectNestedLink(c, u));
  }), b = Se.map(e, (e2) => {
    if (!Su2(e2)) return e2;
    let t2 = wu2(e2.type), { children: n3, ...r4 } = e2.props, i2 = { ...r4, "data-nested-link": !0, role: "link", tabIndex: 0, onClick: _, onAuxClick: v, onKeyDown: y2, as: r4.as && wu2(r4.as) }, a3 = "ref" in e2 ? e2.ref : void 0;
    return Me(t2, { ...i2, ref: a3 }, n3);
  })), mt(YC.Provider, { value: u, children: b });
}
function xu2(e) {
  return !Qe3(e?.nodeId);
}
function Su2(e) {
  return Ie(e) && (wu2(e.type) !== e.type || wu2(e.props.as) !== e.props.as);
}
function Cu2(e, t2, n2) {
  let r3 = document.createElement("a");
  r3.href = e, t2 && (r3.rel = t2), n2 && (r3.target = n2), document.body.appendChild(r3), r3.click(), r3.remove();
}
function wu2(e) {
  return e === "a" ? "span" : fs(e) && ps(e) === "a" ? Xf.span : e;
}
function Tu2(e) {
  ew = e;
}
function Eu2() {
  return ew;
}
function Du2(e, t2) {
  return e instanceof HTMLAnchorElement ? e : e instanceof Element ? e === t2 ? null : Du2(e.parentElement, t2) : null;
}
function Ou2({ children: e }) {
  return mt(zl2, { children: e });
}
function ku2(e) {
  return Fe(function(t2, n2) {
    return mt(Ou2, { children: mt(e, { ...t2, ref: n2 }) });
  });
}
function Au2(e, t2, n2, r3, i, a2) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n2;
  return Mu2(e, t2, o, s, a2, c, l, i, r3);
}
function ju2(e, t2, n2, r3) {
  if (!(!e.routes || !e.getRoute) && fu2(t2)) try {
    let [i, a2] = t2.split("#", 2);
    V2(i !== void 0, "A href must have a defined pathname.");
    let [o] = i.split("?", 2);
    V2(o !== void 0, "A href must have a defined pathname.");
    let s = o === "", { routeId: c, pathVariables: l, localeId: u } = Ei2(e.routes, o, s, r3), d = e.getRoute(c);
    if (d) return { routeId: c, route: d, href: t2, elementId: a2, pathVariables: Object.assign({}, n2, l), locale: u ? r3?.find(({ id: e2 }) => e2 === u) : void 0 };
  } catch {
  }
}
function Mu2(e, t2, n2, r3, i, a2, o, s, c) {
  let l = { ...i, ...a2, ...s?.path }, u = { ...i, ...o, ...s?.hash }, d = e.getRoute?.(n2), f = di2(d, { currentRoutePath: t2?.path, currentRoutePathLocalized: t2?.pathLocalized, currentPathVariables: t2?.pathVariables, hash: r3, pathVariables: l, hashVariables: u, preserveQueryParams: e.preserveQueryParams, siteCanonicalURL: e.siteCanonicalURL, localeId: c?.id });
  return { routeId: n2, route: d, href: f, elementId: f.split("#", 2)[1], pathVariables: l, locale: c ?? void 0 };
}
function Nu2() {
  let e = He(nw), n2 = At2()?.pathVariables;
  return e || n2;
}
function Pu2(e, { webPageId: t2, hash: n2, pathVariables: r3 }, i) {
  if (t2 !== e.id || n2) return !1;
  if (e.path && e.pathVariables) {
    let t3 = Object.assign({}, i, r3);
    for (let [, n3] of e.path.matchAll(tw)) if (!n3 || e.pathVariables[n3] !== t3[n3]) return !1;
  }
  return !0;
}
function Fu2() {
  return !!Pi2("ss-only-routes");
}
function Iu2(e) {
  if (r2 === void 0) return;
  let t2 = r2.location.href, n2;
  try {
    n2 = new URL(e, t2);
  } catch {
    return;
  }
  return n2.hash = "", n2;
}
function Lu2(e) {
  return Ni2("rewrite", e)?.description === "external";
}
function Ru2() {
  if (!yC().checkServerSideRouter) return !1;
  if (ow === void 0) {
    let e = Fu2();
    sw = !e && En2() && kn2() < 16.4, ow = e || sw;
  }
  return ow;
}
function zu2(e, t2) {
  if (e.type === "opaqueredirect" || !e.ok) return { decision: "server" };
  let n2 = e.headers.get("Framer-Location");
  if (n2) try {
    return { decision: "server", redirectUrl: new URL(n2, t2).href };
  } catch {
    return { decision: "server" };
  }
  let r3 = e.headers.get("Framer-Site-Id");
  return r3 === null ? { decision: Lu2(e.headers.get("server-timing")) ? "server" : "client" } : { decision: r3 === Eu2() ? "client" : "server" };
}
async function Bu2(e) {
  let t2 = await fetch(e, { method: "HEAD", redirect: "manual", credentials: "same-origin", headers: { "Framer-Navigation": "true" } });
  if (sw && t2.type !== "opaqueredirect" && t2.status !== 0 && t2.ok && !t2.headers.has("Framer-Location") && (sw = !1, Ni2("ss-only-routes", t2.headers.get("server-timing")) || (ow = !1)), t2.status >= 500) throw Error("Transient response status ".concat(t2.status));
  return zu2(t2, e);
}
function Vu2(e, t2) {
  rw.has(e) && rw.set(e, t2);
}
async function Hu2(e) {
  await yn2(iw);
  try {
    Vu2(e, await Bu2(e));
  } catch {
    rw.delete(e);
  }
}
async function Uu2(e) {
  try {
    let t2 = await Bu2(e);
    return Vu2(e, t2), t2;
  } catch {
    return Hu2(e), { decision: "server" };
  }
}
function Wu2(e) {
  if (!Ru2()) return;
  let t2 = Iu2(e);
  if (!t2 || t2.origin !== r2.location.origin) return;
  let n2 = t2.href;
  rw.has(n2) || rw.set(n2, Uu2(n2));
}
function Gu2(e) {
  let t2 = Iu2(e);
  if (!t2) return;
  let n2 = rw.get(t2.href);
  return n2 && !it2(n2) ? n2 : void 0;
}
async function Ku2(e) {
  let t2 = Iu2(e);
  if (!t2) return;
  let n2 = rw.get(t2.href);
  if (n2) return it2(n2) ? Promise.race([n2, yn2(aw).then(() => {
  })]) : n2;
}
function qu2(e) {
  !(e instanceof HTMLAnchorElement) || !e.href || Wu2(e.href);
}
function Ju2() {
  let e = n.connection || n.mozConnection || n.webkitConnection || {}, t2 = n.deviceMemory && n.deviceMemory > uw, n2, r3, i;
  function a2() {
    n2 = e.effectiveType || "", r3 = e.saveData || n2.includes("2g"), i = n2 === "3g" || t2 ? dw : fw;
  }
  e.addEventListener?.("change", a2), a2();
  let o = new IntersectionObserver(l, { threshold: lw }), s = 0;
  async function c(e2, t3) {
    if (r3) return;
    qu2(t3);
    let { id: n3, preload: i2 } = e2, a3 = hw.get(n3);
    if (!a3?.size || mw.has(n3)) return;
    ++s, mw.add(n3);
    let c2 = i2()?.catch(() => {
    });
    o.unobserve(t3), pw.delete(t3);
    for (let e3 of a3) o.unobserve(e3), pw.delete(e3);
    a3.clear(), hw.delete(n3), await c2, --s;
  }
  function l(e2) {
    for (let t3 of e2) {
      let e3 = t3.target, n3 = pw.get(e3);
      if (!n3 || mw.has(n3.id)) {
        o.unobserve(e3), pw.delete(e3);
        continue;
      }
      let r4 = n3.id, a3 = hw.get(r4), l2 = hw.get(r4)?.size ?? 0;
      if (t3.isIntersecting) {
        if (s >= i) continue;
        a3 ? a3.add(e3) : hw.set(r4, /* @__PURE__ */ new Set([e3])), setTimeout(c, cw, n3, e3);
      } else a3 && a3.delete(e3), l2 <= 1 && hw.delete(r4);
    }
  }
  return (e2, t3, n3) => {
    if (!mw.has(n3)) return pw.set(e2, { id: n3, preload: t3 }), o.observe(e2), () => {
      pw.delete(e2), o.unobserve(e2);
    };
  };
}
function Yu2(e, t2) {
  let n2 = fu2(e), r3 = { href: e === "" || pu2(e, n2) ? e : "https://".concat(e), target: Xu2(t2?.openInNewTab, n2), rel: n2 ? void 0 : t2?.rel };
  return t2?.preserveParams && (r3.href = Hn2(r3.href ?? e), r3["data-framer-preserve-params"] = !0), t2?.trackLinkClick && (r3.onClick = () => {
    t2.trackLinkClick(e);
  }), r3;
}
function Xu2(e, t2) {
  return e === void 0 ? t2 ? void 0 : "_blank" : e ? "_blank" : void 0;
}
function Zu2(e, t2) {
  console.warn(st2("Failed to resolve slug: ".concat(e instanceof Error ? e.message : t2 ?? "Unknown error")));
}
function Qu2(e, t2, n2) {
  try {
    let r3 = t2?.get(e.collectionId);
    if (!r3) return Zu2(void 0, "Couldn't find collection utils for collection id: \"".concat(e.collectionId, '"'));
    let i = r3.getSlugByRecordId(e.collectionItemId, n2 ?? void 0);
    return it2(i) ? i.catch(Zu2) : i;
  } catch (e2) {
    Zu2(e2);
  }
}
function $u2(e, t2, n2, r3, i = []) {
  function a2(e2) {
    if (!e2) return;
    let t3 = {};
    for (let a3 in e2) {
      let o2 = e2[a3];
      if (!o2) continue;
      let s = Qu2(o2, r3, n2);
      it2(s) ? i.push(s) : s && (t3[a3] = s);
    }
    return t3;
  }
  let o = { path: a2(e), hash: a2(t2) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function ed2() {
  let e = vn2();
  return Ve((t2, n2, r3, i = []) => $u2(t2, n2, r3, e, i), [e]);
}
function td2({ nodeId: e, clickTrackingId: t2, router: n2, href: r3, activeLocale: i }) {
  let a2 = vn2();
  return Ve(async (o) => {
    if (!n2.pageviewEventData?.current) return;
    let s = n2.pageviewEventData.current instanceof Promise ? await n2.pageviewEventData.current : n2.pageviewEventData.current, c = lu2(r3) ? r3 : vu2(r3);
    if (!lu2(c)) return sn2("published_site_click", { ...s, href: o ? nd2(o) : null, nodeId: e ?? null, trackingId: t2 || null, targetRoutePath: null, targetWebPageId: null, targetCollectionItemId: null }, "eager");
    let l = c.webPageId, u = n2?.getRoute?.(l), d = u?.path ?? null, f = null;
    if (u?.collectionId && c.pathVariables) {
      let e2 = a2?.get(u.collectionId);
      if (!e2) return;
      let [t3] = Object.values(c.pathVariables);
      if (R2(t3)) {
        let n3 = e2.getRecordIdBySlug(t3, i || void 0);
        f = (it2(n3) ? await n3 : n3) ?? null;
      }
    }
    return sn2("published_site_click", { ...s, href: o ? nd2(o) : null, nodeId: e ?? null, trackingId: t2 ?? null, targetRoutePath: d, targetWebPageId: l, targetCollectionItemId: f }, "eager");
  }, [e, t2, n2, r3, i, a2]);
}
function nd2(e) {
  try {
    let t2 = new URL(e, q2.document.baseURI);
    return t2.origin === q2.location.origin ? t2.pathname + t2.search + t2.hash : t2.href;
  } catch {
    return e;
  }
}
function rd2(e, t2, n2, r3, i, a2, o) {
  n2(), e.navigate?.(t2, r3, i, a2, o);
}
function id2(e, t2, n2) {
  return async (r3) => {
    let i = Pn2(r3), a2 = Du2(r3.target), o = !a2 || a2.getAttribute("target") === "_blank", s = !i && !o, c = () => void t2(e);
    if (!s) {
      await bv({ priority: "user-blocking", ensureContinueBeforeUnload: !0, continueAfter: "paint" }), c();
      return;
    }
    r3.preventDefault(), n2(c);
  };
}
function ad2(e, t2, n2) {
  return async (r3) => {
    let i = await od2(t2);
    if (i.decision === "client") {
      n2(r3);
      return;
    }
    sd2(e, r3, i.redirectUrl);
  };
}
async function od2(e) {
  return !e || !Ru2() ? { decision: "client" } : Gu2(e) || (Wu2(e), await Ku2(e) ?? { decision: "server" });
}
async function sd2(e, t2, n2) {
  await bv({ priority: "user-blocking", ensureContinueBeforeUnload: !0, continueAfter: "paint" }), t2?.(), r2.location.assign(cd2(e, n2));
}
function cd2(e, t2) {
  if (!t2) return e;
  try {
    let n2 = new URL(e, r2.location.href), r3 = new URL(t2);
    return n2.hash && !r3.hash && (r3.hash = n2.hash), r3.href;
  } catch {
    return t2;
  }
}
function ld2(e, t2) {
  if (t2 || r2 === void 0) return;
  let n2 = r2.location.href, r3;
  try {
    r3 = new URL(e, n2);
  } catch {
    return;
  }
  let i = new URL(n2);
  if (r3.origin === i.origin && !(r3.pathname === i.pathname && r3.search === i.search)) return r3.href;
}
function ud2(e, t2, n2, r3, i, a2, o, s) {
  if (!n2) return Yu2(e, r3);
  let c = ju2(t2, e, s, o);
  if (!c) return Yu2(e, r3);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return Yu2(e, r3);
  let m = di2(u, { currentRoutePath: n2.path, currentRoutePathLocalized: n2.pathLocalized, currentPathVariables: n2.pathVariables, hash: d, pathVariables: f, preserveQueryParams: t2.preserveQueryParams && !c_, siteCanonicalURL: t2.siteCanonicalURL, localeId: a2 }), h = Xu2(r3.openInNewTab, !0), g = h === "_blank", _ = ld2(m, g), v = { pathVariables: f, locale: p }, y2 = ad2(m, _, (e2) => rd2(t2, l, () => i(l, v, { priority: "user-blocking", yieldBeforePreload: !1, shouldLoadRouteData: !g }), d, f, r3.smoothScroll, e2));
  return { href: m, target: h, onClick: id2(m, r3.trackLinkClick, y2), navigate: y2, "data-framer-page-link-current": n2 && Pu2(n2, { webPageId: l, hash: d, pathVariables: f }, s) || void 0, preload: () => i(l, v, { priority: "background", yieldBeforePreload: !0, shouldLoadRouteData: !g }), _routeId: l, _pathVariables: f, _locale: p, _navigationUrl: _ };
}
function dd2(e, t2, n2) {
  let r3 = fd2(e.style, t2.style), i = { ...e, ...t2, ...r3 && { style: r3 }, ref: n2 }, { onTap: a2, onClick: o } = t2;
  if (!a2 && !o) return i;
  let { onClick: s, onTap: c } = e;
  return { ...i, onClick: o || s ? (e2) => {
    Je3(s) && s?.(e2), o?.(e2);
  } : void 0, onTap: a2 || c ? (e2, t3) => {
    Je3(c) && c?.(e2, t3), a2?.(e2, t3);
  } : void 0 };
}
function fd2(e, t2) {
  let n2 = B2(e) ? e : void 0, r3 = n2 && !Ze2(n2), i = t2 && !Ze2(t2);
  if (!(!r3 && !i)) return { ...n2, ...t2 };
}
function pd2(e, t2, n2) {
  if (!(t2 && Sn2())) return e;
  let { onClick: r3, ...i } = e;
  return r3 ? n2 ? { ...i, onTap: r3, onClick: md2 } : { ...i, onTap: r3 } : e;
}
function md2(e) {
  let t2 = Du2(e.target);
  !t2 || t2.getAttribute("target") === "_blank" || e.preventDefault();
}
function hd2(e, t2, n2, r3, i, a2) {
  let o = lu2(e) ? e : vu2(e);
  if (!lu2(o)) return R2(e) ? Yu2(e).href : void 0;
  if (!t2.getRoute || !t2.currentRouteId) return;
  let s = t2.getRoute(t2.currentRouteId), { webPageId: c, hash: l, pathVariables: u, hashVariables: d, unresolvedHashSlugs: f, unresolvedPathSlugs: p } = o, m = t2.getRoute(c), h = p || f ? a2?.(p, f) : void 0;
  if (it2(h)) return;
  let g = Object.assign({}, t2.currentPathVariables, n2, u, h?.path), _ = Object.assign({}, t2.currentPathVariables, n2, d, h?.hash);
  return di2(m, { currentRoutePath: s?.path, currentRoutePathLocalized: s?.pathLocalized, currentPathVariables: t2.currentPathVariables, hash: l, pathVariables: g, hashVariables: _, relative: !1, preserveQueryParams: t2.preserveQueryParams, onlyHash: r3, siteCanonicalURL: t2.siteCanonicalURL, localeId: i?.id, localeSlug: i?.slug });
}
function gd2({ EditorBar: e, fast: n2 = !1 }) {
  let r3 = He(vw), i = et(d_, n2 ? xw : Sw, p_), a2 = yC(), o = Xe(() => {
    let e2 = {}, t2;
    for (t2 in a2) a2.hasOwnProperty(t2) && (t2.startsWith("editorBar") || t2.startsWith("onPage")) && (e2[t2] = a2[t2]);
    return e2;
  }, [a2]);
  return !e || !r3 || !i ? null : mt(bw, { children: mt(Oe, { children: mt(e, { framerSiteId: r3, features: o }) }) });
}
function _d2({ currentRoutePath: e, routerAPI: t2, children: n2 }) {
  let r3 = Qe(), a2 = Qe(), o = Qe(t2), s = Qe(null);
  o.current = t2, Ge(() => {
    e && (r3.current ??= /* @__PURE__ */ new Set(), r3.current.add(e), a2.current?.(e));
  }, [e]);
  let [u] = $e(() => ({ getInitialState: () => ({ visitedPages: r3.current ?? /* @__PURE__ */ new Set(), getCurrentRoutePath: () => o.current ? yd2(o.current, o.current.currentRouteId, o.current.currentPathVariables) : "", resolveRoute: (e2) => o.current ? yd2(o.current, e2.webPageId, e2.pathVariables) : "", setRouteChangeHandler: (e2) => {
    a2.current = e2;
  }, sendTrackingEvent: async (e2) => {
    o.current && vd2(o.current.pageviewEventData.current, e2);
  } }), triggerStateRef: s }));
  return mt(Cw.Provider, { value: u, children: n2 });
}
async function vd2(e, t2) {
  if (!cn2(t2.trackingId)) return;
  let n2 = e instanceof Promise ? await e : e;
  n2 && sn2("published_site_trigger_invoke", { ...n2, ...t2, trackingId: t2.trackingId || null }, "lazy");
}
function yd2(e, t2, n2) {
  let r3 = e.getRoute(t2);
  return r3?.path ? n2 ? nr2(r3.path, n2) : r3.path : "";
}
function bd2(e, t2) {
  if (e.routeId !== t2.routeId) return !1;
  if (e.pathVariables === t2.pathVariables) return !0;
  let n2 = e.pathVariables || {}, r3 = t2.pathVariables || {};
  return n2.length === r3.length && Object.keys(n2).every((e2) => n2[e2] === r3[e2]);
}
function xd2() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ww = e.timeZone, Tw = e.locale;
}
function Sd2({ routeId: e, url: t2, pathVariables: n2, localeId: r3, contentLocaleId: i, canonicalPathVariables: a2 }) {
  zr2({ routeId: e, pathVariables: n2, localeId: r3, paginationInfo: kr2()?.paginationInfo, contentLocaleId: i, canonicalPathVariables: a2 }, t2);
}
function Cd2(e, t2, n2) {
  let { path: r3 } = t2;
  if (!r3) return;
  let { historyPath: i, hash: a2, pathVariables: o, localeId: s, currentRoutePath: c, contentLocaleId: l, canonicalPathVariables: u } = n2, d = c !== void 0 && c === r3, f = kr2();
  zr2({ routeId: e, hash: a2, pathVariables: o, contentLocaleId: l, canonicalPathVariables: u, localeId: s, queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0 }, i);
}
function wd2(e, t2, n2, r3) {
  let i = kr2();
  !t2.path || i?.hash === n2.hash || (r3?.(), zr2({ routeId: e, hash: n2.hash, pathVariables: n2.pathVariables, localeId: n2.localeId, queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch, paginationInfo: i?.paginationInfo, contentLocaleId: i?.contentLocaleId, canonicalPathVariables: i?.canonicalPathVariables }, di2(t2, n2)));
}
function Td2() {
  return kn2() >= 17 ? kw : Ow;
}
function Ed2(e = Md2) {
  let t2 = (e2) => {
    e2.persisted && Fd2();
  };
  En2() && (r2.addEventListener("pageshow", t2), Dw = Date.now() - Td2());
  let n2 = Dd2(), r3 = Nd2(e);
  return function() {
    r2.removeEventListener("pageshow", t2), n2(), r3();
  };
}
function Dd2() {
  let e = r2.history.scrollRestoration;
  return r2.history.scrollRestoration = "manual", function() {
    r2.history.scrollRestoration = e;
  };
}
function Od2(e) {
  return B2(e) && typeof e.x == "number" && typeof e.y == "number";
}
function kd2() {
  return { x: r2.scrollX, y: r2.scrollY };
}
function Ad2() {
  let e = kr2();
  if (!e) return;
  let { scrollPosition: t2 } = e;
  if (Od2(t2)) return t2;
}
function jd2(e) {
  let t2 = kr2();
  t2 && (Ir2({ ...t2, scrollPosition: e }), En2() && (Dw = Date.now()));
}
function Md2(e, t2 = !1) {
  let n2 = Ad2();
  if (!n2 || n2.x !== e.x || n2.y !== e.y) {
    if (En2() && !t2) {
      let e2 = Td2();
      if (Date.now() - Dw < e2) return;
    }
    jd2(e);
  }
}
function Nd2(e) {
  let t2 = () => {
    e(kd2());
  }, n2 = () => {
    e(kd2(), !0);
  }, r3 = () => {
    document.visibilityState === "hidden" && n2();
  };
  document.addEventListener("visibilitychange", r3), r2.addEventListener("pagehide", n2);
  let i = () => {
    document.removeEventListener("visibilitychange", r3), r2.removeEventListener("pagehide", n2);
  };
  if (!("onscrollend" in r2)) {
    let e2 = Pd2(t2);
    return function() {
      i(), e2();
    };
  }
  return r2.addEventListener("scrollend", t2), function() {
    i(), r2.removeEventListener("scrollend", t2);
  };
}
function Pd2(e) {
  let t2, n2;
  function r3() {
    clearTimeout(t2), t2 = void 0, n2 = void 0;
  }
  let i = () => {
    let t3 = n2;
    r3(), !(t3 === void 0 || Ar2(kr2()) !== t3) && e();
  }, a2 = () => {
    let e2 = Ar2(kr2());
    if (e2 === void 0) {
      r3();
      return;
    }
    clearTimeout(t2), n2 = e2;
    let a3 = En2() ? Td2() : 100;
    t2 = r2.setTimeout(i, a3);
  };
  return r2.addEventListener("scroll", a2), function() {
    r2.removeEventListener("scroll", a2), r3();
  };
}
function Fd2() {
  let e = Ad2();
  return e ? (r2.scrollTo(e.x, e.y), !0) : !1;
}
function Id2(e, t2) {
  let n2 = t2 ? { behavior: "smooth", block: "start", inline: "nearest" } : void 0;
  e.scrollIntoView(n2);
}
function Ld2(e, t2) {
  let n2 = e && document.getElementById(e);
  if (n2) return Id2(n2, t2), !0;
}
function Rd2(e, t2, n2) {
  n2 !== "preserve-scroll-position" && R.render(() => {
    n2 === "restore-scroll-position" && Fd2() || Ld2(e, t2) || r2.scrollTo(0, 0);
  }, !1, !0);
}
function zd2(e, t2) {
  R.read(() => {
    r2.scrollY !== 0 || r2.scrollX !== 0 || R.render(() => {
      Fd2() || Ld2(e, t2);
    }, !1, !0);
  });
}
function Bd2(e) {
  let t2 = yC().scrollRestoration, n2 = Qe(void 0), r3 = Qe(!1), i = !!(t2 && !e), a2 = Ve((e2) => {
    n2.current = e2, i && (r3.current = !0);
  }, [i]), o = Ve((e2, t3 = !1) => {
    r3.current || Md2(e2, t3);
  }, []), c = Ve(() => {
    i && (r3.current = !0);
  }, [i]), u = Ve(() => n2.current !== void 0 || r3.current, []), d = Ve((e2, t3) => {
    let i2 = n2.current;
    !i2 || i2.routeId !== e2 || i2.remountKey !== t3 || (n2.current = void 0, r3.current = !1, Rd2(i2.hash, i2.shouldSmoothScroll, i2.behavior));
  }, []);
  return Ye(() => {
    if (i) return Ed2(o);
  }, [i, o]), { usesCustomScrollRestoration: i, isNavigationCommitPending: u, onHistoryTraversal: c, scheduleScroll: a2, commitNavigationScroll: d };
}
function Vd2({ currentRouteId: e, remountKey: t2, scrollRestoration: n2 }) {
  let { commitNavigationScroll: r3, usesCustomScrollRestoration: i } = n2;
  return Ye(() => {
    r3(e, t2);
  }), Ge(() => {
    i && zd2(r2.location.hash.slice(1) || void 0, !1);
  }, []), null;
}
function Hd2() {
  let [e, t2] = y.useState(0);
  return [e, y.useCallback(() => t2((e2) => e2 + 1), [])];
}
function Ud2({ children: e, loadSnippetsModule: t2 }) {
  return mt(Bw.Provider, { value: t2, children: e });
}
function Wd2() {
  return y.useContext(Bw);
}
function Gd2(e) {
  return { start: "<!-- Snippet: ".concat(e, " -->"), end: "<!-- SnippetEnd: ".concat(e, " -->") };
}
async function Kd2(e, t2, n2 = "beforeend") {
  let r3, i;
  switch (n2) {
    case "beforebegin":
      V2(t2.parentNode, "Can't use 'beforebegin' with a referenceNode at the top level"), r3 = t2.parentNode, i = t2;
      break;
    case "afterend":
      V2(t2.parentNode, "Can't use 'afterend' with a referenceNode at the top level"), r3 = t2.parentNode, i = t2.nextSibling;
      break;
    case "afterbegin":
      r3 = t2, i = t2.firstChild;
      break;
    case "beforeend":
      r3 = t2, i = null;
      break;
    default:
      H2(n2);
  }
  let a2 = document.createRange();
  a2.selectNodeContents(r3), await qd2(a2.createContextualFragment(e), r3, i);
}
async function qd2(e, t2, n2) {
  for (let r3 = e.firstChild; r3; r3 = r3.nextSibling) {
    if (r3 instanceof HTMLScriptElement) {
      let e3 = Jd2(r3, t2, n2);
      e3 !== void 0 && await e3;
      continue;
    }
    let e2 = r3.cloneNode(!1);
    t2.insertBefore(e2, n2), r3.firstChild && await qd2(r3, e2, null);
  }
}
function Jd2(e, t2, n2) {
  let r3 = e.cloneNode(!0);
  if (!e.hasAttribute("src") || e.hasAttribute("async") || e.hasAttribute("defer") || e.getAttribute("type")?.toLowerCase() === "module") t2.insertBefore(r3, n2);
  else return Yd2(r3, t2, n2);
}
function Yd2(e, t2, n2) {
  return new Promise((r3) => {
    e.onload = e.onerror = r3, t2.insertBefore(e, n2);
  });
}
function Xd2(e) {
  let t2, n2;
  switch (e) {
    case "bodyStart":
      t2 = Iw, n2 = Lw;
      break;
    case "bodyEnd":
      t2 = Rw, n2 = zw;
      break;
    case "headStart":
      t2 = Mw, n2 = Nw;
      break;
    case "headEnd":
      t2 = Pw, n2 = Fw;
      break;
  }
  let r3 = e === "bodyStart" || e === "bodyEnd" ? document.body : document.head, i = null, a2 = null;
  for (let e2 of r3.childNodes) {
    if (e2.nodeType !== Node.COMMENT_NODE) continue;
    let r4 = "<!--".concat(e2.nodeValue, "-->");
    r4 === t2 ? i = e2 : r4 === n2 && (a2 = e2);
  }
  return { start: i, end: a2 };
}
function Zd2(e, t2, n2) {
  if (!t2 || !n2) return { start: null, end: null };
  let r3 = null, i = null, { start: a2, end: o } = Gd2(e), s = t2.nextSibling;
  for (; s && s !== n2; ) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e2 = "<!--".concat(s.nodeValue, "-->");
    if (e2 === a2) r3 = s;
    else if (e2 === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r3, end: i };
}
async function Qd2(e, t2, n2) {
  if (t2.length === 0) return;
  let { start: r3, end: i } = Xd2(e), a2 = e === "bodyStart" || e === "bodyEnd" ? document.body : document.head;
  for (let e2 of t2) {
    let { start: t3, end: o } = Zd2(e2.id, r3, i), s = t3 && o;
    if (s && e2.loadMode === "once") continue;
    if ($d2(t3, o), s) {
      await Kd2(e2.code, o, "beforebegin");
      continue;
    }
    let { start: c, end: l } = Gd2(e2.id), u = "".concat(c, "\n").concat(e2.code, "\n").concat(l), d = tf2(e2.id, n2, r3, i);
    d ? await Kd2(u, d, "afterend") : await Kd2(u, r3 ?? a2, r3 ? "afterend" : "beforeend");
  }
}
function $d2(e, t2) {
  if (!e || !t2) return;
  let n2 = e.nextSibling;
  for (; n2 && n2 !== t2; ) {
    let e2 = n2.nextSibling;
    ef2(n2) && n2.remove(), n2 = e2;
  }
}
function ef2(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === "SCRIPT") {
    let t2 = e.type;
    if (!t2 || t2 === "text/javascript" || t2 === "module") return !1;
  }
  return !0;
}
function tf2(e, t2, n2, r3) {
  let i = t2.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e2 = i; e2 >= 0; e2--) {
    let i2 = t2[e2];
    if (!i2) continue;
    let a2 = Zd2(i2, n2, r3).end;
    if (a2) return a2;
  }
  return null;
}
function nf2() {
  let e = Wd2();
  return Ve(async (t2, n2, r3, i) => {
    if (!e) return;
    let a2 = document.getElementById(Aw)?.dataset[jw] !== void 0;
    if (i && a2) return;
    let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(), c = await o(t2, n2, r3);
    for (let e2 in c) {
      let t3 = e2, n3 = c[t3], r4 = s[t3];
      await Qd2(t3, n3, r4);
    }
  }, [e]);
}
function rf2(e, t2) {
  e.startsWith("/") && (e = "." + e);
  let n2 = new URL(t2);
  return n2.pathname.endsWith("/") || (n2.pathname += "/"), new URL(e, n2).href;
}
async function af2({ siteCanonicalURL: e, activeLocale: t2, contentLocale: n2, currentRoute: r3, currentRouteId: i, currentPathVariables: a2, locales: o, collectionUtils: s }) {
  if (!e || !t2 || !n2 || !r3) return;
  let c, l = [], u = o.find((e2) => e2.id === T_), { path: d } = await Kn2({ currentLocale: t2, nextLocale: n2, defaultLocale: u, route: r3, routeId: i, pathVariables: a2, collectionUtils: s, preserveQueryParams: !1 });
  d && (c = rf2(d, e));
  let f;
  for (let n3 of o) {
    if (r3.includedLocales && !r3.includedLocales.includes(n3.id)) continue;
    let { path: o2 } = await Kn2({ currentLocale: t2, nextLocale: n3, defaultLocale: u, route: r3, routeId: i, pathVariables: a2, collectionUtils: s, preserveQueryParams: !1 });
    if (!o2) continue;
    let c2 = rf2(o2, e);
    l.push({ href: c2, hrefLang: n3.code }), n3.id === T_ && (f = c2);
  }
  return f && l.push({ href: f, hrefLang: "x-default" }), () => {
    wr2(c, r2.location.href), Tr2(l);
  };
}
function of2({ activeLocale: e, contentLocale: t2, currentPathVariables: n2, currentRoute: r3, currentRouteId: i, isInitialNavigation: a2, locales: o, siteCanonicalURL: s }) {
  let l = vn2(), u = nf2();
  Ge(() => {
    let c = !0, d = () => void (c = !1);
    return !e || !t2 ? (u(i, n2 ?? {}, e, a2).catch((e2) => {
      c && Vl2(e2);
    }), d) : ((e.id === t2.id ? In2() : Kn2({ currentLocale: e, nextLocale: t2, defaultLocale: o.find(({ id: e2 }) => e2 === T_), route: r3, routeId: i, pathVariables: n2, collectionUtils: l, preserveQueryParams: !1 })).then(async (d2) => {
      if (!c) return;
      let f = d2 ? d2.pathVariables : n2;
      if (await u(i, f ?? {}, t2, a2), !c) return;
      let p = await af2({ siteCanonicalURL: s, activeLocale: e, contentLocale: t2, currentRoute: r3, currentRouteId: i, currentPathVariables: n2, locales: o, collectionUtils: l });
      c && p?.();
    }).catch((e2) => {
      c && Vl2(e2);
    }), d);
  }, [e, l, t2, n2, r3, i, a2, u, o, s]);
}
function sf2(e) {
  if (!e) return o_;
  let t2 = !1;
  return () => {
    t2 || (t2 = !0, e?.());
  };
}
function cf2(e) {
  let t2 = Kr2(e), n2 = Qe(void 0), r3 = Ve(() => {
    n2.current?.abort(), n2.current = void 0;
  }, []);
  return { startNavigation: Ve(async (e2, i, a2, o = !0) => {
    r3();
    let s = o ? new AbortController() : void 0;
    n2.current = s;
    let c = s?.signal, l = Ft2(c);
    if (i.promise.finally(l), a2 === void 0) return e2(c), i.promise;
    let u, d = new Promise((e3, t3) => {
      u = e3, c?.addEventListener("abort", t3);
    }).catch(o_);
    if (t2(d, s, a2), e2(c), await i.promise, c?.aborted) return;
    let f = r2.navigation?.transition;
    u();
    try {
      await f?.finished;
    } catch (e3) {
      console.error("Navigation transition failed", e3);
    }
    c?.aborted || Bv();
  }, [r3, t2]), cancelPendingNavigation: r3 };
}
function lf2({ defaultPageStyle: e, disableHistory: t2, initialPathVariables: n2, initialRoute: r3, notFoundPage: i, collectionUtils: a2, routes: o, initialLocaleId: d, initialCollectionItemId: f, initialContentLocaleIdOverride: p, locales: m = w_, initialCanonicalPathVariables: h, preserveQueryParams: _ = !1, LayoutTemplate: v, EditorBar: b, siteCanonicalURL: x, adaptLayoutToTextDirection: C }) {
  vi2(), Br2({ disabled: t2, routeId: r3, initialPathVariables: n2, initialLocaleId: d, initialContentLocaleId: p, initialCanonicalPathVariables: h });
  let T = Sr2(), [E2, D2] = Hd2(), O2 = Dr2("framer-route-change"), k2 = Xe(() => !yC().synchronousNavigationOnDesktop || !Nn2() ? ze : (e2) => e2(), []), A2 = Qe(!0), ee = Qe(), te2 = Qe(0), N2 = Qe(r3), ne2 = Qe(n2), re2 = Qe(), P2 = Qe(d), ie2 = Bd2(t2), { isNavigationCommitPending: ae2, usesCustomScrollRestoration: oe2 } = ie2, { startNavigation: se2, cancelPendingNavigation: ce2 } = cf2(oe2), F2 = vn2(), le2 = ie2.scheduleScroll, ue2 = P2.current, de2 = N2.current, fe2 = ne2.current, pe2 = o[de2], me2 = pe2?.path;
  if (!pe2) throw Error("Router cannot find route for ".concat(de2));
  let he2 = Xe(() => m.find(({ id: e2 }) => e2 === T_), [m]), I2 = Xe(() => m.find(({ id: e2 }) => ue2 ? e2 === ue2 : e2 === T_) ?? null, [ue2, m]), { contentLocale: ge2, currentCanonicalPathVariables: _e2, pageExistsInCurrentLocale: ve2, setRouteContentState: ye2 } = df2({ activeLocale: I2, currentRoute: pe2, initialCanonicalPathVariables: h, initialContentLocaleIdOverride: p, locales: m, routes: o }), be2 = I2?.textDirection ?? "ltr", L2 = C ? be2 : "ltr";
  Ye(() => {
    C && document.documentElement.setAttribute("dir", be2);
  }, [be2, C]);
  let xe2 = Ur2(), Se3 = Xe(() => ({ activeLocale: I2, contentLocale: ge2, locales: m, setLocale: async (e2) => {
    let n3 = ++te2.current, r4 = O2({ localized: !0 });
    if (await bv({ priority: "user-blocking", continueAfter: "paint" }), n3 !== te2.current) {
      r4.ignore?.();
      return;
    }
    let i2;
    R2(e2) ? i2 = e2 : B2(e2) && (i2 = e2.id);
    let a3 = m.find(({ id: e3 }) => e3 === i2);
    if (!a3) {
      r4.ignore?.();
      return;
    }
    let s = N2.current, c = o[s];
    if (!c) {
      r4.ignore?.();
      return;
    }
    let l = ci2(x);
    try {
      let e3 = await xe2({ currentLocale: I2, nextLocale: a3, route: c, routeId: s, defaultLocale: he2, pathVariables: ne2.current, preserveQueryParams: _, sitePrefix: l });
      if (!e3 || n3 !== te2.current) {
        r4.ignore?.();
        return;
      }
      let i3 = e3.path && l + e3.path, { contentLocaleId: o2, canonicalPathVariables: u } = await Yn2({ activeLocale: a3, defaultLocale: he2, collectionUtilsCache: F2, locales: m, pathVariables: e3.pathVariables, route: c, routeId: s });
      if (n3 !== te2.current) {
        r4.ignore?.();
        return;
      }
      A2.current = !1, P2.current = a3.id, ee.current = i3, ne2.current = e3.pathVariables, ye2(o2, u);
      let d2 = c.path && e3.pathVariables ? nr2(c.path, e3.pathVariables) : c.path;
      le2({ routeId: s, remountKey: "".concat(a3.id).concat(d2), hash: void 0, shouldSmoothScroll: !1, behavior: "preserve-scroll-position" }), se2(() => {
        T(s, s, () => k2(D2));
      }, r4, t2 ? void 0 : i3 ? () => {
        Sd2({ routeId: s, url: i3, pathVariables: e3.pathVariables, localeId: a3.id, contentLocaleId: o2, canonicalPathVariables: u });
      } : void 0, !1);
    } catch {
      r4.ignore?.();
    }
  } }), [I2, he2, ge2, t2, D2, m, _, ye2, o, le2, se2, T, O2, k2, xe2, F2, x]), Ce3 = Ve((e2, t3, n3, r4, i2, a3, s, c, l, u, d2) => {
    A2.current = !1;
    let f2 = N2.current, p2 = o[e2], m2 = Pt2(p2, n3), h2 = p2?.path && i2 ? nr2(p2.path, i2) : p2?.path;
    if (N2.current = e2, P2.current = t3, ne2.current = i2, re2.current = void 0, ye2(a3, s), ee.current = r4, le2({ routeId: e2, remountKey: "".concat(t3).concat(h2), hash: m2, shouldSmoothScroll: u ?? !1, behavior: c ? oe2 ? "restore-scroll-position" : "preserve-scroll-position" : "scroll-to-hash-or-top" }), c) {
      ce2(), k2(D2);
      return;
    }
    se2((t4) => {
      T(f2, e2, () => k2(D2), t4);
    }, l, d2, !0);
  }, [D2, ye2, o, oe2, le2, se2, T, k2, ce2]);
  Vr2(ie2, N2, Ce3), Ge(() => {
    if (t2) return;
    let e2 = () => {
      let e3 = kr2(), t3 = r2.location.hash === "" ? void 0 : r2.location.hash.slice(1);
      e3 && Pt2(o[e3.routeId], e3.hash) === t3 || Lr2({ ...e3 || (Mr2() ?? { routeId: N2.current, pathVariables: ne2.current, localeId: P2.current }), hash: t3, scrollPosition: void 0 });
    };
    return r2.addEventListener("hashchange", e2), () => r2.removeEventListener("hashchange", e2);
  }, [t2, o]);
  let we3 = Ve(async (e2, n3, r4, i2, a3) => {
    let s = o[e2], c = dt2(s?.page) ? s.page.getStatus() : void 0, l = c?.hasRendered, u = O2({ cached: l, preloaded: l ? void 0 : c?.hasLoaded }), d2 = sf2(a3);
    if (bv({ priority: "background", ensureContinueBeforeUnload: !0, continueAfter: "paint" }).then(d2), await bv({ priority: "user-blocking", continueAfter: "paint" }), r4) {
      let e3 = /* @__PURE__ */ new Set(), t3 = s?.path ?? "/";
      for (let n4 of t3.matchAll(Sv)) {
        let t4 = n4[1];
        if (t4 === void 0) throw Error("A matching path variable should not be undefined");
        e3.add(t4);
      }
      r4 = Object.fromEntries(Object.entries(r4).filter(([t4]) => e3.has(t4)));
    }
    let f2 = Pt2(s, n3), p2 = ne2.current, h2 = P2.current;
    if (re2.current === void 0 && bd2({ routeId: N2.current, pathVariables: p2 }, { routeId: e2, pathVariables: r4 })) {
      let a4 = ae2();
      if (a4) {
        let t3 = s?.path && r4 ? nr2(s.path, r4) : s?.path;
        le2({ routeId: e2, remountKey: "".concat(h2).concat(t3), hash: f2, shouldSmoothScroll: i2 ?? !1, behavior: "scroll-to-hash-or-top" });
      } else ce2();
      u.ignore?.(), !a4 && oe2 && Rd2(f2, i2, "scroll-to-hash-or-top");
      let c2 = o[e2];
      !t2 && c2 && wd2(e2, c2, { currentRoutePath: c2.path, currentRoutePathLocalized: c2.pathLocalized, currentPathVariables: p2, pathVariables: r4, hash: n3, localeId: h2, preserveQueryParams: _, siteCanonicalURL: x }, d2), !a4 && !oe2 && Rd2(f2, i2, "scroll-to-hash-or-top");
      return;
    }
    if (!s) return;
    let g = o[N2.current], v2 = ci2(x) + di2(s, { currentRoutePath: g?.path, currentRoutePathLocalized: g?.pathLocalized, currentPathVariables: p2, hash: n3, pathVariables: r4, localeId: h2, localeSlug: m.find(({ id: e3 }) => e3 === h2)?.slug, preserveQueryParams: _, relative: !1, siteCanonicalURL: x }), y2 = {};
    re2.current = y2;
    let { contentLocaleId: b2, canonicalPathVariables: S } = await Yn2({ activeLocale: I2, defaultLocale: he2, collectionUtilsCache: F2, locales: m, pathVariables: r4, route: s, routeId: e2 });
    re2.current === y2 && Ce3(e2, h2, n3, v2, r4, b2, S, !1, u, i2, t2 ? void 0 : () => {
      d2(), Cd2(e2, s, { historyPath: v2, currentRoutePath: g?.path, hash: n3, pathVariables: r4, contentLocaleId: b2, canonicalPathVariables: S, localeId: h2 });
    });
  }, [ce2, o, m, Ce3, t2, _, x, O2, oe2, ae2, le2, F2, he2, I2]), Te2 = Et2(o), Ee2 = ee.current, De2 = Ew(pe2, de2, Ee2, fe2, I2, f), Oe3 = A2.current;
  of2({ activeLocale: I2, contentLocale: ge2, currentPathVariables: fe2, currentRoute: pe2, currentRouteId: de2, isInitialNavigation: Oe3, locales: m, siteCanonicalURL: x });
  let ke2 = Xe(() => ({ navigate: we3, getRoute: Te2, currentRouteId: de2, currentPathVariables: fe2, currentCanonicalPathVariables: _e2, routes: o, collectionUtils: a2, preserveQueryParams: _, pageviewEventData: De2, siteCanonicalURL: x, isInitialNavigation: Oe3 }), [we3, Te2, de2, fe2, _e2, o, a2, _, x, De2, Oe3]), Ae3 = me2 && fe2 ? nr2(me2, fe2) : me2, je3 = "".concat(ue2).concat(Ae3), Me3 = La2(() => ({ ...e, display: "contents" }));
  return mt(Dt2, { api: ke2, children: mt(Tv.Provider, { value: Se3, children: mt(Ev.Provider, { value: L2, children: mt(LC, { children: mt(ri2, { routerRenderKey: E2, isNavigationCommitPending: ie2.isNavigationCommitPending, children: ht(_d2, { currentRoutePath: Ae3, routerAPI: ke2, children: [b && mt(gd2, { EditorBar: b, fast: !0 }), mt(SC, { children: ht(zl2, { children: [mt(ky.Start, {}), mt(Vd2, { currentRouteId: de2, remountKey: je3, scrollRestoration: ie2 }), mt(jy, { notFoundPage: i, defaultPageStyle: e, routerRenderKey: E2, children: mt(uf2, { LayoutTemplate: v, webPageId: pe2?.abTestingVariantId ?? de2, style: e, children: (t3) => mt(we, { children: ve2 ? Ci2(pe2.page, t3 ? Me3 : e) : i && Ci2(i, e) }, je3) }) }), b && mt(gd2, { EditorBar: b }), mt(mi2, {}), mt(ky.End, {})] }) })] }) }) }) }) }) });
}
function uf2({ LayoutTemplate: e, webPageId: t2, style: n2, children: r3 }) {
  return e ? mt(e, { webPageId: t2, style: n2, children: r3 }) : r3(!1);
}
function df2({ activeLocale: e, currentRoute: t2, initialCanonicalPathVariables: n2, initialContentLocaleIdOverride: r3, locales: i, routes: a2 }) {
  let o = Qe(n2), c = Qe(r3), u = c.current, d = !e || !t2.includedLocales || t2.includedLocales.includes(e.id), f = Xe(() => {
    if (!e) return null;
    let n3;
    return n3 = d ? u ?? t2?.canonicalLocaleIdByLocaleId?.[e.id] : Object.values(a2).find((e2) => e2.path && ry.has(e2.path))?.canonicalLocaleIdByLocaleId?.[e.id], n3 ? i.find(({ id: e2 }) => e2 === n3) ?? e : e;
  }, [e, t2, i, u, d, a2]), p = Ve((e2, t3) => {
    c.current = e2, o.current = t3;
  }, []);
  return { contentLocale: f, currentCanonicalPathVariables: o.current, pageExistsInCurrentLocale: d, setRouteContentState: p };
}
function ff2(e) {
  return new Promise((t2, n2) => {
    try {
      new URL(e);
      let r3 = new Image();
      r3.onload = () => t2(), r3.onerror = n2, r3.src = e;
    } catch (e2) {
      n2(e2);
    }
  });
}
function pf2(e) {
  return typeof e == "object" && !!e;
}
function mf2(e, t2) {
  if (t2 === "") return e;
  let n2 = t2.split(/[.[\]]+/u).filter((e2) => e2.length > 0), r3 = e;
  for (let e2 of n2) {
    if (!pf2(r3)) return;
    r3 = r3[e2];
  }
  return r3;
}
function hf2(e) {
  return "".concat(e.credentials, ":").concat(e.url);
}
function gf2(e) {
  return R2(e) && !Number.isNaN(Number(e));
}
function _f2(e, t2) {
  switch (e) {
    case "string":
      return R2(t2) || z2(t2);
    case "color":
      return R2(t2);
    case "boolean":
      return Ye3(t2);
    case "number":
      return z2(t2) || gf2(t2);
    case "link":
    case "image":
      return R2(t2) && pu2(t2, !1);
    default:
      return !1;
  }
}
function vf2(e, t2) {
  if (e.status === "loading") return t2.fallbackValue;
  if (e.status === "error") throw e.error;
  let n2 = mf2(e.data, t2.resultKeyPath);
  if (Qe3(n2)) throw Error("Key '".concat(t2.resultKeyPath, "' not found in response"));
  if (!_f2(t2.resultOutputType, n2)) throw Error("Resolved value '".concat(n2, "' is not valid for type '").concat(t2.resultOutputType, "'"));
  return n2;
}
function yf2(e, t2) {
  if (Y2.current() === Y2.canvas) return !1;
  let n2 = Math.max(t2 * 1e3, Hw);
  return Date.now() >= e + n2;
}
function bf2(e) {
  let { RootComponent: t2, isWebsite: n2, environment: r3, routeId: i, framerSiteId: a2, pathVariables: o, canonicalPathVariables: s, routes: c, collectionUtils: l, notFoundPage: u, isReducedMotion: d = !1, skipAnimations: f = !1, includeDataObserver: p = !1, localeId: m, locales: _, preserveQueryParams: v, EditorBar: y2, defaultPageStyle: b, disableHistory: x, LayoutTemplate: S, siteCanonicalURL: C, adaptLayoutToTextDirection: w, loadSnippetsModule: T, initialCollectionItemId: E2, initialContentLocaleIdOverride: D2 } = e;
  return y.useEffect(() => {
    n2 || ab.start();
  }, []), n2 ? mt(Yr2, { value: r3 ?? "preview", children: mt(sa, { reducedMotion: f ? "always" : d ? "user" : "never", skipAnimations: f, children: mt(_n2, { collectionUtils: l, children: mt(qw, { children: mt(vw.Provider, { value: a2, children: mt(Ud2, { loadSnippetsModule: T, children: mt(lf2, { initialRoute: i, initialPathVariables: o, initialCanonicalPathVariables: s, initialLocaleId: m, initialCollectionItemId: E2, initialContentLocaleIdOverride: D2, routes: c, collectionUtils: l, notFoundPage: u, locales: _, defaultPageStyle: b ?? { minHeight: "100vh", width: "auto" }, preserveQueryParams: v, EditorBar: y2, disableHistory: x, LayoutTemplate: S, siteCanonicalURL: C, adaptLayoutToTextDirection: w }) }) }) }) }) }) }) : mt(p ? DS : y.Fragment, { children: mt(kt2, { routes: c, children: mt(hS, { children: y.isValidElement(t2) ? t2 : y.createElement(t2, { key: i }) }) }) });
}
function xf2(e, t2) {
  let n2 = Ot2(), { activeLocale: r3 } = Xn2(), i = ed2();
  return Zr2(() => {
    let t3 = [], a2 = (e2) => {
      if (e2) return R2(e2) || lu2(e2) ? hd2(e2, n2, void 0, void 0, r3, o) : hd2(e2.href, n2, e2.implicitPathVariables, e2.refKey, r3, o);
    };
    function o(e2, n3) {
      return i(e2, n3, r3, t3);
    }
    let s = e(a2);
    if (t3.length > 0) throw Promise.allSettled(t3);
    return s;
  }, [n2, r3, i, ...t2]);
}
function Sf2(e) {
  return { trace(...t2) {
    return xb.getLogger(e)?.trace(...t2);
  }, debug(...t2) {
    return xb.getLogger(e)?.debug(...t2);
  }, info(...t2) {
    return xb.getLogger(e)?.info(...t2);
  }, warn(...t2) {
    return xb.getLogger(e)?.warn(...t2);
  }, error(...t2) {
    return xb.getLogger(e)?.error(...t2);
  }, get enabled() {
    return xb.getLogger(e) !== void 0;
  } };
}
function Cf2() {
  return Symbol.dispose || Object.defineProperty(Symbol, "dispose", { value: Symbol.for("Symbol.dispose"), writable: !1, enumerable: !1, configurable: !1 }), Symbol.dispose;
}
function wf2() {
  return Yw.priority;
}
function Tf2(e) {
  let t2 = Yw;
  return Yw = e, { [Cf2()]() {
    Yw = t2;
  } };
}
function Ef2(e = Yw.priority, t2 = Yw.canYield) {
  if (!(!t2 || e === void 0)) return bv({ batch: !0, priority: Ln2(e) });
}
function Df2(e) {
  var t2 = [];
  try {
    Oe2(t2, Tf2({ priority: Yw.priority, canYield: !1 }));
    let n3 = e.next();
    return V2(n3.done, "Generator must not yield"), n3.value;
  } catch (e2) {
    var n2 = e2, r3 = !0;
  } finally {
    ke(t2, n2, r3);
  }
}
async function Of2(e, t2, n2 = Yw.priority, r3 = Yw.canYield) {
  let i = { priority: n2, canYield: r3 }, a2 = t2;
  if (a2 === void 0) {
    var o = [];
    try {
      Oe2(o, Tf2(i)), a2 = e.next();
    } catch (e2) {
      var s = e2, c = !0;
    } finally {
      ke(o, s, c);
    }
  }
  for (; !a2.done; ) {
    var l = [];
    try {
      let t3 = await a2.value, o2 = Ef2(n2, r3);
      o2 && await o2, Oe2(l, Tf2(i)), a2 = e.next(t3);
    } catch (e2) {
      var u = e2, d = !0;
    } finally {
      ke(l, u, d);
    }
  }
  return a2.value;
}
function kf2(e, t2 = Yw.priority, n2 = Yw.canYield) {
  var r3 = [];
  try {
    Oe2(r3, Tf2({ priority: t2, canYield: n2 }));
    let i2 = e.next();
    return i2.done ? i2.value : Of2(e, i2, t2, n2);
  } catch (e2) {
    var i = e2, a2 = !0;
  } finally {
    ke(r3, i, a2);
  }
}
function* G2(e, t2 = Yw.priority) {
  let n2 = {}, r3 = Object.keys(e), i = [];
  for (let a2 of r3) {
    let r4 = e[a2];
    if (nt2(r4)) {
      let e2 = r4.next();
      e2.done ? n2[a2] = e2.value : i.push(Of2(r4, e2, t2).then((e3) => {
        n2[a2] = e3;
      }));
    } else n2[a2] = r4;
  }
  return i.length > 0 && (yield Promise.all(i)), n2;
}
function* Af2(e, t2 = Yw.priority) {
  let n2 = [], r3 = e.keys(), i = [];
  for (let a2 of r3) {
    let r4 = Ef2(t2);
    r4 && (yield r4);
    let o = e[a2];
    if (nt2(o)) {
      let e2 = o.next();
      e2.done ? n2[a2] = e2.value : i.push(Of2(o, e2, t2).then((e3) => {
        n2[a2] = e3;
      }));
    } else n2[a2] = o;
  }
  return i.length > 0 && (yield Promise.all(i)), n2;
}
function jf2(e) {
  return Pf2(e) || Lf2(e);
}
function Mf2(e) {
  return Xe3(e) && e.every(B2);
}
function Nf2(e) {
  return B2(e) && Je3(e.read) && Je3(e.preload);
}
function Pf2(e) {
  return Mf2(e) || Nf2(e);
}
function Ff2(e) {
  return B2(e) && B2(e.schema);
}
function If2(e) {
  return B2(e) && B2(e.collectionByLocaleId);
}
function Lf2(e) {
  return Ff2(e) || If2(e);
}
function Rf2(e, t2, n2) {
  let r3 = e.value.length, i = t2.value.length;
  if (r3 < i) return -1;
  if (r3 > i) return 1;
  for (let i2 = 0; i2 < r3; i2++) {
    let r4 = e.value[i2], a2 = t2.value[i2], o = pp2(r4, a2, n2);
    if (o !== 0) return o;
  }
  return 0;
}
function zf2(e, t2) {
  switch (e?.type) {
    case "array":
      return { type: "array", value: e.value.map((e2) => Z2.cast(e2, t2.definition)) };
  }
  return null;
}
function Bf2(e, t2) {
  return e.value < t2.value ? -1 : +(e.value > t2.value);
}
function Vf2(e) {
  switch (e?.type) {
    case "boolean":
      return e;
    case "number":
    case "string":
      return { type: "boolean", value: !!e.value };
  }
  return null;
}
function Hf2(e) {
  return Vf2(e)?.value ?? !1;
}
function Uf2(e, t2) {
  return e.value < t2.value ? -1 : +(e.value > t2.value);
}
function Wf2(e) {
  switch (e?.type) {
    case "color":
      return e;
  }
  return null;
}
function Gf2(e, t2) {
  let n2 = new Date(e.value), r3 = new Date(t2.value);
  return n2 < r3 ? -1 : +(n2 > r3);
}
function Kf2(e) {
  switch (e?.type) {
    case "date":
      return e;
    case "number":
    case "string": {
      let t2 = new Date(e.value);
      return tt3(t2) ? { type: "date", value: t2.toISOString() } : null;
    }
  }
  return null;
}
function qf2(e, t2) {
  return e.value < t2.value ? -1 : +(e.value > t2.value);
}
function Jf2(e) {
  switch (e?.type) {
    case "enum":
      return e;
    case "string":
      return { type: "enum", value: e.value };
  }
  return null;
}
function Yf2(e, t2) {
  return e.value < t2.value ? -1 : +(e.value > t2.value);
}
function Xf2(e) {
  switch (e?.type) {
    case "file":
      return e;
  }
  return null;
}
function Zf2(e, t2) {
  let n2 = JSON.stringify(e.value), r3 = JSON.stringify(t2.value);
  return n2 < r3 ? -1 : +(n2 > r3);
}
function Qf2(e) {
  switch (e?.type) {
    case "link":
      return e;
    case "string":
      try {
        let { protocol: t2 } = new URL(e.value);
        return t2 === "http:" || t2 === "https:" ? { type: "link", value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function $f2(e, t2) {
  return e.value < t2.value ? -1 : +(e.value > t2.value);
}
function ep2(e) {
  switch (e?.type) {
    case "number":
    case "string": {
      let t2 = Number(e.value);
      return Number.isFinite(t2) ? { type: "number", value: t2 } : null;
    }
  }
  return null;
}
function tp2(e) {
  return ep2(e)?.value ?? null;
}
function np2(e, t2, n2) {
  let r3 = Object.keys(e.value).sort(), i = Object.keys(t2.value).sort();
  if (r3.length < i.length) return -1;
  if (r3.length > i.length) return 1;
  for (let a2 = 0; a2 < r3.length; a2++) {
    let o = r3[a2], s = i[a2];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = pp2(e.value[o] ?? null, t2.value[s] ?? null, n2);
    if (c !== 0) return c;
  }
  return 0;
}
function rp2(e, t2) {
  switch (e?.type) {
    case "object": {
      let n2 = {}, r3 = Object.entries(t2.definitions);
      for (let [t3, i] of r3) {
        let r4 = e.value[t3] ?? null;
        n2[t3] = Z2.cast(r4, i);
      }
      return { type: "object", value: n2 };
    }
  }
  return null;
}
function ip2(e, t2) {
  let n2 = JSON.stringify(e.value), r3 = JSON.stringify(t2.value);
  return n2 < r3 ? -1 : +(n2 > r3);
}
function ap2(e) {
  switch (e?.type) {
    case "responsiveimage":
      return e;
  }
  return null;
}
function op2(e, t2) {
  let n2 = e.value, r3 = t2.value;
  return n2 < r3 ? -1 : +(n2 > r3);
}
function sp2(e) {
  switch (e?.type) {
    case "richtext":
      return e;
  }
  return null;
}
function cp2(e, t2) {
  let n2 = e.value, r3 = t2.value;
  return n2 < r3 ? -1 : +(n2 > r3);
}
function lp2(e) {
  switch (e?.type) {
    case "vectorsetitem":
      return e;
  }
  return null;
}
function up2(e, t2, n2) {
  let r3 = e.value, i = t2.value;
  return n2.type === 0 && (r3 = e.value.toLowerCase(), i = t2.value.toLowerCase()), r3 < i ? -1 : +(r3 > i);
}
function dp2(e) {
  switch (e?.type) {
    case "string":
      return e;
    case "number":
      return { type: "string", value: String(e.value) };
  }
  return null;
}
function fp2(e) {
  return dp2(e)?.value ?? null;
}
function pp2(e, t2, n2) {
  if ($e3(e) || $e3(t2)) return V2(e === t2), 0;
  switch (e.type) {
    case "array":
      return V2(e.type === t2.type), Rf2(e, t2, n2);
    case "boolean":
      return V2(e.type === t2.type), Bf2(e, t2);
    case "color":
      return V2(e.type === t2.type), Uf2(e, t2);
    case "date":
      return V2(e.type === t2.type), Gf2(e, t2);
    case "enum":
      return V2(e.type === t2.type), qf2(e, t2);
    case "file":
      return V2(e.type === t2.type), Yf2(e, t2);
    case "link":
      return V2(e.type === t2.type), Zf2(e, t2);
    case "number":
      return V2(e.type === t2.type), $f2(e, t2);
    case "object":
      return V2(e.type === t2.type), np2(e, t2, n2);
    case "responsiveimage":
      return V2(e.type === t2.type), ip2(e, t2);
    case "richtext":
      return V2(e.type === t2.type), op2(e, t2);
    case "vectorsetitem":
      return V2(e.type === t2.type), cp2(e, t2);
    case "string":
      return V2(e.type === t2.type), up2(e, t2, n2);
    default:
      H2(e);
  }
}
async function mp2(e, t2) {
  return Nf2(e) ? (await e.preload(t2), e.read(t2)) : e;
}
function hp2(e) {
  return e.includes(eT);
}
function gp3(e) {
  if (!Lf2(e) || !e.id) return;
  let t2 = Qw.get(e.id);
  if (!t2) return Qw.set(e.id, new WeakRef(e)), e.id;
  if (t2.deref() === e) return e.id;
}
function _p2(e) {
  let t2 = gp3(e);
  if (t2) return t2;
  let n2 = $w.get(e);
  if (n2) return n2;
  let r3 = "".concat(eT).concat(Math.random().toString(16).slice(2));
  return $w.set(e, r3), r3;
}
function vp2(e, t2) {
  if (Pf2(e)) {
    let n2 = _p2(e) + (t2?.id ?? T_), r3 = tT.get(n2);
    if (r3) return r3;
    let i = new Zw(e, t2);
    return tT.set(n2, i), i;
  }
  if (Ff2(e)) return e;
  if (If2(e)) {
    for (; t2; ) {
      let n2 = e.collectionByLocaleId[t2.id];
      if (n2) return n2;
      t2 = t2.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  H2(e, "Unsupported collection type");
}
function bp2(e) {
  return Je3(e.getHash);
}
function K2(e, ...t2) {
  let n2 = "".concat(e, "(");
  for (let e2 = 0; e2 < t2.length; e2++) {
    e2 > 0 && (n2 += ", ");
    let r3 = t2[e2];
    if (B2(r3) && bp2(r3)) {
      n2 += r3.getHash();
      continue;
    }
    n2 += JSON.stringify(r3) ?? "";
  }
  return "".concat(n2, ")");
}
function xp2(e) {
  if (e === void 0) return;
  if (typeof e != "function") return e;
  let t2 = e();
  return () => e() ?? t2;
}
function Sp2(e) {
  if (e !== void 0) return Ln2(e);
}
function Cp2(e, t2) {
  return { collectionId: _p2(e), pointer: t2 };
}
function wp2(e) {
  return B2(e) && R2(e.collectionId);
}
function Tp2(e, t2) {
  return { collectionId: _p2(e), pointer: t2 };
}
function Ep2(e) {
  return B2(e) && R2(e.collectionId);
}
function Dp3(e, t2) {
  let n2 = /* @__PURE__ */ new Map();
  function r3(e2) {
    if (B2(e2)) if (e2.type === "Collection" && jf2(e2.data)) {
      let r4 = vp2(e2.data, t2), i = _p2(r4);
      n2.set(i, r4);
    } else for (let t3 in e2) {
      let n3 = e2[t3];
      r3(n3);
    }
    else if (Xe3(e2)) for (let t3 of e2) r3(t3);
  }
  return r3(e), n2;
}
function jp2() {
  return 25;
}
function Mp2() {
  return 12500;
}
function Np2(e) {
  return Array(e).fill({ type: "All" });
}
function Fp2(e, t2) {
  if (e) return;
  if (typeof t2 == "function") try {
    t2 = t2();
  } catch {
    t2 = "(assert message threw)";
  }
  typeof t2 == "string" && t2.length > 2048 && (t2 = t2.slice(0, 2048) + "\u2026");
  let n2 = new cE(t2 ? "Assertion Error: " + t2 : "Assertion Error");
  if (n2.stack) try {
    let e2 = n2.stack.split("\n");
    e2[1]?.includes("assert") ? (e2.splice(1, 1), n2.stack = e2.join("\n")) : e2[0]?.includes("assert") && (e2.splice(0, 1), n2.stack = e2.join("\n"));
  } catch {
  }
  throw n2;
}
function Ip2(e) {
  let t2 = /* @__PURE__ */ new Set();
  if (!e) return t2;
  Fp2(e.type === "array", () => "ScalarIntersection expects an array, got: ".concat(e.type));
  for (let n2 of e.value) n2 && (Fp2(n2.type === "string", () => "ScalarIntersection expects an array of strings, got an array with: ".concat(n2.type)), t2.add(n2.value));
  return t2;
}
function Lp2(e, t2) {
  switch (e?.type) {
    case "array":
      for (let n2 of e.value) Lp2(n2, t2);
      return;
    case "object":
      for (let n2 in e.value) Lp2(e.value[n2], t2);
      return;
    case "richtext":
      t2.preloadRichTextValue(e);
      return;
    case "vectorsetitem":
      t2.preloadVectorSetItemValue(e);
      return;
  }
}
function Rp(e) {
  return e.collection ? '"'.concat(e.collection, '"."').concat(e.name, '"') : '"'.concat(e.name, '"');
}
function zp(e) {
  return typeof e.value == "string" ? "'".concat(e.value, "'") : e.value;
}
function Bp(e) {
  return "".concat(e.functionName, "(").concat(e.arguments.map((e2) => Gp(e2)).join(", "), ")");
}
function Vp(e) {
  let t2 = "CASE";
  e.value && (t2 += " ".concat(Gp(e.value)));
  for (let n2 of e.conditions) t2 += " WHEN ".concat(Gp(n2.when), " THEN ").concat(Gp(n2.then));
  return e.else && (t2 += " ELSE ".concat(Gp(e.else))), t2 += " END", t2;
}
function Hp(e) {
  let t2 = Gp(e.value);
  return "".concat(e.operator.toUpperCase(), " ").concat(t2);
}
function Up(e) {
  let t2 = Gp(e.left), n2 = Gp(e.right);
  return "".concat(t2, " ").concat(e.operator.toUpperCase(), " ").concat(n2);
}
function Wp(e) {
  return "CAST(".concat(Gp(e.value), " as ").concat(e.dataType, ")");
}
function Gp(e) {
  switch (e.type) {
    case "Identifier":
      return Rp(e);
    case "LiteralValue":
      return zp(e);
    case "FunctionCall":
      return Bp(e);
    case "Case":
      return Vp(e);
    case "UnaryOperation":
      return Hp(e);
    case "BinaryOperation":
      return Up(e);
    case "TypeCast":
      return Wp(e);
    case "Select":
      return "".concat(Xp(e));
    default:
      H2(e);
  }
}
function Kp(e) {
  return Ff2(e.data) ? "Collection" : e.alias ? '"'.concat(e.data.displayName, '" AS "').concat(e.alias, '"') : '"'.concat(e.data.displayName, '"');
}
function qp(e) {
  let t2 = "".concat(Jp(e.left), " LEFT JOIN ").concat(Jp(e.right));
  return e.constraint && (t2 += " ON ".concat(Gp(e.constraint))), t2;
}
function Jp(e) {
  switch (e.type) {
    case "Collection":
      return Kp(e);
    case "LeftJoin":
      return qp(e);
    default:
      H2(e);
  }
}
function Yp(e) {
  let t2 = "";
  return e.split(/\s+/u).forEach((e2) => {
    e2 !== "" && (["SELECT", "FROM", "WHERE", "ORDER", "LIMIT", "OFFSET"].includes(e2) ? t2 += "\n".concat(e2) : ["AND", "OR"].includes(e2) ? t2 += "\n	".concat(e2) : t2 += " ".concat(e2));
  }), t2.trim();
}
function Xp(e) {
  let t2 = "";
  return t2 += "SELECT ".concat(e.select.map((e2) => {
    let t3 = Gp(e2);
    return e2.alias ? "".concat(t3, ' AS "').concat(e2.alias, '"') : t3;
  }).join(", ")), t2 += " FROM ".concat(Jp(e.from)), e.where && (t2 += " WHERE ".concat(Gp(e.where))), e.orderBy && (t2 += " ORDER BY ".concat(e.orderBy.map((e2) => "".concat(Gp(e2), " ").concat(e2.direction ?? "asc")).join(", "))), e.limit && (t2 += " LIMIT ".concat(Gp(e.limit))), e.offset && (t2 += " OFFSET ".concat(Gp(e.offset))), Yp(t2);
}
function Zp(e) {
  return B2(e) && e.type === "Collection";
}
function Qp(e, t2) {
  return Zp(t2) && jf2(t2.data) ? _p2(t2.data) : t2;
}
function $p(e, t2) {
  let n2 = t2?.id ?? "default";
  return JSON.stringify(e, Qp) + n2;
}
function em(e) {
  let { activeLocale: t2 } = Xn2();
  return TE.get(e, t2).use();
}
function rm(e) {
  let t2 = Qe(e);
  return Je(() => {
    t2.current = e;
  }, [e]), Qr2((...e2) => {
    let n2 = t2.current;
    return n2(...e2);
  }, []);
}
function im(e, t2) {
  e.forEach((e2) => clearTimeout(e2)), e.clear(), t2.forEach((e2) => e2?.("Callback cancelled by variant change")), t2.clear();
}
function am() {
  return /* @__PURE__ */ new Set();
}
function om(e) {
  let t2 = La2(am), n2 = La2(am);
  return qs2(() => () => im(n2, t2)), Ge(() => () => im(n2, t2), []), Ge(() => {
    im(n2, t2);
  }, [e]), Qe({ activeVariantCallback: (e2) => async (...n3) => new Promise((r3, i) => {
    t2.add(i), e2(...n3).then(r3);
  }).catch(() => {
  }), delay: async (e2, t3) => {
    await new Promise((e3) => {
      n2.add(globalThis.setTimeout(() => e3(!0), t3));
    }), e2();
  } }).current;
}
function sm(e, t2, n2) {
  return y.useCallback((r3) => !n2 || !e ? {} : t2 ? Object.assign({}, n2[e]?.[r3], n2[t2]?.[r3]) : n2[e]?.[r3] || {}, [e, t2, n2]);
}
function cm(e) {
  for (let [t2, n2] of Object.entries(e)) if (q2.matchMedia(n2).matches) return t2;
}
function lm(e) {
  let t2 = [];
  for (let { hash: n3, mediaQuery: r3 } of e) r3 && q2.matchMedia(r3).matches && t2.push(n3);
  if (t2.length > 0) return t2;
  let n2 = e[0]?.hash;
  if (n2) return [n2];
}
function um(e, n2, r3 = !0) {
  let i = He(fS), a2 = Va2(), o = Na2(), u = On2() && (!a2 || o), d = Qe(u ? cm(n2) ?? e : e), f = Qe(r3 && i ? e : d.current), p = ts2(), m = ys(), h = Ve((e2) => {
    if (e2 !== d.current || e2 !== f.current) {
      let t2 = function() {
        d.current = f.current = e2, ze(() => {
          p();
        });
      };
      a2 ? t2() : m(() => {
        t2();
      });
    }
  }, [m, p, a2]);
  return Kv(() => {
    if (a2) {
      if (o) {
        h(cm(n2) ?? e);
        return;
      }
      h(e);
    }
  }, [e, o, a2, n2, h]), Kv(() => {
    !r3 || i !== !0 || h(d.current);
  }, []), Ge(() => {
    if (!u || o) return;
    let e2 = [];
    for (let [t2, r4] of Object.entries(n2)) {
      let n3 = q2.matchMedia(r4), i2 = (e3) => {
        e3.matches && h(t2);
      };
      dm(n3, i2), e2.push([n3, i2]);
    }
    return () => e2.forEach(([e3, t2]) => fm(e3, t2));
  }, [o, n2, h, u]), [d.current, f.current];
}
function dm(e, t2) {
  e.addEventListener ? e.addEventListener("change", t2) : e.addListener(t2);
}
function fm(e, t2) {
  e.removeEventListener ? e.removeEventListener("change", t2) : e.removeListener(t2);
}
function pm(e) {
  setTimeout(e, 1);
}
function mm(e) {
  let t2 = /* @__PURE__ */ new Set(), n2 = lm(e);
  if (n2) for (let e2 of n2) for (let n3 of document.querySelectorAll(".hidden-" + e2)) hm(n3.previousSibling) && t2.add(n3.previousSibling), n3.parentNode?.removeChild(n3);
  (l_ ? q2.requestIdleCallback : pm)(() => {
    document.querySelector(EE)?.remove();
  });
  for (let e2 of document.querySelectorAll(".ssr-variant:empty")) hm(e2.previousSibling) && t2.add(e2.previousSibling), e2.parentNode?.removeChild(e2);
  for (let e2 of t2) gm(e2.nextSibling) && (e2.parentNode?.removeChild(e2.nextSibling), e2.parentNode?.removeChild(e2));
}
function hm(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === "$";
}
function gm(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === "/$";
}
function _m(e, t2) {
  if (e[t2]) return e[t2];
  if (!(t2 in e)) return e.default;
}
function vm(e, t2) {
  if (Ba2()) return;
  let n2 = y.useRef(!0), r3 = y.useRef(t2);
  qs2((t3, i) => {
    let a2 = t3 && !i;
    if (!n2.current && a2) {
      let t4 = _m(r3.current, e);
      t4 && t4();
    }
    n2.current = a2;
  }, []), y.useEffect(() => {
    if (n2.current) {
      let t3 = _m(r3.current, e);
      t3 && t3();
    }
  }, [e]);
}
function ym(e) {
  return B2(e) && DE in e && e.page !== void 0;
}
function wm(e, t2) {
  return "".concat(e, "-").concat(t2);
}
function Tm(e, t2) {
  let n2 = e.indexOf(t2) + 1;
  n2 >= e.length && (n2 = 0);
  let r3 = e[n2];
  return V2(r3 !== void 0, "nextVariant should be defined"), r3;
}
function Em(e, t2) {
  if (e) {
    if (t2) {
      let n2 = e[t2];
      if (n2) return n2;
    }
    return e.default;
  }
}
function Dm(e, t2, n2, r3, i) {
  let { hover: a2, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return "error";
  if (s && r3) return "loading";
  if (o && n2) return "pressed";
  if (a2 && t2) return "hover";
}
function Om(e, t2) {
  return t2[e] || "framer-v-".concat(e);
}
function km(e, t2, n2) {
  return e && n2.has(e) ? e : t2;
}
function Am() {
  let e = Qe(), t2 = Qe(), n2 = Ve(() => {
    e.current && (document.removeEventListener("visibilitychange", e.current), e.current = void 0, t2.current = void 0);
  }, []);
  return Ge(() => () => {
    n2();
  }, [n2]), Ve((r3) => {
    if (!document.hidden) {
      r3(), n2();
      return;
    }
    if (t2.current = r3, e.current) return;
    let i = () => {
      document.hidden || (t2.current?.(), n2());
    };
    e.current = i, document.addEventListener("visibilitychange", i);
  }, [n2]);
}
function jm() {
  let e = Qe(), n2 = Qe(!1), r3 = Qe(), i = He(Yx);
  return Ge(() => () => {
    e.current?.(), r3.current = void 0, e.current = void 0;
  }, []), Ve((t2, a2) => {
    if (!a2?.current || n2.current) {
      t2();
      return;
    }
    if (r3.current = t2, e.current) return;
    let o = !1;
    e.current = zs2(i, "undefined", a2.current, null, (e2) => {
      n2.current = e2.isIntersecting, !o && (o = !0, queueMicrotask(() => {
        o = !1, n2.current && r3.current?.();
      }));
    });
  }, [i]);
}
function Mm(e) {
  let t2 = Am(), n2 = jm();
  return Ve((r3, i = !1) => {
    if (c_) {
      r3();
      return;
    }
    t2(i && e ? () => n2(r3, e) : r3);
  }, [t2, n2, e]);
}
async function Nm() {
  return new Promise((e) => {
    let t2 = e;
    setTimeout(() => {
      t2 && (performance.mark("wait-for-click-fallback"), t2());
    }, 150), AE = () => {
      e(), t2 = void 0;
    };
  });
}
function Pm(e) {
  e.button === 0 && (performance.mark("pointerdown-listener"), kE = Nm());
}
function Fm() {
  performance.mark("click-received-listener"), kE = void 0, AE?.(), AE = void 0;
}
function Im(e = !1) {
  Ge(() => {
    e && (document.addEventListener("pointerup", Pm, !0), document.__proto__.addEventListener.call(document, "click", Fm, !0));
  }, [e]);
}
function Lm({ variant: e, defaultVariant: t2, transitions: n2, enabledGestures: r3, cycleOrder: i = [], variantProps: a2 = {}, variantClassNames: o = {}, ref: c }) {
  let u = ts2(), d = du2(), f = La2(() => new Set(i));
  Im(yC().yieldOnTap);
  let p = Mm(c), m = Qe({ isHovered: !1, isHoveredHasUpdated: !1, isPressed: !1, isPressedHasUpdated: !1, isError: !1, hasPressedVariants: !0, baseVariant: km(e, t2, f), lastVariant: e, gestureVariant: void 0, loadedBaseVariant: {}, defaultVariant: t2, enabledGestures: r3, cycleOrder: i, transitions: n2 }), h = Ve((e2) => {
    let { isHovered: t3, isPressed: n3, isError: r4, enabledGestures: i2, defaultVariant: a3 } = m.current, o2 = km(e2, a3, f), s = Dm(i2?.[o2], t3, n3, !1, r4);
    return [o2, s ? wm(o2, s) : void 0];
  }, []), g = Ve(async (e2, t3, n3, r4, i2 = !1, a3 = !1) => {
    let [o2, s] = h(r4);
    if (o2 === e2 && s === t3) return;
    a3 && (m.current.isError = !1), m.current.baseVariant = o2 || n3, m.current.gestureVariant = s;
    let c2 = yC().yieldOnTap && m.current.isPressedHasUpdated;
    c2 && kE && (performance.mark("wait-for-tap-start"), await kE, performance.measure("wait-for-tap", "wait-for-tap-start")), c2 && (performance.mark("yield-on-tap-start"), await bv({ priority: "user-blocking", continueAfter: "paint" }), performance.measure("yield-on-tap", "yield-on-tap-start"));
    let { isHovered: l, isPressed: d2, isHoveredHasUpdated: f2, isPressedHasUpdated: g2 } = m.current;
    if (l || f2 || d2 || g2) {
      ze(u);
      return;
    }
    p(() => ze(u), i2);
  }, [h, u, p]), _ = Ve(({ isHovered: e2, isPressed: t3, isError: n3 }) => {
    let r4 = t3 !== m.current.isPressed, i2 = e2 !== m.current.isHovered;
    e2 !== void 0 && (m.current.isHovered = e2), t3 !== void 0 && (m.current.isPressed = t3), n3 !== void 0 && (m.current.isError = n3);
    let { baseVariant: a3, gestureVariant: o2, defaultVariant: s } = m.current;
    m.current.isPressedHasUpdated = r4, m.current.isHoveredHasUpdated = i2, g(a3, o2, s, a3, !1);
  }, [g]), v = Ve((e2, t3 = !1) => {
    let { defaultVariant: n3, cycleOrder: r4, baseVariant: i2, gestureVariant: a3 } = m.current, o2 = e2 === OE ? Tm(r4 || [], i2 || n3) : e2;
    g(i2, a3, n3, o2, t3, !0);
  }, [g]), b = Ve(() => {
    let { baseVariant: e2 } = m.current;
    m.current.loadedBaseVariant[e2] = !0, p(() => ze(u), !0);
  }, [u, p]);
  if (e !== m.current.lastVariant) {
    let [t3, n3] = h(e);
    m.current.lastVariant = t3, (t3 !== m.current.baseVariant || n3 !== m.current.gestureVariant) && (m.current.baseVariant = t3, m.current.gestureVariant = n3);
  }
  let { baseVariant: x, gestureVariant: C, defaultVariant: w, enabledGestures: T, isHovered: E2, isPressed: D2, isError: O2, loadedBaseVariant: k2 } = m.current, A2 = sm(m.current.baseVariant, m.current.gestureVariant, a2);
  return Xe(() => {
    let e2 = [];
    x !== w && e2.push(x);
    let t3 = T?.[x]?.loading, n3 = !O2 && !d && !!t3 && !k2[x], r4 = n3 ? wm(x, "loading") : C;
    r4 && e2.push(r4);
    let i2 = T?.[x], a3 = { onMouseEnter: () => _({ isHovered: !0 }), onMouseLeave: () => _({ isHovered: !1 }) };
    return i2?.pressed && Object.assign(a3, { onTapStart: () => _({ isPressed: !0 }), onTapCancel: () => _({ isPressed: !1 }), onTap: () => _({ isPressed: !1 }) }), { variants: e2, baseVariant: x, gestureVariant: r4, isLoading: n3, transition: Em(m.current.transitions, x), setVariant: v, setGestureState: _, clearLoadingGesture: b, addVariantProps: A2, gestureHandlers: a3, classNames: Kc2(Om(x, o), Dm(i2, E2, D2, n3, O2)) };
  }, [x, C, E2, D2, k2, A2, v, w, T, _, b, o]);
}
function Rm(e, { scopeId: t2, nodeId: n2, override: r3, inComponentSlot: i }) {
  if (!Ul2()) return r3(e);
  let a2 = zm(e, r3), o = !1;
  function s(r4, s2) {
    let c = Kl2(), { disableCustomCode: l } = yC();
    if (l) return mt(e, { ...r4, ref: s2 });
    if (eu2(t2, c?.scopeId, c?.level, i ?? !1)) return a2.status === "success" ? mt(Wv.Provider, { value: n2, children: mt(Wl2, { getErrorMessage: Zl2.bind(null, t2, n2), fallback: mt(e, { ...r4, ref: s2 }), children: mt(a2.Component, { ...r4, ref: s2 }) }) }) : (o ||= (Hl2(a2.error), Hl2(Zl2(t2, n2)), Vl2(a2.error), !0), mt(e, { ...r4, ref: s2 }));
    if (a2.status === "success") return mt(Wv.Provider, { value: n2, children: mt(a2.Component, { ...r4, ref: s2 }) });
    throw a2.error;
  }
  return y.forwardRef(s);
}
function zm(e, t2) {
  try {
    return { status: "success", Component: t2(e) };
  } catch (e2) {
    return { status: "error", error: e2 };
  }
}
function Bm(e, t2, n2) {
  let r3 = [], i = vl2(e, t2, (e2) => r3.unshift(e2, e2));
  if (n2) {
    let e2 = i[i.length - 1];
    if (!z2(e2)) return NE;
    i.push(e2 + 1), r3.push(-1);
  }
  let a2 = i[0];
  return z2(a2) ? a2 <= 1 ? { inputRange: i, outputRange: r3 } : { inputRange: [0, Math.max(a2 - 1, 0), ...i], outputRange: [-1, -1, ...r3] } : NE;
}
function Vm(e) {
  return e.weight !== void 0 && e.style !== void 0;
}
function Hm(e, t2) {
  let n2 = t2 === "normal" ? "Regular" : "Italic";
  return e === 400 ? n2 : t2 === "normal" ? "".concat(HE[e]) : "".concat(HE[e], " ").concat(n2);
}
function Um() {
  return r2 === void 0 ? WE ?? {} : WE || (WE = Wm(), WE);
}
function Wm() {
  let e = r2.location, t2 = r2?.bootstrap?.services;
  if (t2) return t2;
  let n2;
  try {
    if (n2 = r2.top.location.origin, t2 = r2.top?.bootstrap?.services, t2) return t2;
  } catch {
  }
  if (n2 && n2 !== e.origin) throw Error("Unexpectedly embedded by ".concat(n2, " (expected ").concat(e.origin, ")"));
  if (e.origin.endsWith("framer.com") || e.origin.endsWith("framer.dev")) throw Error("ServiceMap data was not provided in document");
  try {
    let n3 = new URLSearchParams(e.search).get("services") || new URLSearchParams(e.hash.substring(1)).get("services");
    n3 && (t2 = JSON.parse(n3));
  } catch {
  }
  if (t2 && typeof t2 == "object" && t2.api) return t2;
  throw Error("ServiceMap requested but not available");
}
function Gm(e) {
  return e.key + e.extension;
}
function Km(e) {
  return "".concat(Um().userContent, "/assets/media/").concat(e);
}
function qm(e) {
  return Km(Gm(e));
}
function Jm(e, t2) {
  return t2 ? "".concat(e, " ").concat(GE) : e;
}
function Ym(e, t2) {
  switch (t2) {
    case "custom":
      throw Error("Custom fonts are not supported");
    default:
      return Jm(e.name, e.isVariable);
  }
}
function Xm(e) {
  return !!(e && Array.isArray(e));
}
function Zm(e) {
  if (!e || !Array.isArray(e)) return;
  let t2 = [];
  for (let n2 of e) $m(n2) && t2.push({ tag: n2.tag, name: n2.name, minValue: n2.minValue, maxValue: n2.maxValue, defaultValue: n2.defaultValue });
  return t2;
}
function Qm(e) {
  return !(typeof e != "object" || !e || !("tag" in e) || typeof e.tag != "string" || "coverage" in e && e.coverage !== void 0 && !Array.isArray(e.coverage));
}
function $m(e) {
  return !(typeof e != "object" || !e || !("tag" in e) || typeof e.tag != "string" || "name" in e && typeof e.name != "string" || !("minValue" in e) || typeof e.minValue != "number" || !("maxValue" in e) || typeof e.maxValue != "number" || !("defaultValue" in e) || typeof e.defaultValue != "number");
}
function eh(e) {
  return JE[nh(e)];
}
function th(e, t2) {
  let n2 = e?.find((e2) => e2.tag === "wght")?.defaultValue;
  return n2 !== void 0 && n2 >= 1 && n2 <= 1e3 ? n2 : t2 ?? eh("variable") ?? 500;
}
function nh(e) {
  return e.toLowerCase().replace(/\s+/gu, "-");
}
function rh(e) {
  return e = e.toLowerCase(), e.includes("italic") || e.includes("oblique") || e.includes("slanted") ? "italic" : "normal";
}
function ih(e, t2) {
  return { ...ah(e, t2), ...oh(e, t2) };
}
function ah(e, t2) {
  if (t2.length === 0) return { variantBold: void 0, variantBoldItalic: void 0, variantItalic: void 0 };
  let { weight: n2, style: r3 } = e, i = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Map();
  for (let r4 of t2) r4.isVariable === e.isVariable && (i.set("".concat(r4.weight, "-").concat(r4.style), r4), !(r4.weight <= n2) && (a2.has(r4.style) || a2.set(r4.style, r4)));
  let o = a2.get(r3), s = a2.get("italic"), c = e.weight;
  c <= 300 ? (o = i.get("400-".concat(r3)) ?? o, s = i.get("400-italic") ?? s) : c <= 500 ? (o = i.get("700-".concat(r3)) ?? o, s = i.get("700-italic") ?? s) : (o = i.get("900-".concat(r3)) ?? o, s = i.get("900-italic") ?? s);
  let l = i.get("".concat(n2, "-italic"));
  return { variantBold: o, variantItalic: l, variantBoldItalic: s };
}
function oh(e, t2) {
  if (t2.length === 0) return { variantVariable: void 0, variantVariableItalic: void 0 };
  let n2, r3, i, a2;
  for (let o of t2) {
    if (!o.isVariable) continue;
    let t3 = o.weight === e.weight, s = o.weight === 400;
    o.style === "normal" ? t3 ? n2 = o : s ? i = o : i ||= o : o.style === "italic" && (t3 ? r3 = o : s ? a2 = o : a2 ||= o);
  }
  return { variantVariable: n2 ?? i, variantVariableItalic: r3 ?? a2 };
}
function sh(e) {
  return !!e.variationAxes;
}
function ch(e) {
  return lh(e) || uh(e);
}
function lh(e) {
  return e.startsWith(ZE);
}
function uh(e) {
  return e.startsWith(XE);
}
function dh(e, t2) {
  for (let n2 = 0; n2 < e.length; n2++) {
    let r3 = e[n2];
    if (r3) {
      if (r3.owner !== t2.owner && r3.file === t2.file) return { existingFont: r3, index: n2, projectDuplicate: !0 };
      if (r3 && r3.selector === t2.selector) return { existingFont: r3, index: n2, projectDuplicate: !1 };
    }
  }
}
function fh(e) {
  let { font: t2 } = e, n2 = t2.fontFamily, r3 = Array.isArray(t2.variationAxes);
  if (r3 && n2.toLowerCase().includes("variable")) return n2;
  let i = r3 ? GE : t2.fontSubFamily.trim();
  return i === "" ? n2 : "".concat(n2, " ").concat(i);
}
function ph({ fontFamily: e, fontSubFamily: t2, variationAxes: n2, faceDescriptors: r3 }) {
  let i = t2.trim() || "Regular", a2 = i.toLocaleLowerCase().includes("variable"), o = Zm(n2) && !a2 ? "Variable ".concat(i) : i, s = "normal", c = 400;
  return r3 && (c = r3.weight, s = r3.italic || r3.oblique ? "italic" : "normal"), { family: e, variant: o, weight: c, style: s };
}
function mh(e) {
  if (!(!e.weight || !e.style)) return { weight: e.weight, style: e.style, isVariable: sh(e), selector: e.selector };
}
function hh(e) {
  let t2 = e.fonts.map((e2) => mh(e2)).filter((e2) => e2 !== void 0);
  for (let n2 of e.fonts) {
    let e2 = mh(n2);
    if (!e2) continue;
    let r3 = ih(e2, t2);
    n2.selectorVariable = r3.variantVariable?.selector, n2.selectorVariableItalic = r3.variantVariableItalic?.selector, n2.selectorBold = r3.variantBold?.selector, n2.selectorBoldItalic = r3.variantBoldItalic?.selector, n2.selectorItalic = r3.variantItalic?.selector;
  }
}
function gh(e) {
  return e.ownerTypes.includes("team") ? "team" : "project";
}
function _h(e, t2, n2) {
  let r3 = e.get(t2);
  r3 || (r3 = /* @__PURE__ */ new Map(), e.set(t2, r3));
  let i = r3.get(n2);
  return i || (i = { fonts: [] }, r3.set(n2, i)), i;
}
function vh(e, t2) {
  return Array.from(e.entries()).sort(([e2], [t3]) => e2.localeCompare(t3)).map(([e2, n2]) => ({ family: e2, variants: Array.from(n2.entries()).sort(([e3], [t3]) => e3.localeCompare(t3)).map(([, e3]) => ({ fonts: e3.fonts.map((e4) => ({ ...e4, selected: e4.font.assetKey && e4.font.owner ? t2.has("".concat(e4.font.assetKey, ":").concat(e4.font.owner)) : !1 })) })) }));
}
async function yh(e) {
  switch (e) {
    case "google":
      return (await import("./google-YSYBFRE6.BZ57zP5h-4NIVW5I3.js")).default;
    case "fontshare":
      return (await import("./fontshare-TIA7QUPT.CjCmvCKY-RIDBJXTN.js")).default;
    default:
      throw Error("Unknown font source: ".concat(e));
  }
}
async function bh(e) {
  switch (e) {
    case "google":
      return (await import("./google-H6SFY4F5.5HW9yzMR-QUEJEJ6A.js")).default;
    case "fontshare":
      return (await import("./fontshare-PZLWRK4B.CuFl42Lb-YZJZ6SQ4.js")).default;
    case "framer":
      return (await import("./framer-font-RD2SUPQH.BV4yRwNx-TXDFRO2J.js")).default;
    default:
      throw Error("Unknown font source: ".concat(e));
  }
}
function xh(e) {
  return e.split(",").map((e2) => e2.trim().toLowerCase()).filter(Sh);
}
function Sh(e) {
  return $E.includes(e);
}
function Ch(e) {
  let t2 = { serif: "serif", sans: "sans-serif", slab: "slab", display: "display", handwritten: "handwriting", script: "handwriting" }, n2 = xh(e)[0];
  return n2 && t2[n2];
}
function wh(e) {
  let t2 = { serif: "serif", "sans-serif": "sans-serif", display: "display", handwriting: "handwriting", monospace: "monospace" };
  if (e) return t2[e];
}
function Th(e, t2) {
  return e.reduce((e2, n2) => (e2[t2(n2)] = n2, e2), {});
}
function Eh(e, t2, n2, r3) {
  return "".concat(e, "-").concat(t2, "-").concat(n2, "-").concat(r3);
}
function Dh(e, t2, n2) {
  return "".concat(e, "-").concat(t2, "-").concat(n2);
}
async function Oh(e, t2, n2 = 0) {
  let { family: r3, url: i, stretch: a2, unicodeRange: o } = e, s = e.weight, c = e.style || "normal", l = Eh(r3, c, s, i);
  if (!hD.has(l) || n2 > 0) {
    let u = new FontFace(r3, "url(".concat(i, ")"), { weight: R2(s) ? s : s?.toString(), style: c, stretch: a2, unicodeRange: o }), d = u.load().then(() => (t2.fonts.add(u), _D.set(l, { fontFace: u, doc: t2 }), kh(r3, c, s))).catch((l2) => {
      if (l2.name !== "NetworkError") throw l2;
      if (n2 < pD) return Oh(e, t2, n2 + 1);
      throw new mD("Font loading failed after ".concat(n2, " retries due to network error: ").concat(JSON.stringify({ family: r3, style: c, weight: s, url: i, stretch: a2, unicodeRange: o })));
    });
    hD.set(l, d);
  }
  await hD.get(l);
}
async function kh(e, t2, n2) {
  let r3 = Dh(e, t2, n2);
  if (!gD.has(r3)) {
    let i = new dD.default(e, { style: t2, weight: n2 }).load(null, fD);
    gD.set(r3, i);
  }
  try {
    await gD.get(r3);
  } catch {
    throw new mD("Failed to check if font is ready (".concat(fD, "ms timeout exceeded): ").concat(JSON.stringify({ family: e, style: t2, weight: n2 })));
  }
}
function Ah(e) {
  let t2 = e.style || "normal", { family: n2, url: r3, weight: i } = e, a2 = Eh(n2, t2, i, r3), o = _D.get(a2);
  o && (o.doc.fonts.delete(o.fontFace), _D.delete(a2)), hD.delete(a2), gD.delete(Dh(n2, t2, i));
}
function jh(e) {
  try {
    if (e === "framer") return Mh(yD) ? yD : void 0;
    {
      let t2 = (async () => {
        switch (e) {
          case "google":
            return (await import("./google-EGNT223R.4Zga1324-KJ6BR2LZ.js")).default;
          case "fontshare":
            return (await import("./fontshare-SXU5BGFE.DwUZJPwH-YWMSSGX2.js")).default;
          default:
            H2(e);
        }
      })();
      return Mh(t2) ? t2 : void 0;
    }
  } catch (e2) {
    console.error(e2);
    return;
  }
}
function Mh(e) {
  return B2(e) && Object.values(e).every(Ph);
}
function Nh(e) {
  return B2(e) && R2(e.tag);
}
function Ph(e) {
  return Array.isArray(e) && e.every(Nh);
}
function Fh(e, t2) {
  Ge(() => {
    function n2(n3) {
      n3.key === "Escape" && e && (n3.preventDefault(), n3.stopPropagation(), t2());
    }
    return r2.addEventListener("keyup", n2), () => r2.removeEventListener("keyup", n2);
  }, [e, t2]);
}
function Ih(e, t2, n2, r3) {
  let i = r2.innerHeight - r3, a2 = Math.min(r2.innerWidth - n2, t2), o = i / e;
  return Math.min(a2, o);
}
function Lh(e, { width: t2, height: n2 }) {
  if (!e.src || !e.srcSet) return;
  let r3 = new r2.Image();
  return r3.src = e.src, r3.srcset = e.srcSet, r3.sizes = e.sizes || "", r3.width = t2, r3.height = n2, r3.decode();
}
function Rh() {
  return document.getElementById(ZC) ?? document.getElementById(XC) ?? document.body;
}
function zh(e, t2) {
  return z2(e) ? e : t2 ?? 0;
}
function Bh(e) {
  return zh(e?.paddingTop, e?.padding) + zh(e?.paddingBottom, e?.padding);
}
function Vh(e) {
  return zh(e?.paddingLeft, e?.padding) + zh(e?.paddingRight, e?.padding);
}
function Hh(e, t2) {
  if (!e || !t2?.src) return t2;
  let n2 = new URL(t2.src);
  return n2.searchParams.delete("scale-down-to"), n2.searchParams.delete("lossless"), { ...t2, sizes: "min(100vw, ".concat(e.maxWidth - Vh(e), "px)"), srcSet: qa2(t2.nodeFixedSize, t2, t2.src).srcSet };
}
function Uh(e) {
  if (!e) return !1;
  for (let t2 in e) {
    if (!(t2 in SD)) continue;
    let n2 = SD[t2], r3 = e[t2];
    if (!(!z2(n2) || !z2(r3)) && n2 !== r3) return !0;
  }
  return !1;
}
function Wh(e) {
  let t2 = Ju.get(e.current);
  if (!t2) return !1;
  if (Uh(t2.projection?.latestValues)) return !0;
  let n2 = t2.projection?.path;
  if (!n2 || n2.length === 0) return !1;
  for (let e2 of n2) if (Uh(e2.latestValues)) return !0;
  return !1;
}
function Gh(e) {
  return Fe(function({ lightbox: n2, lightboxClassName: r3, onClick: a2, ...o }, d) {
    let f = He($), p = He(jE), m = !!p, h = Qe(null), _ = d ?? h, v = Qe(), b = Xe(() => Hh(n2, o.background), [n2, o.background]), [C, T] = $e(!1), [E2, D2] = $e(), k2 = Ve(() => {
      if (n2) {
        if (C) {
          ze(() => {
            T(!0);
          });
          return;
        }
        R.read(() => {
          if (!_.current) return;
          let e2 = getComputedStyle(_.current), t2 = _.current.getAttribute("data-border") === "true" ? getComputedStyle(_.current, "::after") : void 0, r4 = _.current.offsetWidth ?? 1, i = _.current.offsetHeight ?? 1, a3 = Wh(_) || m ? { duration: 0 } : n2.transition;
          ze(() => {
            D2({ borderRadius: e2.borderRadius, aspectRatio: r4 / (i || 1), borderTop: t2?.borderTopWidth, borderRight: t2?.borderRightWidth, borderBottom: t2?.borderBottomWidth, borderLeft: t2?.borderLeftWidth, borderStyle: t2?.borderStyle, borderColor: t2?.borderColor, transition: a3, imageRendering: e2.imageRendering, filter: e2.filter }), T(!0), p?.stop();
          });
        });
      }
    }, [n2, C, _, p?.stop, m]), ee = E2?.aspectRatio ?? 1, j2 = rm(() => {
      if (!n2 || !b?.src) return;
      let e2 = v.current?.[b.src];
      if (e2) return e2;
      let t2 = Ih(ee, n2.maxWidth, Vh(n2), Bh(n2)), r4 = Lh(b, { width: t2, height: t2 * ee });
      return v.current = { [b.src]: r4 }, r4;
    }), te2 = Ve(async (e2) => {
      a2?.(e2), !(C || !n2 || !b) && (await j2(), k2());
    }, [a2, k2, C, b, n2, j2]), M2 = Ve((e2) => {
      e2?.stopPropagation(), ze(() => {
        T(!1);
      });
    }, []);
    Fh(C, M2), Ge(() => {
      if (!n2) return;
      let e2;
      function t2() {
        e2 = setTimeout(() => {
          j2();
        }, 50);
      }
      function r4() {
        clearTimeout(e2);
      }
      let i = _.current;
      return i?.addEventListener("mouseenter", t2), i?.addEventListener("mouseleave", r4), i?.addEventListener("pointerdown", j2), () => {
        r4(), i?.removeEventListener("mouseenter", t2), i?.removeEventListener("mouseleave", r4), i?.removeEventListener("pointerdown", j2);
      };
    }, [j2, _, n2]);
    let N2 = Ke(), ne2 = E2?.transition ?? o.transition ?? f.transition, re2 = E2?.borderRadius, ie2 = E2?.imageRendering, ae2 = E2?.filter, oe2 = E2?.borderTop, se2 = E2?.borderRight, ce2 = E2?.borderBottom, F2 = E2?.borderLeft, le2 = E2?.borderStyle, ue2 = E2?.borderColor, de2 = !!(oe2 || se2 || ce2 || F2 || le2 || ue2), fe2 = de2 ? { "--border-top-width": oe2, "--border-right-width": se2, "--border-bottom-width": ce2, "--border-left-width": F2, "--border-style": le2, "--border-color": ue2 } : void 0, pe2 = { [zC]: o.id }, me2 = zh(n2?.paddingTop, n2?.padding), he2 = zh(n2?.paddingBottom, n2?.padding), I2 = zh(n2?.paddingLeft, n2?.padding), ge2 = zh(n2?.paddingRight, n2?.padding), _e2 = E2?.borderRadius ? { ...o.style, borderRadius: E2.borderRadius } : o.style, ve2 = C ? o.layoutDependency ? "".concat(o.layoutDependency, "-open") : "open" : o.layoutDependency, ye2 = m && C ? void 0 : o.layoutId ?? (n2 ? N2 : void 0);
    return ht(pt, { children: [mt(e, { ...o, style: _e2, onClick: te2, layoutId: ye2, ref: _, layoutDependency: ve2, transition: ne2 }), mt(ef, { onExitComplete: () => {
      ze(() => {
        D2(void 0), p?.start();
      });
    }, children: C && n2 && b && mt(we, { children: gp(ht(pt, { children: [mt(Xf.div, { ...pe2, className: r3, onClick: M2, style: { position: "fixed", inset: 0, zIndex: n2.zIndex, backgroundColor: n2.backdrop ?? "transparent" }, transition: ne2, initial: CD, animate: wD, exit: CD }), mt(Xf.div, { ...pe2, className: r3, style: { alignItems: "center", display: "flex", inset: "".concat(me2, "px ").concat(ge2, "px ").concat(he2, "px ").concat(I2, "px"), justifyContent: "center", pointerEvents: "none", position: "fixed", zIndex: n2.zIndex }, children: mt("div", { style: { alignItems: "center", aspectRatio: ee, display: "flex", justifyContent: "center", maxHeight: "100%", position: "relative", width: "100%", maxWidth: n2.maxWidth }, children: mt(Xf.div, { layoutId: ye2, transition: ne2, onClick: k2, className: "framer-lightbox-container", "data-border": de2, style: { aspectRatio: ee, borderRadius: re2, bottom: 0, position: "absolute", top: 0, userSelect: "none", imageRendering: ie2, filter: ae2, ...fe2 }, children: mt(no2, { image: b, alt: b.alt, draggable: o.draggable }) }) }) })] }), Rh()) }, "backdrop") })] });
  });
}
function Kh(e, t2) {
  return DD && !t2 ? Document.parseHTMLUnsafe(e) : (ED ??= new DOMParser(), ED.parseFromString(e, t2 ?? "text/html"));
}
function qh(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Jh(e, t2, n2, r3) {
  return e.replace(OD, (e2, i, a2, o, s, c, l) => {
    if (a2.toLowerCase() !== "a") return e2;
    let u = s || c, d = gu2(u.replace(/&amp;/gu, "&"));
    if (!d?.target) return e2;
    let f = t2(d.target);
    if (!ym(f) || !ym(n2)) return e2;
    let p = f.path, m = n2.path;
    if (!p || !m) return e2;
    let h = ' data-framer-page-link-target="'.concat(d.target, '"'), g = Pt2(f, d.element ?? void 0);
    g && (h += ' data-framer-page-link-element="'.concat(d.element, '"'));
    let _ = vu2(u);
    if (!_ || R2(_)) return e2;
    Pu2(n2, _, r3) && (h += " data-framer-page-link-current");
    let v = p, y2 = Object.assign({}, r3, d.collectionItem?.pathVariables);
    if (Object.keys(y2).length > 0 && (v = v.replace(tw, (e3, t3) => "" + y2[t3])), d.collectionItem?.pathVariables) {
      let e3 = new URLSearchParams(d.collectionItem.pathVariables);
      h += ' data-framer-page-link-path-variables="'.concat(e3, '"');
    }
    return v = ii2(m, v), i + o + '"'.concat(qh(v + (g ? "#".concat(g) : "")), '"') + h + l;
  });
}
function Yh(e, t2) {
  return e.length === t2.length && e.every((e2, n2) => e2 === t2[n2]);
}
function Xh(e) {
  switch (e) {
    case "top":
      return "flex-start";
    case "center":
      return "center";
    case "bottom":
      return "flex-end";
  }
}
function Zh(e, t2, n2) {
  let r3 = Qe([]);
  Yh(r3.current, e) || (r3.current = e, xD.loadFonts(e).then(({ newlyLoadedFontCount: e2 }) => {
    !t2 || !n2.current || Y2.current() !== Y2.canvas || e2 > 0 && ss2(n2.current);
  }));
}
function Qh() {
  return { current: null };
}
async function $h(e, t2) {
  let n2 = e.current;
  if (n2) return n2;
  let r3, i = new Promise((e2, n3) => {
    r3 = e2, t2.signal.addEventListener("abort", () => n3());
  });
  return Object.defineProperty(e, "current", { get() {
    return n2;
  }, set(e2) {
    if (n2 = e2, e2 === null) {
      t2.abort();
      return;
    }
    r3(e2);
  }, configurable: !0 }), i;
}
function eg(e) {
  return e in MD;
}
function tg(e, t2) {
  let n2 = {};
  for (let r3 in e) {
    if (!eg(r3)) continue;
    let i = e[r3], a2 = MD[r3];
    Qe3(i) || Qe3(a2) || t2 && r3 !== "opacity" || (n2[r3] = [i, a2]);
  }
  return n2;
}
function ng(e, t2 = "character", n2, r3, i) {
  if (r3) {
    let t3 = Qh();
    return n2.add(t3), mt("span", { ref: t3, style: i, children: e });
  }
  switch (t2) {
    case "character":
    case "line": {
      let t3 = e.split(" "), r4 = t3.length - 1;
      return t3.map((e2, t4) => {
        let a2 = t4 === r4;
        return ht(we, { children: [mt("span", { style: { whiteSpace: e2.length <= 12 ? "nowrap" : "unset" }, children: e2.match(ND)?.map((e3, t5) => {
          let r5 = Qh();
          return n2.add(r5), mt("span", { ref: r5, style: i, children: e3 }, e3 + t5);
        }) }), a2 ? null : " "] }, e2 + t4 + a2);
      });
    }
    case "word": {
      let t3 = e.split(" "), r4 = t3.length - 1;
      return t3.map((e2, t4) => {
        let a2 = t4 === r4, o = Qh();
        return n2.add(o), ht(we, { children: [mt("span", { ref: o, style: i, children: e2 }), a2 ? null : " "] }, e2 + t4 + a2);
      });
    }
    default:
      return e;
  }
}
function rg(e) {
  let t2 = e.type;
  switch (t2) {
    case "appear":
      return e.tokenization ?? "character";
    default:
      H2(t2);
  }
}
function ig(e) {
  let t2 = [];
  return z2(e.x) && t2.push("translateX(".concat(e.x, "px)")), z2(e.y) && t2.push("translateY(".concat(e.y, "px)")), z2(e.scale) && t2.push("scale(".concat(e.scale, ")")), z2(e.rotate) && t2.push("rotate(".concat(e.rotate, "deg)")), z2(e.rotateX) && t2.push("rotateX(".concat(e.rotateX, "deg)")), z2(e.rotateY) && t2.push("rotateY(".concat(e.rotateY, "deg)")), z2(e.skewX) && t2.push("skewX(".concat(e.skewX, "deg)")), z2(e.skewY) && t2.push("skewY(".concat(e.skewY, "deg)")), t2.join(" ");
}
function ag(e, t2, n2, r3) {
  if (!n2?.effect) return;
  let i = n2.type;
  switch (i) {
    case "appear":
      switch (n2.tokenization) {
        case "element":
          return !e || !t2 ? void 0 : { opacity: n2.effect.opacity, filter: r3 ? void 0 : n2.effect.filter, transform: r3 ? void 0 : ig(n2.effect) };
        default:
          return !e || !t2 ? { display: "inline-block" } : { display: "inline-block", opacity: n2.effect.opacity, filter: r3 ? void 0 : n2.effect.filter, transform: r3 ? void 0 : ig(n2.effect) };
      }
    default:
      H2(i);
  }
}
function og(e, t2, n2) {
  let r3 = La2(() => /* @__PURE__ */ new Set()), i = Ba2(), a2 = n2 || !i, o = Bo(), s = Qe({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  s.current.effect = e;
  let u = e?.trigger ?? "onMount", d = e?.target, f = e?.threshold;
  Ge(() => {
    if (!a2 || n2) return;
    s.current.hasMounted = !0;
    function e2() {
      let { effect: e3 } = s.current;
      if (!a2 || !e3 || e3?.repeat !== !0 && s.current.hasAnimatedOnce || e3?.type === "appear" && s.current.isAnimating) return;
      Object.assign(s.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t3 = e3.type;
      switch (t3) {
        case "appear": {
          let { transition: t4, startDelay: n3, repeat: i2, tokenization: a3 } = e3, c = { current: void 0 };
          return cg(a3, e3.effect, r3, t4, n3, i2, o, () => {
            Object.assign(s.current, { isAnimating: !1 });
          }, c), () => c.current?.();
        }
        default:
          H2(t3);
      }
    }
    switch (u) {
      case "onMount":
        e2();
        return;
      case "onInView": {
        let n3 = t2?.current;
        return n3 ? _s(n3, e2, { amount: f ?? 0 }) : void 0;
      }
      case "onScrollTarget": {
        let t3 = d?.ref?.current;
        return t3 ? _s(t3, e2, { amount: f ?? 0, root: document, margin: d?.offset ? "".concat(d.offset, "px 0px 0px 0px") : void 0 }) : void 0;
      }
      default:
        H2(u);
    }
  }, [a2, r3, n2, t2, d, f, u]);
  let p = !!e, m = e ? rg(e) : void 0;
  return Xe(() => ({ getTokenizer: () => {
    if (r3.clear(), !p) return;
    let { hasMounted: e2, hasAnimatedOnce: t3, effect: i2 } = s.current, c = ag(a2, n2 || sg(e2, t3, i2), s.current.effect, o);
    return { text: (e3) => ng(e3, m, r3, o, c), props: (e3) => {
      if (i2?.tokenization !== "element") return;
      let t4 = Qh();
      return r3.add(t4), { ref: t4, style: { ...e3, ...c } };
    } };
  }, play: () => {
    let { effect: e2 } = s.current;
    if (!e2) return;
    let t3 = e2.type;
    switch (t3) {
      case "appear": {
        let { transition: t4, startDelay: n3 } = e2;
        cg(m, e2.effect, r3, t4, n3, !1, o);
        break;
      }
      default:
        H2(t3);
    }
  } }), [a2, p, r3, n2, m]);
}
function sg(e, t2, n2) {
  return !(e && n2?.trigger === "onMount" || t2 && !n2?.repeat && (n2?.trigger === "onInView" || n2?.trigger === "onScrollTarget"));
}
async function cg(e = "character", t2, n2, r3, i = 0, a2 = !1, o, s, c) {
  let l = tg(t2, o), u = new AbortController();
  switch (c && (c.current = () => u.abort()), e) {
    case "character":
    case "element":
    case "word": {
      let e2 = await lg(n2, u);
      if (e2 === null || (Sp(e2, l, { ...r3, restDelta: 1e-3, delay: Gn(r3?.delay ?? 0, { startDelay: i }) }).then(() => s?.()), !a2 || !c)) return;
      c.current = () => {
        let n3 = o ? { opacity: t2.opacity } : t2;
        Sp(e2, n3, { ...r3, restDelta: 1e-3, delay: Gn(r3?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case "line": {
      try {
        for (let e3 of n2) await $h(e3, u);
      } catch {
        return;
      }
      let e2;
      if (R.read(() => {
        e2 = ug(n2), e2.length !== 0 && R.update(() => {
          let t3 = e2.map((e3, t4) => Sp(e3, l, { ...r3, restDelta: 1e-3, delay: i + t4 * (r3?.delay ?? 0) }));
          Promise.all(t3).then(() => s?.());
        });
      }), !a2 || !c) return;
      c.current = () => {
        if (e2.length === 0) return;
        let n3 = o ? { opacity: t2.opacity } : t2;
        e2.forEach((e3, t3) => {
          Sp(e3, n3, { ...r3, restDelta: 1e-3, delay: i + t3 * (r3?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      H2(e);
  }
}
async function lg(e, t2) {
  if (e.size === 0) return null;
  let n2 = [];
  for (let r3 of e) try {
    let e2 = await $h(r3, t2);
    e2 && n2.push(e2);
  } catch {
    return null;
  }
  return n2;
}
function ug(e) {
  let t2 = [], n2 = [], r3 = null;
  for (let i of e) {
    if (!i.current) continue;
    let e2 = i.current.offsetTop, a2 = i.current.offsetHeight;
    !a2 || r3 === null || e2 === r3 ? n2.push(i.current) : (t2.push(n2), n2 = [i.current]), a2 && (r3 = e2);
  }
  return t2.push(n2), t2;
}
function dg(e) {
  let t2 = {};
  for (let n2 in e) (ia(n2) || gb(n2)) && (t2[n2] = e[n2]);
  return t2;
}
function fg(e) {
  return e.type === we;
}
function pg(e) {
  return e.type === "br";
}
function mg(e, t2, n2, r3, i = {}, a2, o = fg(e) ? -1 : 0) {
  let s = Se.toArray(e.props.children);
  Qe3(n2) || (s = s.slice(0, 1));
  let c = !0;
  s = s.map((e2) => {
    if ((!Ie(e2) || !pg(e2)) && (c = !1), Ie(e2)) return mg(e2, t2, n2, r3, i, a2, o + 1);
    let s2 = Qe3(n2) ? e2 : n2;
    return R2(s2) && a2 ? a2.text(s2) : s2;
  });
  let { "data-preset-tag": l, ...u } = e.props;
  if (R2(e.type) || fs(e.type)) {
    let n3 = ps(e.type) || e.type, d = l || n3, f = R2(d) ? t2?.[d] : void 0;
    u.className = Kc2("framer-text", u.className, f), a2 && o === 0 && !c && Object.assign(u, a2.props(u.style));
    let p = n3 === "h1" || n3 === "h2" || n3 === "h3" || n3 === "h4" || n3 === "h5" || n3 === "h6", m = t2?.anchor;
    if (p && m) {
      let e2 = hg(s, i);
      u.id = e2;
      let t3 = Kc2("framer-text", m), n4 = mt("a", { href: "#".concat(e2), className: t3, children: s });
      u.style = { ...u.style, scrollMarginTop: r3 }, s = [n4];
    }
    d === "ol" && (u.style = { ...u.style, [Zb]: _g(u.start ?? 1, Se.count(u.children), u.style?.[Xb] ?? "") });
  }
  return Ae(e, u, ...s);
}
function hg(e, t2) {
  let n2 = Jr2(e.map(gg).join("")), r3 = t2[n2] ?? 0;
  return r3 > 0 && (n2 += "-".concat(r3)), t2[n2] = r3 + 1, n2;
}
function gg(e) {
  return R2(e) || z2(e) ? e.toString() : Ie(e) ? gg(e.props.children) : Array.isArray(e) ? e.map(gg).join("") : "";
}
function _g(e, t2, n2) {
  return Bo2(Number(e) || 1, t2, n2);
}
function vg(e) {
  let t2 = e * Math.PI / 180, n2 = { x: -Math.sin(t2) * 100, y: Math.cos(t2) * 100 }, r3 = Yi2(n2.x, n2.y), i = kb(Yi2(0.5, 0.5), r3), a2 = X2.points({ x: 0, y: 0, width: 1, height: 1 }), o = a2.map((e2) => ({ point: e2, distance: Yi2.distance(r3, e2) })).sort((e2, t3) => e2.distance - t3.distance), s = o[0]?.point, c = o[1]?.point;
  V2(s && c, "linearGradientLine: Must have 2 closest points.");
  let [l, u] = a2.filter((e2) => !Yi2.isEqual(e2, s) && !Yi2.isEqual(e2, c));
  V2(l && u, "linearGradientLine: Must have 2 opposing points.");
  let d = kb.intersection(i, kb(s, c)), f = kb.intersection(i, kb(l, u));
  return V2(d && f, "linearGradientLine: Must have a start and end point."), kb(d, f);
}
function yg(e, t2) {
  let n2 = vg(e.angle), r3 = gs2(e), i = r3[0]?.position ?? 0, a2 = r3[r3.length - 1]?.position ?? 1, o = kb.pointAtPercentDistance(n2, i), s = kb.pointAtPercentDistance(n2, a2), c = vt([i, a2], [0, 1]);
  return { id: "id".concat(t2, "g").concat(Px.hash(e)), x1: o.x, y1: o.y, x2: s.x, y2: s.y, stops: r3.map((t3) => ({ color: t3.value, alpha: Ox.getAlpha(t3.value) * e.alpha, position: c(t3.position) })) };
}
function bg(e, t2) {
  return { id: "id".concat(t2, "g").concat(Ix.hash(e)), widthFactor: e.widthFactor, heightFactor: e.heightFactor, centerAnchorX: e.centerAnchorX, centerAnchorY: e.centerAnchorY, stops: gs2(e).map((t3) => ({ color: t3.value, alpha: Ox.getAlpha(t3.value) * e.alpha, position: t3.position })) };
}
function xg(e) {
  if (!R2(e) || e.charAt(e.length - 1) !== "%") return !1;
  let t2 = e.slice(0, -1);
  return z2(parseFloat(t2));
}
function Sg(e) {
  let t2 = e.slice(0, -1), n2 = parseFloat(t2);
  return z2(n2) ? n2 : 50;
}
function Cg(e) {
  return xg(e) ? Sg(e) / 100 : e === "left" ? 0 : e === "right" ? 1 : 0.5;
}
function wg(e) {
  return xg(e) ? Sg(e) / 100 : e === "top" ? 0 : e === "bottom" ? 1 : 0.5;
}
function Tg(e, t2, n2, r3) {
  if (e = Iy.get(e, "#09F"), !Ob.isImageObject(e) || !e.pixelWidth || !e.pixelHeight) return;
  let i = e.pixelWidth, a2 = e.pixelHeight, o, { fit: s } = e, c = 1, l = 1, u = 0, d = 0;
  if (s === "fill" || s === "fit" || s === "tile" || !s) {
    let n3 = 1, f = 1, p = i / a2, m = t2.height * p, h = t2.width / p, g = m / t2.width, _ = h / t2.height;
    if (s === "tile") {
      e.backgroundSize ??= 1, c = Math.round(e.backgroundSize * (i / 2)), l = Math.round(e.backgroundSize * (a2 / 2));
      let n4 = t2.x ?? 0, s2 = t2.y ?? 0, f2 = 0, p2 = 0;
      r3 && (f2 = n4, p2 = s2), u = (t2.width - c) * Cg(e.positionX) + f2, d = (t2.height - l) * wg(e.positionY) + p2, o = "translate(".concat(u + n4, ", ").concat(d + s2, ")");
    } else (s === "fill" || !s ? _ > g : _ < g) ? (f = _, d = (1 - _) * wg(e.positionY)) : (n3 = g, u = (1 - g) * Cg(e.positionX)), o = "translate(".concat(u, ", ").concat(d, ") scale(").concat(n3, ", ").concat(f, ")");
  }
  return { id: "id".concat(n2, "g-fillImage"), path: e.src ?? "", transform: o, width: c, height: l, offsetX: u, offsetY: d };
}
function Eg(e) {
  return e.startsWith("data:".concat(VD));
}
function Dg(e, t2) {
  if (/^\w+:/u.test(e) && !Eg(e)) return e;
  t2 = typeof t2 == "number" ? t2 <= 512 ? 512 : t2 <= 1024 ? 1024 : t2 <= 2048 ? 2048 : 4096 : void 0;
  let n2 = Y2.current() === Y2.export;
  return xb.assetResolver(e, { pixelSize: t2, isExport: n2 }) ?? "";
}
function Og(e) {
  try {
    let t2 = Kh(e).getElementsByTagName("svg")[0];
    if (!t2) throw Error("no svg element found");
    return t2;
  } catch {
    return;
  }
}
function kg(e, t2) {
  jg(e, Ag(t2));
}
function Ag(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, "");
}
function jg(e, t2) {
  Mg(e, t2), Array.from(e.children).forEach((e2) => {
    jg(e2, t2);
  });
}
function Mg(e, t2) {
  e.getAttributeNames().forEach((n2) => {
    let r3 = e.getAttribute(n2);
    if (!r3) return;
    if (n2 === "id" && e.setAttribute(n2, "".concat(t2, "_").concat(r3)), n2 === "href" || n2 === "xlink:href") {
      let [i2, a2] = r3.split("#");
      if (i2) return;
      e.setAttribute(n2, "#".concat(t2, "_").concat(a2));
      return;
    }
    let i = "url(#";
    if (r3.includes(i)) {
      let a2 = r3.replace(i, "".concat(i).concat(t2, "_"));
      e.setAttribute(n2, a2);
    }
  });
}
function Ng(e) {
  if (!e) return;
  let t2 = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (!(t2?.[1] === void 0 || t2?.[2] === void 0) && !t2[2]?.startsWith("%")) return Math.round(parseFloat(t2[1]) * (JD[t2[2]] || 1));
}
function Pg(e) {
  let t2 = Ng(e.getAttribute("width")), n2 = Ng(e.getAttribute("height"));
  if (!(typeof t2 != "number" || typeof n2 != "number") && !(t2 <= 0 || n2 <= 0)) return { width: t2, height: n2 };
}
function Fg(e) {
  return e.indexOf("image") >= 0;
}
function Ig(e) {
  return e.indexOf("var(--") >= 0;
}
function Lg(e) {
  return !!(e.borderRadius || e.borderBottomLeftRadius || e.borderBottomRightRadius || e.borderTopLeftRadius || e.borderTopRightRadius);
}
function Rg(e, t2) {
  let n2 = e.current;
  if (!n2) return;
  let r3 = t2.providedWindow ?? q2, i = n2.firstElementChild;
  if (!i || !(i instanceof r3.SVGSVGElement)) return;
  if (!i.getAttribute("viewBox")) {
    let e2 = qD.getViewBox(t2.svg);
    e2 && i.setAttribute("viewBox", e2);
  }
  let { withExternalLayout: a2, parentSize: o } = t2;
  if (!a2 && xo2(t2) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t2;
  i.viewBox?.baseVal?.width === 0 && i.viewBox?.baseVal?.height === 0 && U2(s) && U2(c) && i.setAttribute("viewBox", "0 0 ".concat(s, " ").concat(c)), l?.aspectRatio ? i.setAttribute("preserveAspectRatio", "") : i.setAttribute("preserveAspectRatio", "none"), i.setAttribute("width", "100%"), i.setAttribute("height", "100%");
}
function zg(e) {
  return e > $D ? "lazy" : void 0;
}
function Bg(e, t2, n2) {
  let r3 = Wg(t2);
  !n2?.supportsExplicitInterCodegen && !r3.some((e2) => e2.explicitInter === !1) && r3.push({ explicitInter: !1, fonts: [] }), Object.assign(e, { fonts: r3 });
}
function Vg(e) {
  return e ? e.fonts ?? wi2() : wi2();
}
function Hg(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Wg(e);
}
function Wg(e) {
  let t2 = { explicitInter: !1, fonts: [] }, n2 = [];
  for (let r3 of e) Gg(r3) ? n2.push({ explicitInter: r3.explicitInter, fonts: r3.fonts.map(Kg) }) : t2.fonts.push(Kg(r3));
  return t2.fonts.length > 0 && n2.push(t2), n2;
}
function Gg(e) {
  return eO in e;
}
function Kg(e) {
  let t2 = qg(e) || Jg(e) ? e : Yg(e);
  return Jg(t2) ? t2 : Xg(t2);
}
function qg(e) {
  return "source" in e;
}
function Jg(e) {
  return "cssFamilyName" in e;
}
function Yg(e) {
  let t2;
  return t2 = e.url.startsWith("https://fonts.gstatic.com/s/") ? "google" : e.url.startsWith("https://framerusercontent.com/third-party-assets/media/fontshare/") ? "fontshare" : "custom", { ...e, source: t2 };
}
function Xg(e) {
  let { family: t2, ...n2 } = e, r3 = e.variationAxes && e.source !== "custom" ? "".concat(t2, " ").concat(GE) : t2;
  return { ...n2, uiFamilyName: t2, cssFamilyName: r3 };
}
function Zg(e, t2) {
  let n2 = "".concat(e, "-start");
  performance.mark(n2), t2();
  let r3 = "".concat(e, "-end");
  performance.mark(r3), performance.measure(e, n2, r3);
}
async function Qg(e, t2) {
  let n2 = [], r3 = !0;
  for (let i of e) {
    if (!r3) {
      let e2 = bv({ batch: !0, priority: t2.priority, signal: t2.signal });
      e2 && await e2;
    }
    r3 = !1;
    try {
      let e2 = i();
      n2.push(Promise.resolve(e2).then((e3) => ({ status: "fulfilled", value: e3 }), (e3) => ({ status: "rejected", reason: e3 })));
    } catch (e2) {
      n2.push(Promise.resolve({ status: "rejected", reason: e2 }));
    }
  }
  return Promise.all(n2);
}
function $g(e) {
  return e.loader;
}
function e_(e, t2, n2) {
  let r3 = $g(e);
  return r3 ? r3.load(t2, n2) : Promise.resolve(void 0);
}
var t_, n_, r_, i_, a_, o_, s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __, v_, y_, b_, x_, S_, C_, w_, T_, E_, D_, O_, k_, A_, j_, M_, N_, P_, F_, I_, L_, R_, z_, B_, V_, H_, U_, q2, W_, G_, K_, q_, J_, Y_, X_, Z_, Q_, $_, ev, tv, nv, rv, iv, av, ov, sv, cv, lv, uv, dv, fv, pv, mv, hv, gv, _v, vv, yv, bv, xv, Sv, Cv, wv, Tv, Ev, Dv, Ov, kv, Av, jv, Mv, Nv, Pv, Fv, Iv, Lv, Rv, zv, Bv, Vv, Hv, Uv, Wv, Gv, Kv, qv, Jv, Yv, Xv, Zv, Qv, $v, ey, ty, ny, ry, iy, ay, oy, sy, cy, ly, uy, dy, fy, py, my, hy, gy, _y, vy, yy, by, xy, Sy, Cy, wy, Ty, Ey, Dy, Oy, ky, Ay, jy, My, Ny, Py, Fy, Iy, Ly, Ry, zy, By, Vy, Hy, Uy, Wy, Gy, Ky, qy, Jy, Yy, Xy, J2, Zy, Qy, $y, eb, tb, nb, rb, ib, ab, ob, Y2, sb, cb, lb, ub, db, fb, pb, mb, hb, gb, _b, vb, yb, bb, xb, Sb, Cb, wb, Tb, Eb, Db, Ob, kb, X2, Ab, jb, Mb, Nb, Pb, Fb, Ib, Lb, Rb, zb, Bb, Vb, Hb, Ub, Wb, Gb, Kb, qb, Jb, Yb, Xb, Zb, Qb, $b, ex, tx, nx, rx, ix, ax, ox, sx, cx, lx, ux, dx, fx, px, mx, hx, gx, _x, vx, yx, bx, xx, Sx, Cx, wx, Tx, Ex, Dx, Ox, kx, Ax, jx, Mx, Nx, Px, Fx, Ix, Lx, Rx, zx, Bx, Vx, Hx, Ux, Wx, Gx, Kx, qx, Jx, Yx, Xx, Zx, Qx, $x, eS, tS, nS, rS, iS, aS, oS, sS, cS, lS, uS, dS, fS, pS, mS, hS, gS, _S, vS, yS, bS, xS, SS, CS, wS, TS, ES, DS, OS, kS, AS, jS, MS, NS, PS, FS, IS, LS, RS, zS, BS, VS, HS, US, WS, GS, KS, qS, JS, YS, XS, ZS, QS, $S, eC, tC, nC, rC, iC, aC, oC, sC, cC, lC, uC, dC, fC, pC, mC, hC, gC, _C, vC, yC, bC, xC, SC, CC, wC, TC, EC, DC, OC, kC, AC, jC, MC, NC, PC, FC, IC, LC, RC, zC, BC, VC, HC, UC, WC, GC, KC, qC, JC, YC, XC, ZC, QC, $C, ew, tw, nw, rw, iw, aw, ow, sw, cw, lw, uw, dw, fw, pw, mw, hw, gw, _w, vw, yw, bw, xw, Sw, Cw, ww, Tw, Ew, Dw, Ow, kw, Aw, jw, Mw, Nw, Pw, Fw, Iw, Lw, Rw, zw, Bw, Vw, Hw, Uw, Ww, Gw, Kw, qw, Jw, Yw, Z2, Xw, Zw, Qw, $w, eT, tT, nT, rT, iT, aT, oT, sT, cT, Q2, lT, uT, dT, fT, pT, $2, mT, hT, gT, _T, vT, yT, bT, xT, ST, CT, wT, TT, ET, DT, OT, kT, AT, jT, MT, NT, PT, FT, IT, LT, RT, zT, BT, VT, HT, UT, WT, GT, KT, qT, JT, YT, XT, ZT, QT, $T, eE, tE, nE, rE, iE, aE, oE, sE, cE, lE, uE, dE, fE, pE, mE, hE, gE, _E, vE, yE, bE, xE, SE, CE, wE, TE, EE, DE, OE, kE, AE, jE, ME, NE, PE, FE, IE, LE, RE, zE, BE, VE, HE, UE, WE, GE, KE, qE, JE, YE, XE, ZE, QE, $E, eD, tD, nD, rD, iD, aD, oD, sD, cD, lD, uD, dD, fD, pD, mD, hD, gD, _D, vD, yD, bD, xD, SD, CD, wD, TD, ED, DD, OD, kD, AD, jD, MD, ND, PD, FD, ID, LD, RD, zD, BD, VD, HD, UD, WD, GD, KD, qD, JD, YD, XD, ZD, QD, $D, eO, tO = t((() => {
  a(), Ip(), Ae2(), rt(), gt(), Dp(), t_ = de({ "../../../node_modules/eventemitter3/index.js"(e, t2) {
    var n2 = Object.prototype.hasOwnProperty, r3 = "~";
    function i() {
    }
    Object.create && (i.prototype = /* @__PURE__ */ Object.create(null), new i().__proto__ || (r3 = !1));
    function a2(e2, t3, n3) {
      this.fn = e2, this.context = t3, this.once = n3 || !1;
    }
    function o(e2, t3, n3, i2, o2) {
      if (typeof n3 != "function") throw TypeError("The listener must be a function");
      var s2 = new a2(n3, i2 || e2, o2), c2 = r3 ? r3 + t3 : t3;
      return e2._events[c2] ? e2._events[c2].fn ? e2._events[c2] = [e2._events[c2], s2] : e2._events[c2].push(s2) : (e2._events[c2] = s2, e2._eventsCount++), e2;
    }
    function s(e2, t3) {
      --e2._eventsCount === 0 ? e2._events = new i() : delete e2._events[t3];
    }
    function c() {
      this._events = new i(), this._eventsCount = 0;
    }
    c.prototype.eventNames = function() {
      var e2 = [], t3, i2;
      if (this._eventsCount === 0) return e2;
      for (i2 in t3 = this._events) n2.call(t3, i2) && e2.push(r3 ? i2.slice(1) : i2);
      return Object.getOwnPropertySymbols ? e2.concat(Object.getOwnPropertySymbols(t3)) : e2;
    }, c.prototype.listeners = function(e2) {
      var t3 = r3 ? r3 + e2 : e2, n3 = this._events[t3];
      if (!n3) return [];
      if (n3.fn) return [n3.fn];
      for (var i2 = 0, a3 = n3.length, o2 = Array(a3); i2 < a3; i2++) o2[i2] = n3[i2].fn;
      return o2;
    }, c.prototype.listenerCount = function(e2) {
      var t3 = r3 ? r3 + e2 : e2, n3 = this._events[t3];
      return n3 ? n3.fn ? 1 : n3.length : 0;
    }, c.prototype.emit = function(e2, t3, n3, i2, a3, o2) {
      var s2 = r3 ? r3 + e2 : e2;
      if (!this._events[s2]) return !1;
      var c2 = this._events[s2], l = arguments.length, u, d;
      if (c2.fn) {
        switch (c2.once && this.removeListener(e2, c2.fn, void 0, !0), l) {
          case 1:
            return c2.fn.call(c2.context), !0;
          case 2:
            return c2.fn.call(c2.context, t3), !0;
          case 3:
            return c2.fn.call(c2.context, t3, n3), !0;
          case 4:
            return c2.fn.call(c2.context, t3, n3, i2), !0;
          case 5:
            return c2.fn.call(c2.context, t3, n3, i2, a3), !0;
          case 6:
            return c2.fn.call(c2.context, t3, n3, i2, a3, o2), !0;
        }
        for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
        c2.fn.apply(c2.context, u);
      } else {
        var f = c2.length, p;
        for (d = 0; d < f; d++) switch (c2[d].once && this.removeListener(e2, c2[d].fn, void 0, !0), l) {
          case 1:
            c2[d].fn.call(c2[d].context);
            break;
          case 2:
            c2[d].fn.call(c2[d].context, t3);
            break;
          case 3:
            c2[d].fn.call(c2[d].context, t3, n3);
            break;
          case 4:
            c2[d].fn.call(c2[d].context, t3, n3, i2);
            break;
          default:
            if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
            c2[d].fn.apply(c2[d].context, u);
        }
      }
      return !0;
    }, c.prototype.on = function(e2, t3, n3) {
      return o(this, e2, t3, n3, !1);
    }, c.prototype.once = function(e2, t3, n3) {
      return o(this, e2, t3, n3, !0);
    }, c.prototype.removeListener = function(e2, t3, n3, i2) {
      var a3 = r3 ? r3 + e2 : e2;
      if (!this._events[a3]) return this;
      if (!t3) return s(this, a3), this;
      var o2 = this._events[a3];
      if (o2.fn) o2.fn === t3 && (!i2 || o2.once) && (!n3 || o2.context === n3) && s(this, a3);
      else {
        for (var c2 = 0, l = [], u = o2.length; c2 < u; c2++) (o2[c2].fn !== t3 || i2 && !o2[c2].once || n3 && o2[c2].context !== n3) && l.push(o2[c2]);
        l.length ? this._events[a3] = l.length === 1 ? l[0] : l : s(this, a3);
      }
      return this;
    }, c.prototype.removeAllListeners = function(e2) {
      var t3;
      return e2 ? (t3 = r3 ? r3 + e2 : e2, this._events[t3] && s(this, t3)) : (this._events = new i(), this._eventsCount = 0), this;
    }, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r3, c.EventEmitter = c, t2 !== void 0 && (t2.exports = c);
  } }), n_ = de({ "../../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js"(e) {
    var t2 = typeof Symbol == "function" && Symbol.for, n2 = t2 ? Symbol.for("react.element") : 60103, r3 = t2 ? Symbol.for("react.portal") : 60106, i = t2 ? Symbol.for("react.fragment") : 60107, a2 = t2 ? Symbol.for("react.strict_mode") : 60108, o = t2 ? Symbol.for("react.profiler") : 60114, s = t2 ? Symbol.for("react.provider") : 60109, c = t2 ? Symbol.for("react.context") : 60110, l = t2 ? Symbol.for("react.async_mode") : 60111, u = t2 ? Symbol.for("react.concurrent_mode") : 60111, d = t2 ? Symbol.for("react.forward_ref") : 60112, f = t2 ? Symbol.for("react.suspense") : 60113, p = t2 ? Symbol.for("react.suspense_list") : 60120, m = t2 ? Symbol.for("react.memo") : 60115, h = t2 ? Symbol.for("react.lazy") : 60116, g = t2 ? Symbol.for("react.block") : 60121, _ = t2 ? Symbol.for("react.fundamental") : 60117, v = t2 ? Symbol.for("react.responder") : 60118, y2 = t2 ? Symbol.for("react.scope") : 60119;
    function b(e2) {
      if (typeof e2 == "object" && e2) {
        var t3 = e2.$$typeof;
        switch (t3) {
          case n2:
            switch (e2 = e2.type, e2) {
              case l:
              case u:
              case i:
              case o:
              case a2:
              case f:
                return e2;
              default:
                switch (e2 &&= e2.$$typeof, e2) {
                  case c:
                  case d:
                  case h:
                  case m:
                  case s:
                    return e2;
                  default:
                    return t3;
                }
            }
          case r3:
            return t3;
        }
      }
    }
    function x(e2) {
      return b(e2) === u;
    }
    e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n2, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r3, e.Profiler = o, e.StrictMode = a2, e.Suspense = f, e.isAsyncMode = function(e2) {
      return x(e2) || b(e2) === l;
    }, e.isConcurrentMode = x, e.isContextConsumer = function(e2) {
      return b(e2) === c;
    }, e.isContextProvider = function(e2) {
      return b(e2) === s;
    }, e.isElement = function(e2) {
      return typeof e2 == "object" && !!e2 && e2.$$typeof === n2;
    }, e.isForwardRef = function(e2) {
      return b(e2) === d;
    }, e.isFragment = function(e2) {
      return b(e2) === i;
    }, e.isLazy = function(e2) {
      return b(e2) === h;
    }, e.isMemo = function(e2) {
      return b(e2) === m;
    }, e.isPortal = function(e2) {
      return b(e2) === r3;
    }, e.isProfiler = function(e2) {
      return b(e2) === o;
    }, e.isStrictMode = function(e2) {
      return b(e2) === a2;
    }, e.isSuspense = function(e2) {
      return b(e2) === f;
    }, e.isValidElementType = function(e2) {
      return typeof e2 == "string" || typeof e2 == "function" || e2 === i || e2 === u || e2 === o || e2 === a2 || e2 === f || e2 === p || typeof e2 == "object" && !!e2 && (e2.$$typeof === h || e2.$$typeof === m || e2.$$typeof === s || e2.$$typeof === c || e2.$$typeof === d || e2.$$typeof === _ || e2.$$typeof === v || e2.$$typeof === y2 || e2.$$typeof === g);
    }, e.typeOf = b;
  } }), r_ = de({ "../../../node_modules/hoist-non-react-statics/node_modules/react-is/index.js"(e, t2) {
    t2.exports = n_();
  } }), i_ = de({ "../../../node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js"(e, t2) {
    var n2 = r_(), r3 = { childContextTypes: !0, contextType: !0, contextTypes: !0, defaultProps: !0, displayName: !0, getDefaultProps: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, mixins: !0, propTypes: !0, type: !0 }, i = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, a2 = { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, o = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, s = {};
    s[n2.ForwardRef] = a2, s[n2.Memo] = o;
    function c(e2) {
      return n2.isMemo(e2) ? o : s[e2.$$typeof] || r3;
    }
    var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
    function h(e2, t3, n3) {
      if (typeof t3 != "string") {
        if (m) {
          var r4 = p(t3);
          r4 && r4 !== m && h(e2, r4, n3);
        }
        var a3 = u(t3);
        d && (a3 = a3.concat(d(t3)));
        for (var o2 = c(e2), s2 = c(t3), g = 0; g < a3.length; ++g) {
          var _ = a3[g];
          if (!i[_] && !(n3 && n3[_]) && !(s2 && s2[_]) && !(o2 && o2[_])) {
            var v = f(t3, _);
            try {
              l(e2, _, v);
            } catch {
            }
          }
        }
      }
      return e2;
    }
    t2.exports = h;
  } }), a_ = de({ "../../../node_modules/fontfaceobserver/fontfaceobserver.standalone.js"(e, t2) {
    (function() {
      function e2(e3, t3) {
        document.addEventListener ? e3.addEventListener("scroll", t3, !1) : e3.attachEvent("scroll", t3);
      }
      function n2(e3) {
        document.body ? e3() : document.addEventListener ? document.addEventListener("DOMContentLoaded", function t3() {
          document.removeEventListener("DOMContentLoaded", t3), e3();
        }) : document.attachEvent("onreadystatechange", function t3() {
          (document.readyState == "interactive" || document.readyState == "complete") && (document.detachEvent("onreadystatechange", t3), e3());
        });
      }
      function r3(e3) {
        this.g = document.createElement("div"), this.g.setAttribute("aria-hidden", "true"), this.g.appendChild(document.createTextNode(e3)), this.h = document.createElement("span"), this.i = document.createElement("span"), this.m = document.createElement("span"), this.j = document.createElement("span"), this.l = -1, this.h.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.i.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.j.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.m.style.cssText = "display:inline-block;width:200%;height:200%;font-size:16px;max-width:none;", this.h.appendChild(this.m), this.i.appendChild(this.j), this.g.appendChild(this.h), this.g.appendChild(this.i);
      }
      function i(e3, t3) {
        e3.g.style.cssText = "max-width:none;min-width:20px;min-height:20px;display:inline-block;overflow:hidden;position:absolute;width:auto;margin:0;padding:0;top:-999px;white-space:nowrap;font-synthesis:none;font:" + t3 + ";";
      }
      function a2(e3) {
        var t3 = e3.g.offsetWidth, n3 = t3 + 100;
        return e3.j.style.width = n3 + "px", e3.i.scrollLeft = n3, e3.h.scrollLeft = e3.h.scrollWidth + 100, e3.l === t3 ? !1 : (e3.l = t3, !0);
      }
      function o(t3, n3) {
        function r4() {
          var e3 = i2;
          a2(e3) && e3.g.parentNode !== null && n3(e3.l);
        }
        var i2 = t3;
        e2(t3.h, r4), e2(t3.i, r4), a2(t3);
      }
      function s(e3, t3, n3) {
        t3 ||= {}, n3 ||= r2, this.family = e3, this.style = t3.style || "normal", this.weight = t3.weight || "normal", this.stretch = t3.stretch || "normal", this.context = n3;
      }
      var c = null, l = null, u = null, d = null;
      function f(e3) {
        return l === null && (p(e3) && /Apple/.test(r2.navigator.vendor) ? (e3 = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(r2.navigator.userAgent), l = !!e3 && 603 > parseInt(e3[1], 10)) : l = !1), l;
      }
      function p(e3) {
        return d === null && (d = !!e3.document.fonts), d;
      }
      function m(e3, t3) {
        var n3 = e3.style, r4 = e3.weight;
        if (u === null) {
          var i2 = document.createElement("div");
          try {
            i2.style.font = "condensed 100px sans-serif";
          } catch {
          }
          u = i2.style.font !== "";
        }
        return [n3, r4, u ? e3.stretch : "", "100px", t3].join(" ");
      }
      s.prototype.load = function(e3, t3) {
        var a3 = this, s2 = e3 || "BESbswy", l2 = 0, u2 = t3 || 3e3, d2 = (/* @__PURE__ */ new Date()).getTime();
        return new Promise(function(e4, t4) {
          if (p(a3.context) && !f(a3.context)) {
            var h = new Promise(function(e5, t5) {
              function n3() {
                (/* @__PURE__ */ new Date()).getTime() - d2 >= u2 ? t5(Error("" + u2 + "ms timeout exceeded")) : a3.context.document.fonts.load(m(a3, '"' + a3.family + '"'), s2).then(function(t6) {
                  1 <= t6.length ? e5() : setTimeout(n3, 25);
                }, t5);
              }
              n3();
            }), g = new Promise(function(e5, t5) {
              l2 = setTimeout(function() {
                t5(Error("" + u2 + "ms timeout exceeded"));
              }, u2);
            });
            Promise.race([g, h]).then(function() {
              clearTimeout(l2), e4(a3);
            }, t4);
          } else n2(function() {
            function n3() {
              var t5;
              (t5 = _ != -1 && v != -1 || _ != -1 && y2 != -1 || v != -1 && y2 != -1) && ((t5 = _ != v && _ != y2 && v != y2) || (c === null && (t5 = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(r2.navigator.userAgent), c = !!t5 && (536 > parseInt(t5[1], 10) || parseInt(t5[1], 10) === 536 && 11 >= parseInt(t5[2], 10))), t5 = c && (_ == b && v == b && y2 == b || _ == x && v == x && y2 == x || _ == S && v == S && y2 == S)), t5 = !t5), t5 && (C.parentNode !== null && C.parentNode.removeChild(C), clearTimeout(l2), e4(a3));
            }
            function f2() {
              if ((/* @__PURE__ */ new Date()).getTime() - d2 >= u2) C.parentNode !== null && C.parentNode.removeChild(C), t4(Error("" + u2 + "ms timeout exceeded"));
              else {
                var e5 = a3.context.document.hidden;
                (e5 === !0 || e5 === void 0) && (_ = p2.g.offsetWidth, v = h2.g.offsetWidth, y2 = g2.g.offsetWidth, n3()), l2 = setTimeout(f2, 50);
              }
            }
            var p2 = new r3(s2), h2 = new r3(s2), g2 = new r3(s2), _ = -1, v = -1, y2 = -1, b = -1, x = -1, S = -1, C = document.createElement("div");
            C.dir = "ltr", i(p2, m(a3, "sans-serif")), i(h2, m(a3, "serif")), i(g2, m(a3, "monospace")), C.appendChild(p2.g), C.appendChild(h2.g), C.appendChild(g2.g), a3.context.document.body.appendChild(C), b = p2.g.offsetWidth, x = h2.g.offsetWidth, S = g2.g.offsetWidth, f2(), o(p2, function(e5) {
              _ = e5, n3();
            }), i(p2, m(a3, '"' + a3.family + '",sans-serif')), o(h2, function(e5) {
              v = e5, n3();
            }), i(h2, m(a3, '"' + a3.family + '",serif')), o(g2, function(e5) {
              y2 = e5, n3();
            }), i(g2, m(a3, '"' + a3.family + '",monospace'));
          });
        });
      }, typeof t2 == "object" ? t2.exports = s : (r2.FontFaceObserver = s, r2.FontFaceObserver.prototype.load = s.prototype.load);
    })();
  } }), o_ = () => {
  }, s_ = r2 !== void 0, c_ = s_ && (n.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(n.userAgent)), l_ = s_ && typeof r2.requestIdleCallback == "function", u_ = l_ ? r2.requestIdleCallback : setTimeout, d_ = () => o_, f_ = () => !0, p_ = () => !1, m_ = /* @__PURE__ */ new Map(), h_ = /* @__PURE__ */ new Map(), g_ = /* @__PURE__ */ new Set(), __ = ":", v_ = s_ ? void 0 : /* @__PURE__ */ new Set(), y_ = "preload", b_ = Object.keys, x_ = "equals", S_ = y.createContext({}), C_ = y.createContext({}), w_ = [], T_ = "default", E_ = { Pending: "pending", Fulfilled: "fulfilled", Rejected: "rejected" }, D_ = class e {
    constructor(e2, t2) {
      this.resolver = e2, this.cacheHash = t2, t2 !== void 0 && lt2(t2, e2);
    }
    resolver;
    cacheHash;
    static is(t2) {
      return t2 instanceof e;
    }
    promiseState = E_.Pending;
    preloadPromise;
    value;
    reason;
    get status() {
      return this.preload(), this.state;
    }
    get state() {
      return this.promiseState;
    }
    then(e2, t2) {
      return this.promiseState === E_.Fulfilled ? Promise.resolve(this.value).then(e2, t2) : this.promiseState === E_.Rejected ? Promise.reject(this.reason).then(e2, t2) : this.readAsync().then(e2, t2);
    }
    preload() {
      if (this.promiseState !== E_.Pending) return;
      if (this.preloadPromise) return this.preloadPromise;
      this.cacheHash !== void 0 && v_ !== void 0 && v_.add(this.cacheHash);
      let e2 = (e3) => {
        this.promiseState = E_.Fulfilled, this.value = e3;
      }, t2 = (e3) => {
        this.promiseState = E_.Rejected, this.reason = e3;
      }, n2;
      try {
        n2 = this.cacheHash && m_.has(this.cacheHash) ? m_.get(this.cacheHash) : this.resolver();
      } catch (e3) {
        t2(e3);
        return;
      }
      if (!it2(n2)) {
        e2(n2);
        return;
      }
      let r3 = n2.then(e2, t2);
      return this.preloadPromise = r3, r3;
    }
    read = () => {
      if (this.promiseState === E_.Fulfilled) return this.value;
      throw this.promiseState === E_.Rejected ? this.reason : Error("Need to call preload() before read()");
    };
    async readAsync() {
      return this.readMaybeAsync();
    }
    readMaybeAsync() {
      let e2 = this.preload();
      return e2 ? e2.then(this.read) : this.read();
    }
    use() {
      let e2 = this.preload();
      if (e2) throw e2;
      return this.read();
    }
  }, O_ = -1, k_ = -2, A_ = -3, j_ = -4, M_ = -5, N_ = -6, P_ = -7, F_ = 2 ** 32 - 1, I_ = F_ - 1, L_ = class extends Error {
    constructor(e, t2, n2, r3) {
      super(e), this.name = "DevalueError", this.path = t2.join(""), this.value = n2, this.root = r3;
    }
  }, R_ = Object.getOwnPropertyNames(Object.prototype).sort().join("\0"), z_ = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/, B_ = typeof Uint8Array.fromBase64 == "function", V_ = typeof process == "object" && process.versions?.node !== void 0, H_ = B_ ? Yt2 : V_ ? Zt2 : $t2, U_ = B_ ? Xt2 : V_ ? Qt2 : en2, q2 = s_ ? r2 : { addEventListener: () => {
  }, removeEventListener: () => {
  }, dispatchEvent: () => !1, ResizeObserver: void 0, onpointerdown: !1, onpointermove: !1, onpointerup: !1, ontouchstart: !1, ontouchmove: !1, ontouchend: !1, onmousedown: !1, onmousemove: !1, onmouseup: !1, devicePixelRatio: 1, scrollX: 0, scrollY: 0, location: { hash: "", hostname: "", href: "", origin: "", pathname: "", search: "" }, document: { baseURI: "", cookie: "", referrer: null }, setTimeout: () => 0, clearTimeout: () => {
  }, setInterval: () => 0, clearInterval: () => {
  }, requestAnimationFrame: () => 0, cancelAnimationFrame: () => {
  }, requestIdleCallback: () => 0, getSelection: () => null, matchMedia: (e) => ({ matches: !1, media: e, onchange: () => {
  }, addEventListener: () => {
  }, removeEventListener: () => {
  }, addListener: () => {
  }, removeListener: () => {
  }, dispatchEvent: () => !1 }), innerHeight: 0, innerWidth: 0, SVGSVGElement: {}, open: function(e, t2, n2) {
  }, __framer_events: [] }, W_ = 2, G_ = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u, K_ = { QueryCache: 0, CollectionUtilsCache: 1 }, J_ = class {
    payload = ln2();
    isEmpty = !0;
    set(e, t2, n2) {
      this.payload[e].set(t2, n2), this.isEmpty = !1;
    }
    has(e, t2) {
      return this.payload[e].has(t2);
    }
    get(e, t2) {
      return this.payload[e].get(t2);
    }
    toString() {
      if (!this.isEmpty) try {
        return rn2(this.payload);
      } catch (e) {
        console.error("Failed to serialize handover data.", e);
        return;
      }
    }
    clear() {
      for (let e of Object.values(this.payload)) e.clear();
      this.isEmpty = !0;
    }
  }, Y_ = s_ ? void 0 : new J_(), X_ = K_.CollectionUtilsCache, Z_ = /* @__PURE__ */ new WeakMap(), Q_ = je(void 0), $_ = class {
    constructor(e, t2) {
      this.collectionId = t2, this.module = new D_(async () => {
        try {
          let t3 = await e();
          return V2(t3, "Couldn't find CollectionUtils"), t3;
        } catch (e2) {
          console.error(st2("Failed to import collection module.", e2));
          return;
        }
      });
    }
    collectionId;
    module;
    cacheMap = /* @__PURE__ */ new Map();
    callUtilsMethod(e, t2, n2) {
      let r3 = mn2(n2), i = hn2(e, this.collectionId, r3, t2);
      if (this.cacheMap.has(i)) {
        let e2 = this.cacheMap.get(i)?.readMaybeAsync();
        if (Y_ !== void 0) {
          if (it2(e2)) return e2.then((e3) => (Y_.set(X_, i, e3), e3));
          Y_.set(X_, i, e2);
        }
        return e2;
      }
      if (fn2(X_, i)) {
        let e2 = pn2(X_, i);
        return this.cacheMap.set(i, new D_(() => e2)), e2;
      }
      let a2 = this.module.readMaybeAsync(), o = it2(a2), s;
      try {
        s = o ? a2.then((r4) => r4?.[e]?.(t2, n2)) : a2?.[e]?.(t2, n2);
      } catch (e2) {
        console.error(st2("Failed to call CollectionUtils method.", e2)), s = void 0;
      }
      if (s === void 0) {
        Y_ !== void 0 && Y_.set(X_, i, s), this.cacheMap.set(i, s);
        return;
      }
      let c = new D_(async () => {
        try {
          let e2 = it2(s) ? await s : s;
          return Y_ !== void 0 && Y_.set(X_, i, e2), e2;
        } catch (e2) {
          console.error(st2("Failed to call CollectionUtils method.", e2));
          return;
        }
      });
      return this.cacheMap.set(i, c), c.readMaybeAsync();
    }
    getSlugByRecordId(e, t2) {
      return this.callUtilsMethod("getSlugByRecordId", e, t2);
    }
    getRecordIdBySlug(e, t2) {
      return this.callUtilsMethod("getRecordIdBySlug", e, t2);
    }
    getContentLocaleIdByRecordId(e, t2) {
      return this.callUtilsMethod("getContentLocaleIdByRecordId", e, t2);
    }
  }, ev = /Mac/u, tv = /iPhone|iPod|iPad/iu, nv = /MacIntel/iu, rv = /Edg\//u, iv = /Chrome/u, av = /Google Inc/u, ov = /Safari/u, sv = /Apple Computer/u, cv = /Firefox\/\d+\.\d+$/u, lv = /Version\/([\d.]+)/u, uv = /FramerX/u, dv = /tablet|iPad|Nexus 9/iu, fv = /mobi/iu, pv = 1e3 / 60, mv = 1e3 / 25, hv = 500, gv = { background: 0, "user-visible": 1, "user-blocking": 2 }, _v = Promise.resolve(), vv = 100, yv = (e) => {
    R.read(e, !1, !0);
  }, bv = Vn2(yv), xv = "framer_variant", Sv = RegExp(":([a-z]\\w*)", "gi"), Cv = async () => {
  }, wv = { contentLocale: null, activeLocale: null, locales: [], setLocale: Cv }, Tv = (() => {
    let e = y.createContext(wv);
    return e.displayName = "LocaleInfoContext", e;
  })(), Ev = (() => {
    let e = y.createContext("ltr");
    return e.displayName = "LayoutDirectionContext", e;
  })(), Dv = !c_, Ov = !1, kv = y.createContext({ global: void 0, routes: {} }), Av = 10, jv = 1e4, Mv = (e) => "--view-transition-".concat(e), Nv = { makeKeyframe: (e, t2, n2) => {
    let r3 = 0;
    return (n2 === "exit" && e.angularDirection === "clockwise" && t2 === "start" || n2 === "exit" && e.angularDirection === "counter-clockwise" && t2 === "end" || n2 === "enter" && e.angularDirection === "counter-clockwise" && t2 === "start" || n2 === "enter" && e.angularDirection === "clockwise" && t2 === "end") && (r3 = e.sweepAngle / 360 * 100), "".concat(Mv("conic-offset"), ": ").concat(r3, "%;");
  }, makeStyles: (e, t2) => {
    let n2 = "var(".concat(Mv("conic-offset"), ")"), r3 = t2 === "exit" && e.angularDirection === "clockwise" || t2 === "enter" && e.angularDirection === "counter-clockwise", i = r3 ? "transparent" : "black", a2 = r3 ? "black" : "transparent", o = "conic-gradient(from ";
    return o += "".concat(e.angle, "deg at ").concat(e.x, " ").concat(e.y, ", "), o += "".concat(i, " 0%, ").concat(i, " ").concat(n2, ", "), o += "".concat(a2, " ").concat(n2, ", ").concat(a2, " 100%)"), "mask-image: ".concat(o, "; -webkit-mask-image: ").concat(o, ";");
  }, makePropertyRules: () => "\n        @property ".concat(Mv("conic-offset"), " {\n            syntax: '<percentage>';\n            initial-value: 0%;\n            inherits: false;\n        }\n    ") }, Pv = { circle: { makeKeyframe: (e, t2) => "".concat(Mv("circle-progress"), ": ").concat(t2 === "start" ? 0 : 1, ";"), makeStyles: (e) => {
    let t2 = "calc(100% * ".concat("var(".concat(Mv("circle-progress"), ")"), ")"), n2 = "radial-gradient(circle ".concat(dr2(e), "px at ").concat(e.x, " ").concat(e.y, ", black ").concat(t2, ", transparent ").concat(t2, ")");
    return "mask-image: ".concat(n2, "; -webkit-mask-image: ").concat(n2, ";");
  }, makePropertyRules: () => "\n        @property ".concat(Mv("circle-progress"), " {\n            syntax: '<number>';\n            initial-value: 0;\n            inherits: false;\n        }\n    ") }, conic: Nv, inset: { makeKeyframe: (e, t2) => t2 === "start" ? "clip-path: inset(".concat(e.y, " ").concat(ur2(e.x), " ").concat(ur2(e.y), " ").concat(e.x, " round ").concat(e.round, "px);") : "clip-path: inset(0 round 0);" }, blinds: { makeKeyframe: (e, t2, n2) => {
    let [, r3] = cr2(e.width), i = "0".concat(r3);
    return (t2 === "start" && n2 === "exit" || t2 === "end" && n2 === "enter") && (i = e.width), "".concat(Mv("blinds-width"), ": ").concat(i, ";");
  }, makeStyles: (e, t2) => {
    let n2 = "var(".concat(Mv("blinds-width"), ")"), r3 = t2 === "exit" ? "transparent" : "black", i = t2 === "exit" ? "black" : "transparent", a2 = "repeating-linear-gradient(";
    return a2 += e.angle + 90 + "deg, ", a2 += "".concat(r3, " 0px, ").concat(r3, " ").concat(n2, ", "), a2 += "".concat(i, " ").concat(n2, ", ").concat(i, " ").concat(e.width, ")"), "mask-image: ".concat(a2, "; -webkit-mask-image: ").concat(a2, ";");
  }, makePropertyRules: () => "\n            @property ".concat(Mv("blinds-width"), " {\n                syntax: '<length-percentage>';\n                initial-value: 0px;\n                inherits: false;\n            }\n        ") }, wipe: { makeKeyframe: (e, t2, n2) => {
    let r3 = +(t2 === "start" && n2 === "exit" || t2 === "end" && n2 === "enter");
    return "".concat(Mv("wipe-offset"), ": ").concat(r3, ";");
  }, makeStyles: (e, t2) => {
    let n2 = "var(".concat(Mv("wipe-offset"), ")"), r3 = t2 === "exit" ? "transparent" : "black", i = t2 === "exit" ? "black" : "transparent", a2 = "linear-gradient(";
    return a2 += e.angle + 90 + "deg, ", a2 += "".concat(r3, " calc(calc(0% - ").concat(e.width, ") + calc(calc(100% + ").concat(e.width, ") * ").concat(n2, ")), "), a2 += "".concat(i, " calc(calc(100% + ").concat(e.width, ") * ").concat(n2, "))"), "mask-image: ".concat(a2, "; -webkit-mask-image: ").concat(a2, ";");
  }, makePropertyRules: () => "\n            @property ".concat(Mv("wipe-offset"), " {\n                syntax: '<number>';\n                initial-value: 0;\n                inherits: false;\n            }\n        ") } }, Fv = { opacity: 1, x: "0px", y: "0px", scale: 1, rotate: 0, rotateX: 0, rotateY: 0, mask: void 0 }, Iv = "view-transition-styles", Lv = { x: "0px", y: "0px", scale: 1, opacity: 1, rotate3d: !1, rotate: 0, rotateX: 0, rotateY: 0, mask: void 0, transition: { type: "tween", delay: 0, duration: 0.2, ease: [0.27, 0, 0.51, 1], stiffness: 400, damping: 30, mass: 1 } }, Rv = () => {
  }, Bv = () => {
    let e = document.title;
    if (e) {
      if (document.ariaNotify) {
        document.ariaNotify(e, { priority: "high" });
        return;
      }
      zv || (zv = document.createElement("div"), zv.setAttribute("aria-live", "assertive"), zv.setAttribute("aria-atomic", "true"), zv.style.position = "absolute", zv.style.transform = "scale(0)", document.body.append(zv)), setTimeout(() => {
        zv.textContent = e;
      }, 60);
    }
  }, Hv = s_ && typeof r2.navigation?.back == "function" && !(() => {
    if (n === void 0) return !1;
    let e = n.userAgent, t2 = e.indexOf("Chrome/"), n2 = +e.slice(t2 + 7, e.indexOf(".", t2));
    return n2 > 101 && n2 < 128;
  })() && !En2(), Uv = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu, Wv = y.createContext(null), Gv = (() => {
    let e = je("preview");
    return e.displayName = "RenderTargetEnvironmentContext", e;
  })(), Kv = typeof document < "u" ? Ye : Ge, qv = /* @__PURE__ */ new Set(), Jv = (() => {
    let e = je({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {
    } });
    return e.displayName = "URLSearchParamsContext", e;
  })(), Yv = 46, Xv = 47, Zv = (e, t2) => e.charCodeAt(t2), Qv = (e, t2) => e.lastIndexOf(t2), $v = (e, t2, n2) => e.slice(t2, n2), ey = !1, ty = "/", ny = (e) => e === Xv, ry = /* @__PURE__ */ new Set(["/404.html", "/404", "/404/"]), iy = "__f_replay", ay = "mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset".split("."), oy = (e) => {
    e.target?.closest?.("#main") && (fi2(e) || (e.stopPropagation(), performance.mark("framer-react-event-handling-prevented")));
  }, sy = !1, wy = [hi2], Cy = [hi2], Sy = [hi2], xy = [hi2], by = [hi2], yy = [hi2], vy = [hi2], _y = [hi2], gy = [hi2], hy = [hi2], my = [hi2], py = [hi2], fy = [hi2], dy = [hi2], uy = [hi2], ly = [hi2], cy = [hi2], Ey = class {
    constructor() {
      be(Ty, 5, this), Se2(this, "render", { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() }), Se2(this, "mutationEffects", { measure: () => this.measureMutationEffects() }), Se2(this, "useInsertionEffects", { markStart: () => this.markUseInsertionEffectsStart(), markRouterStart: () => this.markUseInsertionEffectRouterStart(), markEnd: () => this.markUseInsertionEffectsEnd() }), Se2(this, "useLayoutEffects", { markStart: () => this.markUseLayoutEffectsStart(), markRouterStart: () => this.markRouterUseLayoutEffectStart(), markEnd: () => this.markUseLayoutEffectsEnd() }), Se2(this, "useEffects", { markStart: () => this.markUseEffectsStart(), markRouterStart: () => this.markUseEffectsRouterStart(), markEnd: () => this.markUseEffectsEnd(), markAreSynchronous: () => this.markUseEffectsAreSynchronous() }), Se2(this, "browserRendering", { hasStarted: !1, requestAnimationFrame: { markStart: () => this.markRafStart(), markEnd: () => this.markRafEnd() }, layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() } }), Se2(this, "unattributedHydrationOverhead", { measure: () => this.measureUnattributedHydrationOverhead() });
    }
    markRenderStart() {
      performance.mark("framer-hydration-start");
    }
    markRenderEnd() {
      performance.mark("framer-hydration-render-end"), gi2("framer-hydration-render", "framer-hydration-start", "framer-hydration-render-end");
    }
    markUseInsertionEffectsStart() {
      performance.mark("framer-hydration-insertion-effects-start");
    }
    markUseInsertionEffectRouterStart() {
      performance.mark("framer-hydration-router-insertion-effect");
    }
    markUseInsertionEffectsEnd() {
      performance.mark("framer-hydration-insertion-effects-end"), gi2("framer-hydration-insertion-effects", "framer-hydration-insertion-effects-start", "framer-hydration-insertion-effects-end");
    }
    markUseLayoutEffectsStart() {
      performance.mark("framer-hydration-layout-effects-start");
    }
    markRouterUseLayoutEffectStart() {
      performance.mark("framer-hydration-router-layout-effect");
    }
    markUseLayoutEffectsEnd() {
      performance.mark("framer-hydration-layout-effects-end"), gi2("framer-hydration-layout-effects", "framer-hydration-layout-effects-start", "framer-hydration-layout-effects-end");
    }
    markUseEffectsStart() {
      performance.mark("framer-hydration-effects-start");
    }
    markUseEffectsRouterStart() {
      performance.mark("framer-hydration-router-effect");
    }
    markUseEffectsAreSynchronous() {
      performance.mark("framer-hydration-effects-sync");
    }
    markUseEffectsEnd() {
      performance.mark("framer-hydration-effects-end"), gi2("framer-hydration-effects", performance.getEntriesByName("framer-hydration-first-paint")[0]?.name ?? performance.getEntriesByName("framer-hydration-effects-start")[0]?.name, "framer-hydration-effects-end");
    }
    markRafStart() {
      this.browserRendering.hasStarted = !0, performance.mark("framer-hydration-browser-render-start");
    }
    markRafEnd() {
      performance.mark("framer-hydration-browser-raf-end"), gi2("framer-hydration-raf", "framer-hydration-browser-render-start", "framer-hydration-browser-raf-end");
    }
    markLayoutStylePaintEnd() {
      performance.mark("framer-hydration-first-paint"), gi2("framer-hydration-time-to-first-paint", "framer-hydration-start", "framer-hydration-first-paint"), gi2("framer-hydration-browser-render", "framer-hydration-browser-raf-end", "framer-hydration-first-paint");
    }
    measureMutationEffects() {
      gi2("framer-hydration-commit", "framer-hydration-layout-effects-end", "framer-hydration-effects-start");
    }
    measureUnattributedHydrationOverhead() {
      gi2("framer-hydration-uho", performance.getEntriesByName("framer-hydration-effects-end")[0]?.name ?? performance.getEntriesByName("framer-hydration-layout-effects-end")[0]?.name, "framer-hydration-browser-render-start");
    }
  }, Ty = he(null), xe(Ty, 1, "markRenderStart", wy, Ey), xe(Ty, 1, "markRenderEnd", Cy, Ey), xe(Ty, 1, "markUseInsertionEffectsStart", Sy, Ey), xe(Ty, 1, "markUseInsertionEffectRouterStart", xy, Ey), xe(Ty, 1, "markUseInsertionEffectsEnd", by, Ey), xe(Ty, 1, "markUseLayoutEffectsStart", yy, Ey), xe(Ty, 1, "markRouterUseLayoutEffectStart", vy, Ey), xe(Ty, 1, "markUseLayoutEffectsEnd", _y, Ey), xe(Ty, 1, "markUseEffectsStart", gy, Ey), xe(Ty, 1, "markUseEffectsRouterStart", hy, Ey), xe(Ty, 1, "markUseEffectsAreSynchronous", my, Ey), xe(Ty, 1, "markUseEffectsEnd", py, Ey), xe(Ty, 1, "markRafStart", fy, Ey), xe(Ty, 1, "markRafEnd", dy, Ey), xe(Ty, 1, "markLayoutStylePaintEnd", uy, Ey), xe(Ty, 1, "measureMutationEffects", ly, Ey), xe(Ty, 1, "measureUnattributedHydrationOverhead", cy, Ey), ye(Ty, Ey), Oy = !1, ky = { Start: xi2, End: Si2 }, Ay = class extends Error {
  }, jy = class extends Ce {
    constructor(e) {
      super(e), this.state = { error: void 0, routerRenderKey: e.routerRenderKey };
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t2) {
      if (e.routerRenderKey !== t2.routerRenderKey) {
        let n2 = { routerRenderKey: e.routerRenderKey };
        return t2.error && (n2.error = void 0), n2;
      }
      return null;
    }
    render() {
      if (this.state.error === void 0) return this.props.children;
      if (!(this.state.error instanceof Ay)) throw this.state.error;
      let { notFoundPage: e, defaultPageStyle: t2 } = this.props;
      if (!e) throw this.state.error;
      return Ci2(e, t2);
    }
  }, My = Object.freeze([]), Py = /* @__PURE__ */ new Set(), Fy = class {
    observers = /* @__PURE__ */ new Set();
    transactions = {};
    add(e) {
      this.observers.add(e);
      let t2 = !1;
      return () => {
        t2 || (t2 = !0, this.remove(e));
      };
    }
    remove(e) {
      this.observers.delete(e);
    }
    notify(e, t2) {
      if (t2) {
        let n2 = this.transactions[t2] || e;
        n2.value = e.value, this.transactions[t2] = n2;
      } else this.callObservers(e);
    }
    finishTransaction(e) {
      let t2 = this.transactions[e];
      return delete this.transactions[e], this.callObservers(t2, e);
    }
    callObservers(e, t2) {
      let n2 = [];
      return new Set(this.observers).forEach((r3) => {
        typeof r3 == "function" ? r3(e, t2) : (r3.update(e, t2), n2.push(r3.finish));
      }), n2;
    }
  }, Iy = (() => {
    function e(e2) {
      return Ui2("Animatable()", "2.0.0", "the new animation API (https://www.framer.com/api/animation/)"), Wi2(e2) ? e2 : new zy(e2);
    }
    return e.transaction = (e2) => {
      let t2 = Math.random(), n2 = /* @__PURE__ */ new Set();
      e2((e3, r4) => {
        e3.set(r4, t2), n2.add(e3);
      }, t2);
      let r3 = [];
      n2.forEach((e3) => {
        r3.push(...e3.finishTransaction(t2));
      }), r3.forEach((e3) => {
        e3(t2);
      });
    }, e.getNumber = (t2, n2 = 0) => e.get(t2, n2), e.get = (e2, t2) => e2 == null ? t2 : Wi2(e2) ? e2.get() : e2, e.objectToValues = (e2) => {
      if (!e2) return e2;
      let t2 = {};
      for (let n2 in e2) {
        let r3 = e2[n2];
        Wi2(r3) ? t2[n2] = r3.get() : t2[n2] = r3;
      }
      return t2;
    }, e;
  })(), Ly = "onUpdate", Ry = "finishTransaction", zy = class {
    constructor(e) {
      this.value = e;
    }
    value;
    observers = new Fy();
    static interpolationFor(e, t2) {
      if (Wi2(e)) return Gi2(e, t2);
    }
    get() {
      return this.value;
    }
    set(e, t2) {
      let n2 = this.value;
      Wi2(e) && (e = e.get()), this.value = e;
      let r3 = { value: e, oldValue: n2 };
      this.observers.notify(r3, t2);
    }
    finishTransaction(e) {
      return this.observers.finishTransaction(e);
    }
    onUpdate(e) {
      return this.observers.add(e);
    }
  }, ((e) => {
    e.isQuadrilateralPoints = (e2) => e2?.length === 4, e.add = (...e2) => e2.reduce((e3, t3) => ({ x: e3.x + t3.x, y: e3.y + t3.y }), { x: 0, y: 0 }), e.subtract = (e2, t3) => ({ x: e2.x - t3.x, y: e2.y - t3.y }), e.multiply = (e2, t3) => ({ x: e2.x * t3, y: e2.y * t3 }), e.divide = (e2, t3) => ({ x: e2.x / t3, y: e2.y / t3 }), e.absolute = (e2) => ({ x: Math.abs(e2.x), y: Math.abs(e2.y) }), e.reverse = (e2) => ({ x: e2.x * -1, y: e2.y * -1 }), e.pixelAligned = (e2, t3 = { x: 0, y: 0 }) => ({ x: qi2(e2.x, t3.x), y: qi2(e2.y, t3.y) }), e.distance = (e2, t3) => {
      let n3 = Math.abs(e2.x - t3.x), r4 = Math.abs(e2.y - t3.y);
      return Math.sqrt(n3 * n3 + r4 * r4);
    }, e.angle = (e2, t3) => Math.atan2(t3.y - e2.y, t3.x - e2.x) * 180 / Math.PI - 90, e.angleFromX = (e2, t3) => Math.atan2(t3.y - e2.y, t3.x - e2.x) * 180 / Math.PI, e.isEqual = (e2, t3) => e2.x === t3.x && e2.y === t3.y, e.rotationNormalizer = () => {
      let e2;
      return (t3) => {
        typeof e2 != "number" && (e2 = t3);
        let n3 = e2 - t3, r4 = Math.abs(n3) + 180, i = Math.floor(r4 / 360);
        return n3 < 180 && (t3 -= i * 360), n3 > 180 && (t3 += i * 360), e2 = t3, t3;
      };
    };
    function t2(e2, t3) {
      return { x: (e2.x + t3.x) / 2, y: (e2.y + t3.y) / 2 };
    }
    e.center = t2;
    function n2(e2) {
      let t3 = 0, n3 = 0;
      return e2.forEach((e3) => {
        t3 += e3.x, n3 += e3.y;
      }), { x: t3 / e2.length, y: n3 / e2.length };
    }
    e.centroid = n2;
    function r3(t3) {
      let n3 = e.centroid(t3), r4 = /* @__PURE__ */ new Map();
      for (let e2 = 0; e2 < t3.length; e2++) {
        let i = t3[e2];
        i && r4.set(i, Math.atan2(i.y - n3.y, i.x - n3.x));
      }
      return t3.sort((e2, t4) => (r4.get(e2) ?? 0) - (r4.get(t4) ?? 0));
    }
    e.sortClockwise = r3;
  })(Yi2 ||= {}), By = { aliceblue: "f0f8ff", antiquewhite: "faebd7", aqua: "0ff", aquamarine: "7fffd4", azure: "f0ffff", beige: "f5f5dc", bisque: "ffe4c4", black: "000", blanchedalmond: "ffebcd", blue: "00f", blueviolet: "8a2be2", brown: "a52a2a", burlywood: "deb887", burntsienna: "ea7e5d", cadetblue: "5f9ea0", chartreuse: "7fff00", chocolate: "d2691e", coral: "ff7f50", cornflowerblue: "6495ed", cornsilk: "fff8dc", crimson: "dc143c", cyan: "0ff", darkblue: "00008b", darkcyan: "008b8b", darkgoldenrod: "b8860b", darkgray: "a9a9a9", darkgreen: "006400", darkgrey: "a9a9a9", darkkhaki: "bdb76b", darkmagenta: "8b008b", darkolivegreen: "556b2f", darkorange: "ff8c00", darkorchid: "9932cc", darkred: "8b0000", darksalmon: "e9967a", darkseagreen: "8fbc8f", darkslateblue: "483d8b", darkslategray: "2f4f4f", darkslategrey: "2f4f4f", darkturquoise: "00ced1", darkviolet: "9400d3", deeppink: "ff1493", deepskyblue: "00bfff", dimgray: "696969", dimgrey: "696969", dodgerblue: "1e90ff", firebrick: "b22222", floralwhite: "fffaf0", forestgreen: "228b22", fuchsia: "f0f", gainsboro: "dcdcdc", ghostwhite: "f8f8ff", gold: "ffd700", goldenrod: "daa520", gray: "808080", green: "008000", greenyellow: "adff2f", grey: "808080", honeydew: "f0fff0", hotpink: "ff69b4", indianred: "cd5c5c", indigo: "4b0082", ivory: "fffff0", khaki: "f0e68c", lavender: "e6e6fa", lavenderblush: "fff0f5", lawngreen: "7cfc00", lemonchiffon: "fffacd", lightblue: "add8e6", lightcoral: "f08080", lightcyan: "e0ffff", lightgoldenrodyellow: "fafad2", lightgray: "d3d3d3", lightgreen: "90ee90", lightgrey: "d3d3d3", lightpink: "ffb6c1", lightsalmon: "ffa07a", lightseagreen: "20b2aa", lightskyblue: "87cefa", lightslategray: "789", lightslategrey: "789", lightsteelblue: "b0c4de", lightyellow: "ffffe0", lime: "0f0", limegreen: "32cd32", linen: "faf0e6", magenta: "f0f", maroon: "800000", mediumaquamarine: "66cdaa", mediumblue: "0000cd", mediumorchid: "ba55d3", mediumpurple: "9370db", mediumseagreen: "3cb371", mediumslateblue: "7b68ee", mediumspringgreen: "00fa9a", mediumturquoise: "48d1cc", mediumvioletred: "c71585", midnightblue: "191970", mintcream: "f5fffa", mistyrose: "ffe4e1", moccasin: "ffe4b5", navajowhite: "ffdead", navy: "000080", oldlace: "fdf5e6", olive: "808000", olivedrab: "6b8e23", orange: "ffa500", orangered: "ff4500", orchid: "da70d6", palegoldenrod: "eee8aa", palegreen: "98fb98", paleturquoise: "afeeee", palevioletred: "db7093", papayawhip: "ffefd5", peachpuff: "ffdab9", peru: "cd853f", pink: "ffc0cb", plum: "dda0dd", powderblue: "b0e0e6", purple: "800080", rebeccapurple: "663399", red: "f00", rosybrown: "bc8f8f", royalblue: "4169e1", saddlebrown: "8b4513", salmon: "fa8072", sandybrown: "f4a460", seagreen: "2e8b57", seashell: "fff5ee", sienna: "a0522d", silver: "c0c0c0", skyblue: "87ceeb", slateblue: "6a5acd", slategray: "708090", slategrey: "708090", snow: "fffafa", springgreen: "00ff7f", steelblue: "4682b4", tan: "d2b48c", teal: "008080", thistle: "d8bfd8", tomato: "ff6347", turquoise: "40e0d0", violet: "ee82ee", wheat: "f5deb3", white: "fff", whitesmoke: "f5f5f5", yellow: "ff0", yellowgreen: "9acd32" }, Vy = class e {
    constructor() {
      this.hex = "#000000", this.rgb_r = 0, this.rgb_g = 0, this.rgb_b = 0, this.xyz_x = 0, this.xyz_y = 0, this.xyz_z = 0, this.luv_l = 0, this.luv_u = 0, this.luv_v = 0, this.lch_l = 0, this.lch_c = 0, this.lch_h = 0, this.hsluv_h = 0, this.hsluv_s = 0, this.hsluv_l = 0, this.hpluv_h = 0, this.hpluv_p = 0, this.hpluv_l = 0, this.r0s = 0, this.r0i = 0, this.r1s = 0, this.r1i = 0, this.g0s = 0, this.g0i = 0, this.g1s = 0, this.g1i = 0, this.b0s = 0, this.b0i = 0, this.b1s = 0, this.b1i = 0;
    }
    static fromLinear(e2) {
      return e2 <= 31308e-7 ? 12.92 * e2 : 1.055 * e2 ** (1 / 2.4) - 0.055;
    }
    static toLinear(e2) {
      return e2 > 0.04045 ? ((e2 + 0.055) / 1.055) ** 2.4 : e2 / 12.92;
    }
    static yToL(t2) {
      return t2 <= e.epsilon ? t2 / e.refY * e.kappa : 116 * (t2 / e.refY) ** (1 / 3) - 16;
    }
    static lToY(t2) {
      return t2 <= 8 ? e.refY * t2 / e.kappa : e.refY * ((t2 + 16) / 116) ** 3;
    }
    static rgbChannelToHex(t2) {
      let n2 = Math.round(t2 * 255), r3 = n2 % 16, i = (n2 - r3) / 16 | 0;
      return e.hexChars.charAt(i) + e.hexChars.charAt(r3);
    }
    static hexToRgbChannel(t2, n2) {
      let r3 = e.hexChars.indexOf(t2.charAt(n2)), i = e.hexChars.indexOf(t2.charAt(n2 + 1));
      return (r3 * 16 + i) / 255;
    }
    static distanceFromOriginAngle(e2, t2, n2) {
      let r3 = t2 / (Math.sin(n2) - e2 * Math.cos(n2));
      return r3 < 0 ? 1 / 0 : r3;
    }
    static distanceFromOrigin(e2, t2) {
      return Math.abs(t2) / Math.sqrt(e2 ** 2 + 1);
    }
    static min6(e2, t2, n2, r3, i, a2) {
      return Math.min(e2, Math.min(t2, Math.min(n2, Math.min(r3, Math.min(i, a2)))));
    }
    rgbToHex() {
      this.hex = "#", this.hex += e.rgbChannelToHex(this.rgb_r), this.hex += e.rgbChannelToHex(this.rgb_g), this.hex += e.rgbChannelToHex(this.rgb_b);
    }
    hexToRgb() {
      this.hex = this.hex.toLowerCase(), this.rgb_r = e.hexToRgbChannel(this.hex, 1), this.rgb_g = e.hexToRgbChannel(this.hex, 3), this.rgb_b = e.hexToRgbChannel(this.hex, 5);
    }
    xyzToRgb() {
      this.rgb_r = e.fromLinear(e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z), this.rgb_g = e.fromLinear(e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z), this.rgb_b = e.fromLinear(e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z);
    }
    rgbToXyz() {
      let t2 = e.toLinear(this.rgb_r), n2 = e.toLinear(this.rgb_g), r3 = e.toLinear(this.rgb_b);
      this.xyz_x = 0.41239079926595 * t2 + 0.35758433938387 * n2 + 0.18048078840183 * r3, this.xyz_y = 0.21263900587151 * t2 + 0.71516867876775 * n2 + 0.072192315360733 * r3, this.xyz_z = 0.019330818715591 * t2 + 0.11919477979462 * n2 + 0.95053215224966 * r3;
    }
    xyzToLuv() {
      let t2 = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z, n2 = 4 * this.xyz_x, r3 = 9 * this.xyz_y;
      t2 === 0 ? (n2 = NaN, r3 = NaN) : (n2 /= t2, r3 /= t2), this.luv_l = e.yToL(this.xyz_y), this.luv_l === 0 ? (this.luv_u = 0, this.luv_v = 0) : (this.luv_u = 13 * this.luv_l * (n2 - e.refU), this.luv_v = 13 * this.luv_l * (r3 - e.refV));
    }
    luvToXyz() {
      if (this.luv_l === 0) {
        this.xyz_x = 0, this.xyz_y = 0, this.xyz_z = 0;
        return;
      }
      let t2 = this.luv_u / (13 * this.luv_l) + e.refU, n2 = this.luv_v / (13 * this.luv_l) + e.refV;
      this.xyz_y = e.lToY(this.luv_l), this.xyz_x = 0 - 9 * this.xyz_y * t2 / ((t2 - 4) * n2 - t2 * n2), this.xyz_z = (9 * this.xyz_y - 15 * n2 * this.xyz_y - n2 * this.xyz_x) / (3 * n2);
    }
    luvToLch() {
      if (this.lch_l = this.luv_l, this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v), this.lch_c < 1e-8) this.lch_h = 0;
      else {
        let e2 = Math.atan2(this.luv_v, this.luv_u);
        this.lch_h = e2 * 180 / Math.PI, this.lch_h < 0 && (this.lch_h = 360 + this.lch_h);
      }
    }
    lchToLuv() {
      let e2 = this.lch_h / 180 * Math.PI;
      this.luv_l = this.lch_l, this.luv_u = Math.cos(e2) * this.lch_c, this.luv_v = Math.sin(e2) * this.lch_c;
    }
    calculateBoundingLines(t2) {
      let n2 = (t2 + 16) ** 3 / 1560896, r3 = n2 > e.epsilon ? n2 : t2 / e.kappa, i = r3 * (284517 * e.m_r0 - 94839 * e.m_r2), a2 = r3 * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0), o = r3 * (632260 * e.m_r2 - 126452 * e.m_r1), s = r3 * (284517 * e.m_g0 - 94839 * e.m_g2), c = r3 * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0), l = r3 * (632260 * e.m_g2 - 126452 * e.m_g1), u = r3 * (284517 * e.m_b0 - 94839 * e.m_b2), d = r3 * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0), f = r3 * (632260 * e.m_b2 - 126452 * e.m_b1);
      this.r0s = i / o, this.r0i = a2 * t2 / o, this.r1s = i / (o + 126452), this.r1i = (a2 - 769860) * t2 / (o + 126452), this.g0s = s / l, this.g0i = c * t2 / l, this.g1s = s / (l + 126452), this.g1i = (c - 769860) * t2 / (l + 126452), this.b0s = u / f, this.b0i = d * t2 / f, this.b1s = u / (f + 126452), this.b1i = (d - 769860) * t2 / (f + 126452);
    }
    calcMaxChromaHpluv() {
      let t2 = e.distanceFromOrigin(this.r0s, this.r0i), n2 = e.distanceFromOrigin(this.r1s, this.r1i), r3 = e.distanceFromOrigin(this.g0s, this.g0i), i = e.distanceFromOrigin(this.g1s, this.g1i), a2 = e.distanceFromOrigin(this.b0s, this.b0i), o = e.distanceFromOrigin(this.b1s, this.b1i);
      return e.min6(t2, n2, r3, i, a2, o);
    }
    calcMaxChromaHsluv(t2) {
      let n2 = t2 / 360 * Math.PI * 2, r3 = e.distanceFromOriginAngle(this.r0s, this.r0i, n2), i = e.distanceFromOriginAngle(this.r1s, this.r1i, n2), a2 = e.distanceFromOriginAngle(this.g0s, this.g0i, n2), o = e.distanceFromOriginAngle(this.g1s, this.g1i, n2), s = e.distanceFromOriginAngle(this.b0s, this.b0i, n2), c = e.distanceFromOriginAngle(this.b1s, this.b1i, n2);
      return e.min6(r3, i, a2, o, s, c);
    }
    hsluvToLch() {
      if (this.hsluv_l > 99.9999999) this.lch_l = 100, this.lch_c = 0;
      else if (this.hsluv_l < 1e-8) this.lch_l = 0, this.lch_c = 0;
      else {
        this.lch_l = this.hsluv_l, this.calculateBoundingLines(this.hsluv_l);
        let e2 = this.calcMaxChromaHsluv(this.hsluv_h);
        this.lch_c = e2 / 100 * this.hsluv_s;
      }
      this.lch_h = this.hsluv_h;
    }
    lchToHsluv() {
      if (this.lch_l > 99.9999999) this.hsluv_s = 0, this.hsluv_l = 100;
      else if (this.lch_l < 1e-8) this.hsluv_s = 0, this.hsluv_l = 0;
      else {
        this.calculateBoundingLines(this.lch_l);
        let e2 = this.calcMaxChromaHsluv(this.lch_h);
        this.hsluv_s = this.lch_c / e2 * 100, this.hsluv_l = this.lch_l;
      }
      this.hsluv_h = this.lch_h;
    }
    hpluvToLch() {
      if (this.hpluv_l > 99.9999999) this.lch_l = 100, this.lch_c = 0;
      else if (this.hpluv_l < 1e-8) this.lch_l = 0, this.lch_c = 0;
      else {
        this.lch_l = this.hpluv_l, this.calculateBoundingLines(this.hpluv_l);
        let e2 = this.calcMaxChromaHpluv();
        this.lch_c = e2 / 100 * this.hpluv_p;
      }
      this.lch_h = this.hpluv_h;
    }
    lchToHpluv() {
      if (this.lch_l > 99.9999999) this.hpluv_p = 0, this.hpluv_l = 100;
      else if (this.lch_l < 1e-8) this.hpluv_p = 0, this.hpluv_l = 0;
      else {
        this.calculateBoundingLines(this.lch_l);
        let e2 = this.calcMaxChromaHpluv();
        this.hpluv_p = this.lch_c / e2 * 100, this.hpluv_l = this.lch_l;
      }
      this.hpluv_h = this.lch_h;
    }
    hsluvToRgb() {
      this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb();
    }
    hpluvToRgb() {
      this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb();
    }
    hsluvToHex() {
      this.hsluvToRgb(), this.rgbToHex();
    }
    hpluvToHex() {
      this.hpluvToRgb(), this.rgbToHex();
    }
    rgbToHsluv() {
      this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv();
    }
    rgbToHpluv() {
      this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv();
    }
    hexToHsluv() {
      this.hexToRgb(), this.rgbToHsluv();
    }
    hexToHpluv() {
      this.hexToRgb(), this.rgbToHpluv();
    }
  }, Vy.hexChars = "0123456789abcdef", Vy.refY = 1, Vy.refU = 0.19783000664283, Vy.refV = 0.46831999493879, Vy.kappa = 903.2962962, Vy.epsilon = 0.0088564516, Vy.m_r0 = 3.240969941904521, Vy.m_r1 = -1.537383177570093, Vy.m_r2 = -0.498610760293, Vy.m_g0 = -0.96924363628087, Vy.m_g1 = 1.87596750150772, Vy.m_g2 = 0.041555057407175, Vy.m_b0 = 0.055630079696993, Vy.m_b1 = -0.20397695888897, Vy.m_b2 = 1.056971514242878, Hy = new Vy(), Uy = { rgb: RegExp("rgb[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), rgba: RegExp("rgba[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), hsl: RegExp("hsl[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), hsla: RegExp("hsla[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), hsv: RegExp("hsv[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), hsva: RegExp("hsva[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?"), hex3: /^([\da-f])([\da-f])([\da-f])$/iu, hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu, hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu, hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu }, Wy = /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u, Gy = (e) => {
    let { r: t2, g: n2, b: r3, a: i } = ya2(e);
    return { x: 0.486570948648216 * t2 + 0.265667693169093 * n2 + 0.1982172852343625 * r3, y: 0.2289745640697487 * t2 + 0.6917385218365062 * n2 + 0.079286914093745 * r3, z: 0 * t2 + 0.0451133818589026 * n2 + 1.043944368900976 * r3, a: i };
  }, Ky = ({ x: e = 0, y: t2 = 0, z: n2 = 0, a: r3 = 1 }) => xa2({ r: e * 3.2409699419045226 - t2 * 1.537383177570094 - 0.4986107602930034 * n2, g: e * -0.9692436362808796 + t2 * 1.8759675015077204 + 0.0415550574071756 * n2, b: e * 0.0556300796969936 - t2 * 0.2039769588889765 + 1.0569715142428784 * n2, a: r3 }), qy = (e) => {
    let { r: t2, g: n2, b: r3, a: i } = ya2(e);
    return { x: 0.4123907992659593 * t2 + 0.357584339383878 * n2 + 0.1804807884018343 * r3, y: 0.2126390058715102 * t2 + 0.715168678767756 * n2 + 0.0721923153607337 * r3, z: 0.0193308187155918 * t2 + 0.119194779794626 * n2 + 0.9505321522496607 * r3, a: i };
  }, Jy = ({ x: e = 0, y: t2 = 0, z: n2 = 0, a: r3 = 1 }) => xa2({ r: e * 2.4934969119414263 - t2 * 0.9313836179191242 - 0.402710784450717 * n2, g: e * -0.8294889695615749 + t2 * 1.7626640603183465 + 0.0236246858419436 * n2, b: e * 0.0358458302437845 - t2 * 0.0761723892680418 + 0.9568845240076871 * n2, a: r3 }), Yy = class e {
    format = "p3";
    r;
    g;
    b;
    a;
    constructor(e2) {
      this.r = e2.r ?? 0, this.g = e2.g ?? 0, this.b = e2.b ?? 0, this.a = e2.a ?? 1;
    }
    hsv() {
      return Sa2(this);
    }
    rgb() {
      return Ea2(this);
    }
    hsl() {
      return aa2(this.r, this.g, this.b);
    }
    toString(e2 = "p3", t2) {
      switch (e2) {
        case "p3": {
          let e3 = t2?.r ?? this.r, n2 = t2?.g ?? this.g, r3 = t2?.b ?? this.b, i = t2?.a ?? this.a;
          return i === 1 ? "color(display-p3 ".concat(e3, " ").concat(n2, " ").concat(r3, ")") : "color(display-p3 ".concat(e3, " ").concat(n2, " ").concat(r3, " / ").concat(i, ")");
        }
        case "srgb": {
          let e3 = this.rgb(), n2 = Math.round(Math.max(0, Math.min(e3.r, 1)) * 100) / 100, r3 = Math.round(Math.max(0, Math.min(e3.g, 1)) * 100) / 100, i = Math.round(Math.max(0, Math.min(e3.b, 1)) * 100) / 100, a2 = t2?.r ?? n2 * 255, o = t2?.g ?? r3 * 255, s = t2?.b ?? i * 255, c = t2?.a ?? e3.a ?? 1;
          return c === 1 ? "rgb(".concat(a2, ", ").concat(o, ", ").concat(s, ")") : "rgba(".concat(a2, ", ").concat(o, ", ").concat(s, ", ").concat(c, ")");
        }
      }
    }
    static isP3String(e2) {
      return e2.startsWith("color(display-p3");
    }
    static fromHSV(t2, n2 = "p3") {
      switch (n2) {
        case "p3":
          return new e(wa2(t2));
        case "srgb":
          return new e(Ta2(wa2(t2)));
      }
    }
    static fromRGB(t2) {
      return new e(Ta2({ r: Math.round(t2.r / 255 * 1e4) / 1e4, g: Math.round(t2.g / 255 * 1e4) / 1e4, b: Math.round(t2.b / 255 * 1e4) / 1e4, a: t2.a ?? 1 }));
    }
    static fromRGBString(t2) {
      let n2 = J2(t2);
      if (n2) return e.fromRGB(n2);
    }
    static fromString(t2) {
      if (!e.isP3String(t2)) return;
      let n2 = _a2(t2);
      if (n2) return new e({ r: n2.r, g: n2.g, b: n2.b, a: n2.a });
    }
    static srgbFromValue(t2) {
      if (!R2(t2) || !J2.isP3String(t2)) return t2;
      let n2 = e.fromString(t2);
      return n2 ? n2.toString("srgb") : t2;
    }
    static multiplyAlpha(t2, n2) {
      return new e({ r: t2.r, g: t2.g, b: t2.b, a: t2.a * n2 });
    }
  }, Xy = /* @__PURE__ */ new Map(), J2 = (() => {
    function e(n3, r4, i, a2) {
      if (typeof n3 == "string") {
        let r5 = Xy.get(n3);
        return r5 || (r5 = t2(n3), r5 === void 0 ? { ...e("black"), isValid: !1 } : (Xy.set(n3, r5), r5));
      }
      let o = t2(n3, r4, i, a2);
      return o === void 0 ? { ...e("black"), isValid: !1 } : o;
    }
    function t2(t3, n3, r4, i) {
      if (t3 === "") return;
      let a2 = Da2(t3, n3, r4, i);
      if (a2) {
        let n4 = { r: a2.r, g: a2.g, b: a2.b, a: a2.a, h: a2.h, s: a2.s, l: a2.l, initialValue: typeof t3 == "string" && a2.format !== "hsv" ? t3 : void 0, roundA: Math.round(100 * a2.a) / 100, format: a2.format, mix: e.mix, toValue: () => e.toRgbString(n4) };
        return n4;
      } else return;
    }
    let n2 = { isRGB(e2) {
      return e2 === "rgb" || e2 === "rgba";
    }, isHSL(e2) {
      return e2 === "hsl" || e2 === "hsla";
    } };
    e.inspect = (e2, t3) => e2.format === "hsl" ? "<".concat(e2.constructor.name, " h:").concat(e2.h, " s:").concat(e2.s, " l:").concat(e2.l, " a:").concat(e2.a, ">") : e2.format === "hex" || e2.format === "name" ? "<".concat(e2.constructor.name, ' "').concat(t3, '">') : "<".concat(e2.constructor.name, " r:").concat(e2.r, " g:").concat(e2.g, " b:").concat(e2.b, " a:").concat(e2.a, ">"), e.isColor = (t3) => typeof t3 == "string" ? e.isColorString(t3) : e.isColorObject(t3), e.isColorString = (e2) => typeof e2 == "string" && ma2(e2) !== !1, e.isColorObject = (e2) => B2(e2) && typeof e2.r == "number" && typeof e2.g == "number" && typeof e2.b == "number" && typeof e2.h == "number" && typeof e2.s == "number" && typeof e2.l == "number" && typeof e2.a == "number" && typeof e2.roundA == "number" && typeof e2.format == "string", e.toString = (t3) => e.toRgbString(t3), e.toHex = (e2, t3 = !1) => ia2(e2.r, e2.g, e2.b, t3), e.toHexString = (t3, n3 = !1) => "#".concat(e.toHex(t3, n3)), e.isP3String = (e2) => typeof e2 == "string" && Yy.isP3String(e2), e.toRgbString = (e2) => e2.a === 1 ? "rgb(" + Math.round(e2.r) + ", " + Math.round(e2.g) + ", " + Math.round(e2.b) + ")" : "rgba(" + Math.round(e2.r) + ", " + Math.round(e2.g) + ", " + Math.round(e2.b) + ", " + e2.roundA + ")", e.toHusl = (e2) => ({ ...ea2(e2.r, e2.g, e2.b), a: e2.roundA }), e.toHslString = (t3) => {
      let n3 = e.toHsl(t3), r4 = Math.round(n3.h), i = Math.round(n3.s * 100), a2 = Math.round(n3.l * 100);
      return t3.a === 1 ? "hsl(" + r4 + ", " + i + "%, " + a2 + "%)" : "hsla(" + r4 + ", " + i + "%, " + a2 + "%, " + t3.roundA + ")";
    }, e.toHsv = (e2) => {
      let t3 = ca2(e2.r, e2.g, e2.b);
      return { h: t3.h * 360, s: t3.s, v: t3.v, a: e2.a };
    }, e.toHsvString = (e2) => {
      let t3 = ca2(e2.r, e2.g, e2.b), n3 = Math.round(t3.h * 360), r4 = Math.round(t3.s * 100), i = Math.round(t3.v * 100);
      return e2.a === 1 ? "hsv(" + n3 + ", " + r4 + "%, " + i + "%)" : "hsva(" + n3 + ", " + r4 + "%, " + i + "%, " + e2.roundA + ")";
    }, e.toName = (e2) => {
      if (e2.a === 0) return "transparent";
      if (e2.a < 1) return !1;
      let t3 = ia2(e2.r, e2.g, e2.b, !0);
      for (let e3 of Object.keys(By)) if (By[e3] === t3) return e3;
      return !1;
    }, e.toHsl = (e2) => ({ h: Math.round(e2.h), s: e2.s, l: e2.l, a: e2.a }), e.toRgb = (e2) => ({ r: Math.round(e2.r), g: Math.round(e2.g), b: Math.round(e2.b), a: e2.a }), e.brighten = (t3, n3 = 10) => {
      let r4 = e.toRgb(t3);
      return r4.r = Math.max(0, Math.min(255, r4.r - Math.round(255 * -(n3 / 100)))), r4.g = Math.max(0, Math.min(255, r4.g - Math.round(255 * -(n3 / 100)))), r4.b = Math.max(0, Math.min(255, r4.b - Math.round(255 * -(n3 / 100)))), e(r4);
    }, e.lighten = (t3, n3 = 10) => {
      let r4 = e.toHsl(t3);
      return r4.l += n3 / 100, r4.l = Math.min(1, Math.max(0, r4.l)), e(r4);
    }, e.darken = (t3, n3 = 10) => {
      let r4 = e.toHsl(t3);
      return r4.l -= n3 / 100, r4.l = Math.min(1, Math.max(0, r4.l)), e(r4);
    }, e.saturate = (t3, n3 = 10) => {
      let r4 = e.toHsl(t3);
      return r4.s += n3 / 100, r4.s = Math.min(1, Math.max(0, r4.s)), e(r4);
    }, e.desaturate = (t3, n3 = 10) => {
      let r4 = e.toHsl(t3);
      return r4.s -= n3 / 100, r4.s = Math.min(1, Math.max(0, r4.s)), e(r4);
    }, e.grayscale = (t3) => e.desaturate(t3, 100), e.hueRotate = (t3, n3) => {
      let r4 = e.toHsl(t3);
      return r4.h += n3, r4.h = r4.h > 360 ? r4.h - 360 : r4.h, e(r4);
    }, e.alpha = (t3, n3 = 1) => e({ r: t3.r, g: t3.g, b: t3.b, a: n3 }), e.transparent = (t3) => e.alpha(t3, 0), e.multiplyAlpha = (t3, n3 = 1) => e({ r: t3.r, g: t3.g, b: t3.b, a: t3.a * n3 }), e.alphaComposite = (t3, n3) => {
      if (t3.a === 1) return t3;
      if (n3.a < 1) throw Error("Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`");
      return t3.a === 0 ? n3 : e({ r: Math.round(t3.r * t3.a + n3.r * (1 - t3.a)), g: Math.round(t3.g * t3.a + n3.g * (1 - t3.a)), b: Math.round(t3.b * t3.a + n3.b * (1 - t3.a)), a: 1 });
    }, e.interpolate = (t3, n3, r4 = "rgb") => {
      if (!e.isColorObject(t3) || !e.isColorObject(n3)) throw TypeError("Both arguments for Color.interpolate must be Color objects");
      return (i) => e.mixAsColor(t3, n3, i, !1, r4);
    }, e.mix = (t3, n3, { model: r4 = "rgb" } = {}) => {
      let i = typeof t3 == "string" ? e(t3) : t3, a2 = e.interpolate(i, n3, r4);
      return (t4) => e.toRgbString(a2(t4));
    }, e.mixAsColor = (t3, r4, i = 0.5, a2 = !1, o = "rgb") => {
      let s = null;
      if (n2.isRGB(o)) s = e({ r: Xi2(i, [0, 1], [t3.r, r4.r], a2), g: Xi2(i, [0, 1], [t3.g, r4.g], a2), b: Xi2(i, [0, 1], [t3.b, r4.b], a2), a: Xi2(i, [0, 1], [t3.a, r4.a], a2) });
      else {
        let c, l;
        n2.isHSL(o) ? (c = e.toHsl(t3), l = e.toHsl(r4)) : (c = e.toHusl(t3), l = e.toHusl(r4)), c.s === 0 ? c.h = l.h : l.s === 0 && (l.h = c.h);
        let u = c.h, d = l.h, f = d - u;
        f > 180 ? f = d - 360 - u : f < -180 && (f = d + 360 - u);
        let p = { h: Xi2(i, [0, 1], [u, u + f], a2), s: Xi2(i, [0, 1], [c.s, l.s], a2), l: Xi2(i, [0, 1], [c.l, l.l], a2), a: Xi2(i, [0, 1], [t3.a, r4.a], a2) };
        s = n2.isHSL(o) ? e(p) : e(ta2(p.h, p.s, p.l, p.a));
      }
      return s;
    }, e.random = (t3 = 1) => {
      function n3() {
        return Math.floor(Math.random() * 255);
      }
      return e("rgba(" + n3() + ", " + n3() + ", " + n3() + ", " + t3 + ")");
    }, e.grey = (t3 = 0.5, n3 = 1) => (t3 = Math.floor(t3 * 255), e("rgba(" + t3 + ", " + t3 + ", " + t3 + ", " + n3 + ")")), e.gray = e.grey, e.rgbToHsl = (e2, t3, n3) => aa2(e2, t3, n3), e.isValidColorProperty = (t3, n3) => !!((t3.toLowerCase().slice(-5) === "color" || t3 === "fill" || t3 === "stroke") && typeof n3 == "string" && e.isColorString(n3)), e.difference = (e2, t3) => {
      let n3 = (e2.r + t3.r) / 2, r4 = e2.r - t3.r, i = e2.g - t3.g, a2 = e2.b - t3.b, o = r4 ** 2, s = i ** 2, c = a2 ** 2;
      return Math.sqrt(2 * o + 4 * s + 3 * c + n3 * (o - c) / 256);
    }, e.equal = (e2, t3, n3 = 0.1) => !(Math.abs(e2.r - t3.r) >= n3 || Math.abs(e2.g - t3.g) >= n3 || Math.abs(e2.b - t3.b) >= n3 || Math.abs(e2.a - t3.a) * 256 >= n3);
    function r3(e2) {
      e2 /= 255;
      let t3 = Math.abs(e2);
      return t3 < 0.04045 ? e2 / 12.92 : (Math.sign(e2) || 1) * ((t3 + 0.055) / 1.055) ** 2.4;
    }
    return e.luminance = (t3) => {
      let { r: n3, g: i, b: a2 } = e.toRgb(t3);
      return 0.2126 * r3(n3) + 0.7152 * r3(i) + 0.0722 * r3(a2);
    }, e.contrast = (t3, n3) => {
      let r4 = e.luminance(t3), i = e.luminance(n3);
      return (Math.max(r4, i) + 0.05) / (Math.min(r4, i) + 0.05);
    }, e;
  })(), Zy = (e) => e instanceof Xl, Qy = t_().EventEmitter, $y = class {
    _emitter = new Qy();
    eventNames() {
      return this._emitter.eventNames();
    }
    eventListeners() {
      let e = {};
      for (let t2 of this._emitter.eventNames()) e[t2] = this._emitter.listeners(t2);
      return e;
    }
    on(e, t2) {
      this.addEventListener(e, t2, !1, !1, this);
    }
    off(e, t2) {
      this.removeEventListeners(e, t2);
    }
    once(e, t2) {
      this.addEventListener(e, t2, !0, !1, this);
    }
    unique(e, t2) {
      this.addEventListener(e, t2, !1, !0, this);
    }
    addEventListener(e, t2, n2, r3, i) {
      if (r3) {
        for (let e2 of this._emitter.eventNames()) if (t2 === this._emitter.listeners(e2)) return;
      }
      n2 === !0 ? this._emitter.once(e, t2, i) : this._emitter.addListener(e, t2, i);
    }
    removeEventListeners(e, t2) {
      e ? this._emitter.removeListener(e, t2) : this.removeAllEventListeners();
    }
    removeAllEventListeners() {
      this._emitter.removeAllListeners();
    }
    countEventListeners(e) {
      if (e) return this._emitter.listeners(e).length;
      {
        let e2 = 0;
        for (let t2 of this._emitter.eventNames()) e2 += this._emitter.listeners(t2).length;
        return e2;
      }
    }
    emit(e, ...t2) {
      this._emitter.emit(e, ...t2);
    }
  }, eb = (e) => {
    setTimeout(e, 1 / 60);
  }, tb = q2.requestAnimationFrame || eb, nb = (e) => tb(e), rb = 1 / 60, ib = class extends $y {
    _started = !1;
    _frame = 0;
    _frameTasks = [];
    addFrameTask(e) {
      this._frameTasks.push(e);
    }
    _processFrameTasks() {
      let e = this._frameTasks, t2 = e.length;
      if (t2 !== 0) {
        for (let n2 = 0; n2 < t2; n2++) e[n2]?.();
        e.length = 0;
      }
    }
    static set TimeStep(e) {
      rb = e;
    }
    static get TimeStep() {
      return rb;
    }
    constructor(e = !1) {
      super(), e && this.start();
    }
    start() {
      return this._started ? this : (this._frame = 0, this._started = !0, nb(this.tick), this);
    }
    stop() {
      return this._started = !1, this;
    }
    get frame() {
      return this._frame;
    }
    get time() {
      return this._frame * rb;
    }
    tick = () => {
      this._started && (nb(this.tick), this.emit("update", this._frame, rb), this.emit("render", this._frame, rb), this._processFrameTasks(), this._frame++);
    };
  }, ab = new ib(), ob = { target: Na2() ? "EXPORT" : "PREVIEW", zoom: 1 }, Y2 = { canvas: "CANVAS", export: "EXPORT", thumbnail: "THUMBNAIL", preview: "PREVIEW", current: () => ob.target, hasRestrictions: () => {
    let e = ob.target;
    return e === "CANVAS" || e === "EXPORT";
  } }, sb = (e) => ({ correct: (t2, { projectionDelta: n2, treeScale: r3 }) => {
    if (typeof t2 == "string" && (t2 = parseFloat(t2)), t2 === 0) return "0px";
    let i = t2;
    return n2 && r3 && (i = Math.round(t2 / n2[e].scale / r3[e]), i = Math.max(i, 1)), i + "px";
  } }), Or({ borderTopWidth: sb("y"), borderLeftWidth: sb("x"), borderRightWidth: sb("x"), borderBottomWidth: sb("y") }), cb = y.createContext({ getLayoutId: (e) => null, persistLayoutIdCache: () => {
  }, top: !1, enabled: !0 }), lb = { background: void 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", lineHeight: "1.4em", textOverflow: "ellipsis", overflow: "hidden", minHeight: 0, width: "100%", height: "100%" }, ub = { ...lb, border: "1px solid rgba(149, 149, 149, 0.15)", borderRadius: 6, fontSize: "12px", backgroundColor: "rgba(149, 149, 149, 0.1)", color: "#a5a5a5" }, db = { overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", maxWidth: "100%", flexShrink: 0, padding: "0 10px" }, fb = { ...db, fontWeight: 500 }, pb = { ...db, whiteSpace: "pre", maxHeight: "calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))", WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)" }, mb = (e) => e, hb = /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u, gb = Ha2((e) => hb.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91), _b = (e) => () => {
    Hi2(e);
  }, vb = () => () => {
  }, yb = { imagePlaceholderSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>', useImageSource(e) {
    return e.src ?? "";
  }, useImageElement(e, t2, n2) {
    let r3 = xb.useImageSource(e, t2, n2);
    return Xe(() => {
      let t3 = new Image();
      return t3.src = r3, e.srcSet && (t3.srcset = e.srcSet), t3;
    }, [r3, e.srcSet]);
  }, canRenderOptimizedCanvasImage() {
    return !1;
  }, isOnPageCanvas: !1 }, bb = !1, xb = new Proxy(yb, { get(e, t2, n2) {
    return Reflect.has(e, t2) ? Reflect.get(e, t2, n2) : ["getLogger"].includes(String(t2)) ? vb() : _b(bb ? "".concat(String(t2), " is not available in this version of Framer.") : "".concat(String(t2), " is only available inside of Framer. https://www.framer.com/"));
  } }), Sb = { borderRadius: "inherit", cornerShape: "inherit" }, Cb = [1, 2, 2.2], wb = [512, 1024, 2048, 4096], Tb = 512, Eb = { position: "absolute", ...Sb, top: 0, right: 0, bottom: 0, left: 0 }, Db = "src", Ob = { isImageObject: function(e) {
    return !e || typeof e == "string" ? !1 : typeof e == "object" && Db in e;
  } }, kb = (() => {
    function e(e2, t2) {
      return { a: e2, b: t2 };
    }
    return e.offset = (t2, n2) => {
      let r3 = uo2(Yi2.angleFromX(t2.a, t2.b)), i = n2 * Math.sin(r3), a2 = n2 * Math.cos(r3);
      return e({ x: t2.a.x + i, y: t2.a.y - a2 }, { x: t2.b.x + i, y: t2.b.y - a2 });
    }, e.intersection = (e2, t2, n2) => {
      let r3 = e2.a.x, i = e2.a.y, a2 = e2.b.x, o = e2.b.y, s = t2.a.x, c = t2.a.y, l = t2.b.x, u = t2.b.y, d = (l - s) * (c - i) - (u - c) * (s - r3), f = (l - s) * (o - i) - (u - c) * (a2 - r3), p = (a2 - r3) * (c - i) - (o - i) * (s - r3);
      if (d === 0 && f === 0 || f === 0) return null;
      let m = d / f, h = p / f;
      return n2 && (m < 0 || m > 1 || h < 0 || h > 1) ? null : { x: r3 + m * (a2 - r3), y: i + m * (o - i) };
    }, e.intersectionAngle = (e2, t2) => {
      let n2 = e2.b.x - e2.a.x, r3 = e2.b.y - e2.a.y, i = t2.b.x - t2.a.x, a2 = t2.b.y - t2.a.y;
      return Math.atan2(n2 * a2 - r3 * i, n2 * i + r3 * a2) * (180 / Math.PI);
    }, e.isOrthogonal = (e2) => e2.a.x === e2.b.x || e2.a.y === e2.b.y, e.perpendicular = (t2, n2) => {
      let r3 = t2.a.x - t2.b.x, i = t2.a.y - t2.b.y;
      return e(Yi2(n2.x - i, n2.y + r3), n2);
    }, e.projectPoint = (t2, n2) => {
      let r3 = e.perpendicular(t2, n2);
      return e.intersection(t2, r3);
    }, e.pointAtPercentDistance = (t2, n2) => {
      let r3 = e.distance(t2), i = n2 * r3 / r3;
      return { x: i * t2.b.x + (1 - i) * t2.a.x, y: i * t2.b.y + (1 - i) * t2.a.y };
    }, e.distance = (e2) => Yi2.distance(e2.a, e2.b), e;
  })(), X2 = { equals: function(e, t2) {
    return e === t2 ? !0 : !e || !t2 ? !1 : e.x === t2.x && e.y === t2.y && e.width === t2.width && e.height === t2.height;
  }, from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }), atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }), fromTwoPoints: (e, t2) => ({ x: Math.min(e.x, t2.x), y: Math.min(e.y, t2.y), width: Math.abs(e.x - t2.x), height: Math.abs(e.y - t2.y) }), fromRect: (e) => ({ x: e.left, y: e.top, width: e.right - e.left, height: e.bottom - e.top }), multiply: (e, t2) => ({ x: e.x * t2, y: e.y * t2, width: e.width * t2, height: e.height * t2 }), divide: (e, t2) => X2.multiply(e, 1 / t2), offset: (e, t2) => {
    let n2 = typeof t2.x == "number" ? t2.x : 0, r3 = typeof t2.y == "number" ? t2.y : 0;
    return { ...e, x: e.x + n2, y: e.y + r3 };
  }, inflate: (e, t2) => {
    if (t2 === 0) return e;
    let n2 = 2 * t2;
    return { x: e.x - t2, y: e.y - t2, width: e.width + n2, height: e.height + n2 };
  }, pixelAligned: (e) => {
    let t2 = Math.round(e.x), n2 = Math.round(e.y), r3 = Math.round(e.x + e.width), i = Math.round(e.y + e.height);
    return { x: t2, y: n2, width: Math.max(r3 - t2, 0), height: Math.max(i - n2, 0) };
  }, halfPixelAligned: (e) => {
    let t2 = Math.round(e.x * 2) / 2, n2 = Math.round(e.y * 2) / 2, r3 = Math.round((e.x + e.width) * 2) / 2, i = Math.round((e.y + e.height) * 2) / 2;
    return { x: t2, y: n2, width: Math.max(r3 - t2, 1), height: Math.max(i - n2, 1) };
  }, round: (e, t2 = 0) => ({ x: Ki2(e.x, t2), y: Ki2(e.y, t2), width: Ki2(e.width, t2), height: Ki2(e.height, t2) }), roundToOutside: (e) => {
    let t2 = Math.floor(e.x), n2 = Math.floor(e.y), r3 = Math.ceil(e.x + e.width), i = Math.ceil(e.y + e.height);
    return { x: t2, y: n2, width: Math.max(r3 - t2, 0), height: Math.max(i - n2, 0) };
  }, minX: (e) => e.x, maxX: (e) => e.x + e.width, minY: (e) => e.y, maxY: (e) => e.y + e.height, positions: (e) => ({ minX: e.x, midX: e.x + e.width / 2, maxX: X2.maxX(e), minY: e.y, midY: e.y + e.height / 2, maxY: X2.maxY(e) }), center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }), boundingRectFromPoints: (e) => {
    let t2 = 1 / 0, n2 = -1 / 0, r3 = 1 / 0, i = -1 / 0;
    for (let a2 = 0; a2 < e.length; a2++) {
      let o = e[a2];
      t2 = Math.min(t2, o.x), n2 = Math.max(n2, o.x), r3 = Math.min(r3, o.y), i = Math.max(i, o.y);
    }
    return { x: t2, y: r3, width: n2 - t2, height: i - r3 };
  }, fromPoints: (e) => {
    let [t2, n2, r3, i] = e, { x: a2, y: o } = t2;
    return { x: a2, y: o, width: Yi2.distance(t2, n2), height: Yi2.distance(t2, i) };
  }, merge: (...e) => {
    let t2 = { x: Math.min(...e.map(X2.minX)), y: Math.min(...e.map(X2.minY)) }, n2 = { x: Math.max(...e.map(X2.maxX)), y: Math.max(...e.map(X2.maxY)) };
    return X2.fromTwoPoints(t2, n2);
  }, intersection: (e, t2) => {
    let n2 = Math.max(e.x, t2.x), r3 = Math.min(e.x + e.width, t2.x + t2.width), i = Math.max(e.y, t2.y), a2 = Math.min(e.y + e.height, t2.y + t2.height);
    return { x: n2, y: i, width: r3 - n2, height: a2 - i };
  }, points: (e) => [{ x: X2.minX(e), y: X2.minY(e) }, { x: X2.minX(e), y: X2.maxY(e) }, { x: X2.maxX(e), y: X2.minY(e) }, { x: X2.maxX(e), y: X2.maxY(e) }], pointsAtOrigin: (e) => [{ x: 0, y: 0 }, { x: e.width, y: 0 }, { x: e.width, y: e.height }, { x: 0, y: e.height }], transform: (e, t2) => {
    let { x: n2, y: r3 } = t2.transformPoint({ x: e.x, y: e.y }), { x: i, y: a2 } = t2.transformPoint({ x: e.x + e.width, y: e.y }), { x: o, y: s } = t2.transformPoint({ x: e.x + e.width, y: e.y + e.height }), { x: c, y: l } = t2.transformPoint({ x: e.x, y: e.y + e.height }), u = Math.min(n2, i, o, c), d = Math.max(n2, i, o, c) - u, f = Math.min(r3, a2, s, l);
    return { x: u, y: f, width: d, height: Math.max(r3, a2, s, l) - f };
  }, containsPoint: (e, t2) => !(t2.x < X2.minX(e) || t2.x > X2.maxX(e) || t2.y < X2.minY(e) || t2.y > X2.maxY(e) || Number.isNaN(e.x) || Number.isNaN(e.y)), containsRect: (e, t2) => {
    for (let n2 of X2.points(t2)) if (!X2.containsPoint(e, n2)) return !1;
    return !0;
  }, toCSS: (e) => ({ display: "block", transform: "translate(".concat(e.x, "px, ").concat(e.y, "px)"), width: "".concat(e.width, "px"), height: "".concat(e.height, "px") }), inset: (e, t2) => ({ x: e.x + t2, y: e.y + t2, width: Math.max(0, e.width - 2 * t2), height: Math.max(0, e.height - 2 * t2) }), intersects: (e, t2) => !(t2.x >= X2.maxX(e) || X2.maxX(t2) <= e.x || t2.y >= X2.maxY(e) || X2.maxY(t2) <= e.y), overlapHorizontally: (e, t2) => {
    let n2 = X2.maxX(e), r3 = X2.maxX(t2);
    return n2 > t2.x && r3 > e.x;
  }, overlapVertically: (e, t2) => {
    let n2 = X2.maxY(e), r3 = X2.maxY(t2);
    return n2 > t2.y && r3 > e.y;
  }, doesNotIntersect: (e, t2) => t2.find((t3) => X2.intersects(t3, e)) === void 0, isEqual: (e, t2) => X2.equals(e, t2), cornerPoints: (e) => {
    let t2 = e.x, n2 = e.x + e.width, r3 = e.y, i = e.y + e.height;
    return [{ x: t2, y: r3 }, { x: n2, y: r3 }, { x: n2, y: i }, { x: t2, y: i }];
  }, midPoints: (e) => {
    let t2 = e.x, n2 = e.x + e.width / 2, r3 = e.x + e.width, i = e.y, a2 = e.y + e.height / 2, o = e.y + e.height;
    return [{ x: n2, y: i }, { x: r3, y: a2 }, { x: n2, y: o }, { x: t2, y: a2 }];
  }, pointDistance: (e, t2) => {
    let n2 = 0, r3 = 0;
    return t2.x < e.x ? n2 = e.x - t2.x : t2.x > X2.maxX(e) && (n2 = t2.x - X2.maxX(e)), t2.y < e.y ? r3 = e.y - t2.y : t2.y > X2.maxY(e) && (r3 = t2.y - X2.maxY(e)), Yi2.distance({ x: n2, y: r3 }, { x: 0, y: 0 });
  }, delta: (e, t2) => {
    let n2 = { x: X2.minX(e), y: X2.minY(e) }, r3 = { x: X2.minX(t2), y: X2.minY(t2) };
    return { x: n2.x - r3.x, y: n2.y - r3.y };
  }, withMinSize: (e, t2) => {
    let { width: n2, height: r3 } = t2, i = e.width - n2, a2 = e.height - r3;
    return { width: Math.max(e.width, n2), height: Math.max(e.height, r3), x: e.width < n2 ? e.x + i / 2 : e.x, y: e.height < r3 ? e.y + a2 / 2 : e.y };
  }, anyPointsOutsideRect: (e, t2) => {
    let n2 = X2.minX(e), r3 = X2.minY(e), i = X2.maxX(e), a2 = X2.maxY(e);
    for (let e2 of t2) if (e2.x < n2 || e2.x > i || e2.y < r3 || e2.y > a2) return !0;
    return !1;
  }, edges: (e) => {
    let [t2, n2, r3, i] = X2.cornerPoints(e);
    return [kb(t2, n2), kb(n2, r3), kb(r3, i), kb(i, t2)];
  }, rebaseRectOnto: (e, t2, n2, r3) => {
    let i = { ...e };
    switch (n2) {
      case "bottom":
      case "top":
        switch (r3) {
          case "start":
            i.x = t2.x;
            break;
          case "center":
            i.x = t2.x + t2.width / 2 - e.width / 2;
            break;
          case "end":
            i.x = t2.x + t2.width - e.width;
            break;
          default:
            H2(r3);
        }
        break;
      case "left":
        i.x = t2.x - e.width;
        break;
      case "right":
        i.x = t2.x + t2.width;
        break;
      default:
        H2(n2);
    }
    switch (n2) {
      case "left":
      case "right":
        switch (r3) {
          case "start":
            i.y = t2.y;
            break;
          case "center":
            i.y = t2.y + t2.height / 2 - e.height / 2;
            break;
          case "end":
            i.y = t2.y + t2.height - e.height;
            break;
          default:
            H2(r3);
        }
        break;
      case "top":
        i.y = t2.y - e.height;
        break;
      case "bottom":
        i.y = t2.y + t2.height;
        break;
      default:
        H2(n2);
    }
    return i;
  }, constrain: (e, t2) => {
    if (!t2) return e;
    let n2 = Math.max(e.y, t2.y);
    n2 = Math.min(n2, t2.y + t2.height - e.height);
    let r3 = Math.max(e.x, t2.x);
    return r3 = Math.min(r3, t2.x + t2.width - e.width), { x: r3, y: n2, width: e.width, height: e.height };
  }, closestEdge: (e, t2) => {
    let n2 = kb(t2, X2.center(e)), r3 = X2.edges(e);
    for (let e2 = 0; e2 < r3.length; e2++) {
      let t3 = r3[e2];
      if (t3 && kb.intersection(n2, t3, !0)) {
        let n3 = Ab[e2];
        return V2(n3, () => "Invalid edge name: ".concat(JSON.stringify(Ab))), { edge: t3, name: n3 };
      }
    }
  }, closestRect: (e, t2) => {
    let n2 = 0, r3 = e[0];
    V2(r3, "Rect array is empty");
    let i = X2.pointDistance(r3, t2);
    for (let a2 = 1; a2 < e.length; a2 += 1) {
      let o = e[a2];
      V2(o);
      let s = X2.pointDistance(o, t2);
      if (s < i && (n2 = a2, r3 = o, i = s), i === 0) break;
    }
    return { rect: r3, index: n2 };
  } }, Ab = ["top", "right", "bottom", "left"], jb = { quickfix: (e) => ((fo2(e.widthType) || fo2(e.heightType)) && (e.aspectRatio = null), U2(e.aspectRatio) && (e.left && e.right && (e.widthType = 0), e.top && e.bottom && (e.heightType = 0), e.left && e.right && e.top && e.bottom && (e.bottom = !1), e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)), e.left && e.right && ((e.fixedSize || fo2(e.widthType) || U2(e.maxWidth)) && (e.right = !1), e.widthType = 0), e.top && e.bottom && ((e.fixedSize || fo2(e.heightType) || U2(e.maxHeight)) && (e.bottom = !1), e.heightType = 0), e) }, Mb = { fromProperties: (e) => {
    let { left: t2, right: n2, top: r3, bottom: i, width: a2, height: o, centerX: s, centerY: c, aspectRatio: l, autoSize: u } = e, d = jb.quickfix({ left: U2(t2) || Wi2(t2), right: U2(n2) || Wi2(n2), top: U2(r3) || Wi2(r3), bottom: U2(i) || Wi2(i), widthType: po2(a2), heightType: po2(o), aspectRatio: l || null, fixedSize: u === !0 }), f = null, p = null, m = 0, h = 0;
    if (d.widthType !== 0 && typeof a2 == "string") {
      let e2 = parseFloat(a2);
      a2.endsWith("fr") ? (m = 3, f = e2) : a2 === "auto" ? m = 2 : (m = 1, f = e2 / 100);
    } else a2 !== void 0 && typeof a2 != "string" && (f = Iy.getNumber(a2));
    if (d.heightType !== 0 && typeof o == "string") {
      let e2 = parseFloat(o);
      o.endsWith("fr") ? (h = 3, p = e2) : o === "auto" ? h = 2 : (h = 1, p = parseFloat(o) / 100);
    } else o !== void 0 && typeof o != "string" && (p = Iy.getNumber(o));
    let g = 0.5, _ = 0.5;
    return s && (g = parseFloat(s) / 100), c && (_ = parseFloat(c) / 100), { left: d.left ? Iy.getNumber(t2) : null, right: d.right ? Iy.getNumber(n2) : null, top: d.top ? Iy.getNumber(r3) : null, bottom: d.bottom ? Iy.getNumber(i) : null, widthType: m, heightType: h, width: f, height: p, aspectRatio: d.aspectRatio || null, centerAnchorX: g, centerAnchorY: _ };
  }, toSize: (e, t2, n2, r3) => {
    let i = null, a2 = null, o = t2?.sizing ? Iy.getNumber(t2?.sizing.width) : null, s = t2?.sizing ? Iy.getNumber(t2?.sizing.height) : null, c = yo2(e.left, e.right);
    if (o && U2(c)) i = o - c;
    else if (n2 && fo2(e.widthType)) i = n2.width;
    else if (U2(e.width)) switch (e.widthType) {
      case 0:
        i = e.width;
        break;
      case 3:
        i = r3 ? r3.freeSpaceInParent.width / r3.freeSpaceUnitDivisor.width * e.width : null;
        break;
      case 1:
      case 4:
        o && (i = o * e.width);
        break;
      case 2:
      case 5:
        break;
      default:
        H2(e.widthType);
    }
    let l = yo2(e.top, e.bottom);
    if (s && U2(l)) a2 = s - l;
    else if (n2 && fo2(e.heightType)) a2 = n2.height;
    else if (U2(e.height)) switch (e.heightType) {
      case 0:
        a2 = e.height;
        break;
      case 3:
        a2 = r3 ? r3.freeSpaceInParent.height / r3.freeSpaceUnitDivisor.height * e.height : null;
        break;
      case 1:
      case 4:
        s && (a2 = s * e.height);
        break;
      case 2:
      case 5:
        break;
      default:
        H2(e.heightType);
    }
    return vo2(i, a2, e, { height: s ?? 0, width: o ?? 0 }, t2?.viewport);
  }, toRect: (e, t2 = null, n2 = null, r3 = !1, i = null) => {
    let a2 = e.left || 0, o = e.top || 0, { width: s, height: c } = Mb.toSize(e, t2, n2, i), l = t2?.positioning ?? null, u = l ? Iy.getNumber(l.width) : null, d = l ? Iy.getNumber(l.height) : null;
    e.left === null ? u && e.right !== null ? a2 = u - e.right - s : u && (a2 = e.centerAnchorX * u - s / 2) : a2 = e.left, e.top === null ? d && e.bottom !== null ? o = d - e.bottom - c : d && (o = e.centerAnchorY * d - c / 2) : o = e.top;
    let f = { x: a2, y: o, width: s, height: c };
    return r3 ? X2.pixelAligned(f) : f;
  } }, Nb = 200, Pb = 200, Fb = y.createContext({ parentSize: 0 }), Ib = (e) => {
    let t2 = Do2(), { parentSize: n2, children: r3 } = e, i = y.useMemo(() => ({ parentSize: n2 }), [ko2(n2), Ao2(n2)]);
    return t2 === 1 ? r3 ? mt(pt, { children: r3 }) : null : mt(Fb.Provider, { value: i, children: r3 });
  }, Lb = y.createContext(void 0), Rb = /* @__PURE__ */ new Set(), Bb = "style[data-framer-css-ssr-minified]", Vb = (() => {
    if (!On2()) return /* @__PURE__ */ new Set();
    let e = document.querySelector(Bb)?.getAttribute("data-framer-components");
    return e ? new Set(e.split(" ")) : /* @__PURE__ */ new Set();
  })(), Hb = "data-framer-css-ssr", Ub = (e, t2, n2) => y.forwardRef((r3, i) => {
    let { sheet: a2, cache: o } = y.useContext(Lb) ?? {}, s = n2;
    if (!On2()) {
      Je3(t2) && (t2 = t2(Ro2(), r3));
      let e2 = Array.isArray(t2) ? t2.join("\n") : t2;
      Gb.add(e2, s);
    }
    return Je(() => {
      s && Vb.has(s) || (Je3(t2) ? t2(Ro2(), r3) : Array.isArray(t2) ? t2 : t2.split("\n")).forEach((e2) => e2 && Lo2(e2, a2, o));
    }, []), mt(e, { ...r3, ref: i });
  }), Wb = class {
    styles = /* @__PURE__ */ new Set();
    componentIds = /* @__PURE__ */ new Set();
    add(e, t2) {
      this.styles.add(e), t2 && this.componentIds.add(t2);
    }
    getStyles() {
      return this.styles;
    }
    getComponentIds() {
      return this.componentIds;
    }
    clear() {
      this.styles.clear(), this.componentIds.clear();
    }
  }, Gb = new Wb(), Kb = ['[data-framer-component-type="DeprecatedRichText"] { cursor: inherit; }', '\n[data-framer-component-type="DeprecatedRichText"] .text-styles-preset-reset {\n    --framer-font-family: Inter, Inter Placeholder, sans-serif;\n    --framer-font-style: normal;\n    --framer-font-weight: 500;\n    --framer-text-color: #000;\n    --framer-font-size: 16px;\n    --framer-letter-spacing: 0;\n    --framer-text-transform: none;\n    --framer-text-decoration: none;\n    --framer-line-height: 1.2em;\n    --framer-text-alignment: start;\n    --framer-font-open-type-features: normal;\n    --font-variation-settings: normal;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] p,\n[data-framer-component-type="DeprecatedRichText"] div,\n[data-framer-component-type="DeprecatedRichText"] h1,\n[data-framer-component-type="DeprecatedRichText"] h2,\n[data-framer-component-type="DeprecatedRichText"] h3,\n[data-framer-component-type="DeprecatedRichText"] h4,\n[data-framer-component-type="DeprecatedRichText"] h5,\n[data-framer-component-type="DeprecatedRichText"] h6 {\n    margin: 0;\n    padding: 0;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] p,\n[data-framer-component-type="DeprecatedRichText"] div,\n[data-framer-component-type="DeprecatedRichText"] h1,\n[data-framer-component-type="DeprecatedRichText"] h2,\n[data-framer-component-type="DeprecatedRichText"] h3,\n[data-framer-component-type="DeprecatedRichText"] h4,\n[data-framer-component-type="DeprecatedRichText"] h5,\n[data-framer-component-type="DeprecatedRichText"] h6,\n[data-framer-component-type="DeprecatedRichText"] li,\n[data-framer-component-type="DeprecatedRichText"] ol,\n[data-framer-component-type="DeprecatedRichText"] ul,\n[data-framer-component-type="DeprecatedRichText"] span:not([data-text-fill]) {\n    font-family: var(--framer-font-family, Inter, Inter Placeholder, sans-serif);\n    font-style: var(--framer-font-style, normal);\n    font-weight: var(--framer-font-weight, 400);\n    color: var(--framer-text-color, #000);\n    font-size: var(--framer-font-size, 16px);\n    letter-spacing: var(--framer-letter-spacing, 0);\n    text-transform: var(--framer-text-transform, none);\n    text-decoration: var(--framer-text-decoration, none);\n    line-height: var(--framer-line-height, 1.2em);\n    text-align: var(--framer-text-alignment, start);\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] p:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] div:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h1:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h2:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h3:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h4:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h5:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] h6:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] ol:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] ul:not(:first-child),\n[data-framer-component-type="DeprecatedRichText"] .framer-image:not(:first-child) {\n    margin-top: var(--framer-paragraph-spacing, 0);\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] span[data-text-fill] {\n    display: inline-block;\n    background-clip: text;\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] a,\n[data-framer-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {\n    font-family: var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));\n    font-style: var(--framer-link-font-style, var(--framer-font-style, normal));\n    font-weight: var(--framer-link-font-weight, var(--framer-font-weight, 400));\n    color: var(--framer-link-text-color, var(--framer-text-color, #000));\n    font-size: var(--framer-link-font-size, var(--framer-font-size, 16px));\n    text-transform: var(--framer-link-text-transform, var(--framer-text-transform, none));\n    text-decoration: var(--framer-link-text-decoration, var(--framer-text-decoration, none));\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] a:hover,\n[data-framer-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {\n    font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));\n    font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));\n    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));\n    color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));\n    font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));\n    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));\n    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current],\n[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {\n    font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));\n    font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));\n    font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));\n    color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));\n    font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));\n    text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));\n    text-decoration: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover,\n[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {\n    font-family: var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));\n    font-style: var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));\n    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));\n    color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));\n    font-size: var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))));\n    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));\n    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))));\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] strong {\n    font-weight: bolder;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] em {\n    font-style: italic;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] .framer-image {\n    display: block;\n    max-width: 100%;\n    height: auto;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] ul,\n[data-framer-component-type="DeprecatedRichText"] ol {\n    display: table;\n    width: 100%;\n    padding-left: 0;\n    margin: 0;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] li {\n    display: table-row;\n    counter-increment: list-item;\n    list-style: none;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] ol > li::before {\n    display: table-cell;\n    width: 2.25ch;\n    box-sizing: border-box;\n    padding-right: 0.75ch;\n    content: counter(list-item) ".";\n    white-space: nowrap;\n}\n', '\n[data-framer-component-type="DeprecatedRichText"] ul > li::before {\n    display: table-cell;\n    width: 2.25ch;\n    box-sizing: border-box;\n    padding-right: 0.75ch;\n    content: "\u2022";\n}\n'], qb = ((e) => (e.Padding = "--framer-input-padding", e.BorderRadiusTopLeft = "--framer-input-border-radius-top-left", e.BorderRadiusTopRight = "--framer-input-border-radius-top-right", e.BorderRadiusBottomRight = "--framer-input-border-radius-bottom-right", e.BorderRadiusBottomLeft = "--framer-input-border-radius-bottom-left", e.CornerShape = "--framer-input-corner-shape", e.BorderColor = "--framer-input-border-color", e.BorderTopWidth = "--framer-input-border-top-width", e.BorderRightWidth = "--framer-input-border-right-width", e.BorderBottomWidth = "--framer-input-border-bottom-width", e.BorderLeftWidth = "--framer-input-border-left-width", e.BorderStyle = "--framer-input-border-style", e.Background = "--framer-input-background", e.FontFamily = "--framer-input-font-family", e.FontWeight = "--framer-input-font-weight", e.FontSize = "--framer-input-font-size", e.FontColor = "--framer-input-font-color", e.FontStyle = "--framer-input-font-style", e.FontLetterSpacing = "--framer-input-font-letter-spacing", e.FontTextAlignment = "--framer-input-font-text-alignment", e.FontLineHeight = "--framer-input-font-line-height", e.FontOpenType = "--framer-input-font-open-type-features", e.FontVariationAxes = "--framer-input-font-variation-axes", e.PlaceholderColor = "--framer-input-placeholder-color", e.BoxShadow = "--framer-input-box-shadow", e.FocusedBorderColor = "--framer-input-focused-border-color", e.FocusedBorderWidth = "--framer-input-focused-border-width", e.FocusedBorderStyle = "--framer-input-focused-border-style", e.FocusedBackground = "--framer-input-focused-background", e.FocusedBoxShadow = "--framer-input-focused-box-shadow", e.FocusedTransition = "--framer-input-focused-transition", e.BooleanCheckedBackground = "--framer-input-boolean-checked-background", e.BooleanCheckedBorderColor = "--framer-input-boolean-checked-border-color", e.BooleanCheckedBorderWidth = "--framer-input-boolean-checked-border-width", e.BooleanCheckedBorderStyle = "--framer-input-boolean-checked-border-style", e.BooleanCheckedBoxShadow = "--framer-input-boolean-checked-box-shadow", e.BooleanCheckedTransition = "--framer-input-boolean-checked-transition", e.InvalidTextColor = "--framer-input-invalid-text-color", e.IconBackgroundImage = "--framer-input-icon-image", e.IconMaskImage = "--framer-input-icon-mask-image", e.IconColor = "--framer-input-icon-color", e.IconContent = "--framer-input-icon-content", e.WrapperHeight = "--framer-input-wrapper-height", e))(qb || {}), Jb = qb, Yb = (() => {
    function e(e2, t2) {
      let n2 = " ";
      for (let e3 in t2) {
        let r3 = t2[e3];
        V2(r3 !== void 0, "Encountered `undefined` in CSSDeclaration"), n2 += "".concat(e3.replace(/([A-Z])/gu, "-$1").toLowerCase(), ": ").concat(zo2(r3), "; ");
      }
      return e2 + " {" + n2 + "}";
    }
    return e.variable = (...e2) => {
      let t2 = e2[e2.length - 1];
      V2(t2 !== void 0, "Zero variables passed to `css.variable`");
      let n2 = t2.startsWith("--") ? "var(".concat(t2, ")") : t2;
      for (let t3 = e2.length - 2; t3 >= 0; t3--) n2 = "var(".concat(e2[t3], ", ").concat(n2, ")");
      return n2;
    }, e;
  })(), "".concat(Jb.BorderTopWidth).concat(Jb.BorderRightWidth).concat(Jb.BorderBottomWidth).concat(Jb.BorderLeftWidth), Xb = "--list-style-type", Zb = "--max-list-digits", Qb = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888], $b = { display: "flex", flexDirection: "column", justifyContent: "flex-start" }, ex = { display: "inline-block" }, tx = { display: "block" }, nx = ['\n        [data-framer-component-type="RichTextContainer"] {\n            display: '.concat($b.display, ";\n            flex-direction: ").concat($b.flexDirection, ";\n            justify-content: ").concat($b.justifyContent, ";\n            outline: none;\n            flex-shrink: 0;\n        }\n    "), "\n        p.framer-text,\n        div.framer-text,\n        figure.framer-text,\n        h1.framer-text,\n        h2.framer-text,\n        h3.framer-text,\n        h4.framer-text,\n        h5.framer-text,\n        h6.framer-text,\n        ol.framer-text,\n        ul.framer-text {\n            margin: 0;\n            padding: 0;\n        }\n    ", "\n        p.framer-text,\n        div.framer-text,\n        h1.framer-text,\n        h2.framer-text,\n        h3.framer-text,\n        h4.framer-text,\n        h5.framer-text,\n        h6.framer-text,\n        li.framer-text,\n        ol.framer-text,\n        ul.framer-text,\n        mark.framer-text,\n        span.framer-text:not([data-text-fill]) {\n            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));\n            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));\n            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));\n            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));\n            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));\n            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));\n            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));\n            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));\n            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));\n            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));\n            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));\n            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));\n            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));\n            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));\n            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));\n            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);\n            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);\n            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);\n            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);\n            font-feature-settings: var(--framer-font-open-type-features, initial);\n            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));\n            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));\n        }\n    ", "\n        mark.framer-text,\n        p.framer-text,\n        div.framer-text,\n        h1.framer-text,\n        h2.framer-text,\n        h3.framer-text,\n        h4.framer-text,\n        h5.framer-text,\n        h6.framer-text,\n        li.framer-text,\n        ol.framer-text,\n        ul.framer-text {\n            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));\n            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));\n            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));\n            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            p.framer-text,\n            div.framer-text,\n            h1.framer-text,\n            h2.framer-text,\n            h3.framer-text,\n            h4.framer-text,\n            h5.framer-text,\n            h6.framer-text,\n            li.framer-text,\n            ol.framer-text,\n            ul.framer-text,\n            span.framer-text:not([data-text-fill]) {\n                color: ".concat(Go2(["--framer-blockquote-text-color", "--framer-text-color"], "#000"), ";\n                -webkit-text-stroke-color: ").concat(Go2(["--framer-text-stroke-color"], "initial"), ";\n            }\n\n            mark.framer-text {\n                background-color: ").concat(Go2(["--framer-blockquote-text-background-color", "--framer-text-background-color"], "initial"), ";\n            }\n        }\n    "), "\n        .framer-fit-text .framer-text {\n            white-space: nowrap;\n            white-space-collapse: preserve;\n        }\n    ", "\n        strong.framer-text {\n            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));\n            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));\n            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));\n            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));\n        }\n    ", "\n        em.framer-text {\n            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));\n            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));\n            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));\n            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));\n        }\n    ", "\n        em.framer-text > strong.framer-text {\n            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));\n            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));\n            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));\n            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));\n        }\n    ", "\n        p.framer-text:not(:first-child),\n        div.framer-text:not(:first-child),\n        h1.framer-text:not(:first-child),\n        h2.framer-text:not(:first-child),\n        h3.framer-text:not(:first-child),\n        h4.framer-text:not(:first-child),\n        h5.framer-text:not(:first-child),\n        h6.framer-text:not(:first-child),\n        ol.framer-text:not(:first-child),\n        ul.framer-text:not(:first-child),\n        blockquote.framer-text:not(:first-child),\n        table.framer-text:not(:first-child),\n        figure.framer-text:not(:first-child),\n        .framer-image.framer-text:not(:first-child) {\n            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));\n        }\n    ", "\n        li.framer-text > ul.framer-text:nth-child(2),\n        li.framer-text > ol.framer-text:nth-child(2) {\n            margin-top: 0;\n        }\n    ", "\n        .framer-text[data-text-fill] {\n            display: ".concat(ex.display, ";\n            background-clip: text;\n            -webkit-background-clip: text;\n            /* make this a transparent color if you want to visualise the clipping  */\n            -webkit-text-fill-color: transparent;\n            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));\n            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));\n        }\n    "), "\n        code.framer-text,\n        code.framer-text span.framer-text:not([data-text-fill]) {\n            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));\n            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));\n            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));\n            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));\n            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));\n            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));\n            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            code.framer-text,\n            code.framer-text span.framer-text:not([data-text-fill]) {\n                color: ".concat(Go2(["--framer-blockquote-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n            }\n        }\n    "), "\n        blockquote.framer-text {\n            margin-block-start: initial;\n            margin-block-end: initial;\n            margin-inline-start: initial;\n            margin-inline-end: initial;\n            unicode-bidi: initial;\n        }\n    ", "\n        a.framer-text,\n        a.framer-text span.framer-text:not([data-text-fill]),\n        span.framer-text[data-nested-link],\n        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {\n            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */\n            color: inherit;\n            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));\n            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));\n            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));\n            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));\n            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));\n            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */\n            cursor: var(--framer-custom-cursors, pointer);\n            /* Don't inherit background styles from any parent text style. */\n            background-color: initial;\n            border-radius: var(--framer-link-text-background-radius, initial);\n            corner-shape: var(--framer-link-text-background-corner-shape, initial);\n            padding: var(--framer-link-text-background-padding, initial);\n        }\n    ", "\n        a.framer-text,\n        span.framer-text[data-nested-link] {\n            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));\n            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));\n            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));\n            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));\n            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));\n            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));\n            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));\n            /* Don't inherit background styles from any parent text style. */\n            background-color: var(--framer-link-text-background-color, initial);\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            a.framer-text,\n            span.framer-text[data-nested-link] {\n                color: ".concat(Go2(["--framer-link-text-color", "--framer-blockquote-text-color", "--framer-text-color"], "#000"), ";\n                background-color: ").concat(Go2(["--framer-link-text-background-color"], "initial"), ";\n                text-decoration-color: ").concat(Go2(["--framer-link-text-decoration-color", "--framer-text-decoration-color"], "currentcolor"), ";\n            }\n        }\n    "), "\n    code.framer-text a.framer-text,\n    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),\n    code.framer-text span.framer-text[data-nested-link],\n    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {\n        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));\n        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));\n        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));\n        color: inherit;\n        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));\n    }\n", "\n    code.framer-text a.framer-text,\n    code.framer-text span.framer-text[data-nested-link] {\n        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));\n    }\n", "\n    @supports not (color: color(display-p3 1 1 1)) {\n        code.framer-text a.framer-text,\n        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),\n        code.framer-text span.framer-text[data-nested-link],\n        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {\n            color: ".concat(Go2(["--framer-link-text-color", "--framer-blockquote-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n        }\n    }\n"), "\n        a.framer-text:hover,\n        a.framer-text:hover span.framer-text:not([data-text-fill]),\n        span.framer-text[data-nested-link]:hover,\n        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {\n            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));\n            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));\n            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));\n            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));\n            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));\n            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));\n            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));\n            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));\n        }\n    ", "\n        a.framer-text:hover,\n        span.framer-text[data-nested-link]:hover {\n            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));\n            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));\n            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));\n            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));\n            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));\n            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));\n            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));\n            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));\n        }\n    ", "\n    @supports not (color: color(display-p3 1 1 1)) {\n        a.framer-text:hover,\n        span.framer-text[data-nested-link]:hover {\n            color: ".concat(Go2(["--framer-link-hover-text-color", "--framer-link-text-color", "--framer-blockquote-text-color", "--framer-text-color"], "#000"), ";\n            background-color: ").concat(Go2(["--framer-link-hover-text-background-color", "--framer-link-text-background-color", "--framer-text-background-color"], "initial"), ";\n            text-decoration-color: ").concat(Go2(["--framer-link-hover-text-decoration-color", "--framer-link-text-decoration-color", "--framer-text-decoration-color"], "currentcolor"), ";\n        }\n    }\n    "), "\n        code.framer-text a.framer-text:hover,\n        code.framer-text span.framer-text[data-nested-link]:hover {\n            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));\n        }\n    ", "\n    @supports not (color: color(display-p3 1 1 1)) {\n        code.framer-text a.framer-text:hover,\n        code.framer-text span.framer-text[data-nested-link]:hover {\n            color: ".concat(Go2(["--framer-link-hover-text-color", "--framer-link-text-color", "--framer-blockquote-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n        }\n    }\n   "), "\n        a.framer-text[data-framer-page-link-current],\n        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),\n        span.framer-text[data-framer-page-link-current],\n        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {\n            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));\n            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));\n            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));\n            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));\n            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));\n            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));\n            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));\n            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));\n        }\n    ", "\n        a.framer-text[data-framer-page-link-current],\n        span.framer-text[data-framer-page-link-current] {\n            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));\n            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));\n            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));\n            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));\n            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));\n            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));\n            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));\n            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            a.framer-text[data-framer-page-link-current],\n            span.framer-text[data-framer-page-link-current]{\n                color: ".concat(Go2(["--framer-link-current-text-color", "--framer-link-text-color", "--framer-text-color"], "#000"), ";\n                background-color: ").concat(Go2(["--framer-link-current-text-background-color", "--framer-link-text-background-color", "--framer-text-background-color"], "initial"), ";\n                text-decoration-color: ").concat(Go2(["--framer-link-current-text-decoration-color", "--framer-link-text-decoration-color", "--framer-text-decoration-color"], "currentcolor"), ";\n            }\n        }\n    "), "\n        code.framer-text a.framer-text[data-framer-page-link-current],\n        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),\n        code.framer-text span.framer-text[data-framer-page-link-current],\n        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {\n            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));\n            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));\n            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));\n            color: inherit;\n            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));\n        }\n    ", "\n        code.framer-text a.framer-text[data-framer-page-link-current],\n        code.framer-text span.framer-text[data-framer-page-link-current] {\n            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            code.framer-text a.framer-text[data-framer-page-link-current],\n            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),\n            code.framer-text span.framer-text[data-framer-page-link-current],\n            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {\n                color: ".concat(Go2(["--framer-link-current-text-color", "--framer-link-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n                background-color: ").concat(Go2(["--framer-link-current-text-background-color", "--framer-link-text-background-color", "--framer-text-background-color"], "initial"), ";\n            }\n        }\n    "), "\n        a.framer-text[data-framer-page-link-current]:hover,\n        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),\n        span.framer-text[data-framer-page-link-current]:hover,\n        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {\n            color: inherit;\n            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));\n            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));\n            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));\n            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));\n            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));\n            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));\n            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));\n            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));\n        }\n    ", "\n        a.framer-text[data-framer-page-link-current]:hover,\n        span.framer-text[data-framer-page-link-current]:hover {\n            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));\n            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));\n            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));\n            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));\n            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));\n            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));\n            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));\n            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            a.framer-text[data-framer-page-link-current]:hover,\n            span.framer-text[data-framer-page-link-current]:hover {\n                color: ".concat(Go2(["--framer-link-hover-text-color", "--framer-link-current-text-color", "--framer-link-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n                background-color: ").concat(Go2(["--framer-link-hover-text-background-color", "--framer-link-current-text-background-color", "--framer-link-text-background-color"], "initial"), ";\n                text-decoration-color: ").concat(Go2(["--framer-link-hover-text-decoration-color", "--framer-link-current-text-decoration-color", "--framer-link-text-decoration-color", "--framer-text-decoration-color"], "currentcolor"), ";\n            }\n        }\n    "), "\n        code.framer-text a.framer-text[data-framer-page-link-current]:hover,\n        code.framer-text span.framer-text[data-framer-page-link-current]:hover {\n            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));\n        }\n    ", "\n        @supports not (color: color(display-p3 1 1 1)) {\n            code.framer-text a.framer-text[data-framer-page-link-current]:hover,\n            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),\n            code.framer-text span.framer-text[data-framer-page-link-current]:hover,\n            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {\n                color: ".concat(Go2(["--framer-link-hover-text-color", "--framer-link-current-text-color", "--framer-link-text-color", "--framer-code-text-color", "--framer-text-color"], "#000"), ";\n                background-color: ").concat(Go2(["--framer-link-hover-text-background-color", "--framer-link-current-text-background-color", "--framer-link-text-background-color"], "initial"), ";\n            }\n        }\n    "), "\n        .framer-image.framer-text {\n            display: ".concat(tx.display, ";\n            max-width: 100%;\n            height: auto;\n        }\n    "), "\n        .text-styles-preset-reset.framer-text {\n            --framer-font-family: Inter, Inter Placeholder, sans-serif;\n            --framer-font-style: normal;\n            --framer-font-weight: 500;\n            --framer-text-color: #000;\n            --framer-font-size: 16px;\n            --framer-letter-spacing: 0;\n            --framer-text-transform: none;\n            --framer-text-decoration: none;\n            --framer-text-decoration-style: none;\n            --framer-text-decoration-color: none;\n            --framer-text-decoration-thickness: none;\n            --framer-text-decoration-skip-ink: none;\n            --framer-text-decoration-offset: none;\n            --framer-line-height: 1.2em;\n            --framer-text-alignment: start;\n            --framer-font-open-type-features: normal;\n            --framer-text-background-color: initial;\n            --framer-text-background-radius: initial;\n            --framer-text-background-corner-shape: initial;\n            --framer-text-background-padding: initial;\n        }\n    ", "\n        ol.framer-text {\n            --list-style-type: decimal;\n        }\n    ", "\n        ul.framer-text,\n        ol.framer-text {\n            padding-inline-start: 0;\n            position: relative;\n        }\n    ", "\n        li.framer-text {\n            counter-increment: list-item;\n            list-style: none;\n            padding-inline-start: 2ch;\n        }\n    ", "\n        ol.framer-text > li.framer-text {\n            padding-inline-start: calc(calc(var(".concat(Zb, ", 1) + 1) * 1ch);\n        }\n    "), '\n        ol.framer-text > li.framer-text::before {\n            position: absolute;\n            inset-inline-start: 0;\n            content: counter(list-item, var(--list-style-type)) ".";\n            font-variant-numeric: tabular-nums;\n        }\n    ', '\n        ul.framer-text > li.framer-text::before {\n            position: absolute;\n            inset-inline-start: 0;\n            content: "\u2022";\n        }\n    ', "\n        .framer-table-wrapper {\n            overflow-x: auto;\n        }\n    ", "\n        table.framer-text,\n        .framer-table-wrapper table.framer-text {\n            border-collapse: separate;\n            border-spacing: 0;\n            table-layout: auto;\n            word-break: normal;\n            width: 100%;\n        }\n    ", "\n        td.framer-text,\n        th.framer-text {\n            min-width: 16ch;\n            overflow-wrap: anywhere;\n            vertical-align: top;\n        }\n    ", "\n        ".concat(Ko2('.framer-text-module[data-width="fill"]', ":first-child"), " {\n            width: 100% !important;\n        }\n    ")], rx = "--text-truncation-display-inline-for-safari-16", ix = "--text-truncation-display-none-for-safari-16", ax = "--text-truncation-line-break-for-safari-16", ox = ["div.framer-text", "p.framer-text", "h1.framer-text", "h2.framer-text", "h3.framer-text", "h4.framer-text", "h5.framer-text", "h6.framer-text", "ol.framer-text", "ul.framer-text", "li.framer-text", "blockquote.framer-text", ".framer-text.framer-image"], sx = "(background: -webkit-named-image(i))", cx = "(contain-intrinsic-size: inherit)", lx = ["@supports ".concat(sx, " and (not ").concat(cx, ") {\n        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */\n        ").concat(ox.join(", "), " { display: var(").concat(rx, ", revert) }\n\n        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */\n        ").concat(ox.map((e) => "".concat(e, "::after")).join(", "), " { content: var(").concat(ax, "); white-space: pre; }\n\n        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */\n        .framer-text.framer-text-module,\n        .framer-text.framer-table-wrapper { display: var(").concat(ix, ", revert) }\n\n        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */\n        p.framer-text[data-text-fill] { display: var(").concat(rx, ", ").concat(ex.display, ") }\n    }")], ux = "--framer-will-change-override", dx = "--framer-will-change-effect-override", fx = "--framer-will-change-filter-override", px = "--overflow-clip-fallback", mx = "--one-if-corner-shape-supported", hx = (e) => {
    let t2 = ['[data-framer-component-type="Text"] { cursor: inherit; }', "[data-framer-component-text-autosized] * { white-space: pre; }", '\n[data-framer-component-type="Text"] > * {\n    text-align: var(--framer-text-alignment, start);\n}', '\n[data-framer-component-type="Text"] span span,\n[data-framer-component-type="Text"] p span,\n[data-framer-component-type="Text"] h1 span,\n[data-framer-component-type="Text"] h2 span,\n[data-framer-component-type="Text"] h3 span,\n[data-framer-component-type="Text"] h4 span,\n[data-framer-component-type="Text"] h5 span,\n[data-framer-component-type="Text"] h6 span {\n    display: block;\n}', '\n[data-framer-component-type="Text"] span span span,\n[data-framer-component-type="Text"] p span span,\n[data-framer-component-type="Text"] h1 span span,\n[data-framer-component-type="Text"] h2 span span,\n[data-framer-component-type="Text"] h3 span span,\n[data-framer-component-type="Text"] h4 span span,\n[data-framer-component-type="Text"] h5 span span,\n[data-framer-component-type="Text"] h6 span span {\n    display: unset;\n}', '\n[data-framer-component-type="Text"] div div span,\n[data-framer-component-type="Text"] a div span,\n[data-framer-component-type="Text"] span span span,\n[data-framer-component-type="Text"] p span span,\n[data-framer-component-type="Text"] h1 span span,\n[data-framer-component-type="Text"] h2 span span,\n[data-framer-component-type="Text"] h3 span span,\n[data-framer-component-type="Text"] h4 span span,\n[data-framer-component-type="Text"] h5 span span,\n[data-framer-component-type="Text"] h6 span span,\n[data-framer-component-type="Text"] a {\n    font-family: var(--font-family);\n    font-style: var(--font-style);\n    font-weight: min(calc(var(--framer-font-weight-increase, 0) + var(--font-weight, 400)), 900);\n    color: var(--text-color);\n    letter-spacing: var(--letter-spacing);\n    font-size: var(--font-size);\n    text-transform: var(--text-transform);\n    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);\n    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);\n    --text-underline-offset: var(--framer-text-decoration-offset);\n    line-height: var(--line-height);\n}', '\n[data-framer-component-type="Text"] div div span,\n[data-framer-component-type="Text"] a div span,\n[data-framer-component-type="Text"] span span span,\n[data-framer-component-type="Text"] p span span,\n[data-framer-component-type="Text"] h1 span span,\n[data-framer-component-type="Text"] h2 span span,\n[data-framer-component-type="Text"] h3 span span,\n[data-framer-component-type="Text"] h4 span span,\n[data-framer-component-type="Text"] h5 span span,\n[data-framer-component-type="Text"] h6 span span,\n[data-framer-component-type="Text"] a {\n    --font-family: var(--framer-font-family);\n    --font-style: var(--framer-font-style);\n    --font-weight: var(--framer-font-weight);\n    --text-color: var(--framer-text-color);\n    --letter-spacing: var(--framer-letter-spacing);\n    --font-size: var(--framer-font-size);\n    --text-transform: var(--framer-text-transform);\n    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);\n    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);\n    --text-underline-offset: var(--framer-text-decoration-offset);\n    --line-height: var(--framer-line-height);\n}', '\n[data-framer-component-type="Text"] a,\n[data-framer-component-type="Text"] a div span,\n[data-framer-component-type="Text"] a span span span,\n[data-framer-component-type="Text"] a p span span,\n[data-framer-component-type="Text"] a h1 span span,\n[data-framer-component-type="Text"] a h2 span span,\n[data-framer-component-type="Text"] a h3 span span,\n[data-framer-component-type="Text"] a h4 span span,\n[data-framer-component-type="Text"] a h5 span span,\n[data-framer-component-type="Text"] a h6 span span {\n    --font-family: var(--framer-link-font-family, var(--framer-font-family));\n    --font-style: var(--framer-link-font-style, var(--framer-font-style));\n    --font-weight: var(--framer-link-font-weight, var(--framer-font-weight));\n    --text-color: var(--framer-link-text-color, var(--framer-text-color));\n    --font-size: var(--framer-link-font-size, var(--framer-font-size));\n    --text-transform: var(--framer-link-text-transform, var(--framer-text-transform));\n    --text-decoration: var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid)) var(--framer-link-text-decoration, var(--framer-text-decoration, none)) var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor)) var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto));\n    --text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink));\n    --text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset));\n}', '\n[data-framer-component-type="Text"] a:hover,\n[data-framer-component-type="Text"] a div span:hover,\n[data-framer-component-type="Text"] a span span span:hover,\n[data-framer-component-type="Text"] a p span span:hover,\n[data-framer-component-type="Text"] a h1 span span:hover,\n[data-framer-component-type="Text"] a h2 span span:hover,\n[data-framer-component-type="Text"] a h3 span span:hover,\n[data-framer-component-type="Text"] a h4 span span:hover,\n[data-framer-component-type="Text"] a h5 span span:hover,\n[data-framer-component-type="Text"] a h6 span span:hover {\n    --font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family)));\n    --font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style)));\n    --font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));\n    --text-color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color)));\n    --font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size)));\n    --text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));\n    --text-decoration: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));\n    --text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));\n    --text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));\n}', '\n[data-framer-component-type="Text"].isCurrent a,\n[data-framer-component-type="Text"].isCurrent a div span,\n[data-framer-component-type="Text"].isCurrent a span span span,\n[data-framer-component-type="Text"].isCurrent a p span span,\n[data-framer-component-type="Text"].isCurrent a h1 span span,\n[data-framer-component-type="Text"].isCurrent a h2 span span,\n[data-framer-component-type="Text"].isCurrent a h3 span span,\n[data-framer-component-type="Text"].isCurrent a h4 span span,\n[data-framer-component-type="Text"].isCurrent a h5 span span,\n[data-framer-component-type="Text"].isCurrent a h6 span span {\n    --font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family)));\n    --font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style)));\n    --font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));\n    --text-color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color)));\n    --font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size)));\n    --text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));\n    --text-decoration: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));\n    --text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));\n    --text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));\n}'], n2 = ['[data-framer-component-type="Scroll"]::-webkit-scrollbar { display: none; }', '[data-framer-component-type="ScrollContentWrapper"] > * { position: relative; }'], r3 = ['[data-framer-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }', '[data-framer-component-type="NativeScroll"] > * { position: relative; }', '[data-framer-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }', '[data-framer-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }', '[data-framer-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }', '[data-framer-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }', '[data-framer-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }', '[data-framer-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }'], i = ['[data-framer-cursor="pointer"] { cursor: pointer; }', '[data-framer-cursor="grab"] { cursor: grab; }', '[data-framer-cursor="grab"]:active { cursor: grabbing; }'], a2 = ['[data-framer-component-type="Frame"] *, [data-framer-component-type="Stack"] * { pointer-events: auto; }', "[data-framer-generated] * { pointer-events: unset }"], o = ['[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }', '[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }', '[data-hide-scrollbars="true"] { scrollbar-width: none; }'], s = "(background: -webkit-named-image(i))", c = (e2) => e2 ? ["body { ".concat(ux, ": none; }"), "@supports ".concat(s, " and (not (grid-template-rows: subgrid)) { body { ").concat(ux, ": transform; } }")] : ["body { ".concat(ux, ": none; ").concat(dx, ": none; }")], l = (e2) => e2 ? ["body { ".concat(fx, ": none; }"), "@supports ".concat(s, " and (not (position-area: top right)) { body { ").concat(fx, ": filter; } }")] : ["body { ".concat(fx, ": none; }")], u = (e2) => e2 ? a2 : [], d = "@supports (not (overflow: clip)) {\n        :root { ".concat(px, ": hidden; }\n    }"), f = "@supports (corner-shape: superellipse(2)) { :root { ".concat(mx, ": 1 } }");
    return [...c(e), ...l(e), "[data-framer-component-type] { position: absolute; }", ...t2, ...nx, ...Kb, '\n[data-framer-component-type="Stack"]:not([data-framer-generated]) > *,\n[data-framer-component-type="Stack"]:not([data-framer-generated]) > [data-framer-component-type] {\n    position: relative;\n}', '\nNavigationContainer\n[data-framer-component-type="NavigationContainer"] > *,\n[data-framer-component-type="NavigationContainer"] > [data-framer-component-type] {\n    position: relative;\n}', ...n2, ...r3, '[data-framer-component-type="PageContentWrapper"] > *, [data-framer-component-type="PageContentWrapper"] > [data-framer-component-type] { position: relative; }', '[data-framer-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }', '[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }', ...i, ...u(e), ".svgContainer svg { display: block; }", '[data-reset="button"] {\n        border-width: 0;\n        padding: 0;\n        background: none;\n}', ...o, d, ".framer-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }", ...lx, f];
  }, gx = Io2(() => hx(!1)), _x = Io2(() => hx(!0)), vx = Tn2(), yx = y.createContext(!1), bx = class {
    sharedResizeObserver;
    callbacks = /* @__PURE__ */ new WeakMap();
    constructor() {
      this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
    }
    updateResizedElements(e) {
      for (let t2 of e) {
        let e2 = this.callbacks.get(t2.target);
        e2 && e2(t2.contentRect);
      }
    }
    observeElementWithCallback(e, t2) {
      this.sharedResizeObserver.observe(e), this.callbacks.set(e, t2);
    }
    unobserve(e) {
      this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e);
    }
  }, xx = On2() ? new bx() : void 0, Sx = "data-framer-size-compatibility-wrapper", Cx = "0.000001px", wx = " translateZ(".concat(Cx, ")"), Tx = An2() || En2() || jn2(), Ex = /* @__PURE__ */ (() => {
    class e extends Ce {
      static defaultProps = {};
      static applyWillChange(e2, t2, n2) {
        e2.willChangeTransform && (n2 ? cs2(t2) : ls2(t2));
      }
      layerElement = null;
      setLayerElement = (e2) => {
        this.layerElement = e2;
      };
      shouldComponentUpdate(e2, t2) {
        return e2._needsMeasure || this.state !== t2 || !Tt2(this.props, e2);
      }
      componentDidUpdate(e2) {
        mb(this.props).clip && mb(this.props).radius === 0 && mb(e2).radius !== 0 && ds2(this.layerElement, "overflow", "hidden", !1);
      }
    }
    return e;
  })(), Dx = (e) => {
    let t2 = 0, n2, r3;
    if (e.length === 0) return t2;
    for (n2 = 0; n2 < e.length; n2++) r3 = e.charCodeAt(n2), t2 = (t2 << 5) - t2 + r3, t2 |= 0;
    return t2;
  }, Ox = { hueRotate: (e, t2) => J2.toHslString(J2.hueRotate(J2(e), t2)), setAlpha: (e, t2) => J2.toRgbString(J2.alpha(J2(e), t2)), getAlpha: (e) => {
    let t2 = ma2(e);
    return t2 ? t2.a : 1;
  }, multiplyAlpha: (e, t2) => J2.toRgbString(J2.multiplyAlpha(J2(e), t2)), toHexValue: (e) => J2.toHex(J2(e)).toUpperCase(), toHex: (e) => J2.toHexString(J2(e)).toUpperCase(), toRgb: (e) => J2.toRgb(J2(e)), toRgbString: (e) => J2.toRgbString(J2(e)), toHSV: (e) => J2.toHsv(J2(e)), toHSL: (e) => J2.toHsl(J2(e)), toHslString: (e) => J2.toHslString(J2(e)), toHsvString: (e) => J2.toHsvString(J2(e)), hsvToHSLString: (e) => J2.toHslString(J2(na2(e.h, e.s, e.v, e.a))), hsvToHexValue: (e) => J2.toHex(J2(na2(e.h, e.s, e.v, e.a))).toUpperCase(), hsvToHex: (e) => J2.toHexString(J2(na2(e.h, e.s, e.v, e.a))).toUpperCase(), hsvToRgbString: (e) => J2.toRgbString(J2(na2(e.h, e.s, e.v, e.a))), hsvToString: (e) => na2(e.h, e.s, e.v), rgbaToString: (e) => J2.toRgbString(J2(e)), rgbToHexValue: (e) => J2.toHex(J2(e)), rgbToHexString: (e) => J2.toHexString(J2(e)), hslToString: (e) => J2.toHslString(J2(e)), hslToRgbString: (e) => J2.toRgbString(J2(e)), toColorPickerSquare: (e) => J2.toRgbString(J2({ h: e, s: 1, l: 0.5, a: 1 })), isValid: (e) => J2(e).isValid !== !1, equals: (e, t2) => J2.isP3String(e) || J2.isP3String(t2) ? e === t2 : (typeof e == "string" && (e = J2(e)), typeof t2 == "string" && (t2 = J2(t2)), J2.equal(e, t2)), toHexOrRgbaString: (e) => {
    let t2 = J2(e);
    return t2.a === 1 ? J2.toHexString(t2) : J2.toRgbString(t2);
  }, toFormatString: (e) => J2.isP3String(e) ? e : J2.toRgbString(J2(e)) }, kx = /var\(.+\)/u, Ax = /* @__PURE__ */ new Map(), jx = ["stops"], Mx = ["start", "end"], Nx = ["angle", "alpha"], Px = { isLinearGradient: (e) => B2(e) && Nx.every((t2) => t2 in e) && (ys2(e) || vs2(e)), hash: (e) => e.angle ^ _s2(e, e.alpha), toCSS: (e, t2, n2) => {
    let r3 = gs2(e, e.alpha), i = t2 === void 0 ? e.angle : t2;
    return "linear-gradient(".concat(Math.round(i), "deg, ").concat(r3.map((e2) => "".concat(n2?.(e2.value) ?? e2.value, " ").concat(e2.position * 100, "%")).join(", "), ")");
  } }, Fx = ["widthFactor", "heightFactor", "centerAnchorX", "centerAnchorY", "alpha"], Ix = { isRadialGradient: (e) => B2(e) && Fx.every((t2) => t2 in e) && (ys2(e) || vs2(e)), hash: (e) => e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ _s2(e, e.alpha), toCSS: (e, t2) => {
    let { alpha: n2, widthFactor: r3, heightFactor: i, centerAnchorX: a2, centerAnchorY: o } = e, s = gs2(e, n2), c = s.map((e2, n3) => {
      let r4 = s[n3 + 1], i2 = e2.position === 1 && r4?.position === 1 ? e2.position - 1e-4 : e2.position;
      return "".concat(t2?.(e2.value) ?? e2.value, " ").concat(i2 * 100, "%");
    });
    return "radial-gradient(".concat(r3 * 100, "% ").concat(i * 100, "% at ").concat(a2 * 100, "% ").concat(o * 100, "%, ").concat(c.join(", "), ")");
  } }, Lx = ["onClick", "onDoubleClick", "onMouse", "onMouseDown", "onMouseUp", "onTapDown", "onTap", "onTapUp", "onPointer", "onPointerDown", "onPointerUp", "onTouch", "onTouchDown", "onTouchUp"], Rx = /* @__PURE__ */ new Set([...Lx, ...Lx.map((e) => "".concat(e, "Capture"))]), zx = "overflow", Bx = { x: 0, y: 0, width: 200, height: 200 }, Vx = /* @__PURE__ */ new Set(["width", "height", "opacity", "overflow", "radius", "background", "color", "x", "y", "z", "rotate", "rotateX", "rotateY", "rotateZ", "scale", "scaleX", "scaleY", "skew", "skewX", "skewY", "originX", "originY", "originZ"]), Hx = Fe(function(e, n2) {
    let { name: r3, center: i, border: a2, _border: o, __portal: s } = e, { props: c, children: u } = Qo2(e), d = As2(c), f = es2(e), p = Ts2(e), m = Qe(null), h = n2 ?? m, _ = { "data-framer-component-type": e.componentType ?? "Frame", "data-framer-cursor": p, "data-framer-highlight": p === "pointer" || void 0, "data-layoutid": f, "data-framer-offset-parent-id": mb(e)["data-framer-offset-parent-id"] };
    !js2(e) && r3 && (mb(_)["data-framer-name"] = r3);
    let [v, y2] = ks2(c), b = Os2(c), x = No2(b);
    i && !(y2 && !x && xo2(b)) ? (d.transformTemplate ||= $o2(i), Object.assign(_, Xo2(i))) : d.transformTemplate ||= void 0, os2(e, h);
    let S = oo2(e), C = Ms2(c, b, y2, He(yx)), T = jo2(ht(pt, { children: [S ? mt(no2, { alt: e.alt ?? "", image: S, containerSize: y2 ?? void 0, nodeId: e.id && Zo2(e.id), layoutId: f }) : null, u, mt(io2, { ...o, border: a2, layoutId: f })] }), C), E2 = Fo2(e.as), D2 = Po2(S);
    return e.fitImageDimension && D2 && (v[e.fitImageDimension] = "auto", v.aspectRatio = D2.width / D2.height), ht(E2, { ..._, ...d, layoutId: f, style: v, ref: h, children: [T, s] });
  }), Ux = Jo2(Fe(function(e, t2) {
    let { visible: n2 = !0 } = e;
    return n2 ? mt(Hx, { ...e, ref: t2 }) : null;
  })), Wx = "__LAYOUT_TREE_ROOT", Gx = y.createContext({ schedulePromoteTree: () => {
  }, scheduleProjectionDidUpdate: () => {
  }, initLead: () => {
  } }), Kx = class extends Ce {
    shouldAnimate = !1;
    transition;
    lead;
    follow;
    scheduledPromotion = !1;
    scheduledDidUpdate = !1;
    getSnapshotBeforeUpdate() {
      if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
      let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
      return this.lead.projectionNodes.forEach((t2) => {
        t2?.promote({ needsReset: e, transition: this.shouldAnimate ? this.transition : void 0, preserveFollowOpacity: t2.options.layoutId === Wx && !this.follow?.isExiting });
      }), this.shouldAnimate ? this.follow.layoutMaybeMutated = !0 : this.scheduleProjectionDidUpdate(), this.lead.layoutMaybeMutated = !1, this.transition = void 0, this.scheduledPromotion = !1, null;
    }
    componentDidUpdate() {
      if (!this.lead) return null;
      this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
    }
    scheduleProjectionDidUpdate = () => {
      this.scheduledDidUpdate = !0;
    };
    schedulePromoteTree = (e, t2, n2) => {
      this.follow = this.lead, this.shouldAnimate = n2, this.lead = e, this.transition = t2, this.scheduledPromotion = !0;
    };
    initLead = (e, t2) => {
      this.follow = this.lead, this.lead = e, this.follow && t2 && (this.follow.layoutMaybeMutated = !0);
    };
    sharedLayoutContext = { schedulePromoteTree: this.schedulePromoteTree, scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate, initLead: this.initLead };
    render() {
      return mt(Gx.Provider, { value: this.sharedLayoutContext, children: this.props.children });
    }
  }, qx = { width: "100%", height: "100%", backgroundColor: "none" }, Jx = class {
    sharedIntersectionObserver;
    callbacks = /* @__PURE__ */ new WeakMap();
    constructor(e) {
      this.sharedIntersectionObserver = new IntersectionObserver(this.intersectionObserverCallback.bind(this), e);
    }
    intersectionObserverCallback(e, t2) {
      for (let n2 of e) {
        let e2 = this.callbacks.get(n2.target);
        e2 && e2(n2, t2);
      }
    }
    observeElementWithCallback(e, t2) {
      this.sharedIntersectionObserver && (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t2));
    }
    unobserve(e) {
      this.sharedIntersectionObserver && (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
    }
    get root() {
      return this.sharedIntersectionObserver?.root;
    }
  }, Yx = je(/* @__PURE__ */ new Map()), Xx = typeof IntersectionObserver > "u" ? o_ : Bs2, Zx = Array(100).fill(void 0).map((e, t2) => t2 * 0.01), Qx = y.createContext(null), $x = class extends Ce {
    layoutMaybeMutated = !1;
    projectionNodes = /* @__PURE__ */ new Map();
    rootProjectionNode;
    isExiting;
    componentDidMount() {
      this.props.isLead && this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
    }
    shouldComponentUpdate(e) {
      let { isLead: t2, isExiting: n2, isOverlayed: r3, animatesLayout: i, transition: a2, sharedLayoutContext: o } = e;
      if (this.isExiting = n2, t2 === void 0) return !0;
      let s = !this.props.isLead && t2, c = this.props.isExiting && !n2, l = s || c, u = !!this.props.isLead && !t2, d = this.props.isOverlayed !== r3;
      return (l || u) && this.projectionNodes.forEach((e2) => e2?.willUpdate()), l ? o.schedulePromoteTree(this, a2, !!i) : d && o.scheduleProjectionDidUpdate(), !!l && !!i;
    }
    shouldPreserveFollowOpacity = (e) => e.options.layoutId === Wx && !this.props.isExiting;
    switchLayoutGroupContext = { register: (e) => this.addChild(e), deregister: (e) => this.removeChild(e), transition: this.props.isLead !== void 0 && this.props.animatesLayout ? this.props.transition : void 0, shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity };
    addChild(e) {
      let t2 = e.options.layoutId;
      t2 && (this.projectionNodes.set(t2, e), this.setRootChild(e));
    }
    setRootChild(e) {
      if (!this.rootProjectionNode) return this.rootProjectionNode = e;
      this.rootProjectionNode = this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
    }
    removeChild(e) {
      let t2 = e.options.layoutId;
      t2 && this.projectionNodes.delete(t2);
    }
    render() {
      return mt(pf.Provider, { value: this.switchLayoutGroupContext, children: this.props.children });
    }
  }, eS = (e) => {
    let t2 = y.useContext(Gx);
    return mt($x, { ...e, sharedLayoutContext: t2 });
  }, tS = y.createContext(!0), nS = je({ register: () => {
  }, deregister: () => {
  } }), rS = ({ isCurrent: e, isOverlayed: t2, children: n2 }) => {
    let r3 = Ks2(), i = Qe({ register: Ve((e2) => {
      if (r3.has(e2)) {
        console.warn("NavigationTargetWrapper: already registered");
        return;
      }
      r3.set(e2, void 0);
    }, [r3]), deregister: Ve((e2) => {
      r3.get(e2)?.(), r3.delete(e2);
    }, [r3]) }).current;
    return Ge(() => (r3.forEach((n3, i2) => {
      let a2 = i2(e, t2);
      r3.set(i2, Je3(a2) ? a2 : void 0);
    }), () => {
      r3.forEach((e2, t3) => {
        e2 && (e2(), r3.set(t3, void 0));
      });
    }), [e, t2, r3]), mt(nS.Provider, { value: i, children: n2 });
  }, iS = y.memo(function({ isLayeredContainer: e, isCurrent: n2, isPrevious: r3, isOverlayed: i = !1, visible: a2, transitionProps: o, children: s, backdropColor: u, onTapBackdrop: d, backfaceVisible: f, exitBackfaceVisible: p, animation: m, exitAnimation: h, instant: _, initialProps: v, exitProps: y2, position: b = { top: 0, right: 0, bottom: 0, left: 0 }, withMagicMotion: x, index: S, areMagicMotionLayersPresent: C, id: T, isInitial: E2 }) {
    let D2 = Cp(), O2 = He(Ns), { persistLayoutIdCache: k2 } = He(cb), A2 = Qe({ wasCurrent: void 0, wasPrevious: !1, wasBeingRemoved: !1, wasReset: !0, origins: Ys2({}, v, o) }), ee = Qe(null), j2 = O2 !== null && !O2.isPresent;
    n2 && A2.current.wasCurrent === void 0 && k2(), Ge(() => {
      if (e || !D2) return;
      if (j2) {
        A2.current = { ...A2.current, wasBeingRemoved: j2 };
        return;
      }
      let { wasPrevious: t2, wasCurrent: i2 } = A2.current, a3 = n2 && !i2 || !j2 && A2.current.wasBeingRemoved && n2, s2 = r3 && !t2, c = Ys2(A2.current.origins, v, o), l = A2.current.wasReset;
      a3 || s2 ? (D2.stop(), D2.start({ zIndex: S, ...c, ...o }), l = !1) : l === !1 && (D2.stop(), D2.set({ zIndex: S, ...aS, opacity: 0 }), l = !0), A2.current = { wasCurrent: !!n2, wasPrevious: !!r3, wasBeingRemoved: !1, wasReset: l, origins: c };
    }, [n2, r3, j2]);
    let te2 = _ ? { type: !1 } : "velocity" in m ? { ...m, velocity: 0 } : m, M2 = _ ? { type: !1 } : h || m, N2 = { ...b };
    (N2.left === void 0 || N2.right === void 0) && (N2.width = "auto"), (N2.top === void 0 || N2.bottom === void 0) && (N2.height = "auto");
    let ne2 = (Xs2(o) || Xs2(v)) && (e || n2 || r3) ? 1200 : void 0, re2 = { ...aS, ...A2.current.origins }, P2 = e ? { initial: { ...re2, ...v }, animate: { ...re2, ...o, transition: te2 }, exit: { ...re2, ...y2, transition: m } } : { animate: D2, exit: { ...re2, ...y2, transition: M2 } }, ie2 = !(j2 || C === !1), ae2 = !!n2 && ie2, oe2 = n2 && E2;
    return ht(Ux, { "data-framer-component-type": "NavigationContainerWrapper", width: "100%", height: "100%", style: { position: "absolute", transformStyle: "flat", backgroundColor: "transparent", overflow: "hidden", zIndex: e || j2 || n2 && x ? S : void 0, pointerEvents: void 0, visibility: a2 ? "visible" : "hidden", perspective: ne2 }, children: [e && mt(Ux, { width: "100%", height: "100%", "data-framer-component-type": "NavigationContainerBackdrop", transition: m, initial: { opacity: _ && a2 ? 1 : 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, backgroundColor: u || "transparent", onTap: j2 ? void 0 : d }), mt(Ux, { ...N2, ...P2, transition: { default: te2, originX: { type: !1 }, originY: { type: !1 }, originZ: { type: !1 } }, backgroundColor: "transparent", backfaceVisible: j2 ? p : f, "data-framer-component-type": "NavigationContainer", "data-framer-is-current-navigation-target": !!n2, style: { pointerEvents: void 0, opacity: oe2 || e || n2 && x ? 1 : 0 }, "data-is-present": ie2 ? void 0 : !1, ref: ee, children: mt(Qx.Provider, { value: ee, children: mt(tS.Provider, { value: ae2, children: mt(rS, { isCurrent: ae2, isOverlayed: i, children: mt(eS, { isLead: n2, animatesLayout: !!x, transition: te2, isExiting: !ie2, isOverlayed: i, id: T, children: s }) }) }) }) })] });
  }, Js2), aS = { x: 0, y: 0, z: 0, rotate: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, scaleX: 1, scaleY: 1, scaleZ: 1, skew: 0, skewX: 0, skewY: 0, originX: 0.5, originY: 0.5, originZ: 0, opacity: 1 }, oS = class {
    warning = () => {
      Hi2("The Navigator API is only available inside of Framer: https://www.framer.com/");
    };
    goBack = () => this.warning();
    instant = () => this.warning();
    fade = () => this.warning();
    push = () => this.warning();
    modal = () => this.warning();
    overlay = () => this.warning();
    flip = () => this.warning();
    customTransition = () => this.warning();
    magicMotion = () => this.warning();
  }, sS = je(new oS()), cS = { Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } }, PushLeft: { exit: { x: "-30%" }, enter: { x: "100%" } }, PushRight: { exit: { x: "30%" }, enter: { x: "-100%" } }, PushUp: { exit: { y: "-30%" }, enter: { y: "100%" } }, PushDown: { exit: { y: "30%" }, enter: { y: "-100%" } }, Instant: { animation: { type: !1 }, enter: { opacity: 0 } }, Modal: { overCurrentContext: !0, goBackOnTapOutside: !0, position: { center: !0 }, enter: { opacity: 0, scale: 1.2 } }, OverlayLeft: { overCurrentContext: !0, goBackOnTapOutside: !0, position: { right: 0, top: 0, bottom: 0 }, enter: { x: "100%" } }, OverlayRight: { overCurrentContext: !0, goBackOnTapOutside: !0, position: { left: 0, top: 0, bottom: 0 }, enter: { x: "-100%" } }, OverlayUp: { overCurrentContext: !0, goBackOnTapOutside: !0, position: { bottom: 0, left: 0, right: 0 }, enter: { y: "100%" } }, OverlayDown: { overCurrentContext: !0, goBackOnTapOutside: !0, position: { top: 0, left: 0, right: 0 }, enter: { y: "-100%" } }, FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } }, FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } }, FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } }, FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } }, MagicMotion: { withMagicMotion: !0 } }, lS = () => ({ current: -1, previous: -1, currentOverlay: -1, previousOverlay: -1, visualIndex: 0, overlayItemId: 0, historyItemId: 0, history: [], overlayStack: [], containers: {}, containerIndex: {}, containerVisualIndex: {}, containerIsRemoved: {}, transitionForContainer: {}, previousTransition: null }), uS = b_(aS), dS = y.createContext(void 0), fS = y.createContext(void 0), pS = /* @__PURE__ */ (() => {
    class e extends Ce {
      #e = null;
      state = lS();
      static defaultProps = { enabled: !0 };
      static contextType = dS;
      constructor(e2) {
        super(e2);
        let t2 = this.props.children;
        if (!t2 || !lo2(t2) || !co2(t2)) return;
        let n2 = { ...cS.Instant }, r3 = { type: "add", key: t2.key?.toString() || "stack-".concat(this.state.historyItemId + 1), transition: n2, component: t2 }, i = ec2(this.state, r3);
        i && (this.state = i);
      }
      componentDidMount() {
        let e2 = this.state.history[this.state.current];
        e2 && this.context?.(e2.key);
      }
      UNSAFE_componentWillReceiveProps(e2) {
        let t2 = e2.children;
        if (!lo2(t2) || !co2(t2)) return;
        let n2 = t2.key?.toString();
        n2 && (this.state.history.length === 0 ? this.#i(t2, cS.Instant) : this.#r({ type: "update", key: n2, component: t2 }));
      }
      componentWillUnmount() {
        this.props.resetProjection?.();
      }
      #t(e2) {
        let { current: t2, previous: n2, currentOverlay: r3, previousOverlay: i } = this.state;
        return e2.overCurrentContext ? { current: r3, previous: i, history: this.state.overlayStack } : { current: t2, previous: n2, history: this.state.history };
      }
      #n() {
        return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
      }
      #r = (e2) => {
        if (!this.props.enabled && this.state.history.length > 0) return;
        let t2 = ec2(this.state, e2);
        if (!t2) return;
        let { skipLayoutAnimation: n2 } = this.props, r3 = t2.history[t2.current], i = e2.type === "add" && e2.transition.withMagicMotion || e2.type === "forward" && r3?.transition.withMagicMotion || e2.type === "remove" && !!t2.previousTransition, a2 = () => {
          this.setState(t2), r3?.key && this.context?.(r3.key);
        };
        n2 && !i ? n2(a2) : a2();
      };
      #i(e2, t2, n2) {
        if (this.#n() || (this.#e = globalThis.event?.timeStamp || null, !e2 || !lo2(e2) || !co2(e2))) return;
        let r3 = { ...t2, ...n2 };
        if (r3.overCurrentContext) return this.#r({ type: "addOverlay", transition: r3, component: e2 });
        let i = e2.key?.toString() || "stack-".concat(this.state.historyItemId + 1);
        this.#r({ type: "add", key: i, transition: r3, component: e2 });
      }
      goBack = () => {
        if (!this.#n()) return this.#e = globalThis.event?.timeStamp || null, this.state.currentOverlay === -1 ? this.#r({ type: "remove" }) : this.#r({ type: "removeOverlay" });
      };
      instant(e2) {
        this.#i(e2, cS.Instant, void 0);
      }
      fade(e2, t2) {
        this.#i(e2, cS.Fade, t2);
      }
      push(e2, t2) {
        this.#i(e2, Zs2(t2), t2);
      }
      modal(e2, t2) {
        this.#i(e2, cS.Modal, t2);
      }
      overlay(e2, t2) {
        this.#i(e2, Qs2(t2), t2);
      }
      flip(e2, t2) {
        this.#i(e2, $s2(t2), t2);
      }
      magicMotion(e2, t2) {
        this.#i(e2, cS.MagicMotion, t2);
      }
      customTransition(e2, t2) {
        this.#i(e2, t2);
      }
      render() {
        let e2 = this.#t({ overCurrentContext: !1 }), t2 = this.#t({ overCurrentContext: !0 }), n2 = hc2(t2), r3 = t2.current > -1, i = this.state.history.length === 1, a2 = [];
        for (let [t3, n3] of Object.entries(this.state.containers)) {
          let o2 = this.state.containerIndex[t3];
          V2(o2 !== void 0, "Container's index must be registered");
          let s = this.state.containerVisualIndex[t3];
          V2(s !== void 0, "Container's visual index must be registered");
          let c = this.state.containerIsRemoved[t3], l = this.state.history[o2], u = this.state.transitionForContainer[t3], d = o2 === this.state.current, f = o2 === this.state.previous, p = !d && c, m = l?.transition?.withMagicMotion || d && !!this.state.previousTransition;
          a2.push(mt(iS, { id: t3, index: s, isInitial: i, isCurrent: d, isPrevious: f, isOverlayed: r3, visible: d || f, position: l?.transition?.position, instant: Tc2(o2, e2), transitionProps: u, animation: wc2(o2, e2), backfaceVisible: Sc2(o2, e2), exitAnimation: l?.transition?.animation, exitBackfaceVisible: l?.transition?.backfaceVisible, exitProps: l?.transition?.enter, withMagicMotion: m, areMagicMotionLayersPresent: !p && void 0, children: mt(Ns2, { children: Dc2({ component: n3, transition: l?.transition }) }) }, t3));
        }
        let o = this.state.overlayStack.map((e3, n3) => mt(iS, { isLayeredContainer: !0, isCurrent: n3 === this.state.currentOverlay, position: e3.transition.position, initialProps: xc2(n3, t2), transitionProps: Cc2(n3, t2), instant: Tc2(n3, t2, !0), animation: wc2(n3, t2), exitProps: e3.transition.enter, visible: Ec2(n3, t2), backdropColor: yc2(e3.transition), backfaceVisible: bc2(n3, t2), onTapBackdrop: Oc2(e3.transition, this.goBack), index: this.state.current + 1 + n3, children: Dc2({ component: e3.component, transition: e3.transition }) }, e3.key));
        return mt(Ux, { "data-framer-component-type": "NavigationRoot", top: 0, left: 0, width: "100%", height: "100%", position: "relative", style: { overflow: "hidden", backgroundColor: "unset", pointerEvents: void 0, ...this.props.style }, children: mt(sS.Provider, { value: this, children: ht(fS.Provider, { value: i, children: [mt(iS, { isLayeredContainer: !0, position: void 0, initialProps: {}, instant: !1, transitionProps: gc2(n2), animation: _c2(n2), backfaceVisible: vc2(n2), visible: !0, backdropColor: void 0, onTapBackdrop: void 0, index: 0, children: mt(Pa2, { children: mt(Kx, { children: mt(ef, { presenceAffectsLayout: !1, children: a2 }) }) }) }), mt(ef, { children: o })] }) }) });
      }
    }
    return e;
  })(), mS = { stiffness: 500, damping: 50, restDelta: 1, type: "spring" }, hS = Jo2(y.forwardRef(kc2)), me(i_(), 1), gS = ((e) => (e.Boolean = "boolean", e.Number = "number", e.String = "string", e.RichText = "richtext", e.FusedNumber = "fusednumber", e.Enum = "enum", e.SegmentedEnum = "segmentedenum", e.Color = "color", e.Image = "image", e.ResponsiveImage = "responsiveimage", e.File = "file", e.ComponentInstance = "componentinstance", e.Slot = "slot", e.Array = "array", e.EventHandler = "eventhandler", e.ChangeHandler = "changehandler", e.Transition = "transition", e.BoxShadow = "boxshadow", e.Link = "link", e.Date = "date", e.Object = "object", e.Font = "font", e.PageScope = "pagescope", e.ScrollSectionRef = "scrollsectionref", e.CustomCursor = "customcursor", e.Border = "border", e.Cursor = "cursor", e.Padding = "padding", e.BorderRadius = "borderradius", e.Gap = "gap", e.CollectionReference = "collectionreference", e.MultiCollectionReference = "multicollectionreference", e.TrackingId = "trackingid", e.VectorSetItem = "vectorsetitem", e.LinkRelValues = "linkrelvalues", e.Location = "location", e))(gS || {}), _S = "optional", me(i_(), 1), me(i_(), 1), vS = (e, t2) => Object.prototype.hasOwnProperty.call(e, t2), yS = Symbol("private"), bS = (() => {
    function e(e2 = {}, t2 = !1, n2 = !0) {
      let r3 = { [yS]: { makeAnimatables: t2, observeAnimatables: n2, observers: new Fy(), reset() {
        for (let t3 in i) if (vS(i, t3)) {
          let n3 = vS(e2, t3) ? mb(e2)[t3] : void 0;
          n3 === void 0 ? delete i[t3] : i[t3] = n3;
        }
      }, transactions: /* @__PURE__ */ new Set() } }, i = new Proxy(r3, SS);
      return Object.assign(i, e2), i;
    }
    return e.resetObject = (e2) => e2[yS].reset(), e.addObserver = (e2, t2) => e2[yS].observers.add(t2), e;
  })(), xS = class {
    set = (e, t2, n2, r3) => {
      if (t2 === yS) return !1;
      let i = e[yS], a2, o;
      if (Wi2(n2) ? (a2 = n2, o = a2.get()) : o = n2, i.makeAnimatables && typeof n2 != "function" && typeof n2 != "object" && !a2 && (a2 = Iy(n2)), i.observeAnimatables && a2) {
        let e2 = i.transactions;
        a2.onUpdate({ update: (t3, n3) => {
          n3 && e2.add(n3), i.observers.notify({ value: r3 }, n3);
        }, finish: (t3) => {
          e2.delete(t3) && i.observers.finishTransaction(t3);
        } });
      }
      let s = !1, c = !0, l = mb(e)[t2];
      if (l !== void 0) {
        Wi2(l) ? (c = l.get() !== o, l.set(o)) : (c = l !== o, mb(e)[t2] = o);
        let n3 = typeof o == "object" && !!o;
        (Array.isArray(o) || n3) && (c = !0), s = !0;
      } else a2 && (n2 = a2), s = Reflect.set(e, t2, n2);
      return c && i.observers.notify({ value: r3 }), s;
    };
    get = (e, t2, n2) => {
      if (t2 === yS) return mb(e)[t2];
      let r3 = Reflect.get(e, t2, n2);
      return typeof r3 == "function" ? r3.bind(n2) : r3;
    };
    deleteProperty(e, t2) {
      let n2 = Reflect.deleteProperty(e, t2);
      return e[yS].observers.notify({ value: e }), n2;
    }
    ownKeys(e) {
      let t2 = Reflect.ownKeys(e), n2 = t2.indexOf(yS);
      return n2 !== -1 && t2.splice(n2, 1), t2;
    }
    getOwnPropertyDescriptor(e, t2) {
      if (t2 !== yS) return Reflect.getOwnPropertyDescriptor(e, t2);
    }
  }, SS = new xS(), CS = "opacity", wS = (() => {
    function e(t2 = {}) {
      let n2 = bS(t2, !1, !1);
      return e.addData(n2), n2;
    }
    return e._stores = [], e.addData = (t2) => {
      e._stores.push(t2);
    }, e.reset = () => {
      e._stores.forEach((e2) => bS.resetObject(e2));
    }, e.addObserver = (e2, t2) => bS.addObserver(e2, t2), e;
  })(), TS = { update: 0 }, ES = y.createContext({ update: NaN }), DS = class extends Ce {
    observers = [];
    state = TS;
    taskAdded = !1;
    frameTask = () => {
      this.setState({ update: this.state.update + 1 }), this.taskAdded = !1;
    };
    observer = () => {
      this.taskAdded || (this.taskAdded = !0, ab.addFrameTask(this.frameTask));
    };
    componentWillUnmount() {
      this.observers.map((e) => e()), wS.reset();
    }
    render() {
      let { children: e } = this.props;
      return this.observers.map((e2) => e2()), this.observers = [], wS._stores.forEach((e2) => {
        let t2 = wS.addObserver(e2, this.observer);
        this.observers.push(t2);
      }), mt(ES.Provider, { value: { ...this.state }, children: e });
    }
  }, me(i_(), 1), OS = "__framer__", kS = OS.length, AS = y.createContext(void 0), jS = y.createContext(void 0), MS = "ssr-variant", NS = "ssr-variant-group-separator", PS = y.forwardRef(function(e, t2) {
    let n2 = Zc2(t2), r3 = y.useContext(jS), i = y.useSyncExternalStore(d_, p_, f_), a2 = La2(() => i ? On2() ? 1 : 2 : 0), o = y.useContext(AS);
    return Zr2(() => {
      let { breakpoint: t3, overrides: i2, children: s, ...c } = e;
      if (!o) return console.warn("PropertyOverrides is missing GeneratedComponentContext"), n2(s, c);
      let { primaryVariantId: l, variantClassNames: u } = o, d = r3?.primaryVariantId === l ? r3?.variants : void 0;
      switch (a2) {
        case 0:
          return n2(s, al2(t3, c, i2));
        case 1:
          return el2(i2, s, c, u, l, d, n2, t3);
        case 2:
          return el2(i2, s, c, u, l, d, Xc2, void 0);
        default:
          H2(a2);
      }
    }, [o, r3, n2, e]);
  }), FS = Ub(PS, ".".concat(MS, " { display: contents }"), "PropertyOverrides"), IS = "default", LS = /* @__PURE__ */ new Set([IS]), RS = class {
    entries = /* @__PURE__ */ new Map();
    set(e, t2, n2, r3) {
      switch (t2) {
        case "transformTemplate":
          V2(typeof n2 == "string", "transformTemplate must be a string, received: ".concat(n2)), this.setHash(e, r3, { transformTemplate: n2, legacy: !0 });
          break;
        case "initial":
        case "animate":
          V2(typeof n2 == "object", "".concat(t2, " must be a valid object, received: ").concat(n2)), this.setHash(e, r3, { [t2]: n2, legacy: !0 });
          break;
        default:
          break;
      }
    }
    setHash(e, t2 = IS, n2) {
      let r3 = this.entries.get(e) ?? {}, i = r3[t2] ?? {};
      r3[t2] = n2 === null ? null : { ...i, ...n2 }, this.entries.set(e, r3);
    }
    #e = {};
    variantHash(e, t2) {
      if (e === t2?.primaryVariantId) return IS;
      let n2 = this.#e[e];
      if (n2) return n2;
      let r3 = t2?.variantClassNames[e];
      return r3 ? this.#e[e] = tl2(r3) : IS;
    }
    setAll(e, t2 = LS, n2, r3) {
      if (n2 === null) {
        for (let n3 of t2) this.setHash(e, this.variantHash(n3, r3), null);
        return;
      }
      let i = Je3(n2.transformTemplate) ? n2.transformTemplate?.({}, BS) : void 0, a2 = n2.__framer__presenceInitial ?? n2.initial, o = n2.__framer__presenceAnimate ?? n2.animate, s = { initial: B2(a2) ? a2 : void 0, animate: B2(o) ? o : void 0, transformTemplate: R2(i) ? i : void 0 };
      for (let n3 of t2) this.setHash(e, this.variantHash(n3, r3), s);
    }
    clear() {
      this.entries.clear();
    }
    toObject() {
      return Object.fromEntries(this.entries);
    }
  }, zS = new RS(), BS = "__Appear_Animation_Transform__", VS = "data-framer-appear-id", HS = "data-framer-appear-animation", US = (e) => {
    if (Ba2()) return { animate: sl2(e.animate) ? e.animate : void 0, initial: sl2(e.initial) ? e.initial : void 0, exit: void 0 };
  }, WS = ["opacity", "x", "y", "scale", "rotate", "rotateX", "rotateY", "skewX", "skewY", "transformPerspective"], GS = (e) => ({ x: D(e?.x ?? 0), y: D(e?.y ?? 0), opacity: D(e?.opacity ?? 1), scale: D(e?.scale ?? 1), rotate: D(e?.rotate ?? 0), rotateX: D(e?.rotateX ?? 0), rotateY: D(e?.rotateY ?? 0), skewX: D(e?.skewX ?? 0), skewY: D(e?.skewY ?? 0), transformPerspective: D(e?.transformPerspective ?? 0) }), KS = { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, skewX: 0, skewY: 0, transformPerspective: 0 }, qS = { willChange: "transform" }, Object.freeze(qS), JS = {}, Object.freeze(JS), YS = /* @__PURE__ */ new Set(["loopEffectEnabled", "loopTransition", "loop", "loopRepeatType", "loopRepeatDelay", "loopPauseOffscreen"]), XS = () => {
    let e = Qe();
    return Ge(() => () => {
      clearTimeout(e.current);
    }, []), async (t2) => new Promise((n2) => {
      e.current = setTimeout(() => {
        n2(!0);
      }, t2 * 1e3);
    });
  }, ZS = /* @__PURE__ */ new Set(["speed", "adjustPosition", "offset", "parallaxTransformEnabled"]), QS = /* @__PURE__ */ new Set(["presenceInitial", "presenceAnimate", "presenceExit"]), $S = 1, eC = 4, tC = /* @__PURE__ */ new Set(["threshold", "animateOnce", "opacity", "targetOpacity", "x", "y", "scale", "transition", "rotate", "rotateX", "rotateY", "perspective", "enter", "exit", "animate", "styleAppearEffectEnabled", "targets", "scrollDirection"]), nC = ["animate", "animate"], rC = { inputRange: [], outputRange: [] }, iC = /* @__PURE__ */ new Set(["transformViewportThreshold", "styleTransformEffectEnabled", "transformTargets", "spring", "transformTrigger"]), aC = (e, t2) => {
    let n2 = e?.[0]?.target;
    return t2 ? { opacity: n2?.opacity ?? 1 } : n2;
  }, oC = () => ({ opacity: [], x: [], y: [], scale: [], rotate: [], rotateX: [], rotateY: [], skewX: [], skewY: [], transformPerspective: [] }), sC = [0, 1], cC = { parallax: ZS, styleAppear: tC, styleTransform: iC, loop: YS, presence: QS }, lC = b_(cC), uC = (e) => e.reduce((e2, t2) => e2 += t2, 0), dC = (e) => e.reduce((e2, t2) => e2 *= t2, 1), fC = "current", pC = (e) => y.forwardRef((t2, n2) => {
    if (t2.__withFX) return mt(e, { ...t2, animate: void 0, initial: void 0, exit: void 0, ref: n2 });
    let r3 = US(t2);
    if (r3) return mt(e, { ...t2, ...r3, ref: n2 });
    let { parallax: i = {}, styleAppear: a2 = {}, styleTransform: o = {}, presence: s = {}, loop: c = {}, forwardedProps: l, targetOpacityValue: u, withPerspective: d, inSmartComponent: f = !1 } = Al2(t2), p = Ls2(n2), { values: m, style: _ } = gl2(s, p, f, t2.style, t2[cu]), { values: v, style: y2 } = fl2(i, p, t2.style?.visibility), { values: b, style: x } = Ol2(o, p), { values: S, style: C } = wl2(a2, p), { values: w, style: T } = ul2(c, p), E2 = y.useMemo(() => {
      let e2 = new Xl(u ?? 1);
      return { scale: [S.scale, w.scale, m.scale, b.scale], opacity: [S.opacity, w.opacity, m.opacity, e2, b.opacity], x: [S.x, w.x, m.x, b.x], y: [S.y, w.y, v.y, m.y, b.y], rotate: [S.rotate, w.rotate, m.rotate, b.rotate], rotateX: [S.rotateX, w.rotateX, m.rotateX, b.rotateX], rotateY: [S.rotateY, w.rotateY, m.rotateY, b.rotateY], skewX: [S.skewX, w.skewX, m.skewX, b.skewX], skewY: [S.skewY, w.skewY, m.skewY, b.skewY], transformPerspective: [b.transformPerspective, S.transformPerspective] };
    }, [u, b, v, S, w, m]);
    Ml2(t2.style, E2);
    let D2 = Po(E2.scale, dC), O2 = Po(E2.opacity, dC), k2 = Po(E2.x, uC), A2 = Po(E2.y, uC), ee = Po(E2.rotate, uC), j2 = Po(E2.rotateX, uC), te2 = Po(E2.rotateY, uC), M2 = Po(E2.skewX, uC), N2 = Po(E2.skewY, uC), ne2 = Po(E2.transformPerspective, uC), { drag: re2, dragConstraints: P2 } = l;
    ns2(re2 && jl2(P2) ? P2 : void 0);
    let ie2 = { opacity: O2, scale: D2, x: k2, y: A2, rotate: ee, rotateX: j2, rotateY: te2, skewX: M2, skewY: N2 };
    Qe3(d) && (ie2.transformPerspective = ne2);
    let ae2 = Nl2(t2.animate) ? t2.animate : void 0, oe2 = Nl2(t2.initial) ? t2.initial : void 0, se2 = Nl2(t2.exit) ? t2.exit : void 0, ce2 = f && !s.presenceInitial ? { initial: oe2, animate: ae2, exit: se2 } : {};
    return mt(e, { ...l, ...ce2, __withFX: !0, style: { ...t2.style, ...y2, ...x, ...T, ...ie2, ...C, ..._ }, values: m, ref: p });
  }), mC = je({}), hC = y.createContext({}), gC = y.forwardRef(function({ width: e, height: t2, y: n2, children: r3, ...i }, a2) {
    let o = y.useMemo(() => ({ width: e, height: t2, y: n2 }), [e, t2, n2]), s = Zc2(a2);
    return mt(hC.Provider, { value: o, children: s(r3, i) });
  }), _C = (e) => y.forwardRef((t2, n2) => mt(e, { layoutId: es2(t2), ...t2, layoutIdKey: void 0, duplicatedFrom: void 0, ref: n2 })), vC = {}, yC = () => vC, bC = (e) => {
    vC = e;
  }, xC = !1, SC = class extends Ce {
    state = { error: void 0 };
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    componentDidCatch(e, t2) {
      if (!Ll2(e)) return;
      let n2 = t2?.componentStack;
      console.error("Caught an error in SynchronousSuspenseErrorBoundary:\n\n", e, "\n\nComponent stack:\n", n2, "\n\nThis error indicates a state update wasn\u2019t wrapped with `startTransition`. Some of the UI might flash as a result. " + st2("If you are the author of this website, update external components and check recently added custom code or code overrides."));
      let r3 = e instanceof Error && typeof e.stack == "string" ? e.stack : void 0;
      sn2("published_site_load_recoverable_error", { message: String(e), stack: r3, componentStack: r3 ? void 0 : n2 });
    }
    render() {
      let e = this.state.error;
      if (e === void 0) return this.props.children;
      if (!Ll2(e)) throw e;
      return xC = !0, this.props.children;
    }
  }, CC = r2 === void 0 ? null : new Promise(() => {
  }), wC = mt(Rl2, {}), TC = je(!1), TC.displayName = "DisableSuspenseSuspenseThatPreservesDomContext", EC = mt(Bl2, {}), DC = class extends Ce {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
      return { hasError: !0 };
    }
    componentDidCatch(e, t2) {
      Hl2(this.props.getErrorMessage(), t2?.componentStack), Vl2(e, t2);
    }
    render() {
      let { children: e, fallback: t2 = EC } = this.props, { hasError: n2 } = this.state;
      return n2 ? t2 : e;
    }
  }, OC = class extends Ce {
    state = { hasError: !1 };
    componentDidCatch(e, t2) {
      let n2 = t2?.componentStack;
      console.error("Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.", n2), this.setState({ hasError: !0 }), Vl2(e, t2);
    }
    render() {
      let { children: e } = this.props, { hasError: t2 } = this.state;
      return t2 ? null : e;
    }
  }, kC = y.createContext(void 0), AC = "code-crash:", jC = _C(y.forwardRef(function({ children: e, layoutId: t2, as: n2, scopeId: r3, nodeId: i, isAuthoredByUser: a2, isModuleExternal: o, inComponentSlot: s, ...c }, l) {
    let u = La2(() => t2 ? "".concat(t2, "-container") : void 0), d = Fo2(n2), f = nu2(y.Children.map(e, (e2) => y.isValidElement(e2) ? y.cloneElement(e2, { layoutId: t2 }) : e2), r3, i, a2, o, s);
    return mt(d, { layoutId: u, ...c, ref: l, children: mt(yx.Provider, { value: !0, children: mt(Wv.Provider, { value: i ?? null, children: mt(Ia2, { enabled: !1, children: mt(af, { id: t2 ?? "", inherit: c.layout ? !0 : "id", children: f }) }) }) }) });
  })), MC = y.forwardRef(function(e, t2) {
    let { as: n2, children: r3, scopeId: i, nodeId: a2, isAuthoredByUser: o, rendersWithMotion: s, isModuleExternal: c, inComponentSlot: l, ...u } = e, d = nu2(r3, i, a2, o, c, l), f = e.as ?? "div";
    if (e.rendersWithMotion) {
      let n3 = Fo2(f);
      return mt(Wv.Provider, { value: a2 ?? null, children: mt(n3, { ...u, ref: t2, style: e.style, children: d }) });
    } else {
      let n3 = f, { layoutId: r4, layoutDependency: i2, ...o2 } = u;
      return mt(Wv.Provider, { value: a2 ?? null, children: mt(n3, { ...o2, ref: t2, style: e.style, children: d }) });
    }
  }), NC = je({ onRegisterCursors: () => () => {
  }, registerCursors: () => {
  } }), PC = "framer-cursor-none", FC = "framer-pointer-events-none", IC = Re(function({ children: e }) {
    let t2 = La2(() => {
      let e2 = /* @__PURE__ */ new Set(), t3 = {}, n3 = /* @__PURE__ */ new Map();
      return { onRegisterCursors: (n4) => (n4(t3), e2.add(n4), () => e2.delete(n4)), registerCursors: (r3, i) => {
        n3.set(i, Object.keys(r3)), t3 = ru2(n3, t3, r3);
        for (let n4 of e2) n4(t3);
        return () => {
          n3.delete(i);
        };
      } };
    }), n2 = Bo();
    return ht(NC.Provider, { value: t2, children: [e, !n2 && mt(BC, {})] });
  }), LC = Ub(IC, [".".concat(PC, ", .").concat(PC, " * { cursor: none !important; }"), ".".concat(FC, ", .").concat(FC, " * { pointer-events: none !important; }")], "framer-lib-cursors-host"), RC = { position: "fixed", top: 0, left: 0, zIndex: 13, pointerEvents: "none" }, zC = "data-framer-portal-id", BC = Re(function() {
    let { onRegisterCursors: e } = He(NC), [n2, r3] = $e(!1), a2 = jo(0), o = jo(0), u = jo(0), d = Qe(null), f = Qe({ cursors: {}, cursorHash: void 0 }), p = ts2();
    Ye(() => {
      let e2 = q2.matchMedia("(any-hover: none)");
      function t2(e3) {
        e3.matches ? ze(() => r3(!1)) : r3(!0);
      }
      return e2.addEventListener("change", t2), e2.matches || r3(!0), () => {
        e2.removeEventListener("change", t2);
      };
    }, []), Ge(() => {
      if (!n2) return;
      let e2 = 0, t2 = 0;
      function r4() {
        a2.set(e2), o.set(t2), Sp(u, 1, { type: "tween", duration: 0.2 });
      }
      let i = () => {
        if (Ze2(f.current.cursors)) return;
        let n3 = su2(e2, t2);
        n3 !== f.current.cursorHash && (f.current.cursorHash = n3, R.update(() => p()));
      };
      function s(n3) {
        if (n3.pointerType === "touch") {
          z(i);
          return;
        }
        R.read(i, !0), e2 = n3.clientX, t2 = n3.clientY, R.update(r4);
      }
      function c(e3) {
        if (e3.target === d.current || !d.current) return;
        let t3 = new PointerEvent(e3.type, { bubbles: !0, cancelable: e3.cancelable, pointerType: e3.pointerType, pointerId: e3.pointerId, composed: e3.composed, isPrimary: e3.isPrimary, buttons: e3.buttons, button: e3.button });
        R.update(() => {
          d.current?.dispatchEvent(t3);
        });
      }
      return q2.addEventListener("pointermove", s), document.addEventListener("pointerdown", c), document.addEventListener("pointerup", c), R.read(i, !0), () => {
        q2.removeEventListener("pointermove", s), document.removeEventListener("pointerdown", c), document.removeEventListener("pointerup", c), z(i);
      };
    }, [u, a2, o, p, n2]), Ge(() => {
      if (!n2) return;
      function e2() {
        Sp(u, 0, { type: "tween", duration: 0.2 });
      }
      return document.addEventListener("mouseleave", e2), q2.addEventListener("blur", e2), () => {
        document.removeEventListener("mouseleave", e2), q2.removeEventListener("blur", e2);
      };
    }, [u, n2]), Ye(() => {
      function t2(e2) {
        f.current.cursors = e2, f.current.cursorHash = Ze2(e2) ? null : su2(a2.get(), o.get()), p();
      }
      let n3 = e(t2);
      return () => {
        n3(), document.body.classList.toggle(PC, !1);
      };
    }, [a2, o, e, p]);
    let { cursors: m, cursorHash: h } = f.current, _ = h ? m[h] : null, v = iu2(_);
    Ye(() => {
      n2 && document.body.classList.toggle(PC, v);
    }, [v, n2]);
    let b = _?.component, x = _?.transition ?? { duration: 0 }, S = x.duration === void 0 ? x : { ...x, duration: x.duration * 1e3 }, C = Ro(a2, S), w = Ro(o, S), T = Po(() => C.get() + (_?.offset?.x ?? 0)), E2 = Po(() => w.get() + (_?.offset?.y ?? 0)), O2 = _?.alignment, k2 = _?.placement, A2 = Ve((e2, t2) => "translate(".concat(ou2(k2, O2), ") ").concat(t2), [O2, k2]);
    return !n2 || !_ || !b ? null : mt(Oe, { children: mt(b, { transformTemplate: A2, style: { ...RC, x: T, y: E2, opacity: u }, globalTapTarget: !0, variant: _?.variant, ref: d, className: FC }) });
  }), VC = "webPageId", HC = class {
    collectedLinks = /* @__PURE__ */ new Map();
    nestingInfo = /* @__PURE__ */ new Map();
    clear() {
      this.collectedLinks.clear(), this.nestingInfo.clear();
    }
    getLinks() {
      let e = /* @__PURE__ */ new Map();
      for (let [t2, n2] of this.nestingInfo) {
        let r3 = this.collectedLinks.get(t2);
        V2(r3, "Outer link not found: ".concat(t2));
        let i = Array.from(n2).map((e2) => {
          let t3 = this.collectedLinks.get(e2);
          return V2(t3, "Inner link not found: ".concat(e2)), t3;
        });
        e.set(r3, i);
      }
      return e;
    }
    collectNestedLink(e, t2) {
      if (s_ && !jn2() || !e.nodeId || !t2.nodeId) return;
      this.collectedLinks.set(uu2(e), e), this.collectedLinks.set(uu2(t2), t2);
      let n2 = this.nestingInfo.get(uu2(e)) ?? /* @__PURE__ */ new Set();
      n2.add(uu2(t2)), this.nestingInfo.set(uu2(e), n2);
    }
  }, UC = new HC(), WC = "element", GC = "collection", KC = "collectionItemId", qC = "pathVariables", JC = "framer/page-link,", YC = je(void 0), XC = "overlay", ZC = "template-overlay", QC = y.forwardRef(function({ Component: e, ...t2 }, n2) {
    return e ? mt(e, { ...t2, ref: n2 }) : null;
  }), $C = class extends Ce {
    state = { error: void 0 };
    message = "Made UI non-interactive due to an error.";
    messageFatal = "Fatal error.";
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    componentDidCatch(e) {
      if (r2.__framer_hadFatalError = !0, "cause" in e && (e = e.cause), console.error(st2(c_ ? this.message : this.messageFatal, e)), Math.random() > 0.5) return;
      let t2 = e instanceof Error && typeof e.stack == "string" ? e.stack : null;
      sn2("published_site_load_error", { message: String(e), stack: t2 });
    }
    render() {
      let e = this.state.error;
      if (!e) return this.props.children;
      let t2 = "cause" in e ? e.cause : e, n2 = /-->/gu, r3 = c_ && document.getElementById("main")?.innerHTML || "";
      return mt("div", { style: { display: "contents" }, suppressHydrationWarning: !0, dangerouslySetInnerHTML: { __html: '<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "'.concat(t2.message.replace(n2, "--!>"), '". ').concat(st2(), ": --><!-- Stack: ").concat(e.stack?.replace(n2, "--!>"), " -->") + r3 } });
    }
  }, tw = /:([a-z]\w*)/gi, nw = je(void 0), rw = /* @__PURE__ */ new Map(), iw = 500, aw = 500, sw = !1, cw = 500, lw = 0.9, uw = 1.7, dw = 4, fw = 1 / 0, pw = /* @__PURE__ */ new WeakMap(), mw = /* @__PURE__ */ new Set(), hw = /* @__PURE__ */ new Map(), gw = !Dv || typeof IntersectionObserver > "u" ? null : Ju2(), _w = ku2(Fe(function({ children: e, href: t2, openInNewTab: n2, smoothScroll: r3, clickTrackingId: i, relValues: a2, preserveParams: o, nodeId: s, scopeId: c, motionChild: l, ...u }, d) {
    let f = Ot2(), p = At2(), m = Nu2(), { activeLocale: h, locales: g } = Xn2(), _ = ed2(), y2 = Qn2(), b = du2(), x = td2({ nodeId: s, clickTrackingId: i, router: f, href: t2, activeLocale: h }), C = Xe(() => {
      if (!t2) return {};
      let e2 = lu2(t2) ? t2 : vu2(t2);
      if (!e2) return {};
      if (R2(e2)) return ud2(e2, f, p, { openInNewTab: n2, trackLinkClick: x, rel: a2?.join(" "), preserveParams: o, smoothScroll: r3 }, y2, h?.id, g, m);
      let { unresolvedPathSlugs: i2, unresolvedHashSlugs: s2 } = e2, c2 = _(i2, s2, h);
      if (it2(c2)) throw c2;
      let { routeId: l2, href: u2, elementId: d2, pathVariables: v, locale: b2 } = Au2(f, p, e2, h, c2, m), S = Xu2(n2, !0), C2 = S === "_blank", w2 = ld2(u2, C2), T2 = { pathVariables: v, locale: b2 }, E3 = ad2(u2, w2, (e3) => rd2(f, l2, () => y2(l2, T2, { priority: "user-blocking", yieldBeforePreload: !1, shouldLoadRouteData: !C2 }), d2, v, r3, e3));
      return { href: u2, target: S, onClick: id2(u2, x, E3), "data-framer-page-link-current": p && Pu2(p, e2, m) || void 0, navigate: E3, preload: () => y2(l2, T2, { priority: "background", yieldBeforePreload: !0, shouldLoadRouteData: !C2 }), _routeId: l2, _pathVariables: v, _locale: b2, _navigationUrl: w2 };
    }, [t2, f, h, m, n2, p, r3, x, a2, g, o, _, y2]), w = Ls2(Ie(e) && "ref" in e ? e.ref : void 0), { navigate: T, preload: E2, _routeId: D2, _pathVariables: O2, _locale: k2, _navigationUrl: A2, ...ee } = C;
    Rs2(w, (e2) => {
      if (!(e2 === null || !D2 || !E2 || !A2 || b)) return gw?.(e2, E2, "".concat(D2, ":").concat(k2?.id, ":").concat(JSON.stringify(O2)));
    }, [E2, D2, O2, k2, A2, b]);
    let j2 = !!T;
    return bu2(Zc2(d).cloneAsArray(e, (e2) => dd2(e2, { ...u, ...pd2(ee, l, j2) }, w)), c, s, t2, C, w);
  })), vw = y.createContext(void 0), yw = "__framer_force_showing_editorbar_since", bw = class extends Ce {
    state = { error: void 0 };
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    render() {
      return this.state.error ? null : this.props.children;
    }
  }, xw = () => {
    try {
      return !!localStorage[yw];
    } catch {
      return !1;
    }
  }, Sw = () => !xw(), Cw = (() => {
    let e = je(void 0);
    return e.displayName = "TriggerStateContext", e;
  })(), ww = null, Tw = null, u_(xd2), Ew = (e, n2, r3, i, a2, o) => {
    let s = He(vw), u = Qe(), d = vn2(), f = Qe(!0);
    return Ge(() => {
      function t2() {
        (!ww || !Tw) && xd2();
        let t3 = r3 ? new URL(r3, q2.location.href) : q2.location, c2 = { version: W_, abTestId: e?.abTestId, framerSiteId: s ?? null, webPageId: e?.abTestingVariantId ?? n2, routePath: e?.path || "/", collectionItemId: null, framerLocale: a2?.code || null, referrer: null, url: t3.href, hostname: t3.hostname, pathname: t3.pathname, search: t3.search || null, hash: t3.hash || null, timezone: ww, locale: Tw }, l = f.current && o !== void 0 ? o : void 0;
        return e?.collectionId && i ? (async () => {
          let t4 = l ?? null;
          if (l === void 0) {
            let n3 = e.collectionId && d?.get(e.collectionId), [r4] = Object.values(i);
            if (n3 && R2(r4)) {
              let e2 = n3.getRecordIdBySlug(r4, a2 || void 0);
              t4 = (it2(e2) ? await e2 : e2) ?? null;
            }
          }
          return { ...c2, collectionItemId: t4 };
        })() : c2;
      }
      (async () => {
        let e2 = u.current = t2(), n3 = e2 instanceof Promise ? await e2 : e2;
        u.current = n3, f.current ? f.current = !1 : sn2("published_site_pageview", n3, "eager");
      })();
      let c = async (e2) => {
        if (e2.persisted) {
          let e3 = u.current = t2(), n3 = e3 instanceof Promise ? await e3 : e3;
          u.current = n3, sn2("published_site_pageview", n3, "eager");
        }
      };
      return r2.addEventListener("pageshow", c), () => {
        r2.removeEventListener("pageshow", c);
      };
    }, [e, n2, r3, i, a2, s, d, o]), u;
  }, Dw = 0, Ow = 500, kw = 200, Aw = "main", jw = "framerGeneratedPage", Mw = "<!-- Start of headStart -->", Nw = "<!-- End of headStart -->", Pw = "<!-- Start of headEnd -->", Fw = "<!-- End of headEnd -->", Iw = "<!-- Start of bodyStart -->", Lw = "<!-- End of bodyStart -->", Rw = "<!-- Start of bodyEnd -->", zw = "<!-- End of bodyEnd -->", Bw = y.createContext(void 0), Vw = { status: "loading", data: void 0 }, Hw = 5e3, Uw = () => {
  }, Ww = class e {
    static cacheKey = "framer-fetch-client-cache";
    responseValues = /* @__PURE__ */ new Map();
    #e = /* @__PURE__ */ new Map();
    #t = /* @__PURE__ */ new Set();
    #n = /* @__PURE__ */ new Map();
    #r = /* @__PURE__ */ new Map();
    #i = /* @__PURE__ */ new Map();
    #a = /* @__PURE__ */ new Map();
    unmount() {
      for (let [e2, t2] of this.#a) clearInterval(t2), this.#a.delete(e2);
    }
    stopQueryRefetching(e2) {
      let t2 = hf2(e2), n2 = this.#a.get(t2);
      n2 && (clearInterval(n2), this.#a.delete(t2));
    }
    startQueryRefetching(e2) {
      let t2 = hf2(e2), n2 = this.#a.get(t2), r3 = this.#n.get(t2);
      if (n2 || !r3) return;
      let i = q2.setInterval(() => {
        if (document.visibilityState === "hidden") return;
        let n3 = this.#r.get(t2);
        !r3 || !n3 || this.fetchWithCache({ ...e2, cacheDuration: r3 });
      }, r3);
      this.#a.set(t2, i);
    }
    hydrateCache() {
      try {
        let t2 = localStorage.getItem(e.cacheKey);
        if (!t2) return;
        let n2 = JSON.parse(t2);
        if (typeof n2 != "object") throw Error("Invalid cache data");
        for (let e2 in n2) {
          let t3 = n2[e2];
          if (!Array.isArray(t3) || t3.length !== 3) throw Error("Invalid cache data");
          let [r3, i, a2] = t3;
          yf2(r3, i) || (this.#r.set(e2, r3), this.#n.set(e2, i), this.responseValues.set(e2, { status: "success", data: a2 }));
        }
      } catch {
        try {
          localStorage.removeItem(e.cacheKey);
        } catch {
        }
      }
    }
    setResponseValue(e2, t2) {
      this.responseValues.set(e2, t2), this.persistCache();
      let n2 = this.#e.get(e2);
      if (n2) for (let e3 of n2) e3();
    }
    persistCache = Gc2(() => {
      let t2 = {};
      for (let [e2, n2] of this.responseValues) {
        if (!n2 || n2.status !== "success") continue;
        let r3 = this.#n.get(e2);
        if (!r3 || r3 === 0) continue;
        let i = this.#r.get(e2);
        i && (i && yf2(i, r3) || (t2[e2] = [i, r3, n2.data]));
      }
      try {
        localStorage.setItem(e.cacheKey, JSON.stringify(t2));
      } catch {
      }
    }, 500);
    async prefetch(e2) {
      if (!On2() || !pu2(e2.url, !1)) return;
      let t2 = hf2(e2);
      this.#t.add(t2), await this.fetchWithCache(e2);
      let n2 = this.getValue(t2);
      if (!n2 || n2.status === "loading") throw Error("Unexpected result status for prefetch");
      let r3 = this.#e.get(t2);
      for (let e3 of r3 ?? []) e3();
      let i = vf2(n2, e2);
      return e2.resultOutputType === "image" && R2(i) && await ff2(i).catch(Uw), i;
    }
    async fetchWithCache(e2) {
      if (!On2()) return;
      let t2 = hf2(e2), n2 = this.#i.get(t2);
      if (n2) return n2;
      let r3 = this.#r.get(t2), i = r3 && yf2(r3, e2.cacheDuration);
      if (this.responseValues.has(t2) && !i) return;
      this.responseValues.get(t2) || this.setResponseValue(t2, Vw);
      let a2 = (async () => {
        try {
          let n3 = await fetch(e2.url, { method: "GET", credentials: e2.credentials });
          if (!n3.ok) {
            this.setResponseValue(t2, { status: "error", error: Error("Invalid Response Status"), data: void 0 });
            return;
          }
          let r4 = await n3.json();
          this.setResponseValue(t2, { status: "success", data: r4 }), this.#r.set(t2, Date.now());
        } catch (e3) {
          this.setResponseValue(t2, { status: "error", error: e3, data: void 0 });
        }
      })();
      return this.#i.set(t2, a2), a2.finally(() => {
        this.#i.delete(t2);
      }), a2;
    }
    getValue(e2, t2 = !1) {
      if (!(t2 && !this.#t.has(e2))) return this.responseValues.get(e2);
    }
    subscribe(e2, t2, n2 = !1) {
      let { url: r3, cacheDuration: i } = e2;
      if (!pu2(r3, !1)) return Uw;
      let a2 = hf2(e2), o = this.#n.get(a2);
      (!o || i < o) && this.#n.set(a2, i), n2 || (this.startQueryRefetching(e2), this.fetchWithCache(e2));
      let s = this.#e.get(a2) ?? /* @__PURE__ */ new Set();
      return s.add(t2), this.#e.set(a2, s), () => {
        let n3 = this.#e.get(a2);
        n3 && (n3.delete(t2), n3.size === 0 && this.#e.delete(a2), this.#e.size === 0 && this.stopQueryRefetching(e2));
      };
    }
  }, Gw = je(void 0), Kw = je(!0), qw = ({ children: e, client: t2 }) => {
    let [n2] = $e(() => t2 ?? new Ww()), [r3, a2] = $e(!0);
    return Ge(() => (n2.hydrateCache(), ze(() => {
      a2(!1);
    }), () => n2.unmount()), [n2]), mt(Kw.Provider, { value: r3, children: mt(Gw.Provider, { value: n2, children: e }) });
  }, P.WillChange = _p, Jw = ku2(Fe(function({ links: e, children: t2, ...n2 }, r3) {
    return Zc2(r3)(t2(xf2((t3) => e.map(t3), [e])), n2);
  })), Yw = { priority: void 0, canYield: !0 }, Z2 = { cast(e, t2) {
    switch (t2.type) {
      case "array":
        return zf2(e, t2);
      case "boolean":
        return Vf2(e);
      case "color":
        return Wf2(e);
      case "date":
        return Kf2(e);
      case "enum":
        return Jf2(e);
      case "file":
        return Xf2(e);
      case "link":
        return Qf2(e);
      case "number":
        return ep2(e);
      case "object":
        return rp2(e, t2);
      case "responsiveimage":
        return ap2(e);
      case "richtext":
        return sp2(e);
      case "string":
        return dp2(e);
      case "vectorsetitem":
        return lp2(e);
      case "unknown":
        return e;
      default:
        H2(t2, "Unsupported cast");
    }
  }, parse(e) {
    return Ye3(e) ? { type: "boolean", value: e } : tt3(e) ? { type: "date", value: e.toISOString() } : z2(e) ? { type: "number", value: e } : R2(e) ? { type: "string", value: e } : Xe3(e) ? { type: "array", value: e.map(Z2.parse) } : null;
  }, equal(e, t2, n2) {
    return e?.type === t2?.type && pp2(e, t2, n2) === 0;
  }, lessThan(e, t2, n2) {
    return e?.type === t2?.type && pp2(e, t2, n2) < 0;
  }, lessThanOrEqual(e, t2, n2) {
    return e?.type === t2?.type && pp2(e, t2, n2) <= 0;
  }, greaterThan(e, t2, n2) {
    return e?.type === t2?.type && pp2(e, t2, n2) > 0;
  }, greaterThanOrEqual(e, t2, n2) {
    return e?.type === t2?.type && pp2(e, t2, n2) >= 0;
  }, in(e, t2, n2) {
    return t2?.type === "array" && t2.value.some((t3) => Z2.equal(t3, e, n2));
  }, indexOf(e, t2, n2) {
    return e?.type === "array" ? e.value.findIndex((e2) => Z2.equal(e2, t2, n2)) : -1;
  }, contains(e, t2, n2) {
    let r3 = fp2(e), i = fp2(t2);
    return $e3(r3) || $e3(i) ? !1 : (n2.type === 0 && (r3 = r3.toLowerCase(), i = i.toLowerCase()), r3.includes(i));
  }, startsWith(e, t2, n2) {
    let r3 = fp2(e), i = fp2(t2);
    return $e3(r3) || $e3(i) ? !1 : (n2.type === 0 && (r3 = r3.toLowerCase(), i = i.toLowerCase()), r3.startsWith(i));
  }, endsWith(e, t2, n2) {
    let r3 = fp2(e), i = fp2(t2);
    return $e3(r3) || $e3(i) ? !1 : (n2.type === 0 && (r3 = r3.toLowerCase(), i = i.toLowerCase()), r3.endsWith(i));
  }, length(e) {
    switch (e?.type) {
      case "array":
        return e.value.length;
    }
    return 0;
  }, stringify(e) {
    if (e === null) return "null";
    switch (e.type) {
      case "array":
        return "[".concat(e.value.map(Z2.stringify).join(", "), "]");
      case "boolean":
      case "number":
        return String(e.value);
      case "string":
        return "'".concat(e.value, "'");
      case "enum":
        return "'".concat(e.value, "' /* Enum */");
      case "color":
        return "'".concat(e.value, "' /* Color */");
      case "date":
        return "'".concat(e.value, "' /* Date */");
      case "richtext":
        return "RichText";
      case "vectorsetitem":
        return "VectorSetItem";
      case "responsiveimage":
        return "ResponsiveImage";
      case "file":
        return "File";
      case "link":
        return R2(e.value) ? "'".concat(e.value, "' /* Link */") : "Link";
      case "object":
        return "Object";
      default:
        H2(e);
    }
  } }, Xw = { type: "unknown", isNullable: !0 }, Zw = class {
    constructor(e, t2) {
      this.collection = e, this.locale = t2;
      let n2 = Lc2(e);
      V2(n2, "Collection does not have properties");
      let r3 = { id: { type: "string", isNullable: !1 } }, i = Object.entries(n2);
      for (let [e2, t3] of i) {
        if (!t3) continue;
        let n3 = t3.type;
        V2(n3 !== "array", "Array properties are not supported"), V2(n3 !== "object", "Object properties are not supported"), r3[e2] = { type: n3, isNullable: !0 };
      }
      this.schema = r3;
    }
    collection;
    locale;
    schema;
    indexes = [];
    getDatabaseItem(e, t2) {
      let n2 = {}, r3 = Number(t2);
      for (let t3 in this.schema) {
        let i = e[t3];
        if (et3(i)) continue;
        let a2 = this.schema[t3];
        if (!Qe3(a2)) {
          if (V2(a2.type !== "unknown", "Invalid definition type"), a2.type === "richtext") {
            n2[t3] = { type: a2.type, value: { itemIndex: r3, key: t3 } };
            continue;
          }
          n2[t3] = { type: a2.type, value: i };
        }
      }
      return { pointer: t2, data: n2 };
    }
    async resolveRichText(e) {
      let { itemIndex: t2, key: n2 } = e, r3 = (await mp2(this.collection, this.locale))[t2]?.[n2];
      return D_.is(r3) ? r3.readMaybeAsync() : r3;
    }
    async scanItems(e) {
      let t2 = await mp2(this.collection, this.locale), n2 = [];
      for (let r3 = 0; r3 < t2.length; r3++) {
        let i = Ef2(e);
        i && await i;
        let a2 = t2[r3];
        V2(a2, "Can't find collection item");
        let o = String(r3);
        n2.push(this.getDatabaseItem(a2, o));
      }
      return n2;
    }
    async resolveItems(e, t2) {
      let n2 = await mp2(this.collection, this.locale), r3 = [];
      for (let i of e) {
        let e2 = Ef2(t2);
        e2 && await e2;
        let a2 = n2[Number(i)];
        V2(a2, "Can't find collection item"), r3.push(this.getDatabaseItem(a2, i));
      }
      return r3;
    }
    compareItems(e, t2) {
      return Number(e.pointer) - Number(t2.pointer);
    }
  }, Qw = /* @__PURE__ */ new Map(), $w = /* @__PURE__ */ new WeakMap(), eT = "$r_", tT = /* @__PURE__ */ new Map(), nT = class {
    collections;
    priority;
    constructor(e, t2, n2) {
      this.collections = Dp3(e, t2), this.priority = xp2(n2);
    }
    *resolveArrayValue(e) {
      return yield* Af2(e.value.map((e2) => this.resolveValue(e2)));
    }
    *resolveObjectValue(e) {
      let t2 = {};
      for (let n2 in e.value) {
        let r3 = e.value[n2];
        t2[n2] = this.resolveValue(r3);
      }
      return yield* G2(t2);
    }
    richTextCache = /* @__PURE__ */ new WeakMap();
    loadRichTextValue(e) {
      let t2 = e.value;
      V2(wp2(t2), "Rich text pointer must be wrapped");
      let n2 = this.collections.get(t2.collectionId);
      V2(n2, "Can't find collection for rich text pointer");
      let r3 = this.richTextCache.get(n2) ?? /* @__PURE__ */ new Map();
      this.richTextCache.set(n2, r3);
      let i = r3.get(t2.pointer);
      if (i) return i;
      let a2 = n2.resolveRichText(t2.pointer);
      return r3.set(t2.pointer, a2), a2;
    }
    preloadRichTextValue(e) {
      this.loadRichTextValue(e);
    }
    *resolveRichTextValue(e) {
      let t2 = this.loadRichTextValue(e);
      return rt3(t2) ? yield t2 : t2;
    }
    vectorSetItemCache = /* @__PURE__ */ new WeakMap();
    loadVectorSetItemValue(e) {
      let t2 = e.value;
      V2(Ep2(t2), "Vector set item pointer must be wrapped");
      let n2 = this.collections.get(t2.collectionId);
      V2(n2, "Can't find collection for vector set item pointer"), V2(n2.resolveVectorSetItem, "Can't resolve vector set item pointer");
      let r3 = this.vectorSetItemCache.get(n2) ?? /* @__PURE__ */ new Map();
      this.vectorSetItemCache.set(n2, r3);
      let i = r3.get(t2.pointer);
      if (i) return i;
      let a2 = n2.resolveVectorSetItem(t2.pointer);
      return r3.set(t2.pointer, a2), a2;
    }
    preloadVectorSetItemValue(e) {
      this.loadVectorSetItemValue(e);
    }
    *resolveVectorSetItemValue(e) {
      let t2 = this.loadVectorSetItemValue(e);
      return rt3(t2) ? yield t2 : t2;
    }
    *resolveValue(e) {
      switch (e?.type) {
        case "array":
          return yield* this.resolveArrayValue(e);
        case "object":
          return yield* this.resolveObjectValue(e);
        case "richtext":
          return yield* this.resolveRichTextValue(e);
        case "vectorsetitem":
          return yield* this.resolveVectorSetItemValue(e);
      }
      return e?.value ?? null;
    }
  }, rT = "index", iT = class extends Set {
    merge(e) {
      for (let t2 of e) this.add(t2);
    }
    equals(e) {
      if (this === e) return !0;
      if (this.size !== e.size) return !1;
      for (let t2 of this) if (!e.has(t2)) return !1;
      return !0;
    }
    subsetOf(e) {
      if (this === e) return !0;
      if (this.size > e.size) return !1;
      for (let t2 of this) if (!e.has(t2)) return !1;
      return !0;
    }
    getHash() {
      let e = [];
      for (let t2 of this) e.push(t2.id);
      return e.sort((e2, t2) => e2 - t2), K2(this.name, ...e);
    }
  }, aT = class {
    constructor(e, t2, n2) {
      this.id = e, this.name = t2, this.data = n2;
    }
    id;
    name;
    data;
    indexes = new sT();
    fields = new Q2();
    fieldByName = /* @__PURE__ */ new Map();
    addNamedField(e, t2) {
      this.fields.add(t2), this.fieldByName.set(e, t2);
    }
    getFieldByName(e) {
      return this.fieldByName.get(e);
    }
  }, oT = class {
    constructor(e, t2, n2, r3, i, a2) {
      this.id = e, this.data = t2, this.collection = n2, this.lookupNodes = r3, this.constraint = i, this.ordering = a2;
      for (let e2 in t2.schema) {
        let t3 = n2.getFieldByName(e2);
        t3 && this.resolvedFields.add(t3);
      }
    }
    id;
    data;
    collection;
    lookupNodes;
    constraint;
    ordering;
    resolvedFields = new Q2();
  }, sT = class extends iT {
    name = "Indexes";
  }, cT = class {
    constructor(e, t2, n2, r3) {
      this.id = e, this.name = t2, this.definition = n2, this.collection = r3;
    }
    id;
    name;
    definition;
    collection;
    getValue(e) {
      V2(this.name, "Can only get value of field with a name");
      let t2 = e.data[this.name];
      return t2 ? this.wrapPointers(t2) : null;
    }
    wrapPointers(e) {
      switch (e?.type) {
        case "array":
          return { type: "array", value: e.value.map((e2) => this.wrapPointers(e2)) };
        case "object": {
          let t2 = {};
          for (let n2 in e.value) t2[n2] = this.wrapPointers(e.value[n2]);
          return { type: "object", value: t2 };
        }
        case "richtext":
          return V2(this.collection, "Rich text field must have a collection"), { type: "richtext", value: Cp2(this.collection.data, e.value) };
        case "vectorsetitem":
          return V2(this.collection, "Vector set item field must have a collection"), { type: "vectorsetitem", value: Tp2(this.collection.data, e.value) };
      }
      return e;
    }
  }, Q2 = class extends iT {
    name = "Fields";
  }, lT = class {
    constructor(e, t2 = "asc") {
      this.field = e, this.direction = t2;
    }
    field;
    direction;
    getHash() {
      return K2("OrderingField", this.field.id, this.direction);
    }
  }, uT = class {
    fields = [];
    constructor(e) {
      e && this.merge(e);
    }
    get length() {
      return this.fields.length;
    }
    getHash() {
      return K2("Ordering", ...this.fields);
    }
    push(e) {
      this.fields.push(e);
    }
    merge(e) {
      this.fields.push(...e.fields);
    }
    equals(e) {
      return this === e || this.length === e.length && this.getHash() === e.getHash();
    }
    providedByFields(e) {
      for (let { field: t2 } of this.fields) if (!e.has(t2) && t2.name !== rT) return !1;
      return !0;
    }
  }, dT = class {
    constructor(e, t2) {
      this.ordering = e, this.resolvedFields = t2;
    }
    ordering;
    resolvedFields;
    getHash() {
      return K2("RequiredProps", this.ordering, this.resolvedFields);
    }
    get isMinimal() {
      return this.ordering.length === 0 && this.resolvedFields.size === 0;
    }
    canProvide(e) {
      return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
    }
    canProvideOrdering(e) {
      return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
    }
    canProvideResolvedFields(e) {
      return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
    }
  }, fT = class e {
    constructor(e2) {
      this.parent = e2;
    }
    parent;
    node;
    takeNode() {
      let e2 = this.node;
      return V2(e2, "Node is missing"), this.node = void 0, e2;
    }
    setNode(e2) {
      V2(!this.node, "Node already set"), this.node = e2;
    }
    ordering;
    setOrdering(e2) {
      this.ordering = e2;
    }
    fields = [];
    fieldsByName = /* @__PURE__ */ new Map();
    push() {
      return new e(this);
    }
    replace() {
      return new e(this.parent);
    }
    addField(e2) {
      this.fields.push(e2);
      let t2 = this.fieldsByName.get(e2.name);
      t2 ? t2.push(e2) : this.fieldsByName.set(e2.name, [e2]);
    }
    addFieldsFromScope(e2) {
      for (let t2 of e2.fields) this.fields.push(t2);
      for (let [t2, n2] of e2.fieldsByName) {
        let e3 = this.fieldsByName.get(t2);
        e3 ? e3.push(...n2) : this.fieldsByName.set(t2, n2.slice());
      }
    }
    resolveField(e2, t2) {
      let n2 = this.fieldsByName.get(e2);
      if (n2) {
        let e3;
        for (let r3 of n2) if (!(t2 && r3.collectionName !== t2)) {
          if (e3) throw Error("Ambiguous fields");
          e3 = r3;
        }
        if (e3) return e3;
      }
      return this.parent?.resolveField(e2, t2);
    }
    has(e2) {
      return this.fieldsByName.get(e2.name)?.includes(e2) ? !0 : this.parent?.has(e2) ?? !1;
    }
    getRequiredOrdering() {
      return this.ordering ?? new uT();
    }
    getRequiredResolvedFields() {
      let e2 = new Q2();
      for (let { field: t2 } of this.fields) t2.collection && e2.add(t2);
      return e2;
    }
    getRequiredProps() {
      return new dT(this.getRequiredOrdering(), this.getRequiredResolvedFields());
    }
    getNamedFields() {
      let e2 = {};
      for (let { name: t2, field: n2 } of this.fields) e2[t2] = n2;
      return e2;
    }
    getSingleField() {
      V2(this.fields.length === 1, "Scope must contain exactly one field");
      let e2 = this.fields[0];
      return V2(e2, "Field must exist"), e2.field;
    }
  }, pT = 1e3, $2 = class e {
    constructor(e2) {
      this.network = e2;
    }
    network;
    static estimate(t2, n2) {
      let r3 = jp2(), i = Mp2(), a2 = t2 * r3 + n2 / i;
      return new e(a2);
    }
    static max(t2, n2) {
      let r3 = Math.max(t2.network, n2.network);
      return new e(r3);
    }
    static compare(e2, t2) {
      return e2.network < t2.network ? -1 : +(e2.network > t2.network);
    }
    add(e2) {
      return this.network += e2.network, this;
    }
    toString() {
      return "".concat(this.network, "ms");
    }
  }, mT = class {
    pointers = /* @__PURE__ */ new Map();
    values = /* @__PURE__ */ new Map();
    getKey() {
      let e = [];
      for (let [t2, n2] of this.pointers) e.push("".concat(t2.id, "-").concat(n2));
      return e.sort().join("-");
    }
    addValue(e, t2) {
      this.values.set(e, t2);
    }
    getValue(e) {
      return this.values.get(e) ?? null;
    }
    mergeValues(e) {
      for (let [t2, n2] of e.values) this.addValue(t2, n2);
    }
    addPointer(e, t2) {
      this.pointers.set(e, t2);
    }
    getPointer(e) {
      return this.pointers.get(e);
    }
    mergePointers(e) {
      for (let [t2, n2] of e.pointers) this.addPointer(t2, n2);
    }
    merge(e) {
      this.mergeValues(e), this.mergePointers(e);
    }
  }, hT = class e {
    constructor(e2, t2 = []) {
      this.fields = e2, this.tuples = t2;
    }
    fields;
    tuples;
    push(e2) {
      this.tuples.push(e2);
    }
    filter(t2) {
      let n2 = this.tuples.filter(t2);
      return new e(this.fields, n2);
    }
    map(t2, n2) {
      let r3 = this.tuples.map(n2);
      return new e(t2, r3);
    }
    sort(t2) {
      let n2 = Array.from(this.tuples).sort(t2);
      return new e(this.fields, n2);
    }
    slice(t2, n2) {
      let r3 = this.tuples.slice(t2, n2);
      return new e(this.fields, r3);
    }
    union(t2) {
      let n2 = new Q2();
      for (let e2 of this.fields) t2.fields.has(e2) && n2.add(e2);
      let r3 = /* @__PURE__ */ new Set(), i = new e(n2);
      for (let e2 of this.tuples) {
        let t3 = e2.getKey();
        r3.add(t3), i.push(e2);
      }
      for (let e2 of t2.tuples) {
        let t3 = e2.getKey();
        r3.has(t3) || i.push(e2);
      }
      return i;
    }
    intersection(t2) {
      let n2 = new Q2();
      for (let e2 of this.fields) t2.fields.has(e2) && n2.add(e2);
      let r3 = /* @__PURE__ */ new Set(), i = new e(n2);
      for (let e2 of this.tuples) {
        let t3 = e2.getKey();
        r3.add(t3);
      }
      for (let e2 of t2.tuples) {
        let t3 = e2.getKey();
        r3.has(t3) && i.push(e2);
      }
      return i;
    }
  }, gT = class {
    constructor(e) {
      this.isSynchronous = e;
    }
    isSynchronous;
  }, _T = class extends gT {
    group;
    getGroup() {
      return V2(this.group, "Node must be in a group"), this.group;
    }
    setGroup(e) {
      V2(!this.group, "Node is already in a group"), this.group = e;
    }
    evaluateSync() {
      return Df2(this.evaluate(void 0));
    }
    evaluateAsync(e) {
      return Of2(this.evaluate(void 0), void 0, e);
    }
  }, vT = class {
    constructor(e, t2) {
      this.input = e, this.field = t2;
    }
    input;
    field;
    getHash() {
      return K2("ProjectionField", this.input, this.field.id);
    }
  }, yT = class e extends _T {
    constructor(e2, t2, n2) {
      let r3 = e2.isSynchronous;
      for (let e3 of t2) r3 &&= e3.input.isSynchronous;
      super(r3), this.input = e2, this.projections = t2, this.passthrough = n2, this.inputGroup = e2.getGroup();
    }
    input;
    projections;
    passthrough;
    inputGroup;
    getHash() {
      return K2("RelationalProject", this.inputGroup.id, ...this.projections, this.passthrough);
    }
    getOutputFields() {
      let e2 = new Q2();
      e2.merge(this.passthrough);
      for (let t2 of this.projections) e2.add(t2.field);
      return e2;
    }
    canProvideOrdering(e2) {
      let t2 = new Q2();
      for (let e3 of this.projections) t2.add(e3.field);
      for (let { field: n2 } of e2.fields) if (t2.has(n2)) return !1;
      return !0;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2(e2.resolvedFields);
      for (let e3 of this.projections) t2.merge(e3.input.referencedFields), t2.delete(e3.field);
      return new dT(e2.ordering, t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2), i = new $2(0);
      for (let t3 of this.projections) {
        let n3 = t3.input.optimize(e2);
        i = $2.max(i, n3);
      }
      return new $2(0).add($2.max(r3, i));
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2), i = this.projections.map((e2) => new vT(e2.input.getOptimized(), e2.field));
      return new e(r3, i, this.passthrough);
    }
    *evaluate(e2) {
      let t2 = this.getOutputFields(), n2 = yield* this.input.evaluate(e2), r3 = yield* Af2(n2.tuples.map((t3) => Af2(this.projections.map((n3) => G2({ field: n3.field, value: n3.input.evaluate(e2, t3) })))));
      return n2.map(t2, (e3, t3) => {
        let n3 = new mT();
        n3.mergePointers(e3);
        for (let t4 of this.passthrough) {
          let r4 = e3.getValue(t4);
          n3.addValue(t4, r4);
        }
        let i = r3[t3];
        V2(i, "Projections must exist");
        for (let { field: e4, value: t4 } of i) n3.addValue(e4, t4);
        return n3;
      });
    }
  }, bT = { type: 0 }, xT = class extends gT {
    constructor(e, t2, n2) {
      super(n2), this.referencedFields = e, this.referencedOuterFields = t2, this.isSynchronous = n2;
    }
    referencedFields;
    referencedOuterFields;
    isSynchronous;
    evaluateSync() {
      return Df2(this.evaluate(void 0, void 0));
    }
    evaluateAsync() {
      return Of2(this.evaluate(void 0, void 0));
    }
  }, ST = { type: 0 }, CT = class {
    constructor(e, t2) {
      this.when = e, this.then = t2;
    }
    when;
    then;
    getHash() {
      return K2("CaseCondition", this.when, this.then);
    }
  }, wT = class e extends xT {
    constructor(e2, t2, n2) {
      let r3 = new Q2(), i = new Q2(), a2 = !0;
      e2 && (r3.merge(e2.referencedFields), i.merge(e2.referencedOuterFields), a2 &&= e2.isSynchronous);
      for (let { when: e3, then: n3 } of t2) r3.merge(e3.referencedFields), i.merge(e3.referencedOuterFields), a2 &&= e3.isSynchronous, r3.merge(n3.referencedFields), i.merge(n3.referencedOuterFields), a2 &&= n3.isSynchronous;
      n2 && (r3.merge(n2.referencedFields), i.merge(n2.referencedOuterFields), a2 &&= n2.isSynchronous), super(r3, i, a2), this.input = e2, this.conditions = t2, this.otherwise = n2;
    }
    input;
    conditions;
    otherwise;
    definition = { type: "unknown", isNullable: !0 };
    getHash() {
      return K2("ScalarCase", this.input, ...this.conditions, this.otherwise);
    }
    optimize(e2) {
      this.input?.optimize(e2);
      for (let t2 of this.conditions) t2.when.optimize(e2), t2.then.optimize(e2);
      return this.otherwise?.optimize(e2), new $2(0);
    }
    getOptimized() {
      let t2 = this.input?.getOptimized(), n2 = this.conditions.map((e2) => new CT(e2.when.getOptimized(), e2.then.getOptimized())), r3 = this.otherwise?.getOptimized();
      return new e(t2, n2, r3);
    }
    *evaluate(e2, t2) {
      let { input: n2, conditions: r3, otherwise: i } = yield* G2({ input: this.input?.evaluate(e2, t2) ?? null, conditions: Af2(this.conditions.map((n3) => G2({ when: n3.when.evaluate(e2, t2), then: n3.then.evaluate(e2, t2) }))), otherwise: this.otherwise?.evaluate(e2, t2) ?? null });
      if (this.input) {
        for (let { when: e3, then: t3 } of r3) if (Z2.equal(n2, e3, ST)) return t3;
      } else for (let { when: e3, then: t3 } of r3) if (Hf2(e3)) return t3;
      return i;
    }
  }, TT = class {
    constructor(e, t2, n2) {
      this.normalizer = e, this.query = t2, this.locale = n2;
    }
    normalizer;
    query;
    locale;
    collectionId = 0;
    indexId = 0;
    fieldId = 0;
    subqueries = [];
    build() {
      let e = new fT();
      return this.buildQuery(e, this.query);
    }
    buildQuery(e, t2) {
      let n2 = { type: "Select", ...t2 };
      return this.buildSelect(e, n2);
    }
    buildSelect(e, t2) {
      let n2 = this.buildFrom(e, t2.from), r3 = n2.getRequiredOrdering();
      if (t2.where) {
        let e2 = n2.takeNode(), r4 = this.buildExpression(n2, t2.where), i2 = this.normalizer.newRelationalFilter(e2, r4);
        n2.setNode(i2);
      }
      let i = [], a2 = new Q2(), o;
      if (t2.orderBy) {
        o = new uT();
        for (let e2 of t2.orderBy) if (e2.type === "Identifier") {
          let t3 = n2.resolveField(e2.name, e2.collection);
          if (Qe3(t3)) continue;
          a2.add(t3.field);
          let r4 = new lT(t3.field, e2.direction);
          o.push(r4);
        } else {
          let t3 = this.buildExpression(n2, e2), r4 = new cT(this.fieldId++, void 0, t3.definition, void 0), a3 = new vT(t3, r4);
          i.push(a3);
          let s2 = new lT(r4, e2.direction);
          o.push(s2);
        }
        o.merge(r3);
      } else o = r3;
      let s = this.buildSelectList(n2, t2.select, a2, i);
      if (s.setOrdering(o), t2.offset) {
        let n3 = s.takeNode(), r4 = this.buildExpression(e, t2.offset), i2 = this.normalizer.newRelationalOffset(n3, r4, o);
        s.setNode(i2);
      }
      if (t2.limit) {
        let n3 = s.takeNode(), r4 = this.buildExpression(e, t2.limit), i2 = this.normalizer.newRelationalLimit(n3, r4, o);
        s.setNode(i2);
      }
      return s;
    }
    buildSelectList(e, t2, n2, r3) {
      let i = e.push(), a2 = new Q2(n2), o = [...r3];
      for (let n3 of t2) if (n3.type === "Identifier") {
        let t3 = e.resolveField(n3.name, n3.collection);
        if (Qe3(t3)) continue;
        a2.add(t3.field), i.addField({ ...t3, name: n3.alias ?? t3.name });
      } else {
        let t3 = this.buildExpression(e, n3);
        V2(n3.alias, "Subqueries should have an alias");
        let r4 = this.fieldId++, a3 = n3.alias, s2 = new cT(r4, a3, t3.definition, void 0), c2 = new vT(t3, s2);
        o.push(c2), i.addField({ field: s2, name: a3 });
      }
      let s = e.takeNode(), c = this.normalizer.newRelationalProject(s, o, a2);
      return i.setNode(c), i;
    }
    buildFrom(e, t2) {
      switch (t2.type) {
        case "Collection":
          return this.buildCollection(e, t2);
        case "LeftJoin":
          return this.buildJoin(e, t2);
        default:
          H2(t2, "Unsupported from type");
      }
    }
    buildCollection(e, t2) {
      let n2 = e.push(), r3 = vp2(t2.data, this.locale), i = t2.alias, a2 = new aT(this.collectionId++, i, r3);
      for (let [e2, t3] of Object.entries(r3.schema)) {
        let r4 = new cT(this.fieldId++, e2, t3, a2);
        n2.addField({ field: r4, name: e2, collectionName: i }), a2.addNamedField(e2, r4);
      }
      {
        let e2 = new cT(this.fieldId++, rT, { type: "number", isNullable: !1 }, a2);
        n2.addField({ field: e2, name: rT, collectionName: i });
        let t3 = new uT(), r4 = new lT(e2);
        t3.push(r4), n2.setOrdering(t3);
      }
      for (let e2 of r3.indexes) {
        let t3 = [];
        for (let r5 of e2.fields) {
          let e3 = this.buildExpression(n2, r5);
          t3.push(e3);
        }
        let r4;
        e2.where && (r4 = this.buildExpression(n2, e2.where));
        let i2 = new uT(), o2 = new oT(this.indexId++, e2, a2, t3, r4, i2);
        a2.indexes.add(o2);
      }
      let o = this.normalizer.newRelationalScan(a2);
      return n2.setNode(o), n2;
    }
    buildJoin(e, t2) {
      let n2 = this.buildFrom(e, t2.left), r3 = this.buildFrom(e, t2.right), i = new uT(), a2 = n2.getRequiredOrdering();
      i.merge(a2);
      let o = r3.getRequiredOrdering();
      i.merge(o);
      let s = e.push();
      s.addFieldsFromScope(n2), s.addFieldsFromScope(r3), s.setOrdering(i);
      let c = this.buildExpression(s, t2.constraint), l = n2.takeNode(), u = r3.takeNode(), d;
      switch (t2.type) {
        case "LeftJoin":
          d = this.normalizer.newRelationalLeftJoin(l, u, c);
          break;
        default:
          H2(t2.type, "Unsupported join type");
      }
      return s.setNode(d), s;
    }
    buildExpression(e, t2) {
      switch (t2.type) {
        case "Identifier":
          return this.buildIdentifier(e, t2);
        case "LiteralValue":
          return this.buildLiteralValue(t2);
        case "FunctionCall":
          return this.buildFunctionCall(e, t2);
        case "Case":
          return this.buildCase(e, t2);
        case "UnaryOperation":
          return this.buildUnaryOperation(e, t2);
        case "BinaryOperation":
          return this.buildBinaryOperation(e, t2);
        case "TypeCast":
          return this.buildTypeCast(e, t2);
        case "Select":
          throw Error("Subqueries are only supported inside subquery function calls");
        default:
          H2(t2, "Unsupported expression");
      }
    }
    buildIdentifier(e, t2) {
      let n2 = e.resolveField(t2.name, t2.collection);
      if (n2) {
        let e2 = !1;
        for (let t3 of this.subqueries) e2 ? t3.referencedOuterFields.add(n2.field) : (e2 = t3.inScope.has(n2), e2 && t3.referencedFields.add(n2.field));
        return this.normalizer.newScalarVariable(n2.field, e2);
      }
      return this.normalizer.newScalarConstant(Xw, null);
    }
    buildLiteralValue(e) {
      let t2 = Z2.parse(e.value);
      return this.normalizer.newScalarConstant(Xw, t2);
    }
    buildFunctionCall(e, t2) {
      let n2 = (n3) => {
        let r4 = t2.arguments[n3];
        return V2(r4, "Missing argument"), this.buildExpression(e, r4);
      }, r3 = t2.functionName;
      switch (r3) {
        case "CONTAINS": {
          let e2 = n2(0), t3 = n2(1);
          return this.normalizer.newScalarContains(e2, t3);
        }
        case "STARTS_WITH": {
          let e2 = n2(0), t3 = n2(1);
          return this.normalizer.newScalarStartsWith(e2, t3);
        }
        case "ENDS_WITH": {
          let e2 = n2(0), t3 = n2(1);
          return this.normalizer.newScalarEndsWith(e2, t3);
        }
        case "LENGTH": {
          let e2 = n2(0);
          return this.normalizer.newScalarLength(e2);
        }
        case "INDEX_OF": {
          let e2 = n2(0), t3 = n2(1);
          return this.normalizer.newScalarIndexOf(e2, t3);
        }
        case "ARRAY": {
          let n3 = t2.arguments[0];
          return V2(n3, "Missing argument"), V2(n3.type === "Select", "Subqueries require a select expression"), this.buildSubqueryArray(e, n3);
        }
        case "FLAT_ARRAY": {
          let n3 = t2.arguments[0];
          return V2(n3, "Missing argument"), V2(n3.type === "Select", "Subqueries require a select expression"), this.buildSubqueryFlatArray(e, n3);
        }
        case "INTERSECT": {
          let e2 = n2(0), t3 = n2(1);
          return this.normalizer.newScalarIntersection(e2, t3);
        }
        default:
          H2(r3, "Unsupported function name");
      }
    }
    buildSubqueryArray(e, t2) {
      try {
        let n2 = new ET(e);
        this.subqueries.push(n2);
        let r3 = this.buildSelect(e, t2), i = r3.takeNode(), a2 = r3.getNamedFields(), o = r3.getRequiredOrdering(), s = n2.referencedFields, c = n2.referencedOuterFields;
        return this.normalizer.newScalarArray(i, a2, o, s, c);
      } finally {
        this.subqueries.pop();
      }
    }
    buildSubqueryFlatArray(e, t2) {
      try {
        let n2 = new ET(e);
        this.subqueries.push(n2);
        let r3 = this.buildSelect(e, t2), i = r3.takeNode(), a2 = r3.getSingleField(), o = r3.getRequiredOrdering(), s = n2.referencedFields, c = n2.referencedOuterFields;
        return this.normalizer.newScalarFlatArray(i, a2, o, s, c);
      } finally {
        this.subqueries.pop();
      }
    }
    buildCase(e, t2) {
      let n2;
      t2.value && (n2 = this.buildExpression(e, t2.value));
      let r3 = t2.conditions.map((t3) => new CT(this.buildExpression(e, t3.when), this.buildExpression(e, t3.then))), i;
      return t2.else && (i = this.buildExpression(e, t2.else)), this.normalizer.newScalarCase(n2, r3, i);
    }
    buildUnaryOperation(e, t2) {
      let n2 = this.buildExpression(e, t2.value);
      switch (t2.operator) {
        case "not":
          return this.normalizer.newScalarNot(n2);
        default:
          H2(t2.operator, "Unsupported unary operator");
      }
    }
    buildBinaryOperation(e, t2) {
      let n2 = this.buildExpression(e, t2.left), r3 = this.buildExpression(e, t2.right);
      switch (t2.operator) {
        case "and":
          return this.normalizer.newScalarAnd(n2, r3);
        case "or":
          return this.normalizer.newScalarOr(n2, r3);
        case "==":
          return this.normalizer.newScalarEquals(n2, r3);
        case "!=":
          return this.normalizer.newScalarNotEquals(n2, r3);
        case "<":
          return this.normalizer.newScalarLessThan(n2, r3);
        case "<=":
          return this.normalizer.newScalarLessThanOrEqual(n2, r3);
        case ">":
          return this.normalizer.newScalarGreaterThan(n2, r3);
        case ">=":
          return this.normalizer.newScalarGreaterThanOrEqual(n2, r3);
        case "in":
          return this.normalizer.newScalarIn(n2, r3);
        default:
          H2(t2.operator, "Unsupported binary operator");
      }
    }
    buildTypeCast(e, t2) {
      let n2 = this.buildExpression(e, t2.value);
      switch (t2.dataType) {
        case "BOOLEAN":
          return this.normalizer.newScalarCast(n2, { type: "boolean", isNullable: !0 });
        case "DATE":
          return this.normalizer.newScalarCast(n2, { type: "date", isNullable: !0 });
        case "NUMBER":
          return this.normalizer.newScalarCast(n2, { type: "number", isNullable: !0 });
        case "STRING":
          return this.normalizer.newScalarCast(n2, { type: "string", isNullable: !0 });
        default:
          throw Error("Unsupported data type");
      }
    }
  }, ET = class {
    constructor(e) {
      this.inScope = e;
    }
    inScope;
    referencedFields = new Q2();
    referencedOuterFields = new Q2();
  }, DT = class e extends _T {
    constructor(e2, t2) {
      super(e2.isSynchronous && t2.isSynchronous), this.input = e2, this.predicate = t2, this.inputGroup = e2.getGroup();
    }
    input;
    predicate;
    inputGroup;
    getHash() {
      return K2("RelationalFilter", this.inputGroup.id, this.predicate);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering() {
      return !0;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2(e2.resolvedFields);
      return t2.merge(this.predicate.referencedFields), new dT(e2.ordering, t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2), i = this.predicate.optimize(e2);
      return new $2(0).add($2.max(r3, i));
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2), i = this.predicate.getOptimized();
      return new e(r3, i);
    }
    *evaluate(e2) {
      let t2 = yield* this.input.evaluate(e2), n2 = yield* Af2(t2.tuples.map((t3) => this.predicate.evaluate(e2, t3)));
      return t2.filter((e3, t3) => Hf2(n2[t3] ?? null));
    }
  }, OT = class e extends _T {
    constructor(e2, t2) {
      super(!1), this.index = e2, this.query = t2;
    }
    index;
    query;
    getHash() {
      return K2("RelationalIndexLookup", this.index.id, ...this.query);
    }
    getOutputFields() {
      return this.index.collection.fields;
    }
    canProvideOrdering(e2) {
      return e2.equals(this.index.ordering);
    }
    canProvideResolvedFields(e2) {
      return e2.subsetOf(this.index.resolvedFields);
    }
    optimize() {
      let e2 = this.query.every((e3) => e3.type === "All");
      return $2.estimate(1, e2 ? 100 * pT : 50 * pT);
    }
    getOptimized() {
      return new e(this.index, this.query);
    }
    *evaluate() {
      let e2 = this.index, t2 = e2.collection, n2 = this.getOutputFields(), r3 = yield e2.data.lookupItems(this.query, wf2()), i = wf2(), a2 = [];
      for (let n3 of r3) {
        let r4 = Ef2(i);
        r4 && (yield r4);
        let o = new mT();
        for (let r5 of e2.resolvedFields) {
          let e3 = r5.getValue(n3);
          o.addPointer(t2, n3.pointer), o.addValue(r5, e3);
        }
        a2.push(o);
      }
      return new hT(n2, a2);
    }
  }, kT = class e extends _T {
    constructor(e2, t2) {
      super(e2.isSynchronous && t2.isSynchronous), this.left = e2, this.right = t2, this.leftGroup = e2.getGroup(), this.rightGroup = t2.getGroup();
    }
    left;
    right;
    leftGroup;
    rightGroup;
    getHash() {
      return K2("RelationalIntersection", this.leftGroup.id, this.rightGroup.id);
    }
    getOutputFields() {
      let e2 = new Q2(), t2 = this.leftGroup.relational.outputFields, n2 = this.rightGroup.relational.outputFields;
      for (let r3 of t2) n2.has(r3) && e2.add(r3);
      return e2;
    }
    canProvideOrdering() {
      return !1;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getChildRequiredProps(e2) {
      return new dT(new uT(), e2.resolvedFields);
    }
    optimize(e2, t2) {
      let n2 = this.getChildRequiredProps(t2), r3 = e2.optimizeGroup(this.leftGroup, n2), i = this.getChildRequiredProps(t2), a2 = e2.optimizeGroup(this.rightGroup, i);
      return $2.max(r3, a2);
    }
    getOptimized(t2) {
      let n2 = this.getChildRequiredProps(t2), r3 = this.leftGroup.getOptimized(n2), i = this.getChildRequiredProps(t2), a2 = this.rightGroup.getOptimized(i);
      return new e(r3, a2);
    }
    *evaluate(e2) {
      let { left: t2, right: n2 } = yield* G2({ left: this.left.evaluate(e2), right: this.right.evaluate(e2) });
      return t2.intersection(n2);
    }
  }, AT = class e extends _T {
    constructor(e2) {
      super(!1), this.collection = e2;
    }
    collection;
    getHash() {
      return K2("RelationalScan", this.collection.id);
    }
    getOutputFields() {
      return this.collection.fields;
    }
    canProvideOrdering() {
      return !1;
    }
    canProvideResolvedFields(e2) {
      return e2.subsetOf(this.collection.fields);
    }
    optimize() {
      return $2.estimate(1, 200 * pT);
    }
    getOptimized() {
      return new e(this.collection);
    }
    *evaluate() {
      let e2 = this.collection, t2 = this.getOutputFields(), n2 = yield e2.data.scanItems(wf2()), r3 = wf2(), i = [];
      for (let a2 of n2) {
        let n3 = Ef2(r3);
        n3 && (yield n3);
        let o = new mT();
        for (let n4 of t2) {
          let t3 = n4.getValue(a2);
          o.addPointer(e2, a2.pointer), o.addValue(n4, t3);
        }
        i.push(o);
      }
      return new hT(t2, i);
    }
  }, jT = class e extends _T {
    constructor(e2, t2) {
      super(e2.isSynchronous && t2.isSynchronous), this.left = e2, this.right = t2, this.leftGroup = e2.getGroup(), this.rightGroup = t2.getGroup();
    }
    left;
    right;
    leftGroup;
    rightGroup;
    getHash() {
      return K2("RelationalUnion", this.leftGroup.id, this.rightGroup.id);
    }
    getOutputFields() {
      let e2 = new Q2(), t2 = this.leftGroup.relational.outputFields, n2 = this.rightGroup.relational.outputFields;
      for (let r3 of t2) n2.has(r3) && e2.add(r3);
      return e2;
    }
    canProvideOrdering() {
      return !1;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getChildRequiredProps(e2) {
      return new dT(new uT(), e2.resolvedFields);
    }
    optimize(e2, t2) {
      let n2 = this.getChildRequiredProps(t2), r3 = e2.optimizeGroup(this.leftGroup, n2), i = this.getChildRequiredProps(t2), a2 = e2.optimizeGroup(this.rightGroup, i);
      return $2.max(r3, a2);
    }
    getOptimized(t2) {
      let n2 = this.getChildRequiredProps(t2), r3 = this.leftGroup.getOptimized(n2), i = this.getChildRequiredProps(t2), a2 = this.rightGroup.getOptimized(i);
      return new e(r3, a2);
    }
    *evaluate(e2) {
      let { left: t2, right: n2 } = yield* G2({ left: this.left.evaluate(e2), right: this.right.evaluate(e2) });
      return t2.union(n2);
    }
  }, MT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarAnd", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Hf2(n2) && Hf2(r3) };
    }
  }, NT = class extends xT {
    constructor(e, t2) {
      let n2 = new Q2(), r3 = new Q2();
      super(n2, r3, !0), this.definition = e, this.value = t2;
    }
    definition;
    value;
    getHash() {
      return K2("ScalarConstant", this.definition, this.value);
    }
    optimize() {
      return new $2(0);
    }
    getOptimized() {
      return this;
    }
    *evaluate() {
      return this.value;
    }
  }, PT = { type: 0 }, FT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.source = e2, this.target = t2;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarContains", this.source, this.target);
    }
    optimize(e2) {
      let t2 = this.source.optimize(e2), n2 = this.target.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.source.getOptimized(), n2 = this.target.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { source: n2, target: r3 } = yield* G2({ source: this.source.evaluate(e2, t2), target: this.target.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.contains(n2, r3, PT) };
    }
  }, IT = { type: 0 }, LT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.source = e2, this.target = t2;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarEndsWith", this.source, this.target);
    }
    optimize(e2) {
      let t2 = this.source.optimize(e2), n2 = this.target.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.source.getOptimized(), n2 = this.target.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { source: n2, target: r3 } = yield* G2({ source: this.source.evaluate(e2, t2), target: this.target.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.endsWith(n2, r3, IT) };
    }
  }, RT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarEquals", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.equal(n2, r3, bT) };
    }
  }, zT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarGreaterThan", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.greaterThan(n2, r3, bT) };
    }
  }, BT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarGreaterThanOrEqual", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.greaterThanOrEqual(n2, r3, bT) };
    }
  }, VT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarLessThan", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.lessThan(n2, r3, bT) };
    }
  }, HT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarLessThanOrEqual", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.lessThanOrEqual(n2, r3, bT) };
    }
  }, UT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarNotEquals", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: !Z2.equal(n2, r3, bT) };
    }
  }, WT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarOr", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Hf2(n2) || Hf2(r3) };
    }
  }, GT = { type: 0 }, KT = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.source = e2, this.target = t2;
    }
    source;
    target;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarStartsWith", this.source, this.target);
    }
    optimize(e2) {
      let t2 = this.source.optimize(e2), n2 = this.target.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.source.getOptimized(), n2 = this.target.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { source: n2, target: r3 } = yield* G2({ source: this.source.evaluate(e2, t2), target: this.target.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.startsWith(n2, r3, GT) };
    }
  }, qT = class {
    constructor(e) {
      this.normalizer = e, this.memo = e.memo;
    }
    normalizer;
    memo;
    explore(e) {
      let t2 = e.getGroup();
      if (e instanceof DT) {
        if (e.predicate instanceof MT) {
          let n2 = new kT(this.normalizer.newRelationalFilter(e.input, e.predicate.left), this.normalizer.newRelationalFilter(e.input, e.predicate.right));
          this.memo.addRelational(n2, t2);
        }
        if (e.predicate instanceof WT) {
          let n2 = new jT(this.normalizer.newRelationalFilter(e.input, e.predicate.left), this.normalizer.newRelationalFilter(e.input, e.predicate.right));
          this.memo.addRelational(n2, t2);
        }
      }
      if (e instanceof AT) for (let n2 of e.collection.indexes) {
        if (n2.constraint) continue;
        let e2 = new OT(n2, Np2(n2.lookupNodes.length));
        this.memo.addRelational(e2, t2);
      }
      if (e instanceof DT) {
        for (let n2 of e.inputGroup.nodes) if (n2 instanceof AT) for (let r3 of n2.collection.indexes) {
          if (e.predicate instanceof RT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("Equals")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "Equals", value: e.predicate.right.value };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof UT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("NotEquals")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "NotEquals", value: e.predicate.right.value };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof VT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("LessThan")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "LessThan", value: e.predicate.right.value, inclusive: !1 };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof HT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("LessThan")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "LessThan", value: e.predicate.right.value, inclusive: !0 };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof zT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("GreaterThan")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "GreaterThan", value: e.predicate.right.value, inclusive: !1 };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof BT && e.predicate.left === r3.lookupNodes[0] && e.predicate.right instanceof NT && r3.data.supportedLookupTypes.includes("GreaterThan")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "GreaterThan", value: e.predicate.right.value, inclusive: !0 };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof FT && e.predicate.source === r3.lookupNodes[0] && e.predicate.target instanceof NT && r3.data.supportedLookupTypes.includes("Contains")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "Contains", value: e.predicate.target.value };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof KT && e.predicate.source === r3.lookupNodes[0] && e.predicate.target instanceof NT && r3.data.supportedLookupTypes.includes("StartsWith")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "StartsWith", value: e.predicate.target.value };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
          if (e.predicate instanceof LT && e.predicate.source === r3.lookupNodes[0] && e.predicate.target instanceof NT && r3.data.supportedLookupTypes.includes("EndsWith")) {
            let n3 = Np2(r3.lookupNodes.length);
            n3[0] = { type: "EndsWith", value: e.predicate.target.value };
            let i = new OT(r3, n3);
            this.memo.addRelational(i, t2);
          }
        }
      }
    }
  }, JT = class {
    constructor(e, t2) {
      this.id = e, this.relational = t2;
    }
    id;
    relational;
    nodes = [];
    winners = /* @__PURE__ */ new Map();
    addNode(e) {
      this.nodes.push(e), e.setGroup(this);
    }
    getWinner(e) {
      let t2 = e.getHash(), n2 = this.winners.get(t2);
      if (n2) return n2;
      let r3 = new YT();
      return this.winners.set(t2, r3), r3;
    }
    getOptimized(e) {
      let t2 = this.getWinner(e);
      V2(t2.node, "Group not optimized");
      let n2 = t2.node.getOptimized(e);
      return n2.setGroup(this), n2;
    }
  }, YT = class {
    node;
    cost = new $2(1 / 0);
    nodes = [];
    update(e, t2) {
      this.nodes.push(e), $2.compare(t2, this.cost) < 0 && (this.node = e, this.cost = t2);
    }
  }, XT = class {
    constructor(e) {
      this.outputFields = e;
    }
    outputFields;
    isCompatible(e) {
      return this.outputFields.equals(e.outputFields);
    }
  }, ZT = class {
    nodes = /* @__PURE__ */ new Map();
    groups = [];
    addGroup(e) {
      let t2 = new JT(this.groups.length, e);
      return this.groups.push(t2), t2;
    }
    addRelational(e, t2) {
      let n2 = e.getHash(), r3 = this.nodes.get(n2);
      if (r3) return r3;
      this.nodes.set(n2, e);
      let i = new XT(e.getOutputFields());
      return t2 ??= this.addGroup(i), t2.addNode(e), V2(i.isCompatible(t2.relational), "Group has inconsistent relational props"), e;
    }
    addScalar(e) {
      let t2 = e.getHash();
      return this.nodes.get(t2) || (this.nodes.set(t2, e), e);
    }
  }, QT = class e extends _T {
    constructor(e2, t2, n2) {
      super(e2.isSynchronous && t2.isSynchronous && n2.isSynchronous), this.left = e2, this.right = t2, this.constraint = n2, this.leftGroup = e2.getGroup(), this.rightGroup = t2.getGroup();
    }
    left;
    right;
    constraint;
    leftGroup;
    rightGroup;
    getHash() {
      return K2("RelationalLeftJoin", this.leftGroup.id, this.rightGroup.id, this.constraint);
    }
    getOutputFields() {
      let e2 = new Q2();
      return e2.merge(this.leftGroup.relational.outputFields), e2.merge(this.rightGroup.relational.outputFields), e2;
    }
    canProvideOrdering() {
      return !1;
    }
    canProvideResolvedFields() {
      return !0;
    }
    getChildRequiredProps(e2, t2) {
      let n2 = new Q2(), r3 = e2.relational.outputFields;
      for (let e3 of t2.resolvedFields) r3.has(e3) && n2.add(e3);
      for (let e3 of this.constraint.referencedFields) r3.has(e3) && n2.add(e3);
      return new dT(new uT(), n2);
    }
    optimize(e2, t2) {
      let n2 = this.getChildRequiredProps(this.leftGroup, t2), r3 = e2.optimizeGroup(this.leftGroup, n2), i = this.getChildRequiredProps(this.rightGroup, t2), a2 = e2.optimizeGroup(this.rightGroup, i), o = this.constraint.optimize(e2);
      return $2.max($2.max(r3, a2), o);
    }
    getOptimized(t2) {
      let n2 = this.getChildRequiredProps(this.leftGroup, t2), r3 = this.leftGroup.getOptimized(n2), i = this.getChildRequiredProps(this.rightGroup, t2), a2 = this.rightGroup.getOptimized(i), o = this.constraint.getOptimized();
      return new e(r3, a2, o);
    }
    *evaluateScalarEquals(e2, t2, n2, r3, i) {
      let a2 = /* @__PURE__ */ new Map();
      for (let e3 of t2.tuples) {
        let t3 = yield* r3.evaluate(i, e3), n3 = JSON.stringify(t3?.value ?? null), o2 = a2.get(n3) ?? [];
        o2.push(e3), a2.set(n3, o2);
      }
      let o = new hT(this.getOutputFields());
      for (let t3 of e2.tuples) {
        let e3 = yield* n2.evaluate(i, t3), r4 = JSON.stringify(e3?.value ?? null), s = a2.get(r4) ?? [];
        if (s.length === 0) o.push(t3);
        else for (let e4 of s) {
          let n3 = new mT();
          n3.merge(t3), n3.merge(e4), o.push(n3);
        }
      }
      return o;
    }
    *evaluate(e2) {
      let { left: t2, right: n2 } = yield* G2({ left: this.left.evaluate(e2), right: this.right.evaluate(e2) });
      if (this.constraint instanceof RT) {
        if (this.constraint.left.referencedFields.subsetOf(this.leftGroup.relational.outputFields) && this.constraint.right.referencedFields.subsetOf(this.rightGroup.relational.outputFields)) return yield* this.evaluateScalarEquals(t2, n2, this.constraint.left, this.constraint.right, e2);
        if (this.constraint.right.referencedFields.subsetOf(this.leftGroup.relational.outputFields) && this.constraint.left.referencedFields.subsetOf(this.rightGroup.relational.outputFields)) return yield* this.evaluateScalarEquals(t2, n2, this.constraint.right, this.constraint.left, e2);
      }
      let r3 = new hT(this.getOutputFields());
      for (let i of t2.tuples) {
        let t3 = !1;
        for (let a2 of n2.tuples) {
          let n3 = new mT();
          n3.merge(i), n3.merge(a2), Hf2(yield* this.constraint.evaluate(e2, n3)) && (r3.push(n3), t3 = !0);
        }
        t3 || r3.push(i);
      }
      return r3;
    }
  }, $T = class e extends _T {
    constructor(e2, t2, n2) {
      super(e2.isSynchronous && t2.isSynchronous), this.input = e2, this.limit = t2, this.ordering = n2, this.inputGroup = e2.getGroup();
    }
    input;
    limit;
    ordering;
    inputGroup;
    getHash() {
      return K2("RelationalLimit", this.inputGroup.id, this.limit);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e2) {
      return e2.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2(e2.resolvedFields);
      return t2.merge(this.limit.referencedFields), new dT(this.ordering, t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2), i = this.limit.optimize(e2);
      return new $2(0).add($2.max(r3, i));
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2), i = this.limit.getOptimized();
      return new e(r3, i, this.ordering);
    }
    *evaluate(e2) {
      let { input: t2, limit: n2 } = yield* G2({ input: this.input.evaluate(e2), limit: this.limit.evaluate(e2, void 0) }), r3 = tp2(n2) ?? 1 / 0;
      return r3 === 1 / 0 ? t2 : t2.slice(0, r3);
    }
  }, eE = class e extends _T {
    constructor(e2, t2, n2) {
      super(e2.isSynchronous && t2.isSynchronous), this.input = e2, this.offset = t2, this.ordering = n2, this.inputGroup = e2.getGroup();
    }
    input;
    offset;
    ordering;
    inputGroup;
    getHash() {
      return K2("RelationalOffset", this.inputGroup.id, this.offset);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e2) {
      return e2.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2(e2.resolvedFields);
      return t2.merge(this.offset.referencedFields), new dT(this.ordering, t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2), i = this.offset.optimize(e2);
      return new $2(0).add($2.max(r3, i));
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2), i = this.offset.getOptimized();
      return new e(r3, i, this.ordering);
    }
    *evaluate(e2) {
      let { input: t2, offset: n2 } = yield* G2({ input: this.input.evaluate(e2), offset: this.offset.evaluate(e2, void 0) }), r3 = tp2(n2) ?? 0;
      return r3 === 0 ? t2 : t2.slice(r3);
    }
  }, tE = class e extends xT {
    constructor(e2, t2, n2, r3, i) {
      super(r3, i, e2.isSynchronous), this.input = e2, this.namedFields = t2, this.ordering = n2, this.referencedFields = r3, this.referencedOuterFields = i, this.inputGroup = e2.getGroup();
      let a2 = {}, o = Object.entries(t2);
      for (let [e3, t3] of o) a2[e3] = t3.definition;
      this.definition = { type: "array", isNullable: !1, definition: { type: "object", isNullable: !1, definitions: a2 } };
    }
    input;
    namedFields;
    ordering;
    referencedFields;
    referencedOuterFields;
    inputGroup;
    definition;
    getHash() {
      let e2 = {}, t2 = Object.entries(this.namedFields);
      for (let [n2, r3] of t2) e2[n2] = r3.id;
      return K2("ScalarArray", this.inputGroup.id, e2, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    getInputRequiredProps() {
      let e2 = new Q2(), t2 = Object.values(this.namedFields);
      for (let n2 of t2) Qe3(n2.collection) || e2.add(n2);
      return new dT(this.ordering, e2);
    }
    optimize(e2) {
      let t2 = this.getInputRequiredProps(), n2 = e2.optimizeGroup(this.inputGroup, t2);
      return new $2(0).add(n2);
    }
    getOptimized() {
      let t2 = this.getInputRequiredProps(), n2 = this.inputGroup.getOptimized(t2);
      return new e(n2, this.namedFields, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    *evaluate(e2, t2) {
      let n2 = new mT();
      e2 && n2.merge(e2), t2 && n2.merge(t2);
      let r3 = yield* this.input.evaluate(n2), i = Object.entries(this.namedFields);
      return { type: "array", value: r3.tuples.map((e3) => {
        let t3 = {};
        for (let [n3, r4] of i) t3[n3] = e3.getValue(r4);
        return { type: "object", value: t3 };
      }) };
    }
  }, nE = class e extends xT {
    constructor(e2, t2) {
      super(e2.referencedFields, e2.referencedOuterFields, e2.isSynchronous), this.input = e2, this.definition = t2, V2(t2.isNullable, "Unsupported non-nullable cast");
    }
    input;
    definition;
    getHash() {
      return K2("ScalarCast", this.input, this.definition);
    }
    optimize(e2) {
      return this.input.optimize(e2);
    }
    getOptimized() {
      let t2 = this.input.getOptimized();
      return new e(t2, this.definition);
    }
    *evaluate(e2, t2) {
      let n2 = yield* this.input.evaluate(e2, t2);
      return Z2.cast(n2, this.definition);
    }
  }, rE = class e extends xT {
    constructor(e2, t2, n2, r3, i) {
      super(r3, i, e2.isSynchronous), this.input = e2, this.field = t2, this.ordering = n2, this.referencedFields = r3, this.referencedOuterFields = i, this.inputGroup = e2.getGroup(), this.definition = { type: "array", isNullable: !1, definition: t2.definition };
    }
    input;
    field;
    ordering;
    referencedFields;
    referencedOuterFields;
    inputGroup;
    definition;
    getHash() {
      return K2("ScalarFlatArray", this.inputGroup.id, this.field.id, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    getInputRequiredProps() {
      let e2 = new Q2();
      return Qe3(this.field.collection) || e2.add(this.field), new dT(this.ordering, e2);
    }
    optimize(e2) {
      let t2 = this.getInputRequiredProps(), n2 = e2.optimizeGroup(this.inputGroup, t2);
      return new $2(0).add(n2);
    }
    getOptimized() {
      let t2 = this.getInputRequiredProps(), n2 = this.inputGroup.getOptimized(t2);
      return new e(n2, this.field, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    *evaluate(e2, t2) {
      let n2 = new mT();
      return e2 && n2.merge(e2), t2 && n2.merge(t2), { type: "array", value: (yield* this.input.evaluate(n2)).tuples.map((e3) => e3.getValue(this.field)) };
    }
  }, iE = { type: 0 }, aE = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarIn", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: Z2.in(n2, r3, iE) };
    }
  }, oE = { type: 1 }, sE = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.source = e2, this.target = t2;
    }
    source;
    target;
    definition = { type: "number", isNullable: !1 };
    getHash() {
      return K2("ScalarIndexOf", this.source, this.target);
    }
    optimize(e2) {
      let t2 = this.source.optimize(e2), n2 = this.target.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.source.getOptimized(), n2 = this.target.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { source: n2, target: r3 } = yield* G2({ source: this.source.evaluate(e2, t2), target: this.target.evaluate(e2, t2) });
      return { type: "number", value: Z2.indexOf(n2, r3, oE) };
    }
  }, cE = class extends Error {
  }, lE = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "array", definition: { type: "string", isNullable: !1 }, isNullable: !1 };
    getHash() {
      return K2("ScalarIntersection", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) }), i = Ip2(n2), a2 = Ip2(r3), o = [], s = i.size < a2.size ? i : a2, c = s === i ? a2 : i;
      for (let e3 of s) c.has(e3) && o.push({ type: "string", value: e3 });
      return { type: "array", value: o };
    }
  }, uE = class e extends xT {
    constructor(e2) {
      super(e2.referencedFields, e2.referencedOuterFields, e2.isSynchronous), this.input = e2;
    }
    input;
    definition = { type: "number", isNullable: !1 };
    getHash() {
      return K2("ScalarLength", this.input);
    }
    optimize(e2) {
      return this.input.optimize(e2);
    }
    getOptimized() {
      let t2 = this.input.getOptimized();
      return new e(t2);
    }
    *evaluate(e2, t2) {
      let n2 = yield* this.input.evaluate(e2, t2);
      return { type: "number", value: Z2.length(n2) };
    }
  }, dE = class e extends xT {
    constructor(e2) {
      super(e2.referencedFields, e2.referencedOuterFields, e2.isSynchronous), this.input = e2;
    }
    input;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarNot", this.input);
    }
    optimize(e2) {
      return this.input.optimize(e2);
    }
    getOptimized() {
      let t2 = this.input.getOptimized();
      return new e(t2);
    }
    *evaluate(e2, t2) {
      return { type: "boolean", value: !Hf2(yield* this.input.evaluate(e2, t2)) };
    }
  }, fE = { type: 0 }, pE = class e extends xT {
    constructor(e2, t2) {
      let n2 = new Q2();
      n2.merge(e2.referencedFields), n2.merge(t2.referencedFields);
      let r3 = new Q2();
      r3.merge(e2.referencedOuterFields), r3.merge(t2.referencedOuterFields);
      let i = e2.isSynchronous && t2.isSynchronous;
      super(n2, r3, i), this.left = e2, this.right = t2;
    }
    left;
    right;
    definition = { type: "boolean", isNullable: !1 };
    getHash() {
      return K2("ScalarNotIn", this.left, this.right);
    }
    optimize(e2) {
      let t2 = this.left.optimize(e2), n2 = this.right.optimize(e2);
      return $2.max(t2, n2);
    }
    getOptimized() {
      let t2 = this.left.getOptimized(), n2 = this.right.getOptimized();
      return new e(t2, n2);
    }
    *evaluate(e2, t2) {
      let { left: n2, right: r3 } = yield* G2({ left: this.left.evaluate(e2, t2), right: this.right.evaluate(e2, t2) });
      return { type: "boolean", value: !Z2.in(n2, r3, fE) };
    }
  }, mE = class extends xT {
    constructor(e, t2) {
      V2(e.name !== rT, "Invalid field name");
      let n2 = new Q2(), r3 = new Q2();
      t2 ? r3.add(e) : n2.add(e), super(n2, r3, !0), this.field = e, this.isOuterField = t2, this.definition = e.definition;
    }
    field;
    isOuterField;
    definition;
    getHash() {
      return K2("ScalarVariable", this.field.id, this.isOuterField);
    }
    optimize() {
      return new $2(0);
    }
    getOptimized() {
      return this;
    }
    *evaluate(e, t2) {
      return this.isOuterField ? (V2(e, "Context must exist"), e.getValue(this.field)) : (V2(t2, "Tuple must exist"), t2.getValue(this.field));
    }
  }, hE = class {
    constructor(e) {
      this.memo = e;
    }
    memo;
    finishRelational(e) {
      return this.memo.addRelational(e);
    }
    newRelationalScan(e) {
      let t2 = new AT(e);
      return this.finishRelational(t2);
    }
    newRelationalIndexLookup(e, t2) {
      let n2 = new OT(e, t2);
      return this.finishRelational(n2);
    }
    newRelationalLeftJoin(e, t2, n2) {
      let r3 = new QT(e, t2, n2);
      return this.finishRelational(r3);
    }
    newRelationalRightJoin(e, t2, n2) {
      return this.newRelationalLeftJoin(t2, e, n2);
    }
    newRelationalFilter(e, t2) {
      if (t2 instanceof NT && t2.value?.type === "boolean" && t2.value.value === !0) return e;
      if (e instanceof QT && t2.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
        let n3 = this.newRelationalFilter(e.left, t2);
        return this.newRelationalLeftJoin(n3, e.right, e.constraint);
      }
      let n2 = new DT(e, t2);
      return this.finishRelational(n2);
    }
    newRelationalProject(e, t2, n2) {
      let r3 = new yT(e, t2, n2);
      return this.finishRelational(r3);
    }
    newRelationalLimit(e, t2, n2) {
      if (e instanceof yT && t2.referencedFields.subsetOf(e.inputGroup.relational.outputFields) && n2.providedByFields(e.inputGroup.relational.outputFields)) {
        let r4 = this.newRelationalLimit(e.input, t2, n2);
        return this.newRelationalProject(r4, e.projections, e.passthrough);
      }
      let r3 = new $T(e, t2, n2);
      return this.finishRelational(r3);
    }
    newRelationalOffset(e, t2, n2) {
      let r3 = new eE(e, t2, n2);
      return this.finishRelational(r3);
    }
    finishScalar(e) {
      if (!(e instanceof NT) && e.isSynchronous && e.referencedFields.size === 0 && e.referencedOuterFields.size === 0) {
        let t2 = e.evaluateSync();
        return this.newScalarConstant(e.definition, t2);
      }
      return this.memo.addScalar(e);
    }
    removeUnknown(e, t2) {
      if (e.definition.type !== "unknown" || t2.type === "unknown") return e;
      let n2 = { ...t2, isNullable: !0 };
      return this.newScalarCast(e, n2);
    }
    newScalarVariable(e, t2) {
      let n2 = new mE(e, t2);
      return this.finishScalar(n2);
    }
    newScalarConstant(e, t2) {
      let n2 = new NT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarNot(e) {
      if (e instanceof dE) return e.input.definition.type === "boolean" ? e.input : this.newScalarCast(e.input, { type: "boolean", isNullable: !0 });
      if (e instanceof RT) return this.newScalarNotEquals(e.left, e.right);
      if (e instanceof UT) return this.newScalarEquals(e.left, e.right);
      if (e instanceof VT) return this.newScalarGreaterThanOrEqual(e.left, e.right);
      if (e instanceof HT) return this.newScalarGreaterThan(e.left, e.right);
      if (e instanceof zT) return this.newScalarLessThanOrEqual(e.left, e.right);
      if (e instanceof BT) return this.newScalarLessThan(e.left, e.right);
      if (e instanceof MT) {
        let t3 = this.newScalarNot(e.left), n2 = this.newScalarNot(e.right);
        return this.newScalarOr(t3, n2);
      }
      if (e instanceof WT) {
        let t3 = this.newScalarNot(e.left), n2 = this.newScalarNot(e.right);
        return this.newScalarAnd(t3, n2);
      }
      let t2 = new dE(e);
      return this.finishScalar(t2);
    }
    newScalarAnd(e, t2) {
      if (t2 instanceof NT && t2.value?.type === "boolean" && t2.value.value === !0) return e;
      if (e instanceof NT && e.value?.type === "boolean" && e.value.value === !0 || t2 instanceof NT && t2.value?.type === "boolean" && t2.value.value === !1) return t2;
      if (e instanceof NT && e.value?.type === "boolean" && e.value.value === !1) return e;
      let n2 = new MT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarOr(e, t2) {
      if (t2 instanceof NT && t2.value?.type === "boolean" && t2.value.value === !0) return t2;
      if (e instanceof NT && e.value?.type === "boolean" && e.value.value === !0 || t2 instanceof NT && t2.value?.type === "boolean" && t2.value.value === !1) return e;
      if (e instanceof NT && e.value?.type === "boolean" && e.value.value === !1) return t2;
      let n2 = new WT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarEquals(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarEquals(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new RT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarNotEquals(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarNotEquals(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new UT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarLessThan(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarGreaterThan(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new VT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarLessThanOrEqual(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarGreaterThanOrEqual(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new HT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarGreaterThan(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarLessThan(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new zT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarGreaterThanOrEqual(e, t2) {
      let n2 = e instanceof mE;
      if (t2 instanceof mE && !n2) return this.newScalarLessThanOrEqual(t2, e);
      e = this.removeUnknown(e, t2.definition), t2 = this.removeUnknown(t2, e.definition);
      let r3 = new BT(e, t2);
      return this.finishScalar(r3);
    }
    newScalarIn(e, t2) {
      t2.definition.type === "array" && (e = this.removeUnknown(e, t2.definition.definition));
      let n2 = { type: "array", isNullable: !0, definition: e.definition };
      t2 = this.removeUnknown(t2, n2);
      let r3 = new aE(e, t2);
      return this.finishScalar(r3);
    }
    newScalarNotIn(e, t2) {
      t2.definition.type === "array" && (e = this.removeUnknown(e, t2.definition.definition));
      let n2 = { type: "array", isNullable: !0, definition: e.definition };
      t2 = this.removeUnknown(t2, n2);
      let r3 = new pE(e, t2);
      return this.finishScalar(r3);
    }
    newScalarCase(e, t2, n2) {
      if (e) {
        let n3 = [];
        for (let { when: r4, then: i } of t2) {
          let t3 = new CT(this.removeUnknown(r4, e.definition), i);
          n3.push(t3);
        }
        t2 = n3;
      }
      let r3 = new wT(e, t2, n2);
      return this.finishScalar(r3);
    }
    newScalarContains(e, t2) {
      let n2 = new FT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarStartsWith(e, t2) {
      let n2 = new KT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarEndsWith(e, t2) {
      let n2 = new LT(e, t2);
      return this.finishScalar(n2);
    }
    newScalarLength(e) {
      let t2 = new uE(e);
      return this.finishScalar(t2);
    }
    newScalarIndexOf(e, t2) {
      let n2 = new sE(e, t2);
      return this.finishScalar(n2);
    }
    newScalarArray(e, t2, n2, r3, i) {
      let a2 = new tE(e, t2, n2, r3, i);
      return this.finishScalar(a2);
    }
    newScalarFlatArray(e, t2, n2, r3, i) {
      let a2 = new rE(e, t2, n2, r3, i);
      return this.finishScalar(a2);
    }
    newScalarIntersection(e, t2) {
      let n2 = new lE(e, t2);
      return this.finishScalar(n2);
    }
    newScalarCast(e, t2) {
      if (e.definition.type === t2.type) return e;
      let n2 = new nE(e, t2);
      return this.finishScalar(n2);
    }
  }, gE = class extends _T {
  }, _E = class e extends gE {
    constructor(e2, t2, n2) {
      super(!1), this.input = e2, this.fields = t2, this.resolver = n2, this.inputGroup = e2.getGroup();
    }
    input;
    fields;
    resolver;
    inputGroup;
    getHash() {
      return K2("EnforcerResolve", this.inputGroup.id, this.fields);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering() {
      return !0;
    }
    canProvideResolvedFields(e2) {
      return e2.subsetOf(this.fields);
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2();
      return new dT(e2.ordering, t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2);
      return $2.estimate(0, 100 * pT).add(r3);
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2);
      return new e(r3, this.fields, this.resolver);
    }
    *evaluate(e2) {
      let t2 = yield* this.input.evaluate(e2);
      V2(this.fields.subsetOf(t2.fields), "Fields can't be resolved");
      let n2 = /* @__PURE__ */ new Map();
      for (let e3 of this.fields) {
        V2(e3.collection, "Collection required to resolve field");
        let t3 = n2.get(e3.collection);
        t3 || (t3 = new Q2(), n2.set(e3.collection, t3)), t3.add(e3);
      }
      for (let e3 of t2.tuples) for (let t3 of this.fields) Lp2(e3.getValue(t3), this.resolver);
      let r3 = yield Promise.all(Array.from(n2).map(async ([e3, n3]) => {
        let r4 = [];
        for (let n4 of t2.tuples) {
          let t3 = n4.getPointer(e3);
          t3 && r4.push(t3);
        }
        let i = await e3.data.resolveItems(r4, this.resolver.priority);
        return V2(i.length === r4.length, "Invalid number of items"), { collection: e3, fields: n3, items: i, nextItemIndex: 0 };
      }));
      return t2.map(t2.fields, (e3) => {
        let t3 = new mT();
        t3.merge(e3);
        for (let n3 of r3) {
          let { collection: r4, fields: i, items: a2 } = n3, o = e3.getPointer(r4);
          if (!o) continue;
          let s = a2[n3.nextItemIndex++];
          V2(s, "Item not found"), V2(s.pointer === o, "Pointer mismatch");
          for (let e4 of i) {
            let n4 = e4.getValue(s);
            t3.addValue(e4, n4);
          }
        }
        return t3;
      });
    }
  }, vE = { type: 0 }, yE = class e extends gE {
    constructor(e2, t2) {
      super(e2.isSynchronous), this.input = e2, this.ordering = t2, this.inputGroup = e2.getGroup();
    }
    input;
    ordering;
    inputGroup;
    getHash() {
      return K2("EnforcerSort", this.inputGroup.id, this.ordering);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e2) {
      return e2.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return !0;
    }
    getInputRequiredProps(e2) {
      let t2 = new Q2(e2.resolvedFields);
      for (let { field: e3 } of this.ordering.fields) e3.name !== rT && (Qe3(e3.collection) || t2.add(e3));
      return new dT(new uT(), t2);
    }
    optimize(e2, t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = e2.optimizeGroup(this.inputGroup, n2);
      return new $2(0).add(r3);
    }
    getOptimized(t2) {
      let n2 = this.getInputRequiredProps(t2), r3 = this.inputGroup.getOptimized(n2);
      return new e(r3, this.ordering);
    }
    *evaluate(e2) {
      return (yield* this.input.evaluate(e2)).sort((e3, t2) => {
        for (let { field: n2, direction: r3 } of this.ordering.fields) {
          let i = r3 === "asc";
          if (n2.name === rT) {
            let r4 = n2.collection;
            V2(r4, "Collection required for sorting");
            let a3 = e3.getPointer(r4);
            V2(a3, "Pointer required for sorting");
            let o2 = { pointer: a3, data: {} }, s = t2.getPointer(r4);
            V2(s, "Pointer required for sorting");
            let c = { pointer: s, data: {} }, l = r4.data.compareItems(o2, c);
            return i ? l : -l;
          }
          let a2 = e3.getValue(n2), o = t2.getValue(n2);
          if (!Z2.equal(a2, o, vE)) {
            if ($e3(a2) || Z2.lessThan(a2, o, vE)) return i ? -1 : 1;
            if ($e3(o) || Z2.greaterThan(a2, o, vE)) return i ? 1 : -1;
            throw Error("Invalid comparison");
          }
        }
        return 0;
      });
    }
  }, bE = class {
    constructor(e, t2, n2) {
      this.query = e, this.locale = t2, this.resolver = n2;
    }
    query;
    locale;
    resolver;
    memo = new ZT();
    normalizer = new hE(this.memo);
    explorer = new qT(this.normalizer);
    optimize(e) {
      let t2 = new TT(this.normalizer, this.query, this.locale).build(), n2 = Ef2(e);
      return n2 ? n2.then(() => this.optimizeBuiltQuery(t2)) : this.optimizeBuiltQuery(t2);
    }
    optimizeBuiltQuery(e) {
      let t2 = e.takeNode().getGroup(), n2 = e.getRequiredProps();
      return this.optimizeGroup(t2, n2), [t2.getOptimized(n2), e.getNamedFields()];
    }
    optimizeGroup(e, t2) {
      let n2 = e.getWinner(t2);
      if (n2.node) return n2.cost;
      let r3 = e.nodes[0];
      V2(r3, "Normalized node not found"), this.createEnforcer(n2, r3, t2);
      for (let r4 of e.nodes) {
        if (t2.canProvide(r4)) {
          let e2 = r4.optimize(this, t2);
          n2.update(r4, e2);
        }
        t2.isMinimal && this.explorer.explore(r4);
      }
      return n2.cost;
    }
    createEnforcer(e, t2, n2) {
      if (n2.resolvedFields.size > 0) {
        let r3 = new _E(t2, n2.resolvedFields, this.resolver), i = r3.optimize(this, n2);
        e.update(r3, i);
      }
      if (n2.ordering.length > 0) {
        let r3 = new yE(t2, n2.ordering), i = r3.optimize(this, n2);
        e.update(r3, i);
      }
    }
  }, xE = Sf2("query-engine"), SE = class {
    async evalQuery(e, t2, n2, r3) {
      xE.enabled && xE.debug("Query:\n".concat(Xp(e)));
      let i = new nT(e, t2, r3), a2 = new bE(e, t2, i), o = Ef2(i.priority);
      o && await o;
      let s = a2.optimize(r3), [c, l] = it2(s) ? await s : s, u = Ef2(r3);
      u && await u;
      let d = await c.evaluateAsync(r3), f = Object.entries(l), p = [], m = [];
      for (let e2 of d.tuples) {
        let t3 = Ef2(r3);
        t3 && await t3;
        let a3 = {}, o2 = {};
        for (let [t4, r4] of f) {
          let s2 = e2.getValue(r4);
          a3[t4] = i.resolveValue(s2), n2 && (o2[t4] = s2);
        }
        n2 && p.push(o2), m.push(G2(a3, r3));
      }
      let h = kf2(Af2(m, r3), r3);
      return n2 ? [it2(h) ? await h : h, p] : h;
    }
    async serializeableQuery(e, t2, n2) {
      return this.evalQuery(e, t2, !0, n2);
    }
    async query(e, t2, n2) {
      return this.evalQuery(e, t2, !1, n2);
    }
    resolveSerializableQueryResult(e, t2, n2, r3) {
      let i = new nT(t2, n2, r3);
      return kf2(Af2(e.map((e2) => {
        let t3 = {}, n3;
        for (n3 in e2) {
          let r4 = e2[n3];
          t3[n3] = i.resolveValue(r4);
        }
        return G2(t3);
      })), void 0, !1);
    }
  }, CE = K_.QueryCache, wE = class {
    constructor(e, t2 = 1 / 0) {
      this.queryEngine = e, this.maxSize = t2;
    }
    queryEngine;
    maxSize;
    cache = /* @__PURE__ */ new Map();
    serializedCache = Y_ === void 0 ? void 0 : /* @__PURE__ */ new Map();
    clear() {
      this.cache.clear(), this.serializedCache?.clear();
    }
    prune() {
      if (!(this.cache.size <= this.maxSize)) for (let [e, t2] of this.cache) {
        if (this.cache.size <= this.maxSize) break;
        t2.value.state !== "pending" && (this.cache.delete(e), this.serializedCache?.delete(e));
      }
    }
    get(e, t2, n2) {
      let r3 = $p(e, t2), i = this.cache.get(r3);
      if (i) {
        let a3 = Sp2(n2) ?? "user-visible", o = Sp2(i.priority);
        if (o === void 0 && n2 !== void 0 && i.value.state === "pending") return this.cache.delete(r3), this.get(e, t2, n2);
        if (o !== void 0 && Rn2(a3, o) && i.value.state === "pending") return this.cache.delete(r3), this.get(e, t2, a3);
        if (this.cache.delete(r3), this.cache.set(r3, i), Y_ !== void 0 && this.serializedCache !== void 0 && !hp2(r3) && i.value.state === "fulfilled") {
          let e2 = this.serializedCache.get(r3);
          e2 !== void 0 && Y_.set(CE, r3, e2);
        }
        return i.value;
      }
      let a2 = new D_(() => {
        let i2 = hp2(r3), a3 = i2 ? void 0 : pn2(CE, r3);
        if (a3) try {
          return this.queryEngine.resolveSerializableQueryResult(a3, e, t2);
        } catch (e2) {
          dn2(e2, r3);
        }
        return Y_ !== void 0 && !i2 ? this.queryEngine.serializeableQuery(e, t2, n2).then(([e2, t3]) => (this.serializedCache?.set(r3, t3), Y_.set(CE, r3, t3), e2)) : this.queryEngine.query(e, t2, n2);
      });
      return this.cache.set(r3, { value: a2, priority: n2 }), this.prune(), a2;
    }
  }, TE = new wE(new SE()), EE = "style[data-framer-breakpoint-css]", DE = "page", OE = Symbol("cycle"), jE = (() => {
    let e = je(void 0);
    return e.displayName = "TickerContext", e;
  })(), ME = /* @__PURE__ */ new Set(["visibleVariantId", "obscuredVariantId", "threshold", "animateOnce", "variantAppearEffectEnabled", "targets", "exitTarget", "scrollDirection"]), NE = { inputRange: [], outputRange: [] }, PE = (e) => y.forwardRef((t2, n2) => {
    if (Y2.current() === Y2.canvas) return mt(e, { ...t2, ref: n2 });
    let [r3, i] = Jc2(t2, ME), { visibleVariantId: a2, obscuredVariantId: o, animateOnce: s, threshold: c, variantAppearEffectEnabled: l, targets: u, exitTarget: d, scrollDirection: f } = r3, [p, m] = y.useState(o), _ = y.useRef(!1), v = Ls2(n2);
    Vs2(v, (e2) => {
      r3.targets || r3.scrollDirection || s && _.current === !0 || _.current !== e2 && (_.current = e2, y.startTransition(() => {
        m(e2 ? a2 : o);
      }));
    }, { enabled: l, animateOnce: s, threshold: { y: c } });
    let y2 = jt2(), b = y.useRef(y2);
    return y.useEffect(() => {
      if (f || !u) return;
      b.current !== y2 && (b.current = y2, y.startTransition(() => m(o)));
      let e2 = {}, t3;
      return Do((n3, { y: r4 }) => {
        if (!u[0] || u[0].ref && !u[0].ref.current) return;
        let { inputRange: i2, outputRange: a3 } = Bm(u, (c ?? 0) * r4.containerLength, d);
        if (i2.length === 0 || i2.length !== a3.length) return;
        let o2 = Math.floor(Kn(r4.current, i2, a3));
        if (s && e2[o2]) return;
        e2[o2] = !0;
        let l2 = u[o2]?.target ?? void 0;
        l2 !== t3 && (t3 = l2, y.startTransition(() => {
          m(l2);
        }));
      });
    }, [y2, s, c, u, t2.variant, f, d]), bl2(f, (e2) => y.startTransition(() => m(e2)), { enabled: l, repeat: !s }), Mt2(() => {
      if (!l) return;
      let e2 = !r3.targets && !r3.scrollDirection ? r3.obscuredVariantId : void 0;
      y.startTransition(() => m(e2));
    }), !("variantAppearEffectEnabled" in r3) || l === !0 ? mt(e, { ...i, variant: p ?? t2.variant, ref: v }) : mt(e, { ...i });
  }), FE = y.createContext(void 0), IE = () => y.useContext(FE), LE = { Arial: { Regular: { selector: "Arial", weight: void 0 }, Black: { selector: "Arial-Black", weight: void 0 }, Narrow: { selector: "Arial Narrow", weight: void 0 }, "Rounded Bold": { selector: "Arial Rounded MT Bold", weight: void 0 } }, Avenir: { Book: { selector: "Avenir", weight: void 0 }, Light: { selector: "Avenir-Light", weight: void 0 }, Medium: { selector: "Avenir-Medium", weight: void 0 }, Heavy: { selector: "Avenir-Heavy", weight: void 0 }, Black: { selector: "Avenir-Black", weight: void 0 } }, "Avenir Next": { Regular: { selector: "Avenir Next", weight: void 0 }, "Ultra Light": { selector: "AvenirNext-UltraLight", weight: void 0 }, Medium: { selector: "AvenirNext-Medium", weight: void 0 }, "Demi Bold": { selector: "AvenirNext-DemiBold", weight: void 0 }, Heavy: { selector: "AvenirNext-Heavy", weight: void 0 } }, "Avenir Next Condensed": { Regular: { selector: "Avenir Next Condensed", weight: void 0 }, "Ultra Light": { selector: "AvenirNextCondensed-UltraLight", weight: void 0 }, Medium: { selector: "AvenirNextCondensed-Medium", weight: void 0 }, "Demi Bold": { selector: "AvenirNextCondensed-DemiBold", weight: void 0 }, Heavy: { selector: "AvenirNextCondensed-Heavy", weight: void 0 } }, Baskerville: { Regular: { selector: "Baskerville", weight: void 0 }, "Semi Bold": { selector: "Baskerville-SemiBold", weight: void 0 } }, "Bodoni 72": { Book: { selector: "Bodoni 72", weight: void 0 }, Oldstyle: { selector: "Bodoni 72 Oldstyle", weight: void 0 }, Smallcaps: { selector: "Bodoni 72 Smallcaps", weight: void 0 } }, Courier: { Regular: { selector: "Courier", weight: void 0 } }, "Courier New": { Regular: { selector: "Courier New", weight: void 0 } }, Futura: { Medium: { selector: "Futura", weight: void 0 }, Condensed: { selector: "Futura-CondensedMedium", weight: void 0 }, "Condensed ExtraBold": { selector: "Futura-CondensedExtraBold", weight: void 0 } }, Georgia: { Regular: { selector: "Georgia", weight: void 0 } }, "Gill Sans": { Regular: { selector: "Gill Sans", weight: void 0 }, Light: { selector: "GillSans-Light", weight: void 0 }, SemiBold: { selector: "GillSans-SemiBold", weight: void 0 }, UltraBold: { selector: "GillSans-UltraBold", weight: void 0 } }, Helvetica: { Regular: { selector: "Helvetica", weight: void 0 }, Light: { selector: "Helvetica-Light", weight: void 0 }, Bold: { selector: "Helvetica-Bold", weight: void 0 }, Oblique: { selector: "Helvetica-Oblique", weight: void 0 }, "Light Oblique": { selector: "Helvetica-LightOblique", weight: void 0 }, "Bold Oblique": { selector: "Helvetica-BoldOblique", weight: void 0 } }, "Helvetica Neue": { Regular: { selector: "Helvetica Neue", weight: void 0 }, UltraLight: { selector: "HelveticaNeue-UltraLight", weight: void 0 }, Thin: { selector: "HelveticaNeue-Thin", weight: void 0 }, Light: { selector: "HelveticaNeue-Light", weight: void 0 }, Medium: { selector: "HelveticaNeue-Medium", weight: void 0 }, Bold: { selector: "HelveticaNeue-Bold", weight: void 0 }, Italic: { selector: "HelveticaNeue-Italic", weight: void 0 }, "UltraLight Italic": { selector: "HelveticaNeue-UltraLightItalic", weight: void 0 }, "Thin Italic": { selector: "HelveticaNeue-ThinItalic", weight: void 0 }, "Light Italic": { selector: "HelveticaNeue-LightItalic", weight: void 0 }, "Medium Italic": { selector: "HelveticaNeue-MediumItalic", weight: void 0 }, "Bold Italic": { selector: "HelveticaNeue-BoldItalic", weight: void 0 }, "Condensed Bold": { selector: "HelveticaNeue-CondensedBold", weight: void 0 }, "Condensed Black": { selector: "HelveticaNeue-CondensedBlack", weight: void 0 } }, "Hoefler Text": { Regular: { selector: "Hoefler Text", weight: void 0 } }, Impact: { Regular: { selector: "Impact", weight: void 0 } }, "Lucida Grande": { Regular: { selector: "Lucida Grande", weight: void 0 } }, Menlo: { Regular: { selector: "Menlo", weight: void 0 } }, Monaco: { Regular: { selector: "Monaco", weight: void 0 } }, Optima: { Regular: { selector: "Optima", weight: void 0 }, ExtraBlack: { selector: "Optima-ExtraBlack", weight: void 0 } }, Palatino: { Regular: { selector: "Palatino", weight: void 0 } }, "SF Pro Display": { Regular: { selector: "__SF-UI-Display-Regular__", weight: 400 }, Ultralight: { selector: "__SF-UI-Display-Ultralight__", weight: 100 }, Thin: { selector: "__SF-UI-Display-Thin__", weight: 200 }, Light: { selector: "__SF-UI-Display-Light__", weight: 300 }, Medium: { selector: "__SF-UI-Display-Medium__", weight: 500 }, Semibold: { selector: "__SF-UI-Display-Semibold__", weight: 600 }, Bold: { selector: "__SF-UI-Display-Bold__", weight: 700 }, Heavy: { selector: "__SF-UI-Display-Heavy__", weight: 800 }, Black: { selector: "__SF-UI-Display-Black__", weight: 900 }, Italic: { selector: "__SF-UI-Display-Italic__", weight: 400 }, "Ultralight Italic": { selector: "__SF-UI-Display-Ultralight-Italic__", weight: 100 }, "Thin Italic": { selector: "__SF-UI-Display-Thin-Italic__", weight: 200 }, "Light Italic": { selector: "__SF-UI-Display-Light-Italic__", weight: 300 }, "Medium Italic": { selector: "__SF-UI-Display-Medium-Italic__", weight: 500 }, "Semibold Italic": { selector: "__SF-UI-Display-Semibold-Italic__", weight: 600 }, "Bold Italic": { selector: "__SF-UI-Display-Bold-Italic__", weight: 700 }, "Heavy Italic": { selector: "__SF-UI-Display-Heavy-Italic__", weight: 800 }, "Black Italic": { selector: "__SF-UI-Display-Black-Italic__", weight: 900 } }, "SF Pro Display Condensed": { Regular: { selector: "__SF-UI-Display-Condensed-Regular__", weight: 400 }, Ultralight: { selector: "__SF-UI-Display-Condensed-Ultralight__", weight: 100 }, Thin: { selector: "__SF-UI-Display-Condensed-Thin__", weight: 200 }, Light: { selector: "__SF-UI-Display-Condensed-Light__", weight: 300 }, Medium: { selector: "__SF-UI-Display-Condensed-Medium__", weight: 500 }, Semibold: { selector: "__SF-UI-Display-Condensed-Semibold__", weight: 600 }, Bold: { selector: "__SF-UI-Display-Condensed-Bold__", weight: 700 }, Heavy: { selector: "__SF-UI-Display-Condensed-Heavy__", weight: 800 }, Black: { selector: "__SF-UI-Display-Condensed-Black__", weight: 900 } }, "SF Pro Text": { Regular: { selector: "__SF-UI-Text-Regular__", weight: 400 }, Light: { selector: "__SF-UI-Text-Light__", weight: 200 }, Medium: { selector: "__SF-UI-Text-Medium__", weight: 500 }, Semibold: { selector: "__SF-UI-Text-Semibold__", weight: 600 }, Bold: { selector: "__SF-UI-Text-Bold__", weight: 700 }, Heavy: { selector: "__SF-UI-Text-Heavy__", weight: 800 }, Italic: { selector: "__SF-UI-Text-Italic__", weight: 400 }, "Light Italic": { selector: "__SF-UI-Text-Light-Italic__", weight: 200 }, "Medium Italic": { selector: "__SF-UI-Text-Medium-Italic__", weight: 500 }, "Semibold Italic": { selector: "__SF-UI-Text-Semibold-Italic__", weight: 600 }, "Bold Italic": { selector: "__SF-UI-Text-Bold-Italic__", weight: 700 }, "Heavy Italic": { selector: "__SF-UI-Text-Heavy-Italic__", weight: 800 } }, "SF Pro Text Condensed": { Regular: { selector: "__SF-UI-Text-Condensed-Regular__", weight: 400 }, Light: { selector: "__SF-UI-Text-Condensed-Light__", weight: 200 }, Medium: { selector: "__SF-UI-Text-Condensed-Medium__", weight: 500 }, Semibold: { selector: "__SF-UI-Text-Condensed-Semibold__", weight: 600 }, Bold: { selector: "__SF-UI-Text-Condensed-Bold__", weight: 700 }, Heavy: { selector: "__SF-UI-Text-Condensed-Heavy__", weight: 800 } }, Tahoma: { Regular: { selector: "Tahoma", weight: void 0 } }, Times: { Regular: { selector: "Times", weight: void 0 } }, "Times New Roman": { Regular: { selector: "Times New Roman", weight: void 0 } }, Trebuchet: { Regular: { selector: "Trebuchet MS", weight: void 0 } }, Verdana: { Regular: { selector: "Verdana", weight: void 0 } } }, RE = { "__SF-Compact-Display-Regular__": "SFCompactDisplay-Regular|.SFCompactDisplay-Regular", "__SF-Compact-Display-Ultralight__": "SFCompactDisplay-Ultralight|.SFCompactDisplay-Ultralight", "__SF-Compact-Display-Thin__": "SFCompactDisplay-Thin|.SFCompactDisplay-Thin", "__SF-Compact-Display-Light__": "SFCompactDisplay-Light|.SFCompactDisplay-Light", "__SF-Compact-Display-Medium__": "SFCompactDisplay-Medium|.SFCompactDisplay-Medium", "__SF-Compact-Display-Semibold__": "SFCompactDisplay-Semibold|.SFCompactDisplay-Semibold", "__SF-Compact-Display-Heavy__": "SFCompactDisplay-Heavy|.SFCompactDisplay-Heavy", "__SF-Compact-Display-Black__": "SFCompactDisplay-Black|.SFCompactDisplay-Black", "__SF-Compact-Display-Bold__": "SFCompactDisplay-Bold|.SFCompactDisplay-Bold", "__SF-UI-Text-Regular__": ".SFNSText|SFProText-Regular|SFUIText-Regular|.SFUIText", "__SF-UI-Text-Light__": ".SFNSText-Light|SFProText-Light|SFUIText-Light|.SFUIText-Light", "__SF-UI-Text-Medium__": ".SFNSText-Medium|SFProText-Medium|SFUIText-Medium|.SFUIText-Medium", "__SF-UI-Text-Semibold__": ".SFNSText-Semibold|SFProText-Semibold|SFUIText-Semibold|.SFUIText-Semibold", "__SF-UI-Text-Bold__": ".SFNSText-Bold|SFProText-Bold|SFUIText-Bold|.SFUIText-Bold", "__SF-UI-Text-Heavy__": ".SFNSText-Heavy|SFProText-Heavy|.SFUIText-Heavy", "__SF-UI-Text-Italic__": ".SFNSText-Italic|SFProText-Italic|SFUIText-Italic|.SFUIText-Italic", "__SF-UI-Text-Light-Italic__": ".SFNSText-LightItalic|SFProText-LightItalic|SFUIText-LightItalic|.SFUIText-LightItalic", "__SF-UI-Text-Medium-Italic__": ".SFNSText-MediumItalic|SFProText-MediumItalic|SFUIText-MediumItalic|.SFUIText-MediumItalic", "__SF-UI-Text-Semibold-Italic__": ".SFNSText-SemiboldItalic|SFProText-SemiboldItalic|SFUIText-SemiboldItalic|.SFUIText-SemiboldItalic", "__SF-UI-Text-Bold-Italic__": ".SFNSText-BoldItalic|SFProText-BoldItalic|SFUIText-BoldItalic|.SFUIText-BoldItalic", "__SF-UI-Text-Heavy-Italic__": ".SFNSText-HeavyItalic|SFProText-HeavyItalic|.SFUIText-HeavyItalic", "__SF-Compact-Text-Regular__": "SFCompactText-Regular|.SFCompactText-Regular", "__SF-Compact-Text-Light__": "SFCompactText-Light|.SFCompactText-Light", "__SF-Compact-Text-Medium__": "SFCompactText-Medium|.SFCompactText-Medium", "__SF-Compact-Text-Semibold__": "SFCompactText-Semibold|.SFCompactText-Semibold", "__SF-Compact-Text-Bold__": "SFCompactText-Bold|.SFCompactText-Bold", "__SF-Compact-Text-Heavy__": "SFCompactText-Heavy|.SFCompactText-Heavy", "__SF-Compact-Text-Italic__": "SFCompactText-Italic|.SFCompactText-Italic", "__SF-Compact-Text-Light-Italic__": "SFCompactText-LightItalic|.SFCompactText-LightItalic", "__SF-Compact-Text-Medium-Italic__": "SFCompactText-MediumItalic|.SFCompactText-MediumItalic", "__SF-Compact-Text-Semibold-Italic__": "SFCompactText-SemiboldItalic|.SFCompactText-SemiboldItalic", "__SF-Compact-Text-Bold-Italic__": "SFCompactText-BoldItalic|.SFCompactText-BoldItalic", "__SF-Compact-Text-Heavy-Italic__": "SFCompactText-HeavyItalic|.SFCompactText-HeavyItalic", "__SF-UI-Display-Condensed-Regular__": ".SFNSDisplayCondensed-Regular|SFUIDisplayCondensed-Regular|.SFUIDisplayCondensed-Regular", "__SF-UI-Display-Condensed-Ultralight__": ".SFNSDisplayCondensed-Ultralight|SFUIDisplayCondensed-Ultralight|.SFUIDisplayCondensed-Ultralight", "__SF-UI-Display-Condensed-Thin__": ".SFNSDisplayCondensed-Thin|SFUIDisplayCondensed-Thin|.SFUIDisplayCondensed-Thin", "__SF-UI-Display-Condensed-Light__": ".SFNSDisplayCondensed-Light|SFUIDisplayCondensed-Light|.SFUIDisplayCondensed-Light", "__SF-UI-Display-Condensed-Medium__": ".SFNSDisplayCondensed-Medium|SFUIDisplayCondensed-Medium|.SFUIDisplayCondensed-Medium", "__SF-UI-Display-Condensed-Semibold__": ".SFNSDisplayCondensed-Semibold|SFUIDisplayCondensed-Semibold|.SFUIDisplayCondensed-Semibold", "__SF-UI-Display-Condensed-Bold__": ".SFNSDisplayCondensed-Bold|SFUIDisplayCondensed-Bold|.SFUIDisplayCondensed-Bold", "__SF-UI-Display-Condensed-Heavy__": ".SFNSDisplayCondensed-Heavy|SFUIDisplayCondensed-Heavy|.SFUIDisplayCondensed-Heavy", "__SF-UI-Display-Condensed-Black__": ".SFNSDisplayCondensed-Black|.SFUIDisplayCondensed-Black", "__SF-UI-Display-Regular__": ".SFNSDisplay|SFProDisplay-Regular|SFUIDisplay-Regular|.SFUIDisplay", "__SF-UI-Display-Ultralight__": ".SFNSDisplay-Ultralight|SFProDisplay-Ultralight|SFUIDisplay-Ultralight|.SFUIDisplay-Ultralight", "__SF-UI-Display-Thin__": ".SFNSDisplay-Thin|SFProDisplay-Thin|SFUIDisplay-Thin|.SFUIDisplay-Thin", "__SF-UI-Display-Light__": ".SFNSDisplay-Light|SFProDisplay-Light|SFUIDisplay-Light|.SFUIDisplay-Light", "__SF-UI-Display-Medium__": ".SFNSDisplay-Medium|SFProDisplay-Medium|SFUIDisplay-Medium|.SFUIDisplay-Medium", "__SF-UI-Display-Semibold__": ".SFNSDisplay-Semibold|SFProDisplay-Semibold|SFUIDisplay-Semibold|.SFUIDisplay-Semibold", "__SF-UI-Display-Bold__": ".SFNSDisplay-Bold|SFProDisplay-Bold|SFUIDisplay-Bold|.SFUIDisplay-Bold", "__SF-UI-Display-Heavy__": ".SFNSDisplay-Heavy|SFProDisplay-Heavy|SFUIDisplay-Heavy|.SFUIDisplay-Heavy", "__SF-UI-Display-Black__": ".SFNSDisplay-Black|SFProDisplay-Black|.SFUIDisplay-Black", "__SF-UI-Display-Italic__": ".SFNSDisplay-Italic|SFProDisplay-Italic|SFUIDisplay-Italic", "__SF-UI-Display-Ultralight-Italic__": ".SFNSDisplay-UltralightItalic|SFProDisplay-UltralightItalic|SFUIDisplay-UltralightItalic|.SFUIDisplay-UltralightItalic", "__SF-UI-Display-Thin-Italic__": ".SFNSDisplay-ThinItalic|SFProDisplay-ThinItalic|SFUIDisplay-ThinItalic|.SFUIDisplay-ThinItalic", "__SF-UI-Display-Light-Italic__": ".SFNSDisplay-LightItalic|SFProDisplay-LightItalic|SFUIDisplay-LightItalic|.SFUIDisplay-LightItalic", "__SF-UI-Display-Medium-Italic__": ".SFNSDisplay-MediumItalic|SFProDisplay-MediumItalic|SFUIDisplay-MediumItalic|.SFUIDisplay-MediumItalic", "__SF-UI-Display-Semibold-Italic__": ".SFNSDisplay-SemiboldItalic|SFProDisplay-SemiboldItalic|SFUIDisplay-SemiboldItalic|.SFUIDisplay-SemiboldItalic", "__SF-UI-Display-Bold-Italic__": ".SFNSDisplay-BoldItalic|SFProDisplay-BoldItalic|SFUIDisplay-BoldItalic|.SFUIDisplay-BoldItalic", "__SF-UI-Display-Heavy-Italic__": ".SFNSDisplay-HeavyItalic|SFProDisplay-HeavyItalic|SFUIDisplay-HeavyItalic|.SFUIDisplay-HeavyItalic", "__SF-UI-Display-Black-Italic__": ".SFNSDisplay-BlackItalic|SFProDisplay-BlackItalic|.SFUIDisplay-BlackItalic", "__SF-UI-Text-Condensed-Regular__": ".SFNSTextCondensed-Regular|SFUITextCondensed-Regular|.SFUITextCondensed-Regular", "__SF-UI-Text-Condensed-Light__": ".SFNSTextCondensed-Light|SFUITextCondensed-Light|.SFUITextCondensed-Light", "__SF-UI-Text-Condensed-Medium__": ".SFNSTextCondensed-Medium|SFUITextCondensed-Medium|.SFUITextCondensed-Medium", "__SF-UI-Text-Condensed-Semibold__": ".SFNSTextCondensed-Semibold|SFUITextCondensed-Semibold|.SFUITextCondensed-Semibold", "__SF-UI-Text-Condensed-Bold__": ".SFNSTextCondensed-Bold|SFUITextCondensed-Bold|.SFUITextCondensed-Bold", "__SF-UI-Text-Condensed-Heavy__": ".SFNSTextCondensed-Heavy|.SFUITextCondensed-Heavy", "__SF-Compact-Rounded-Regular__": "SFCompactRounded-Regular|.SFCompactRounded-Regular", "__SF-Compact-Rounded-Ultralight__": "SFCompactRounded-Ultralight|.SFCompactRounded-Ultralight", "__SF-Compact-Rounded-Thin__": "SFCompactRounded-Thin|.SFCompactRounded-Thin", "__SF-Compact-Rounded-Light__": "SFCompactRounded-Light|.SFCompactRounded-Light", "__SF-Compact-Rounded-Medium__": "SFCompactRounded-Medium|.SFCompactRounded-Medium", "__SF-Compact-Rounded-Semibold__": "SFCompactRounded-Semibold|.SFCompactRounded-Semibold", "__SF-Compact-Rounded-Bold__": "SFCompactRounded-Bold|.SFCompactRounded-Bold", "__SF-Compact-Rounded-Heavy__": "SFCompactRounded-Heavy|.SFCompactRounded-Heavy", "__SF-Compact-Rounded-Black__": "SFCompactRounded-Black|.SFCompactRounded-Black" }, zE = LE, BE = "System Default", VE = class {
    name = "local";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    fontAliasBySelector = /* @__PURE__ */ new Map();
    fontAliases = /* @__PURE__ */ new Map();
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    createFontFamily(e) {
      let t2 = { name: e, fonts: [], source: this.name };
      return this.addFontFamily(t2), t2;
    }
    addFontFamily(e) {
      this.fontFamilies.push(e), this.byFamilyName.set(e.name, e);
    }
    importFonts() {
      let e = [];
      for (let t3 of Object.keys(zE)) {
        let n3 = zE[t3];
        if (!n3) continue;
        let r3 = this.createFontFamily(t3);
        for (let e2 of Object.keys(n3)) {
          let t4 = n3[e2];
          if (!t4) continue;
          let { selector: i, weight: a2 } = t4, o = { variant: e2, selector: i, weight: a2, family: r3, cssFamilyName: r3.name };
          r3.fonts.push(o);
        }
        e.push(...r3.fonts);
      }
      for (let [e2, t3] of Object.entries(RE)) this.addFontAlias(e2, t3);
      let { fontFamily: t2, aliases: n2 } = this.getSystemFontFamily();
      this.addFontFamily(t2);
      for (let [e2, t3] of n2) this.addFontAlias(e2, t3);
      return e.push(...t2.fonts), e;
    }
    addFontAlias(e, t2) {
      this.fontAliases.set(e, t2), this.fontAliasBySelector.set(t2, e);
    }
    getSystemFontFamily() {
      let e = { name: BE, fonts: [], source: this.name }, t2 = /* @__PURE__ */ new Map(), n2 = [400, 100, 200, 300, 500, 600, 700, 800, 900];
      for (let r3 of ["normal", "italic"]) for (let i of n2) {
        let n3 = Hm(i, r3), a2 = "__SystemDefault-".concat(i, "-").concat(r3, "__"), o = { variant: n3, selector: a2, style: r3, weight: i, family: e, cssFamilyName: e.name };
        e.fonts.push(o), t2.set(a2, "system-ui|-apple-system|BlinkMacSystemFont|Segoe UI|Roboto|Oxygen|Ubuntu|Cantarell|Fira Sans|Droid Sans|Helvetica Neue|sans-serif");
      }
      return { fontFamily: e, aliases: t2 };
    }
    getFontAliasBySelector(e) {
      return this.fontAliasBySelector.get(e) || null;
    }
    getFontSelectorByAlias(e) {
      return this.fontAliases.get(e) || null;
    }
    isFontFamilyAlias(e) {
      return !!(e && /^__.*__$/u.exec(e));
    }
  }, HE = { 100: "Thin", 200: "Extra Light", 300: "Light", 400: "Normal", 500: "Medium", 600: "Semi Bold", 700: "Bold", 800: "Extra Bold", 900: "Black" }, UE = class extends Map {
    _hash = 0;
    get hash() {
      return this._hash;
    }
    set(e, t2) {
      return this._hash++, super.set(e, t2);
    }
    delete(e) {
      return this._hash++, super.delete(e);
    }
    clear() {
      return this._hash++, super.clear();
    }
  }, GE = "Variable", KE = "BI;", qE = class {
    name = "builtIn";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    assetByKey = /* @__PURE__ */ new Map();
    importFonts(e) {
      this.fontFamilies.length = 0, this.byFamilyName.clear(), this.assetByKey.clear();
      let t2 = [];
      for (let n2 of e) {
        if (!this.isValidBuiltInFont(n2)) continue;
        let { properties: e2 } = n2, r3 = e2.font.fontFamily, i = this.createFontFamily(r3, e2.font.foundryName, e2.font.fontVersion), a2 = e2.font.openTypeData, o = e2.font.variationAxes, s = Array.isArray(o), c = s ? "variable" : e2.font.fontSubFamily || "regular", l = qm(n2), u = Zm(o), d = { assetKey: n2.key, family: i, selector: this.createSelector(r3, c, e2.font.fontVersion), variant: c, file: l, hasOpenTypeFeatures: Xm(a2), variationAxes: u, category: e2.font.fontCategory, weight: s ? th(u, e2.font.faceDescriptors?.weight) : eh(c), style: rh(c), cssFamilyName: Jm(r3, s) };
        i.fonts.push(d), this.assetByKey.set(n2.key, n2), t2.push(d);
      }
      for (let e2 of this.fontFamilies) e2.fonts.sort((e3, t3) => {
        let n2 = eh(e3.variant), r3 = eh(t3.variant);
        return !n2 || !r3 ? 1 : n2 - r3;
      });
      return t2;
    }
    static parseVariant(e) {
      let t2 = nh(e);
      return { weight: t2 === "variable" || t2 === "variable-italic" ? 400 : JE[t2], style: rh(e) };
    }
    getFontBySelector(e) {
      let t2 = this.parseSelector(e);
      if (!t2) return;
      let n2 = this.getFontFamilyByName(t2.name);
      if (n2) return n2.fonts.find((t3) => t3.selector === e);
    }
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    createFontFamily(e, t2, n2) {
      let r3 = this.byFamilyName.get(e);
      if (r3 && r3.version === n2) return r3;
      let i = { source: this.name, name: e, fonts: [], foundryName: t2, version: n2 };
      return this.addFontFamily(i), i;
    }
    getOpenTypeFeatures(e) {
      V2(e.assetKey, "Font must have an asset key");
      let t2 = this.assetByKey.get(e.assetKey)?.properties?.font?.openTypeData;
      return Xm(t2) ? t2?.map((e2) => {
        if (Qm(e2)) return { tag: e2.tag, coverage: e2.coverage };
      }) : [];
    }
    isValidBuiltInFont(e) {
      return !e.mimeType.startsWith("font/") || e.properties?.kind !== "font" || !e.properties.font || !e.properties.font.fontVersion || !e.properties.font.fontFamily ? !1 : "fontFamily" in e.properties.font;
    }
    createSelector(e, t2, n2) {
      return "".concat(KE).concat(e, "/").concat(t2, "/").concat(n2);
    }
    parseSelector(e) {
      if (!e.startsWith(KE)) return null;
      let [t2, n2] = e.split(KE);
      if (n2 === void 0) return null;
      let [r3, i, a2] = n2.split("/");
      return !r3 || !i || !a2 ? null : { name: r3, variant: i, source: this.name, isVariable: i.toLowerCase().includes("variable") };
    }
    addFontFamily(e) {
      this.fontFamilies.push(e), this.byFamilyName.set(e.name, e);
    }
  }, JE = { ultralight: 100, "ultralight-italic": 100, thin: 200, "thin-italic": 200, demi: 200, light: 300, "light-italic": 300, normal: 350, base: 400, regular: 400, classic: 400, "regular-slanted": 400, italic: 400, oblique: 400, dense: 400, brukt: 300, book: 400, "book-italic": 400, text: 400, "text-italic": 400, medium: 500, solid: 500, "medium-oblique": 500, "medium-italic": 500, mittel: 500, semibold: 600, "semibold-italic": 600, bold: 700, "bold-italic": 700, "bold-oblique": 700, fett: 700, ultrabold: 800, "ultrabold-italic": 800, extrabold: 800, "extrabold-italic": 800, black: 900, extralight: 100, "extralight-italic": 100, "black-italic": 900, "extra-italic": 900, "extra-italic-bold": 900, satt: 900, heavy: 900, "heavy-italic": 900, serif: 100, school: 200, expanded: 300, gothique: 500, "dense-light": 200, "dense-regular": 300, "dense-medium": 400, "dense-bold": 500, "solid-light": 600, "solid-regular": 700, "solid-medium": 800, "solid-bold": 900, 53: 400, 55: 600, "narrow-regular": 350, "narrow-black": 850, variable: 1e3, "variable-italic": 1e3 }, YE = Sf2("custom-font-source"), XE = "CUSTOM;", ZE = "CUSTOMV2;", QE = class e {
    name = "custom";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    assetsByKey = /* @__PURE__ */ new Map();
    debugByFamily = /* @__PURE__ */ new Map();
    debugFamilies;
    importFonts(t2) {
      this.fontFamilies.length = 0, this.byFamilyName.clear(), this.assetsByKey.clear();
      let n2 = {}, r3 = /* @__PURE__ */ new Map();
      for (let i of t2) {
        if (!this.isValidCustomFontAsset(i)) continue;
        let { family: t3, variant: a2, weight: o, style: s } = ph(i.properties.font), c = i.properties.font.variationAxes, l = Array.isArray(c), u = i.properties.font.openTypeData, d = qm(i), f = gh(i), p = fh(i.properties), m = e.createLegacySelector(p), h = this.createFontFamily(t3), g = e.createSelector(h.name, a2), _ = { assetKey: i.key, family: h, selector: g, variant: a2, weight: o, style: s, file: d, hasOpenTypeFeatures: Xm(u), variationAxes: Zm(c), owner: f, alternativeSelectors: { [m]: { variant: l ? "variable" : this.inferVariantName(p), cssFamilyName: e.cssFontFamilyFromSelector(m) } }, cssFamilyName: e.cssFontFamilyFromSelector(g) }, v = dh(h.fonts, _);
        if (v?.projectDuplicate) _.owner === "team" && (h.fonts[v.index] = _, n2[g] = _);
        else if (v) {
          YE.debug("Duplicate font found for:", _, "with existing font:", v.existingFont);
          let e2 = v.existingFont, t4 = _.file?.endsWith(".woff2") ?? !1, r4 = e2.file?.endsWith(".woff2") ?? !1, i2 = t4 && !r4, a3 = t4 === r4, o2 = _.owner === "team" || e2.owner !== "team";
          (i2 || a3 && o2) && (h.fonts[v.index] = _, n2[g] = _);
        } else h.fonts.push(_), n2[g] = _;
        this.assetsByKey.set(i.key, i), _h(r3, t3, a2).fonts.push({ font: _, asset: i, selected: !1 });
      }
      for (let e2 of this.fontFamilies) e2.fonts.length > 0 && hh(e2);
      return this.debugByFamily = r3, this.debugFamilies = void 0, Object.values(n2);
    }
    getDebugFamilies() {
      if (this.debugFamilies) return this.debugFamilies;
      let e2 = /* @__PURE__ */ new Set();
      for (let t2 of this.fontFamilies) for (let n2 of t2.fonts) n2.assetKey && n2.owner && e2.add("".concat(n2.assetKey, ":").concat(n2.owner));
      return this.debugFamilies = vh(this.debugByFamily, e2), this.debugFamilies;
    }
    static createSelector(e2, t2) {
      return "".concat(ZE).concat(e2).concat(t2 ? " ".concat(t2) : "");
    }
    static createLegacySelector(e2) {
      return "".concat(XE).concat(e2);
    }
    static cssFontFamilyFromSelector(e2) {
      return V2(ch(e2), "Selector must be a custom font selector"), uh(e2) ? e2.slice(XE.length) : e2.slice(ZE.length);
    }
    isValidCustomFontAsset(e2) {
      return !e2.mimeType.startsWith("font/") || e2.properties?.kind !== "font" || !e2.properties.font ? !1 : "fontFamily" in e2.properties.font;
    }
    getOpenTypeFeatures(e2) {
      V2(e2.assetKey, "Font must have an asset key");
      let t2 = this.assetsByKey.get(e2.assetKey)?.properties?.font?.openTypeData;
      return Xm(t2) ? t2?.map((e3) => {
        if (Qm(e3)) return { tag: e3.tag, coverage: e3.coverage };
      }) : [];
    }
    inferVariantName(e2) {
      let t2 = ["thin", "ultra light", "extra light", "light", "normal", "medium", "semi bold", "bold", "extra bold", "black"], n2 = [...t2.map((e3) => "".concat(e3, " italic")), ...t2], r3 = e2.toLowerCase(), i = [...r3.split(" "), ...r3.split("-"), ...r3.split("_")], a2 = n2.find((e3) => i.includes(e3) || i.includes(e3.replace(/\s+/gu, "")));
      return a2 ? a2.replace(/^\w|\s\w/gu, (e3) => e3.toUpperCase()) : "Regular";
    }
    createFontFamily(e2) {
      let t2 = this.byFamilyName.get(e2);
      if (t2) return t2;
      let n2 = { source: this.name, name: e2, fonts: [] };
      return this.addFontFamily(n2), n2;
    }
    addFontFamily(e2) {
      this.fontFamilies.push(e2), this.byFamilyName.set(e2.name, e2);
    }
    getFontFamilyByName(e2) {
      return this.byFamilyName.get(e2) || null;
    }
  }, $E = ["display", "sans", "serif", "slab", "handwritten", "script"], eD = "FS;", tD = { thin: 100, hairline: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, ultra: 800, black: 900, heavy: 900 }, nD = Object.keys(tD), rD = RegExp("^(?:".concat([...nD, "italic", "variable"].join("|"), ")"), "u"), iD = class e {
    name = "fontshare";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    getFontFamilyByName(e2) {
      return this.byFamilyName.get(e2) ?? null;
    }
    static parseVariant(e2) {
      let t2 = e2.toLowerCase().split(" "), n2 = nD.find((e3) => t2.includes(e3)), r3 = e2.toLowerCase().includes("italic") ? "italic" : "normal";
      return { weight: n2 && tD[n2] || 400, style: r3 === "italic" ? r3 : "normal" };
    }
    parseSelector(e2) {
      if (!e2.startsWith(eD)) return null;
      let t2 = e2.split("-");
      if (t2.length !== 2) return null;
      let [n2, r3] = t2;
      return !n2 || !r3 ? null : { name: n2.replace(eD, ""), variant: r3, source: this.name, isVariable: r3.toLowerCase().includes("variable") };
    }
    static createSelector(e2, t2) {
      return "".concat(eD).concat(e2, "-").concat(t2.toLowerCase());
    }
    static createMetadataSelector(e2) {
      return "".concat(eD).concat(e2);
    }
    addFontFamily(e2) {
      this.fontFamilies.push(e2), this.byFamilyName.set(e2.name, e2);
    }
    async importFonts(t2, n2) {
      this.fontFamilies.length = 0, this.byFamilyName.clear();
      let r3 = await yh("fontshare"), i = [];
      for (let a2 of t2) {
        let t3 = a2.font_styles.filter((e2) => {
          let t4 = e2.name.toLowerCase();
          return !(!rD.exec(t4) || t4.split(" ").includes("wide"));
        }).map((t4) => ({ ...e.parseVariant(t4.name), selector: e.createSelector(a2.name, t4.name), isVariable: t4.is_variable, fontshareVariantName: t4.name, file: t4.file })), o = e.createMetadataSelector(a2.name), s = n2?.[o], c = a2.name, l = this.getFontFamilyByName(c);
        l || (l = { name: c, fonts: [], source: this.name }, this.addFontFamily(l));
        let u = r3[e.createMetadataSelector(a2.name)];
        for (let e2 of t3) {
          let { variantBold: n3, variantBoldItalic: r4, variantItalic: o2, variantVariable: c2, variantVariableItalic: d } = ih(e2, t3), f = { family: l, variant: e2.fontshareVariantName.toLowerCase(), selector: e2.selector, selectorBold: n3?.selector, selectorBoldItalic: r4?.selector, selectorItalic: o2?.selector, selectorVariable: c2?.selector, selectorVariableItalic: d?.selector, weight: e2.weight, style: e2.style, file: e2.file, category: Ch(a2.category), hasOpenTypeFeatures: u, variationAxes: e2.isVariable ? s : void 0, cssFamilyName: Jm(l.name, e2.isVariable) };
          l.fonts.push(f), i.push(f);
        }
      }
      return i;
    }
    async getOpenTypeFeatures(t2) {
      return (await bh("fontshare"))[e.createMetadataSelector(t2.family.name)];
    }
  }, aD = "Inter", oD = "FR;", sD = { Thin: 100, ExtraLight: 200, Light: 300, "": 400, Medium: 500, SemiBold: 600, Bold: 700, ExtraBold: 800, Black: 900 }, cD = class e {
    name = "framer";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    getFontFamilyByName(e2) {
      return this.byFamilyName.get(e2) ?? null;
    }
    addFontFamily(e2) {
      let t2 = { name: e2, fonts: [], source: this.name };
      return this.fontFamilies.push(t2), this.byFamilyName.set(t2.name, t2), t2;
    }
    static getDraftFontPropertiesBySelector(e2) {
      if (!e2.startsWith(oD) && !e2.startsWith(aD)) return null;
      let [t2, n2 = ""] = e2.split("-");
      if (!t2) return null;
      let r3 = n2.includes("Italic") ? "italic" : "normal", i = n2.replace("Italic", "");
      return { cssFamilyName: t2, style: r3, weight: i && sD[i] || 400, source: "framer", variant: void 0, category: "sans-serif" };
    }
    static createMetadataSelector(e2) {
      return "".concat(oD).concat(e2);
    }
    importFonts(t2, n2) {
      this.fontFamilies.length = 0, this.byFamilyName.clear();
      let r3 = [];
      return t2.forEach((t3) => {
        let { uiFamilyName: i, ...a2 } = t3, o = e.createMetadataSelector(t3.uiFamilyName), s = n2?.[o], c = this.getFontFamilyByName(i);
        c ||= this.addFontFamily(i);
        let l = t3.selector === t3.selectorVariable || t3.selector === t3.selectorVariableItalic, u = { ...a2, family: c, variationAxes: l ? s : void 0 };
        c.fonts.push(u), r3.push(u);
      }), r3;
    }
    async getOpenTypeFeatures(t2) {
      return (await bh("framer"))[e.createMetadataSelector(t2.family.name)];
    }
  }, lD = "GF;", uD = class e {
    name = "google";
    fontFamilies = [];
    byFamilyName = /* @__PURE__ */ new Map();
    supportedSubsetsByFamilyName = /* @__PURE__ */ new Map();
    getFontFamilyByName(e2) {
      return this.byFamilyName.get(e2) ?? null;
    }
    getSupportedSubsetsByFamilyName(e2) {
      return this.supportedSubsetsByFamilyName.get(e2) ?? [];
    }
    static parseVariant(e2) {
      if (e2 === "regular") return { style: "normal", weight: 400 };
      let t2 = /(\d*)(normal|italic)?/u.exec(e2);
      return t2 ? { weight: parseInt(t2[1] || "400"), style: t2[2] === "italic" ? "italic" : "normal" } : {};
    }
    parseSelector(e2) {
      if (!e2.startsWith(lD)) return null;
      let t2 = e2.includes("-variable-"), n2 = t2 ? e2.split("-variable-") : e2.split("-");
      if (n2.length !== 2) return null;
      let [r3, i] = n2;
      return !r3 || !i ? null : { name: r3.replace(lD, ""), variant: i, source: this.name, isVariable: t2 };
    }
    static createSelector(e2, t2, n2) {
      return "".concat(lD).concat(e2, "-").concat(n2 ? "variable-" : "").concat(t2);
    }
    static createMetadataSelector(e2) {
      return "".concat(lD).concat(e2);
    }
    addFontFamily(e2) {
      let t2 = { name: e2, fonts: [], source: this.name };
      return this.fontFamilies.push(t2), this.byFamilyName.set(t2.name, t2), t2;
    }
    async importFonts(t2, n2, r3) {
      this.fontFamilies.length = 0, this.byFamilyName.clear(), this.supportedSubsetsByFamilyName.clear();
      let i = await yh("google"), a2 = [], o = Th(t2, (e2) => e2.family), s = Th(n2, (e2) => e2.family);
      for (let t3 in o) {
        let n3 = o[t3];
        if (!n3) continue;
        this.supportedSubsetsByFamilyName.set(n3.family, n3.subsets ?? []);
        let c = this.getFontFamilyByName(n3.family);
        c ||= this.addFontFamily(n3.family);
        let l = n3.variants.map((r4) => ({ ...e.parseVariant(r4), googleFontsVariantName: r4, selector: e.createSelector(t3, r4, !1), isVariable: !1, file: n3.files[r4] })), u = s[t3], d = u?.axes ? u.variants.map((n4) => ({ ...e.parseVariant(n4), googleFontsVariantName: n4, selector: e.createSelector(t3, n4, !0), isVariable: !0, file: u.files[n4] })) : [], f = e.createMetadataSelector(n3.family), p = r3?.[f], m = [...l, ...d], h = m.filter(Vm), g = i[e.createMetadataSelector(t3)];
        for (let e2 of m) {
          let { weight: t4, style: r4, selector: i2, googleFontsVariantName: o2 } = e2, { variantBold: s2, variantItalic: l2, variantBoldItalic: u2, variantVariable: d2, variantVariableItalic: f2 } = (Vm(e2) ? ih(e2, h) : void 0) ?? {}, m2 = { family: c, variant: o2, selector: i2, selectorBold: s2?.selector, selectorBoldItalic: u2?.selector, selectorItalic: l2?.selector, selectorVariable: d2?.selector, selectorVariableItalic: f2?.selector, weight: t4, style: r4, category: wh(n3.category), file: e2.file?.replace("http://", "https://"), variationAxes: e2.isVariable ? p : void 0, hasOpenTypeFeatures: g, cssFamilyName: Jm(c.name, e2.isVariable) };
          c.fonts.push(m2), a2.push(m2);
        }
      }
      return a2;
    }
    async getOpenTypeFeatures(t2) {
      return (await bh("google"))[e.createMetadataSelector(t2.family.name)];
    }
  }, dD = me(a_(), 1), fD = 5e3, pD = 3, mD = class extends Error {
    constructor(e) {
      super(e), this.name = "FontLoadingError";
    }
  }, hD = /* @__PURE__ */ new Map(), gD = /* @__PURE__ */ new Map(), _D = /* @__PURE__ */ new Map(), vD = (e, t2) => Oh(e, t2), yD = { "FR;Inter": [{ tag: "opsz", minValue: 14, maxValue: 32, defaultValue: 14, name: "Optical size" }, { tag: "wght", minValue: 100, maxValue: 900, defaultValue: 400, name: "Weight" }] }, bD = class {
    enabled = !1;
    bySelector = new UE();
    loadedSelectors = /* @__PURE__ */ new Set();
    getGoogleFontsListPromise;
    getFontshareFontsListPromise;
    getBuiltInFontsListPromise;
    customFontsImportPromise = new Promise((e) => {
      this.resolveCustomFontsImportPromise = e;
    });
    constructor() {
      this.local = new VE(), this.google = new uD(), this.fontshare = new iD(), this.framer = new cD(), this.custom = new QE(), this.builtIn = new qE(), this.importLocalFonts();
    }
    local;
    google;
    fontshare;
    builtIn;
    framer;
    custom;
    get hash() {
      return this.bySelector.hash;
    }
    addFont(e) {
      if (this.bySelector.set(e.selector, e), e.alternativeSelectors) for (let t2 of Object.keys(e.alternativeSelectors)) this.bySelector.set(t2, e);
    }
    bySelectorValuesCache;
    getAvailableFonts() {
      if (!this.bySelectorValuesCache || this.bySelectorValuesCache.hash !== this.bySelector.hash) {
        let e = /* @__PURE__ */ new Map();
        for (let t2 of this.bySelector.values()) e.set(t2, !0);
        this.bySelectorValuesCache = { result: Array.from(e.keys()), hash: this.bySelector.hash };
      }
      return this.bySelectorValuesCache.result;
    }
    importLocalFonts() {
      for (let e of this.local.importFonts()) this.addFont(e), this.loadFont(e.selector);
    }
    async importGoogleFonts() {
      return this.getGoogleFontsListPromise ||= Promise.resolve().then(async () => {
        let { staticFonts: e, variableFonts: t2 } = await xb.fetchGoogleFontsList(), n2 = await jh("google");
        for (let r3 of await this.google.importFonts(e, t2, n2)) this.addFont(r3);
        return { staticFonts: e, variableFonts: t2 };
      }), this.getGoogleFontsListPromise;
    }
    async importFontshareFonts() {
      if (!this.getFontshareFontsListPromise) {
        this.getFontshareFontsListPromise = xb.fetchFontshareFontsList();
        let e = await this.getFontshareFontsListPromise, t2 = await jh("fontshare");
        for (let n2 of await this.fontshare.importFonts(e, t2)) this.addFont(n2);
      }
      return this.getFontshareFontsListPromise;
    }
    async importAllWebFonts() {
      await Promise.all([this.importGoogleFonts(), this.importFontshareFonts(), this.importBuiltInFonts()]);
    }
    async importBuiltInFonts() {
      if (!this.getBuiltInFontsListPromise) {
        this.getBuiltInFontsListPromise = xb.fetchBuiltInFontsList();
        let e = await this.getBuiltInFontsListPromise;
        for (let t2 of await this.builtIn.importFonts(e)) this.addFont(t2);
      }
      return this.getBuiltInFontsListPromise;
    }
    importFramerFonts(e) {
      let t2 = jh("framer");
      this.framer.importFonts(e, t2).forEach((e2) => {
        this.addFont(e2);
      });
    }
    importCustomFonts(e) {
      let t2 = /* @__PURE__ */ new Map();
      for (let e2 of this.loadedSelectors) {
        if (!ch(e2)) continue;
        let n3 = this.getFontBySelector(e2);
        n3 && t2.set(e2, n3);
      }
      this.bySelector.forEach((e2, t3) => {
        ch(t3) && this.bySelector.delete(t3);
      });
      let n2 = this.custom.importFonts(e);
      for (let e2 of n2) this.addFont(e2);
      for (let [e2, n3] of t2) {
        let t3 = this.getFontBySelector(e2);
        t3 && t3.file === n3.file || (this.loadedSelectors.delete(e2), n3.file && Ah({ family: n3.cssFamilyName, url: n3.file, weight: n3.weight, style: n3.style }));
      }
      this.resolveCustomFontsImportPromise();
    }
    getCustomFontsImportPromise() {
      return this.customFontsImportPromise;
    }
    getCustomFontDebugFamilies() {
      return this.custom.getDebugFamilies();
    }
    getFontFamily(e) {
      return this[e.source].getFontFamilyByName(e.name);
    }
    getFontBySelector(e) {
      if (!e) return;
      let t2;
      if (t2 = this.bySelector.get(e), t2) return t2.alternativeSelectors && e in t2.alternativeSelectors ? { ...t2, ...t2.alternativeSelectors[e] } : t2;
    }
    getDraftPropertiesBySelector(e) {
      let t2 = this.getFontBySelector(e);
      if (t2) return { style: t2.style, weight: t2.weight, variant: t2.variant, cssFamilyName: t2.cssFamilyName, source: t2.family.source, category: t2.category };
      let n2 = this.google.parseSelector(e);
      if (n2) {
        let e2 = uD.parseVariant(n2.variant);
        if (Vm(e2)) return { style: e2.style, weight: e2.weight, variant: n2.variant, cssFamilyName: Ym(n2, "google"), source: "google", category: void 0 };
      }
      let r3 = this.fontshare.parseSelector(e);
      if (r3) {
        let e2 = iD.parseVariant(r3.variant);
        if (Vm(e2)) return { style: e2.style, weight: e2.weight, variant: r3.variant, cssFamilyName: Ym(r3, "fontshare"), source: "fontshare", category: void 0 };
      }
      let i = this.builtIn.parseSelector(e);
      if (i) {
        let e2 = qE.parseVariant(i.variant);
        if (Vm(e2)) return { style: e2.style, weight: e2.weight, variant: i.variant, cssFamilyName: Ym(i, "builtIn"), source: "builtIn", category: void 0 };
      }
      return cD.getDraftFontPropertiesBySelector(e) || null;
    }
    isSelectorLoaded(e) {
      return this.loadedSelectors.has(e);
    }
    async loadFont(e) {
      let t2 = this.getFontBySelector(e);
      if (!t2) return 2;
      if (this.loadedSelectors.has(e)) return 0;
      let n2 = t2.cssFamilyName, r3 = t2.family.source, i = sh(t2);
      switch (r3) {
        case "local":
          return this.loadedSelectors.add(e), 1;
        case "framer":
          if (jn2() || await kh(t2.family.name, t2.style, t2.weight), i) {
            if (!t2.file) return Promise.reject("Unable to load font: ".concat(e));
            await vD({ family: n2, url: t2.file, weight: t2.weight, style: t2.style }, document);
          }
          return this.loadedSelectors.add(e), 1;
        case "google":
        case "fontshare":
        case "builtIn":
        case "custom": {
          if (!t2.file) return Promise.reject("Unable to load font: ".concat(e));
          let r4 = t2.file;
          await vD({ family: n2, url: r4, weight: t2.weight, style: t2.style }, document);
          let i2 = this.getFontBySelector(e);
          return !i2 || i2.file !== r4 ? (Ah({ family: n2, url: r4, weight: t2.weight, style: t2.style }), 2) : (this.loadedSelectors.add(e), 1);
        }
        default:
          H2(r3);
      }
    }
    async loadFontsFromSelectors(e) {
      if (!this.enabled) return [];
      let t2 = [];
      e.some((e2) => e2.startsWith(eD)) && t2.push(this.importFontshareFonts().catch((e2) => {
        Hi2("Failed to load Fontshare fonts:", e2);
      })), e.some((e2) => e2.startsWith(lD)) && t2.push(this.importGoogleFonts().catch((e2) => {
        Hi2("Failed to load Google fonts:", e2);
      })), e.some((e2) => e2.startsWith(KE)) && t2.push(this.importBuiltInFonts().catch((e2) => {
        Hi2("Failed to load built-in fonts:", e2);
      })), e.some(ch) && t2.push(this.customFontsImportPromise.catch((e2) => {
        Hi2("Failed to load custom fonts:", e2);
      })), t2.length > 0 && await Promise.all(t2);
      let n2 = [];
      for (let t3 of e) n2.push(this.loadFont(t3));
      return Promise.allSettled(n2);
    }
    async loadFonts(e) {
      return { newlyLoadedFontCount: (await this.loadFontsFromSelectors(e)).filter((e2) => e2.status === "fulfilled" && e2.value === 1).length };
    }
    async loadMissingFonts(e, t2) {
      let n2 = e.filter((e2) => !xD.loadedSelectors.has(e2));
      n2.length !== 0 && (await xD.loadWebFontsFromSelectors(n2), n2.every((e2) => xD.loadedSelectors.has(e2)) && t2 && t2());
    }
    async loadWebFontsFromSelectors(e) {
      return this.loadFontsFromSelectors(e);
    }
    get defaultFont() {
      let e = this.getFontBySelector("Inter");
      return V2(e, "Can\u2019t find Inter font"), e;
    }
    testing = { addFont: this.addFont.bind(this) };
  }, xD = new bD(), SD = { x: void 0, y: void 0, z: 0, translateX: void 0, translateY: void 0, translateZ: 0, rotate: void 0, rotateX: 0, rotateY: 0, rotateZ: void 0, scale: 1, scaleX: 1, scaleY: 1, scaleZ: 1, skew: 0, skewX: 0, skewY: 0, originX: void 0, originY: void 0, originZ: void 0, perspective: 0, transformPerspective: 0 }, CD = { opacity: 0 }, wD = { opacity: 1 }, TD = Gh(y.forwardRef(function(e, t2) {
    let { background: n2, children: r3, alt: a2, draggable: o, fitImageDimension: s, style: c, ...l } = e, u = { ...c }, d = Xe(() => Po2(n2), [n2]), [f, p] = $e();
    y.useEffect(() => {
      if (!n2?.src || !s || d) return;
      let e2 = document.createElement("img");
      e2.onload = () => {
        e2.naturalWidth && e2.naturalHeight && ze(() => p({ width: e2.naturalWidth, height: e2.naturalHeight }));
      }, e2.src = n2.src;
    }, [n2?.src, s, d]);
    let m = d ?? f;
    return s && m && (u[s] = "auto", u.aspectRatio = m.width / m.height), n2 && delete u.background, ht(Fo2(e.as), { ...l, style: u, ref: t2, draggable: o, children: [n2 && mt(no2, { image: n2, alt: a2, draggable: o }), r3] });
  })), DD = !Dn2() && typeof Document < "u" && typeof Document.parseHTMLUnsafe == "function", OD = /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi, kD = "{{ text-placeholder }}", AD = "rich-text-wrapper", jD = Jo2(Fe(function(e, n2) {
    let { id: r3, name: i, html: a2, htmlFromDesign: o, text: s, textFromDesign: u, fonts: d = [], width: f, height: p, left: m, right: h, top: _, bottom: v, center: y2, className: b, stylesPresetsClassName: x, visible: C = !0, opacity: w, rotation: T = 0, verticalAlignment: E2 = "top", isEditable: D2 = !1, environment: O2 = Y2.current, withExternalLayout: k2 = !1, positionSticky: A2, positionStickyTop: ee, positionStickyRight: j2, positionStickyBottom: te2, positionStickyLeft: M2, __htmlStructure: N2, __fromCanvasComponent: ne2 = !1, _forwardedOverrideId: re2, _forwardedOverrides: ie2, _usesDOMRect: ae2, children: oe2, ...se2 } = e, ce2 = Do2(), F2 = es2(e), le2 = Qe(null), ue2 = n2 ?? le2, { navigate: de2, getRoute: fe2 } = Ot2(), pe2 = At2();
    $n2(e.preload ?? []), os2(e, ue2);
    let me2 = He(yx), he2 = du2(), I2 = s, ge2 = re2 ?? r3;
    if (ge2 && ie2) {
      let e2 = ie2[ge2];
      typeof e2 == "string" && (I2 = e2);
    }
    let _e2 = "";
    if (I2) {
      let e2 = qh(I2);
      _e2 = N2 ? N2.replace(kD, e2) : "<p>".concat(e2, "</p>");
    } else if (a2) _e2 = a2;
    else if (u) {
      let e2 = qh(u);
      _e2 = N2 ? N2.replace(kD, e2) : "<p>".concat(e2, "</p>");
    } else o && (_e2 = o);
    let ve2 = Nu2(), ye2 = Xe(() => he2 || !fe2 || !pe2 ? _e2 : Jh(_e2, fe2, pe2, ve2), [_e2, fe2, pe2, ve2]);
    if (Ge(() => {
      let e2 = ue2.current;
      if (e2 === null) return;
      function t2(e3) {
        let t3 = Du2(e3.target, ue2.current);
        Pn2(e3) || !de2 || !t3 || t3.getAttribute("target") === "_blank" || _u2(de2, t3, ve2) && e3.preventDefault();
      }
      return e2.addEventListener("click", t2), () => {
        e2.removeEventListener("click", t2);
      };
    }, [de2, ve2]), Zh(d, ne2, ue2), !C) return null;
    let be2 = D2 && O2() === Y2.canvas, L2 = { outline: "none", display: "flex", flexDirection: "column", justifyContent: Xh(E2), opacity: be2 ? 0 : w, flexShrink: 0 }, xe2 = Y2.hasRestrictions(), Se3 = wo2(e, ce2 || 0, !1), Ce3 = ae2 && (f === "auto" || p === "auto"), we3 = e.transformTemplate || !Se3 || !xe2 || ne2 || Ce3 ? e.transformTemplate ?? $o2(y2) : void 0;
    if (!k2) {
      if (Se3 && xe2 && !Ce3) {
        let e2 = Iy.getNumber(T).toFixed(4);
        L2.transform = "translate(".concat(Se3.x, "px, ").concat(Se3.y, "px) rotate(").concat(e2, "deg)"), L2.width = Se3.width, L2.minWidth = Se3.width, L2.height = Se3.height;
      } else L2.left = m, L2.right = h, L2.top = _, L2.bottom = v, L2.width = f, L2.height = p, L2.rotate = T;
      A2 ? (!he2 || me2) && (L2.position = "sticky", L2.willChange = "transform", L2.top = ee, L2.right = j2, L2.bottom = te2, L2.left = M2) : he2 && (e.positionFixed || e.positionAbsolute) && (L2.position = "absolute");
    }
    return Wc2(e, L2), Vc2(e, L2), Object.assign(L2, e.style), mt(Xf.div, { id: r3, ref: ue2, ...se2, style: L2, layoutId: F2, "data-framer-name": i, "data-framer-component-type": "DeprecatedRichText", "data-center": y2, className: Kc2(b, x, AD), transformTemplate: we3, dangerouslySetInnerHTML: { __html: ye2 } });
  })), MD = { opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0, skewX: 0, skewY: 0, filter: "none" }, ND = RegExp("\\p{Regional_Indicator}{2}|\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?(?:\\u{200d}\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?)*|.", "gu"), PD = Fe(function(e, t2) {
    return mt("svg", { ...e, ref: t2, children: e.children });
  }), FD = Xf.create(PD), ID = Fe(function({ viewBoxScale: e, viewBox: t2, children: n2, ...r3 }, i) {
    return mt(FD, { ...r3, ref: i, viewBox: t2, children: mt(Xf.foreignObject, { width: "100%", height: "100%", className: "framer-fit-text", transform: "scale(".concat(e, ")"), style: { overflow: "visible", transformOrigin: "center center" }, children: n2 }) });
  }), LD = [], RD = "RichTextContainer", zD = Fe(function(e, n2) {
    let { __fromCanvasComponent: r3 = !1, _forwardedOverrideId: i, _forwardedOverrides: a2, _usesDOMRect: o, anchorLinkOffsetY: s, as: c, bottom: u, center: d, children: f, environment: p = Y2.current, fonts: m = LD, height: h, isEditable: _ = !1, left: v, name: y2, opacity: b, positionSticky: x, positionStickyBottom: C, positionStickyLeft: w, positionStickyRight: T, positionStickyTop: E2, right: D2, rotation: O2 = 0, style: k2, _initialStyle: A2, stylesPresetsClassNames: ee, text: j2, top: te2, verticalAlignment: M2 = "top", visible: N2 = !0, width: ne2, withExternalLayout: re2 = !1, viewBox: P2, viewBoxScale: ie2 = 1, effect: ae2, ...oe2 } = e, se2 = Do2(), ce2 = p(), F2 = ce2 === Y2.canvas, le2 = F2 || ce2 === Y2.export, ue2 = He(yx), de2 = es2(e), fe2 = Qe(null), pe2 = n2 ?? fe2;
    os2(e, pe2), Zh(m, r3, pe2);
    let me2 = og(ae2, pe2), he2 = Xe(() => {
      if (f) return mg(f, ee, j2, s, void 0, me2.getTokenizer());
    }, [f, ee, j2, s, me2]);
    if (!N2) return null;
    let I2 = { opacity: _ && F2 ? 0 : b }, ge2 = Xh(M2);
    ge2 !== $b.justifyContent && (I2.justifyContent = ge2);
    let _e2 = {}, ve2 = Y2.hasRestrictions(), ye2 = wo2(e, se2 || 0, !1), be2 = o && (ne2 === "auto" || h === "auto"), L2 = e.transformTemplate || !ye2 || !ve2 || r3 || be2 ? e.transformTemplate ?? $o2(d) : void 0;
    re2 || (ye2 && ve2 && !be2 ? (_e2.x = ye2.x + (z2(k2?.x) ? k2.x : 0), _e2.y = ye2.y + (z2(k2?.y) ? k2.y : 0), _e2.left = 0, _e2.top = 0, I2.rotate = Iy.getNumber(O2), I2.width = ye2.width, I2.minWidth = ye2.width, I2.height = ye2.height) : (I2.left = v, I2.right = D2, I2.top = te2, I2.bottom = u, I2.width = ne2, I2.height = h, I2.rotate = O2), x ? (!le2 || ue2) && (I2.position = "sticky", I2.willChange = "transform", I2.top = E2, I2.right = T, I2.bottom = C, I2.left = w) : F2 && (e.positionFixed || e.positionAbsolute) && (I2.position = "absolute")), Wc2(e, I2), Vc2(e, I2), Object.assign(I2, A2, k2, _e2), de2 && (oe2.layout = "preserve-aspect");
    let xe2 = Fo2(e.as), Se3 = oe2["data-framer-name"] ?? y2, Ce3 = F2 ? dg(mb(oe2)) : oe2;
    return R2(e.viewBox) ? e.as === void 0 ? mt(ID, { ...Ce3, ref: pe2, style: I2, layoutId: de2, viewBox: P2, viewBoxScale: ie2, transformTemplate: L2, "data-framer-name": Se3, "data-framer-component-type": RD, children: he2 }) : mt(xe2, { ...Ce3, ref: pe2, style: I2, layoutId: de2, transformTemplate: L2, "data-framer-name": Se3, "data-framer-component-type": RD, children: mt(ID, { viewBox: P2, viewBoxScale: ie2, style: { width: "100%", height: "100%" }, children: he2 }) }) : mt(xe2, { ...Ce3, ref: pe2, style: I2, layoutId: de2, transformTemplate: L2, "data-framer-name": Se3, "data-framer-component-type": RD, children: he2 });
  }), BD = Jo2(Fe(function({ children: e, html: t2, htmlFromDesign: n2, ...r3 }, i) {
    let a2 = t2 || e || n2;
    if (R2(a2)) {
      !r3.stylesPresetsClassName && B2(r3.stylesPresetsClassNames) && (r3.stylesPresetsClassName = Object.values(r3.stylesPresetsClassNames).join(" "));
      let e2 = { [R2(t2) ? "html" : "htmlFromDesign"]: a2 };
      return mt(jD, { ...r3, ...e2, ref: i });
    }
    if (!r3.stylesPresetsClassNames && R2(r3.stylesPresetsClassName)) {
      let [e2, t3, n3, i2, a3] = r3.stylesPresetsClassName.split(" ");
      e2 === void 0 || t3 === void 0 || n3 === void 0 || i2 === void 0 || a3 === void 0 ? console.warn("Encountered invalid stylesPresetsClassNames: ".concat(r3.stylesPresetsClassNames)) : r3.stylesPresetsClassNames = { h1: e2, h2: t3, h3: n3, p: i2, a: a3 };
    }
    return mt(zD, { ...r3, ref: i, children: Ie(a2) ? a2 : void 0 });
  })), VD = "framer/asset-reference,", HD = ({ id: e, path: t2, transform: n2, repeat: r3, width: i, height: a2, offsetX: o, offsetY: s }) => {
    let c = Dg(t2);
    return mt("pattern", { id: e, width: r3 ? i : "100%", height: r3 ? a2 : "100%", patternContentUnits: r3 ? void 0 : "objectBoundingBox", patternUnits: r3 ? "userSpaceOnUse" : void 0, x: r3 ? o : void 0, y: r3 ? s : void 0, children: mt("image", { width: r3 ? i : 1, height: r3 ? a2 : 1, href: c, preserveAspectRatio: "none", transform: r3 ? void 0 : n2, x: r3 ? 0 : void 0, y: r3 ? 0 : void 0 }, c) });
  }, UD = On2(), WD = class {
    constructor(e, t2, n2, r3, i = 0) {
      this.id = e, this.svg = t2, this.innerHTML = n2, this.viewBox = r3, this.count = i;
    }
    id;
    svg;
    innerHTML;
    viewBox;
    count;
  }, GD = "position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict", KD = class {
    entries = /* @__PURE__ */ new Map();
    vectorSetItems = /* @__PURE__ */ new Map();
    debugGetEntries() {
      return this.entries;
    }
    subscribe(e, t2, n2, r3) {
      if (!e || e === "") return "";
      let i = this.entries.get(e);
      if (!i) {
        n2 ||= "svg".concat(String(Dx(e)), "_").concat(String(e.length));
        let a2 = e, o, s = Og(e);
        s && (t2 && kg(s, n2), s.id = n2, o = Pg(s), s.removeAttribute("xmlns"), s.removeAttribute("xlink"), s.removeAttribute("xmlns:xlink"), a2 = s.outerHTML), i = this.createDOMElementFor(a2, n2, o, r3), this.entries.set(e, i);
      }
      return i.count += 1, i.innerHTML;
    }
    getViewBox(e) {
      if (!(!e || e === "")) return this.entries.get(e)?.viewBox;
    }
    unsubscribe(e) {
      if (!e || e === "") return;
      let t2 = this.entries.get(e);
      t2 && (--t2.count, !(t2.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
    }
    maybeRemoveEntry(e) {
      let t2 = this.entries.get(e);
      t2 && (t2.count > 0 || (this.entries.delete(e), this.removeDOMElement(t2)));
    }
    removeDOMElement(e) {
      UD && document?.getElementById(e.id)?.remove();
    }
    getOrCreateTemplateContainer() {
      let e = document.getElementById("svg-templates");
      if (e) return e;
      let t2 = document.createElement("div");
      return t2.id = "svg-templates", t2.ariaHidden = "true", t2.style.cssText = GD, document.body.appendChild(t2), t2;
    }
    maybeAppendTemplate(e, t2) {
      if (document.getElementById(e)) return;
      let n2 = document.createElement("div");
      n2.innerHTML = t2;
      let r3 = n2.firstElementChild;
      r3 && (r3.id = e, this.getOrCreateTemplateContainer().appendChild(r3));
    }
    createDOMElementFor(e, t2, n2, r3) {
      UD && this.maybeAppendTemplate(t2, e);
      let i = n2 ? "0 0 ".concat(n2.width, " ").concat(n2.height) : void 0, a2 = i ? ' viewBox="'.concat(i, '"') : "";
      return new WD(t2, e, '<svg style="width:100%;height:100%;'.concat(r3 ? "overflow: visible;" : "", '"').concat(a2, '><use href="#').concat(t2, '"/></svg>'), i);
    }
    template(e, t2) {
      return this.vectorSetItems.get(e) || (this.vectorSetItems.set(e, { svg: t2, count: 0 }), !UD) || this.maybeAppendTemplate(e, t2), "#".concat(e);
    }
    subscribeToTemplate(e) {
      let t2 = this.vectorSetItems.get(e);
      if (t2) return t2.count++, () => {
        let t3 = this.vectorSetItems.get(e);
        t3 && (t3.count--, !(t3.count > 0) && setTimeout(() => {
          this.vectorSetItems.get(e)?.count || (this.vectorSetItems.delete(e), UD && document?.getElementById(e)?.remove());
        }, 5e3));
      };
    }
    clear() {
      this.entries.clear();
    }
    generateTemplates() {
      let e = [];
      return e.push('<div id="svg-templates" style="'.concat(GD, '" aria-hidden="true">')), this.entries.forEach((t2) => e.push(t2.svg)), this.vectorSetItems.forEach((t2, n2) => {
        let r3 = t2.svg;
        e.push(r3.includes('id="'.concat(n2, '"')) ? r3 : r3.replace(/^<svg/u, '<svg id="'.concat(n2, '"')));
      }), e.push("</div>"), e.join("\n");
    }
  }, qD = new KD(), JD = { cm: 96 / 2.54, mm: 96 / 2.54 / 10, Q: 96 / 2.54 / 40, in: 96, pc: 96 / 6, pt: 96 / 72, px: 1, em: 16, ex: 8, ch: 8, rem: 16 }, YD = Fe(function(e, t2) {
    let n2 = Do2(), r3 = es2(e), i = y.useRef(null), a2 = t2 ?? i, o = IE();
    return os2(e, i), mt(ZD, { ...e, innerRef: a2, parentSize: n2, layoutId: r3, providedWindow: o });
  }), XD = 5e4, ZD = class e extends Ex {
    static supportsConstraints = !0;
    static defaultSVGProps = { left: void 0, right: void 0, top: void 0, bottom: void 0, style: void 0, _constraints: { enabled: !0, aspectRatio: null }, parentSize: 0, rotation: 0, visible: !0, svg: "", shadows: [] };
    static defaultProps = { ...Ex.defaultProps, ...e.defaultSVGProps };
    static frame(e2) {
      return wo2(e2, e2.parentSize || 0);
    }
    container = y.createRef();
    svgElement = null;
    setSVGElement = (e2) => {
      this.svgElement = e2, this.setLayerElement(e2);
    };
    previouslyRenderedSVG = "";
    get frame() {
      return wo2(this.props, this.props.parentSize || 0);
    }
    unmountedSVG = "";
    componentDidMount() {
      if (this.unmountedSVG) {
        let { svgContentId: e2 } = this.props, t2 = e2 ? "svg".concat(e2) : null;
        qD.subscribe(this.unmountedSVG, !e2, t2), this.previouslyRenderedSVG = this.unmountedSVG;
      }
      this.props.svgContentId || Rg(this.container, this.props);
    }
    componentWillUnmount() {
      qD.unsubscribe(this.previouslyRenderedSVG), this.unmountedSVG = this.previouslyRenderedSVG, this.previouslyRenderedSVG = "";
    }
    componentDidUpdate(e2) {
      if (super.componentDidUpdate(e2), this.props.svgContentId) return;
      let { fill: t2 } = this.props;
      Ob.isImageObject(t2) && Ob.isImageObject(e2.fill) && t2.src !== e2.fill.src && ds2(this.svgElement, "fill", null, !1), Rg(this.container, this.props);
    }
    collectLayout(e2, t2) {
      if (this.props.withExternalLayout) {
        t2.width = "100%", t2.height = "100%", t2.aspectRatio = "inherit";
        return;
      }
      let n2 = this.frame, { rotation: r3, intrinsicWidth: i, intrinsicHeight: a2, width: o, height: s } = this.props, c = Iy.getNumber(r3);
      if (e2.opacity = U2(this.props.opacity) ? this.props.opacity : 1, Y2.hasRestrictions() && n2) {
        Object.assign(e2, { transform: "translate(".concat(n2.x, "px, ").concat(n2.y, "px) rotate(").concat(c.toFixed(4), "deg)"), width: "".concat(n2.width, "px"), height: "".concat(n2.height, "px") }), xo2(this.props) && (e2.position = "absolute");
        let r4 = n2.width / (i || 1), o2 = n2.height / (a2 || 1);
        t2.transformOrigin = "top left";
        let { zoom: s2, target: l2 } = ob;
        if (l2 === Y2.export) {
          let e3 = s2 > 1 ? s2 : 1;
          t2.transform = "scale(".concat(r4 * e3, ", ").concat(o2 * e3, ")"), t2.zoom = 1 / e3;
        } else t2.transform = "scale(".concat(r4, ", ").concat(o2, ")");
        i && a2 && (t2.width = i, t2.height = a2);
        return;
      }
      let { left: l, right: u, top: d, bottom: f } = this.props;
      Object.assign(e2, { left: l, right: u, top: d, bottom: f, width: o, height: s, rotate: c }), Object.assign(t2, { left: 0, top: 0, bottom: 0, right: 0, position: "absolute" });
    }
    render() {
      let { id: e2, visible: t2, style: n2, fill: r3, svg: i, intrinsicHeight: a2, intrinsicWidth: o, title: s, description: c, layoutId: l, className: u, variants: d, withExternalLayout: f, innerRef: p, svgContentId: m, height: h, opacity: _, width: v, requiresOverflowVisible: y2, ...b } = this.props;
      if (!f && (!t2 || !e2)) return null;
      let x = e2 ?? l ?? "svg", S = this.frame, C = S || { width: o || 100, height: a2 || 100 }, T = { ...n2, imageRendering: "pixelated", flexShrink: 0 }, E2 = {};
      this.collectLayout(T, E2), zc2(this.props, T), Wc2(this.props, T), Ex.applyWillChange(this.props, T, !1);
      let D2 = null;
      if (typeof r3 == "string" || J2.isColorObject(r3)) {
        let e3 = J2.isColorObject(r3) ? r3.initialValue || J2.toRgbString(r3) : r3;
        T.fill = e3, T.color = e3;
      } else if (Px.isLinearGradient(r3)) {
        let t3 = r3, n3 = "".concat(encodeURI(e2 || ""), "g").concat(Px.hash(t3));
        T.fill = "url(#".concat(n3, ")");
        let { stops: i2, x1: a3, x2: o2, y1: s2, y2: c2 } = yg(t3, x);
        D2 = mt("svg", { ref: this.setSVGElement, width: "100%", height: "100%", style: { position: "absolute" }, role: "presentation", children: mt("linearGradient", { id: n3, x1: a3, x2: o2, y1: s2, y2: c2, children: i2.map((e3, t4) => mt("stop", { offset: e3.position, stopColor: e3.color, stopOpacity: e3.alpha }, t4)) }) });
      } else if (Ix.isRadialGradient(r3)) {
        let t3 = r3, n3 = "".concat(encodeURI(e2 || ""), "g").concat(Ix.hash(t3));
        T.fill = "url(#".concat(n3, ")");
        let i2 = bg(t3, x);
        D2 = mt("svg", { ref: this.setSVGElement, width: "100%", height: "100%", style: { position: "absolute" }, role: "presentation", children: mt("radialGradient", { id: n3, cy: t3.centerAnchorY, cx: t3.centerAnchorX, r: t3.widthFactor, children: i2.stops.map((e3, t4) => mt("stop", { offset: e3.position, stopColor: e3.color, stopOpacity: e3.alpha }, t4)) }) });
      } else if (Ob.isImageObject(r3)) {
        let e3 = Tg(r3, C, x);
        e3 && (T.fill = "url(#".concat(e3.id, ")"), D2 = mt("svg", { ref: this.setSVGElement, width: "100%", height: "100%", style: { position: "absolute" }, role: "presentation", children: mt("defs", { children: mt(HD, { ...e3 }) }) }));
      }
      let k2 = { "data-framer-component-type": "SVG" }, A2 = !S;
      A2 && Object.assign(k2, Xo2(this.props.center));
      let ee = !y2 && !D2 && !T.fill && !T.background && !T.backgroundImage && i.length < XD && !Fg(i) && !Ig(i), j2 = null;
      if (ee) T.backgroundSize = "100% 100%", T.backgroundImage = at2(i), qD.unsubscribe(this.previouslyRenderedSVG), this.previouslyRenderedSVG = "";
      else {
        let e3 = m ? "svg".concat(m) : null, t3 = qD.subscribe(i, !m, e3, y2);
        qD.unsubscribe(this.previouslyRenderedSVG), this.previouslyRenderedSVG = i, Lg(T) && (T.overflow = "hidden"), j2 = ht(pt, { children: [D2, mt("div", { className: "svgContainer", style: E2, ref: this.container, dangerouslySetInnerHTML: { __html: t3 } }, Ob.isImageObject(r3) ? r3.src : "")] });
      }
      let te2 = Fo2(this.props.as), { href: M2, target: N2, rel: ne2, onClick: re2, onTap: P2 } = this.props, ie2 = s || c;
      return mt(te2, { ...k2, ...b, layoutId: l, transformTemplate: A2 ? $o2(this.props.center) : void 0, id: e2, ref: p, style: T, className: u, variants: d, tabIndex: this.props.tabIndex, role: ie2 ? "img" : void 0, "aria-label": s, "aria-description": c, "aria-hidden": ie2 ? void 0 : "true", onTap: P2, onClick: re2, href: M2, target: N2, rel: ne2, children: j2 });
    }
  }, QD = Jo2(YD), $D = 1e3, eO = "explicitInter", Xl.prototype.addChild = function({ transformer: e = (e2) => e2 }) {
    let t2 = D(e(this.get()));
    return this.onChange((n2) => t2.set(e(n2))), t2;
  };
}));

export {
  ot,
  jo,
  Po,
  vs,
  Vs,
  R,
  X,
  $,
  af,
  Xf,
  Sp,
  Lp,
  ut2 as ut,
  pt3 as pt,
  Ot2 as Ot,
  It2 as It,
  Xn2 as Xn,
  Zn2 as Zn,
  ir2 as ir,
  pi2 as pi,
  _i2 as _i,
  Ei2 as Ei,
  Bi2 as Bi,
  Ra2 as Ra,
  Ws2 as Ws,
  Ic2 as Ic,
  Lc2 as Lc,
  Kc2 as Kc,
  qc2 as qc,
  ol2 as ol,
  Fl2 as Fl,
  Il2 as Il,
  cu2 as cu,
  du2 as du,
  Tu2 as Tu,
  Ou2 as Ou,
  bf2 as bf,
  em,
  om,
  um,
  mm,
  vm,
  Lm,
  Rm,
  zg,
  Bg,
  Vg,
  Hg,
  Zg,
  Qg,
  e_,
  D_,
  bv,
  Y2 as Y,
  Ub,
  gS,
  wS,
  AS,
  FS,
  pC,
  gC,
  bC,
  jC,
  MC,
  $C,
  nw,
  _w,
  Jw,
  SE,
  wE,
  OE,
  PE,
  xD,
  TD,
  BD,
  QD,
  tO
};
/*! For license information please see chunk-5H7I5G3G.js.LEGAL.txt */
