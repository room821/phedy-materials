// phedy 재료 부품: 방사능 붕괴와 방사 평형 시뮬 (decay-sim v1, 2026-12-09)
// 어미 → 딸 두 단계 붕괴(베이트먼 식). 어미·딸의 방사능을 시간에 대해 그리고, 과도 평형(Mo-99/Tc-99m)·
// 영년 평형(Sr-90/Y-90, Ge-68/Ga-68)·평형 없음(딸이 더 오래 삶)을 보여 준다. 발생기 용리(밀킹)도 넣을 수 있다.
// 반감기는 radionuclides 데이터(IAEA LiveChart, ENSDF)에서 읽는다(못 읽으면 내장 값 없이 사용자가 준 값만 씀).
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/decay-sim/v1/index.js';
//   const sim = mount(el, { preset: 'mo99-tc99m' });
//   await sim.ready;
//   sim.set({ preset: 'sr90-y90' })
//   sim.set({ parentHalfLifeH: 66, daughterHalfLifeH: 6, branching: 0.88, spanH: 168 })   // 직접 값
//   sim.set({ elutionEveryH: 24 })   // 24시간마다 딸을 다 뽑아냄(발생기). 0 이면 안 뽑음
//   sim.values()  // { lambda1, lambda2, tmaxH, ratioEq, kind: 'transient'|'secular'|'none' }
// 옵션: data, preset('mo99-tc99m'|'sr90-y90'|'ge68-ga68'|'no-eq'|null), parentHalfLifeH, daughterHalfLifeH, branching(0~1),
//   spanH(가로축 끝), logY(기본 true), elutionEveryH, controls(기본 true)
// 순수 함수: bateman({ l1, l2, b, A1_0, A2_0 }, t) → { A1, A2 }

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
// 글자 크기 배율: 그림이 좁게 그려져도 화면에서 글자가 약 14px 아래로 작아지지 않게(최대 1.35배)
let FS = 1;
const fontScale = (svg, W) => { const w = svg.getBoundingClientRect().width; return w > 0 ? Math.min(1.35, Math.max(1, (14 / 13) * W / w)) : 1; };
const C = { ink: '#1d232b', axis: '#555d66', grid: '#e4e7eb', p: '#1f5fbf', d: '#c2410c', sum: '#8a9099' };
// 데이터는 data.js(export default) 를 import 로 읽는다(게시형 아티팩트는 fetch 가 막히고 jsDelivr 모듈 import 만 열림).
// options.data: 이미 읽은 객체, 또는 data.js 주소(문자열·URL).
// 상대 주소는 페이지 기준으로 푼다(import() 는 그냥 두면 이 파일 기준이라).
const importData = async (u) => { const abs = typeof document !== 'undefined' ? new URL(String(u), document.baseURI).href : String(u); const m = await import(/* @vite-ignore */ abs); return m.default ?? m; };
const isUrl = (v) => typeof v === 'string' || v instanceof URL;
const DEFAULT_DATA = new URL('../../../data/radionuclides/v1/data.js', import.meta.url).href;
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pow10 = (n) => '10' + String(n).split('').map((c) => SUP[c]).join('');

function el(name, attrs = {}, parent) { const e = document.createElementNS(NS, name); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function text(parent, x, y, s, a = {}) { const t = el('text', { x, y, fill: C.ink, 'font-family': FONT, ...a, 'font-size': +((a['font-size'] || 13) * FS).toFixed(1) }, parent); t.textContent = s; return t; }
function nice(x) { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }

// 딸 방사능(어미 붕괴 중 b 몫만 딸로). A 는 방사능(같은 단위)
export function bateman({ l1, l2, b = 1, A1_0 = 1, A2_0 = 0 }, t) {
  const A1 = A1_0 * Math.exp(-l1 * t);
  let A2;
  if (Math.abs(l2 - l1) < 1e-12 * l2) A2 = b * A1_0 * l2 * t * Math.exp(-l1 * t) + A2_0 * Math.exp(-l2 * t);
  else A2 = b * A1_0 * (l2 / (l2 - l1)) * (Math.exp(-l1 * t) - Math.exp(-l2 * t)) + A2_0 * Math.exp(-l2 * t);
  return { A1, A2 };
}

const HOURS = { s: 1 / 3600, m: 1 / 60, h: 1, d: 24, Y: 365.2422 * 24 };
const PRESETS = {
  'mo99-tc99m': { parent: 'Mo-99', daughter: 'Tc-99m', spanH: 168, label: 'Mo-99 → Tc-99m (과도 평형, 발생기)' },
  'sr90-y90': { parent: 'Sr-90', daughter: 'Y-90', spanH: 24 * 30, label: 'Sr-90 → Y-90 (영년 평형)' },
  'ge68-ga68': { parent: 'Ge-68', daughter: 'Ga-68', spanH: 12, label: 'Ge-68 → Ga-68 (영년 평형, 발생기)' },
  'no-eq': { parent: '어미(예시)', daughter: '딸(예시)', spanH: 60, label: '평형 없음: 딸이 더 오래 삶(어미 1시간·딸 10시간 예시)', custom: [1, 10, 1] },
};

const STYLE = `
.phedy-dec{font-family:${FONT};color:${C.ink};}
.phedy-dec .ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:8px 0 4px;font-size:14px}
.phedy-dec .ctl label{display:flex;gap:6px;align-items:center}
.phedy-dec .ctl input[type=range]{width:150px}
.phedy-dec .ctl select{font:inherit;font-size:14px;padding:2px 6px}
.phedy-dec .out{font-size:14px;line-height:1.6;margin-top:4px}
.phedy-dec .note{font-size:13px;color:#555d66;margin-top:4px}
`;

export function mount(host, options = {}) {
  const st = { preset: 'mo99-tc99m', parentHalfLifeH: null, daughterHalfLifeH: null, branching: null, spanH: null, logY: true, elutionEveryH: 0, controls: true, ...options };
  const root = document.createElement('div'); root.className = 'phedy-dec';
  const style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style); host.appendChild(root);
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  const W = 860, H = 470;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '어미·딸 방사능 곡선' });
  svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block';
  const out = document.createElement('div'); out.className = 'out';
  const note = document.createElement('div'); note.className = 'note';
  if (st.controls) root.appendChild(ctl);
  root.append(svg, out, note);

  let rafR = 0, lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(root.getBoundingClientRect().width); if (w === lastW) return; lastW = w; cancelAnimationFrame(rafR); rafR = requestAnimationFrame(() => draw()); });
  ro.observe(root);
  let nuc = {}, names = { p: '어미', d: '딸' }, destroyed = false, ui = {};

  function applyPreset(k) {
    const p = PRESETS[k]; if (!p) return;
    if (p.custom) { [st.parentHalfLifeH, st.daughterHalfLifeH, st.branching] = p.custom; }
    else {
      const a = nuc[p.parent], b = nuc[p.daughter];
      st.parentHalfLifeH = a ? a.h : st.parentHalfLifeH; st.daughterHalfLifeH = b ? b.h : st.daughterHalfLifeH;
      st.branching = p.parent === 'Mo-99' && nuc['Mo-99'] && nuc['Mo-99'].toMeta ? nuc['Mo-99'].toMeta / 100 : 1;
    }
    st.spanH = p.spanH; names = { p: p.parent, d: p.daughter };
    st.elutionEveryH = k === 'mo99-tc99m' ? st.elutionEveryH : 0;
  }
  const handle = {
    ready: null, svg,
    set(o = {}) {
      if (o.preset && o.preset !== st.preset) { st.preset = o.preset; applyPreset(o.preset); }
      const rest = { ...o }; delete rest.preset;
      if ('parentHalfLifeH' in rest || 'daughterHalfLifeH' in rest) { st.preset = null; names = { p: '어미', d: '딸' }; }
      Object.assign(st, rest); sync(); draw(); return handle;
    },
    get state() { return { ...st }; },
    values,
    destroy() { destroyed = true; ro.disconnect(); root.remove(); },
  };
  function values() {
    const l1 = Math.LN2 / st.parentHalfLifeH, l2 = Math.LN2 / st.daughterHalfLifeH, b = st.branching ?? 1;
    const kind = l2 > l1 * 1.0001 ? (st.parentHalfLifeH / st.daughterHalfLifeH > 100 ? 'secular' : 'transient') : 'none';
    const tmaxH = Math.abs(l2 - l1) > 1e-12 ? Math.log(l2 / l1) / (l2 - l1) : 1 / l1;
    const ratioEq = kind === 'none' ? null : b * l2 / (l2 - l1);
    return { lambda1: l1, lambda2: l2, branching: b, tmaxH, ratioEq, kind, parentHalfLifeH: st.parentHalfLifeH, daughterHalfLifeH: st.daughterHalfLifeH };
  }
  // 반감기 막대: 로그(0.01 h ~ 10^6 h)
  const sl = (h) => Math.round(1000 * (Math.log10(h) + 2) / 8), hs = (s) => +Math.pow(10, s / 1000 * 8 - 2).toPrecision(3);
  function fmtT(h) {
    if (h < 1 / 60) return (+(h * 3600).toPrecision(3)) + '초';
    if (h < 1) return (+(h * 60).toPrecision(3)) + '분';
    if (h < 72) return (+h.toPrecision(3)) + '시간';
    if (h < 24 * 365 * 2) return (+(h / 24).toPrecision(3)) + '일';
    return (+(h / 24 / 365.2422).toPrecision(3)) + '년';
  }
  function build() {
    if (!st.controls) return;
    ctl.textContent = '';
    const lab = (t, input, extra) => { const l = document.createElement('label'); l.append(t, input); if (extra) l.append(extra); ctl.appendChild(l); return input; };
    const ps = document.createElement('select');
    for (const [k, p] of [...Object.entries(PRESETS), ['', { label: '직접 정함' }]]) { const o = document.createElement('option'); o.value = k; o.textContent = p.label; ps.appendChild(o); }
    ui.preset = lab('예', ps);
    const t1 = document.createElement('input'); t1.type = 'range'; t1.min = 0; t1.max = 1000; ui.t1l = document.createElement('span'); ui.t1 = lab('어미 반감기', t1, ui.t1l);
    const t2 = document.createElement('input'); t2.type = 'range'; t2.min = 0; t2.max = 1000; ui.t2l = document.createElement('span'); ui.t2 = lab('딸 반감기', t2, ui.t2l);
    const lg = document.createElement('input'); lg.type = 'checkbox'; ui.log = lab('세로축 로그', lg);
    const el_ = document.createElement('select');
    for (const [v, s] of [[0, '안 함'], [24, '24시간마다'], [12, '12시간마다']]) { const o = document.createElement('option'); o.value = v; o.textContent = s; el_.appendChild(o); }
    ui.elu = lab('용리(딸 뽑기)', el_);
    ps.onchange = () => { if (ps.value) { st.preset = ps.value; applyPreset(ps.value); } else st.preset = null; sync(); draw(); };
    t1.oninput = () => { st.parentHalfLifeH = hs(+t1.value); st.preset = null; names = { p: '어미', d: '딸' }; sync(); draw(); };
    t2.oninput = () => { st.daughterHalfLifeH = hs(+t2.value); st.preset = null; names = { p: '어미', d: '딸' }; sync(); draw(); };
    lg.onchange = () => { st.logY = lg.checked; draw(); };
    el_.onchange = () => { st.elutionEveryH = +el_.value; draw(); };
  }
  function sync() {
    if (!ui.preset) return;
    ui.preset.value = st.preset || ''; ui.t1.value = sl(st.parentHalfLifeH); ui.t2.value = sl(st.daughterHalfLifeH);
    ui.t1l.textContent = fmtT(st.parentHalfLifeH); ui.t2l.textContent = fmtT(st.daughterHalfLifeH);
    ui.log.checked = !!st.logY; ui.elu.value = st.elutionEveryH || 0;
  }
  // 시간 축 단위
  function unitFor(span) { return span <= 2 / 60 ? ['초', 1 / 3600] : span <= 2 ? ['분', 1 / 60] : span <= 72 ? ['시간', 1] : span <= 24 * 400 ? ['일', 24] : ['년', 24 * 365.2422]; }

  function curve(span, n = 600) {
    const v = values(); const pts = [];
    let A2_0 = 0, t0 = 0;
    const every = st.elutionEveryH > 0 ? st.elutionEveryH : Infinity;
    for (let i = 0; i <= n; i++) {
      const t = span * i / n;
      while (t >= t0 + every) { // 용리: 그 순간 딸을 0 으로
        const at = t0 + every; const s = bateman({ l1: v.lambda1, l2: v.lambda2, b: v.branching, A1_0: Math.exp(-v.lambda1 * t0), A2_0 }, at - t0);
        pts.push({ t: at, A1: s.A1, A2: s.A2 }); pts.push({ t: at, A1: s.A1, A2: 0, cut: true });
        t0 = at; A2_0 = 0;
      }
      const s = bateman({ l1: v.lambda1, l2: v.lambda2, b: v.branching, A1_0: Math.exp(-v.lambda1 * t0), A2_0 }, t - t0);
      pts.push({ t, ...s });
    }
    return pts;
  }

  function draw() {
    if (destroyed || !st.parentHalfLifeH || !st.daughterHalfLifeH) return;
    svg.textContent = '';
    FS = fontScale(svg, W);
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg);
    const v = values();
    const span = st.spanH || nice(Math.max(5 * v.tmaxH, 4 * Math.min(st.parentHalfLifeH, st.daughterHalfLifeH) * 2));
    const [uName, uH] = unitFor(span);
    const pts = curve(span);
    const px = 90, py = 40, pw = 720, ph = 330;
    const X = (t) => px + pw * t / span;
    const showSum = v.kind !== 'none' && !st.elutionEveryH;
    const maxA = Math.max(1, ...pts.map((p) => (showSum ? p.A1 + p.A2 : Math.max(p.A1, p.A2))));
    let Y, ticks;
    if (st.logY) {
      // 위 끝은 가장 큰 값 바로 위(빈 십 단위 없이), 아래로 세 자릿수
      const top = Math.log10(maxA * 1.25), bot = top - 3;
      Y = (a) => py + ph * (1 - (Math.log10(Math.max(a, Math.pow(10, bot - 1))) - bot) / (top - bot));
      ticks = [];
      for (let k = Math.ceil(bot); k <= Math.floor(top); k++) for (const m of [1, 2, 5]) { const a = m * Math.pow(10, k); if (Math.log10(a) <= top) ticks.push([a, String(+a.toPrecision(2))]); }
    } else {
      const top = nice(maxA * 1.05);
      Y = (a) => py + ph * (1 - a / top);
      ticks = []; for (let k = 0; k <= 5; k++) ticks.push([top * k / 5, (+(top * k / 5).toPrecision(3)).toString()]);
    }
    text(svg, px, 24, `${names.p === '어미' ? '어미 → 딸' : names.p + ' → ' + names.d}: 처음 어미 방사능을 1 로 둔 상대 방사능`, { 'font-size': 15, 'font-weight': 600 });
    for (const [a, s] of ticks) { el('line', { x1: px, y1: Y(a), x2: px + pw, y2: Y(a), stroke: C.grid }, svg); text(svg, px - 8, Y(a) + 4, s, { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis }); }
    const step = nice(span / uH / 8);
    for (let t = 0; t <= span / uH + 1e-9; t += step) { el('line', { x1: X(t * uH), y1: py, x2: X(t * uH), y2: py + ph, stroke: C.grid }, svg); text(svg, X(t * uH), py + ph + 18, (+t.toPrecision(4)).toString(), { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis }); }
    text(svg, px + pw / 2, py + ph + 40, `시간 (${uName})`, { 'text-anchor': 'middle' });
    text(svg, 26, py + ph / 2, '상대 방사능', { 'text-anchor': 'middle', transform: `rotate(-90 26 ${py + ph / 2})` });
    el('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: C.axis }, svg);
    const defs = el('defs', {}, svg); const cp = el('clipPath', { id: 'dec-clip' }, defs); el('rect', { x: px, y: py, width: pw, height: ph }, cp);
    const g = el('g', { 'clip-path': 'url(#dec-clip)' }, svg);
    const path = (f, col, w, dash) => { let d = ''; pts.forEach((p, i) => { d += (i ? 'L' : 'M') + X(p.t).toFixed(1) + ',' + Y(f(p)).toFixed(1); }); el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }, g); };
    if (showSum) path((p) => p.A1 + p.A2, C.sum, 1.4, '5 4');
    path((p) => p.A1, C.p, 2.4);
    path((p) => p.A2, C.d, 2.4);
    // 딸 최대 시각
    if (!st.elutionEveryH && v.tmaxH < span) {
      const s = bateman({ l1: v.lambda1, l2: v.lambda2, b: v.branching }, v.tmaxH);
      el('line', { x1: X(v.tmaxH), y1: Y(s.A2), x2: X(v.tmaxH), y2: py + ph, stroke: C.ink, 'stroke-dasharray': '3 3' }, svg);
      el('circle', { cx: X(v.tmaxH), cy: Y(s.A2), r: 4, fill: C.ink }, svg);
      text(svg, X(v.tmaxH) + 6, py + ph - 8, `딸 최대 t_max = ${fmtT(v.tmaxH)}`, { 'font-size': 13, 'font-weight': 600 });
    }
    // 범례
    // 범례는 그림 밖 아래 한 줄(곡선을 가리지 않게)
    let lx = px; const ly = py + ph + 68;
    const leg = (col, dash, s) => { el('line', { x1: lx, y1: ly - 4, x2: lx + 28, y2: ly - 4, stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': dash }, svg); text(svg, lx + 34, ly, s, { 'font-size': 13 }); lx += 60 + s.length * 12; };
    const nm = (role, n) => (n === role ? role : `${role} ${n}`);
    leg(C.p, null, `${nm('어미', names.p)} (반감기 ${fmtT(st.parentHalfLifeH)})`);
    leg(C.d, null, `${nm('딸', names.d)} (반감기 ${fmtT(st.daughterHalfLifeH)})`);
    if (v.kind !== 'none' && !st.elutionEveryH) leg(C.sum, '5 4', '합');

    const KIND = { transient: '과도 평형', secular: '영년 평형', none: '평형 없음' };
    out.innerHTML = '';
    const add = (k, val) => { const s = document.createElement('span'); s.style.marginRight = '18px'; s.innerHTML = `${k} <b>${val}</b>`; out.appendChild(s); };
    add('종류', KIND[v.kind]);
    add('딸 최대 시각', fmtT(v.tmaxH));
    if (v.ratioEq) add('평형에서 딸/어미', v.ratioEq.toFixed(3));
    if (v.branching < 1) add('딸로 가는 몫', (v.branching * 100).toFixed(1) + ' %');
    note.textContent = {
      transient: '과도 평형: 어미 반감기가 딸보다 길지만 아주 길지는 않다. 시간이 지나면 딸이 어미와 같은 기울기로 줄고, 딸/어미 = b·λ₂/(λ₂−λ₁) 로 1 보다 조금 크다(Mo-99/Tc-99m 는 일부만 Tc-99m 으로 가서 약 0.96). ',
      secular: '영년 평형: 어미 반감기가 딸보다 훨씬 길다. 딸 방사능이 어미와 같아진다(딸 반감기의 약 7배 뒤 99 % 이상). ',
      none: '평형 없음: 딸 반감기가 어미보다 길다. 어미가 먼저 거의 다 사라진 뒤 딸은 제 반감기로 줄어든다. ',
    }[v.kind] + (st.elutionEveryH ? '용리: 정한 간격마다 딸을 모두 뽑아낸다(발생기 밀킹). 다시 차오르는 모양을 본다. ' : '')
      + (st.preset && st.preset !== 'no-eq' ? '반감기: IAEA LiveChart(ENSDF).' : '');
  }

  async function load(src) {
    if (src && !isUrl(src)) return src;
    try { return await importData(src || DEFAULT_DATA); }
    catch (e) { console.warn('핵종 데이터를 못 읽었어요. 반감기를 직접 넣어야 해요.', e); return null; }
  }
  handle.ready = load(st.data).then((d) => {
    if (d) for (const n of d.nuclides) {
      nuc[n.id] = { h: n.half_life * HOURS[n.half_life_unit], toMeta: n.to_metastable && n.to_metastable.percent };
      if (n.parent_generator) nuc[n.parent_generator.parent] = nuc[n.parent_generator.parent] || { h: n.parent_generator.half_life * HOURS[n.parent_generator.unit] };
    }
    const given = { p: st.parentHalfLifeH, d: st.daughterHalfLifeH, b: st.branching, s: st.spanH };
    if (st.preset) applyPreset(st.preset);
    if (given.p) { st.parentHalfLifeH = given.p; } if (given.d) st.daughterHalfLifeH = given.d; if (given.b != null) st.branching = given.b; if (given.s) st.spanH = given.s;
    build(); sync(); draw(); return handle;
  });
  return handle;
}
