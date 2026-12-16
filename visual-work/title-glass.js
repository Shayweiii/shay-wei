(() => {
  const requested = new URLSearchParams(location.search).get('titleGlass');
  const root = document.documentElement;
  root.dataset.titleGlass = requested === 'inset' || requested === 'compare' ? 'inset' : 'raised';

  document.addEventListener('DOMContentLoaded', () => {
    // Filter only the glyph alpha: inset shadows must not follow the span's rectangle.
    const filters = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    filters.setAttribute('width', '0');
    filters.setAttribute('height', '0');
    filters.setAttribute('aria-hidden', 'true');
    filters.style.position = 'absolute';
    filters.innerHTML = `<defs>
      <filter id="title-glass-inset" x="-10%" y="-15%" width="125%" height="140%" color-interpolation-filters="sRGB">
        <feOffset in="SourceAlpha" dx="1.6" dy="2.8" result="shift"/>
        <feGaussianBlur in="shift" stdDeviation="1.8" result="blur"/>
        <feComposite in="SourceAlpha" in2="blur" operator="out" result="rim"/>
        <feFlood flood-color="#8c321f" flood-opacity=".65"/>
        <feComposite in2="rim" operator="in" result="shade"/>
        <feOffset in="SourceAlpha" dx="-1" dy="-1.4" result="lightShift"/>
        <feGaussianBlur in="lightShift" stdDeviation=".7" result="lightBlur"/>
        <feComposite in="SourceAlpha" in2="lightBlur" operator="out" result="lightRim"/>
        <feFlood flood-color="#fff5eb" flood-opacity=".85"/>
        <feComposite in2="lightRim" operator="in" result="light"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>
      </filter>
      <filter id="title-glass-raised" x="-10%" y="-15%" width="125%" height="145%" color-interpolation-filters="sRGB">
        <feDropShadow dx="2" dy="7" stdDeviation="5" flood-color="#8f442b" flood-opacity=".18"/>
        <feDropShadow dx=".5" dy="1.4" stdDeviation=".7" flood-color="#ad4c2f" flood-opacity=".26" result="cast"/>
        <feComposite in="cast" in2="SourceAlpha" operator="out" result="castShadow"/>
        <feComponentTransfer in="SourceGraphic" result="glassFace"><feFuncA type="linear" slope=".8"/></feComponentTransfer>
        <feOffset in="SourceAlpha" dx="1" dy="1.4" result="shift"/>
        <feGaussianBlur in="shift" stdDeviation=".7" result="blur"/>
        <feComposite in="SourceAlpha" in2="blur" operator="out" result="rim"/>
        <feFlood flood-color="#fff8ed" flood-opacity=".92"/>
        <feComposite in2="rim" operator="in" result="light"/>
        <feMerge><feMergeNode in="castShadow"/><feMergeNode in="glassFace"/><feMergeNode in="light"/></feMerge>
      </filter>
    </defs>`;
    document.body.append(filters);
    if (requested !== 'compare') return;
    const toolbar = document.createElement('aside');
    toolbar.className = 'title-glass-comparison';
    toolbar.setAttribute('aria-label', '橙色毛玻璃标题对比');
    toolbar.innerHTML = `<span>橙色毛玻璃</span><div role="group" aria-label="标题立体效果"><button type="button" data-glass-choice="inset" aria-pressed="true">A · 内嵌</button><button type="button" data-glass-choice="raised" aria-pressed="false">B · 微凸</button></div><small>同一位置切换对比</small>`;
    toolbar.addEventListener('click', event => {
      const button = event.target.closest('[data-glass-choice]');
      if (!button) return;
      root.dataset.titleGlass = button.dataset.glassChoice;
      toolbar.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    });
    document.body.append(toolbar);
  }, { once: true });
})();
