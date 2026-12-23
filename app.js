/* ============================================================
   NEPAL GRID // app.js
   router · intro · narration (deep male voice) · charts · gallery
   ============================================================ */
(function(){
"use strict";

/* ---------- helpers ---------- */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf = n => Number(n).toLocaleString('en-US');
const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

let toastT = null;
function toast(msg){
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2800);
}

/* ============================================================
   NST CLOCK (Asia/Kathmandu, UTC+05:45)
   ============================================================ */
let timeFmt = null;
try {
  timeFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
} catch (e) { timeFmt = null; }

function nstTime(){
  if (timeFmt) return timeFmt.format(new Date());
  const d = new Date(Date.now() + (5 * 60 + 45) * 60000);
  return d.toISOString().slice(11, 19);
}
function tickClocks(){
  const t = nstTime();
  const nav = $('#navClock'), hero = $('#heroClock'), dash = $('#dashClock'), intro = $('#introClock');
  if (nav) nav.textContent = 'NST ' + t;
  if (intro) intro.textContent = 'NST ' + t;
  if (hero) hero.textContent = t;
  if (dash) dash.textContent = t;
}
tickClocks();
setInterval(tickClocks, 1000);

/* ============================================================
   NARRATION — deep male voice (Web Speech API)
   ============================================================ */
const Narr = {
  on: false, idx: 0, timer: null, voice: null,
  supported: ('speechSynthesis' in window) && (typeof SpeechSynthesisUtterance !== 'undefined'),

  pick(){
    const vs = (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
    if (!vs.length) return null;
    const male = /male|david|mark|guy|ryan|george|daniel|alex|rishi|hemant|prabhat|ravi|arthur|oliver|thomas|james|fred|aaron|tom|gordon|eddy|reed|rocko|grandpa/i;
    const female = /female|zira|susan|samantha|victoria|karen|moira|tessa|veena|heera|kalpana|swara|aditi|hazel|sara|libby|sonia|emma|amy|jenny|aria|michelle|clara|elizabeth|monica|paulina|google us english|google uk english female|हिन्दी/i;
    let best = null, bestScore = -1e9;
    vs.forEach(v => {
      const n = v.name || '', l = v.lang || '';
      let s = 0;
      if (male.test(n)) s += 12;
      if (female.test(n)) s -= 25;
      if (/^en/i.test(l)) s += 6;
      if (/en[-_](GB|IN|US)/i.test(l)) s += 2;
      if (/hi[-_]IN/i.test(l)) s += 1;
      if (/google/i.test(n) && /male/i.test(n)) s += 10;
      if (/microsoft/i.test(n)) s += 3;
      if (v.localService) s += 2;
      if (s > bestScore) { bestScore = s; best = v; }
    });
    return best;
  },

  start(){
    if (!this.supported){ toast('SPEECH SYNTHESIS NOT SUPPORTED IN THIS BROWSER'); return; }
    if (this.on) return;
    this.on = true;
    this.idx = 0;
    this.voice = this.pick();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    this.speak();
    updateAudioUI();
  },

  speak(){
    if (!this.on) return;
    if (this.idx >= NP.narration.length){
      this.idx = 0;
      this.timer = setTimeout(() => this.speak(), 1700);
      return;
    }
    const text = NP.narration[this.idx];
    const u = new SpeechSynthesisUtterance(text);
    u.pitch = 0.55;   /* deep male profile */
    u.rate  = 0.84;
    u.volume = 1;
    if (this.voice) u.voice = this.voice;
    const myIdx = this.idx;
    setCaption(text);                       /* caption follows the queue */
    u.onstart = () => { if (this.on && this.idx === myIdx) setCaption(text); };
    u.onend = () => {
      if (!this.on) return;
      this.idx++;
      this.timer = setTimeout(() => this.speak(), 480);
    };
    u.onerror = () => {
      if (!this.on) return;
      this.idx++;
      this.timer = setTimeout(() => this.speak(), 480);
    };
    try {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  },

  stop(){
    this.on = false;
    clearTimeout(this.timer);
    try { window.speechSynthesis.cancel(); } catch (e) {}
    setCaption('');
    updateAudioUI();
  },

  toggle(){ if (this.on) this.stop(); else this.start(); }
};

function setCaption(t){
  const c = $('#caption');
  if (!t){ c.classList.remove('on'); return; }
  $('#captionTxt').textContent = t;
  c.classList.add('on');
}

function updateAudioUI(){
  const btn = $('#audioBtn');
  if (btn){
    btn.classList.toggle('on', Narr.on);
    const lbl = btn.querySelector('.lbl');
    if (lbl) lbl.textContent = Narr.on ? 'NARRATION ON' : 'NARRATION';
  }
  const hp = $('#heroPlay');
  if (hp) hp.textContent = Narr.on ? '◉ NARRATION ON' : '◉ PLAY NARRATION';
}

if (Narr.supported){
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      if (Narr.on && !Narr.voice) Narr.voice = Narr.pick();
    });
  } catch (e) {}
}

/* ============================================================
   ROUTER — button based views (no scroll reveal)
   ============================================================ */
const VIEWS = ['home', 'explore', 'dashboard', 'gallery', 'culture'];
let currentView = 'home';
let entered = false;
let pendingView = null;

function showView(name){
  if (VIEWS.indexOf(name) < 0) name = 'home';
  currentView = name;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  document.body.dataset.view = name;
  try { history.replaceState(null, '', '#' + name); } catch (e) { location.hash = name; }
  window.scrollTo(0, 0);
  if (name === 'dashboard') animateDashboard();
}

$$('.nav-btn').forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));

const logo = $('.logo');
if (logo) logo.addEventListener('click', e => { e.preventDefault(); showView('home'); });

document.addEventListener('click', e => {
  const go = e.target.closest ? e.target.closest('[data-go]') : null;
  if (go){
    closeOverlays();
    showView(go.dataset.go);
  }
});

window.addEventListener('hashchange', () => {
  const h = location.hash.replace('#', '');
  if (entered && VIEWS.indexOf(h) >= 0 && h !== currentView) showView(h);
});

/* ============================================================
   INTRO — cinematic boot
   ============================================================ */
(function boot(){
  const log = $('#bootLog'), fill = $('#bootFill'), pct = $('#bootPct'), enter = $('#enterBtn');
  if (!log) return;
  const lines = [
    ['> NEPAL GRID OS 2083 · BOOT SEQUENCE', ''],
    ['> LINKING SAGARMATHA RELAY [8848.86M]', 'OK'],
    ['> LOADING HIMALAYAN ARCHIVE [26 PHOTOS]', 'OK'],
    ['> CALIBRATING NST CLOCK [UTC+05:45]', 'OK'],
    ['> DEEP-VOICE NARRATION ENGINE', 'READY'],
    ['> WELCOME PROTOCOL: WORLD → NEPAL', 'ONLINE']
  ];
  let li = 0, p = 0;
  const lineTimer = setInterval(() => {
    if (li >= lines.length){ clearInterval(lineTimer); return; }
    const d = document.createElement('span');
    d.className = 'bl-line';
    d.innerHTML = esc(lines[li][0]) + (lines[li][1] ? ' <b>... ' + esc(lines[li][1]) + '</b>' : '');
    log.appendChild(d);
    li++;
  }, 380);
  const progTimer = setInterval(() => {
    p = Math.min(100, p + 2.2 + Math.random() * 1.6);
    fill.style.width = p + '%';
    pct.textContent = Math.round(p) + '%';
    if (p >= 100){
      clearInterval(progTimer);
      if (enter) enter.classList.add('ready');
    }
  }, 65);
})();

function enterSite(auto){
  if (entered) return;
  entered = true;
  const intro = $('#intro');
  intro.classList.add('gone');
  document.body.classList.remove('intro-lock');
  setTimeout(() => { intro.style.display = 'none'; }, 1200);
  const target = pendingView || 'home';
  pendingView = null;
  showView(target);
  if (!auto) Narr.start();   /* user gesture → narration allowed */
}

const enterBtn = $('#enterBtn');
if (enterBtn) enterBtn.addEventListener('click', () => enterSite(false));

(function initRoute(){
  const h = location.hash.replace('#', '');
  if (VIEWS.indexOf(h) >= 0 && h !== 'home') pendingView = h;
  if (/[?&]skipintro=1/.test(location.search)) setTimeout(() => enterSite(true), 40);
})();

/* ============================================================
   SLIDESHOWS + FILM STRIP + PARTICLES
   ============================================================ */
function cycle(container, interval, selector){
  if (!container) return;
  const slides = $$(selector || '.slide', container);
  if (slides.length < 2) return;
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, interval);
}
cycle($('#introBg'), 5200, '.slide');
cycle($('#heroBg'), 6500, '.hero-slide');

/* hero HUD stats */
(function renderHeroStats(){
  const el = $('#heroStats');
  if (!el) return;
  el.innerHTML = NP.heroStats.map(s =>
    '<li><span class="k">' + esc(s[0]) + '</span><span class="v"><em>' + esc(s[1]) + '</em></span><span class="s">' + esc(s[2]) + '</span></li>'
  ).join('');
})();

/* film strip marquee (Nepal photos scrolling in the background) */
(function renderFilm(){
  const track = $('#filmTrack');
  if (!track) return;
  const tiles = NP.gallery.map(g =>
    '<div class="fi"><img src="assets/' + g.img + '" alt="" loading="lazy"><span>' + esc(g.en) + '</span></div>'
  ).join('');
  track.innerHTML = tiles + tiles;
})();

/* ambient particle field (snow / data dust) */
(function particles(){
  const fx = $('#fx');
  if (!fx || reduced) return;
  const ctx = fx.getContext('2d');
  let W = 0, H = 0, parts = [];
  function resize(){
    W = fx.width = window.innerWidth;
    H = fx.height = window.innerHeight;
    parts = [];
    const n = Math.min(90, Math.floor(W / 18));
    for (let i = 0; i < n; i++){
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.6 + 0.4,
        s: Math.random() * 0.35 + 0.08,
        d: Math.random() * Math.PI * 2,
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2
      });
    }
  }
  function draw(t){
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++){
      const p = parts[i];
      p.y += p.s;
      p.x += Math.sin(t / 2400 + p.d) * 0.18;
      if (p.y > H + 4){ p.y = -4; p.x = Math.random() * W; }
      const a = p.a * (0.6 + 0.4 * Math.sin(t / 600 + p.tw));
      ctx.beginPath();
      ctx.fillStyle = 'rgba(170,225,255,' + a.toFixed(3) + ')';
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
})();

/* ============================================================
   EXPLORE — provinces + region cards + dossier modal
   ============================================================ */
(function renderExplore(){
  const strip = $('#provStrip');
  if (strip){
    strip.innerHTML = NP.provinces.map(p =>
      '<span class="prov"><b>' + esc(p.ne) + '</b>' + esc(p.name) + '<span>' + nf(p.pop) + '</span></span>'
    ).join('');
  }
  const grid = $('#regionGrid');
  if (grid){
    grid.innerHTML = NP.regions.map(r =>
      '<button class="region-card" data-region="' + r.id + '">' +
        '<div class="thumb" style="background-image:url(\'assets/' + r.img + '\')">' +
          '<span class="tag">' + esc(r.tag) + '</span>' +
        '</div>' +
        '<div class="body">' +
          '<h3>' + esc(r.ne) + '</h3>' +
          '<div class="en">' + esc(r.en) + '</div>' +
          '<p>' + esc(r.desc) + '</p>' +
          '<div class="chips">' + r.facts.slice(0, 3).map(f => '<span class="chip c">' + esc(f) + '</span>').join('') + '</div>' +
          '<div class="more">OPEN DOSSIER ▸</div>' +
        '</div>' +
      '</button>'
    ).join('');
    grid.addEventListener('click', e => {
      const card = e.target.closest ? e.target.closest('.region-card') : null;
      if (!card) return;
      const r = NP.regions.filter(x => x.id === card.dataset.region)[0];
      if (r) openModal(r);
    });
  }
})();

const modal = $('#modal');
const modalBody = $('#modalBody');

function openModal(r){
  modalBody.innerHTML =
    '<img class="cover" src="assets/' + r.img + '" alt="' + esc(r.en) + '">' +
    '<div class="m-body">' +
      '<div class="m-tag">' + esc(r.tag) + '</div>' +
      '<h3>' + esc(r.ne) + '</h3>' +
      '<div class="m-en">' + esc(r.en) + '</div>' +
      '<p>' + esc(r.desc) + '</p>' +
      '<p>' + esc(r.long) + '</p>' +
      '<div class="chips">' + r.facts.map(f => '<span class="chip c">' + esc(f) + '</span>').join('') + '</div>' +
      '<div style="margin-top:1.2rem"><button class="btn btn-ghost small" data-go="gallery">SEE THE GALLERY ▸</button></div>' +
    '</div>';
  modal.classList.add('open');
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function renderDashboard(){
  const tiles = $('#dashTiles');
  if (tiles){
    tiles.innerHTML = NP.dashTiles.map(t =>
      '<div class="dtile"><div class="l">' + esc(t[0]) + '</div><div class="v">' + esc(t[1]) + '</div><div class="s">' + esc(t[2]) + '</div></div>'
    ).join('');
  }

  const bars = $('#provBars');
  if (bars){
    const maxPop = Math.max.apply(null, NP.provinces.map(p => p.pop));
    bars.innerHTML = NP.provinces.map(p => {
      const dens = Math.round(p.pop / p.area);
      return '<div class="pbar">' +
        '<div class="pn">' + esc(p.ne) + '<small>' + esc(p.name.toUpperCase()) + ' · ' + esc(p.capital) + '</small></div>' +
        '<div class="track"><div class="fill" data-w="' + (p.pop / maxPop * 100).toFixed(1) + '"></div></div>' +
        '<div class="pv">' + nf(p.pop) + '<small>' + nf(p.area) + ' km² · ' + dens + '/km²</small></div>' +
      '</div>';
    }).join('');
  }

  const donut = $('#religionDonut');
  const legend = $('#religionLegend');
  if (donut){
    let acc = 0;
    const stops = NP.religions.map(r => {
      const from = acc;
      acc += r.pct;
      return r.color + ' ' + from.toFixed(2) + '% ' + acc.toFixed(2) + '%';
    }).join(', ');
    donut.style.background = 'conic-gradient(' + stops + ')';
    if (legend){
      legend.innerHTML = NP.religions.map(r =>
        '<div class="li"><i style="background:' + r.color + '"></i>' + esc(r.name) + '<b>' + r.pct.toFixed(2) + '%</b></div>'
      ).join('');
    }
  }

  const peaks = $('#peakBars');
  if (peaks){
    const maxM = 8848.86;
    peaks.innerHTML = NP.peaks.map(p =>
      '<div class="peak-row">' +
        '<div class="pn">' + esc(p.ne) + '<small>' + esc(p.name.toUpperCase()) + '</small></div>' +
        '<div class="track"><div class="fill" data-w="' + (p.m / maxM * 100).toFixed(1) + '"></div></div>' +
        '<div class="pv">' + p.m.toFixed(2) + ' m<small>WORLD #' + p.world + '</small></div>' +
      '</div>'
    ).join('');
  }

  const facts = $('#dashFacts');
  if (facts){
    facts.innerHTML = NP.dashFacts.map(f =>
      '<div class="fact"><span class="k">' + esc(f[0]) + '</span><span class="v">' + esc(f[1]) + '</span></div>'
    ).join('');
  }
}
renderDashboard();

function animateDashboard(){
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      $$('#provBars .fill, #peakBars .fill').forEach(el => { el.style.width = el.dataset.w + '%'; });
    });
  });
}

/* ============================================================
   GALLERY — filter + lightbox
   ============================================================ */
const CATS = [
  ['all', 'ALL · सबै'],
  ['mountains', 'MOUNTAINS · हिमाल'],
  ['heritage', 'HERITAGE · सम्पदा'],
  ['nature', 'NATURE · प्रकृति'],
  ['cities', 'CITIES · सहर']
];
let currentCat = 'all';
let lbList = [], lbIdx = 0;

(function renderGallery(){
  const filters = $('#gFilters');
  const grid = $('#gGrid');
  if (filters){
    filters.innerHTML = CATS.map((c, i) =>
      '<button class="g-filter' + (i === 0 ? ' active' : '') + '" data-cat="' + c[0] + '">' + c[1] + '</button>'
    ).join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest ? e.target.closest('.g-filter') : null;
      if (!b) return;
      currentCat = b.dataset.cat;
      $$('.g-filter', filters).forEach(x => x.classList.toggle('active', x === b));
      $$('.g-item', grid).forEach(item => {
        const g = NP.gallery[+item.dataset.gi];
        item.classList.toggle('hidden', !(currentCat === 'all' || g.cat === currentCat));
      });
    });
  }
  if (grid){
    grid.innerHTML = NP.gallery.map((g, i) =>
      '<button class="g-item" data-gi="' + i + '">' +
        '<img src="assets/' + g.img + '" alt="' + esc(g.en) + '" loading="lazy">' +
        '<span class="cap"><b>' + esc(g.ne) + '</b><span>' + esc(g.en.toUpperCase()) + '</span></span>' +
      '</button>'
    ).join('');
    grid.addEventListener('click', e => {
      const item = e.target.closest ? e.target.closest('.g-item') : null;
      if (!item) return;
      const g = NP.gallery[+item.dataset.gi];
      lbList = NP.gallery.filter(x => currentCat === 'all' || x.cat === currentCat);
      const at = lbList.indexOf(g);
      showLb(at < 0 ? 0 : at);
    });
  }
})();

const lightbox = $('#lightbox');

function showLb(i){
  if (!lbList.length) return;
  lbIdx = (i + lbList.length) % lbList.length;
  const g = lbList[lbIdx];
  const img = $('#lbImg');
  img.src = 'assets/' + g.img;
  img.alt = g.en;
  $('#lbNe').textContent = g.ne;
  $('#lbEn').textContent = g.en.toUpperCase();
  $('#lbCap').textContent = g.cap;
  $('#lbCredit').textContent = 'PHOTO: ' + g.credit + ' · WIKIMEDIA COMMONS';
  lightbox.classList.add('open');
}

$('#lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
$('#lbNext').addEventListener('click', () => showLb(lbIdx + 1));

function closeOverlays(){
  modal.classList.remove('open');
  lightbox.classList.remove('open');
}
$('#modalClose').addEventListener('click', () => modal.classList.remove('open'));
$('#lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeOverlays();
  if (lightbox.classList.contains('open')){
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    if (e.key === 'ArrowRight') showLb(lbIdx + 1);
  }
});

/* ============================================================
   CULTURE
   ============================================================ */
(function renderCulture(){
  const fest = $('#festGrid');
  if (fest){
    fest.innerHTML = NP.festivals.map(f =>
      '<div class="fest"><div class="when">' + esc(f.when.toUpperCase()) + '</div>' +
      '<h4>' + esc(f.ne) + '<small>' + esc(f.en.toUpperCase()) + '</small></h4>' +
      '<p>' + esc(f.desc) + '</p></div>'
    ).join('');
  }
  const food = $('#foodGrid');
  if (food){
    food.innerHTML = NP.foods.map(f =>
      '<div class="food"><b>' + esc(f[0]) + '</b><em>' + esc(f[1]) + '</em><p>' + esc(f[2]) + '</p></div>'
    ).join('');
  }
  const her = $('#heritageList');
  if (her){
    her.innerHTML = NP.heritage.map((h, i) =>
      '<div class="h-item"><span class="n">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="nm"><b>' + esc(h[0]) + '</b><span>' + esc(h[2]) + '</span></span>' +
      '<span class="type">' + esc(h[1].toUpperCase()) + '</span></div>'
    ).join('');
  }
  const people = $('#peopleChips');
  if (people){
    people.innerHTML = NP.peoples.map((p, i) =>
      '<span class="chip ' + (i % 3 === 0 ? 'c' : i % 3 === 1 ? 'p' : 'g') + '">' + esc(p) + '</span>'
    ).join('');
  }
  const sym = $('#symGrid');
  if (sym){
    sym.innerHTML = NP.symbols.map(s =>
      '<div class="sym"><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></div>'
    ).join('');
  }
  const dyk = $('#dyk');
  if (dyk){
    dyk.innerHTML = NP.didYouKnow.map(d => '<div>' + esc(d) + '</div>').join('');
  }
})();

/* ============================================================
   FOOTER CREDITS
   ============================================================ */
(function renderCredits(){
  const el = $('#credits');
  if (!el) return;
  const rows = NP.gallery.map(g => '<span>' + esc(g.img) + ' — ' + esc(g.credit) + '</span>');
  rows.push('<span>flag.png — Drawn by Pumbaa80, Achim1999 · Public domain</span>');
  el.innerHTML = rows.join('');
})();

/* ============================================================
   AUDIO BUTTONS
   ============================================================ */
const audioBtn = $('#audioBtn');
if (audioBtn) audioBtn.addEventListener('click', () => Narr.toggle());
const heroPlay = $('#heroPlay');
if (heroPlay) heroPlay.addEventListener('click', () => Narr.toggle());

updateAudioUI();

/* expose a tiny hook for debugging */
window.NepalGrid = { showView: showView, narrate: () => Narr.toggle(), enter: enterSite };

})();
