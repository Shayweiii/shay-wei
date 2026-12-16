var __require = /* @__PURE__ */ ((x) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(x, {
  get: (a, b) => (typeof require < "u" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

var e = Object.defineProperty, t = (e2, t2, n2) => () => {
  if (n2) throw n2[0];
  try {
    return e2 && (t2 = e2(e2 = 0)), t2;
  } catch (e3) {
    throw n2 = [e3], e3;
  }
}, n = (t2, n2) => {
  let r2 = {};
  for (var i in t2) e(r2, i, { get: t2[i], enumerable: !0 });
  return n2 || e(r2, Symbol.toStringTag, { value: "Module" }), r2;
}, r = ((e2) => typeof __require < "u" ? __require : typeof Proxy < "u" ? new Proxy(e2, { get: (e3, t2) => (typeof __require < "u" ? __require : e3)[t2] }) : e2)(function(e2) {
  if (typeof __require < "u") return __require.apply(this, arguments);
  throw Error('Calling `require` for "' + e2 + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});

export {
  t,
  n,
  r
};
