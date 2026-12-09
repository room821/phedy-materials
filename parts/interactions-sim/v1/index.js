// phedy 재료 부품: 광전 효과·콤프턴 산란·쌍생성의 상대 확률 시뮬 (interactions-sim v1, 2026-12-09)
// 물질 하나의 상호작용별 질량 단면적(cm²/g, NIST XCOM)을 에너지에 대해 로그-로그로 그리고, 어느 작용이 우세한지
// 구역을 나눈다. 아래에는 교과서의 '세 구역 그림'(원자번호 Z 대 광자 에너지, 두 경계선)을 XCOM 값으로 그린다.
// 외부 라이브러리 없음(SVG). 데이터는 photon-interactions 의 data.js 를 import 로 읽는다.
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/interactions-sim/v1/index.js';
//   const sim = mount(el, { material: 'water', energyKeV: 100, mode: 'cross' });
//   await sim.ready;
//   sim.set({ material: 'lead', energyKeV: 500 })
//   sim.set({ mode: 'fraction' })    // 'cross' 단면적 로그-로그 | 'fraction' 전체에서 차지하는 몫(가로 로그, 세로 0~1)
//   sim.values()  // { photoelectric, compton, pair, coherent, total, frac: {...}, dominant }
// 옵션: data(주소 또는 객체), material, energyKeV(1~100000), mode, showCoherent(기본 true), showMap(기본 true), controls(기본 true)
// 순수 함수: partsAt(rows, E_MeV), effectiveZ(bounds, E_pe_eq_compton) — 혼합물의 '광전=콤프턴' 에너지를 원소 곡선에 대어 찾은 유효 Z

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
// 글자 크기 배율: 그림이 좁게 그려져도 화면에서 글자가 약 14px 아래로 작아지지 않게(최대 1.35배)
let FS = 1;
const fontScale = (svg, W) => { const w = svg.getBoundingClientRect().width; return w > 0 ? Math.min(1.35, Math.max(1, (14 / 13) * W / w)) : 1; };
const C = { ink: '#1d232b', axis: '#555d66', grid: '#e4e7eb', pe: '#1f5fbf', co: '#c2410c', pp: '#0f7a55', coh: '#8a9099', tot: '#1d232b', shade: '#f2f4f7' };
// 데이터는 data.js(export default) 를 import 로 읽는다(게시형 아티팩트는 fetch 가 막히고 jsDelivr 모듈 import 만 열림).
// options.data: 이미 읽은 객체, 또는 data.js 주소(문자열·URL).
// 상대 주소는 페이지 기준으로 푼다(import() 는 그냥 두면 이 파일 기준이라).
const importData = async (u) => { const abs = typeof document !== 'undefined' ? new URL(String(u), document.baseURI).href : String(u); const m = await import(/* @vite-ignore */ abs); return m.default ?? m; };
const isUrl = (v) => typeof v === 'string' || v instanceof URL;
const DEFAULT_DATA = new URL('../../../data/photon-interactions/v1/data.js', import.meta.url).href;
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pow10 = (n) => '10' + String(n).split('').map((c) => SUP[c]).join('');

function el(name, attrs = {}, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function text(parent, x, y, s, a = {}) { const t = el('text', { x, y, fill: C.ink, 'font-family': FONT, ...a, 'font-size': +((a['font-size'] || 13) * FS).toFixed(1) }, parent); t.textContent = s; return t; }
const fmtE = (keV) => (keV >= 1000 ? (+(keV / 1000).toPrecision(3)) + ' MeV' : (+keV.toPrecision(3)) + ' keV');
const ELabel = { 0.001: '1 keV', 0.01: '10 keV', 0.1: '100 keV', 1: '1 MeV', 10: '10 MeV', 100: '100 MeV' };

// 행: [E, coherent, incoherent, photoelectric, pair_nuc, pair_el, total_coh, total_nocoh, edge]
export function partsAt(rows, E) {
  const pts = rows;
  let i = 0;
  for (let k = 0; k < pts.length; k++) if (pts[k][0] <= E) i = k;
  const a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)];
  const lerp = (j) => {
    if (b[0] === a[0] || E <= a[0]) return a[j];
    const va = a[j], vb = b[j];
    if (va <= 0 || vb <= 0) { const f = (E - a[0]) / (b[0] - a[0]); return va + f * (vb - va); }
    const f = Math.log(E / a[0]) / Math.log(b[0] / a[0]);
    return Math.exp(Math.log(va) + f * (Math.log(vb) - Math.log(va)));
  };
  const coherent = lerp(1), compton = lerp(2), photoelectric = lerp(3), pair = lerp(4) + lerp(5), total = lerp(6);
  const sum = coherent + compton + photoelectric + pair;
  const frac = { coherent: coherent / sum, compton: compton / sum, photoelectric: photoelectric / sum, pair: pair / sum };
  const big = { photoelectric, compton, pair };
  const dominant = Object.keys(big).reduce((p, q) => (big[q] > big[p] ? q : p));
  return { E, coherent, compton, photoelectric, pair, total, frac, dominant };
}

// 원소 경계 곡선(Z, E)에 혼합물의 경계 에너지를 대어 Z 를 거꾸로 찾는다(로그 E 에 선형 보간)
export function effectiveZ(bounds, E) {
  const el_ = bounds.filter((b) => b.Z && b.E_pe_eq_compton_MeV).sort((p, q) => p.Z - q.Z);
  for (let i = 0; i < el_.length - 1; i++) {
    const a = el_[i], b = el_[i + 1];
    if (E >= a.E_pe_eq_compton_MeV && E <= b.E_pe_eq_compton_MeV) {
      const f = Math.log(E / a.E_pe_eq_compton_MeV) / Math.log(b.E_pe_eq_compton_MeV / a.E_pe_eq_compton_MeV);
      return a.Z + f * (b.Z - a.Z);
    }
  }
  return null;
}

const STYLE = `
.phedy-int{font-family:${FONT};color:${C.ink};}
.phedy-int .ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:8px 0 4px;font-size:14px}
.phedy-int .ctl label{display:flex;gap:6px;align-items:center}
.phedy-int .ctl input[type=range]{width:200px}
.phedy-int .ctl select{font:inherit;font-size:14px;padding:2px 6px}
.phedy-int .out{font-size:14px;line-height:1.6;margin-top:4px}
.phedy-int .note{font-size:13px;color:#555d66;margin-top:4px}
`;
const NAME = { photoelectric: '광전 효과', compton: '콤프턴 산란', pair: '쌍생성', coherent: '간섭성(레일리) 산란' };

export function mount(host, options = {}) {
  const st = { material: 'water', energyKeV: 100, mode: 'cross', showCoherent: true, showMap: true, controls: true, ...options };
  const root = document.createElement('div'); root.className = 'phedy-int';
  const style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style);
  host.appendChild(root);
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  const W = 860;
  const svg = el('svg', { role: 'img', 'aria-label': '광자 상호작용 단면적' });
  svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block';
  const out = document.createElement('div'); out.className = 'out';
  const note = document.createElement('div'); note.className = 'note';
  if (st.controls) root.appendChild(ctl);
  root.append(svg, out, note);

  let rafR = 0, lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(root.getBoundingClientRect().width); if (w === lastW) return; lastW = w; cancelAnimationFrame(rafR); rafR = requestAnimationFrame(() => draw()); });
  ro.observe(root);
  let data = null, destroyed = false, ui = {};
  const handle = {
    ready: null, svg,
    set(o = {}) { Object.assign(st, o); sync(); draw(); return handle; },
    get state() { return { ...st }; },
    values: () => partsAt(data.materials[st.material].rows.filter((r) => r[8] == null || true), st.energyKeV / 1000),
    destroy() { destroyed = true; ro.disconnect(); root.remove(); },
  };

  function build() {
    if (!st.controls) return;
    ctl.textContent = '';
    const lab = (t, input, extra) => { const l = document.createElement('label'); l.append(t, input); if (extra) l.append(extra); ctl.appendChild(l); return input; };
    const sel = document.createElement('select');
    const order = Object.keys(data.materials).sort((a, b) => (data.materials[a].Z ?? 7.5) - (data.materials[b].Z ?? 7.5));
    for (const k of order) { const o = document.createElement('option'); o.value = k; o.textContent = data.materials[k].name_ko + (data.materials[k].Z ? `, Z = ${data.materials[k].Z}` : ''); sel.appendChild(o); }
    ui.mat = lab('물질', sel);
    const e = document.createElement('input'); e.type = 'range'; e.min = 0; e.max = 1000; ui.eLab = document.createElement('span');
    ui.e = lab('에너지', e, ui.eLab);
    const md = document.createElement('select');
    for (const [v, s] of [['cross', '단면적(로그-로그)'], ['fraction', '전체 중 몫(0~1)']]) { const o = document.createElement('option'); o.value = v; o.textContent = s; md.appendChild(o); }
    ui.mode = lab('세로축', md);
    sel.onchange = () => { st.material = sel.value; draw(); };
    e.oninput = () => { st.energyKeV = eFrom(+e.value); sync(); draw(); };
    md.onchange = () => { st.mode = md.value; draw(); };
  }
  const eFrom = (s) => +(Math.pow(10, (s / 1000) * 5) * 1).toPrecision(3);   // 1 keV ~ 100 MeV
  const sFrom = (k) => Math.round(1000 * Math.log10(k) / 5);
  function sync() { if (!ui.mat || !data) return; ui.mat.value = st.material; ui.e.value = sFrom(st.energyKeV); ui.eLab.textContent = fmtE(st.energyKeV); ui.mode.value = st.mode; }

  function draw() {
    if (!data || destroyed) return;
    svg.textContent = '';
    FS = fontScale(svg, W);
    const H = st.showMap ? 820 : 430;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg);
    const m = data.materials[st.material];
    const rows = m.rows;
    const v = partsAt(rows, st.energyKeV / 1000);
    const bd = data.dominance_boundaries.find((b) => b.material === st.material) || {};
    const px = 90, py = 44, pw = 720, ph = 320;
    const e0 = -3, e1 = 2;
    const X = (E) => px + pw * (Math.log10(E) - e0) / (e1 - e0);
    text(svg, px, 26, `${m.name_ko}: 상호작용별 질량 단면적(NIST XCOM)`, { 'font-size': 15, 'font-weight': 600 });
    const defs = el('defs', {}, svg);
    const cp = el('clipPath', { id: 'int-clip' }, defs); el('rect', { x: px, y: py, width: pw, height: ph }, cp);
    // 우세 구역 음영(광전 / 콤프턴 / 쌍생성)
    const a1 = bd.E_pe_eq_compton_MeV, a2 = bd.E_compton_eq_pair_MeV;
    if (a1 && a2) {
      el('rect', { x: X(a1), y: py, width: X(a2) - X(a1), height: ph, fill: C.shade }, svg);
      for (const [E, s] of [[a1, fmtE(a1 * 1000)], [a2, fmtE(a2 * 1000)]]) {
        el('line', { x1: X(E), y1: py, x2: X(E), y2: py + ph, stroke: C.axis, 'stroke-dasharray': '4 3' }, svg);
        text(svg, X(E) + 4, py + ph - 8, s, { 'font-size': 12.5, fill: C.axis });
      }
      const mid = (p, q) => (X(p) + X(q)) / 2;
      text(svg, mid(0.001, a1), py + 18, '광전 효과 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.pe });
      text(svg, mid(a1, a2), py + 18, '콤프턴 산란 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.co });
      text(svg, mid(a2, 100), py + 18, '쌍생성 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.pp });
    }
    // 세로축
    let Y, yTicks;
    if (st.mode === 'cross') {
      const vals = rows.flatMap((r) => [r[1], r[2], r[3], r[4] + r[5], r[6]]).filter((x) => x > 0);
      const top = Math.ceil(Math.log10(Math.max(...vals))), bot = Math.max(top - 9, Math.floor(Math.log10(Math.min(...vals.filter((x) => x > 1e-6)))));
      Y = (u) => py + ph * (1 - (Math.log10(Math.max(u, 1e-12)) - bot) / (top - bot));
      yTicks = []; for (let n = bot; n <= top; n++) yTicks.push([Math.pow(10, n), pow10(n)]);
      text(svg, 24, py + ph / 2, '질량 단면적 (cm²/g)', { 'text-anchor': 'middle', transform: `rotate(-90 24 ${py + ph / 2})` });
    } else {
      Y = (f) => py + ph * (1 - f);
      yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => [f, String(f)]);
      text(svg, 24, py + ph / 2, '전체 상호작용 중 몫', { 'text-anchor': 'middle', transform: `rotate(-90 24 ${py + ph / 2})` });
    }
    for (const [u, s] of yTicks) { el('line', { x1: px, y1: Y(u), x2: px + pw, y2: Y(u), stroke: C.grid }, svg); text(svg, px - 8, Y(u) + 4, s, { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis }); }
    for (let n = e0; n <= e1; n++) {
      const E = Math.pow(10, n);
      el('line', { x1: X(E), y1: py, x2: X(E), y2: py + ph, stroke: C.grid }, svg);
      text(svg, X(E), py + ph + 18, ELabel[E], { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis });
      for (let k = 2; k < 10 && n < e1; k++) el('line', { x1: X(k * E), y1: py + ph, x2: X(k * E), y2: py + ph - 4, stroke: C.axis }, svg);
    }
    text(svg, px + pw / 2, py + ph + 40, '광자 에너지 (로그 눈금)', { 'text-anchor': 'middle' });
    el('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: C.axis }, svg);
    const g = el('g', { 'clip-path': 'url(#int-clip)' }, svg);
    const series = [
      ['photoelectric', (r) => r[3], C.pe, null, 2.4],
      ['compton', (r) => r[2], C.co, null, 2.4],
      ['pair', (r) => r[4] + r[5], C.pp, null, 2.4],
    ];
    if (st.showCoherent) series.push(['coherent', (r) => r[1], C.coh, '5 4', 1.6]);
    if (st.mode === 'cross') series.push(['total', (r) => r[6], C.tot, '2 3', 1.6]);
    for (const [k, f, col, dash, w] of series) {
      let d = '', pen = false;
      for (const r of rows) {
        let u = f(r);
        if (st.mode === 'fraction') { const s = r[1] + r[2] + r[3] + r[4] + r[5]; u = f(r) / s; }
        if (!(u > 0)) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(r[0]).toFixed(1) + ',' + Y(u).toFixed(1); pen = true;
      }
      el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }, g);
    }
    // 범례(그림 안 오른쪽 위가 아닌 아래 바깥)
    let lx = px;
    const legend = [['광전 효과', C.pe, null], ['콤프턴 산란', C.co, null], ['쌍생성(핵+전자)', C.pp, null]];
    if (st.showCoherent) legend.push(['간섭성 산란', C.coh, '5 4']);
    if (st.mode === 'cross') legend.push(['전체 감쇠 μ/ρ', C.tot, '2 3']);
    for (const [s, col, dash] of legend) {
      el('line', { x1: lx, y1: py + ph + 62, x2: lx + 26, y2: py + ph + 62, stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': dash }, svg);
      text(svg, lx + 32, py + ph + 66, s, { 'font-size': 13 });
      lx += 40 + s.length * 13;
    }
    // 지금 에너지 선
    const xe = X(st.energyKeV / 1000);
    el('line', { x1: xe, y1: py, x2: xe, y2: py + ph, stroke: C.ink, 'stroke-width': 1.4 }, svg);
    const vals = st.mode === 'cross' ? v : { photoelectric: v.frac.photoelectric, compton: v.frac.compton, pair: v.frac.pair, coherent: v.frac.coherent };
    for (const [k, col] of [['photoelectric', C.pe], ['compton', C.co], ['pair', C.pp]]) if (vals[k] > 0) el('circle', { cx: xe, cy: Y(vals[k]), r: 4.5, fill: '#fff', stroke: col, 'stroke-width': 2 }, g);

    // 세 구역 그림: Z 대 에너지
    if (st.showMap) {
      const qx = 90, qy = 500, qw = 720, qh = 270;
      const f0 = -2, f1 = 2;
      const QX = (E) => qx + qw * (Math.log10(E) - f0) / (f1 - f0);
      const QY = (Z) => qy + qh * (1 - Z / 100);
      text(svg, qx, qy - 22, '세 구역 그림: 두 작용이 같아지는 에너지(원소별 XCOM 값을 이은 선)', { 'font-size': 15, 'font-weight': 600 });
      const B = data.dominance_boundaries.filter((b) => b.Z).sort((p, q) => p.Z - q.Z);
      for (let n = f0; n <= f1; n++) {
        const E = Math.pow(10, n);
        el('line', { x1: QX(E), y1: qy, x2: QX(E), y2: qy + qh, stroke: C.grid }, svg);
        text(svg, QX(E), qy + qh + 18, ELabel[E], { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis });
        for (let k = 2; k < 10 && n < f1; k++) el('line', { x1: QX(k * E), y1: qy + qh, x2: QX(k * E), y2: qy + qh - 4, stroke: C.axis }, svg);
      }
      for (const Z of [0, 20, 40, 60, 80, 100]) { el('line', { x1: qx, y1: QY(Z), x2: qx + qw, y2: QY(Z), stroke: C.grid }, svg); text(svg, qx - 8, QY(Z) + 4, String(Z), { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis }); }
      text(svg, 24, qy + qh / 2, '흡수체 원자번호 Z', { 'text-anchor': 'middle', transform: `rotate(-90 24 ${qy + qh / 2})` });
      text(svg, qx + qw / 2, qy + qh + 40, '광자 에너지 (로그 눈금)', { 'text-anchor': 'middle' });
      el('rect', { x: qx, y: qy, width: qw, height: qh, fill: 'none', stroke: C.axis }, svg);
      const line = (key, col) => {
        let d = ''; B.forEach((b, i) => { d += (i ? 'L' : 'M') + QX(b[key]).toFixed(1) + ',' + QY(b.Z).toFixed(1); });
        const gq = el('g', { 'clip-path': 'url(#int-clip2)' }, svg);
        el('path', { d, fill: 'none', stroke: col, 'stroke-width': 2.2 }, gq);
        for (const b of B) el('circle', { cx: QX(b[key]), cy: QY(b.Z), r: 2.6, fill: col }, gq);
      };
      const cq = el('clipPath', { id: 'int-clip2' }, defs); el('rect', { x: qx, y: qy, width: qw, height: qh }, cq);
      line('E_pe_eq_compton_MeV', C.ink); line('E_compton_eq_pair_MeV', C.ink);
      text(svg, QX(0.025), QY(62), '광전 효과 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.pe, 'font-size': 14 });
      text(svg, QX(1.0), QY(30), '콤프턴 산란 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.co, 'font-size': 14 });
      text(svg, QX(40), QY(62), '쌍생성 우세', { 'text-anchor': 'middle', 'font-weight': 600, fill: C.pp, 'font-size': 14 });
      text(svg, QX(0.06), QY(88), 'σ(광전) = σ(콤프턴)', { 'font-size': 12.5, fill: C.axis });
      text(svg, QX(5.8), QY(92), 'σ(콤프턴) = κ(쌍생성)', { 'font-size': 12.5, fill: C.axis });
      // 지금 물질·에너지 점
      let Z = m.Z, zNote = '';
      if (!Z && bd.E_pe_eq_compton_MeV) { Z = effectiveZ(data.dominance_boundaries, bd.E_pe_eq_compton_MeV); zNote = ' (유효 Z, 경계선에서 거꾸로 찾음)'; }
      const E = st.energyKeV / 1000;
      if (Z && E >= 0.01 && E <= 100) {
        el('line', { x1: qx, y1: QY(Z), x2: qx + qw, y2: QY(Z), stroke: C.axis, 'stroke-dasharray': '2 3' }, svg);
        el('circle', { cx: QX(E), cy: QY(Z), r: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 }, svg);
        text(svg, QX(E) + 10, QY(Z) - 8, `${m.name_ko}${zNote ? ' Z≈' + Z.toFixed(1) : ''}, ${fmtE(st.energyKeV)}`, { 'font-size': 13, 'font-weight': 600 });
      }
      // 연조직·뼈 Z 띠(진단 영역)
      for (const [key, s] of [['soft-tissue', '연조직'], ['cortical-bone', '치밀뼈']]) {
        const bb = data.dominance_boundaries.find((b) => b.material === key);
        const z = bb && effectiveZ(data.dominance_boundaries, bb.E_pe_eq_compton_MeV);
        if (z) text(svg, qx + 8, QY(z) - 5, `${s} 유효 Z≈${z.toFixed(1)}`, { 'font-size': 12, fill: C.axis });
      }
    }

    // 읽은 값
    const pct = (x) => (x * 100).toPrecision(3) + ' %';
    out.innerHTML = '';
    const add = (k, val, col) => { const s = document.createElement('span'); s.style.marginRight = '18px'; s.innerHTML = `<span style="color:${col}">${k}</span> <b>${val}</b>`; out.appendChild(s); };
    add('광전', `${pct(v.frac.photoelectric)}`, C.pe); add('콤프턴', `${pct(v.frac.compton)}`, C.co); add('쌍생성', `${pct(v.frac.pair)}`, C.pp); add('간섭성', `${pct(v.frac.coherent)}`, C.coh);
    add('우세', NAME[v.dominant], C.ink);
    note.textContent = `${fmtE(st.energyKeV)}에서 ${m.name_ko} 한 번의 상호작용이 어느 작용일지의 비율(간섭성 포함 전체 = 100 %). `
      + '쌍생성은 1.022 MeV(전자 정지 에너지의 두 배) 아래에서는 일어나지 않는다. 뾰족한 턱은 흡수 끝(K·L)이다. 자료: NIST XCOM(Berger 외), 공공 저작물.';
  }

  async function load(src) {
    if (src && !isUrl(src)) return src;
    try { return await importData(src || DEFAULT_DATA); }
    catch (e) { throw new Error('상호작용 데이터를 못 읽었어요: ' + e.message); }
  }
  handle.values = () => partsAt(data.materials[st.material].rows, st.energyKeV / 1000);
  handle.ready = load(st.data).then((d) => { data = d; if (!data.materials[st.material]) st.material = 'water'; build(); sync(); draw(); return handle; });
  return handle;
}
