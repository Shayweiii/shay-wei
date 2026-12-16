import {
  $C,
  Bi,
  D_,
  Ei,
  Ra,
  Tu,
  Zg,
  _i,
  bC,
  bf,
  bv,
  ir,
  mm,
  pi,
  pt,
  tO,
  ut
} from "./chunk-5H7I5G3G.js";
import {
  Dp,
  Me,
  Mp,
  Np,
  a,
  jp,
  n,
  r,
  rt,
  ze
} from "./chunk-AUSEVQYM.js";
import {
  t
} from "./chunk-K6TZHZNF.js";

async function z({ routeId: e, pathVariables: t2, canonicalPathVariables: r2, localeId: c, collectionItemId: l, contentLocaleId: u, shouldResolveInitialRouteContentState: p = !1 }) {
  let m = H[e].page.preload();
  bC({ checkServerSideRouter: !1, disableCustomCode: !1, editorBarDisableFrameAncestorsSecurity: !1, motionDivToDiv: !1, onPageLocalizationSupport: !0, onPageMoveTool: !0, onPageRichTextBlockSelection: !0, scrollRestoration: !0, synchronousNavigationOnDesktop: !1, yieldOnTap: !1 }), Tu(G);
  let h = Me(ir, { children: Me($C, { children: Me(bf, { isWebsite: !0, environment: "site", routeId: e, pathVariables: t2, canonicalPathVariables: r2, routes: H, collectionUtils: W, framerSiteId: G, notFoundPage: pt(() => import("./pawlink-not-found-P7WIPGUE.js")), isReducedMotion: void 0, localeId: c, locales: U, preserveQueryParams: void 0, siteCanonicalURL: void 0, EditorBar: void 0, adaptLayoutToTextDirection: !1, loadSnippetsModule: new D_(() => import("./0CKERO0xSKJJEDC_XQ_AdRUegxl50VN9y94cStPZCLI.C0pBzYjj-2GZHBQPO.js")), initialCollectionItemId: l, initialContentLocaleIdOverride: u }) }), value: { routes: {} } });
  return await m, h;
}
function B() {
  K && r.__framer_events.push(arguments);
}
async function V(e, t2) {
  function n3(e2, t3, n4 = !0) {
    if (e2.caught || r.__framer_hadFatalError) return;
    let r2 = t3?.componentStack;
    if (n4) {
      if (console.warn("Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:\n", e2, r2), Math.random() > 0.01) return;
    } else console.error("Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:\n", e2, r2);
    B(n4 ? "published_site_load_recoverable_error" : "published_site_load_error", { message: String(e2), componentStack: r2, stack: r2 ? void 0 : e2 instanceof Error && typeof e2.stack == "string" ? e2.stack : null });
  }
  try {
    let r2, i2, a3, o2, s2, c, l;
    if (e) l = JSON.parse(t2.dataset.framerHydrateV2), r2 = l.routeId, i2 = l.localeId, a3 = l.contentLocaleId, o2 = l.pathVariables, s2 = l.canonicalPathVariables, c = l.breakpoints, r2 = Bi(H, r2);
    else {
      Bi(H, void 0);
      let e2 = performance.getEntriesByType("navigation")[0]?.serverTiming?.find((e3) => e3.name === "route")?.description;
      if (e2) {
        let t3 = new URLSearchParams(e2);
        r2 = t3.get("id"), i2 = t3.get("locale");
        for (let [e3, n4] of t3.entries()) e3.startsWith("var.") && (o2 ??= {}, o2[e3.slice(4)] = n4);
      }
      if (!r2 || !i2) {
        let e3 = Ei(H, decodeURIComponent(location.pathname), !0, U);
        r2 = e3.routeId, i2 = e3.localeId, o2 = e3.pathVariables;
      }
    }
    let d2 = z({ routeId: r2, localeId: i2, contentLocaleId: a3, pathVariables: o2, canonicalPathVariables: s2, collectionItemId: e ? l?.collectionItemId : void 0, shouldResolveInitialRouteContentState: !e });
    r !== void 0 && (async () => {
      let e2 = H[r2], t3 = U.find(({ id: e3 }) => i2 ? e3 === i2 : e3 === "default").code, n4 = l?.collectionItemId ?? null;
      if (n4 === null && e2?.collectionId && W) {
        let r3 = await W[e2.collectionId]?.(), [i3] = Object.values(o2);
        r3 && typeof i3 == "string" && (n4 = await r3.getRecordIdBySlug(i3, t3 || void 0) ?? null);
      }
      let a4 = Intl.DateTimeFormat().resolvedOptions(), s3 = a4.timeZone, c2 = a4.locale;
      await new Promise((e3) => {
        document.prerendering ? document.addEventListener("prerenderingchange", e3, { once: !0 }) : e3();
      }), r.__framer_events.push(["published_site_pageview", { framerSiteId: G, version: 2, routePath: e2?.path || "/", collectionItemId: n4, framerLocale: t3 || null, webPageId: e2?.abTestingVariantId ?? r2, abTestId: e2?.abTestId, referrer: document.referrer || null, url: r.location.href, hostname: r.location.hostname || null, pathname: r.location.pathname || null, hash: r.location.hash || null, search: r.location.search || null, timezone: s3, locale: c2 }, "eager"]), await bv({ priority: "background", ensureContinueBeforeUnload: !0, continueAfter: "paint" }), document.dispatchEvent(new CustomEvent("framer:pageview", { detail: { framerLocale: t3 || null } }));
    })();
    let f2 = await d2;
    e ? (Zg("framer-rewrite-breakpoints", () => {
      mm(c), r.__framer_onRewriteBreakpoints?.(c);
    }), (q ? (e2) => e2() : ze)(() => {
      _i(), pi(), Mp(t2, f2, { onRecoverableError: n3 });
    })) : jp(t2, { onRecoverableError: n3 }).render(f2);
  } catch (e2) {
    throw n3(e2, void 0, !1), e2;
  }
}
var H, U, W, G, K, q;
t((() => {
  if (a(), tO(), rt(), Dp(), Np(), H = { augiA20Il: { elements: { FnK_sXHSs: "paw-factors", GJolsp7Pi: "paw-factors-background", IfzfgUZZa: "paw-research-cards", m4uoNZIIF: "paw-opportunities", Q5gAuu5No: "paw-factors-wrapper", saAa2ozAR: "paw-opportunities-wrapper", zS1jauNlw: "header-trigger" }, page: pt(() => import("./project-page.js?v=20261216-lossless")), path: "/" } }, U = [{ code: "en", id: "default", name: "English", slug: "", textDirection: "ltr" }], W = {}, G = "pawlink-case", K = typeof document < "u", q = K && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(n.userAgent), K) {
    r.__framer_importFromPackage = (e2, t2) => () => Me(Ra, { error: 'Package component not supported: "' + t2 + '" in "' + e2 + '"' }), r.__framer_events = r.__framer_events || [], ut();
    let e = document.getElementById("main");
    "framerHydrateV2" in e.dataset ? V(!0, e) : V(!1, e);
  }
}))();
export {
  z as getPageRoot
};
