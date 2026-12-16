const pageScrollY = () => window.portfolioScroll?.scroll ?? window.scrollY;
const data = window.PORTFOLIO_DATA;
const outlet = document.querySelector("[data-route-outlet]");
const gallery = document.querySelector("[data-gallery]");
const nav = document.querySelector("[data-work-index]");
const navToggle = document.querySelector("[data-nav-toggle]");
const chapterTag = document.querySelector("[data-chapter-tag]");
let galleryTrigger = null;
let observers = [];
let journeyCleanup = () => {};
let helix;
let motionCarouselCleanup = () => {};
let motionPlaybackCleanup = () => {};
let caseCardNavCleanup = () => {};
let caseStudyNavCleanup = () => {};
let uiuxInfiniteMenuCleanup = () => {};
let posterVideoCleanup = () => {};
let aboutCleanup = () => {};
let sectionColorFlowCleanup = () => {};
let badgeParallaxCleanup = () => {};
let uiuxMenuLoadId = 0;
let currentRouteHash = "#/";
let homeReturnPosition = null;
let uiuxViewState = {};
const HOME_RETURN_KEY = "shay-portfolio-home-return";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function rememberCaseOrigin(wasCaseRoute) {
  const state = history.state;
  if (state && Object.hasOwn(state, HOME_RETURN_KEY)) {
    homeReturnPosition = state[HOME_RETURN_KEY];
    return;
  }
  if (outlet.querySelector(".uiux-world")) {
    const menu = outlet.querySelector('[data-uiux-infinite-menu]');
    const project = menu?.dataset.uiuxActiveProject;
    const focus = document.activeElement;
    const menuFocus = menu?.contains(focus) && focus.matches(':focus-visible')
      ? (focus === menu ? 'menu' : focus.hash) : null;
    homeReturnPosition = {left:window.scrollX, top:pageScrollY(), hash:currentRouteHash,
      project, menuFocus, orientation:uiuxViewState.orientation?.slice()};
  } else if (!wasCaseRoute && performance.getEntriesByType("navigation")[0]?.type === "reload") {
    // A case opened with the previous release can still have a tab-scoped bookmark.
    try {
      const stored = JSON.parse(sessionStorage.getItem(HOME_RETURN_KEY));
      if (stored && Number.isFinite(stored.left) && Number.isFinite(stored.top)) homeReturnPosition = stored;
    } catch {}
  }
  // Each case history entry keeps its own origin, including a direct link with no origin.
  history.replaceState({...state, [HOME_RETURN_KEY]:homeReturnPosition}, "");
}

function restoreHomeReturnPosition(position) {
  if (window.portfolioScroll) window.portfolioScroll.scrollTo(position.top, {immediate:true});
  else window.scrollTo({left:position.left, top:position.top, behavior:"instant"});
}

const labels = {
  motion: "Motion",
  uiux: "UI / UX",
  poster: "Poster / Graphic",
  video: "Poster",
  "video-editing": "Video Editing",
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
}

function renderTextReveal(title, { tag = "h2", className = "", href = "" } = {}) {
  const safeTag = ["h1", "h2", "h3", "h4", "p", "a"].includes(tag) ? tag : "span";
  const lines = String(title).trim().split(/<br\s*\/?\s*>/i);
  const plainTitle = lines.join(" ");
  const classes = className ? ` class="${escapeHtml(className)}"` : "";
  const link = safeTag === "a" && href ? ` href="${escapeHtml(href)}"` : "";
  let wordIndex = 0;
  const content = lines.map((line) => `<span class="text-reveal__line" aria-hidden="true">${line.trim().split(/\s+/).filter(Boolean).map((word) => `<span class="text-reveal__word" style="--reveal-index:${wordIndex++}">${escapeHtml(word)}</span>`).join(" ")}</span>`).join("");
  return `<${safeTag}${classes}${link} data-text-reveal aria-label="${escapeHtml(plainTitle)}">${content}</${safeTag}>`;
}

function renderSlideUpTitle(title, { tag = "h4", className = "" } = {}) {
  const safeTag = ["h2", "h3", "h4", "p"].includes(tag) ? tag : "span";
  const words = String(title).trim().split(/\s+/).filter(Boolean);
  const classes = ["slide-up-title", className].filter(Boolean).join(" ");
  return `<${safeTag} class="${classes}" data-slide-up-title aria-label="${escapeHtml(title)}">${words.map((word, index) => `<span class="slide-up-title__clip" aria-hidden="true"><span class="slide-up-title__word" style="--slide-up-index:${index}">${escapeHtml(word)}</span></span>`).join(" ")}</${safeTag}>`;
}

function youtubeWatchUrl(id) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
}

function youtubeEmbedUrl(id, options = {}) {
  const params = new URLSearchParams({ rel: "0", playsinline: "1", origin: location.origin, ...options });
  return `https://www.youtube.com/embed/${encodeURIComponent(id)}?${params}`;
}

function renderYoutubeFallback(id, title) {
  const safeId = encodeURIComponent(id);
  return `<a class="youtube-fallback" data-youtube-fallback href="${youtubeWatchUrl(id)}" target="_blank" rel="noreferrer" aria-label="Watch ${escapeHtml(title)} on YouTube">
    <img src="https://i.ytimg.com/vi/${safeId}/hqdefault.jpg" alt="" loading="lazy">
    <span>WATCH ON YOUTUBE &#8599;</span>
  </a>`;
}

function projectById(id) {
  return [...data.projects, ...(data.videos || [])].find((project) => project.id === id);
}

function projectsBy(subdiscipline) {
  return data.projects.filter((project) => project.subdiscipline === subdiscipline);
}

function projectAction(project) {
  return project.routeType === "case" ? `href="#/case/${project.id}"` : `href="#gallery-${project.id}" data-gallery-trigger`;
}

function renderProject(project, index, tone = "light") {
  return `<article class="project project--${tone} project--${escapeHtml(project.subdiscipline)} reveal" data-project-id="${project.id}">
    <a class="project__media" ${projectAction(project)} aria-label="View ${escapeHtml(project.title)}">
      ${project.cover
        ? `<img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title)}" loading="lazy">`
        : `<div class="media-placeholder">MEDIA UNAVAILABLE</div>`}
      <span class="project__number">0${index + 1}</span>
    </a>
    <div class="project__meta">
      <p>${escapeHtml(labels[project.subdiscipline] || project.discipline)} / ${escapeHtml(project.routeType === "case" ? "CASE STUDY" : "SELECTED WORK")}</p>
      <h3>${escapeHtml(project.title)}</h3>
      <span>${escapeHtml(project.subtitle)}</span>
    </div>
  </article>`;
}


function renderOpening() {
  return `<section class="opening" data-opening>
    <div class="opening__scene">
      <div class="opening__badge opening__badge--ui" data-badge="ui"><span class="ui-badge-face">UI</span><span class="ux-badge-pop" aria-hidden="true">UX</span></div>
      <div class="opening__badge opening__badge--ae" data-badge="ae">Ae</div>
      <div class="opening__badge opening__badge--ai" data-badge="ai">AI</div>
      <div class="opening__copy">
        <span>SELECTED WORK · 2026</span>
        <h1 data-text-reveal tabindex="-1" aria-label="Shay Wei, Designer">
          <span class="text-reveal__line"><span class="text-reveal__word" style="--reveal-index:0">SHAY WEI</span></span>
          <span class="text-reveal__line"><span class="text-reveal__word" style="--reveal-index:1">DESIGNER</span></span>
        </h1>
        ${renderSlideUpTitle("INTERACTION & MOTION", { tag: "h2" })}
        <p>I DESIGN FOR THE MOMENT A SCREEN RESPONDS.</p>
      </div>
    </div>
  </section>`;
}

function renderIntro() {
  return `<section class="intro">
    <div class="intro__badge-target" data-badge-waypoint aria-hidden="true">UI</div>
    <p class="eyebrow">MULTIDISCIPLINARY DESIGNER / SELECTED WORKS</p>
    <h1 class="split-title" data-text-reveal aria-label="From First Tap to Play">
      <span class="text-reveal__line"><span class="text-reveal__word" style="--reveal-index:0">FROM</span></span>
      <span class="text-reveal__line"><span class="text-reveal__word" style="--reveal-index:1">FIRST</span> <span class="text-reveal__word" style="--reveal-index:2">TAP</span></span>
      <span class="text-reveal__line"><span class="text-reveal__word" style="--reveal-index:3">TO</span> <span class="text-reveal__word" style="--reveal-index:4">PLAY</span></span>
    </h1>
    ${renderSlideUpTitle("HOW AN INTERACTION FINDS ITS RHYTHM", { tag: "p", className: "intro__strap" })}
    <div class="intro__copy">
      <p>${escapeHtml(data.owner.statement)}</p>
      <p>In F.L.O.W., that meant asking how the music could follow a runner’s pace without another tap.</p>
    </div>
  </section>`;
}

function renderDisciplineHeader(index, title, copy, inverse = false, badge = "", revealTitle = false) {
  const heading = revealTitle
    ? renderTextReveal(title)
    : `<h2>${title}</h2>`;
  return `<header class="discipline-head${inverse ? " discipline-head--inverse" : ""}">
    <div class="discipline-head__meta"><span>#0${index}</span><span>DIGITAL PRACTICE</span></div>
    ${badge ? `<div class="discipline-badge discipline-badge--${badge.toLowerCase()}" data-drop-badge>${badge}</div>` : ""}
    ${heading}
    <p>${copy}</p>
  </header>`;
}

function renderMotionMedia(work) {
  if (work.mediaType === "youtube") {
    return `<div class="motion-player__youtube" data-motion-youtube data-youtube-id="${escapeHtml(work.youtubeId)}" aria-label="${escapeHtml(work.title)} video"></div>`;
  }
  return `<video data-motion-video src="${escapeHtml(work.src)}" muted loop playsinline preload="metadata" aria-label="${escapeHtml(work.title)}"></video>`;
}

const reelNumber = n => String(n).padStart(2, "0");

function renderMotionFeature(work, index) {
  const works = data.motionWorks;
  const stills = works.map((item, i) => {
    const label = escapeHtml(item.title);
    const src = item.mediaType === "video" ? item.src.replace(/\.mp4$/, ".webp") : "assets/motion/doodle.webp";
    return `<button type="button" data-motion-pick="${i}" aria-label="Show ${label}" title="${label}" ${i === index ? 'aria-current="true"' : ''}>
      <img src="${escapeHtml(src)}" loading="lazy" width="352" height="198" alt=""><span>${reelNumber(i + 1)}</span>
    </button>`;
  }).join("");
  const controls = work.mediaType === "video" ? `<button type="button" class="motion-player__play" data-motion-play aria-label="Play ${escapeHtml(work.title)}">PLAY</button>
    <span class="motion-player__elapsed" data-motion-elapsed aria-hidden="true">00:00</span>
    <span class="motion-player__scale" aria-hidden="true"><i data-motion-head></i></span>
    <span class="motion-player__duration" aria-hidden="true">${escapeHtml(work.duration)}</span>` :
    `<a data-motion-case href="#/case/${escapeHtml(work.caseProjectId)}">VIEW CASE &#8599;</a>`;
  return `<article class="motion-feature reveal" data-motion-feature data-motion-id="${escapeHtml(work.id)}">
    <div class="motion-feature__copy">
      <div aria-live="polite" aria-atomic="true"><p><span>${reelNumber(index + 1)} / ${reelNumber(works.length)}</span> SELECTED MOTION</p>${renderSlideUpTitle(work.title)}<p>${escapeHtml(work.description)}</p></div>
      <div class="motion-reel" role="group" aria-label="Select a film">${stills}</div>
      <dl><div><dt>FORMAT</dt><dd>${escapeHtml(work.format)}</dd></div><div><dt>DURATION</dt><dd>${escapeHtml(work.duration)}</dd></div><div><dt>TOOLS</dt><dd>${escapeHtml(work.tools)}</dd></div><div><dt>ROLE</dt><dd>${escapeHtml(work.role)}</dd></div></dl>
    </div>
    <div class="motion-feature__stage">
      <div class="motion-player" data-motion-player>
        ${renderMotionMedia(work)}
        <span class="motion-player__swipe-zone motion-player__swipe-zone--prev" data-motion-swipe-zone aria-hidden="true"></span>
        <span class="motion-player__swipe-zone motion-player__swipe-zone--next" data-motion-swipe-zone aria-hidden="true"></span>
      </div>
      <div class="motion-transport">
        ${controls}
        <button type="button" class="motion-carousel__control" data-motion-prev aria-label="Previous motion case">&larr;</button>
        <button type="button" class="motion-carousel__control" data-motion-next aria-label="Next motion case">&rarr;</button>
      </div>
    </div>
  </article>`;
}

function renderMotionShowcase() {
  const active = data.motionWorks?.[0];
  return `<div class="motion-showcase" data-motion-showcase data-motion-index="0" tabindex="0" role="region" aria-label="Selected motion cases">${active ? renderMotionFeature(active, 0) : ""}</div>`;
}

function uiuxMenuProjectData() {
  const thumbnailCopy = {
    "021f22c7": {
      precomposed: true,
      overlay: "transparent",
    },
    "music-wellness-app": {
      precomposed: true,
      overlay: "transparent",
    },
    "7055790e": {
      title: "PawLink",
      subtitle: "Uniting Paws, Finding Homes",
      textColor: "#dc4637",
      overlay: "rgba(255, 242, 232, 0.2)",
    },
    "amf": {
      precomposed: true,
      overlay: "transparent",
    },
  };
  const projects = projectsBy("uiux");
  const first = Math.max(0, projects.findIndex(project => project.id === "amf"));
  // Keep the baked texture atlas in its native order; number the tour from AMF.
  return projects.map((project, index) => ({
    browseNumber: 1 + (index - first + projects.length) % projects.length,
    id: project.id,
    title: project.title,
    summary: project.summary,
    year: project.caseMeta?.year || "",
    href: `#/case/${project.id}`,
    images: [project.cover].filter(Boolean),
    preview: thumbnailCopy[project.id] && !thumbnailCopy[project.id].precomposed ? `assets/uiux/${project.id}.webp` : project.cover,
    thumbnail: thumbnailCopy[project.id] || {},
  }));
}

function renderUiuxInfiniteMenu() {
  const projects = uiuxMenuProjectData().sort((a, b) => a.browseNumber - b.browseNumber);
  const active = projects.find(item => item.id === uiuxViewState.project) || projects[0];
  return `<div class="uiux-infinite-menu" data-uiux-infinite-menu data-uiux-active-project="${escapeHtml(active?.id || "")}" data-uiux-menu-state="idle" tabindex="0" role="region" aria-label="UI and UX case studies. Drag or use the arrow keys to browse.">
    <canvas class="uiux-infinite-menu__canvas" data-uiux-menu-canvas aria-hidden="true"></canvas>
    <div class="uiux-infinite-menu__cover-frame" aria-hidden="true"><img class="uiux-infinite-menu__cover" data-uiux-menu-cover data-src="${escapeHtml(active?.preview || "")}" alt=""></div>
    <div aria-hidden="true" class="case-dial"></div>
    <div class="uiux-infinite-menu__active" data-uiux-menu-copy>
      <div class="case-label">
      <p class="uiux-infinite-menu__counter" data-uiux-menu-counter>${String(active?.browseNumber || 0).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</p>
      <h4 data-uiux-menu-title>${escapeHtml(active?.title || "")}</h4>
      </div>
      <div class="uiux-infinite-menu__details">
        <span data-uiux-menu-year>${escapeHtml(active?.year || "")}</span>
        <p data-uiux-menu-summary>${escapeHtml(active?.summary || "")}</p>
      </div>
    </div>
    <a class="uiux-infinite-menu__action" data-uiux-menu-action href="${escapeHtml(active?.href || "#/")}" aria-label="View ${escapeHtml(active?.title || "UI UX")} case study">&#8599;</a>
    <p class="uiux-infinite-menu__status" data-uiux-menu-status aria-live="polite">${escapeHtml(active?.title || "")}</p>
    <ul class="uiux-infinite-menu__fallback" data-uiux-menu-fallback>
      ${projects.map((project) => `<li><a href="${escapeHtml(project.href)}"><img data-src="${escapeHtml(project.preview)}" alt="" loading="lazy"><span>${escapeHtml(project.title)}</span><small>${escapeHtml(project.year)}</small></a></li>`).join("")}
    </ul>
  </div>`;
}

function renderDesign() {
  return `<section class="discipline discipline--design" id="design" data-discipline="design">
    ${renderDisciplineHeader(1, "DESIGN", "Interfaces, motion and graphic systems shaped by concept, clarity and a little productive friction.", false, "UI", true)}
    <div class="helix">
    <div class="subsection" id="motion">
      <div class="subsection__label"><span>01A</span><h3>MOTION</h3><p>Ideas made visible through rhythm, type and time.</p></div>
      ${renderMotionShowcase()}
    </div>
    <div class="subsection subsection--uiux" id="uiux">
      <div class="subsection__label"><span>01B</span><h3>UI / UX</h3><p>Useful products with focused interactions and clear visual systems.</p></div>
      ${renderUiuxInfiniteMenu()}
      <div class="uiux-browse-marquee" role="img" aria-label="Drag left or right to explore ${uiuxMenuProjectData().length} case studies">
        <span class="uiux-browse-marquee__static">DRAG LEFT OR RIGHT · EXPLORE ${uiuxMenuProjectData().length} CASE STUDIES</span>
        <div class="uiux-browse-marquee__stage" aria-hidden="true">
          ${["left", "center", "right"].map(side => `<div class="uiux-browse-marquee__panel uiux-browse-marquee__panel--${side}"><div class="uiux-browse-marquee__track">${Array.from({ length: 8 }, () => `<span>DRAG LEFT OR RIGHT <i>↔</i> EXPLORE ${uiuxMenuProjectData().length} CASE STUDIES</span>`).join("")}</div></div>`).join("")}
        </div>
      </div>
    </div>
    </div>
  </section>`;
}

function renderPosterVideo() {
  const glassTrial = new URLSearchParams(location.search).get('titleGlass');
  const glassQuery = ['inset', 'raised', 'compare'].includes(glassTrial) ? `&titleGlass=${glassTrial}` : '';
  return `<section class="discipline visual-section" id="poster" data-discipline="video" data-preview-outside aria-label="Poster">
    <span id="video" class="visual-section__anchor" aria-hidden="true"></span>
    <div class="visual-section__viewport">
      <div class="visual-entry" data-vessel-preview>
        <p class="visual-entry__intro" aria-hidden="true">I’m drawn to minimalism, with clear typography and thoughtful composition guiding my poster design.<br> I quickly understand client needs and adapt my approach across different visual styles.<br> Proficient in Adobe After Effects and Adobe Premiere Pro, I also create motion and video work.</p>
        <div class="visual-entry__art">
          <picture><source media="(max-width: 900px)" data-srcset="video-performance/media/vessel-front.webp?v=20261214-matte"><img data-src="video-performance/media/vessel-desktop-front.webp?v=20261214-matte" width="1522" height="1438" alt="Frosted glass vessel showing video views by platform" decoding="async"></picture>
          <button class="visual-entry__data" type="button" aria-label="View video performance data"></button>
        </div>
      </div>
      <iframe data-visual-frame title="Shay Wei — Poster" data-src="visual-work/index.html?v=20261216-glide${glassQuery}" sandbox="allow-scripts allow-same-origin" tabindex="0"></iframe>
    </div>
  </section>`;
}


const aiWorksVersion = "20261216-demo";
const aiWorks = [
  { id: "framekit", name: "Framekit", tag: "3D scene builder", part: "Pose controls", toolVersion: "20261216-ae0a5882",
    copy: "I built Framekit to plan a shot before rendering it. Pose a figure, adjust the light and save a reference image." },
  { id: "pagetune", name: "PageTune", tag: "Visual web editor", part: "Inspector",
    copy: "I built PageTune to show exactly what I want changed on a page. Select an element, try an edit and export the changes." }
];

function renderAI() {
  const icon = path => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55"><path d="${path}"/></svg>`;
  return `<section class="discipline discipline--ai" id="ai" tabindex="-1" data-discipline="ai" aria-label="AI Works">
    <div class="ai-field">
      <header class="ai-bar">
        <h2><small>#03</small>AI WORKS</h2>
        <span class="ai-credit">Product &amp; interaction design · AI-assisted development</span>
        <button type="button" class="ai-reset" data-ai-replay><span>Replay layers</span><i>${icon("M4 4v6h6M4 10a8 8 0 1 1 1 7")}</i></button>
      </header>
      <div class="ai-stage" data-ai-stage>
        <div class="ai-copy" aria-live="polite" aria-atomic="true">
          <div class="ai-tag"></div>
          <h3></h3>
          <p></p>
          <a class="ai-open" target="_blank" rel="noopener"><span></span>${icon("M4 20 20 4M5 4h15v15")}</a>
        </div>
        <div class="ai-rig">
          <button type="button" class="ai-stack" aria-pressed="true" aria-label="Exploded view">
            <span class="ai-plane" aria-hidden="true">
              <span class="ai-slice ai-base"></span>
              <span class="ai-slice ai-canvas"></span>
              <span class="ai-slice ai-toolbar"></span>
              <span class="ai-slice ai-panel"></span>
              <video class="ai-demo" preload="none" playsinline muted disablepictureinpicture></video>
              <span class="ai-part ai-controls"></span>
              <span class="ai-part ai-workspace">01 &nbsp; Workspace</span>
            </span>
            <span class="ai-combine"><svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path d="M5 2 18 10 5 18Z"/></svg><span>Play demo</span><time></time></span>
          </button>
          <div class="ai-transport" hidden>
            <button type="button" class="ai-play" aria-label="Pause demo">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path/></svg>
            </button>
            <div class="ai-track">
              <div class="ai-position"><span></span><time></time></div>
              <div class="ai-meter"><i></i><input type="range" aria-label="Demo position" min="0" max="100" value="0" step=".01"></div>
            </div>
            <button type="button" class="ai-full" aria-label="Full screen">
              ${icon("M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5")}
            </button>
          </div>
        </div>
        <div class="ai-choices" role="group" aria-label="Choose a project">
          ${aiWorks.map((work, i) => `<button type="button" data-ai-work="${i}">
            <img loading="lazy" alt="" src="ai-works/media/${work.id}.webp?v=${aiWorksVersion}" width="640" height="${i ? 416 : 360}">
            <span><small>0${i + 1}</small>${work.name}</span>
          </button>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function renderContactBarcode() {
  // Code 39 for the printed reference SW202605.
  const bars = { '*': 0x094, S: 0x046, W: 0x1c0, 0: 0x034, 2: 0x061, 6: 0x070, 5: 0x130 };
  let x = 0, path = '';
  for (const c of '*SW202605*') {
    for (let i = 8; i >= 0; i--) {
      const width = bars[c] & (1 << i) ? 3 : 1;
      if (i % 2 === 0) path += `M${x} 0h${width}v22h-${width}z`;
      x += width;
    }
    x++;
  }
  return `<svg class="profile__barcode" aria-hidden="true" viewBox="0 0 ${x - 1} 22" preserveAspectRatio="none"><path fill="currentColor" d="${path}"/></svg>`;
}

function renderProfile() {
  const email = escapeHtml(data.owner.email);
  return `<footer class="profile" id="contact" tabindex="-1" aria-labelledby="contact-title">
    <div class="profile__head">
      <span>05 / CONTACT</span>
      <p>Have a project, role or strange idea in mind?</p>
    </div>
    <div class="profile__printer">
      <div class="profile__tray">
        <div class="profile__feed">
          <div class="profile__paper">
            <div class="profile__mast"><b>SHAY WEI</b><span>№ 2026–05</span></div>
            <div class="profile__cut" aria-hidden="true"></div>
            <div class="profile__print">
              <h2 id="contact-title"><a href="mailto:${email}" aria-label="Let’s talk by email"><span>LET’S</span> <span>TALK</span></a></h2>
              <svg class="profile__stamp" aria-hidden="true" viewBox="0 0 120 120" fill="none" stroke="currentColor">
                <circle cx="60" cy="60" r="57" stroke-width="3"/>
                <circle cx="60" cy="60" r="40" stroke-width="1.5"/>
                <path d="M60 12a48 48 0 0 1 0 96a48 48 0 0 1 0-96" id="contact-stamp-ring" stroke="none"/>
                <text fill="currentColor" stroke="none" font-family="monospace" font-size="12" font-weight="bold" letter-spacing="1" dy="4"><textPath href="#contact-stamp-ring" textLength="301">SHAY WEI ★ SHAY WEI ★ SHAY WEI ★ </textPath></text>
                <path stroke-width="7" d="M40 80 79 41M43 41H79V77"/>
              </svg>
            </div>
            <div class="profile__item"><span>AVAILABLE FOR</span><span>QTY</span></div>
            <div class="profile__roles"><span>Product Design</span><span>Motion &amp; Video</span><span>Creative AI</span></div>
            <div class="profile__actions">
              <a href="mailto:${email}"><span data-email>${email}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21 21 3M4 3h17v17"/></svg></a>
              <button type="button" data-copy-email>
                <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="6" width="12" height="12" rx="1"/><path d="M6 3V2H18V14H17"/></svg>
                <span aria-live="polite">Copy email</span>
              </button>
            </div>
            ${renderContactBarcode()}
          </div>
        </div>
      </div>
    </div>
    <div class="profile__bottom"><span>SHAY WEI © 2026</span><a href="#/" data-back-top>BACK TO TOP <span aria-hidden="true">↑</span></a></div>
  </footer>`;
}

function setupContact() {
  // A fallback font can make LET’S wider than the receipt's print area.
  const title = outlet.querySelector('#contact-title');
  const link = title.querySelector('a');
  const fit = new ResizeObserver(() => {
    const width = link.offsetWidth;
    link.style.transform = width > title.clientWidth ? `scale(${title.clientWidth / width})` : '';
  });
  fit.observe(title);
  fit.observe(link);
  observers.push(fit);

  const button = outlet.querySelector('[data-copy-email]');
  const label = button.querySelector('span');
  const email = outlet.querySelector('[data-email]');
  let reset;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent);
      label.textContent = 'Copied!';
    } catch {
      // Keep manual copy available on insecure hosts or when permission is denied.
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Copy manually';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { label.textContent = 'Copy email'; }, 2200);
  });
}

function renderPortraitBackdrop() {
  // The name straddles the portrait. Keep the two halves independent of the falling artwork.
  return `<div class="about__print" aria-hidden="true">
    <svg class="about__terrain" viewBox="0 0 1440 950" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
      <defs>
        <path id="about-coast" d="M-552-175C-479-288-375-261-328-363S-207-437-121-418C-51-399-45-498 63-452S117-324 226-303S292-130 416-92S506 80 436 147S280 163 258 269S121 444 9 407S-122 306-195 387S-393 384-405 274S-516 163-491 87S-649-26-552-175Z" vector-effect="non-scaling-stroke"/>
      </defs>
      ${[[25,785], [1490,153]].map(([x,y]) => `<g transform="translate(${x} ${y})">${Array.from({length:16},(_,i)=>`<use href="#about-coast" transform="rotate(${i * 3}) scale(${.14 + .106 * i})"/>`).join('')}</g>`).join('')}
    </svg>
    <div class="about__axis"></div>
    <svg class="about__register" viewBox="-400 -400 800 800" fill="none" stroke="currentColor">
      <circle r="381"/><circle r="369" stroke-dasharray="1 5.44" stroke-width="8"/>
      <circle r="366" stroke-dasharray="1 46.91" stroke-width="16"/>
      <path d="M0-400v800M-400 0h800" opacity=".5"/>
      <g stroke-width="2"><path d="M-8-381H8M0-389v16M-8 381H8M0 373v16"/></g>
    </svg>
    <div class="about__name">
      <svg class="about__shay" viewBox="0 0 392 100" preserveAspectRatio="none">
        <path d="M89 32H58C57 25 52 22 43 22C36 22 32 24 32 28C32 32 37 34 52 37C78 42 91 49 91 68C91 88 74 100 46 100C15 100 1 88 0 66H32C33 74 39 77 48 77C56 77 60 75 60 71C60 66 54 64 38 61C15 56 2 49 2 31C2 12 18 0 45 0C71 0 87 11 89 32Z"/>
        <path d="M96 2H128V36H158V2H190V98H158V62H128V98H96Z"/>
        <path fill-rule="evenodd" d="M193 98L228 2H268L304 98H270L265 82H231L226 98ZM237 60H259L248 25Z"/>
        <path d="M284 2H320L338 36L356 2H392L354 62V98H322V62Z"/>
      </svg>
      <svg class="about__wei" viewBox="0 0 300 100" preserveAspectRatio="none">
        <path d="M0 2H36L50 60L65 2H98L113 60L127 2H163L135 98H95L81 45L68 98H28Z"/>
        <path d="M168 2H257V26H202V38H252V61H202V74H258V98H168Z"/>
        <path d="M265 2H300V98H265Z"/>
      </svg>
    </div>
  </div>`;
}

function renderAboutStrap() {
  // The still and the live portrait share this ribbon, with the D-ring as its local origin.
  return `<svg class="about__strap" width="1" height="1" aria-hidden="true">
    <defs>
      <linearGradient id="about-fade" gradientUnits="userSpaceOnUse" x1="0" y1="-201" x2="0" y2="-151">
        <stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/>
      </linearGradient>
      <mask id="about-edge" maskUnits="userSpaceOnUse" x="-750" y="-310" width="1500" height="920">
        <rect x="-750" y="-310" width="1500" height="920" fill="url(#about-fade)"/>
      </mask>
    </defs>
    <g mask="url(#about-edge)">
      ${['left','right'].map((side,i)=>`<g class="about__weave about__weave--${side}">
        <path id="about-${side}" d="${i ? 'M6 -18L206 -306' : 'M-206 -306L-6 -18'}"/>
        <use href="#about-${side}"/>
        <text dy=".34em"><textPath href="#about-${side}" startOffset="${i?'12%':'88%'}" text-anchor="${i?'start':'end'}">${i?'❯❯  SHAY WEI':'SHAY WEI  ❯❯'}</textPath></text>
      </g>`).join('')}
      <g class="about__clasp"><g class="about__loop"><rect x="-26" y="-24" width="52" height="25" rx="3" fill="#171719"/>
        <path d="M-22 -20H22L-22 -4H22L-22 -20Z" stroke="#7b7b7c" fill="none" stroke-dasharray="2 2"/>
      </g></g>
    </g>
  </svg>`;
}

function renderAbout() {
  return `<section class="about" id="about" aria-labelledby="about-title">
    ${renderPortraitBackdrop()}
    <div class="about__heading"><span>04 / THE PERSON</span><h2 id="about-title">ABOUT ME</h2></div>
    <div class="about__scene" data-about-scene data-entrance="waiting" aria-label="Interactive hanging portrait of Shay Wei">
      <div class="about__drop-window"><div class="about__carrier">
        <div class="about__live"></div>
        <div class="about__preview" aria-hidden="true"><div class="about__swing"><picture>
          <source media="(max-width: 767px)" srcset="assets/about/badge-mobile.webp" width="168" height="510">
          <img src="assets/about/badge-desktop.webp" width="467" height="1009" loading="lazy" fetchpriority="high" alt="">
        </picture>${renderAboutStrap()}</div></div>
      </div></div>
    </div>
    <div class="about__copy"><h3>SHAY WEI</h3><p>A multidisciplinary designer working across interfaces, motion, video and creative AI.</p><p>I bring ideas to life through clear interactions, thoughtful visuals and a curiosity for what comes next.</p></div>
    <div class="about__disciplines">PRODUCT DESIGN / MOTION / CREATIVE AI</div>
  </section>`;
}

function dropAboutBadge(artwork, preview) {
  const {width, height, right} = preview.getBoundingClientRect();
  const sideRoom = Math.max(0, document.documentElement.clientWidth - right - 12);
  const releaseOffset = Math.min(.56 * width, sideRoom);
  const fallMs = 445 * Math.sqrt(height / 805);
  const swingLength = 1.8; // In units of the fall time, so both portrait crops have the same rhythm.
  const frames = [];
  function addPose(time, side, angle, lift) {
    frames.push({
      offset: time / (1 + swingLength),
      transform: `translateX(${side}px) rotate(${angle}deg) translateY(${-height * lift}px)`
    });
  }

  // Release to the right with slack. The sideways offset runs out before the
  // catch, so the visible strap then turns about its fixed upper attachment.
  const releaseAngle = -13;
  const catchAngle = -2;
  const initialTurn = -5;
  const turn = catchAngle - releaseAngle - initialTurn;
  for (let sample = 0; sample <= 30; sample++) {
    const t = sample / 30;
    const lift = 1.03 * (1 - t * (.27 + .73 * t));
    const slack = Math.max(0, (lift - .19) / .84);
    addPose(t, releaseOffset * slack ** 1.4, releaseAngle + initialTurn * t + turn * t ** 4, lift);
  }

  // At full extension the cord takes the downward load. Carry the incoming
  // angular velocity across the catch, through centre and into a damped return.
  const catchSpeed = initialTurn + 4 * turn;
  const damping = 2.25;
  const frequency = 4.4;
  const amplitude = (catchSpeed + damping * catchAngle) / frequency;
  for (let sample = 1; sample <= 45; sample++) {
    const progress = sample / 45;
    const t = progress * swingLength;
    const angle = Math.exp(-damping * t) * (catchAngle * Math.cos(frequency * t) + amplitude * Math.sin(frequency * t));
    addPose(1 + t, 0, angle * (1 - progress ** 2) ** 2, 0);
  }
  Object.assign(frames[0], {opacity: 0, filter: 'blur(7px)'});
  Object.assign(frames[6], {opacity: 1, filter: 'blur(2px)'});
  frames[14].filter = 'blur(0px)';
  return artwork.animate(frames, {duration: fallMs * (1 + swingLength), fill: 'backwards'});
}

// Only preloads look past the clipped scroll viewport. Reveals still use the visible window.
function preloadOnApproach(target, rootMargin, load) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let observer, cancelled = false;
  const cancel = () => {
    cancelled = true;
    observer?.disconnect();
    motion.removeEventListener("change", observe);
  };
  const observe = () => {
    if (cancelled || !target.isConnected) return;
    observer?.disconnect();
    const root = window.portfolioScroll?.transformed ? target.closest(".portfolio-scroll-viewport") : null;
    observer = new IntersectionObserver(entries => {
      if (cancelled || !entries.some(entry => entry.isIntersecting)) return;
      cancel();
      load();
    }, {root, rootMargin});
    observer.observe(target);
  };
  // The router mounts the scroll wrapper after binding the home sections.
  queueMicrotask(observe);
  motion.addEventListener("change", observe);
  return cancel;
}

function setupAbout(eager = false) {
  const section = document.getElementById('about');
  const host = section?.querySelector('.about__live');
  if (!host) return;
  let disposed = false;
  let unmount = () => {};
  let started = false;
  const stage = section.querySelector('[data-about-scene]');
  const carrier = stage.querySelector('.about__carrier');
  const title = section.querySelector('#about-title');
  const preview = stage.querySelector('.about__preview');
  const image = preview.querySelector('img');
  let sectionInView = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = matchMedia('(max-width: 767px)');
  let arrival;
  const setEntrance = value => {
    stage.dataset.entrance = value;
    host.dispatchEvent(new Event('portrait-entrance'));
  };
  const clearDrop = () => {
    arrival?.cancel();
    arrival = null;
  };
  const finishEntrance = () => {
    clearDrop();
    setEntrance('done');
  };
  // The two portrait crops put the clasp at different heights.
  const finishOnLayoutChange = () => { if (arrival) finishEntrance(); };
  const enter = () => {
    if (motion.matches) {
      if (stage.dataset.entrance !== 'done') finishEntrance();
      return;
    }
    if (!sectionInView || document.hidden || stage.dataset.entrance !== 'waiting') return;
    // Match the reference composition, using the heading the visitor can see.
    const bounds = title.getBoundingClientRect();
    if (bounds.top + bounds.height / 2 > innerHeight * .76 || section.getBoundingClientRect().bottom <= 0) return;
    const live = !!host.querySelector('canvas[data-portrait-ready]');
    const photoReady = image.complete && image.naturalWidth > 0;
    if (!photoReady && !live) return;
    const artwork = photoReady ? preview.querySelector('.about__swing') : carrier;
    arrival = dropAboutBadge(artwork, preview);
    setEntrance(photoReady ? 'preview' : 'arriving');
    arrival.finished.then(() => {
      if (!disposed && arrival) finishEntrance();
    }, () => {});
  };
  // Anchor navigation can move the section again before an observer entry arrives.
  const entrance = new IntersectionObserver(entries => {
    sectionInView = entries[entries.length - 1].isIntersecting;
    if (sectionInView) enter();
  });
  entrance.observe(section);
  window.addEventListener('portfolio-scroll', enter);
  window.addEventListener('scroll', enter, {passive: true});
  window.addEventListener('resize', enter);
  image.addEventListener('load', enter);
  host.addEventListener('portrait-ready', enter);
  motion.addEventListener('change', enter);
  mobileLayout.addEventListener('change', finishOnLayoutChange);
  document.addEventListener('visibilitychange', enter);
  enter();
  const load = async () => {
    if (disposed || started) return;
    started = true;
    cancelPreload();
    image.loading = 'eager';
    try {
      const scene = await import('./assets/about/entry.js?v=20261216-strap2');
      if (!disposed) unmount = scene.mount(host);
    } catch (error) {
      console.error('Unable to load About portrait:', error);
    }
  };
  const cancelPreload = preloadOnApproach(section, '2000px 0px', load);
  section.addEventListener('prepare-about', load, { once: true });
  if (eager) load();
  aboutCleanup = () => {
    disposed = true;
    cancelPreload();
    entrance.disconnect();
    window.removeEventListener('portfolio-scroll', enter);
    window.removeEventListener('scroll', enter);
    window.removeEventListener('resize', enter);
    clearDrop();
    image.removeEventListener('load', enter);
    host.removeEventListener('portrait-ready', enter);
    motion.removeEventListener('change', enter);
    mobileLayout.removeEventListener('change', finishOnLayoutChange);
    document.removeEventListener('visibilitychange', enter);
    section.removeEventListener('prepare-about', load);
    unmount();
  };
}

function renderHome() {
  return `<div class="site-color-field" data-site-color-field aria-hidden="true">
    <span class="site-color-field__tone site-color-field__tone--poster"></span>
    <span class="site-color-field__tone site-color-field__tone--teal"></span>
    <span class="site-color-field__tone site-color-field__tone--silver"></span>
    <span class="site-color-field__tone site-color-field__tone--orange"></span>
  </div>
  <div class="uiux-world">${renderOpening()}${renderIntro()}${renderDesign()}</div>${renderPosterVideo()}${renderAI()}${renderAbout()}${renderProfile()}`;
}

function renderCaseInfoCard(project) {
  const items = [
    ["YEAR", project.caseMeta.year],
    ["DISCIPLINE", project.caseMeta.discipline],
    ["MY ROLE", project.caseMeta.role],
    ["FORMAT", project.caseMeta.format],
  ];
  return `<section class="case-card case-card--info" data-case-card>
    <h2>PROJECT INFO</h2>
    <dl>${items.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
  </section>`;
}

function renderCaseOverviewCard(project) {
  const items = [["CONTEXT", "context"], ["CHALLENGE", "challenge"], ["MY ROLE", "role"], ["OUTCOME", "outcome"]];
  return `<section class="case-card case-card--overview" data-case-card>
    <h2>CASE OVERVIEW</h2>
    <div>${items.map(([label, key]) => `<article><span>${label}</span><p>${escapeHtml(project.overview[key])}</p></article>`).join("")}</div>
  </section>`;
}

function renderCaseProcessCard(project) {
  return `<nav class="case-card case-card--process" data-case-card aria-label="Case study process">
    <h2>PROCESS INDEX</h2>
    <div>${project.process.map((step, index) => `<a href="#case-${escapeHtml(step.id)}" data-case-process-link="${index}" data-case-target="${escapeHtml(step.id)}"><b>${String(index + 1).padStart(2, "0")}</b><span>${escapeHtml(step.label)}</span></a>`).join("")}</div>
  </nav>`;
}

function renderCaseCardNav(project) {
  const panelId = `case-card-panel-${escapeHtml(project.id)}`;
  return `<section class="case-card-nav" data-case-card-nav data-case-card-open="false" data-case-project="${escapeHtml(project.id)}">
    <header class="case-card-nav__bar">
      <span>CASE INDEX</span><strong>${escapeHtml(project.title)}</strong><span>${escapeHtml(project.caseMeta.year)}</span>
      <button type="button" data-case-card-toggle aria-expanded="false" aria-controls="${panelId}" aria-label="Open case index"><span aria-hidden="true">+</span></button>
    </header>
    <div class="case-card-nav__viewport" id="${panelId}" data-case-card-panel role="region" aria-label="Case index" hidden inert>
      <div class="case-card-nav__grid" data-case-card-grid>${renderCaseInfoCard(project)}${renderCaseOverviewCard(project)}${renderCaseProcessCard(project)}</div>
    </div>
  </section>`;
}

function setupCaseCardNav() {
  caseCardNavCleanup();
  const root = document.querySelector("[data-case-card-nav]");
  const toggle = root?.querySelector("[data-case-card-toggle]");
  const panel = root?.querySelector("[data-case-card-panel]");
  if (!root || !toggle || !panel) return;

  const measure = () => root.style.setProperty("--case-card-panel-height", `${panel.scrollHeight}px`);
  let disposed = false;
  let pendingClose = null;
  let cancelScrollWait = () => {};
  const cancelPendingClose = () => {
    pendingClose?.cancel();
    pendingClose = null;
  };
  const parseTime = (value) => {
    const time = value.trim();
    const parsed = Number.parseFloat(time);
    if (!Number.isFinite(parsed)) return 0;
    return time.endsWith("ms") ? parsed : parsed * 1000;
  };
  const maxHeightTransitionMs = () => {
    const styles = getComputedStyle(panel);
    const properties = styles.transitionProperty.split(",").map((value) => value.trim());
    const durations = styles.transitionDuration.split(",").map(parseTime);
    const delays = styles.transitionDelay.split(",").map(parseTime);
    const index = properties.findIndex((property) => property === "max-height" || property === "all");
    if (index < 0 || !durations.length || !delays.length) return 0;
    return Math.max(0, durations[index % durations.length] + delays[index % delays.length]);
  };
  const waitForClose = (transitionMs, restoreFocus) => new Promise((resolve) => {
    let settled = false;
    let timer = null;
    const startedAt = performance.now();
    const onTransitionEnd = (event) => {
      if (event.target !== panel || event.propertyName !== "max-height") return;
      const remaining = transitionMs - (performance.now() - startedAt);
      if (remaining <= 0) finish(true);
      else {
        if (timer !== null) clearTimeout(timer);
        timer = setTimeout(() => finish(true), remaining);
      }
    };
    const finish = (completed) => {
      if (settled) return;
      settled = true;
      if (timer !== null) clearTimeout(timer);
      panel.removeEventListener("transitionend", onTransitionEnd);
      if (pendingClose?.finish === finish) pendingClose = null;
      if (completed && !disposed && root.dataset.caseCardOpen === "false") {
        panel.hidden = true;
        if (restoreFocus) toggle.focus({ preventScroll: true });
      }
      resolve(completed);
    };
    panel.addEventListener("transitionend", onTransitionEnd);
    timer = setTimeout(() => finish(true), transitionMs + 60);
    pendingClose = { cancel: () => finish(false), finish };
  });
  const setOpen = (open, restoreFocus = false) => {
    cancelPendingClose();
    cancelScrollWait();
    if (open) {
      panel.inert = false;
      panel.hidden = false;
    } else panel.inert = true;
    measure();
    root.dataset.caseCardOpen = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", `${open ? "Close" : "Open"} case index`);
    const icon = toggle.querySelector("span");
    if (icon) icon.textContent = open ? "×" : "+";
    if (open) return Promise.resolve(true);
    const transitionMs = maxHeightTransitionMs();
    if (panel.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches || transitionMs === 0) {
      panel.hidden = true;
      if (restoreFocus) toggle.focus({ preventScroll: true });
      return Promise.resolve(true);
    }
    return waitForClose(transitionMs, restoreFocus);
  };
  const waitForScrollEnd = (reducedMotion) => new Promise((resolve) => {
    let settled = false;
    let debounceTimer = null;
    let fallbackTimer = null;
    const supportsScrollEnd = "onscrollend" in window;
    const cleanup = () => {
      if (debounceTimer !== null) clearTimeout(debounceTimer);
      if (fallbackTimer !== null) clearTimeout(fallbackTimer);
      removeEventListener("portfolio-scroll", onScroll);
      if (supportsScrollEnd) removeEventListener("scrollend", onScrollEnd);
    };
    const settle = (completed, stopNativeScroll = false) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (stopNativeScroll) {
        const left = scrollX;
        const top = pageScrollY();
        try {
          scrollTo({ left, top, behavior: "instant" });
        } catch {
          scrollTo({ left, top, behavior: "auto" });
        }
      }
      if (cancelScrollWait === cancel) cancelScrollWait = () => {};
      resolve(completed);
    };
    const finish = (completed) => settle(completed);
    const scheduleDebouncedFinish = () => {
      if (debounceTimer !== null) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => finish(true), 160);
    };
    const onScroll = () => scheduleDebouncedFinish();
    const onScrollEnd = () => finish(true);
    const cancel = () => settle(false, true);
    cancelScrollWait = cancel;
    if (reducedMotion) {
      debounceTimer = setTimeout(() => finish(true), 32);
      fallbackTimer = setTimeout(() => finish(true), 100);
      return;
    }
    addEventListener("portfolio-scroll", onScroll, { passive: true });
    if (supportsScrollEnd) addEventListener("scrollend", onScrollEnd);
    scheduleDebouncedFinish();
    fallbackTimer = setTimeout(() => finish(true), 2400);
  });
  const onToggle = () => setOpen(root.dataset.caseCardOpen !== "true");
  const onKeyDown = (event) => {
    if (event.key === "Escape" && root.dataset.caseCardOpen === "true") setOpen(false, true);
  };
  const onProcessClick = async (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[data-case-process-link]") : null;
    if (!link || !root.contains(link)) return;
    const target = link.dataset.caseTarget;
    const caseStudy = root.closest("[data-case-study]");
    const chapter = target ? document.getElementById(`case-${target}`) : null;
    const heading = chapter?.querySelector(".case-chapter__header h2");
    if (!target || link.getAttribute("href") !== `#case-${target}` || !caseStudy || !chapter || !caseStudy.contains(chapter) || !chapter.matches("[data-case-chapter]") || !heading) return;
    event.preventDefault();
    const closed = await setOpen(false);
    if (!closed || disposed || !root.isConnected || root.dataset.caseCardOpen !== "false") return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.tabIndex = -1;
    chapter.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    const scrollCompleted = await waitForScrollEnd(reducedMotion);
    if (!scrollCompleted || disposed || !heading.isConnected || root.dataset.caseCardOpen !== "false") return;
    heading.focus({ preventScroll: true });
  };

  toggle.addEventListener("click", onToggle);
  document.addEventListener("keydown", onKeyDown);
  root.addEventListener("click", onProcessClick);
  addEventListener("resize", measure);
  setOpen(false);

  caseCardNavCleanup = () => {
    disposed = true;
    cancelPendingClose();
    cancelScrollWait();
    toggle.removeEventListener("click", onToggle);
    document.removeEventListener("keydown", onKeyDown);
    root.removeEventListener("click", onProcessClick);
    removeEventListener("resize", measure);
    caseCardNavCleanup = () => {};
  };
}

function renderCaseMedia(chapter, project) {
  return `<div class="case-chapter__media">
    ${(chapter.media || []).map((item) => {
      const source = typeof item === "string" ? item : item.src;
      const alt = typeof item === "string" ? `${project.title} process image` : item.alt;
      return `<figure><img src="${escapeHtml(source)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(chapter.caption || "")}</figcaption></figure>`;
    }).join("")}
  </div>`;
}

function renderCaseChapter(chapter, project) {
  return `<section class="case-chapter case-chapter--${escapeHtml(chapter.type)} reveal" id="case-${escapeHtml(chapter.id)}" data-case-chapter>
    <header class="case-chapter__header"><span>${escapeHtml(chapter.eyebrow)}</span><h2>${escapeHtml(chapter.title)}</h2></header>
    <div class="case-chapter__copy">${(chapter.body || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
    ${renderCaseMedia(chapter, project)}
  </section>`;
}

function renderCaseReflection(project) {
  return `<section class="case-reflection" id="case-reflection" data-case-reflection>
    <div class="case-reflection__title"><span>FINAL / REFLECTION</span><h2>WHAT THE WORK<br>CHANGED</h2></div>
    <div class="case-reflection__block"><span>WHAT I LEARNED</span><p>${escapeHtml(project.reflection.learned)}</p></div>
    <div class="case-reflection__block"><span>WHAT I WOULD CHANGE</span><p>${escapeHtml(project.reflection.change)}</p></div>
  </section>`;
}

function renderCasePrototype(project) {
  const prototype = project.prototype;
  if (!prototype?.embedUrl) return "";
  return `<section class="case-prototype" aria-labelledby="case-prototype-title">
    <header class="case-prototype__header">
      <span>00 / INTERACTIVE PROTOTYPE</span>
      <h2 id="case-prototype-title">TRY THE<br>EXPERIENCE</h2>
      <p>Navigate the working ${escapeHtml(prototype.provider || "prototype")} flow directly inside the case study.</p>
      ${prototype.viewUrl ? `<a href="${escapeHtml(prototype.viewUrl)}" target="_blank" rel="noreferrer">OPEN FULL PROTOTYPE &#8599;</a>` : ""}
    </header>
    <div class="case-prototype__viewport">
      <iframe src="${escapeHtml(prototype.embedUrl)}" title="${escapeHtml(prototype.title || `${project.title} interactive prototype`)}" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  </section>`;
}

function renderCaseSource(project) {
  const sourceUrl = project.caseMeta.sourceUrl || project.caseMeta.deckUrl;
  if (!sourceUrl) return "";
  const sourceLabel = project.caseMeta.sourceLabel || "PROCESS ARCHIVE / PDF";
  const linkLabel = project.caseMeta.sourceLinkLabel || "VIEW ORIGINAL PROCESS DECK";
  return `<div class="case-study__source"><span>${escapeHtml(sourceLabel)}</span><a href="${escapeHtml(sourceUrl)}" data-case-source target="_blank" rel="noreferrer">${escapeHtml(linkLabel)} &#8599;</a></div>`;
}

function setupCaseStudyNav() {
  caseStudyNavCleanup();
  const caseStudy = outlet.querySelector('.case-study');
  const caseNav = caseStudy?.querySelector('.case-study__nav');
  if (!caseNav) return;
  let top = 0, limit = 0;
  const update = () => {
    const transformed = window.portfolioScroll?.transformed;
    // Native sticky cannot track the visual offset of a transformed scroll shell.
    caseNav.style.position = transformed ? 'relative' : 'sticky';
    caseNav.style.transform = transformed ? `translate3d(0,${Math.min(limit, Math.max(0, pageScrollY() - top))}px,0)` : '';
  };
  const measure = () => {
    top = caseStudy.getBoundingClientRect().top + pageScrollY();
    limit = Math.max(0, caseStudy.offsetHeight - caseNav.offsetHeight);
    update();
  };
  const observer = new ResizeObserver(measure);
  observer.observe(caseStudy);
  observer.observe(caseNav);
  addEventListener('portfolio-scroll', update);
  addEventListener('resize', measure);
  measure();
  caseStudyNavCleanup = () => {
    observer.disconnect();
    removeEventListener('portfolio-scroll', update);
    removeEventListener('resize', measure);
    caseNav.style.removeProperty('position');
    caseNav.style.removeProperty('transform');
    caseStudyNavCleanup = () => {};
  };
}

function renderCase(projectId) {
  const project = projectById(projectId);
  if (!project || project.routeType !== "case") {
    outlet.innerHTML = `<section class="not-found"><p>404 / PROJECT NOT FOUND</p><a href="#/">RETURN HOME</a></section>`;
    return;
  }
  if (project.subdiscipline === "uiux") {
    document.body.classList.add("is-project-case");
    const isFlowCase = projectId === "amf";
    const caseAttribute = isFlowCase ? " data-flow-case" : projectId === "021f22c7" ? " data-workout-case" : "";
    const frameTitle = isFlowCase ? "Apple F.L.O.W. — Interactive case study" : `${project.title} — Project case study`;
    let frameSrc = project.casePage;
    if (isFlowCase) {
      const url = new URL(frameSrc, document.baseURI);
      const finish = new URLSearchParams(location.search).get("hand");
      if (finish === "white" || finish === "black") url.searchParams.set("hand", finish);
      if (["127.0.0.1", "localhost", "[::1]"].includes(location.hostname)) {
        url.searchParams.set("preview", Date.now().toString(36));
      }
      frameSrc = url.href;
    }
    outlet.innerHTML = `<article class="project-case"${caseAttribute}><iframe src="${escapeHtml(frameSrc)}" title="${escapeHtml(frameTitle)}" allow="${isFlowCase ? "autoplay; fullscreen; picture-in-picture" : "autoplay"}" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="project-case__back" href="#/" data-case-back>← ALL WORK</a></article>`;
    window.scrollTo(0, 0);
    return;
  }
  const nextProject = projectById(project.nextProjectId);
  const heroMedia = project.chapters.flatMap((chapter) => chapter.media || [])[0];
  const heroSource = typeof heroMedia === "string" ? heroMedia : heroMedia?.src;
  outlet.innerHTML = `<article class="case-study case-study--editorial${project.prototype ? " case-study--has-prototype" : ""}" data-case-study>
    <nav class="case-study__nav"><a href="#/" data-case-back>← ALL WORK</a><span>${escapeHtml(project.title)} / ${escapeHtml(project.caseMeta.year)}</span></nav>
    <header class="case-study__hero" data-case-hero>
      <div class="case-study__hero-meta"><span>${escapeHtml(project.caseMeta.discipline)}</span><span>${escapeHtml(project.caseMeta.format)}</span></div>
      <h1>${escapeHtml(project.title)}</h1>
      <p>${escapeHtml(project.subtitle)}</p>
      ${!project.prototype && heroSource ? `<figure><img src="${escapeHtml(heroSource)}" alt="${escapeHtml(project.title)} process overview" decoding="async"><figcaption>${escapeHtml(project.caseMeta.role)}</figcaption></figure>` : ""}
    </header>
    ${renderCasePrototype(project)}
    ${renderCaseCardNav(project)}
    <div class="case-study__body">${project.chapters.map((chapter) => renderCaseChapter(chapter, project)).join("")}</div>
    ${renderCaseReflection(project)}
    ${renderCaseSource(project)}
    <a class="case-study__next" data-case-next href="#/case/${escapeHtml(project.nextProjectId)}"><span>NEXT CASE / ${escapeHtml(nextProject?.caseMeta?.year || "")}</span><strong>${escapeHtml(nextProject?.title || "NEXT PROJECT")}</strong><b>↗</b></a>
  </article>`;
  window.scrollTo(0, 0);
  setupReveals();
  setupCaseCardNav();
  setupCaseStudyNav();
}

function galleryProjectsFor(project) {
  if (!project?.galleryGroup) return [project].filter(Boolean);
  return data.projects.filter((candidate) => candidate.galleryGroup === project.galleryGroup && candidate.routeType === "gallery");
}

function renderGallery(project, mediaIndex = 0, edit) {
  if (project.routeType === "video" && project.youtubeId) {
    const watch = youtubeWatchUrl(project.youtubeId);
    const player = edit?.src
      ? `<video src="${escapeHtml(edit.src)}" poster="${escapeHtml(edit.still || edit.cover)}" aria-label="${escapeHtml(edit.title)}" controls autoplay playsinline preload="metadata"></video>`
      : location.protocol === "file:"
      ? renderYoutubeFallback(project.youtubeId, project.title)
      : `<iframe src="${youtubeEmbedUrl(project.youtubeId, { autoplay: "1" })}" title="${escapeHtml(project.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    return `<div class="gallery__bar"><span>${escapeHtml(edit?.title || project.title)} / VIDEO</span><button type="button" data-gallery-close aria-label="Close video">CLOSE ×</button></div>
      <div class="gallery__viewport gallery__viewport--video">
        ${player}
      </div>
      <div class="gallery__controls gallery__controls--video">
        <p>${escapeHtml(edit?.style || project.subtitle)}</p>
        <a href="${watch}" target="_blank" rel="noreferrer">WATCH ON YOUTUBE ↗</a>
      </div>`;
  }
  const images = project.images.length ? project.images : [""];
  const current = Math.max(0, Math.min(mediaIndex, images.length - 1));
  const group = galleryProjectsFor(project);
  const groupIndex = group.findIndex((candidate) => candidate.id === project.id);
  const position = group.length > 1 ? `${groupIndex + 1} OF ${group.length}` : `${current + 1} OF ${images.length}`;
  return `<div class="gallery__bar"><span>${escapeHtml(project.title)} / ${position}</span><button type="button" data-gallery-close aria-label="Close gallery">CLOSE ×</button></div>
    <div class="gallery__viewport">
      ${images[current] ? `<img src="${escapeHtml(images[current])}" alt="${escapeHtml(project.title)} artwork">` : `<div class="media-placeholder">MEDIA UNAVAILABLE</div>`}
    </div>
    <div class="gallery__controls">
      <button type="button" data-gallery-prev aria-label="Previous image">← PREV</button>
      <p>${escapeHtml(project.subtitle)}</p>
      <button type="button" data-gallery-next aria-label="Next image">NEXT →</button>
    </div>`;
}

function openGallery(projectId, mediaIndex = 0, edit) {
  const project = projectById(projectId);
  if (!project || gallery.open) return;
  galleryTrigger = document.activeElement;
  if (edit && galleryTrigger?.tagName === "IFRAME") {
    galleryTrigger = galleryTrigger.contentDocument?.activeElement || galleryTrigger;
    while (galleryTrigger.shadowRoot?.activeElement) galleryTrigger = galleryTrigger.shadowRoot.activeElement;
  }
  gallery.dataset.projectId = projectId;
  gallery.dataset.mediaIndex = String(mediaIndex);
  gallery.innerHTML = renderGallery(project, mediaIndex, edit);
  gallery.hidden = false;
  document.body.classList.add("is-gallery-open");
  window.portfolioScroll?.stop();
  gallery.showModal();
  gallery.querySelector("[data-gallery-close]").focus({preventScroll:true});
}

function moveGallery(direction) {
  const project = projectById(gallery.dataset.projectId);
  if (!project || project.routeType === "video") return;
  const group = galleryProjectsFor(project);
  if (group.length > 1) {
    const currentProject = group.findIndex((candidate) => candidate.id === project.id);
    const nextProject = group[(currentProject + direction + group.length) % group.length];
    gallery.dataset.projectId = nextProject.id;
    gallery.dataset.mediaIndex = "0";
    gallery.innerHTML = renderGallery(nextProject, 0);
    gallery.querySelector("[data-gallery-close]").focus();
    return;
  }
  const count = project.images.length || 1;
  const next = (Number(gallery.dataset.mediaIndex) + direction + count) % count;
  gallery.dataset.mediaIndex = String(next);
  gallery.innerHTML = renderGallery(project, next);
  gallery.querySelector("[data-gallery-close]").focus();
}

function closeGallery(restoreFocus = true) {
  if (!gallery.open) return;
  gallery.close();
  gallery.hidden = true;
  gallery.innerHTML = "";
  document.body.classList.remove("is-gallery-open");
  window.portfolioScroll?.start();
  if (restoreFocus && galleryTrigger?.isConnected) galleryTrigger.focus({preventScroll: true});
  galleryTrigger = null;
}

const chapters = {
  intro: ["00", "INTRO"], design: ["01", "DESIGN"], motion: ["01A", "MOTION"],
  uiux: ["01B", "UI / UX"], poster: ["02", "VISUAL DESIGN"],
  ai: ["03", "AI WORKS"], about: ["04", "ABOUT ME"], contact: ["05", "CONTACT"],
};

function setActiveSection(id) {
  if (chapterTag.dataset.active === id) return;
  const [index, name] = chapters[id];
  chapterTag.querySelector("[data-chapter-index]").textContent = index;
  chapterTag.querySelector("[data-chapter-name]").textContent = name;
  chapterTag.dataset.active = id;
  const parent = id === "motion" || id === "uiux" ? "design" : id;
  for (const link of nav.querySelectorAll("a")) {
    link.classList.toggle("is-active", link.hash === "#" + parent);
    if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function setupReveals() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  observers.push(observer);
}

function animateLaterCopy(element) {
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return;
  const rect = element.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= innerHeight) return;
  if (!element.querySelector('.later-copy-word')) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) { fragment.append(document.createTextNode(word)); return; }
        const span = document.createElement('span');
        span.className = 'later-copy-word';
        span.textContent = word;
        fragment.append(span);
      });
      node.replaceWith(fragment);
    });
  }
  const headline = element.matches('h2,h3');
  element.querySelectorAll('.later-copy-word').forEach((word, i) => {
    word.getAnimations().forEach(animation => animation.cancel());
    word.animate(headline ? [
      { opacity: 0, transform: 'translateY(.65em) rotate(2deg)' },
      { opacity: 1, transform: 'translateY(0) rotate(0)' }
    ] : [
      { opacity: 0, transform: 'translateX(.35em)' },
      { opacity: 1, transform: 'translateX(0)' }
    ], { duration: headline ? 760 : 480, delay: Math.min(360, headline ? i * 90 : Math.floor(i / 4) * 45), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
  });
}

function setupLaterCopyMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = [...document.querySelectorAll('#about h2, #about .about__copy p')];
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateLaterCopy(entry.target);
    observer.unobserve(entry.target);
  }), { threshold: .25, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(target => observer.observe(target));
  observers.push({ disconnect() {
    observer.disconnect();
    targets.forEach(target => target.querySelectorAll('.later-copy-word').forEach(word => word.getAnimations().forEach(animation => animation.cancel())));
  } });
}

function setupTextReveals() {
  const titles = [...document.querySelectorAll("[data-text-reveal]")];
  if (!titles.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    titles.forEach((title) => title.classList.add("is-text-revealed", "is-text-reveal-complete"));
    return;
  }
  titles.forEach((title) => {
    const words = [...title.querySelectorAll(".text-reveal__word")];
    words.at(-1)?.addEventListener("animationend", () => {
      title.classList.add("is-text-reveal-complete");
    }, { once: true });
  });
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-text-revealed");
    observer.unobserve(entry.target);
  }), { rootMargin: "-4% 0px -28% 0px", threshold: 0.45 });
  titles.forEach((title) => observer.observe(title));
  observers.push(observer);
}

function revealSlideUpTitle(title) {
  if (!title || title.classList.contains("is-slide-up-visible")) return;
  const words = [...title.querySelectorAll(".slide-up-title__word")];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    title.classList.add("is-slide-up-visible", "is-slide-up-complete");
    return;
  }
  words.at(-1)?.addEventListener("animationend", () => {
    title.classList.add("is-slide-up-complete");
  }, { once: true });
  title.classList.add("is-slide-up-visible");
}

function setupSlideUpTitles() {
  const titles = [...document.querySelectorAll("[data-slide-up-title]")];
  if (!titles.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    titles.forEach(revealSlideUpTitle);
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    revealSlideUpTitle(entry.target);
    observer.unobserve(entry.target);
  }), { rootMargin: "-4% 0px -26% 0px", threshold: 0.5 });
  titles.forEach((title) => observer.observe(title));
  observers.push(observer);
}

function setupBadgeParallax() {
  badgeParallaxCleanup();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const scene = document.querySelector("[data-opening]");
  if (!scene) return;
  // The UI badge travels beyond its opening section. Observe its actual pose,
  // and pause all three marquee panels together without overriding hover.
  const loops = document.querySelectorAll(".opening__badge, .uiux-browse-marquee");
  let frame = 0;
  let rect = scene.getBoundingClientRect();
  let pointerX = 0;
  let pointerY = 0;
  const measure = () => { rect = scene.getBoundingClientRect(); };
  const render = () => {
    frame = 0;
    scene.style.setProperty("--pointer-x", String((pointerX - rect.left) / Math.max(1, rect.width) - 0.5));
    scene.style.setProperty("--pointer-y", String((pointerY - rect.top) / Math.max(1, rect.height) - 0.5));
  };
  const onPointerMove = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(render);
  };
  const onPointerEnter = () => measure();
  const root = window.portfolioScroll?.transformed ? scene.closest(".portfolio-scroll-viewport") : null;
  const visibilityObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.toggleAttribute("data-loop-paused", !entry.isIntersecting);
  }, { root, rootMargin: "180px 0px" });
  scene.addEventListener("pointerenter", onPointerEnter, { passive: true });
  scene.addEventListener("pointermove", onPointerMove, { passive: true });
  addEventListener("resize", measure, { passive: true });
  loops.forEach(element => visibilityObserver.observe(element));
  badgeParallaxCleanup = () => {
    if (frame) cancelAnimationFrame(frame);
    visibilityObserver.disconnect();
    loops.forEach(element => element.removeAttribute("data-loop-paused"));
    scene.removeEventListener("pointerenter", onPointerEnter);
    scene.removeEventListener("pointermove", onPointerMove);
    removeEventListener("resize", measure);
    badgeParallaxCleanup = () => {};
  };
}

// Sample one continuous arc: no intermediate stop, and the same path in reverse.
function uxEntranceFrames(direction) {
  return Array.from({ length: 41 }, (_, i) => {
    const t = 1 - Math.pow(1 - i / 40, 3);
    return { offset: i / 40, transform: `translate3d(${direction * 105 * t}%, ${-64 * t * (1 - t)}%, 0) rotate(${direction * -18 * Math.sin(Math.PI * t)}deg) scale(${.86 + .14 * t})` };
  });
}
function setupBadgeJourney() {
  journeyCleanup();
  const source = document.querySelector(".opening__badge--ui");
  const waypoint = document.querySelector("[data-badge-waypoint]");
  const target = document.querySelector(".discipline-badge--ui");
  if (!source || !waypoint || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ux = source.querySelector('.ux-badge-pop');
  // The parked UX face uses its CSS pose so the blurred UI badge can paint as one layer.
  const uxAnimation = new Animation(new KeyframeEffect(ux, uxEntranceFrames(innerWidth <= 700 ? -1 : 1), {
    duration: 520, fill: 'both'
  }), document.timeline);
  let uxShown = false;
  uxAnimation.onfinish = () => {
    if (!uxShown && uxAnimation.currentTime === 0) uxAnimation.cancel();
  };
  let journeyScroll = null;
  let returning = false;
  let lastTick = 0;

  let geometry = null;
  let frame = 0;
  let lastRenderKey = "";
  const measure = () => {
    uxAnimation.effect.setKeyframes(uxEntranceFrames(innerWidth <= 700 ? -1 : 1));
    source.style.translate = "0px 0px";
    source.style.scale = "";
    source.style.rotate = "";
    const center = (element) => {
      const rect = element.getBoundingClientRect();
      return { x: rect.left + scrollX + rect.width / 2, y: rect.top + pageScrollY() + rect.height / 2 };
    };
    const from = center(source);
    const via = center(waypoint);
    const to = center(target);
    const start = Math.max(0, innerHeight * 0.08);
    const midpoint = Math.max(innerHeight, via.y - innerHeight * 0.5);
    geometry = {
      from,
      via,
      to,
      start,
      midpoint,
      end: Math.max(midpoint + 1, to.y - innerHeight * 0.72),
      uxTrigger: innerHeight * 0.12,
    };
    lastRenderKey = "";
    update();
  };
  // The smoother already emits from its render tick. A second frame here skips every other pose.
  const update = () => {
    if (!geometry) return;
    const scroll = pageScrollY();
    const now = performance.now();
    const clamp = (value) => Math.min(1, Math.max(0, value));
    const ease = (value) => value * value * (3 - 2 * value);
    // Scroll triggers the full UX animation; its progress is time-based.
    const trigger = geometry.end + geometry.uxTrigger;
    const show = scroll >= trigger - (uxShown ? innerHeight * 0.02 : 0);
    if (show && uxShown && lastRenderKey) {
      // The badge has landed. Don't rebuild its pose for the rest of the page.
      journeyScroll = scroll;
      lastTick = now;
      return;
    }
    if (show !== uxShown) {
      uxShown = show;
      uxAnimation.updatePlaybackRate(show ? 1 : -1);
      uxAnimation.play();
    }
    const dt = Math.min(32, lastTick ? now - lastTick : 16);
    lastTick = now;
    if (journeyScroll === null) journeyScroll = scroll;
    if (!show && uxAnimation.currentTime > 0) {
      // Keep the UI parent in place until UX has fully retracted.
      returning = true;
    } else if (returning && !show) {
      journeyScroll += (scroll - journeyScroll) * (1 - Math.exp(-dt / 70));
      if (Math.abs(scroll - journeyScroll) < 0.5) {
        journeyScroll = scroll;
        returning = false;
      }
    } else {
      returning = false;
      journeyScroll = scroll;
    }
    if (returning && !frame) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    }
    const firstRaw = clamp((journeyScroll - geometry.start) / Math.max(1, geometry.midpoint - geometry.start));
    const secondRaw = clamp((journeyScroll - geometry.midpoint) / Math.max(1, geometry.end - geometry.midpoint));
    const first = ease(firstRaw);
    const second = ease(secondRaw);
    const viaX = geometry.via.x - geometry.from.x;
    const viaY = geometry.via.y - geometry.from.y;
    const x = viaX * first + (geometry.to.x - geometry.via.x) * second;
    const y = viaY * first + (geometry.to.y - geometry.via.y) * second;
    const blur = (1 - first) * 8;
    const scale = 0.92 + first * 0.18 - second * 0.18;
    const front = firstRaw > 0.42;
    const landed = secondRaw > 0.985;
    // Blend the live floating pose into the journey, including when scrolling back.
    const departure = ease(clamp(firstRaw / 0.10));
    const floatWeight = landed ? ease(clamp((secondRaw - 0.985) / 0.015)) : 1 - departure;
    const traveling = departure === 1 && !landed;
    const translateValue = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
    const filterValue = blur <= 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`;
    const opacityValue = (0.42 + first * 0.58).toFixed(3);
    const scaleValue = scale.toFixed(4);
    const rotateValue = firstRaw > 0 ? `${((-6 + first * 4 + second * 2) * departure).toFixed(3)}deg` : "";
    const weightValue = floatWeight.toFixed(4);
    const renderKey = [translateValue, filterValue, opacityValue, scaleValue, rotateValue, weightValue, traveling, front, landed].join("|");
    if (renderKey === lastRenderKey) return;
    lastRenderKey = renderKey;
    source.style.translate = translateValue;
    source.style.filter = filterValue;
    source.style.opacity = opacityValue;
    source.style.scale = scaleValue;
    source.style.rotate = rotateValue;
    source.style.setProperty("--badge-float-weight", weightValue);
    source.classList.toggle("is-traveling", traveling);
    source.classList.toggle("is-in-focus", filterValue === "none");
    source.classList.toggle("is-front", front);
    source.classList.toggle("is-landed", landed);
  };

  addEventListener("portfolio-scroll", update, { passive: true });
  addEventListener("resize", measure);
  measure();
  journeyCleanup = () => {
    removeEventListener("portfolio-scroll", update);
    removeEventListener("resize", measure);
    uxAnimation.cancel();
    cancelAnimationFrame(frame);
  };
}


function setupMotionCarousel() {
  motionCarouselCleanup();
  const showcase = document.querySelector("[data-motion-showcase]");
  const works = data.motionWorks || [];
  if (!showcase || works.length < 2) {
    motionCarouselCleanup = () => {};
    return;
  }

  let index = Number(showcase.dataset.motionIndex) || 0;
  let touchStartX = null;

  const show = (nextIndex, focusTarget = "") => {
    const previous = helix.capture(nextIndex - index);
    motionPlaybackCleanup();
    index = (nextIndex + works.length) % works.length;
    showcase.dataset.motionIndex = String(index);
    showcase.innerHTML = renderMotionFeature(works[index], index);
    showcase.querySelector("[data-motion-feature]")?.classList.add("is-visible");
    requestAnimationFrame(() => requestAnimationFrame(() => revealSlideUpTitle(showcase.querySelector("[data-slide-up-title]"))));
    helix.project(previous);
    setupMotionPlayback();
    const target = focusTarget === "showcase" ? showcase : focusTarget ? showcase.querySelector(focusTarget) : null;
    target?.focus({ preventScroll: true });
  };

  const onClick = (event) => {
    if (event.target.closest("[data-motion-prev]")) return show(index - 1, "[data-motion-prev]");
    if (event.target.closest("[data-motion-next]")) return show(index + 1, "[data-motion-next]");
    const pick = event.target.closest("[data-motion-pick]");
    if (pick && Number(pick.dataset.motionPick) !== index) show(Number(pick.dataset.motionPick), '[data-motion-pick][aria-current]');
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1, "showcase");
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1, "showcase");
    }
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "touch" && event.target.closest("[data-motion-player]")) touchStartX = event.clientX;
  };

  const onPointerUp = (event) => {
    if (touchStartX === null || event.pointerType !== "touch") return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 50) return;
    show(index + (distance < 0 ? 1 : -1));
  };

  const onPointerCancel = () => { touchStartX = null; };

  showcase.addEventListener("click", onClick);
  showcase.addEventListener("keydown", onKeyDown);
  showcase.addEventListener("pointerdown", onPointerDown);
  showcase.addEventListener("pointerup", onPointerUp);
  showcase.addEventListener("pointercancel", onPointerCancel);

  motionCarouselCleanup = () => {
    showcase.removeEventListener("click", onClick);
    showcase.removeEventListener("keydown", onKeyDown);
    showcase.removeEventListener("pointerdown", onPointerDown);
    showcase.removeEventListener("pointerup", onPointerUp);
    showcase.removeEventListener("pointercancel", onPointerCancel);
    motionCarouselCleanup = () => {};
  };
}

function setupMotionPlayback() {
  motionPlaybackCleanup();
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const features = [...document.querySelectorAll("[data-motion-feature]")];
  const videos = features.map((feature) => feature.querySelector("[data-motion-video]")).filter(Boolean);
  const playBindings = [];
  const mediaBindings = [];

  if (!features.length) {
    motionPlaybackCleanup = () => {};
    return;
  }

  const setButtonState = (video) => {
    const button = video.closest("[data-motion-feature]")?.querySelector("[data-motion-play]");
    if (!button) return;
    const title = video.getAttribute("aria-label") || "motion video";
    const isPlaying = !video.paused;
    button.textContent = isPlaying ? "PAUSE" : "PLAY";
    button.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${title}`);
    button.setAttribute("aria-pressed", isPlaying ? "true" : "false");
  };

  const syncButtons = () => videos.forEach(setButtonState);
  const pauseOthers = (current) => videos.forEach((video) => {
    if (video !== current) video.pause();
  });
  const pauseYoutube = (iframe) => {
    if (!iframe) return;
    iframe.dataset.pauseRequested = 'true';
    if (iframe.dataset.youtubeReady === 'true') iframe.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "https://www.youtube.com");
  };
  // shortcut: use the embed handshake for pause only; use the Player API if adding controls.
  const onYoutubeReady = (event) => {
    if (event.origin !== 'https://www.youtube.com') return;
    let message;
    try { message = JSON.parse(event.data); } catch { return; }
    if (message?.event !== 'onReady') return;
    const iframe = features.map((feature) => feature.querySelector('[data-motion-youtube] iframe')).find((frame) => frame?.contentWindow === event.source);
    if (!iframe) return;
    iframe.dataset.youtubeReady = 'true';
    if (iframe.dataset.pauseRequested === 'true') pauseYoutube(iframe);
  };
  window.addEventListener('message', onYoutubeReady);
  const pauseAll = () => {
    videos.forEach((video) => video.pause());
    features.forEach((feature) => pauseYoutube(feature.querySelector("[data-motion-youtube] iframe")));
  };
  const onVisibilityChange = () => { if (document.hidden) pauseAll(); };
  document.addEventListener("visibilitychange", onVisibilityChange);
  const playVideo = (video) => {
    if (!video) return;
    pauseOthers(video);
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {}).finally(syncButtons);
    else syncButtons();
  };
  const ensureYoutubeIframe = (host) => {
    if (!host || host.querySelector("iframe") || host.querySelector("[data-youtube-fallback]")) return;
    const id = host.dataset.youtubeId;
    if (!id) return;
    if (location.protocol === "file:") {
      host.dataset.youtubeState = "fallback";
      host.innerHTML = renderYoutubeFallback(id, host.getAttribute("aria-label") || "motion project video");
      return;
    }
    const iframe = document.createElement("iframe");
    iframe.src = youtubeEmbedUrl(id, { mute: "1", autoplay: "1", enablejsapi: "1", origin: location.origin });
    iframe.title = "Motion project video";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    iframe.addEventListener('load', () => {
      delete iframe.dataset.youtubeReady;
      iframe.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), 'https://www.youtube.com');
    });
    host.dataset.youtubeState = "embedded";
    host.append(iframe);
  };

  for (const feature of features) {
    const poster = feature.querySelector(".poster-play");
    poster?.addEventListener("click", () => {
      const host = feature.querySelector("[data-motion-youtube]");
      ensureYoutubeIframe(host);
      poster.remove();
      host.querySelector("iframe, a")?.focus({preventScroll:true});
    }, {once:true});
  }

  let pausedByUser = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const feature = entry.target.closest("[data-motion-feature]");
      const video = feature.querySelector("[data-motion-video]");
      const youtube = feature.querySelector("[data-motion-youtube]");
      if (entry.isIntersecting && entry.intersectionRatio >= .5) {
        const iframe = youtube?.querySelector('iframe');
        if (iframe) delete iframe.dataset.pauseRequested;
      }
      else pauseYoutube(youtube?.querySelector("iframe"));
      if (!video) return;
      if (reduceMotion) {
        if (!entry.isIntersecting) video.pause();
      } else if (!pausedByUser && entry.isIntersecting && entry.intersectionRatio >= .5) playVideo(video);
      else video.pause();
    });
    syncButtons();
  }, { threshold: [0, .5] });

  features.forEach((feature) => {
    const target = reduceMotion && feature.querySelector("[data-motion-video]");
    observer.observe(target || feature);
  });
  observers.push(observer);

  videos.forEach((video) => {
    const sync = () => setButtonState(video);
    const stage = video.closest(".motion-feature__stage");
    const elapsed = stage.querySelector("[data-motion-elapsed]");
    const head = stage.querySelector("[data-motion-head]");
    let sweep;
    const updateTime = () => {
      if (!Number.isFinite(video.duration) || !video.duration) return;
      const t = video.currentTime;
      const label = reelNumber(Math.floor(t / 60)) + ":" + reelNumber(Math.floor(t % 60));
      if (elapsed.textContent !== label) elapsed.textContent = label;
      if (reduceMotion) {
        head.style.transform = `translateX(${100 * t / video.duration}%)`;
        return;
      }
      sweep ??= head.animate([{transform:"translateX(0)"}, {transform:"translateX(100%)"}], {duration:video.duration * 1000, fill:"both"});
      if (video.paused || video.readyState < 3) sweep.pause();
      else if (sweep.playState !== "running") sweep.play();
      if (video.paused || Math.abs(sweep.currentTime - t * 1000) > 65) sweep.currentTime = t * 1000;
    };
    for (const type of ["playing", "pause", "waiting", "seeked"]) {
      video.addEventListener(type, updateTime);
      mediaBindings.push([video, type, updateTime]);
    }
    video.addEventListener("timeupdate", updateTime);
    mediaBindings.push([video, "timeupdate", updateTime]);
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    mediaBindings.push([video, "play", sync], [video, "pause", sync]);
    setButtonState(video);
  });

  document.querySelectorAll("[data-motion-play]").forEach((button) => {
    const onClick = (event) => {
      event.stopPropagation();
      const video = button.closest("[data-motion-feature]")?.querySelector("[data-motion-video]");
      if (!video) return;
      pausedByUser = !video.paused;
      if (!pausedByUser) playVideo(video);
      else {
        video.pause();
        syncButtons();
      }
    };
    button.addEventListener("click", onClick);
    playBindings.push([button, onClick]);
  });

  pauseAll();
  syncButtons();

  motionPlaybackCleanup = () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener('message', onYoutubeReady);
    const observerIndex = observers.indexOf(observer);
    if (observerIndex >= 0) observers.splice(observerIndex, 1);
    pauseAll();
    playBindings.forEach(([button, handler]) => button.removeEventListener("click", handler));
    mediaBindings.forEach(([target, type, handler]) => target.removeEventListener(type, handler));
    motionPlaybackCleanup = () => {};
  };
}

function setupAIWorks() {
  const stage = document.querySelector("[data-ai-stage]");
  if (!stage) return;
  const stack = stage.querySelector(".ai-stack");
  const replay = document.querySelector("[data-ai-replay]");
  const choices = [...stage.querySelectorAll("[data-ai-work]")];
  const copy = stage.querySelector(".ai-copy");
  const open = copy.querySelector("a");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const gsap = window.gsap;
  const canAnimate = () => gsap && !motion.matches;
  let selected = 0, animation, entered = false;

  const rig = stage.querySelector('.ai-rig');
  const video = rig.querySelector('video');
  const controls = rig.querySelector('.ai-transport');
  const stamp = stack.querySelector('time');
  const play = controls.querySelector('.ai-play');
  const full = controls.querySelector('.ai-full');
  const track = controls.querySelector('input');
  const caption = controls.querySelector('.ai-position span');
  const timing = controls.querySelector('time');
  const chapters = {
    framekit: { duration: 16, cues: [[0,'Pose a fist bump'],[3.3,'Adjust the fingers'],[7.07,'Orbit the hand'],[9.13,'Aim the light'],[12.77,'Export a PNG']] },
    pagetune: { duration: 14.5, cues: [[0,'Select the headline'],[2.73,'Change size and weight'],[5.63,'Adjust the field of view'],[8.56,'Turn the speaker'],[10.96,'Export a change list']] }
  };
  const expanded = () => stack.getAttribute('aria-pressed') === 'true';
  const clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
  const active = () => chapters[stage.dataset.active];
  const duration = () => Number.isFinite(video.duration) ? video.duration : active().duration;
  const current = () => video.currentTime || 0;
  let run = 0, ready = false;
  function display() {
    const now = current(), total = duration();
    const [at, label] = active().cues.filter(c => c[0] <= now).pop();
    if (caption.dataset.at !== String(at)) {
      caption.textContent = label;
      caption.dataset.at = at;
    }
    timing.textContent = clock(now)+' / '+clock(total);
    track.max = total;
    track.value = now;
    track.setAttribute('aria-valuetext', clock(now) + ' of ' + clock(total));
    track.parentNode.style.setProperty('--progress', (100 * now / total)+'%');
  }
  function reflect() {
    const ended = video.ended, paused = video.paused;
    const action = ended ? 'Replay' : paused ? 'Play' : 'Pause';
    play.setAttribute('aria-label', action + ' demo');
    play.querySelector('path').setAttribute('d', paused ? 'M4 2L18 10 4 18Z' : 'M4 2h4v16H4zM12 2h4v16h-4z');
    stack.setAttribute('aria-label', (expanded() ? 'Assemble and play' : action) + ' ' + aiWorks[selected].name + ' demo');
  }
  function stopFilm() {
    run++;
    video.pause();
    ready = false;
    rig.classList.remove('is-playing');
    controls.hidden = true;
  }
  function setLayers(value) {
    stack.setAttribute('aria-pressed',String(value));
    replay.querySelector('span').textContent = value ? 'Replay layers' : 'Show layers';
    replay.setAttribute('aria-label',value ? 'Replay layer animation' : 'Show interface layers');
    reflect();
  }
  function resetFilm() {
    stopFilm();
    if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
    stamp.textContent = clock(active().duration);
    stack.querySelector('.ai-combine span').textContent = 'Play demo';
    delete caption.dataset.at;
    setLayers(true);
  }
  function split() {
    settle();
    stopFilm();
    setLayers(true);
    if (canAnimate()) animation = gsap.to(stack, {'--spread':1,duration:.76,ease:'power3.inOut'});
    else stack.style.setProperty('--spread',1);
  }
  function playMovie() {
    const currentRun = run;
    video.play().catch(err=>{
      if (run !== currentRun || err.name === 'AbortError') return;
      if (err.name === 'NotAllowedError') { reflect(); return; }
      split();
      stack.querySelector('.ai-combine span').textContent = 'Retry demo';
    });
  }
  function toggleMovie() {
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      playMovie();
    } else video.pause();
  }
  function reveal() {
    if (!ready || !video.readyState || expanded()) return;
    rig.classList.add('is-playing');
  }
  video.addEventListener('loadeddata',reveal);
  ['timeupdate','loadedmetadata','seeked'].forEach(event=>video.addEventListener(event,display));
  ['play','pause','ended'].forEach(event=>video.addEventListener(event,reflect));
  play.addEventListener('click',toggleMovie);
  track.addEventListener('input',()=>{
    if(!Number.isFinite(video.duration))return;
    video.currentTime=+track.value;
    display();
  });
  if (!rig.requestFullscreen && !video.webkitEnterFullscreen) full.hidden=true;
  full.addEventListener('click',async()=>{
    if (document.fullscreenElement===rig) await document.exitFullscreen();
    else if (rig.requestFullscreen) await rig.requestFullscreen().catch(()=>video.webkitEnterFullscreen?.());
    else video.webkitEnterFullscreen?.();
  });
  rig.addEventListener('fullscreenchange',()=>full.setAttribute('aria-label',document.fullscreenElement===rig?'Exit full screen':'Full screen'));
  const hideFilm=()=>{if(document.hidden)video.pause()};
  document.addEventListener('visibilitychange',hideFilm);
  const filmView=new IntersectionObserver(([e])=>{if(!e.isIntersecting)video.pause()});
  filmView.observe(rig);

  function show(index) {
    const work = aiWorks[index];
    stage.dataset.active = work.id;
    choices.forEach((button, i) => button.setAttribute("aria-pressed", index === i));
    copy.querySelector(".ai-tag").textContent = `0${index + 1} / ${work.tag}`;
    copy.querySelector("h3").textContent = work.name;
    copy.querySelector("p").textContent = work.copy;
    open.href = `ai-works/tools/${work.id}.html?v=${work.toolVersion || aiWorksVersion}`;
    open.setAttribute("aria-label", `Try ${work.name} offline demo in a new tab`);
    open.querySelector("span").textContent = `Try ${work.name}`;
    stack.querySelector(".ai-controls").textContent = "02   " + work.part;
    resetFilm();
  }

  // Finish any pending midpoint swap before handling a new gesture.
  function settle() {
    entered = true;
    if (animation) animation.progress(1).kill();
    animation = null;
  }

  function enter() {
    settle();
    resetFilm();
    if (!canAnimate()) { stack.style.setProperty("--spread", 1); return; }
    animation = gsap.timeline({defaults: {duration: .88, ease: "power3.out"}})
      .from(stack, {rotationY: 24, scale: .82, opacity: 0, clearProps: "transform,opacity"})
      .fromTo(stack, {"--spread": 0}, {"--spread": 1, ease: "power3.inOut", duration: .92}, .22)
      .from(stage.querySelectorAll(".ai-part, .ai-combine"), {opacity: 0, duration: .4}, .98)
      .from(copy.children, {opacity: 0, x: -25, stagger: .07, clearProps: "transform,opacity"}, 0);
  }

  function choose(index) {
    if (selected === index) return;
    settle();
    stopFilm();
    const dir = index - selected;
    selected = index;
    if (!canAnimate()) {
      show(index);
      stack.style.setProperty("--spread", 1);
      return;
    }
    animation = gsap.timeline()
      .to(stack, {"--spread": 0, duration: .32, ease: "power2.inOut"})
      .to(stack, {rotationY: dir * 90, duration: .35, ease: "power2.in"}, .13)
      .to(copy, {opacity: 0, duration: .23}, .25)
      .call(() => show(index))
      .set(stack, {rotationY: -91 * dir, opacity: 0})
      .to(stack, {rotationY: 0, opacity: 1, duration: .56, ease: "power2.out", clearProps: "transform,opacity"})
      .to(copy, {opacity: 1, duration: .32}, "<")
      .to(stack, {"--spread": 1, duration: .62, ease: "power3.out"}, "<.1");
  }

  show(0);
  choices.forEach((button, i) => button.addEventListener("click", () => choose(i)));
  stack.addEventListener('click',()=>{
    if (!expanded()) { if(ready)toggleMovie(); return; }
    settle();
    const token = ++run;
    setLayers(false);
    if (!video.hasAttribute('src')) video.src='ai-works/media/'+stage.dataset.active+'-demo.mp4';
    else video.currentTime=0;
    video.muted=true;
    video.load();
    const start = ()=>{
      if (token !== run || expanded()) return;
      ready=true;
      controls.hidden=false;
      display();
      reveal();
      playMovie();
    };
    if (canAnimate()) {
      animation=gsap.timeline({onComplete:start})
        .to(stack, {'--spread':0,duration:.76,ease:'power3.inOut'},0);
    } else {stack.style.setProperty('--spread',0);start()}
  });
  function tilt(x = 0, y = 0) {
    stack.style.setProperty("--rx", -y * 11 + "deg");
    stack.style.setProperty("--ry", x * 17 + "deg");
  }
  stack.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || !canAnimate() || stack.getAttribute("aria-pressed") !== "true") return;
    const box = stage.getBoundingClientRect();
    tilt((e.clientX - box.left - stack.parentElement.offsetLeft) / stack.offsetWidth - .5, (e.clientY - stack.getBoundingClientRect().top) / stack.offsetHeight - .5);
  });
  stack.addEventListener("pointerleave", () => tilt());
  replay.addEventListener("click", () => {
    if (expanded()) enter();
    else split();
  });
  const onMotionChange = () => { settle(); tilt(); if (motion.matches) video.pause(); };
  motion.addEventListener("change", onMotionChange);

  // Load the two editor stills near the chapter. The tools run only on explicit open.
  const cancel = preloadOnApproach(stage, "100% 0px", () => {
    stage.classList.add("has-screens");
    const alternate = new Image();
    alternate.src = `ai-works/media/${aiWorks[1 - selected].id}-screen.png?v=${aiWorksVersion}`;
  });
  const entrance = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= .22)) {
      entrance.disconnect();
      if (!entered) enter();
    }
  }, {threshold: .22});
  entrance.observe(stage);
  observers.push({disconnect() {
    cancel();
    entrance.disconnect();
    motion.removeEventListener("change", onMotionChange);
    stopFilm();
    filmView.disconnect();
    document.removeEventListener("visibilitychange", hideFilm);
    animation?.kill();
  }});
}

function bindHomeInteractions(menuFocus) {
  setupAIWorks();
  setupContact();
  setupSectionColorFlow();
  setupBadgeParallax();
  setupTextReveals();
  setupSlideUpTitles();
  setupLaterCopyMotion();
  setupReveals();
  setupBadgeJourney();
  helix = mountHelix();
  setupMotionCarousel();
  setupMotionPlayback();
  setupUiuxInfiniteMenuFeature(menuFocus);
  posterVideoCleanup = window.setupPosterVideoSection?.(preloadOnApproach) || (() => {});
}

// F: keep the moving light under the original vignette and all chapter colours.
function createOpeningDaylight(field, smoothstep) {
  const scene = outlet.querySelector(".opening__scene");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!scene || !ctx) return;
  canvas.className = "opening-daylight";
  field.prepend(canvas);

  const events = new AbortController();
  const passive = { signal: events.signal, passive: true };
  const { exp, sin, cos } = Math;
  let width, height, w, h, image, base, depth, previous;
  let active = false, exposure = 0, time = 0, accumulator = 0;
  let x = .5, y = .46, px = .5, py = .46, contact = 0, tracking = false;

  function measure() {
    const nextWidth = scene.clientWidth, nextHeight = scene.clientHeight;
    if (width === nextWidth && height === nextHeight) return;
    width = nextWidth;
    height = nextHeight;
    // Only the soft background uses the simulation grid. All foreground elements stay native.
    const scale = Math.min(1, 256 / Math.max(width, height));
    canvas.width = w = Math.max(90, Math.round(width * scale));
    canvas.height = h = Math.max(90, Math.round(height * scale));
    image = ctx.createImageData(w, h);
    base = new Float32Array(w * h);
    depth = new Float32Array(w * h);
    previous = new Float32Array(w * h);
    for (let j = 0, i = 0; j < h; j++) {
      const v = (j + .5) / h - .46;
      for (let k = 0; k < w; k++, i++) {
        const u = (k + .5) / w - .5;
        base[i] = exp(-6.9 * u * u - 2.15 * v * v);
        image.data[4 * i + 3] = 255;
      }
    }
  }

  function disturb(event) {
    if (!active || !event.isPrimary) return;
    const u = Math.min(1, Math.max(0, event.clientX / width));
    const v = Math.min(1, Math.max(0, event.clientY / height));
    const distance = tracking ? Math.hypot((u - px) * w, (v - py) * h) / Math.min(w, h) : 0;
    px = u;
    py = v;
    tracking = true;
    contact = 1;
    const tap = event.type === "pointerdown";
    if (!tap && distance <= .00015) return;
    const r = Math.min(w, h) * (tap ? .16 : .105);
    const force = tap ? 1.5 : Math.min(.52, distance * 8);
    const cx = u * w, cy = v * h;
    for (let j = Math.max(1, Math.floor(cy - r)); j <= Math.min(h - 2, cy + r); j++) {
      for (let k = Math.max(1, Math.floor(cx - r)); k <= Math.min(w - 2, cx + r); k++) {
        const d = ((k - cx) ** 2 + (j - cy) ** 2) / (r * r);
        if (d < 1) depth[j * w + k] += (1 - d) ** 3 * force;
      }
    }
  }

  // Fixed steps and damped edges keep the wave speed consistent across refresh rates.
  function advanceWaves(dt) {
    const step = 1 / (Math.max(w, h) * .62);
    accumulator += dt;
    while (accumulator >= step) {
      for (let j = 1; j < h - 1; j++) {
        for (let k = 1, i = j * w + 1; k < w - 1; k++, i++) {
          const lap = depth[i - 1] + depth[i + 1] + depth[i - w] + depth[i + w] - 4 * depth[i];
          const edge = Math.min(j, k, w - 1 - k, h - 1 - j);
          const damping = edge < 11 ? .84 + .013 * edge : .983;
          previous[i] = depth[i] + (depth[i] - previous[i]) * damping + lap * .355;
        }
      }
      const swap = depth;
      depth = previous;
      previous = swap;
      accumulator -= step;
    }
  }

  function paint(_, elapsed) {
    const dt = Math.min(.04, elapsed * .001);
    time += dt;
    advanceWaves(dt);
    if (!tracking) contact = Math.max(0, contact - dt * .78);
    const follow = smoothstep(contact);
    x += (.5 + (px - .5) * follow - x) * (1 - exp(-4.6 * dt));
    y += (.46 + (py - .46) * follow - y) * (1 - exp(-4.2 * dt));
    const cx = .5 + (.155 * sin(time * .64) + .035 * cos(1.08 * time)) * (1 - .78 * follow) + (x - .5) * .72;
    const cy = .46 + .13 * cos(time * .78) * (1 - .6 * follow) + (y - .46) * .74;
    const radius = 6.5 - 1.45 * sin(time * 1.37);
    const drift = (.21 * sin(time * .53) - .09 * cos(time * .93)) * (1 - .66 * follow) + (x - .5) * .77;
    const tilt = .32 + .105 * cos(.475 * time) + (y - .46) * .65;
    const pixels = image.data;
    for (let j = 0, i = 0; j < h; j++) {
      const v = (j + .5) / h;
      const lean = tilt * (v - .46) - drift;
      const phase = v * 5 + 2.2 * sin(v * 4 - time * .63) - time * 1.55;
      const vertical = .46 * (v - cy) ** 2;
      for (let k = 0; k < w; k++, i++) {
        const u = (k + .5) / w, m = base[i], z = u + lean;
        const pool = exp(-radius * ((u - cx) ** 2 + vertical));
        const shade = 18 * exp(-92 * (z - .27) ** 2) - 13 * exp(-76 * (z - .095) ** 2)
          - 17 * exp(-156 * (z - .446) ** 2) + 8 * exp(-147 * (z - .57) ** 2)
          - 13 * exp(-82 * (z - .76) ** 2) + 18 * exp(-131 * (z - .945) ** 2);
        const dx = k === 0 || k === w - 1 ? 0 : depth[i + 1] - depth[i - 1];
        const dy = j === 0 || j === h - 1 ? 0 : depth[i + w] - depth[i - w];
        const slope = dx * .84 + dy * .56;
        const wave = 32 * slope / (.30 + Math.abs(slope)) + 5.1 * sin(u * 11 + phase);
        let light = 211 + 24 * m + 18 * pool + .65 * shade * (1 - .51 * m * m) + .71 * wave * (1 - .32 * m);
        if (light > 248) light = 248 + 7 * (light - 248) / (light - 241);
        pixels[4 * i] = pixels[4 * i + 1] = light;
        pixels[4 * i + 2] = light - (.9 + 2.1 * (1 - m));
      }
    }
    ctx.putImageData(image, 0, 0);
    if (time <= .56 + dt) canvas.style.opacity = exposure * smoothstep(time / .56);
  }

  function release() { tracking = false; }
  function syncVisibility() {
    const run = exposure > 0 && !document.hidden;
    if (active === run) return;
    active = run;
    scene.classList.toggle("light-input", active);
    if (active) {
      paint(0, 0);
      gsap.ticker.add(paint);
    } else {
      gsap.ticker.remove(paint);
      release();
    }
  }
  scene.addEventListener("pointermove", disturb, passive);
  scene.addEventListener("pointerdown", disturb, passive);
  scene.addEventListener("pointerup", event => { if (event.pointerType !== "mouse") release(); }, passive);
  scene.addEventListener("pointerleave", release, passive);
  scene.addEventListener("pointercancel", release, passive);
  window.addEventListener("blur", release, passive);
  document.addEventListener("visibilitychange", syncVisibility, passive);
  return {
    measure,
    update(pageTop, reduced) {
      const next = reduced || !height ? 0 : 1 - smoothstep((pageTop / height - .05) / .94);
      if (exposure === next) return;
      exposure = next;
      syncVisibility();
      canvas.style.opacity = exposure * smoothstep(time / .56);
    },
    destroy() {
      events.abort();
      gsap.ticker.remove(paint);
      scene.classList.remove("light-input");
      canvas.remove();
    }
  };
}

function setupSectionColorFlow() {
  sectionColorFlowCleanup();
  const field = document.querySelector("[data-site-color-field]");
  const poster = document.querySelector(".visual-section");
  const uiux = document.querySelector("#uiux");
  const ai = document.querySelector("#ai");
  const aiField = ai?.querySelector(".ai-field");
  let lastAIPhase;
  const profile = document.querySelector("#contact");
  const about = document.querySelector("#about");
  const aboutPrint = about?.querySelector(".about__print");
  if (!field || !poster || !uiux || !ai || !profile || !about) {
    sectionColorFlowCleanup = () => {};
    return;
  }

  let frame = 0;
  let boundsDirty = true;
  let boundaries, blendOffset, blendDistance, reduceMotion, lastPageTop;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const opacityValues = new Map();
  const clamp = (value) => Math.max(0, Math.min(1, value));
  const smoothstep = (value) => {
    const progress = clamp(value);
    return progress * progress * (3 - 2 * progress);
  };

  const daylight = createOpeningDaylight(field, smoothstep);
  const readBoundaries = pageTop => {
    const height = innerHeight;
    daylight?.measure();
    reduceMotion = motion.matches;
    blendOffset = height * (reduceMotion ? 0.5 : 0.84);
    blendDistance = Math.max(1, height * 0.68);
    boundaries = {
      design: document.getElementById("design").getBoundingClientRect().top + pageTop,
      motion: document.getElementById("motion").getBoundingClientRect().top + pageTop,
      poster: poster.getBoundingClientRect().top + pageTop,
      uiux: uiux.getBoundingClientRect().top + pageTop,
      ai: ai.getBoundingClientRect().top + pageTop,
      profile: profile.getBoundingClientRect().top + pageTop,
      about: about.getBoundingClientRect().top + pageTop,
    };
    boundsDirty = false;
  };

  const boundaryProgress = (pageTop, boundary) => {
    if (reduceMotion) return pageTop + blendOffset >= boundary ? 1 : 0;
    return smoothstep((pageTop - (boundary - blendOffset)) / blendDistance);
  };

  const setOpacity = (property, progress) => {
    const value = progress.toFixed(3);
    if (opacityValues.get(property) === value) return;
    opacityValues.set(property, value);
    field.style.setProperty(property, value);
  };

  const scheduleSync = () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  };

  const render = (event) => {
    if (!field.isConnected) return;
    const pageTop = pageScrollY();
    // Smoother briefly resets its transform while measuring a restored page.
    // Recheck the settled position if it reports zero ahead of native scroll.
    if (event && pageTop === 0 && window.scrollY > 1) {
      scheduleSync();
      return;
    }
    // Late embeds can shift the About anchor before ResizeObserver fires.
    // Remeasure jumps larger than the margin left by the colour transition.
    const jumpedToAbout = pageTop >= boundaries?.about - innerHeight &&
      Math.abs(pageTop - lastPageTop) > innerHeight - blendOffset;
    if (boundsDirty || jumpedToAbout) readBoundaries(pageTop);
    else if (pageTop === lastPageTop) return;
    lastPageTop = pageTop;
    daylight?.update(pageTop, reduceMotion);

    // The receipt follows the same measured section positions as the colour field.
    const centre = pageTop + innerHeight * .5;
    setActiveSection(centre >= boundaries.profile ? "contact" : centre >= boundaries.about ? "about" :
      centre >= boundaries.ai ? "ai" : centre >= boundaries.poster ? "poster" :
      centre >= boundaries.uiux ? "uiux" : centre >= boundaries.motion ? "motion" :
      centre >= boundaries.design ? "design" : "intro");
    setOpacity("--site-poster-opacity", boundaryProgress(pageTop, boundaries.poster));
    const tealIn = boundaryProgress(pageTop, boundaries.ai);
    const exitTone = tealIn > 0.55 ? 'light' : 'dark';
    if (poster.dataset.exitTone !== exitTone) poster.dataset.exitTone = exitTone;
    const tealOut = boundaryProgress(pageTop, boundaries.about);
    setOpacity("--site-silver-opacity", tealOut);
    const orange = boundaryProgress(pageTop, boundaries.profile);
    setOpacity("--site-orange-opacity", orange);
    // Finish feeding the receipt as the warm background settles.
    const receiptOffset = reduceMotion ? '0' : (1 - orange).toFixed(3);
    if (profile.style.getPropertyValue('--receipt-offset') !== receiptOffset) profile.style.setProperty('--receipt-offset', receiptOffset);
    if (aboutPrint) {
      const offset = reduceMotion ? 0 : 1 - tealOut - orange;
      const phase = offset.toFixed(3);
      if (aboutPrint.style.getPropertyValue('--drift') !== phase) aboutPrint.style.setProperty('--drift', phase);
    }
    setOpacity("--site-teal-opacity", tealIn * (1 - tealOut));
    if (aiField) {
      // Keep the whole composition at rest while reading on shorter screens.
      const distance = Math.max(0, boundaries.ai - pageTop) - Math.max(0, pageTop + innerHeight - boundaries.about);
      const phase = reduceMotion ? 0 : Math.max(-1, Math.min(1, distance / innerHeight));
      if (phase !== lastAIPhase) {
        lastAIPhase = phase;
        const out = clamp((Math.abs(phase) - .1) / .86);
        aiField.style.opacity = 1 - out * out;
        aiField.style.transform = phase ? `translateY(${-phase * 6}vh) scale(${1 - .065 * out})` : "none";
      }
    }
  };

  const onResize = () => {
    boundsDirty = true;
    scheduleSync();
  };
  const resizeObserver = new ResizeObserver(onResize);

  // Match the page position already applied by the scroll engine in this frame.
  addEventListener("portfolio-scroll", render, { passive: true });
  addEventListener("resize", onResize, { passive: true });
  motion.addEventListener("change", onResize);
  resizeObserver.observe(outlet);
  render();

  sectionColorFlowCleanup = () => {
    daylight?.destroy();
    if (frame) cancelAnimationFrame(frame);
    removeEventListener("portfolio-scroll", render);
    removeEventListener("resize", onResize);
    motion.removeEventListener("change", onResize);
    resizeObserver.disconnect();
    sectionColorFlowCleanup = () => {};
  };
}


let uiuxMenuScript;
function setupUiuxInfiniteMenuFeature(menuFocus) {
  const root = document.querySelector("[data-uiux-infinite-menu]");
  if (!root) return;
  const loadId = ++uiuxMenuLoadId;
  const viewState = uiuxViewState;
  const links = [...root.querySelectorAll('[data-uiux-menu-fallback] a')];
  const action = root.querySelector('[data-uiux-menu-action]');
  const syncKeyboard = () => {
    const state = root.dataset.uiuxMenuState;
    const fallback = state === 'fallback';
    // Keep the list available to screen readers without invisible Tab stops.
    for (const link of links) link.tabIndex = fallback ? 0 : -1;
    if (!menuFocus || (!fallback && state !== 'ready')) return;
    const target = fallback ? links.find(link => link.hash === menuFocus) || links[0]
      : menuFocus === 'menu' ? root : action;
    menuFocus = null;
    if (!target || document.activeElement !== document.body || root.closest('[inert]')) return;
    const bounds = target.getBoundingClientRect();
    if (bounds.top < innerHeight && bounds.bottom > 0) target.focus({preventScroll:true});
  };
  const menuState = new MutationObserver(syncKeyboard);
  menuState.observe(root, {attributes:true, attributeFilter:['data-uiux-menu-state']});
  syncKeyboard();
  const cover = root.querySelector('[data-uiux-menu-cover]');
  let instanceCleanup = () => {};
  let disposed = false;
  let recoveryFrame = 0;
  let canvas = root.querySelector('[data-uiux-menu-canvas]');
  const recoverCanvas = () => {
    if (disposed || recoveryFrame) return;
    cover.src = cover.dataset.src;
    root.classList.add('uses-dom-cover');
    recoveryFrame = requestAnimationFrame(() => {
      recoveryFrame = 0;
      if (disposed || !root.isConnected) return;
      canvas.removeEventListener('webglcontextlost', recoverCanvas);
      instanceCleanup();
      const replacement = canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      canvas = replacement;
      delete root.dataset.uiuxRenderCount;
      delete root.dataset.uiuxTextureLoadedCount;
      root.querySelector('[data-uiux-menu-title]').removeAttribute('data-copy-item');
      initialize();
    });
  };

  const initialize = () => {
    if (disposed || loadId !== uiuxMenuLoadId || !root.isConnected) return;
    try {
      instanceCleanup = window.setupUiuxInfiniteMenu(root, uiuxMenuProjectData(), viewState);
      canvas.addEventListener('webglcontextlost', recoverCanvas);
    } catch (error) {
      root.dataset.uiuxMenuState = "fallback";
      root.dataset.uiuxMenuError = error?.message || "Unknown initialization error";
      console.error("UI/UX infinite menu unavailable", error);
    }
  };

  uiuxInfiniteMenuCleanup = () => {
    disposed = true;
    menuState.disconnect();
    cancelPreload();
    cancelAnimationFrame(recoveryFrame);
    canvas.removeEventListener('webglcontextlost', recoverCanvas);
    instanceCleanup();
    if (loadId === uiuxMenuLoadId) uiuxMenuLoadId += 1;
    uiuxInfiniteMenuCleanup = () => {};
  };

  const prepare = () => {
    root.dataset.uiuxMenuState = "loading";
    for (const preview of root.querySelectorAll('img[data-src]')) preview.src = preview.dataset.src;
    if (window.setupUiuxInfiniteMenu) return initialize();
    if (!uiuxMenuScript) {
      uiuxMenuScript = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'uiux-infinite-menu.js?v=20261216-continuous';
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('UI/UX menu script unavailable')); };
        document.head.append(script);
      }).catch(error => { uiuxMenuScript = undefined; throw error; });
    }
    uiuxMenuScript.then(initialize, () => {
      if (!disposed) root.dataset.uiuxMenuState = "fallback";
    });
  };
  // Keep the full forward lead. A mobile jump directly to the bottle lands
  // past the 40svh gap and should not also fetch the gallery's GPU atlas.
  const margin = matchMedia('(max-width: 900px)').matches ? '35% 0px 100%' : '100% 0px';
  const cancelPreload = preloadOnApproach(root.closest("#uiux"), margin, prepare);
}

function navigateTo(hash = location.hash || "#/", fromMenu = false) {
  closeGallery(false);
  document.getElementById('poster')?.dispatchEvent(new Event('close-video-stats'));
  document.querySelector('#title-artwork-viewer[open] [data-artwork-close]')?.click();
  document.body.classList.remove("is-project-case");
  const wasCaseRoute = document.body.classList.contains("is-case-route");
  const isCaseRoute = hash.startsWith("#/case/");
  if (!isCaseRoute && !wasCaseRoute && outlet.querySelector(".uiux-world")) {
    currentRouteHash = hash;
    const target = document.getElementById(hash.slice(1));
    if (hash === "#about") target?.dispatchEvent(new Event('prepare-about'));
    if (hash === "#poster" && target) {
      target.dispatchEvent(new Event('open-visual-design'));
      return;
    }
    if (target) {
      const poster = document.getElementById('poster');
      // An unmeasured embed can shift a smooth-scroll destination while it loads.
      const crossesPendingEmbed = poster && !poster.style.height && target.getBoundingClientRect().top > poster.getBoundingClientRect().top;
      const directJump = fromMenu && (hash === '#ai' || hash === '#contact');
      const immediate = directJump || !!crossesPendingEmbed;
      if (window.portfolioScroll) window.portfolioScroll.scrollTo(target, {immediate, offset:helix?.anchorOffset(target)});
      else target.scrollIntoView({behavior: immediate ? 'instant' : 'auto'});
      if (directJump) target.focus({preventScroll:true});
      if (directJump && hash === '#contact' && window.CSS?.registerProperty && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // A menu jump skips the scroll passage. Feed the receipt once.
        target.animate([{'--receipt-offset': 1}, {}], {duration: 900, easing: 'cubic-bezier(.4,0,.25,1)'});
      }
    }
    else if (hash === "#/" || hash === "#") {
      if (window.portfolioScroll) window.portfolioScroll.scrollTo(0, {immediate:fromMenu});
      else window.scrollTo({ top: 0 });
      if (fromMenu) outlet.querySelector('.opening h1')?.focus({preventScroll:true});
    }
    return;
  }
  // Unmount writes the live orbit back into uiuxViewState before history captures it.
  uiuxInfiniteMenuCleanup();
  helix?.dispose();
  helix = null;
  if (isCaseRoute) rememberCaseOrigin(wasCaseRoute);
  const saved = wasCaseRoute && !fromMenu ? homeReturnPosition : null;
  const returning = saved && (hash === "#/" || hash === saved.hash) ? saved : null;
  window.portfolioScroll?.unmount();
  document.querySelector("body > [data-site-color-field]")?.remove();
  caseCardNavCleanup();
  caseStudyNavCleanup();
  aboutCleanup();
  posterVideoCleanup();
  sectionColorFlowCleanup();
  badgeParallaxCleanup();
  journeyCleanup();
  motionCarouselCleanup();
  motionPlaybackCleanup();
  observers.forEach((observer) => observer.disconnect());
  observers = [];
  document.body.classList.toggle("is-case-route", isCaseRoute);
  if (isCaseRoute) renderCase(hash.split("/").pop());
  else {
    uiuxViewState = {project:returning?.project, orientation:returning?.orientation?.slice()};
    outlet.innerHTML = renderHome();
    document.body.prepend(outlet.querySelector("[data-site-color-field]"));
    bindHomeInteractions(returning?.menuFocus);
    setupAbout(hash === '#about');
  }
  currentRouteHash = hash;
  window.portfolioScroll?.resize();
  if (document.body.classList.contains('is-project-case')) window.portfolioScroll?.stop();
  else window.portfolioScroll?.start();
  if (!isCaseRoute) {
    // The new scroll shell is mounted; apply the destination before another input can arrive.
    const target = document.getElementById(hash.slice(1));
    if (returning) restoreHomeReturnPosition(returning);
    else if (hash === "#poster" && target) target.dispatchEvent(new Event('open-visual-design'));
    else if (target && window.portfolioScroll) {
      const scroll = window.portfolioScroll;
      scroll.scrollTo(target, {immediate:true, offset:helix?.anchorOffset(target)});
      if (hash === "#ai" || hash === "#contact") {
        // The first layout can move the chapter before the scroll wrapper settles.
        const initialTop = scroll.targetScroll;
        requestAnimationFrame(() => {
          if (target.isConnected && location.hash === hash && scroll.targetScroll === initialTop &&
              Math.abs(target.getBoundingClientRect().top) > 1) scroll.scrollTo(target, {immediate:true});
        });
      }
    }
    else target?.scrollIntoView({behavior:"instant"});
  }
}

document.addEventListener("click", (event) => {
  const galleryLink = event.target.closest("[data-gallery-trigger]");
  if (galleryLink) { event.preventDefault(); openGallery(galleryLink.closest("[data-project-id]").dataset.projectId); }
  if (event.target.closest("[data-gallery-close]")) closeGallery();
  if (event.target.closest("[data-gallery-prev]")) moveGallery(-1);
  if (event.target.closest("[data-gallery-next]")) moveGallery(1);
  const menuLink = event.target.closest("[data-work-index] a, [data-back-top]");
  if (menuLink) {
    setIndexOpen(false);
    if (menuLink.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      navigateTo(menuLink.hash, true);
      return;
    }
    if (['#poster', '#ai', '#contact', '#/'].includes(menuLink.hash) && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (location.hash !== menuLink.hash) history.pushState(null, '', menuLink.hash);
      navigateTo(menuLink.hash, true);
    }
  }
});

gallery.addEventListener("cancel", event => {
  event.preventDefault();
  closeGallery();
});

gallery.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") moveGallery(-1);
  if (event.key === "ArrowRight") moveGallery(1);
  if (event.key !== "Tab") return;
  const first = gallery.querySelector("[data-gallery-close]");
  const last = gallery.querySelector(".gallery__controls a, [data-gallery-next]");
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const indexToggle = nav.querySelector("[data-index-toggle]");
const compactNav = matchMedia("(max-width: 959px)");
let indexPinned = false;

function setIndexOpen(open, pinned = false) {
  indexPinned = open && pinned;
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  indexToggle.setAttribute("aria-expanded", String(open));
  nav.querySelector(".work-index__body").inert = !open;
}
setIndexOpen(false);
compactNav.addEventListener("change", () => setIndexOpen(false));
nav.addEventListener("pointerenter", event => {
  if (!compactNav.matches && event.pointerType === "mouse" && !indexPinned) setIndexOpen(true);
});
nav.addEventListener("pointerleave", event => {
  if (event.pointerType === "mouse" && !indexPinned && !nav.matches(":focus-within")) setIndexOpen(false);
});
navToggle.addEventListener("click", () => setIndexOpen(!nav.classList.contains("is-open"), true));
indexToggle.addEventListener("click", () => setIndexOpen(!indexPinned, true));
function dismissIndex(event) {
  if (nav.classList.contains("is-open") && !nav.contains(event.target) && !navToggle.contains(event.target)) setIndexOpen(false);
}
document.addEventListener("pointerdown", dismissIndex);
document.addEventListener("focusin", dismissIndex);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setIndexOpen(false);
    (compactNav.matches ? navToggle : indexToggle).focus({preventScroll: true});
  }
});

window.addEventListener("hashchange", () => navigateTo());
navigateTo();
