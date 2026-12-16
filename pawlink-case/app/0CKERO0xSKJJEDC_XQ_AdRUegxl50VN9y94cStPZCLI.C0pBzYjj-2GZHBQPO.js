import {
  t
} from "./chunk-K6TZHZNF.js";

async function t2(e, t3, i2) {
  let a2 = r[e], o = a2 ? await a2(t3, i2) : void 0, s = { bodyEnd: [], bodyStart: [], headEnd: [], headStart: [] };
  for (let t4 of n) {
    if (t4.pageIds && !t4.pageIds.has(e)) continue;
    let n2 = t4.code(o);
    n2 && s[t4.placement].push({ ...t4, code: n2 });
  }
  return s;
}
var n, r, i, a;
t((() => {
  n = [], r = {}, i = { bodyEnd: [], bodyStart: [], headEnd: ["legacy-headEnd"], headStart: [] }, a = { exports: { getSnippets: { type: "function", annotations: { framerContractVersion: "1" } }, snippetsSorting: { type: "variable", annotations: { framerContractVersion: "1" } }, __FramerMetadata__: { type: "variable" } } };
}))();
export {
  a as __FramerMetadata__,
  t2 as getSnippets,
  i as snippetsSorting
};
