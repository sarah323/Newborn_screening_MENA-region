/* Newborn screening across the Arab world: map, guess-first panel, timeline and table. */
(() => {
'use strict';
const DATA = window.NBS_DATA;
const GEO = window.NBS_GEO;
const D = DATA.countries;
const ORDER = DATA.order;
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const words = n => n < NUM.length ? NUM[n] : String(n);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const LABELS = GEO.labels;
const BINS = [
  { cls: 'b0', min: 0, max: 0, label: 'None' },
  { cls: 'b1', min: 1, max: 9, label: '1 to 9' },
  { cls: 'b2', min: 10, max: 29, label: '10 to 29' },
  { cls: 'b3', min: 30, max: 59, label: '30 to 59' },
  { cls: 'b4', min: 60, max: 9999, label: '60 or more' }
];
const binOf = n => BINS.find(b => n >= b.min && n <= b.max).cls;
const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVGNS = 'http://www.w3.org/2000/svg';
const $ = s => document.querySelector(s);
const stage = $('#stage'), map = $('#map'), panel = $('#panel'), tip = $('#tip');

const S = { mode: 'guess', revealed: new Set(), sel: null, view: 'overview', guess: {}, year: 2026, playing: false, timer: null, back: 'overview' };

/* ---------- helpers ---------- */
function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(Infinity)) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(String(k)));
  return n;
}
function sv(tag, attrs) {
  const n = document.createElementNS(SVGNS, tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
  return n;
}
const nameOf = id => D[id].short || D[id].name;
const isShown = id => S.view === 'timeline' || S.mode === 'answers' || S.revealed.has(id);
const countAt = (id, y) => { let n = 0; for (const m of D[id].timeline) if (m.y <= y) n = m.n; return n; };
const valueOf = id => S.view === 'timeline' ? countAt(id, S.year) : D[id].count;
const plural = n => n === 1 ? 'disorder' : 'disorders';
const nb = t => t.replace(/\b(type|types|CPT) ([IV]+)/g, '$1\u00a0$2').replace(/([IV]+) & ([IV]+)/g, '$1\u00a0&\u00a0$2');

function add(parent, ...kids) { for (const k of kids.flat(Infinity)) if (k != null && k !== false) parent.append(k.nodeType ? k : document.createTextNode(String(k))); return parent; }

/* ---------- stage scaling ---------- */
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px, ${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  stage.dataset.scale = s;
}
addEventListener('resize', fit); fit();

/* ---------- map ---------- */
document.querySelector('#map .landbase').setAttribute('d', GEO.land);
GEO.context.forEach(c => document.querySelector('#ctx').append(sv('path', { class: 'ctx', d: c.d })));
const paths = {}, labs = {}, badges = {};
const focusG = $('#focus');
GEO.focus.forEach(f => {
  const p = sv('path', { d: f.d, class: 'f unk', 'data-id': f.id, tabindex: '0', role: 'button', pathLength: '1' });
  p.style.setProperty('--i', ORDER.indexOf(f.id));
  focusG.append(p); paths[f.id] = p;
});
ORDER.forEach((id, i) => {
  const L = LABELS[id];
  if (L.callout) {
    const [x1, y1, x2, y2] = L.callout;
    const ln = sv('line', { x1, y1, x2, y2, class: 'leader' }); ln.style.setProperty('--i', i);
    const dot = sv('circle', { cx: x1, cy: y1, r: 3.2, class: 'leaderdot' }); dot.style.setProperty('--i', i);
    $('#leaders').append(ln, dot);
  }
  const g = sv('g', { class: 'lab', 'data-id': id });
  g.style.setProperty('--i', i);
  const t = sv('text', { class: 'nm', x: L.x, y: L.y }); t.textContent = nameOf(id);
  const r = sv('rect', { class: 'bd', rx: 13, ry: 13, height: 26 });
  const v = sv('text', { class: 'bv q' }); v.textContent = '?';
  g.append(t, r, v); $('#labels').append(g);
  labs[id] = { g, t, r, v, L };
  const ring = sv('circle', { class: 'pulse', cx: L.px, cy: L.py, r: 8 });
  $('#pulses').append(ring); badges[id] = ring;
});
function layoutLabels() {
  ORDER.forEach(id => {
    const { t, r, v, L } = labs[id];
    t.setAttribute('x', 0); t.setAttribute('text-anchor', 'start');
    const w = t.getComputedTextLength();
    v.setAttribute('x', 0);
    const bw = Math.max(32, v.getComputedTextLength() + 16);
    const total = w + 7 + bw;
    const x0 = L.anchor === 'end' ? L.x - total : L.anchor === 'start' ? L.x : L.x - total / 2;
    t.setAttribute('x', x0); t.setAttribute('y', L.y);
    r.setAttribute('x', x0 + w + 7); r.setAttribute('y', L.y - 19.5); r.setAttribute('width', bw);
    v.setAttribute('x', x0 + w + 7 + bw / 2); v.setAttribute('y', L.y - 6.5);
  });
}

function legend() {
  const g = $('#legend'); g.textContent = '';
  const bg = sv('rect', { x: -16, y: -34, width: 196, rx: 10, fill: 'rgba(247,247,244,.82)' });
  g.append(bg);
  const tt = sv('text', { class: 'lg-t', x: 0, y: -6 }); tt.textContent = 'Disorders screened'; g.append(tt);
  let y = 22;
  const rows = BINS.map(b => ({ fill: `var(--${b.cls})`, label: b.label, u: false })).reverse();
  if (S.mode === 'guess' && S.view !== 'timeline') rows.push({ fill: 'var(--unk)', label: 'Not revealed', u: true });
  rows.forEach(rw => {
    g.append(sv('rect', { class: 'lg-s' + (rw.u ? ' u' : ''), x: 0, y: y - 9, width: 26, height: 18, rx: 4, fill: rw.fill }));
    const tx = sv('text', { class: 'lg-l', x: 38, y }); tx.textContent = rw.label; g.append(tx);
    y += 28;
  });
  bg.setAttribute('height', y + 6);
}

function paintMap() {
  ORDER.forEach(id => {
    const p = paths[id], shown = isShown(id), n = valueOf(id);
    p.classList.remove('unk', 'b0', 'b1', 'b2', 'b3', 'b4');
    p.classList.add(shown ? binOf(n) : 'unk');
    const { v } = labs[id];
    v.textContent = shown ? String(n) : '?';
    v.classList.toggle('q', !shown);
    p.setAttribute('aria-label', shown ? `${D[id].name}: ${n} ${plural(n)} screened` : `${D[id].name}: not revealed yet`);
    p.classList.toggle('sel', S.sel === id && S.view === 'country');
    labs[id].g.classList.toggle('sel', S.sel === id && S.view === 'country');
  });
  if (S.sel && S.view === 'country') focusG.append(paths[S.sel]);
  layoutLabels();
  legend();
}
function pulse(id) {
  if (REDUCE) return;
  const old = badges[id], ring = old.cloneNode();
  ring.classList.add('go'); old.replaceWith(ring); badges[id] = ring;
}

/* ---------- tooltip ---------- */
function showTip(id, x, y) {
  const shown = isShown(id), n = valueOf(id);
  tip.textContent = '';
  tip.append(el('b', { text: D[id].name }), document.createElement('br'),
    shown ? `${n} ${plural(n)} screened` : 'Click to guess');
  const s = +stage.dataset.scale || 1;
  tip.style.left = Math.min(1890 - 260, x + 18) + 'px';
  tip.style.top = Math.max(8, y - 70) + 'px';
  tip.classList.add('on');
}
function stagePoint(e) {
  const r = stage.getBoundingClientRect(), s = +stage.dataset.scale || 1;
  return [(e.clientX - r.left) / s, (e.clientY - r.top) / s];
}
function hookTargets(node, id) {
  node.addEventListener('click', () => select(id));
  node.addEventListener('pointermove', e => { const [x, y] = stagePoint(e); showTip(id, x, y); });
  node.addEventListener('pointerleave', () => tip.classList.remove('on'));
}
ORDER.forEach(id => {
  hookTargets(paths[id], id); hookTargets(labs[id].g, id);
  paths[id].addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !(S.view === 'country' && S.sel === id)) { e.preventDefault(); e.stopPropagation(); select(id); } });
  paths[id].addEventListener('focus', () => { const L = LABELS[id]; showTip(id, L.px, L.py + 148); });
  paths[id].addEventListener('blur', () => tip.classList.remove('on'));
});

/* ---------- header + mode ---------- */
function header() {
  $('#sub').textContent = S.view === 'timeline'
    ? 'Watch national programmes start and grow, 1990 to today.'
    : S.mode === 'guess'
      ? 'How many disorders does each national programme screen for? Pick a country, guess, then reveal.'
      : `Disorders on each country’s official national newborn screening panel, as of ${DATA.asOf}.`;
  $('#mGuess').setAttribute('aria-pressed', S.mode === 'guess');
  $('#mAns').setAttribute('aria-pressed', S.mode === 'answers');
  $('#bTl').setAttribute('aria-pressed', S.view === 'timeline');
  $('#bTb').setAttribute('aria-pressed', S.view === 'table');
  stage.classList.toggle('tl', S.view === 'timeline');
}
function setMode(m) {
  if (S.view === 'timeline') stopTimeline(false);
  S.mode = m;
  if (S.view === 'country') render({ keepSpot: false });
  else render();
}

/* ---------- panel views ---------- */
function mount(node) {
  panel.textContent = '';
  node.classList.add('view');
  if (!REDUCE) node.classList.add('enter');
  panel.append(node);
}
function keysBlock() {
  const rows = [['→', 'Next step (reveal, then next country)'], ['←', 'Previous country'], ['0–9', 'Type the class guess'], ['Enter', 'Reveal'], ['T', 'Timeline'], ['A', 'Switch guess / answers'], ['Esc', 'Back to this overview']];
  return el('div', { class: 'keys', 'aria-label': 'Keyboard shortcuts' }, rows.map(([k, t]) => [el('kbd', { text: k }), el('span', { text: t })]));
}
function fine() {
  return el('p', { class: 'fine', text: 'Counts follow each programme’s official list, so groupings differ between countries. Hearing and heart (pulse-oximetry) screening are not counted. Boundaries: Natural Earth, Egypt worldview.' });
}
function viewOverview() {
  const v = el('section', { 'aria-label': 'Overview' });
  if (S.mode === 'guess') {
    const done = S.revealed.size;
    add(v,
      el('h2', { text: 'Guess, then reveal' }),
      el('p', { class: 'lede', text: 'Every newborn gives the same heel-prick blood spot. How many disorders it is tested for depends on where the baby is born.' }),
      el('ol', { class: 'steps' },
        el('li', { text: 'Pick a country on the map, or press the right arrow.' }),
        el('li', { text: 'Ask the class how many disorders its programme screens for, and type their guess.' }),
        el('li', { text: 'Press Reveal to fill the blood spot and show the full panel.' })),
      done ? el('div', { class: 'row' }, el('span', { class: 'since', text: `${done} of ${ORDER.length} revealed` }),
        el('button', { class: 'btn quiet', text: 'Start over', onclick: () => { S.revealed.clear(); S.guess = {}; render(); } })) : null,
      keysBlock(), fine());
  } else {
    const top = ORDER.reduce((a, id) => D[id].count > D[a].count ? id : a, ORDER[0]);
    const zeros = ORDER.filter(id => D[id].count === 0).length;
    add(v,
      el('h2', { text: `From none to ${D[top].count}` }),
      el('p', { class: 'lede', text: `${nameOf(top)} screens every newborn for ${D[top].count} disorders. ${cap(words(zeros))} of the ${ORDER.length} countries have no national programme, so whether a baby is tested depends on the hospital.` }),
      el('p', { class: 'lede', text: 'Select a country for its full panel and sources, or play the timeline.' }),
      keysBlock(), fine());
  }
  mount(v);
}

function spotSVG(id) {
  const s = sv('svg', { class: 'dbs', viewBox: '0 0 212 212', role: 'img' });
  s.append(sv('circle', { class: 'ring', cx: 106, cy: 106, r: 103 }));
  const g = sv('g', { filter: 'url(#rough)' });
  g.append(sv('circle', { class: 'spot', cx: 106, cy: 106, r: 93 }));
  s.append(g);
  const q = sv('text', { class: 'q', x: 106, y: 110 }); q.textContent = '?';
  const n = sv('text', { class: 'num', x: 106, y: 110 }); n.textContent = '0';
  s.append(q, n);
  s.setAttribute('aria-label', `${D[id].name}: number of disorders screened`);
  return s;
}
function countUp(node, to, ms) {
  if (REDUCE || to === 0) { node.textContent = String(to); return; }
  const t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    node.textContent = String(Math.round(to * e));
    if (k < 1) requestAnimationFrame(step);
  };
  node.textContent = '0';
  requestAnimationFrame(step);
}
function fitList(box) {
  let fs = 19;
  box.style.fontSize = fs + 'px';
  while (box.scrollHeight > box.clientHeight + 1 && fs > 14) { fs -= 0.5; box.style.fontSize = fs + 'px'; }
}
function listBlock(id) {
  const c = D[id], box = el('div', { class: 'list' });
  if (!c.groups.length) { box.append(el('p', { class: 'wait', text: 'Nothing is screened on a national panel.' })); return box; }
  if (c.partialList) box.append(el('p', { class: 'partial', text: `Partial list: ${c.count} disorders in total.` }));
  c.groups.forEach(([g, items]) => {
    box.append(el('p', { class: 'grp' }, el('b', { text: g }), items.map(nb).join(', ')));
  });
  return box;
}
function sourcesBlock(id) {
  return el('ol', { class: 'src', 'aria-label': 'Sources' }, D[id].sources.map(s => el('li', null,
    el('a', { href: s.doi ? `https://doi.org/${s.doi}` : s.url, target: '_blank', rel: 'noopener', text: s.label }),
    s.doi ? ` doi:${s.doi}` : null)));
}

function viewCountry(id, opts = {}) {
  const c = D[id], shown = isShown(id);
  const v = el('section', { 'aria-label': c.name });
  const dbs = spotSVG(id);
  const side = el('div', { class: 'side' });
  const hero = el('div', { class: 'hero' }, dbs, side);
  const chev = d => { const s = sv('svg', { viewBox: '0 0 24 24', width: 22, height: 22, 'aria-hidden': 'true' }); s.append(sv('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); return s; };
  const navs = el('div', { class: 'navs' },
    el('button', { class: 'btn', 'aria-label': 'Previous country', title: 'Previous country', onclick: stepPrev }, chev('M15 5l-7 7 7 7')),
    el('button', { class: 'btn', 'aria-label': S.mode === 'guess' && !shown ? 'Reveal' : 'Next country', title: 'Next', onclick: stepNext }, chev('M9 5l7 7-7 7')));
  v.append(
    el('div', { class: 'cname' }, el('h2', { text: c.name }), navs),
    el('p', { class: 'since', text: c.since ? `National programme since ${c.since}` : 'No national programme' }),
    hero);
  let list = null, note = null, src = null;
  if (!shown) {
    const gval = el('div', { class: 'gval' + (S.guess[id] ? '' : ' empty'), 'aria-live': 'polite', text: S.guess[id] || '–' });
    const bump = d => { const cur = parseInt(S.guess[id] || '0', 10); S.guess[id] = String(Math.max(0, Math.min(199, cur + d))); gval.textContent = S.guess[id]; gval.classList.remove('empty'); };
    side.append(
      el('p', { class: 'prompt', text: `How many disorders does ${nameOf(id)} screen every newborn for?` }),
      el('div', { class: 'guess' },
        el('span', { class: 'lbl', text: 'Class guess' }),
        el('button', { class: 'btn step', 'aria-label': 'Decrease guess', text: '−', onclick: () => bump(-1) }),
        gval,
        el('button', { class: 'btn step', 'aria-label': 'Increase guess', text: '+', onclick: () => bump(1) })),
      el('div', { class: 'revealrow' }, el('button', { class: 'btn primary', text: 'Reveal', onclick: () => reveal(id) })));
    v._gval = gval;
    list = el('div', { class: 'list' }, el('p', { class: 'wait', text: 'The full panel and sources appear after the reveal.' }));
    v.append(list);
  } else {
    side.append(el('p', { class: 'head', text: c.headline }));
    const g = S.guess[id];
    if (g) side.append(el('p', { class: 'cmp' }, 'Class guess ', el('b', { text: g }), `, actual ${c.count}.`));
    list = listBlock(id);
    note = el('p', { class: 'note', text: c.note });
    src = sourcesBlock(id);
    v.append(list, note, src);
  }
  mount(v);
  if (shown) {
    fitList(list);
    fillSpot(dbs, id, !opts.instant);
    if (opts.stagger && !REDUCE) {
      [...list.querySelectorAll('.grp')].forEach((p, i) => { p.classList.add('hide'); setTimeout(() => { p.classList.add('show'); p.classList.remove('hide'); }, 700 + i * 110); });
    }
  }
  return v;
}
function fillSpot(dbs, id, animate) {
  const n = D[id].count, num = dbs.querySelector('.num');
  if (n === 0) { dbs.classList.add('zero'); num.textContent = '0'; return; }
  if (!animate || REDUCE) { dbs.classList.add('filled'); num.textContent = String(n); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    dbs.classList.add('filled');
    setTimeout(() => countUp(num, n, 1000), 250);
  }));
}

function viewTimeline() {
  const v = el('section', { 'aria-label': 'Timeline' });
  const yr = el('p', { class: 'yr', id: 'tlYear', text: S.year });
  const play = el('button', { class: 'btn primary', id: 'tlPlay', text: S.playing ? 'Pause' : (S.year >= 2026 ? 'Play from 1990' : 'Play'), onclick: () => S.playing ? pauseTimeline() : playTimeline() });
  const range = el('input', { type: 'range', min: 1990, max: 2026, step: 1, value: S.year, 'aria-label': 'Year' });
  range.addEventListener('input', () => { pauseTimeline(); setYear(+range.value, false); });
  v.append(
    el('h2', { text: 'Timeline' }), yr,
    el('div', { class: 'tlctl' }, play, range),
    el('p', { class: 'tlsum', id: 'tlSum' }),
    el('ul', { class: 'log', id: 'tlLog' }),
    el('div', { class: 'foot' }, el('span'), el('button', { class: 'btn', text: 'Close timeline', onclick: () => stopTimeline(true) })));
  mount(v);
  v._range = range;
  updateTimeline(false);
}
const EVENTS = [];
ORDER.forEach(id => D[id].timeline.forEach(m => EVENTS.push({ y: m.y, id, n: m.n, t: m.t })));
EVENTS.sort((a, b) => a.y - b.y || ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
function updateTimeline(fresh) {
  const yr = $('#tlYear'); if (!yr) return;
  yr.textContent = S.year;
  const range = panel.querySelector('input[type=range]'); if (range) range.value = S.year;
  const active = ORDER.filter(id => countAt(id, S.year) > 0);
  const top = ORDER.reduce((a, id) => countAt(id, S.year) > countAt(a, S.year) ? id : a, ORDER[0]);
  $('#tlSum').textContent = active.length
    ? `${active.length} of ${ORDER.length} countries screen nationally. Largest panel: ${nameOf(top)}, ${countAt(top, S.year)}.`
    : `No national programme yet in any of the ${ORDER.length} countries.`;
  const log = $('#tlLog'); log.textContent = '';
  EVENTS.filter(e => e.y <= S.year).reverse().slice(0, 9).forEach(e => {
    log.append(el('li', { class: fresh && e.y === S.year ? 'new' : '' }, el('span', { class: 'y', text: e.y }), el('span', null, el('b', { text: nameOf(e.id) }), `: ${e.t}`)));
  });
  const play = $('#tlPlay');
  if (play) play.textContent = S.playing ? 'Pause' : (S.year >= 2026 ? 'Play from 1990' : 'Play');
}
function setYear(y, fromPlay) {
  S.year = y; paintMap(); updateTimeline(fromPlay);
  if (fromPlay) EVENTS.filter(e => e.y === y).forEach(e => pulse(e.id));
}
function playTimeline() {
  if (S.year >= 2026) setYear(1990, false);
  S.playing = true; updateTimeline(false); tick();
}
function tick() {
  clearTimeout(S.timer);
  if (!S.playing) return;
  if (S.year >= 2026) { S.playing = false; updateTimeline(false); return; }
  const wasEvent = EVENTS.some(e => e.y === S.year);
  S.timer = setTimeout(() => { setYear(S.year + 1, true); tick(); }, wasEvent ? 1150 : 300);
}
function pauseTimeline() { S.playing = false; clearTimeout(S.timer); updateTimeline(false); }
function stopTimeline(rerender) {
  pauseTimeline(); S.year = 2026;
  if (rerender) { S.view = S.back === 'timeline' ? 'overview' : S.back; render(); }
}

function viewTable() {
  const v = el('section', { 'aria-label': 'All countries' });
  const ids = S.mode === 'answers' ? [...ORDER].sort((a, b) => D[b].count - D[a].count || ORDER.indexOf(a) - ORDER.indexOf(b)) : ORDER;
  const half = Math.ceil(ids.length / 2);
  const table = part => el('table', { class: 'tb' },
    el('thead', null, el('tr', null, el('th', { text: 'Country' }), el('th', { class: 'n', text: 'Disorders' }), el('th', { class: 'n', text: 'Since' }))),
    el('tbody', null, part.map(id => {
      const shown = isShown(id), n = D[id].count;
      const tr = el('tr', { class: 'r', tabindex: '0', onclick: () => select(id), onkeydown: e => { if (e.key === 'Enter') { e.stopPropagation(); select(id); } } },
        el('td', null, el('span', { class: 'sw', style: `background:var(--${shown ? binOf(n) : 'unk'})` }), nameOf(id)),
        el('td', { class: 'n', text: shown ? n : '?' }),
        el('td', { class: 'n', text: shown ? (D[id].since || '–') : '?' }));
      return tr;
    })));
  v.append(el('h2', { text: `All ${ORDER.length} countries` }), el('div', { class: 'tbs' }, table(ids.slice(0, half)), table(ids.slice(half))),
    el('div', { class: 'foot' }, el('span'), el('button', { class: 'btn', text: 'Close table', onclick: () => toView('overview') })), fine());
  mount(v);
}

/* ---------- navigation ---------- */
function render(opts = {}) {
  header(); paintMap();
  if (S.view === 'overview') viewOverview();
  else if (S.view === 'country') viewCountry(S.sel, opts);
  else if (S.view === 'timeline') viewTimeline();
  else if (S.view === 'table') viewTable();
}
function toView(v) {
  if (S.view === 'timeline' && v !== 'timeline') pauseTimeline(), (S.year = 2026);
  if (v === 'timeline') S.back = S.view === 'country' ? 'overview' : S.view;
  S.view = v; if (v !== 'country') S.sel = S.sel;
  render();
}
function select(id) {
  if (S.view === 'timeline') { pauseTimeline(); S.year = 2026; }
  S.sel = id; S.view = 'country'; tip.classList.remove('on');
  render({ stagger: true });
}
function reveal(id) {
  if (isShown(id)) return;
  S.revealed.add(id);
  render({ stagger: true });
}
function stepNext() {
  if (S.view === 'timeline') { S.playing ? pauseTimeline() : playTimeline(); return; }
  if (S.view === 'country' && S.sel && !isShown(S.sel)) { reveal(S.sel); return; }
  const i = S.view === 'country' && S.sel ? ORDER.indexOf(S.sel) : -1;
  if (i + 1 < ORDER.length) select(ORDER[i + 1]); else { S.sel = null; toView('overview'); }
}
function stepPrev() {
  if (S.view === 'timeline') return;
  const i = S.view === 'country' && S.sel ? ORDER.indexOf(S.sel) : ORDER.length;
  if (i - 1 >= 0) select(ORDER[i - 1]); else { S.sel = null; toView('overview'); }
}
function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
}

$('#mGuess').addEventListener('click', () => setMode('guess'));
$('#mAns').addEventListener('click', () => setMode('answers'));
$('#bTl').addEventListener('click', () => S.view === 'timeline' ? stopTimeline(true) : toView('timeline'));
$('#bTb').addEventListener('click', () => toView(S.view === 'table' ? 'overview' : 'table'));
$('#bFs').addEventListener('click', fullscreen);

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tg = e.target, k = e.key;
  if (tg && tg.tagName === 'INPUT') { if (k === 'Escape') tg.blur(); return; }
  const onButton = tg && (tg.tagName === 'BUTTON');
  if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !onButton)) { e.preventDefault(); stepNext(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); stepPrev(); }
  else if (k === 'Enter' && !onButton) { if (S.view === 'country' && S.sel && !isShown(S.sel)) { e.preventDefault(); reveal(S.sel); } }
  else if (/^[0-9]$/.test(k) && S.view === 'country' && S.sel && !isShown(S.sel)) {
    const cur = S.guess[S.sel] || ''; S.guess[S.sel] = String(Math.min(199, parseInt((cur.length >= 3 ? '' : cur) + k, 10)));
    const gv = panel.querySelector('.gval'); if (gv) { gv.textContent = S.guess[S.sel]; gv.classList.remove('empty'); }
  }
  else if (k === 'Backspace' && S.view === 'country' && S.sel && !isShown(S.sel)) {
    const cur = (S.guess[S.sel] || '').slice(0, -1); if (cur) S.guess[S.sel] = cur; else delete S.guess[S.sel];
    const gv = panel.querySelector('.gval'); if (gv) { gv.textContent = cur || '–'; gv.classList.toggle('empty', !cur); }
  }
  else if (k === 't' || k === 'T') S.view === 'timeline' ? stopTimeline(true) : toView('timeline');
  else if (k === 'a' || k === 'A') setMode(S.mode === 'guess' ? 'answers' : 'guess');
  else if (k === 'Escape') { if (S.view === 'timeline') stopTimeline(true); else { S.sel = null; toView('overview'); } }
  else if (k === 'f' || k === 'F') fullscreen();
});

/* ---------- start ---------- */
const start = () => {
  render();
  if (REDUCE) stage.classList.remove('intro');
  else setTimeout(() => stage.classList.remove('intro'), 2900);
};
const fontsReady = document.fonts
  ? Promise.all(['400', '600', '800'].map(w => document.fonts.load(`${w} 20px LX`))).catch(() => {})
  : Promise.resolve();
fontsReady.then(start);
if (document.fonts) document.fonts.addEventListener('loadingdone', () => layoutLabels());
})();
