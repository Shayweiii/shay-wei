let instanceNumber = 0;
let scrollLocks = 0;
const numberFormat = new Intl.NumberFormat('en-US');

function safeUrl(value, allowLocal = false) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value, document.baseURI);
    return ['https:', 'http:'].includes(url.protocol) ||
      (allowLocal && location.protocol === 'file:' && url.protocol === 'file:') ? url.href : '';
  } catch { return ''; }
}

function checkedDate(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = new Date(dateOnly ? `${value}T00:00:00` : value);
  if (!Number.isFinite(date.getTime())) return null;
  if (dateOnly && (date.getFullYear() !== Number(value.slice(0, 4)) || date.getMonth() + 1 !== Number(value.slice(5, 7)) || date.getDate() !== Number(value.slice(8, 10)))) return null;
  return { value, label: new Intl.DateTimeFormat('en-US', dateOnly
    ? { dateStyle: 'medium' }
    : { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }
  ).format(date) };
}

function renderTranslation(container, platform) {
  container.replaceChildren();
  container.setAttribute('aria-label', `${platform.name} screenshot in English`);
  function addSourceLabel(parent, text) {
    const source = document.createElement('span');
    source.className = 'vpd-source-label';
    source.lang = 'zh-Hans';
    source.textContent = text;
    parent.append(source);
  }
  for (const group of platform.evidenceTranslation) {
    const table = document.createElement('table');
    const caption = table.createCaption();
    caption.textContent = group.heading;
    addSourceLabel(caption, group.sourceHeading);
    if (group.note) {
      const note = document.createElement('span');
      note.className = 'vpd-translation-note';
      note.textContent = group.note;
      caption.append(note);
    }
    const header = table.createTHead().insertRow();
    for (const column of group.columns) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = column;
      header.append(cell);
    }
    const body = table.createTBody();
    for (const [chinese, english, ...values] of group.rows) {
      const row = body.insertRow();
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = english;
      addSourceLabel(label, chinese);
      row.append(label);
      for (const value of values) row.insertCell().textContent = value;
    }
    container.append(table);
  }
  if (platform.evidenceGlossary?.length) {
    const glossary = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Dashboard labels';
    const list = document.createElement('dl');
    for (const [chinese, english] of platform.evidenceGlossary) {
      const term = document.createElement('dt');
      term.lang = 'zh-Hans';
      term.textContent = chinese;
      const definition = document.createElement('dd');
      definition.textContent = english;
      list.append(term, definition);
    }
    glossary.append(summary, list);
    container.append(glossary);
  }
}

/**
 * Import dialog.css once in the host document.
 * loadData returns { platforms: [{ id, name, viewCount, periodLabel, sourceLabel,
 * approximate?, accountLabel?, checkedOn?, checkedAt?, profileUrl?, evidenceUrl?,
 * evidenceNote? }], checkedAt? }. checkedOn is a calendar date (YYYY-MM-DD).
 * Counts and timestamps come from the caller; this component invents neither.
 * onOpen/onClose let the host pause and resume its own smooth-scroll engine.
 */
export function createVideoPerformanceDialog({ loadData, onOpen, onClose } = {}) {
  if (typeof loadData !== 'function') throw new TypeError('loadData must be a function.');
  const id = `video-performance-${++instanceNumber}`;
  const dialog = document.createElement('dialog');
  dialog.className = 'video-performance-dialog';
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  for (const name of ['data-lenis-prevent', 'data-lenis-prevent-wheel', 'data-lenis-prevent-touch']) dialog.setAttribute(name, '');
  dialog.innerHTML = `
    <header class="vpd-header">
      <div><p class="vpd-kicker">VIDEO / AUDIENCE</p><h2 id="${id}-title">Video performance</h2></div>
      <button class="vpd-close" type="button" data-close aria-label="Close video performance" autofocus>Close <span aria-hidden="true">×</span></button>
    </header>
    <div class="vpd-body" data-lenis-prevent>
      <p class="vpd-status" data-status role="status" aria-live="polite" aria-atomic="true"></p>
      <div class="vpd-tabs" data-tabs role="tablist" aria-label="Video platform" hidden></div>
      <section class="vpd-panel" data-panel role="tabpanel" id="${id}-panel" tabindex="0" hidden>
        <div class="vpd-metric"><span class="vpd-label">Video views</span><strong data-count></strong><p data-period></p></div>
        <dl class="vpd-details"><div data-account-row hidden><dt>Account</dt><dd data-account></dd></div><div><dt>Source</dt><dd data-source></dd></div><div><dt>Last checked</dt><dd data-checked></dd></div></dl>
        <p class="vpd-evidence-note" data-evidence-note hidden></p>
        <div class="vpd-links">
          <div class="vpd-evidence-actions">
            <button type="button" class="vpd-text-button" data-evidence-toggle aria-expanded="false" aria-controls="${id}-evidence" hidden>View earlier screenshot <span aria-hidden="true">↗</span></button>
            <button type="button" class="vpd-text-button" data-translation-toggle aria-expanded="false" aria-controls="${id}-translation" hidden>English translation</button>
          </div>
          <a data-profile target="_blank" rel="noopener noreferrer" hidden>View profile <span aria-hidden="true">↗</span></a>
        </div>
        <section class="vpd-evidence" data-evidence id="${id}-evidence" aria-label="Source screenshot" hidden>
          <div class="vpd-image-tools" aria-label="Screenshot zoom controls">
            <span class="vpd-label">Source screenshot</span>
            <div><button type="button" data-zoom-out aria-label="Zoom out screenshot">−</button><output data-zoom aria-live="polite">100%</output><button type="button" data-zoom-in aria-label="Zoom in screenshot">+</button><button type="button" data-zoom-fit>Fit</button></div>
          </div>
          <p class="vpd-image-status" data-image-status role="status" aria-live="polite"></p>
          <div class="vpd-image-viewport" data-image-viewport data-lenis-prevent tabindex="0" role="region" aria-label="Source screenshot. Use arrow keys to scroll when zoomed."></div>
          <p class="vpd-image-hint">Zoom to inspect details. Scroll or swipe to move around the screenshot.</p>
        </section>
        <section class="vpd-translation" data-translation id="${id}-translation" lang="en" hidden></section>
      </section>
    </div>
    <footer class="vpd-footer"><p>Snapshot figures may change. Reporting periods vary by platform.</p><button type="button" class="vpd-text-button" data-retry hidden>Retry</button></footer>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const status = find('[data-status]'), tabs = find('[data-tabs]'), panel = find('[data-panel]');
  const retry = find('[data-retry]'), evidence = find('[data-evidence]');
  const evidenceToggle = find('[data-evidence-toggle]'), imageViewport = find('[data-image-viewport]');
  const translationToggle = find('[data-translation-toggle]'), translation = find('[data-translation]');
  function setTranslation(platform) {
    const show = Boolean(platform?.evidenceTranslation?.length);
    translationToggle.setAttribute('aria-expanded', String(show));
    translation.hidden = !show;
    if (show) renderTranslation(translation, platform);
  }
  const imageStatus = find('[data-image-status]');
  const zoomOut = find('[data-zoom-out]'), zoomIn = find('[data-zoom-in]'), zoomFit = find('[data-zoom-fit]');
  const events = new AbortController();
  let platforms = [], selectedId = '', trigger = null, image = null, checkedAt = null;
  let active = false, destroyed = false, requestVersion = 0, imageVersion = 0, zoom = 1;
  let pendingLoad = null, backdropPointerDown = false;
  const listen = (target, type, handler, options = {}) => target.addEventListener(type, handler, { ...options, signal: events.signal });

  function updateZoom() {
    const ready = !!image?.naturalWidth && !image.hidden;
    zoomOut.disabled = !ready || zoom <= 1;
    zoomIn.disabled = !ready || zoom >= 3;
    zoomFit.disabled = !ready || zoom === 1;
    find('[data-zoom]').value = `${Math.round(zoom * 100)}%`;
    if (ready) image.style.width = `${Math.round(Math.min(image.naturalWidth, imageViewport.clientWidth) * zoom)}px`;
  }
  function hideEvidence() {
    imageVersion++;
    evidence.hidden = true;
    evidenceToggle.setAttribute('aria-expanded', 'false');
    evidenceToggle.textContent = 'View earlier screenshot ↗';
    if (image) image.removeAttribute('src');
    imageViewport.replaceChildren();
    imageViewport.setAttribute('aria-busy', 'false');
    image = null;
    zoom = 1;
    imageStatus.textContent = '';
    updateZoom();
  }
  function showEvidence() {
    const platform = platforms.find(item => item.id === selectedId);
    const url = safeUrl(platform?.evidenceUrl, true);
    if (!url) return;
    setTranslation(null);
    const version = ++imageVersion;
    evidence.hidden = false;
    evidenceToggle.setAttribute('aria-expanded', 'true');
    evidenceToggle.textContent = 'Hide earlier screenshot ↑';
    imageStatus.textContent = 'Loading source screenshot…';
    imageViewport.setAttribute('aria-busy', 'true');
    image = document.createElement('img');
    image.alt = `${platform.name} creator analytics screenshot`;
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.hidden = true;
    const currentImage = image;
    currentImage.addEventListener('load', () => {
      if (version !== imageVersion || !active) return;
      currentImage.hidden = false;
      imageStatus.textContent = '';
      imageViewport.setAttribute('aria-busy', 'false');
      updateZoom();
    }, { once: true });
    currentImage.addEventListener('error', () => {
      if (version !== imageVersion || !active) return;
      imageStatus.textContent = 'The screenshot could not be loaded. Close and reopen it to try again.';
      imageViewport.setAttribute('aria-busy', 'false');
      updateZoom();
    }, { once: true });
    imageViewport.replaceChildren(currentImage);
    updateZoom();
    currentImage.src = url;
  }
  function selectPlatform(platformId, focusTab = false) {
    const platform = platforms.find(item => item.id === platformId);
    if (!platform) return;
    selectedId = platform.id;
    hideEvidence();
    [...tabs.children].forEach(tab => {
      const selected = tab.dataset.platform === selectedId;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) {
        panel.setAttribute('aria-labelledby', tab.id);
        if (focusTab) tab.focus({ preventScroll: true });
      }
    });
    const hasCount = typeof platform.viewCount === 'number' && Number.isFinite(platform.viewCount) && platform.viewCount >= 0;
    find('[data-count]').textContent = hasCount ? `${platform.approximate === true ? '≈ ' : ''}${numberFormat.format(platform.viewCount)}` : 'Unavailable';
    find('[data-count]').classList.toggle('vpd-count-unavailable', !hasCount);
    find('[data-period]').textContent = platform.periodLabel || 'Reporting period not provided';
    find('[data-source]').textContent = platform.sourceLabel || 'Source not provided';
    const account = typeof platform.accountLabel === 'string' ? platform.accountLabel.trim() : '';
    find('[data-account-row]').hidden = !account;
    find('[data-account]').textContent = account;
    const checked = find('[data-checked]');
    const date = checkedDate(platform.checkedOn || platform.checkedAt || checkedAt);
    checked.replaceChildren();
    if (date) {
      const time = document.createElement('time');
      time.dateTime = date.value;
      time.textContent = date.label;
      checked.append(time);
    } else checked.textContent = 'Not provided';
    const profile = find('[data-profile]'), profileUrl = safeUrl(platform.profileUrl);
    profile.hidden = !profileUrl;
    if (profileUrl) profile.href = profileUrl;
    else profile.removeAttribute('href');
    const hasEvidence = !!safeUrl(platform.evidenceUrl, true);
    evidenceToggle.hidden = !hasEvidence;
    translationToggle.hidden = !hasEvidence || !platform.evidenceTranslation?.length;
    if (!translation.hidden) setTranslation(translationToggle.hidden ? null : platform);
    const evidenceNote = find('[data-evidence-note]');
    evidenceNote.hidden = !hasEvidence;
    const noteLabel = typeof platform.evidenceNote === 'string' && platform.evidenceNote.trim() ? platform.evidenceNote.trim() : 'Earlier screenshot';
    evidenceNote.textContent = hasEvidence ? `${noteLabel}. Capture date not provided. Screenshot values may differ from the figures above and current platform data.` : '';
  }
  async function loadSnapshot() {
    const version = ++requestVersion;
    if (document.activeElement === retry) find('[data-close]').focus({ preventScroll: true });
    retry.hidden = true;
    retry.disabled = true;
    status.textContent = 'Loading performance snapshot…';
    status.dataset.state = 'loading';
    panel.hidden = tabs.hidden = true;
    panel.setAttribute('aria-busy', 'true');
    setTranslation(null);
    hideEvidence();
    try {
      const result = await loadData();
      if (destroyed || !active || version !== requestVersion) return;
      if (!Array.isArray(result?.platforms) || !result.platforms.length) throw new Error('No platform data.');
      const ids = new Set();
      for (const item of result.platforms) {
        if (!item || typeof item.id !== 'string' || !item.id || typeof item.name !== 'string' || !item.name || ids.has(item.id)) throw new Error('Invalid platform data.');
        ids.add(item.id);
      }
      platforms = result.platforms;
      checkedAt = result.checkedAt || null;
      tabs.replaceChildren();
      platforms.forEach((platform, index) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.id = `${id}-tab-${index}`;
        tab.dataset.platform = platform.id;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', panel.id);
        tab.textContent = platform.name;
        tabs.append(tab);
      });
      selectPlatform(ids.has(selectedId) ? selectedId : platforms[0].id);
      status.textContent = 'Performance snapshot';
      status.dataset.state = 'snapshot';
      panel.hidden = tabs.hidden = false;
    } catch {
      if (destroyed || !active || version !== requestVersion) return;
      status.textContent = 'The performance snapshot could not be loaded. Please try again.';
      status.dataset.state = 'error';
      retry.hidden = false;
    } finally {
      if (active && version === requestVersion) {
        retry.disabled = false;
        panel.setAttribute('aria-busy', 'false');
      }
    }
  }
  function finishClose() {
    if (!active) return;
    active = false;
    requestVersion++;
    hideEvidence();
    if (--scrollLocks === 0) {
      document.documentElement.classList.remove('video-performance-open');
      document.body.classList.remove('video-performance-open');
    }
    const returnFocus = trigger;
    trigger = null;
    try { onClose?.(); }
    finally { if (returnFocus?.isConnected) returnFocus.focus?.({ preventScroll: true }); }
  }
  function close() {
    if (dialog.open) dialog.close();
    finishClose();
  }
  function open(opener = document.activeElement) {
    if (destroyed) throw new Error('This video performance dialog has been destroyed.');
    if (active) return pendingLoad;
    trigger = opener;
    dialog.showModal();
    active = true;
    scrollLocks++;
    document.documentElement.classList.add('video-performance-open');
    document.body.classList.add('video-performance-open');
    try { onOpen?.(); }
    catch (error) { close(); throw error; }
    find('[data-close]').focus({ preventScroll: true });
    pendingLoad = loadSnapshot();
    return pendingLoad;
  }
  function destroy() {
    if (destroyed) return;
    try { close(); }
    finally { destroyed = true; events.abort(); resizeObserver.disconnect(); dialog.remove(); }
  }
  listen(find('[data-close]'), 'click', close);
  listen(dialog, 'cancel', event => { event.preventDefault(); close(); });
  listen(dialog, 'close', () => { if (!dialog.open) finishClose(); });
  listen(dialog, 'pointerdown', event => { backdropPointerDown = event.target === dialog; });
  listen(dialog, 'click', event => {
    if (event.target === dialog && backdropPointerDown) close();
    backdropPointerDown = false;
  });
  listen(dialog, 'wheel', event => event.stopPropagation(), { passive: true });
  listen(dialog, 'touchmove', event => event.stopPropagation(), { passive: true });
  listen(dialog, 'keydown', event => event.stopPropagation());
  listen(retry, 'click', () => { pendingLoad = loadSnapshot(); });
  listen(tabs, 'click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectPlatform(tab.dataset.platform);
  });
  listen(tabs, 'keydown', event => {
    const index = platforms.findIndex(item => item.id === selectedId);
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % platforms.length;
    else if (event.key === 'ArrowLeft') next = (index + platforms.length - 1) % platforms.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = platforms.length - 1;
    else return;
    event.preventDefault();
    selectPlatform(platforms[next].id, true);
  });
  listen(evidenceToggle, 'click', () => { if (evidence.hidden) showEvidence(); else hideEvidence(); });
  listen(translationToggle, 'click', () => {
    hideEvidence();
    setTranslation(translation.hidden ? platforms.find(item => item.id === selectedId) : null);
  });
  listen(zoomOut, 'click', () => { zoom = Math.max(1, zoom - .5); updateZoom(); });
  listen(zoomIn, 'click', () => { zoom = Math.min(3, zoom + .5); updateZoom(); });
  listen(zoomFit, 'click', () => { zoom = 1; updateZoom(); imageViewport.scrollTo({ top: 0, left: 0, behavior: 'instant' }); });
  const resizeObserver = new ResizeObserver(updateZoom);
  resizeObserver.observe(imageViewport);
  return { open, close, destroy };
}

