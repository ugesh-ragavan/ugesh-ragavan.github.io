/**
 * ═══════════════════════════════════════════════════════════════════════
 * SATHYA ATHA · 56 — MODERN INTERACTIVE ENGINE
 *
 * TO ADD YOUR 15 IMAGE LINKS:
 * Paste each URL (https://... or relative path) into `image` below.
 * ═══════════════════════════════════════════════════════════════════════
 */

const BOOK_SLIDES = [
  {
    id: 1,
    section: 'Intro · Dawn & Sun',
    startTime: 6.0,    // 0:00–0:06 shows the Front Cover during whistle intro!
    endTime: 10.5,
    image: 'assets/book/page-01.jpg',
    caption: 'Dawn & Sun',
    lyrics: ['அடடா, விடிஞ்சாச்சு…', 'சூரியனும் தெரிஞ்சாச்சு,']
  },
  {
    id: 2,
    section: 'Intro · Gratitude & Dance',
    startTime: 10.5,
    endTime: 15.0,
    image: 'assets/book/page-02.jpg',
    caption: 'Gratitude & Dance',
    lyrics: ['இப்ப நன்றி சொல்லி ஆடி வராங்க,', 'சத்யா அத்தா!']
  },
  {
    id: 3,
    section: 'Intro · Breeze & Koel',
    startTime: 15.0,
    endTime: 22.0,
    image: 'assets/book/page-03.jpg',
    caption: 'Breeze & Koel',
    lyrics: ['இங்க காத்தும் குயிலும்', 'வணக்கம் வைக்குது இவங்கள்ட்ட']
  },
  {
    id: 4,
    section: 'Verse 1 · Joy Around Us',
    startTime: 22.0,
    endTime: 31.0,
    image: 'assets/book/page-04.jpg',
    caption: 'Joy Around Us',
    lyrics: [
      'எத்தன சந்தோசம் நம்மள சுத்தி இருக்கு,',
      'அத்தன அன்புக்கும் இன்னும் சக்தி இருக்கு,'
    ]
  },
  {
    id: 5,
    section: 'Verse 1 · Earth & Wishes',
    startTime: 31.0,
    endTime: 40.0,
    image: 'assets/book/page-05.jpg',
    caption: 'Earth & Wishes',
    lyrics: [
      'இத்தன ஆனந்தம் இந்த மண்ணில் இருக்கு!',
      'எத்தன விஷ் சொன்னாலும் கம்மி உனக்கு!'
    ]
  },
  {
    id: 6,
    section: 'Chorus · Singing Flowers',
    startTime: 40.0,
    endTime: 44.5,
    image: 'assets/book/page-06.jpg',
    caption: 'Singing Flowers',
    lyrics: ['லாலலா... லாலலா...', 'பூக்கள் பாடட்டும்,']
  },
  {
    id: 7,
    section: 'Chorus · Colors & Dreams',
    startTime: 44.5,
    endTime: 57.0,
    image: 'assets/book/page-07.jpg',
    caption: 'Colors & Dreams',
    lyrics: [
      'ஆயிரம் வண்ணம் வானில் ஆடட்டும்!',
      'கனவுகள் யாவும் இன்று கையில் சேரட்டும்,',
      'காலமும் உங்கள் பக்கம் நின்னு வாழ்த்தட்டும்!'
    ]
  },
  {
    id: 8,
    section: 'Interlude',
    startTime: 57.0,
    endTime: 83.0,
    image: 'assets/book/page-08.jpg',
    caption: 'Quiet Reflection',
    isInterlude: true,
    lyrics: ['♪ இசை இடைவேளை ♪', 'Quiet Reflection']
  },
  {
    id: 9,
    section: 'Verse 2 · Looking Forward',
    startTime: 83.0,
    endTime: 92.0,
    image: 'assets/book/page-09.jpg',
    caption: 'Looking Forward',
    lyrics: [
      'நடந்ததை நாம் நாளும் நினைக்க',
      'நடப்பதைப் பார் என்று சொன்னதார்?',
      'இதழ் இரண்டும் சிரிப்பை மறக்க',
      'மீண்டும் சிரிக்க வைத்ததார்?'
    ]
  },
  {
    id: 10,
    section: 'Verse 2 · Koel & Peacock',
    startTime: 92.0,
    endTime: 96.5,
    image: 'assets/book/page-10.jpg',
    caption: 'Koel & Peacock',
    lyrics: [
      'குயில் இசைக்க, மயில் ஆட — அடடா!',
      '“உலகம் அழகு” என்று சொன்னதார்?'
    ]
  },
  {
    id: 11,
    section: "Verse 2 · Nature's Conversation",
    startTime: 96.5,
    endTime: 101.0,
    image: 'assets/book/page-11.jpg',
    caption: "Nature's Conversation",
    lyrics: [
      'சூரியன் சிரிக்க, பூவிதழ் விரிக்க,',
      'இயற்கையோடு பேசிக் கொண்டதார்?'
    ]
  },
  {
    id: 12,
    section: 'Pre-Chorus · Honey Voice',
    startTime: 101.0,
    endTime: 144.0,
    image: 'assets/book/page-12.jpg',
    caption: 'Honey Voice',
    lyrics: [
      'யார் அவள், பூமகள்? பேர் கேட்க ஏனிந்த ஆவல்?',
      'யார் அவள், தேன்குரல்? ஆள் பார்க்க ஏனிந்த ஆவல்?'
    ]
  },
  {
    id: 13,
    section: 'Bridge · Festive Beat',
    startTime: 144.0,
    endTime: 153.0,
    image: 'assets/book/page-13.jpg',
    caption: 'Festive Beat',
    lyrics: [
      'தாளம் போடு, மேளம் தட்டு,',
      'ஆடிப் பாடி கொண்டாடு,',
      'இன்னைக்குத்தான் ஜாலி நாளு,',
      'கவலையெல்லாம் விட்டோடு!'
    ]
  },
  {
    id: 14,
    section: 'Chorus Reprise · Time Blessing',
    startTime: 153.0,
    endTime: 171.0,
    image: 'assets/book/page-14.jpg',
    caption: 'Time Blessing',
    lyrics: [
      'லாலலா... லாலலா... பூக்கள் பாடட்டும்,',
      'ஆயிரம் வண்ணம் வானில் ஆடட்டும்!',
      'கனவுகள் யாவும் இன்று கையில் சேரட்டும்,',
      'காலம் நம் பக்கம் நின்று வாழ்த்தட்டும்!'
    ]
  },
  {
    id: 15,
    section: 'Outro · Gentle Fade',
    startTime: 171.0,
    endTime: 185.0,
    image: 'assets/book/page-15.jpg',
    caption: 'Gentle Fade',
    lyrics: ['லாலலா... லாலலா...', 'இனிய பிறந்தநாள் சத்யா அத்த!']
  }
];

const FLOWER_ASSETS = [
  'assets/flowers/marigold.png',
  'assets/flowers/rose-peony.png',
  'assets/flowers/sunflower.png',
  'assets/flowers/hibiscus-orchid.png',
  'assets/flowers/hydrangea-peach.png'
];

const PAGE_WIDTH = 640;
const PAGE_HEIGHT = 430;
const OPEN_BOOK_WIDTH = PAGE_WIDTH * 2;
const TOTAL_PAGES = BOOK_SLIDES.length * 2 + 2;

document.addEventListener('DOMContentLoaded', () => {
  const screenCandle = document.getElementById('screen-candle');
  const screenGarden = document.getElementById('screen-garden');
  const screenBook = document.getElementById('screen-book');
  const flameOverlay = document.getElementById('flame-spread-overlay');
  const emberCanvas = document.getElementById('ember-canvas');

  const flamesRow = document.getElementById('flames-row');
  const btnStartBlow = document.getElementById('btn-start-blow');
  const blowActivePanel = document.getElementById('blow-active-panel');
  const btnFinishBlow = document.getElementById('btn-finish-blow');
  const breathMeterFill = document.getElementById('breath-meter-fill');
  const breathStatus = document.getElementById('breath-status');
  const candleHint = document.getElementById('candle-hint');

  const flyingLayer = document.getElementById('flying-flowers-layer');
  const bunchLayer = document.getElementById('bunch-flowers-layer');
  const gardenCard = document.getElementById('garden-card');
  const scrollCue = document.getElementById('scroll-cue');
  const gardenProgressBar = document.getElementById('garden-progress-bar');
  const btnSurprise = document.getElementById('btn-surprise');

  const bookEl = document.getElementById('book');
  const bookScaler = document.getElementById('book-scaler');
  const btnBackGarden = document.getElementById('btn-back-garden');
  const topEq = document.getElementById('top-eq');
  const syncBtn = document.getElementById('sync-btn');
  const syncText = document.getElementById('sync-text');
  const soundBtn = document.getElementById('sound-btn');
  const soundText = document.getElementById('sound-text');
  const zoomBtn = document.getElementById('zoom-btn');
  const zoomText = document.getElementById('zoom-text');

  const audioEl = document.getElementById('birthday-audio');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const trackSlider = document.getElementById('track-slider');
  const sliderMarkers = document.getElementById('slider-markers');
  const timeCurrent = document.getElementById('time-current');
  const timeTotal = document.getElementById('time-total');
  const dockNowSection = document.getElementById('dock-now-section');
  const btnPrevPage = document.getElementById('btn-prev-page');
  const btnNextPage = document.getElementById('btn-next-page');
  const spreadCounter = document.getElementById('spread-counter');

  let audioCtx = null;
  let micStream = null;
  let micAnimFrame = null;
  let fallbackTimer = null;
  let blowProgress = 0;
  let isBlowingMode = false;
  let isCandleBlown = false;

  let pageFlipInstance = null;
  let isBookInitialized = false;
  let currentPageIndex = 0;
  let isAutoSync = true;
  let isSfxEnabled = true;
  let isZoomed = false;
  let isUserScrubbing = false;
  let lastSyncedSlideIdx = -1;
  let bunchFlowers = [];
  let flyingFlowers = [];
  let targetScrollProg = 0;
  let currentScrollProg = 0;

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function initAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playCandleWhoosh() {
    const ctx = initAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const dur = 1.05;
      const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 0.75);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(360, now);
      filter.frequency.exponentialRampToValueAtTime(1500, now + 0.3);
      filter.frequency.exponentialRampToValueAtTime(240, now + dur);
      filter.Q.setValueAtTime(1.1, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);

      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        const t = now + 0.24 + idx * 0.08;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        og.gain.setValueAtTime(0.0001, t);
        og.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
        osc.connect(og);
        og.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.25);
      });
    } catch (_) {}
  }

  function playPaperRustle() {
    if (!isSfxEnabled) return;
    const ctx = initAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
      const out = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < out.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99 * b0 + w * 0.05;
        b1 = 0.95 * b1 + w * 0.1;
        b2 = 0.85 * b2 + w * 0.25;
        out[i] = (b0 + b1 + b2) * 0.28;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(980, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.22);
      filter.Q.setValueAtTime(1.8, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    } catch (_) {}
  }

  function playSoftBurst(x, y, count = 14) {
    const colors = ['#e05a47', '#f3a136', '#f7b2ad', '#fde047', '#4a6b56'];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot-fx';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 78;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 900);
    }
  }

  // ═══════════════════════════════════════════════
  // SCREEN 1: CANDLE BLOW & FLAME BLOOM
  // ═══════════════════════════════════════════════
  function setFlameBreath(level) {
    const c = Math.max(0, Math.min(1, level));
    if (breathMeterFill) breathMeterFill.style.width = `${Math.max(10, Math.round(c * 100))}%`;
    if (flamesRow && !isCandleBlown) {
      const sx = Math.max(0.45, 1 - c * 0.48);
      const sy = Math.max(0.45, 1 - c * 0.42);
      flamesRow.style.transform = `scale(${sx}, ${sy}) skewX(${(c * 26).toFixed(1)}deg)`;
      flamesRow.style.opacity = `${Math.max(0.42, 1 - c * 0.52)}`;
    }
  }

  function stopMicListening() {
    if (micAnimFrame !== null) { cancelAnimationFrame(micAnimFrame); micAnimFrame = null; }
    if (fallbackTimer !== null) { clearInterval(fallbackTimer); fallbackTimer = null; }
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
    isBlowingMode = false;
  }

  function launchEmberCanvas() {
    if (!emberCanvas) return;
    const ctx = emberCanvas.getContext('2d');
    const w = (emberCanvas.width = window.innerWidth);
    const h = (emberCanvas.height = window.innerHeight);
    const ox = w * 0.5;
    const oy = h * 0.44;
    const colors = ['#fffdf5', '#fde047', '#f3a136', '#e05a47', '#f7b2ad'];

    const embers = Array.from({ length: 110 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 17;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 2 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.012 + Math.random() * 0.016
      };
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      embers.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.vy -= 0.06;
        p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function triggerFlameSpread() {
    if (isCandleBlown) return;
    isCandleBlown = true;
    stopMicListening();

    screenCandle.classList.add('is-blown');
    if (candleHint) candleHint.textContent = 'Wish sent ✨';
    playCandleWhoosh();

    setTimeout(() => {
      flameOverlay.classList.add('is-playing');
      launchEmberCanvas();

      setTimeout(() => {
        screenCandle.classList.remove('is-active');
        screenGarden.classList.add('is-active');
        screenGarden.scrollTop = 0;
        targetScrollProg = 0;
        currentScrollProg = 0;
      }, 760);

      setTimeout(() => {
        flameOverlay.classList.remove('is-playing');
      }, 2350);
    }, 240);
  }

  function startCountdownFallback() {
    let elapsed = 0;
    const duration = 2400;
    fallbackTimer = setInterval(() => {
      elapsed += 50;
      const p = elapsed / duration;
      setFlameBreath(Math.sin(elapsed / 95) * 0.14 + p * 0.86);
      const sec = Math.max(1, Math.ceil((duration - elapsed) / 1000));
      if (breathStatus) breathStatus.textContent = `Blowing softly (${sec}s)…`;
      if (elapsed >= duration) {
        clearInterval(fallbackTimer);
        fallbackTimer = null;
        triggerFlameSpread();
      }
    }, 50);
  }

  async function handleStartBlow() {
    if (isCandleBlown || isBlowingMode) return;
    isBlowingMode = true;
    blowProgress = 0;
    btnStartBlow.hidden = true;
    blowActivePanel.hidden = false;
    setFlameBreath(0.14);

    const ctx = initAudioCtx();
    const canMic =
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function';

    if (canMic && ctx) {
      try {
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        micStream = stream;
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.2;
        ctx.createMediaStreamSource(stream).connect(analyser);

        const freq = new Uint8Array(analyser.frequencyBinCount);
        const time = new Uint8Array(analyser.fftSize);
        if (breathStatus) breathStatus.textContent = 'Blow gently into your mic';

        const check = () => {
          if (isCandleBlown) return;
          analyser.getByteFrequencyData(freq);
          analyser.getByteTimeDomainData(time);

          let low = 0;
          const bins = Math.min(6, freq.length);
          for (let i = 0; i < bins; i++) low += freq[i];
          const lowAvg = low / bins;

          let sq = 0;
          for (let i = 0; i < time.length; i++) {
            const n = (time[i] - 128) / 128;
            sq += n * n;
          }
          const rms = Math.sqrt(sq / time.length);
          const lvl = Math.min(1, Math.max(0, ((lowAvg - 22) / 50) * 0.65 + ((rms - 0.1) / 0.25) * 0.35));

          if (lvl > 0.34) {
            blowProgress += 0.068;
            if (breathStatus) breathStatus.textContent = 'Keep blowing…';
            if (blowProgress >= 1) {
              triggerFlameSpread();
              return;
            }
          } else {
            blowProgress = Math.max(0, blowProgress - 0.014);
          }

          setFlameBreath(Math.max(lvl, blowProgress));
          micAnimFrame = requestAnimationFrame(check);
        };
        micAnimFrame = requestAnimationFrame(check);
        return;
      } catch (_) {}
    }

    startCountdownFallback();
  }

  if (btnStartBlow) btnStartBlow.addEventListener('click', handleStartBlow);
  if (btnFinishBlow) btnFinishBlow.addEventListener('click', triggerFlameSpread);

  // ═══════════════════════════════════════════════
  // SCREEN 2: FLYING FLOWERS + SCROLL-TO-PART BUNCH
  // ═══════════════════════════════════════════════
  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  function populateFlowerGarden() {
    if (!flyingLayer || !bunchLayer) return;
    flyingLayer.innerHTML = '';
    bunchLayer.innerHTML = '';
    flyingFlowers = [];
    bunchFlowers = [];

    // 1) Continuously flying flowers moving freely around in the air
    const flyingCount = 16;
    for (let i = 0; i < flyingCount; i++) {
      const el = document.createElement('div');
      el.className = 'flying-flower';
      const sizePx = 56 + (i % 5) * 20; // 56px - 136px
      el.style.width = `${sizePx}px`;

      const img = document.createElement('img');
      img.src = FLOWER_ASSETS[i % FLOWER_ASSETS.length];
      img.alt = '';
      img.decoding = 'async';
      el.appendChild(img);
      flyingLayer.appendChild(el);

      flyingFlowers.push({
        el,
        baseX: Math.random() * 100, // vw%
        baseY: Math.random() * 100, // vh%
        speedX: (Math.random() * 0.045 + 0.018) * (i % 2 === 0 ? 1 : -1),
        speedY: (Math.random() * 0.032 + 0.012) * (i % 3 === 0 ? -1 : 1),
        ampX: 16 + Math.random() * 34,
        ampY: 14 + Math.random() * 28,
        freq: 0.00055 + Math.random() * 0.00065,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() * 0.022 + 0.008) * (i % 2 === 0 ? 1 : -1),
        opacity: 0.62 + (i % 4) * 0.09
      });
    }

    // 2) Dense central bouquet bunch covering Sathya's portrait at scroll 0,
    //    which smoothly spreads apart radially outward on scroll to reveal her!
    const totalBunch = 24;
    for (let i = 0; i < totalBunch; i++) {
      const el = document.createElement('div');
      el.className = 'bunch-flower';

      const ring = i < 6 ? 0 : i < 14 ? 1 : 2;
      const angle =
        ((i / (ring === 0 ? 6 : ring === 1 ? 8 : 10)) * Math.PI * 2) +
        (ring * 0.55) +
        (Math.random() - 0.5) * 0.35;

      // Start position: tightly clustered right together over center portrait
      const startRadius = ring === 0 ? 12 + Math.random() * 26 : ring === 1 ? 58 + Math.random() * 36 : 112 + Math.random() * 44;
      const startX = Math.cos(angle) * startRadius * 1.05;
      const startY = Math.sin(angle) * startRadius * 1.18;

      // End position when scrolled down: spread far apart to frame the edges!
      const spreadDistX = (ring === 0 ? 48 : ring === 1 ? 54 : 58) + Math.random() * 14; // vw
      const spreadDistY = (ring === 0 ? 44 : ring === 1 ? 48 : 52) + Math.random() * 12; // vh

      const sizePx = ring === 0 ? 185 + Math.random() * 42 : ring === 1 ? 158 + Math.random() * 38 : 132 + Math.random() * 36;
      el.style.width = `${Math.round(sizePx)}px`;
      el.style.marginLeft = `${-Math.round(sizePx / 2)}px`;
      el.style.marginTop = `${-Math.round(sizePx / 2)}px`;
      el.style.zIndex = `${30 - ring * 4 + (i % 3)}`;

      const img = document.createElement('img');
      img.src = FLOWER_ASSETS[(i + ring) % FLOWER_ASSETS.length];
      img.alt = '';
      img.decoding = 'async';
      el.appendChild(img);
      bunchLayer.appendChild(el);

      bunchFlowers.push({
        el,
        startX,
        startY,
        dirX: Math.cos(angle),
        dirY: Math.sin(angle),
        spreadVw: spreadDistX,
        spreadVh: spreadDistY,
        startRot: (Math.random() - 0.5) * 70,
        spinDelta: (Math.random() * 140 + 60) * (i % 2 === 0 ? 1 : -1),
        floatPhase: Math.random() * Math.PI * 2,
        ring
      });
    }
  }

  function updateGardenScrollTarget() {
    if (!screenGarden) return;
    const maxScroll = Math.max(1, screenGarden.scrollHeight - screenGarden.clientHeight);
    targetScrollProg = Math.min(1, Math.max(0, screenGarden.scrollTop / maxScroll));
  }

  if (screenGarden) {
    screenGarden.addEventListener('scroll', updateGardenScrollTarget, { passive: true });
  }

  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const maxScroll = Math.max(0, screenGarden.scrollHeight - screenGarden.clientHeight);
      screenGarden.scrollTo({ top: maxScroll, behavior: 'smooth' });
    });
  }

  // Unified 60fps animation loop for flying flowers + smooth scroll parting reveal
  function animateGarden(now) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 1) Keep background air-flowers gently flying around
    flyingFlowers.forEach((f) => {
      f.baseX += f.speedX;
      f.baseY += f.speedY;
      if (f.baseX > 112) f.baseX = -12;
      if (f.baseX < -12) f.baseX = 112;
      if (f.baseY > 112) f.baseY = -12;
      if (f.baseY < -12) f.baseY = 112;

      const x = (f.baseX / 100) * w + Math.sin(now * f.freq + f.phase) * f.ampX;
      const y = (f.baseY / 100) * h + Math.cos(now * f.freq * 0.9 + f.phase) * f.ampY;
      f.rot += f.rotSpeed * 16;

      f.el.style.opacity = f.opacity;
      f.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg)`;
    });

    // 2) Inertial smooth scroll progress for parting the central flower bunch
    currentScrollProg += (targetScrollProg - currentScrollProg) * 0.11;
    const p = Math.min(1, Math.max(0, currentScrollProg));
    const eased = easeOutCubic(p);

    bunchFlowers.forEach((b) => {
      const bobX = Math.sin(now * 0.0012 + b.floatPhase) * (6 + p * 8);
      const bobY = Math.cos(now * 0.001 + b.floatPhase) * (6 + p * 8);

      const spreadX = b.dirX * (b.spreadVw / 100) * w * eased;
      const spreadY = b.dirY * (b.spreadVh / 100) * h * eased;

      const tx = b.startX + spreadX + bobX;
      const ty = b.startY + spreadY + bobY;
      const rot = b.startRot + b.spinDelta * eased;
      const scale = 1 - eased * 0.12;
      const opacity = Math.max(0.18, 1 - Math.max(0, p - 0.55) * 1.15);

      b.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      b.el.style.opacity = opacity.toFixed(3);
    });

    // 3) Smoothly reveal Sathya Atha's portrait card beneath the parting bunch
    if (gardenCard) {
      const revealP = Math.min(1, Math.max(0, (p - 0.12) / 0.72));
      const revealEase = easeOutCubic(revealP);
      const scale = 0.84 + revealEase * 0.16;
      const blur = (1 - revealEase) * 9;
      const opacity = 0.15 + revealEase * 0.85;

      gardenCard.style.transform = `scale(${scale.toFixed(3)})`;
      gardenCard.style.opacity = opacity.toFixed(3);
      gardenCard.style.filter = blur < 0.2 ? 'none' : `blur(${blur.toFixed(1)}px)`;
    }

    if (scrollCue) {
      scrollCue.classList.toggle('is-hidden', p > 0.16);
    }

    if (gardenProgressBar) {
      gardenProgressBar.style.height = `${(p * 100).toFixed(1)}%`;
    }

    requestAnimationFrame(animateGarden);
  }
  requestAnimationFrame(animateGarden);

  // ═══════════════════════════════════════════════
  // SCREEN 3: MODERN 3D STORYBOOK
  // ═══════════════════════════════════════════════
  function buildBookDOM() {
    if (!bookEl) return;
    const parts = [];

    // Page 0: Wide Landscape Front Cover with Animated Family Illustration
    parts.push(`
      <div class="page page-cover page-cover-front" data-density="hard">
        <div class="cover-shell cover-shell-front">
          <div class="cover-photo-card cover-photo-anim">
            <img src="assets/book/cover-anim.jpg" alt="Animated family celebrating Sathya Atha's 56th birthday" loading="eager" />
          </div>
          <div class="cover-text-col">
            <span class="cover-eyebrow">Birthday Edition</span>
            <div class="cover-num">56</div>
            <h2 class="cover-title">சத்யா அத்தா</h2>
            <p class="cover-sub">15 memories synced with music</p>
            <span class="cover-tap-pill">Open Book →</span>
          </div>
        </div>
      </div>
    `);

    // 15 Spreads: Modern Photo (Left) + Clean Lyrics (Right)
    BOOK_SLIDES.forEach((slide, idx) => {
      const numLeft = String(idx * 2 + 1).padStart(2, '0');
      const numRight = String(idx * 2 + 2).padStart(2, '0');
      const slideIdxStr = String(slide.id).padStart(2, '0');
      const phFlower = FLOWER_ASSETS[idx % FLOWER_ASSETS.length];

      const photoInner = slide.image
        ? `<img src="${slide.image}" alt="${slide.caption}" class="spread-img" loading="eager" decoding="async" />`
        : `<div class="photo-empty">
             <img src="${phFlower}" alt="" />
             <span class="empty-pill">Photo ${slideIdxStr} / 15</span>
           </div>`;

      const lyricsHtml = slide.lyrics
        .map((line) => `<p class="lyric-line ${slide.isInterlude ? 'is-interlude' : ''}">${line}</p>`)
        .join('');

      parts.push(`
        <div class="page page-left memory-photo-page" data-density="soft">
          <div class="photo-frame">${photoInner}</div>
          <div class="photo-caption-bar">
            <span class="caption-title">${slide.caption}</span>
            <span class="caption-index">${slideIdxStr} / 15</span>
          </div>
          <span class="page-num left">${numLeft}</span>
        </div>

        <div class="page page-right memory-lyric-page" data-density="soft">
          <div class="lyric-top">
            <span class="section-tag">${slide.section}</span>
            <span class="time-tag">${formatTime(slide.startTime)}</span>
          </div>
          <div class="lyric-body">${lyricsHtml}</div>
          <div class="lyric-foot">
            <span class="lyric-accent-line"></span>
            <span>இனிய பிறந்தநாள் சத்யா அத்தா</span>
          </div>
          <span class="page-num right">${numRight}</span>
        </div>
      `);
    });

    // Back Cover (Landscape)
    parts.push(`
      <div class="page page-cover page-cover-back" data-density="hard">
        <div class="cover-shell">
          <div class="cover-photo-card">
            <img src="assets/book/cover-real.jpg" alt="Family photo with Sathya Atha" loading="eager" />
          </div>
          <div class="cover-text-col">
            <span class="cover-eyebrow">With Endless Love</span>
            <h2 class="cover-title">இனிய 56வது<br />பிறந்தநாள்</h2>
            <p class="cover-sub">Wishing you laughter, health & bright mornings ahead.</p>
            <button type="button" class="btn-replay-modern" id="btn-read-again">↻ Replay Song & Book</button>
          </div>
        </div>
      </div>
    `);

    bookEl.innerHTML = parts.join('');
  }

  function buildSliderMarkers() {
    if (!sliderMarkers) return;
    const max = Number(trackSlider.max) || 184;
    sliderMarkers.innerHTML = BOOK_SLIDES
      .map((s) => {
        const pct = Math.min(100, Math.max(0, (s.startTime / max) * 100));
        return `<span class="slider-tick" style="left:${pct.toFixed(2)}%"></span>`;
      })
      .join('');
  }

  function updateSpreadCounter(pageIndex) {
    if (!spreadCounter) return;
    if (pageIndex === 0) spreadCounter.textContent = 'Cover';
    else if (pageIndex >= TOTAL_PAGES - 1) spreadCounter.textContent = 'End';
    else spreadCounter.textContent = `${Math.ceil(pageIndex / 2)} / ${BOOK_SLIDES.length}`;
  }

  function updateBookLayout(pageIndex = currentPageIndex) {
    if (!bookScaler) return;
    currentPageIndex = pageIndex;

    const isCover = pageIndex === 0;
    const isBack = pageIndex >= TOTAL_PAGES - 1;
    const dockH = window.innerWidth <= 720 ? 132 : 96;
    const availW = window.innerWidth * (window.innerWidth < 600 ? 0.95 : 0.9);
    const availH = (window.innerHeight - dockH - 64) * 0.95;

    let scale;
    let offsetX = 0;

    if (isCover) {
      offsetX = -PAGE_WIDTH / 2;
      scale = Math.min((availW * 0.9) / PAGE_WIDTH, availH / PAGE_HEIGHT, 1.02);
    } else if (isBack) {
      offsetX = PAGE_WIDTH / 2;
      scale = Math.min((availW * 0.9) / PAGE_WIDTH, availH / PAGE_HEIGHT, 1.02);
    } else {
      scale = Math.min(availW / OPEN_BOOK_WIDTH, availH / PAGE_HEIGHT);
    }

    if (isZoomed) scale = Math.max(scale * 1.45, 0.85);
    bookScaler.style.transform = `scale(${scale}) translateX(${offsetX}px)`;
    updateSpreadCounter(pageIndex);
  }

  function initBookEngine() {
    if (isBookInitialized) {
      updateBookLayout(currentPageIndex);
      return;
    }
    buildBookDOM();
    buildSliderMarkers();

    if (window.St && window.St.PageFlip && bookEl) {
      pageFlipInstance = new St.PageFlip(bookEl, {
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        size: 'fixed',
        minWidth: 280,
        maxWidth: 600,
        minHeight: 400,
        maxHeight: 800,
        drawShadow: true,
        maxShadowOpacity: 0.48,
        showCover: true,
        usePortrait: false,
        autoSize: true,
        flippingTime: 780,
        mobileScrollSupport: false,
        swipeDistance: 35,
        clickEventForward: true,
        useMouseEvents: true,
        showPageCorners: true,
        disableFlipByClick: false
      });

      pageFlipInstance.loadFromHTML(bookEl.querySelectorAll('.page'));
      bookEl.style.display = 'block';
      isBookInitialized = true;
      updateBookLayout(0);

      pageFlipInstance.on('flip', (e) => {
        updateBookLayout(e.data);
        playPaperRustle();
      });

      const replayBtn = document.getElementById('btn-read-again');
      if (replayBtn) {
        replayBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          audioEl.currentTime = 0;
          lastSyncedSlideIdx = -1;
          syncBookToTime(0, true);
          audioEl.play().catch(() => {});
        });
      }
    }
  }

  // ═══════════════════════════════════════════════
  // SONG ↔ BOOK AUTO-SYNC
  // ═══════════════════════════════════════════════
  function findSlideIndex(t) {
    // During the opening guitar/whistle intro (0:00 – 0:06), stay on the Front Cover (-1)
    if (t < BOOK_SLIDES[0].startTime) return -1;
    for (let i = BOOK_SLIDES.length - 1; i >= 0; i--) {
      if (t >= BOOK_SLIDES[i].startTime) return i;
    }
    return 0;
  }

  function syncBookToTime(t, forceFlip = false) {
    const idx = findSlideIndex(t);
    if (idx === -1) {
      if (dockNowSection) {
        dockNowSection.textContent = 'Front Cover · Opening Whistle Intro';
      }
      if ((isAutoSync || forceFlip) && pageFlipInstance && (forceFlip || lastSyncedSlideIdx !== -1)) {
        lastSyncedSlideIdx = -1;
        if (currentPageIndex !== 0) {
          try { pageFlipInstance.flip(0); } catch (_) {}
        }
      }
      return;
    }

    const slide = BOOK_SLIDES[idx];
    if (dockNowSection && slide) {
      dockNowSection.textContent = `${slide.section} · ${slide.caption}`;
    }
    if (!isAutoSync && !forceFlip) return;
    if (!pageFlipInstance) return;

    const targetPage = idx * 2 + 1;
    if (forceFlip || idx !== lastSyncedSlideIdx) {
      lastSyncedSlideIdx = idx;
      if (currentPageIndex !== targetPage) {
        try { pageFlipInstance.flip(targetPage); } catch (_) {}
      }
    }
  }

  function updateSliderVisual() {
    const max = Number(trackSlider.max) || 184;
    const val = Number(trackSlider.value) || 0;
    const pct = Math.min(100, Math.max(0, (val / max) * 100));
    trackSlider.style.background = `linear-gradient(90deg, #e05a47 0%, #f3a136 ${pct}%, rgba(30,27,24,0.12) ${pct}%)`;
  }

  function setPlayingState(playing) {
    if (iconPlay) iconPlay.hidden = playing;
    if (iconPause) iconPause.hidden = !playing;
    if (topEq) topEq.classList.toggle('is-playing', playing);
  }

  if (audioEl) {
    audioEl.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        trackSlider.max = audioEl.duration.toFixed(1);
        timeTotal.textContent = formatTime(audioEl.duration);
        buildSliderMarkers();
        updateSliderVisual();
      }
    });
    audioEl.addEventListener('play', () => setPlayingState(true));
    audioEl.addEventListener('pause', () => setPlayingState(false));
    audioEl.addEventListener('ended', () => {
      setPlayingState(false);
      if (pageFlipInstance) pageFlipInstance.flip(TOTAL_PAGES - 1);
      if (dockNowSection) dockNowSection.textContent = 'இனிய பிறந்தநாள் சத்யா அத்தா!';
    });
    audioEl.addEventListener('timeupdate', () => {
      if (isUserScrubbing) return;
      const t = audioEl.currentTime;
      trackSlider.value = t;
      timeCurrent.textContent = formatTime(t);
      updateSliderVisual();
      syncBookToTime(t, false);
    });
  }

  if (btnPlayPause) {
    btnPlayPause.addEventListener('click', () => {
      initAudioCtx();
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
        syncBookToTime(audioEl.currentTime, false);
      } else {
        audioEl.pause();
      }
    });
  }

  if (trackSlider) {
    const startScrub = () => { isUserScrubbing = true; };
    const onInput = () => {
      timeCurrent.textContent = formatTime(Number(trackSlider.value));
      updateSliderVisual();
    };
    const endScrub = () => {
      const t = Number(trackSlider.value);
      isUserScrubbing = false;
      audioEl.currentTime = t;
      syncBookToTime(t, true);
    };
    trackSlider.addEventListener('pointerdown', startScrub);
    trackSlider.addEventListener('input', onInput);
    trackSlider.addEventListener('change', endScrub);
    trackSlider.addEventListener('pointerup', endScrub);
  }

  if (btnPrevPage) btnPrevPage.addEventListener('click', () => pageFlipInstance?.flipPrev());
  if (btnNextPage) btnNextPage.addEventListener('click', () => pageFlipInstance?.flipNext());

  if (syncBtn) {
    syncBtn.addEventListener('click', () => {
      isAutoSync = !isAutoSync;
      syncBtn.classList.toggle('is-on', isAutoSync);
      if (syncText) syncText.textContent = isAutoSync ? 'Auto-Sync' : 'Manual';
      if (isAutoSync && !audioEl.paused) syncBookToTime(audioEl.currentTime, true);
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      isSfxEnabled = !isSfxEnabled;
      soundBtn.classList.toggle('is-muted', !isSfxEnabled);
      if (soundText) soundText.textContent = isSfxEnabled ? 'SFX On' : 'Muted';
    });
  }

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      isZoomed = !isZoomed;
      zoomBtn.classList.toggle('is-on', isZoomed);
      if (zoomText) zoomText.textContent = isZoomed ? 'Reset' : 'Zoom';
      updateBookLayout();
    });
  }

  if (btnBackGarden) {
    btnBackGarden.addEventListener('click', () => {
      screenBook.classList.remove('is-active');
      screenGarden.classList.add('is-active');
    });
  }

  if (btnSurprise) {
    btnSurprise.addEventListener('click', (e) => {
      initAudioCtx();
      playSoftBurst(e.clientX || window.innerWidth * 0.5, e.clientY || window.innerHeight * 0.7, 16);

      screenGarden.classList.remove('is-active');
      screenBook.classList.add('is-active');

      requestAnimationFrame(() => {
        initBookEngine();
        lastSyncedSlideIdx = -1;
        updateBookLayout(0);

        // Start music from 0:00 while showcasing the Front Cover during the whistle intro;
        // at 0:06 ("அடடா, விடிஞ்சாச்சு…") the book automatically opens to Spread 1!
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
        if (dockNowSection) {
          dockNowSection.textContent = 'Front Cover · Opening Whistle Intro';
        }
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!screenBook.classList.contains('is-active') || !pageFlipInstance) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      pageFlipInstance.flipNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      pageFlipInstance.flipPrev();
    } else if (e.key === ' ') {
      e.preventDefault();
      btnPlayPause.click();
    }
  });

  window.addEventListener('resize', () => {
    if (isBookInitialized) updateBookLayout();
  });

  populateFlowerGarden();
  updateSliderVisual();
});
