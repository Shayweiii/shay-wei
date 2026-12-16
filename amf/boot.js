(() => {
  const canvas = document.getElementById("canvas");
  let gl = null;
  if (location.protocol !== "file:" && window.WebGL2RenderingContext && canvas) {
    try {
      // Request the scene's actual context with the original renderer attributes.
      gl = canvas.getContext("webgl2", { antialias: false, alpha: false, xrCompatible: true });
    } catch {
      // Some browsers throw when GPU acceleration is unavailable.
    }
  }

  if (!gl) {
    const fallback = new URL("./static.html?v=20261216-buffer", document.baseURI);
    const finish = new URLSearchParams(location.search).get("hand");
    if (finish === "black" || finish === "white") fallback.searchParams.set("hand", finish);
    location.replace(fallback);
    return;
  }

  const module = document.createElement("script");
  module.type = "module";
  module.src = document.currentScript.dataset.module;
  document.head.append(module);
})();
