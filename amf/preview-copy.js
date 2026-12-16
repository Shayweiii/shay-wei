// Only the loopback preview imports this module. Keep the running demo in place while editing copy.
export function watchPreviewCopy(originals, apply) {
  let lastSource;
  let validators;
  let pending = false;

  async function check() {
    if (pending || document.hidden) return;
    pending = true;
    try {
      const response = await fetch(location.href, {cache: 'no-store', headers: validators});
      if (response.status === 304 || !response.ok) return;
      const source = await response.text();
      if (source !== lastSource) {
        const fresh = new DOMParser().parseFromString(source, 'text/html');
        for (const [selector, html] of originals) {
          const next = fresh.querySelector(selector);
          if (!next || next.innerHTML === html) continue;
          apply(selector, next);
          originals.set(selector, next.innerHTML);
        }
        lastSource = source;
      }
      const tag = response.headers.get('ETag');
      const modified = response.headers.get('Last-Modified');
      if (tag) {
        validators = {'If-None-Match': tag};
      } else {
        // HTTP dates have only second precision. Once the server's clock has
        // passed the save's second, we can safely reuse that timestamp.
        validators = Date.parse(response.headers.get('Date')) > Date.parse(modified)
          ? {'If-Modified-Since': modified} : undefined;
      }
    } catch {
      // A local save or a server restart can briefly interrupt a read. Retry on the next check.
    } finally {
      pending = false;
    }
  }

  let timer;
  function resume() {
    clearInterval(timer);
    if (document.hidden) return;
    void check();
    timer = setInterval(check, 6000);
  }
  window.addEventListener('focus', check);
  window.addEventListener('pageshow', resume);
  window.addEventListener('pagehide', () => clearInterval(timer));
  document.addEventListener('visibilitychange', resume);
  resume();
}
