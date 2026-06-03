(function () {
  'use strict';
  
  /** Full `hu` object must exist in text.js; other locales are optional overlays merged onto `hu`. */
  const PRIMARY_LOCALE = 'hu';
  /** Persisted preference; also supports `?lang=en` / `?lang=hu` on first load. */
  const PROPOSAL_LANG_STORAGE_KEY = 'proposal-lang';

  /**
   * Full copy loads from text.js after unlock (or on load if already unlocked), except when the
   * gate is shown with locale `en`: then text.js loads first so `en.meta.title` can come only from text.js.
   * Same directory as the HTML page (file:// or http).
  */
  const TEXT_SCRIPT_SRC = 'text.js';

  /**
   * Copy used before text.js loads — keep in sync with text.js `hu` keys for the same fields
   * (password, nav.aria_label, meta.title, assets). Full-document i18n while the gate is open.
   * Nav link labels stay empty until text.js + boot (links are hidden while the gate is open).
   */
  const GATE_ONLY_COPY_HU = {
    lang: 'hu',
    meta: {
      title: '49x · Árajánlat · HCC',
    },
    nav: {
      aria_label: 'Navigáció',
    },
    password: {
      label: 'Kérem, adja meg a jelszót',
      placeholder: 'Jelszó',
      error: 'Hibás jelszó',
      continue: 'Tovább',
    },
    assets: {
      client_logo_alt: 'hcc',
    },
  };

  /** PasswordGate **/
  const PROPOSAL_PASSWORD = 'hcc49x';
  const UNLOCK_SESSION_KEY = 'hcc_unlocked';

  function isProposalUnlocked() {
    try {
      return sessionStorage.getItem(UNLOCK_SESSION_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  /**
   * Blur focus if it is inside the gate, then hide. Avoids "Blocked aria-hidden on an element
   * because its descendant retained focus" when combined with aria-hidden.
   */
  function hidePasswordGate(gate) {
    if (!gate) return;
    const ae = document.activeElement;
    if (ae && typeof ae.blur === 'function' && gate.contains(ae)) {
      ae.blur();
    }
    gate.hidden = true;
    gate.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('gate-open');
    const siteNav = document.getElementById('proposal-nav');
    if (siteNav) siteNav.removeAttribute('inert');
  }

  function normalizeProposalLocale(value) {
    if (value === 'en' || value === 'hu') return value;
    return null;
  }

  /**
   * Active UI locale: URL `?lang=` wins, then localStorage, then Hungarian.
   */
  function getActiveProposalLocale() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      const fromUrl = normalizeProposalLocale(q && String(q).toLowerCase());
      if (fromUrl) return fromUrl;
    } catch (e) {}
    try {
      const stored = localStorage.getItem(PROPOSAL_LANG_STORAGE_KEY);
      return normalizeProposalLocale(stored && String(stored).toLowerCase()) || PRIMARY_LOCALE;
    } catch (e2) {
      return PRIMARY_LOCALE;
    }
  }

  function mergeDeep(base, overlay) {
    if (base == null || overlay == null) return base;
    if (typeof overlay !== 'object' || Array.isArray(overlay)) return overlay;
    const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    for (const key of Object.keys(overlay)) {
      const b = base[key];
      const o = overlay[key];
      if (o !== undefined && typeof b === 'object' && b !== null && !Array.isArray(b) && typeof o === 'object' && o !== null && !Array.isArray(o)) {
        out[key] = mergeDeep(b, o);
      } else {
        out[key] = o;
      }
    }
    return out;
  }

  function getGateCopyBundle() {
    const loc = getActiveProposalLocale();
    if (loc !== 'en') return GATE_ONLY_COPY_HU;
    const en = window.PROPOSAL_TEXT && window.PROPOSAL_TEXT.en;
    const title = en && en.meta && typeof en.meta.title === 'string' ? en.meta.title : null;
    if (!title) return GATE_ONLY_COPY_HU;
    return mergeDeep(GATE_ONLY_COPY_HU, { lang: 'en', meta: { title } });
  }

  function ensureTextJs(onSuccess, onFailure) {
    if (
      window.PROPOSAL_TEXT &&
      typeof window.PROPOSAL_TEXT === 'object' &&
      window.PROPOSAL_TEXT[PRIMARY_LOCALE]
    ) {
      onSuccess();
      return;
    }
    const s = document.createElement('script');
    s.src = TEXT_SCRIPT_SRC;
    s.onload = function () {
      if (
        !window.PROPOSAL_TEXT ||
        typeof window.PROPOSAL_TEXT !== 'object' ||
        !window.PROPOSAL_TEXT[PRIMARY_LOCALE]
      ) {
        onFailure();
        return;
      }
      onSuccess();
    };
    s.onerror = function () {
      onFailure();
    };
    (document.head || document.documentElement).appendChild(s);
  }

  /** Section ids: must match nav hrefs and section id attributes. */
  const SECTION_IDS = Object.freeze(['situation', 'solutions', 'pricing', 'timeline']);

  /** Resolves dotted paths like "nav.link_understanding" on a locale bundle. */
  function getByPath(obj, path) {
    if (!obj || !path) return undefined;
    const parts = path.split('.');
    let cur = obj;
    for (const p of parts) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[p];
    }
    return cur;
  }

  /**
   * Applies data-i18n, data-i18n-html, data-i18n-attr (trusted HTML from text.js only).
   * @param {object} bundle
   * @param {ParentNode} [scopeRoot] document if omitted; use a subtree to limit updates.
   */
  function applyI18n(bundle, scopeRoot) {
    const scope = scopeRoot && typeof scopeRoot.querySelectorAll === 'function' ? scopeRoot : document;

    if (bundle.lang) {
      document.documentElement.setAttribute('lang', bundle.lang);
    }

    const title = getByPath(bundle, 'meta.title');
    if (typeof title === 'string') {
      document.title = title;
    }

    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getByPath(bundle, key);
      if (val !== undefined && val !== null) {
        el.textContent = String(val);
      }
    });

    scope.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = getByPath(bundle, key);
      if (val !== undefined && val !== null) {
        el.innerHTML = String(val);
      }
    });

    scope.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const raw = el.getAttribute('data-i18n-attr');
      if (!raw || !raw.includes('|')) return;
      const [attrName, path] = raw.split('|').map((s) => s.trim());
      const val = getByPath(bundle, path);
      if (val !== undefined && val !== null) {
        el.setAttribute(attrName, String(val));
      }
    });
  }

  /** PROPOSAL_PAGE_ZOOM — shared template logic. */
  const PAGE_ZOOM_STORAGE = 'proposal-page-zoom';

  function applyPageZoom(level) {
    const v = String(level);
    if (v === '0' || v === '') {
      document.documentElement.removeAttribute('data-page-zoom');
    } else {
      document.documentElement.setAttribute('data-page-zoom', v);
    }
  }

  function readSavedPageZoomLevel() {
    try {
      const L = localStorage.getItem(PAGE_ZOOM_STORAGE);
      if (L === '0' || L === '1' || L === '2') return L;
    } catch (e) {}
    try {
      const S = sessionStorage.getItem(PAGE_ZOOM_STORAGE);
      if (S === '0' || S === '1' || S === '2') return S;
    } catch (e2) {}
    return '0';
  }

  /**
   * Returns the CSS zoom multiplier currently applied to <html>.
   * Must stay in sync with the `html[data-page-zoom]` rules in proposal.css.
   */
  function getPageZoomFactor() {
    const attr = document.documentElement.getAttribute('data-page-zoom');
    if (attr === '1') return 1.14;
    if (attr === '2') return 1.28;
    return 1.0;
  }

  /**
   * Keeps --nav-h and --hero-min-h in sync so the hero always fills exactly
   * "one viewport minus the nav bar", even when a CSS zoom is active.
   *
   * `getBoundingClientRect()` and `window.innerHeight` both work in viewport CSS px
   * (post-zoom). But CSS custom properties written as `Xpx` live in the document's
   * coordinate space and are scaled *again* by the html zoom before painting, so we
   * must divide by the zoom factor when writing them.
   */
  function syncProposalViewportChrome() {
    const nav = document.getElementById('proposal-nav');
    if (!nav) return;
    const navViewportPx = nav.getBoundingClientRect().height; // viewport CSS px
    const vv = window.visualViewport;
    const vhViewportPx = vv && vv.height > 0 ? vv.height : window.innerHeight; // viewport CSS px
    const zoom = getPageZoomFactor();
    // Divide by zoom so the browser's own zoom brings them back to the right size.
    const root = document.documentElement.style;
    root.setProperty('--nav-h',      (navViewportPx / zoom) + 'px');
    root.setProperty('--hero-min-h', Math.max(0, (vhViewportPx - navViewportPx) / zoom) + 'px');
  }

  /** Apply saved zoom to <html> + range input; run on first paint (incl. password gate) and after boot. */
  function applySavedPageZoomFromStorage() {
    const level = readSavedPageZoomLevel();
    applyPageZoom(level);
    const range = document.getElementById('page-font-zoom');
    if (range && range.tagName === 'INPUT') {
      range.value = level;
    }
    requestAnimationFrame(syncProposalViewportChrome);
  }

  function initPageZoom(aria) {
    const steps = aria && Array.isArray(aria.zoom_step_descriptions) ? aria.zoom_step_descriptions : [];
    const root = document.querySelector('.nav-font-zoom');
    const range = document.getElementById('page-font-zoom');
    const trigger = document.getElementById('page-zoom-trigger');
    if (!root || !range || range.tagName !== 'INPUT') return;

    function syncPageZoomControl() {
      const v = String(range.value);
      const n = Number(v);
      range.setAttribute('aria-valuenow', v);
      range.setAttribute('aria-valuetext', steps[n] || steps[0] || '');
    }

    applySavedPageZoomFromStorage();
    syncPageZoomControl();

    let hasUserSetZoom = false;
    let hoverCloseTimer = null;

    function commitPageZoom() {
      hasUserSetZoom = true;
      applyPageZoom(range.value);
      syncPageZoomControl();
      try {
        localStorage.setItem(PAGE_ZOOM_STORAGE, range.value);
        sessionStorage.setItem(PAGE_ZOOM_STORAGE, range.value);
      } catch (e2) {}
      requestAnimationFrame(syncProposalViewportChrome);
    }

    function clearHoverCloseTimer() {
      if (hoverCloseTimer !== null) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
    }

    function blurZoomFocus() {
      const ae = document.activeElement;
      if (ae && root.contains(ae) && typeof ae.blur === 'function') {
        ae.blur();
      }
    }

    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) {
        clearHoverCloseTimer();
        root.classList.remove('nav-font-zoom--linger');
        blurZoomFocus();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (
        !root.classList.contains('nav-font-zoom--linger') &&
        !(document.activeElement && root.contains(document.activeElement))
      ) {
        return;
      }
      e.preventDefault();
      clearHoverCloseTimer();
      root.classList.remove('nav-font-zoom--linger');
      blurZoomFocus();
      if (trigger) trigger.focus();
    });

    function cancelLingerFromPointer() {
      clearHoverCloseTimer();
      root.classList.remove('nav-font-zoom--linger');
    }

    root.addEventListener('mouseenter', cancelLingerFromPointer);
    root.addEventListener('focusin', cancelLingerFromPointer);
    root.addEventListener('mouseleave', function () {
      if (!hasUserSetZoom) return;
      clearHoverCloseTimer();
      root.classList.add('nav-font-zoom--linger');
      hoverCloseTimer = setTimeout(function () {
        hoverCloseTimer = null;
        root.classList.remove('nav-font-zoom--linger');
        blurZoomFocus();
      }, 1000);
    });

    let zoomSliderActive = false;
    range.addEventListener('pointerdown', function () {
      zoomSliderActive = true;
    });
    function onZoomPointerUp() {
      if (!zoomSliderActive) return;
      zoomSliderActive = false;
      commitPageZoom();
    }
    document.addEventListener('pointerup', onZoomPointerUp);
    document.addEventListener('pointercancel', onZoomPointerUp);
    range.addEventListener('keyup', function (e) {
      if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === 'PageUp' ||
        e.key === 'PageDown'
      ) {
        commitPageZoom();
      }
    });

    root.querySelectorAll('[data-page-zoom-step]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const step = btn.getAttribute('data-page-zoom-step');
        if (step === '0' || step === '1' || step === '2') {
          range.value = step;
          commitPageZoom();
        }
      });
    });
  }

  /** PROPOSAL_REVEAL_ON_SCROLL */
  function initRevealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /** PROPOSAL_NAV_SCROLL */
  function createNavScrollState() {
    const nav = document.getElementById('proposal-nav');
    const navLinks = document.querySelectorAll('#proposal-nav .nav-links a');
    let navTall = true;

    if (!nav) {
      return {
        computeActiveSectionId() {
          return null;
        },
      };
    }

    /** Keep --nav-h / --hero-min-h in sync (nav tall/short, zoom, font reflow). */
    function syncNavHeightCssVar() {
      syncProposalViewportChrome();
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncNavHeightCssVar).observe(nav);
    }

    const vv = window.visualViewport;
    if (vv && typeof vv.addEventListener === 'function') {
      vv.addEventListener('resize', syncNavHeightCssVar);
    }

    function updateNavHeight() {
      const y = window.scrollY;
      const markerEl = document.getElementById(SECTION_IDS[0]);
      const secTop = markerEl ? markerEl.getBoundingClientRect().top + window.scrollY : 400;
      const collapseY = secTop - 72;
      const expandY = secTop - 120;
      if (navTall && y > collapseY) navTall = false;
      else if (!navTall && y < expandY) navTall = true;
      nav.classList.toggle('nav--tall', navTall);
      syncNavHeightCssVar();
    }

    function computeActiveSectionId() {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docBottom = document.documentElement.scrollHeight;
      if (scrollY + vh >= docBottom - 12) {
        return SECTION_IDS[SECTION_IDS.length - 1];
      }
      const marker = scrollY + Math.min(vh * 0.38, 280);
      let active = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) active = id;
      }
      return active;
    }

    function updateActiveSection() {
      const active = computeActiveSectionId();
      navLinks.forEach((a) => {
        a.classList.toggle('active', active != null && a.getAttribute('href') === '#' + active);
      });
    }

    function onScroll() {
      updateNavHeight();
      updateActiveSection();
    }

    updateNavHeight();
    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      updateNavHeight();
      updateActiveSection();
    });

    return { computeActiveSectionId };
  }

  function initKeyboardSectionNav(computeActiveSectionId) {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const activeId = computeActiveSectionId();
      let currentIdx = activeId ? SECTION_IDS.indexOf(activeId) : -1;
      let targetIdx = null;
      if (e.key === 'ArrowRight') {
        targetIdx = currentIdx < SECTION_IDS.length - 1 ? currentIdx + 1 : null;
        if (currentIdx === -1) targetIdx = 0;
      } else {
        if (currentIdx === 0) {
          const hero = document.getElementById('hero');
          if (hero) {
            e.preventDefault();
            hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }
        targetIdx = currentIdx > 0 ? currentIdx - 1 : null;
      }
      if (targetIdx !== null) {
        e.preventDefault();
        document.getElementById(SECTION_IDS[targetIdx]).scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /** PROPOSAL_GANTT — labels/rows from text.js gantt. */
  function initGanttChart(gantt) {
    if (!gantt || !Array.isArray(gantt.rows)) return;

    function readGanttWeeks() {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--gantt-weeks').trim();
      const n = parseInt(raw, 10);
      return Number.isFinite(n) && n > 0 ? n : 8;
    }

    const TOTAL_WEEKS = readGanttWeeks();
    const weekPrefix = typeof gantt.week_prefix === 'string' ? gantt.week_prefix : 'W';
    const rows = gantt.rows;

    function weekLabel(weekIdx) {
      return weekPrefix + (weekIdx + 1);
    }

    function clampWeek(w) {
      return Math.max(0, Math.min(TOTAL_WEEKS - 1, w));
    }

    const chart = document.getElementById('gantt-chart');
    if (!chart) return;

    const header = document.createElement('div');
    header.className = 'gantt-header';
    for (let w = 0; w < TOTAL_WEEKS; w++) {
      const cell = document.createElement('div');
      cell.className = 'gantt-week';
      cell.textContent = weekLabel(w);
      header.appendChild(cell);
    }
    chart.appendChild(header);

    rows.forEach((rowData) => {
      const row = document.createElement('div');
      row.className = 'gantt-row';

      const labelEl = document.createElement('div');
      labelEl.className = 'gantt-label';
      labelEl.innerHTML = '<div class="gantt-label-name">' + rowData.label + '</div>';
      row.appendChild(labelEl);

      const track = document.createElement('div');
      track.className = 'gantt-track';

      for (let w = 0; w < TOTAL_WEEKS; w++) {
        const cell = document.createElement('div');
        cell.className = 'gantt-track-cell';
        track.appendChild(cell);
      }

      (rowData.bars || []).forEach((seg) => {
        let s = clampWeek(seg.start);
        let e = clampWeek(seg.end);
        if (e < s) {
          const t = s;
          s = e;
          e = t;
        }
        const spanWeeks = e - s + 1;
        const leftPct = (s / TOTAL_WEEKS) * 100;
        const widthPct = (spanWeeks / TOTAL_WEEKS) * 100;
        const bar = document.createElement('div');
        bar.className = 'gantt-bar ' + (seg.type || 'dev');
        bar.style.left = 'calc(' + leftPct + '% + 4px)';
        bar.style.width = 'calc(' + widthPct + '% - 8px)';
        const label = document.createElement('span');
        label.className = 'gantt-bar__label';
        label.textContent = seg.bar != null ? seg.bar : rowData.label;
        bar.appendChild(label);
        track.appendChild(bar);
      });

      row.appendChild(track);
      chart.appendChild(row);
    });
  }

  /** PROPOSAL_SITUATION_GEOMETRY */
  function initSituationGeometry() {
    const geom = document.querySelector('.section-situation-geom');
    if (!geom) return;

    const onScroll = () => {
      const rect = geom.getBoundingClientRect();
      const centerDist = window.innerHeight / 2 - (rect.top + rect.height / 2);
      geom.style.setProperty('--scroll-rot', centerDist * 0.05 + 'deg');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /** Boot */
  function getMessages() {
    const copy = window.PROPOSAL_TEXT;
    if (!copy || typeof copy !== 'object') {
      throw new Error('proposal: expected window.PROPOSAL_TEXT from text.js');
    }
    const primary = copy[PRIMARY_LOCALE];
    if (!primary) {
      throw new Error('proposal: missing locale "' + PRIMARY_LOCALE + '" in text.js');
    }
    const loc = getActiveProposalLocale();
    if (loc === PRIMARY_LOCALE) return primary;
    const overlay = copy[loc];
    if (!overlay || typeof overlay !== 'object') return primary;
    return mergeDeep(primary, overlay);
  }

  /**
   * Persist locale and re-apply visible strings + document title. Call after adding a language control.
   * Partial locales (e.g. only `meta.title` in `en`) merge onto `hu`; rebuild gantt etc. if you add those keys later.
   */
  function setProposalLocale(next) {
    const n = normalizeProposalLocale(next && String(next).toLowerCase());
    if (!n) return false;
    try {
      localStorage.setItem(PROPOSAL_LANG_STORAGE_KEY, n);
    } catch (e) {}
    const gate = document.getElementById('password-gate');
    const gateVisible = gate && !gate.hidden;
    if (gateVisible) {
      applyI18n(getGateCopyBundle());
      return true;
    }
    if (window.PROPOSAL_TEXT && window.PROPOSAL_TEXT[PRIMARY_LOCALE]) {
      try {
        const messages = getMessages();
        applyI18n(messages);
        initPageZoom(messages.aria);
      } catch (e2) {}
    }
    return true;
  }

  window.PROPOSAL_I18N = {
    getLocale: getActiveProposalLocale,
    setLocale: setProposalLocale,
  };

  function bootProposal() {
    const messages = getMessages();
    applyI18n(messages);
    initPageZoom(messages.aria);
    initRevealOnScroll();
    const navState = createNavScrollState();
    initKeyboardSectionNav(navState.computeActiveSectionId);
    initSituationGeometry();
    initGanttChart(messages.gantt);
  }

  function onTextLoadFailure() {
    console.error('proposal: failed to load or parse text.js');
    const main = document.getElementById('proposal-main');
    if (main) main.hidden = false;
    alert(
      'Nem sikerült betölteni a javaslat szövegét (text.js). Ellenőrizze, hogy a fájl az oldal mappájában van-e.'
    );
  }

  function runBootAfterTextLoaded() {
    ensureTextJs(bootProposal, onTextLoadFailure);
  }

  function initPasswordGateLocked() {
    const gate = document.getElementById('password-gate');
    const main = document.getElementById('proposal-main');
    if (!gate || !main) return false;

    main.hidden = true;
    gate.hidden = false;
    gate.removeAttribute('aria-hidden');
    document.documentElement.classList.add('gate-open');

    function paintGateI18n() {
      applyI18n(getGateCopyBundle());
    }

    const siteNav = document.getElementById('proposal-nav');

    function wirePasswordGateForm() {
      if (siteNav) siteNav.setAttribute('inert', '');

      const form = document.getElementById('password-gate-form');
      const input = document.getElementById('password');
      const errEl = document.getElementById('password-gate-error');
      if (!form || input == null || input.tagName !== 'INPUT') {
        main.hidden = false;
        hidePasswordGate(gate);
        return false;
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (input.value === PROPOSAL_PASSWORD) {
          try {
            sessionStorage.setItem(UNLOCK_SESSION_KEY, 'true');
          } catch (e2) {}
          errEl.hidden = true;
          errEl.textContent = '';
          input.value = '';
          hidePasswordGate(gate);
          main.hidden = false;
          runBootAfterTextLoaded();
        } else {
          const msg = getByPath(getGateCopyBundle(), 'password.error');
          errEl.textContent = msg !== undefined && msg !== null ? String(msg) : 'Hibás jelszó';
          errEl.hidden = false;
          input.value = '';
        }
      });

      input.addEventListener('input', function () {
        errEl.hidden = true;
      });

      return true;
    }

    function paintGateAndWire() {
      paintGateI18n();
      return wirePasswordGateForm();
    }

    if (getActiveProposalLocale() === 'en') {
      ensureTextJs(
        function () {
          if (!paintGateAndWire()) runBootAfterTextLoaded();
        },
        function () {
          if (!paintGateAndWire()) runBootAfterTextLoaded();
        }
      );
      return true;
    }

    return paintGateAndWire();
  }

  const gate = document.getElementById('password-gate');
  const main = document.getElementById('proposal-main');

  applySavedPageZoomFromStorage();

  if (!gate || !main) {
    runBootAfterTextLoaded();
  } else if (isProposalUnlocked()) {
    hidePasswordGate(gate);
    main.hidden = false;
    runBootAfterTextLoaded();
  } else if (!initPasswordGateLocked()) {
    runBootAfterTextLoaded();
  }
})();
