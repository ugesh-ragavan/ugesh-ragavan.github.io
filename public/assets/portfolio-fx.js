/* ═══════════════════════════════════════════════════════════════
   Portfolio FX Engine — Comet-Tail Ribbon Cursor, Scroll Reveals,
   Tabular Count-Ups, Dual-Persona Spectrum, Chapter Rail & Veil
   Zero external dependencies · Reduced-motion & touch safe
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ── 1. 3D Book Page-Turn Transition with Studio Camera Movement ──
  const CHAPTERS = {
    home: { order: 0, num: 'INDEX', folio: 'Cover', title: 'Ugesh Ragavan', sub: 'Portfolio Hub' },
    engineer: { order: 1, num: 'CHAPTER 01', folio: '01 · Engineer', title: 'Engineer', sub: 'Data & Cloud Systems' },
    creator: { order: 2, num: 'CHAPTER 02', folio: '02 · Creator', title: 'Creator OS', sub: 'Film, Art & Music' }
  };

  function detectChapter(urlLike) {
    const s = String(urlLike || '').toLowerCase();
    if (s.includes('engineer.html')) return 'engineer';
    if (s.includes('creator.html')) return 'creator';
    if (s.includes('home.html')) return 'home';
    return 'home';
  }

  const currentChapter = detectChapter(window.location.pathname);

  const veil = document.createElement('div');
  veil.id = 'fx-page-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML =
    '<div class="fx-book-desk"></div>' +
    '<div class="fx-book-camera">' +
    '<div class="fx-book-under">' +
    '<div class="fx-book-under-paper"></div>' +
    '<div class="fx-book-cast-shadow"></div>' +
    '<div class="fx-book-spine-gutter"></div>' +
    '<div class="fx-chapter-spread">' +
    '<div class="fx-chapter-num"></div>' +
    '<div class="fx-chapter-rule"></div>' +
    '<div class="fx-chapter-title"></div>' +
    '<div class="fx-chapter-sub"></div>' +
    '</div>' +
    '</div>' +
    '<div class="fx-book-leaf fx-book-leaf--trail2"></div>' +
    '<div class="fx-book-leaf fx-book-leaf--trail1"></div>' +
    '<div class="fx-book-leaf fx-book-leaf--hero">' +
    '<div class="fx-leaf-face fx-leaf-front">' +
    '<div class="fx-leaf-grain"></div>' +
    '<div class="fx-leaf-sheen"></div>' +
    '<div class="fx-leaf-edge-tint"></div>' +
    '<div class="fx-leaf-folio fx-leaf-folio--from"></div>' +
    '</div>' +
    '<div class="fx-leaf-face fx-leaf-back">' +
    '<div class="fx-leaf-grain"></div>' +
    '<div class="fx-leaf-back-sheen"></div>' +
    '<div class="fx-leaf-folio fx-leaf-folio--to"></div>' +
    '</div>' +
    '</div>' +
    '</div>';

  const chNum = veil.querySelector('.fx-chapter-num');
  const chTitle = veil.querySelector('.fx-chapter-title');
  const chSub = veil.querySelector('.fx-chapter-sub');
  const folioFrom = veil.querySelector('.fx-leaf-folio--from');
  const folioTo = veil.querySelector('.fx-leaf-folio--to');

  function applyBookMeta(fromKey, destKey, dirOverride) {
    const fromMeta = CHAPTERS[fromKey] || CHAPTERS.home;
    const toMeta = CHAPTERS[destKey] || CHAPTERS.home;
    const dir = dirOverride || (toMeta.order >= fromMeta.order ? 'fwd' : 'back');
    veil.setAttribute('data-dest', destKey);
    veil.setAttribute('data-dir', dir);
    if (chNum) chNum.textContent = toMeta.num;
    if (chTitle) chTitle.textContent = toMeta.title;
    if (chSub) chSub.textContent = toMeta.sub;
    if (folioFrom) folioFrom.textContent = fromMeta.folio;
    if (folioTo) folioTo.textContent = toMeta.folio;
    return dir;
  }

  function resetVeil() {
    veil.classList.remove('is-leaving', 'is-entering', 'is-opening', 'is-active', 'is-instant');
  }

  if (!prefersReduced) {
    document.body.appendChild(veil);

    // Arrival handoff: camera dollies smoothly into the opened page
    let pending = null;
    try {
      const raw = sessionStorage.getItem('ugesh-fx-dest');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dest && Date.now() - (parsed.ts || 0) < 8000) {
          pending = parsed;
        }
        sessionStorage.removeItem('ugesh-fx-dest');
      }
    } catch (_) {}

    if (pending) {
      applyBookMeta(pending.from || 'home', pending.dest, pending.dir || 'fwd');
      veil.classList.add('is-instant', 'is-entering', 'is-active');
      void veil.offsetWidth;
      requestAnimationFrame(() => {
        veil.classList.remove('is-instant');
        setTimeout(() => {
          veil.classList.add('is-opening');
          setTimeout(resetVeil, 680);
        }, 120);
      });
    }

    window.addEventListener('pageshow', (ev) => {
      if (ev.persisted) resetVeil();
    });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      const raw = link.getAttribute('href') || '';
      if (!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/i.test(raw)) return;
      if (!/\.html($|[?#])/i.test(raw)) return;
      try {
        const destUrl = new URL(raw, window.location.href);
        if (destUrl.origin !== window.location.origin) return;
        if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search) return;

        const destKey = detectChapter(destUrl.pathname);
        e.preventDefault();
        const dir = applyBookMeta(currentChapter, destKey);
        try {
          sessionStorage.setItem(
            'ugesh-fx-dest',
            JSON.stringify({ from: currentChapter, dest: destKey, dir, ts: Date.now() })
          );
        } catch (_) {}

        veil.classList.remove('is-instant', 'is-entering', 'is-opening');
        veil.classList.add('is-leaving');
        void veil.offsetWidth;
        requestAnimationFrame(() => veil.classList.add('is-active'));

        setTimeout(() => {
          window.location.href = destUrl.href;
        }, 680);
        setTimeout(resetVeil, 2600);
      } catch (_) {}
    });
  }


  // ── 2. Tapered Comet-Tail Ribbon Cursor (Desktop Fine Pointer Only) ──
  if (finePointer && !prefersReduced) {
    const canvas = document.createElement('canvas');
    canvas.id = 'fx-comet-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = vw + 'px';
      canvas.style.height = vh + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const MAX_POINTS = 26;
    const points = [];
    const ripples = [];
    const target = { x: vw / 2, y: vh / 2 };
    const head = { x: vw / 2, y: vh / 2 };
    let hasMoved = false;
    let isHoveringInteractive = false;
    let isSuppressed = false;
    let rafId = null;
    let lastMoveTime = 0;

    // Color state (interpolates smoothly between Engineer Cyan & Creator Amber/Pink)
    const currColor = { r: 56, g: 189, b: 248 };
    const currTail = { r: 129, g: 140, b: 248 };

    function getTargetPalette() {
      const isLight =
        document.documentElement.classList.contains('theme-light') ||
        document.body.classList.contains('theme-light');
      const isCyber = document.body.classList.contains('theme-cyber');
      const persona =
        document.body.getAttribute('data-fx-persona') ||
        document.body.getAttribute('data-mood') ||
        'default';

      if (isCyber) {
        return { h: [0, 240, 255], t: [255, 0, 127], alpha: 0.92 };
      }
      if (persona === 'engineer') {
        return isLight
          ? { h: [3, 105, 161], t: [37, 99, 235], alpha: 0.72 }
          : { h: [0, 210, 255], t: [37, 99, 235], alpha: 0.9 };
      }
      if (persona === 'creator') {
        return isLight
          ? { h: [234, 88, 12], t: [219, 39, 119], alpha: 0.74 }
          : { h: [255, 123, 0], t: [255, 0, 127], alpha: 0.9 };
      }
      if (document.body.getAttribute('data-fx-page') === 'engineer') {
        return isLight
          ? { h: [29, 78, 216], t: [3, 105, 161], alpha: 0.72 }
          : { h: [56, 189, 248], t: [37, 99, 235], alpha: 0.88 };
      }
      return isLight
        ? { h: [15, 23, 42], t: [3, 105, 161], alpha: 0.62 }
        : { h: [125, 211, 252], t: [168, 85, 247], alpha: 0.86 };
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function schedule() {
      if (rafId == null) rafId = requestAnimationFrame(tick);
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        target.x = e.clientX;
        target.y = e.clientY;
        lastMoveTime = performance.now();

        if (!hasMoved) {
          hasMoved = true;
          head.x = target.x;
          head.y = target.y;
          canvas.classList.add('is-active');
        }

        const el = e.target;
        isSuppressed = !!(el && el.closest && el.closest('input, textarea, select, iframe, [contenteditable="true"]'));
        isHoveringInteractive = !!(
          el &&
          el.closest &&
          el.closest('a, button, [role="tab"], .desktop-icon, .project-card, .dock-cell, .fx-spec-btn')
        );

        // Allow hover-zone color shift on persona portals
        if (el && el.closest) {
          const pCard = el.closest('[data-persona]');
          if (pCard) {
            document.body.setAttribute('data-fx-persona', pCard.getAttribute('data-persona'));
          } else if (document.body.getAttribute('data-fx-lock-persona') !== 'true') {
            document.body.removeAttribute('data-fx-persona');
          }
        }
        schedule();
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (isSuppressed) return;
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.55 });
        schedule();
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      canvas.classList.remove('is-active');
    });
    document.addEventListener('pointerenter', () => {
      if (hasMoved) canvas.classList.add('is-active');
    });

    function tick(now) {
      rafId = null;
      ctx.clearRect(0, 0, vw, vh);

      const pal = getTargetPalette();
      currColor.r = lerp(currColor.r, pal.h[0], 0.12);
      currColor.g = lerp(currColor.g, pal.h[1], 0.12);
      currColor.b = lerp(currColor.b, pal.h[2], 0.12);
      currTail.r = lerp(currTail.r, pal.t[0], 0.12);
      currTail.g = lerp(currTail.g, pal.t[1], 0.12);
      currTail.b = lerp(currTail.b, pal.t[2], 0.12);

      // Ease head toward pointer
      const dx = target.x - head.x;
      const dy = target.y - head.y;
      head.x += dx * 0.42;
      head.y += dy * 0.42;

      points.unshift({ x: head.x, y: head.y });
      const idleMs = now - lastMoveTime;
      const targetLen = idleMs > 120 ? Math.max(0, points.length - 1.5) : MAX_POINTS;
      while (points.length > targetLen) points.pop();

      if (!isSuppressed && points.length > 1) {
        const cr = Math.round(currColor.r);
        const cg = Math.round(currColor.g);
        const cb = Math.round(currColor.b);
        const tr = Math.round(currTail.r);
        const tg = Math.round(currTail.g);
        const tb = Math.round(currTail.b);

        // Draw smooth tapered comet ribbon segments
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < points.length - 1; i++) {
          const p0 = points[i];
          const p1 = points[i + 1];
          const ratio = 1 - i / points.length;
          const r = Math.round(lerp(tr, cr, ratio));
          const g = Math.round(lerp(tg, cg, ratio));
          const b = Math.round(lerp(tb, cb, ratio));
          const width = (isHoveringInteractive ? 11.5 : 8.5) * Math.pow(ratio, 1.35);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${ratio * ratio * pal.alpha * 0.65})`;
          ctx.lineWidth = Math.max(0.6, width);
          ctx.stroke();
        }

        // Crisp luminous comet head + subtle hover flare ring
        const speed = Math.min(Math.hypot(dx, dy), 30);
        const headRadius = (isHoveringInteractive ? 5.5 : 3.6) + speed * 0.06;
        ctx.beginPath();
        ctx.arc(head.x, head.y, headRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${pal.alpha * 0.92})`;
        ctx.fill();

        if (isHoveringInteractive) {
          ctx.beginPath();
          ctx.arc(head.x, head.y, 15, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${pal.alpha * 0.45})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      // Click ripples
      const cr = Math.round(currColor.r);
      const cg = Math.round(currColor.g);
      const cb = Math.round(currColor.b);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha *= 0.91;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(i, 1);
      }

      const stillMoving = Math.hypot(target.x - head.x, target.y - head.y) > 0.35;
      if (stillMoving || points.length > 0 || ripples.length > 0) {
        schedule();
      }
    }
  }

  // ── 3. Progressive Scroll-Driven Storytelling Reveals ──
  const revealNodes = Array.from(document.querySelectorAll('[data-fx-reveal]'));
  if (revealNodes.length && !prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('fx-ready');
    revealNodes.forEach((el) => el.classList.add('fx-reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fx-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('fx-in');
      } else {
        io.observe(el);
      }
    });

    // Safety fallback: ensure nothing stays hidden after initial scrolling settles
    window.addEventListener(
      'scroll',
      () => {
        revealNodes.forEach((el) => {
          if (!el.classList.contains('fx-in') && el.getBoundingClientRect().top < window.innerHeight + 60) {
            el.classList.add('fx-in');
          }
        });
      },
      { passive: true }
    );
  }

  // ── 4. One-Shot Tabular Count-Up Proof Metrics ──
  const countNodes = Array.from(document.querySelectorAll('[data-count-target]'));
  if (countNodes.length && !prefersReduced && 'IntersectionObserver' in window) {
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          countIO.unobserve(el);
          if (el.dataset.fxCounted === '1') return;
          el.dataset.fxCounted = '1';

          const targetVal = parseFloat(el.dataset.countTarget);
          const decimals = parseInt(el.dataset.countDecimals || '0', 10);
          const suffix = el.dataset.countSuffix || '';
          const prefix = el.dataset.countPrefix || '';
          if (Number.isNaN(targetVal)) return;

          const start = performance.now();
          const duration = 900;
          el.style.fontVariantNumeric = 'tabular-nums';

          function step(ts) {
            const p = Math.min(1, (ts - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = targetVal * eased;
            el.textContent = prefix + val.toFixed(decimals) + suffix;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = prefix + targetVal.toFixed(decimals) + suffix;
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );
    countNodes.forEach((el) => countIO.observe(el));
  }

  // ── 5. Engineer Page: Chapter Rail Sync & Subtle Hero Parallax ──
  const railLinks = Array.from(document.querySelectorAll('.fx-chapter-link[href^="#"]'));
  if (railLinks.length) {
    const sections = railLinks
      .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
      .filter((item) => item.el);

    function updateRail() {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let active = sections[0];
      for (const item of sections) {
        if (item.el.offsetTop <= marker) active = item;
      }
      railLinks.forEach((l) => l.classList.remove('is-active'));
      if (active) active.link.classList.add('is-active');
    }
    let railTick = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!railTick) {
          railTick = true;
          requestAnimationFrame(() => {
            updateRail();
            railTick = false;
          });
        }
      },
      { passive: true }
    );
    updateRail();
  }

  const heroPortrait = document.getElementById('heroPortrait');
  if (heroPortrait && finePointer && !prefersReduced) {
    const img = heroPortrait.querySelector('img');
    if (img) {
      let pxTick = false;
      window.addEventListener(
        'scroll',
        () => {
          if (pxTick) return;
          pxTick = true;
          requestAnimationFrame(() => {
            const y = Math.min(window.scrollY, 640);
            img.style.transform = `scale(1.04) translateY(${y * 0.06}px)`;
            pxTick = false;
          });
        },
        { passive: true }
      );
    }
  }

  // ── 6. Main Hub: Interactive Dual-Persona Spectrum Centerpiece ──
  const spectrum = document.getElementById('fxSpectrum');
  if (spectrum) {
    const slider = document.getElementById('fxSpectrumSlider');
    const readout = document.getElementById('fxSpectrumReadout');
    const copy = document.getElementById('fxSpectrumCopy');
    const stage = document.querySelector('.persona-stage');
    const specBtns = Array.from(spectrum.querySelectorAll('.fx-spec-btn'));

    function applySpectrum(val) {
      const v = Math.max(0, Math.min(100, Number(val)));
      if (slider && String(slider.value) !== String(v)) slider.value = String(v);
      const zone = v <= 33 ? 'engineer' : v >= 67 ? 'creator' : 'balanced';

      spectrum.setAttribute('data-zone', zone);
      if (readout) {
        const engPct = 100 - v;
        const crePct = v;
        readout.textContent = `${engPct}% Engineering · ${crePct}% Creative`;
      }
      if (copy) {
        if (zone === 'engineer') {
          copy.innerHTML =
            '<strong>Systems &amp; Scale:</strong> Azure Data Factory, Databricks, PySpark &amp; Delta Lake pipelines engineered for banking and insurance reliability.';
        } else if (zone === 'creator') {
          copy.innerHTML =
            '<strong>Story &amp; Craft:</strong> Acrylic canvases, short films, Tamil poetry, debut music, and interactive OS worlds built for human delight.';
        } else {
          copy.innerHTML =
            '<strong>Balanced Dual-Core:</strong> Equal parts cloud data architect and visual storyteller — slide or tap to spotlight either world.';
        }
      }
      specBtns.forEach((b) => {
        const active = b.getAttribute('data-val') === String(zone === 'engineer' ? 0 : zone === 'creator' ? 100 : 50);
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (stage) {
        stage.classList.toggle('fx-focus-engineer', zone === 'engineer');
        stage.classList.toggle('fx-focus-creator', zone === 'creator');
      }
      if (zone === 'balanced') {
        document.body.removeAttribute('data-fx-lock-persona');
        document.body.removeAttribute('data-fx-persona');
        if (typeof window.setMood === 'function') window.setMood('default');
      } else {
        document.body.setAttribute('data-fx-lock-persona', 'true');
        document.body.setAttribute('data-fx-persona', zone);
        if (typeof window.setMood === 'function') window.setMood(zone);
      }

      // Two-way sync with the gliding All | Engineer | Creator top-bar control
      const targetLens = zone === 'balanced' ? 'all' : zone;
      const lensCtrl = document.getElementById('lensControl');
      if (lensCtrl && lensCtrl.getAttribute('data-active-lens') !== targetLens) {
        lensCtrl.setAttribute('data-active-lens', targetLens);
        const matchBtn = lensCtrl.querySelector(`.lens-btn[data-lens="${targetLens}"]`);
        lensCtrl.querySelectorAll('.lens-btn').forEach((b) => {
          const act = b === matchBtn;
          b.classList.toggle('active', act);
          b.setAttribute('aria-selected', String(act));
        });
        if (typeof window.positionLensGlider === 'function') window.positionLensGlider(matchBtn);
        document.querySelectorAll('[data-persona]').forEach((el) => {
          const p = el.getAttribute('data-persona');
          el.classList.toggle('lens-dimmed', targetLens !== 'all' && p !== targetLens);
        });
      }
    }

    if (slider) {
      slider.addEventListener('input', (e) => applySpectrum(e.target.value));
    }
    specBtns.forEach((btn) => {
      btn.addEventListener('click', () => applySpectrum(btn.getAttribute('data-val')));
    });
    applySpectrum(50);
  }
})();
