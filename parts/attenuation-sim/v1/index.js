// phedy 재료 부품: 지수 감쇠와 반가층 시뮬 (attenuation-sim v1, 2026-12-09)
// 단일 에너지 광자 빔이 판(slab)을 지날 때 I = I0 · exp(-μx). μ 는 NIST XAAMDI 표(photon-attenuation 데이터)에서
// 로그-로그 보간으로 읽는다. 반가층(HVL = ln2/μ)·1/10가층(TVL = ln10/μ)·평균자유행로(1/μ)를 보여 준다.
// 외부 라이브러리 없음(SVG). 데이터는 photon-attenuation 의 data.js 를 import 로 읽는다.
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/attenuation-sim/v1/index.js';
//   const sim = mount(el, {
//     data: 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/data/photon-attenuation/v1/data.js', // 생략하면 같은 패키지 안 주소
//     material: 'water', energyKeV: 60, thicknessCm: 5,
//   });
//   await sim.ready;
//   sim.set({ material: 'lead', energyKeV: 140 })   // 바꾸면 다시 그림
//   sim.pin()                                        // 지금 곡선을 회색 점선으로 남겨 비교
//   sim.values()  // { mu_rho, mu, hvl_cm, tvl_cm, mfp_cm, transmission, density }
//   sim.destroy()
// 옵션: material, energyKeV(1~20000), thicknessCm(판 두께, 투과율 읽는 자리), xMaxCm(가로축 끝, null 이면 자동 4 HVL),
//   logY(세로축 로그), beam('narrow'|'broad'), controls(기본 true: 내장 조절 막대), materials(보일 물질 키 배열), lang 없음(한국어)
// 순수 함수: muAt(rows, E_MeV, col) — 표에서 μ/ρ(col 1) 또는 μen/ρ(col 2) 보간

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
// 글자 크기 배율: 그림이 좁게 그려져도 화면에서 글자가 약 14px 아래로 작아지지 않게(최대 1.35배)
let FS = 1;
const fontScale = (svg, W) => { const w = svg.getBoundingClientRect().width; return w > 0 ? Math.min(1.35, Math.max(1, (14 / 13) * W / w)) : 1; };
const C = { ink: '#1d232b', axis: '#555d66', grid: '#e4e7eb', main: '#1f5fbf', second: '#c2410c', pin: '#8a9099', fill: '#eef3fb' };
// 데이터는 data.js(export default) 를 import 로 읽는다(게시형 아티팩트는 fetch 가 막히고 jsDelivr 모듈 import 만 열림).
// options.data: 이미 읽은 객체, 또는 data.js 주소(문자열·URL).
// 상대 주소는 페이지 기준으로 푼다(import() 는 그냥 두면 이 파일 기준이라).
const importData = async (u) => { const abs = typeof document !== 'undefined' ? new URL(String(u), document.baseURI).href : String(u); const m = await import(/* @vite-ignore */ abs); return m.default ?? m; };
const isUrl = (v) => typeof v === 'string' || v instanceof URL;
const DEFAULT_DATA = new URL('../../../data/photon-attenuation/v1/data.js', import.meta.url).href;

// 표에서 E(MeV)의 값을 로그-로그 보간. 흡수 끝은 같은 에너지 두 줄(아래·위)이라, E 가 끝과 같으면 위쪽 값.
export function muAt(rows, E, col = 1) {
  if (E <= rows[0][0]) return rows[0][col];
  let i = 0;
  for (let k = 0; k < rows.length; k++) if (rows[k][0] <= E) i = k;
  if (i >= rows.length - 1) return rows[rows.length - 1][col];
  const a = rows[i], b = rows[i + 1];
  if (b[0] === a[0]) return b[col];
  const f = Math.log(E / a[0]) / Math.log(b[0] / a[0]);
  return Math.exp(Math.log(a[col]) + f * (Math.log(b[col]) - Math.log(a[col])));
}

function el(name, attrs = {}, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function text(parent, x, y, s, a = {}) {
  const t = el('text', { x, y, fill: C.ink, 'font-family': FONT, ...a, 'font-size': +((a['font-size'] || 13) * FS).toFixed(1) }, parent);
  t.textContent = s; return t;
}
function nice(x) { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function linTicks(max, n = 5) { const s = nice(max / n); const out = []; for (let v = 0; v <= max + 1e-9; v += s) out.push(+v.toFixed(10)); return out; }
export function fmt(v, d = 3) {
  if (v === 0) return '0';
  const a = Math.abs(v);
  if (a >= 1e4 || a < 1e-3) { const e = Math.floor(Math.log10(a)); return (v / Math.pow(10, e)).toFixed(2) + ' x 10^' + e; }
  return (+v.toPrecision(d)).toString();
}
function fmtE(keV) { return keV >= 1000 ? (+(keV / 1000).toPrecision(3)) + ' MeV' : (+keV.toPrecision(3)) + ' keV'; }
function fmtLen(cm) { return cm < 0.1 ? (+(cm * 10).toPrecision(3)) + ' mm' : cm < 100 ? (+cm.toPrecision(3)) + ' cm' : (+(cm / 100).toPrecision(3)) + ' m'; }

const STYLE = `
.phedy-att{font-family:${FONT};color:${C.ink};}
.phedy-att .ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:8px 0 4px;font-size:14px}
.phedy-att .ctl label{display:flex;gap:6px;align-items:center}
.phedy-att .ctl input[type=range]{width:170px}
.phedy-att .ctl select,.phedy-att .ctl button{font:inherit;font-size:14px;padding:2px 6px}
.phedy-att .out{font-size:14px;line-height:1.6;margin-top:4px}
.phedy-att .out b{font-weight:600}
.phedy-att .note{font-size:13px;color:#555d66;margin-top:4px}
`;

export function mount(host, options = {}) {
  const st = {
    material: 'water', energyKeV: 60, thicknessCm: null, xMaxCm: null, logY: false, beam: 'narrow', controls: true,
    materials: null, ...options,
  };
  const root = document.createElement('div'); root.className = 'phedy-att';
  const style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style);
  host.appendChild(root);
  const W = 860, H = 720;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '지수 감쇠 곡선' });
  svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block';
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  const out = document.createElement('div'); out.className = 'out';
  const note = document.createElement('div'); note.className = 'note';
  if (st.controls) root.appendChild(ctl);
  root.appendChild(svg); root.appendChild(out); root.appendChild(note);

  let rafR = 0, lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(root.getBoundingClientRect().width); if (w === lastW) return; lastW = w; cancelAnimationFrame(rafR); rafR = requestAnimationFrame(() => draw()); });
  ro.observe(root);

  let data = null, pins = [], destroyed = false;
  const listeners = new Set();
  const handle = {
    ready: null,
    set(o = {}) { Object.assign(st, o); syncControls(); draw(); return handle; },
    get state() { return { ...st }; },
    values,
    pin() { if (!data) return handle; const v = values(); pins.push({ material: st.material, energyKeV: st.energyKeV, mu: v.mu, label: `${data.materials[st.material].name_ko}, ${fmtE(st.energyKeV)}` }); if (pins.length > 4) pins.shift(); draw(); return handle; },
    clearPins() { pins = []; draw(); return handle; },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    destroy() { destroyed = true; ro.disconnect(); root.remove(); listeners.clear(); },
    svg,
  };

  function values() {
    const m = data.materials[st.material];
    const E = st.energyKeV / 1000;
    const mu_rho = muAt(m.rows, E, 1), mu_en_rho = muAt(m.rows, E, 2);
    const mu = mu_rho * m.density_g_cm3;
    const hvl = Math.LN2 / mu, tvl = Math.LN10 / mu;
    const x = st.thicknessCm ?? hvl;
    return { material: st.material, name_ko: m.name_ko, energyKeV: st.energyKeV, density: m.density_g_cm3, mu_rho, mu_en_rho, mu, hvl_cm: hvl, tvl_cm: tvl, mfp_cm: 1 / mu, thickness_cm: x, transmission: Math.exp(-mu * x) };
  }

  // ---------- 조절 막대
  let ui = {};
  function buildControls() {
    if (!st.controls) return;
    ctl.textContent = '';
    const keys = st.materials || Object.keys(data.materials);
    const lab = (t, input) => { const l = document.createElement('label'); l.append(t, input); ctl.appendChild(l); return input; };
    const sel = document.createElement('select');
    for (const k of keys) { const o = document.createElement('option'); o.value = k; o.textContent = data.materials[k].name_ko; sel.appendChild(o); }
    ui.mat = lab('물질', sel);
    const e = document.createElement('input'); e.type = 'range'; e.min = 0; e.max = 1000; e.step = 1;
    ui.e = lab('에너지', e); ui.eLab = document.createElement('span'); ctl.lastChild.appendChild(ui.eLab);
    const t = document.createElement('input'); t.type = 'range'; t.min = 0; t.max = 1000; t.step = 1;
    ui.t = lab('두께', t); ui.tLab = document.createElement('span'); ctl.lastChild.appendChild(ui.tLab);
    const lg = document.createElement('input'); lg.type = 'checkbox'; ui.log = lab('세로축 로그', lg);
    const bm = document.createElement('select');
    for (const [v, s] of [['narrow', '좁은 빔'], ['broad', '넓은 빔(산란 더함, 근사)']]) { const o = document.createElement('option'); o.value = v; o.textContent = s; bm.appendChild(o); }
    ui.beam = lab('빔', bm);
    const pin = document.createElement('button'); pin.type = 'button'; pin.textContent = '곡선 남기기'; ctl.appendChild(pin);
    const clr = document.createElement('button'); clr.type = 'button'; clr.textContent = '남긴 곡선 지우기'; ctl.appendChild(clr);
    sel.onchange = () => { st.material = sel.value; st.thicknessCm = null; st.xMaxCm = null; draw(); };
    e.oninput = () => { st.energyKeV = eFromSlider(+e.value); draw(); };
    t.oninput = () => { st.thicknessCm = (+t.value / 1000) * xMax(); draw(); };
    lg.onchange = () => { st.logY = lg.checked; draw(); };
    bm.onchange = () => { st.beam = bm.value; draw(); };
    pin.onclick = () => handle.pin();
    clr.onclick = () => handle.clearPins();
  }
  const eFromSlider = (s) => Math.round(10 * Math.pow(10, (s / 1000) * 3) * 10) / 10;  // 10 keV ~ 10 MeV
  const sliderFromE = (k) => Math.round(1000 * Math.log10(k / 10) / 3);
  function syncControls() {
    if (!st.controls || !ui.mat || !data) return;
    ui.mat.value = st.material; ui.e.value = sliderFromE(st.energyKeV); ui.eLab.textContent = fmtE(st.energyKeV);
    ui.log.checked = !!st.logY; ui.beam.value = st.beam;
    const v = values(); ui.t.value = Math.round(1000 * v.thickness_cm / xMax()); ui.tLab.textContent = fmtLen(v.thickness_cm);
  }
  function xMax() {
    if (st.xMaxCm) return st.xMaxCm;
    const v = values(); return nice(v.tvl_cm * 1.25);
  }

  // ---------- 그리기
  function draw() {
    if (!data || destroyed) return;
    svg.textContent = '';
    FS = fontScale(svg, W);
    const v = values();
    const xm = xMax();
    if (st.thicknessCm != null && st.thicknessCm > xm) st.thicknessCm = xm;
    syncControls();
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg);

    // 왼쪽: 판과 빔 그림
    const sx = 20, sy = 46, sw = 250, sh = 230;
    text(svg, sx, 24, '판을 지나는 빔', { 'font-size': 15, 'font-weight': 600 });
    const slabMax = 120, slabW = Math.max(3, slabMax * v.thickness_cm / xm), slabX = sx + 90;
    el('rect', { x: slabX, y: sy, width: slabW, height: sh, fill: '#d9dde3', stroke: C.axis, 'stroke-width': 1 }, svg);
    text(svg, slabX + slabW / 2, sy + sh + 20, `${v.name_ko}`, { 'text-anchor': 'middle' });
    text(svg, slabX + slabW / 2, sy + sh + 38, `두께 x = ${fmtLen(v.thickness_cm)}`, { 'text-anchor': 'middle' });
    const n = 10, kept = Math.round(n * v.transmission);
    // 고르게 퍼진 줄 중 kept 개만 통과(어느 줄이 통과하는지는 고정 순서: 확률을 그림으로 나타낸 것)
    const order = [4, 7, 1, 9, 2, 6, 0, 8, 3, 5];
    const passes = new Set(order.slice(0, kept));
    const def = el('defs', {}, svg);
    const mk = el('marker', { id: 'att-ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, def);
    el('path', { d: 'M0,0 L10,5 L0,10 z', fill: C.main }, mk);
    for (let i = 0; i < n; i++) {
      const y = sy + 14 + i * (sh - 28) / (n - 1);
      el('line', { x1: sx, y1: y, x2: slabX - 2, y2: y, stroke: C.main, 'stroke-width': 1.6, 'marker-end': 'url(#att-ah)' }, svg);
      if (passes.has(i)) el('line', { x1: slabX + slabW + 2, y1: y, x2: sx + sw, y2: y, stroke: C.main, 'stroke-width': 1.6, 'marker-end': 'url(#att-ah)' }, svg);
      else el('circle', { cx: slabX + Math.min(slabW, 40) * ((i * 37) % 10 + 1) / 11, cy: y, r: 2.2, fill: C.second }, svg);
    }
    if (st.beam === 'broad') {
      for (const [y0, dy] of [[sy + 60, -26], [sy + 150, 30]]) el('line', { x1: slabX + slabW / 2, y1: y0, x2: sx + sw, y2: y0 + dy * 1.6, stroke: C.second, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, svg);
    }
    text(svg, sx, sy + sh + 66, `들어감 I₀ = ${n}줄`, {});
    text(svg, sx, sy + sh + 86, `나옴 I = I₀ x ${v.transmission.toFixed(3)}`, {});
    text(svg, sx, sy + sh + 106, '점: 판 안에서 흡수·산란되어 빠진 광자', { 'font-size': 12.5, fill: C.axis });

    // 오른쪽 위: 투과율 곡선
    const px = 360, py = 40, pw = 470, ph = 270;
    text(svg, px, 24, `투과율 I/I₀, ${v.name_ko}, ${fmtE(st.energyKeV)}`, { 'font-size': 15, 'font-weight': 600 });
    const X = (x) => px + pw * x / xm;
    const yMinLog = 1e-3;
    const Y = st.logY ? (t) => py + ph * (Math.log10(Math.max(t, yMinLog)) / Math.log10(yMinLog)) : (t) => py + ph * (1 - t);
    // 격자
    const [unit, uf] = xm <= 1 ? ['mm', 10] : xm <= 200 ? ['cm', 1] : ['m', 0.01];   // 가로축은 단위 하나로
    const xt = linTicks(xm * uf, 5).map((t) => t / uf);
    for (const t of xt) {
      el('line', { x1: X(t), y1: py, x2: X(t), y2: py + ph, stroke: C.grid }, svg);
      text(svg, X(t), py + ph + 18, String(+(t * uf).toPrecision(4)), { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis });
    }
    text(svg, px + pw / 2, py + ph + 40, `두께 x (${unit})`, { 'text-anchor': 'middle' });
    const yt = st.logY ? [1, 0.1, 0.01, 0.001] : [0, 0.25, 0.5, 0.75, 1];
    for (const t of yt) {
      el('line', { x1: px, y1: Y(t), x2: px + pw, y2: Y(t), stroke: C.grid }, svg);
      text(svg, px - 8, Y(t) + 4, String(t), { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis });
    }
    el('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: C.axis }, svg);
    text(svg, px - 44, py + ph / 2, 'I/I₀', { 'text-anchor': 'middle', transform: `rotate(-90 ${px - 44} ${py + ph / 2})` });
    // 남긴 곡선
    const curve = (mu, B) => {
      let d = '';
      for (let i = 0; i <= 200; i++) { const x = xm * i / 200; const t = Math.exp(-mu * x) * (B ? B(mu * x) : 1); d += (i ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(Math.min(1.2, t)).toFixed(1); }
      return d;
    };
    const clip = el('clipPath', { id: 'att-clip' }, def); el('rect', { x: px, y: py, width: pw, height: ph }, clip);
    const g = el('g', { 'clip-path': 'url(#att-clip)' }, svg);
    pins.forEach((p, i) => {
      el('path', { d: curve(p.mu), fill: 'none', stroke: C.pin, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, g);
    });
    // 빌드업 B = 1 + μx 는 물·연조직 같은 낮은 원자번호 물질에서 쓰는 거친 근사라 그 물질에서만 그린다
    const lowZ = !data.materials[st.material].Z || data.materials[st.material].Z <= 13;
    const showBroad = st.beam === 'broad' && lowZ;
    if (showBroad) el('path', { d: curve(v.mu, (mx) => 1 + mx), fill: 'none', stroke: C.second, 'stroke-width': 2, 'stroke-dasharray': '7 4' }, g);
    el('path', { d: curve(v.mu), fill: 'none', stroke: C.main, 'stroke-width': 2.4 }, g);
    // HVL·TVL 표시
    const mark = (x, t, s) => {
      if (x > xm) return;
      el('line', { x1: X(0), y1: Y(t), x2: X(x), y2: Y(t), stroke: C.ink, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
      el('line', { x1: X(x), y1: Y(t), x2: X(x), y2: py + ph, stroke: C.ink, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
      el('circle', { cx: X(x), cy: Y(t), r: 3.5, fill: C.ink }, svg);
      text(svg, X(x) + 6, Y(t) - 6, s, { 'font-size': 13, 'font-weight': 600 });
    };
    mark(v.hvl_cm, 0.5, `HVL ${fmtLen(v.hvl_cm)}`);
    mark(2 * v.hvl_cm, 0.25, '2 HVL');
    mark(v.tvl_cm, 0.1, `TVL ${fmtLen(v.tvl_cm)}`);
    // 지금 두께 점
    el('line', { x1: X(v.thickness_cm), y1: py, x2: X(v.thickness_cm), y2: py + ph, stroke: C.second, 'stroke-width': 1.2 }, svg);
    el('circle', { cx: X(v.thickness_cm), cy: Y(v.transmission), r: 5, fill: '#fff', stroke: C.second, 'stroke-width': 2 }, svg);
    // 범례
    let ly = py + 16;
    const leg = (stroke, dash, s) => { el('line', { x1: px + pw - 200, y1: ly - 4, x2: px + pw - 172, y2: ly - 4, stroke, 'stroke-width': 2.2, 'stroke-dasharray': dash }, svg); text(svg, px + pw - 166, ly, s, { 'font-size': 12.5 }); ly += 18; };
    leg(C.main, null, '좁은 빔 exp(-μx)');
    if (showBroad) leg(C.second, '7 4', '넓은 빔 근사 (1+μx)exp(-μx)');
    pins.forEach((p) => leg(C.pin, '6 4', p.label.length > 22 ? p.label.slice(0, 22) + '…' : p.label));

    // 아래: μ/ρ·μen/ρ 대 에너지(로그-로그, 1 keV ~ 20 MeV)
    const qx = 90, qy = 450, qw = 740, qh = 200;
    const m = data.materials[st.material];
    const e0 = -3, e1 = Math.log10(20);
    const lx = (E) => qx + qw * (Math.log10(E) - e0) / (e1 - e0);
    const ys = m.rows.flatMap((r) => [r[1], r[2]]).filter((u) => u > 0);
    const dTop = Math.ceil(Math.log10(Math.max(...ys))), dBot = Math.floor(Math.log10(Math.min(...ys)));
    const ly2 = (u) => qy + qh * (1 - (Math.log10(u) - dBot) / (dTop - dBot));
    text(svg, qx, qy - 14, `${v.name_ko}의 μ/ρ·μen/ρ 대 에너지(로그-로그, NIST 표 값을 이은 선)`, { 'font-size': 15, 'font-weight': 600 });
    const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    for (let n_ = dBot; n_ <= dTop; n_++) {
      const u = Math.pow(10, n_);
      el('line', { x1: qx, y1: ly2(u), x2: qx + qw, y2: ly2(u), stroke: C.grid }, svg);
      text(svg, qx - 8, ly2(u) + 4, n_ === 0 ? '1' : '10' + String(n_).split('').map((c) => SUP[c]).join(''), { 'text-anchor': 'end', 'font-size': 12, fill: C.axis });
    }
    for (const [E, s] of [[0.001, '1 keV'], [0.01, '10 keV'], [0.1, '100 keV'], [1, '1 MeV'], [10, '10 MeV']]) {
      el('line', { x1: lx(E), y1: qy, x2: lx(E), y2: qy + qh, stroke: C.grid }, svg);
      text(svg, lx(E), qy + qh + 18, s, { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis });
      for (let k = 2; k < 10; k++) if (k * E <= 20) el('line', { x1: lx(k * E), y1: qy + qh, x2: lx(k * E), y2: qy + qh - 4, stroke: C.axis }, svg);
    }
    el('rect', { x: qx, y: qy, width: qw, height: qh, fill: 'none', stroke: C.axis }, svg);
    text(svg, 26, qy + qh / 2, 'cm²/g', { 'text-anchor': 'middle', transform: `rotate(-90 26 ${qy + qh / 2})` });
    let d = ''; m.rows.forEach((r, i) => { d += (i ? 'L' : 'M') + lx(r[0]).toFixed(1) + ',' + ly2(r[1]).toFixed(1); });
    el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 1.8 }, svg);
    d = ''; m.rows.forEach((r, i) => { d += (i ? 'L' : 'M') + lx(r[0]).toFixed(1) + ',' + ly2(r[2]).toFixed(1); });
    el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
    let ly3 = qy + 18; const lx3 = qx + qw - 170;
    for (const [dash, s] of [[null, 'μ/ρ (감쇠)'], ['6 4', 'μen/ρ (에너지 흡수)']]) { el('line', { x1: lx3, y1: ly3 - 4, x2: lx3 + 28, y2: ly3 - 4, stroke: C.ink, 'stroke-width': 1.8, 'stroke-dasharray': dash }, svg); text(svg, lx3 + 34, ly3, s, { 'font-size': 12.5 }); ly3 += 18; }
    el('line', { x1: lx(st.energyKeV / 1000), y1: qy, x2: lx(st.energyKeV / 1000), y2: qy + qh, stroke: C.second, 'stroke-width': 1.2 }, svg);
    el('circle', { cx: lx(st.energyKeV / 1000), cy: ly2(v.mu_rho), r: 4.5, fill: C.second }, svg);
    text(svg, lx(st.energyKeV / 1000) + 7, ly2(v.mu_rho) - 7, `${fmt(v.mu_rho)} cm²/g`, { 'font-size': 13, 'font-weight': 600, fill: C.second });
    text(svg, qx + qw / 2, qy + qh + 40, '광자 에너지 (로그 눈금)', { 'text-anchor': 'middle' });

    out.innerHTML = '';
    const line = (k, val) => { const s = document.createElement('span'); s.innerHTML = `${k} <b>${val}</b>`; s.style.marginRight = '18px'; out.appendChild(s); };
    line('μ/ρ', `${fmt(v.mu_rho)} cm²/g`); line('밀도 ρ', `${fmt(v.density)} g/cm³`); line('선감쇠계수 μ', `${fmt(v.mu)} cm⁻¹`);
    line('HVL', fmtLen(v.hvl_cm)); line('TVL', fmtLen(v.tvl_cm)); line('평균자유행로 1/μ', fmtLen(v.mfp_cm));
    line('투과율', `${(v.transmission * 100).toPrecision(3)} %`);
    note.textContent = (st.beam === 'broad'
      ? '넓은 빔: 산란된 광자 일부가 검출기에 더해져 투과율이 좁은 빔보다 크다. ' + (showBroad ? '주황 점선은 빌드업을 B = 1 + μx 로 둔 거친 근사(낮은 원자번호 물질용)이며 실제 B 는 물질·에너지·기하에 따라 다르다. ' : '납·텅스텐 같은 높은 원자번호 물질은 B = 1 + μx 근사가 크게 틀려 곡선을 그리지 않는다(실제 차폐 계산은 빌드업 표를 쓴다). ')
      : '좁은 빔(좋은 기하): 산란선이 검출기에 들어오지 않는다고 본 값. HVL·TVL 표 값은 이 조건이다. ')
      + (st.material === 'lung' ? '허파 조직 밀도는 NIST 표의 1.05 g/cm³(조직 자체)이다. 공기 찬 허파는 약 0.26 g/cm³ 이라 실제 HVL 은 약 4배 길다. ' : '')
      + '자료: NIST XAAMDI(Hubbell·Seltzer), 공공 저작물.';
    for (const fn of listeners) fn(v);
  }

  async function load(src) {
    if (src && !isUrl(src)) return src;
    try { return await importData(src || DEFAULT_DATA); }
    catch (e) { throw new Error('감쇠계수 데이터를 못 읽었어요: ' + e.message); }
  }
  handle.ready = load(st.data).then((d) => { data = d; if (!data.materials[st.material]) st.material = Object.keys(data.materials)[0]; buildControls(); draw(); return handle; });
  return handle;
}
