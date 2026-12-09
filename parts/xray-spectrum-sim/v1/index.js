// phedy 재료 부품: X선관 스펙트럼 시뮬 (xray-spectrum-sim v1, 2026-12-09)
// 제동복사는 크라머스 근사(Kramers: 에너지 플루언스 Ψ(E) ∝ mA · Z · (kVp − E))로, 특성 X선은 양극 원소의 K 선
// (에너지는 NIST, 선끼리 세기 비는 IAEA LiveChart)으로 그린다. 알루미늄 여과(NIST μ/ρ)를 지나면 낮은 에너지가 먼저
// 빠져 평균 에너지와 반가층이 커지는 '선질 경화'를 보여 준다. 근사라는 것을 그림 안에 적는다.
// 외부 라이브러리 없음(SVG). 데이터는 photon-attenuation, xray-lines 의 data.js 를 import 로 읽는다.
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/xray-spectrum-sim/v1/index.js';
//   const sim = mount(el, { kVp: 80, mA: 100, filterAlMm: 2.5, anode: 'W' });
//   await sim.ready;
//   sim.set({ kVp: 120 }); sim.pin();   // 지금 곡선을 회색으로 남겨 두고 비교
//   sim.values()   // { meanKeV, hvlAlMm, outputRel, charFraction }
// 옵션: data: { attenuation: 주소, lines: 주소 }(생략하면 같은 패키지 안), kVp(20~150), mA(10~500), filterAlMm(0~10),
//   anode('W'|'Mo'|'Rh'), show('photons' 광자 수 | 'energy' 에너지 플루언스), showUnfiltered(기본 true), controls(기본 true)
// 순수 함수: spectrum({ kVp, mA, filterAlMm, anode }, tables) → { E[], brems[], total[], lines[], meanKeV, hvlAlMm, ... }

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
// 글자 크기 배율: 그림이 좁게 그려져도 화면에서 글자가 약 14px 아래로 작아지지 않게(최대 1.35배)
let FS = 1;
const fontScale = (svg, W) => { const w = svg.getBoundingClientRect().width; return w > 0 ? Math.min(1.35, Math.max(1, (14 / 13) * W / w)) : 1; };
const C = { ink: '#1d232b', axis: '#555d66', grid: '#e4e7eb', main: '#1f5fbf', raw: '#8a9099', pin: '#b0b6be', line: '#c2410c' };
const base = (p) => new URL(p, import.meta.url).href;
// 데이터는 data.js(export default) 를 import 로 읽는다(게시형 아티팩트는 fetch 가 막히고 jsDelivr 모듈 import 만 열림).
// options.data: 이미 읽은 객체, 또는 data.js 주소(문자열·URL).
// 상대 주소는 페이지 기준으로 푼다(import() 는 그냥 두면 이 파일 기준이라).
const importData = async (u) => { const abs = typeof document !== 'undefined' ? new URL(String(u), document.baseURI).href : String(u); const m = await import(/* @vite-ignore */ abs); return m.default ?? m; };
const isUrl = (v) => typeof v === 'string' || v instanceof URL;
const DEFAULT_DATA = { attenuation: base('../../../data/photon-attenuation/v1/data.js'), lines: base('../../../data/xray-lines/v1/data.js') };
const ANODE = { W: { Z: 74, ko: '텅스텐', mat: 'tungsten' }, Mo: { Z: 42, ko: '몰리브데넘', mat: 'molybdenum' }, Rh: { Z: 45, ko: '로듐', mat: 'rhodium' } };
// 특성선 세기 근사: K 선 광자 수 ∝ mA · (kVp/E_K − 1)^1.63 (Green·Cosslett 꼴). 비례 상수 K_SCALE 은
// 텅스텐 100 kVp, 알루미늄 2.5 mm 에서 특성선이 전체 광자의 약 10 % 가 되도록 맞춘 값(근사, 측정 아님).
const K_EXP = 1.63, K_SCALE = 0.17;
const BIN = 0.5;   // keV

function muAt(rows, E, col = 1) {
  if (E <= rows[0][0]) return rows[0][col];
  let i = 0; for (let k = 0; k < rows.length; k++) if (rows[k][0] <= E) i = k;
  if (i >= rows.length - 1) return rows[rows.length - 1][col];
  const a = rows[i], b = rows[i + 1]; if (b[0] === a[0]) return b[col];
  const f = Math.log(E / a[0]) / Math.log(b[0] / a[0]);
  return Math.exp(Math.log(a[col]) + f * (Math.log(b[col]) - Math.log(a[col])));
}

export function spectrum({ kVp = 80, mA = 100, filterAlMm = 2.5, anode = 'W' }, tables) {
  const an = ANODE[anode];
  const al = tables.attenuation.materials.aluminium, air = tables.attenuation.materials.air;
  const rhoAl = al.density_g_cm3;
  const E = [], brems = [], raw = [];
  for (let e = BIN / 2; e < kVp; e += BIN) {
    E.push(e);
    const psi = mA * an.Z * (kVp - e) * 1e-4;   // 에너지 플루언스(상대). 광자 수 = Ψ/E
    const n = psi / e;
    const T = Math.exp(-muAt(al.rows, e / 1000) * rhoAl * filterAlMm / 10);
    raw.push(n); brems.push(n * T);
  }
  // 특성선
  const rowsK = tables.lines.rows.filter((r) => r.element === anode);
  const edge = (rowsK.find((r) => r.transition_iupac === 'K edge') || {}).energy_keV;
  const rel = (tables.lines.K_relative_intensity || {})[anode];
  const lines = [];
  if (edge && rel && kVp > edge) {
    const totK = K_SCALE * mA * Math.pow(kVp / edge - 1, K_EXP);   // 광자 수(상대)
    const sumRel = Object.values(rel.lines).reduce((s, l) => s + l.relative_to_Ka1, 0);
    const name = { KA1: 'Kα1', KA2: 'Kα2', KpB1: 'Kβ1·3', KpB2: 'Kβ2' };
    for (const [k, l] of Object.entries(rel.lines)) {
      const T = Math.exp(-muAt(al.rows, l.energy_keV / 1000) * rhoAl * filterAlMm / 10);
      lines.push({ key: k, name: name[k] || k, E: l.energy_keV, n: totK * l.relative_to_Ka1 / sumRel * T, n0: totK * l.relative_to_Ka1 / sumRel });
    }
  }
  const total = brems.slice();
  for (const l of lines) { const i = Math.min(E.length - 1, Math.floor(l.E / BIN)); total[i] += l.n / BIN; }
  // 평균 에너지(광자 수 가중), 공기 커마(∝ Σ N·E·μen/ρ_air), 반가층
  const kerma = (extraAlMm) => {
    let k = 0;
    for (let i = 0; i < E.length; i++) {
      const T = Math.exp(-muAt(al.rows, E[i] / 1000) * rhoAl * extraAlMm / 10);
      k += total[i] * BIN * T * E[i] * muAt(air.rows, E[i] / 1000, 2);
    }
    return k;
  };
  const K0 = kerma(0);
  let lo = 0, hi = 40;
  for (let it = 0; it < 40; it++) { const mid = (lo + hi) / 2; if (kerma(mid) > K0 / 2) lo = mid; else hi = mid; }
  let nSum = 0, eSum = 0, nLine = 0;
  for (let i = 0; i < E.length; i++) { nSum += total[i] * BIN; eSum += total[i] * BIN * E[i]; }
  for (const l of lines) nLine += l.n;
  return { E, raw, brems, total, lines, edge, meanKeV: eSum / nSum, hvlAlMm: (lo + hi) / 2, outputRel: K0, photons: nSum, charFraction: nLine / nSum };
}

function el(name, attrs = {}, parent) { const e = document.createElementNS(NS, name); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function text(parent, x, y, s, a = {}) { const t = el('text', { x, y, fill: C.ink, 'font-family': FONT, ...a, 'font-size': +((a['font-size'] || 13) * FS).toFixed(1) }, parent); t.textContent = s; return t; }
function nice(x) { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }

const STYLE = `
.phedy-xsp{font-family:${FONT};color:${C.ink};}
.phedy-xsp .ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:8px 0 4px;font-size:14px}
.phedy-xsp .ctl label{display:flex;gap:6px;align-items:center}
.phedy-xsp .ctl input[type=range]{width:150px}
.phedy-xsp .ctl select,.phedy-xsp .ctl button{font:inherit;font-size:14px;padding:2px 6px}
.phedy-xsp .out{font-size:14px;line-height:1.6;margin-top:4px}
.phedy-xsp .note{font-size:13px;color:#555d66;margin-top:4px}
`;

export function mount(host, options = {}) {
  const st = { kVp: 80, mA: 100, filterAlMm: 2.5, anode: 'W', show: 'photons', showUnfiltered: true, controls: true, fixedY: null, ...options };
  const root = document.createElement('div'); root.className = 'phedy-xsp';
  const style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style); host.appendChild(root);
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  const W = 860, H = 470;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'X선관 스펙트럼' });
  svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block';
  const out = document.createElement('div'); out.className = 'out';
  const note = document.createElement('div'); note.className = 'note';
  if (st.controls) root.appendChild(ctl);
  root.append(svg, out, note);

  let rafR = 0, lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(root.getBoundingClientRect().width); if (w === lastW) return; lastW = w; cancelAnimationFrame(rafR); rafR = requestAnimationFrame(() => draw()); });
  ro.observe(root);
  let tables = null, pins = [], destroyed = false, ui = {};
  const cur = () => spectrum(st, tables);
  const handle = {
    ready: null, svg,
    set(o = {}) { Object.assign(st, o); sync(); draw(); return handle; },
    get state() { return { ...st }; },
    values() { const s = cur(); return { kVp: st.kVp, mA: st.mA, filterAlMm: st.filterAlMm, anode: st.anode, meanKeV: s.meanKeV, hvlAlMm: s.hvlAlMm, outputRel: s.outputRel, charFraction: s.charFraction, kEdgeKeV: s.edge }; },
    spectrum: () => cur(),
    pin() { const s = cur(); pins.push({ s, label: `${st.kVp} kVp, ${st.mA} mA, Al ${st.filterAlMm} mm` }); if (pins.length > 3) pins.shift(); draw(); return handle; },
    clearPins() { pins = []; draw(); return handle; },
    destroy() { destroyed = true; ro.disconnect(); root.remove(); },
  };
  function build() {
    if (!st.controls) return;
    ctl.textContent = '';
    const lab = (t, input, extra) => { const l = document.createElement('label'); l.append(t, input); if (extra) l.append(extra); ctl.appendChild(l); return input; };
    const rng = (min, max, step) => { const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; return i; };
    ui.kl = document.createElement('span'); ui.k = lab('관전압', rng(20, 150, 1), ui.kl);
    ui.ml = document.createElement('span'); ui.m = lab('관전류', rng(10, 500, 10), ui.ml);
    ui.fl = document.createElement('span'); ui.f = lab('총 여과(Al)', rng(0.5, 10, 0.1), ui.fl);
    const an = document.createElement('select'); for (const [k, a] of Object.entries(ANODE)) { const o = document.createElement('option'); o.value = k; o.textContent = `${a.ko}(${k})`; an.appendChild(o); } ui.an = lab('양극', an);
    const sh = document.createElement('select'); for (const [v, s] of [['photons', '광자 수'], ['energy', '에너지 플루언스']]) { const o = document.createElement('option'); o.value = v; o.textContent = s; sh.appendChild(o); } ui.sh = lab('세로축', sh);
    const fy = document.createElement('input'); fy.type = 'checkbox'; ui.fy = lab('세로축 고정', fy);
    const pin = document.createElement('button'); pin.type = 'button'; pin.textContent = '곡선 남기기'; ctl.appendChild(pin);
    const clr = document.createElement('button'); clr.type = 'button'; clr.textContent = '지우기'; ctl.appendChild(clr);
    ui.k.oninput = () => { st.kVp = +ui.k.value; sync(); draw(); };
    ui.m.oninput = () => { st.mA = +ui.m.value; sync(); draw(); };
    ui.f.oninput = () => { st.filterAlMm = +ui.f.value; sync(); draw(); };
    an.onchange = () => { st.anode = an.value; draw(); };
    sh.onchange = () => { st.show = sh.value; st.fixedY = null; ui.fy.checked = false; draw(); };
    fy.onchange = () => { st.fixedY = fy.checked ? lastTop : null; draw(); };
    pin.onclick = () => handle.pin(); clr.onclick = () => handle.clearPins();
  }
  function sync() {
    if (!ui.k) return;
    ui.k.value = st.kVp; ui.kl.textContent = st.kVp + ' kVp'; ui.m.value = st.mA; ui.ml.textContent = st.mA + ' mA';
    ui.f.value = st.filterAlMm; ui.fl.textContent = (+st.filterAlMm).toFixed(1) + ' mm'; ui.an.value = st.anode; ui.sh.value = st.show; ui.fy.checked = !!st.fixedY;
  }
  let lastTop = 1;
  function draw() {
    if (!tables || destroyed) return;
    svg.textContent = '';
    FS = fontScale(svg, W);
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg);
    const s = cur();
    const px = 90, py = 44, pw = 720, ph = 320;
    const Emax = 150;
    const X = (e) => px + pw * e / Emax;
    const wt = (arr, sp) => arr.map((n, i) => (st.show === 'energy' ? n * sp.E[i] : n));
    const yv = wt(s.total, s), yb = wt(s.brems, s), yr = wt(s.raw, s);
    let top = Math.max(...yv, ...pins.flatMap((p) => wt(p.s.total, p.s)));
    top = st.fixedY || nice(top * 1.05);
    lastTop = top;
    const Y = (v) => py + ph * (1 - Math.min(v, top * 1.04) / top);
    const an = ANODE[st.anode];
    text(svg, px, 26, `X선관 스펙트럼: ${an.ko} 양극, ${st.kVp} kVp, ${st.mA} mA, 알루미늄 여과 ${(+st.filterAlMm).toFixed(1)} mm`, { 'font-size': 15, 'font-weight': 600 });
    for (let k = 0; k <= 5; k++) { const v = top * k / 5; el('line', { x1: px, y1: Y(v), x2: px + pw, y2: Y(v), stroke: C.grid }, svg); text(svg, px - 8, Y(v) + 4, (+v.toPrecision(3)).toString(), { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis }); }
    for (let e = 0; e <= Emax; e += 10) { el('line', { x1: X(e), y1: py, x2: X(e), y2: py + ph, stroke: C.grid }, svg); text(svg, X(e), py + ph + 18, String(e), { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis }); }
    text(svg, px + pw / 2, py + ph + 40, '광자 에너지 (keV)', { 'text-anchor': 'middle' });
    text(svg, 26, py + ph / 2, st.show === 'energy' ? '에너지 플루언스(상대값)' : '광자 수 / keV (상대값)', { 'text-anchor': 'middle', transform: `rotate(-90 26 ${py + ph / 2})` });
    el('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: C.axis }, svg);
    const defs = el('defs', {}, svg); const cp = el('clipPath', { id: 'xsp-clip' }, defs); el('rect', { x: px, y: py - 2, width: pw, height: ph + 2 }, cp);
    const g = el('g', { 'clip-path': 'url(#xsp-clip)' }, svg);
    const pathOf = (E, ys, close) => { let d = `M${X(0)},${Y(0)}`; E.forEach((e, i) => { d += `L${X(e - BIN / 2).toFixed(1)},${Y(ys[i]).toFixed(1)}L${X(e + BIN / 2).toFixed(1)},${Y(ys[i]).toFixed(1)}`; }); if (close) d += `L${X(E[E.length - 1] + BIN / 2)},${Y(0)}Z`; return d; };
    for (const p of pins) el('path', { d: pathOf(p.s.E, wt(p.s.total, p.s)), fill: 'none', stroke: C.pin, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, g);
    if (st.showUnfiltered && st.filterAlMm > 0) {
      // 여과 전 크라머스(제동복사만): 낮은 에너지 쪽은 위로 치솟아 그림 밖으로 나간다
      let d = ''; s.E.forEach((e, i) => { d += (i ? 'L' : 'M') + X(e).toFixed(1) + ',' + Y(yr[i]).toFixed(1); });
      el('path', { d, fill: 'none', stroke: C.raw, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }, g);
    }
    el('path', { d: pathOf(s.E, yv, true), fill: '#e6eefa', stroke: 'none' }, g);
    el('path', { d: pathOf(s.E, yb), fill: 'none', stroke: C.main, 'stroke-width': 2.2 }, g);
    // 특성선(같은 칸 높이로 솟은 부분을 주황으로)
    for (const l of s.lines) {
      const i = Math.min(s.E.length - 1, Math.floor(l.E / BIN));
      el('line', { x1: X(s.E[i]), y1: Y(yb[i]), x2: X(s.E[i]), y2: Y(yv[i]), stroke: C.line, 'stroke-width': 3 }, g);
    }
    // 특성선 이름은 막대 꼭대기 바로 위(Kα 는 왼쪽, Kβ 는 오른쪽으로 비켜)
    const tipY = (l) => { const i = Math.min(s.E.length - 1, Math.floor(l.E / BIN)); return Math.max(py + 16, Y(yv[i]) - 8); };
    const ka = s.lines.find((l) => l.key === 'KA1'), kb = s.lines.find((l) => l.key === 'KpB1');
    if (ka) text(svg, X(ka.E) - 8, tipY(ka), `Kα ${ka.E.toFixed(1)} keV`, { 'text-anchor': 'end', 'font-size': 13, fill: C.line, 'font-weight': 600 });
    if (kb) text(svg, X(kb.E) + 8, tipY(kb), `Kβ ${kb.E.toFixed(1)} keV`, { 'font-size': 13, fill: C.line, 'font-weight': 600 });
    if (s.edge) {
      el('line', { x1: X(s.edge), y1: py + ph, x2: X(s.edge), y2: py + ph - 10, stroke: C.line, 'stroke-width': 1.5 }, svg);
      if (st.kVp <= s.edge) {
        // 최대 kVp 글과 겹치지 않게 눈금 위로 올리고 가는 선으로 끝 자리와 잇는다
        el('line', { x1: X(s.edge), y1: py + ph - 10, x2: X(s.edge), y2: py + ph - 52, stroke: C.line, 'stroke-width': 1, 'stroke-dasharray': '2 2' }, svg);
        text(svg, X(s.edge) + 4, py + ph - 56, `K 결합에너지 ${s.edge.toFixed(1)} keV 보다 낮아 K 특성선 없음`, { 'font-size': 12.5, fill: C.line });
      }
    }
    // 평균 에너지와 kVp
    el('line', { x1: X(s.meanKeV), y1: py, x2: X(s.meanKeV), y2: py + ph, stroke: C.ink, 'stroke-dasharray': '4 3' }, svg);
    text(svg, X(s.meanKeV) + 5, py + ph - 26, `평균 ${s.meanKeV.toFixed(1)} keV`, { 'font-size': 13, 'font-weight': 600 });
    el('line', { x1: X(st.kVp), y1: py + ph, x2: X(st.kVp), y2: py + ph - 10, stroke: C.main, 'stroke-width': 1.5 }, svg);
    text(svg, X(st.kVp) + 4, py + ph - 14, `최대 ${st.kVp} keV`, { 'font-size': 12.5, fill: C.main });
    // 범례
    let ly = py + 60; const lx = px + pw - 270;
    const leg = (col, dash, w, s_) => { el('line', { x1: lx, y1: ly - 4, x2: lx + 28, y2: ly - 4, stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }, svg); text(svg, lx + 34, ly, s_, { 'font-size': 12.5 }); ly += 18; };
    leg(C.main, null, 2.2, '제동복사(크라머스 근사) 여과 후');
    leg(C.line, null, 3, '특성 X선(K 선, 세기는 근사)');
    if (st.showUnfiltered && st.filterAlMm > 0) leg(C.raw, '3 3', 1.4, '여과 전 제동복사');
    for (const p of pins) leg(C.pin, '6 4', 1.6, p.label);
    text(svg, px + 8, py + ph + 62, '근사 모형: 크라머스 식 + 알루미늄 감쇠(NIST). 양극 자체 흡수·발뒤꿈치 효과·L 선·관 창은 넣지 않음.', { 'font-size': 12.5, fill: C.axis });

    out.innerHTML = '';
    const add = (k, val) => { const sp = document.createElement('span'); sp.style.marginRight = '18px'; sp.innerHTML = `${k} <b>${val}</b>`; out.appendChild(sp); };
    add('평균 에너지', s.meanKeV.toFixed(1) + ' keV'); add('반가층(공기 커마)', s.hvlAlMm.toFixed(2) + ' mm Al');
    add('출력(공기 커마, 상대)', (+s.outputRel.toPrecision(3)).toString()); add('특성선 몫(광자)', (s.charFraction * 100).toFixed(1) + ' %');
    note.textContent = '관전류(mA)는 곡선 높이만 바꾸고 모양은 그대로다. 관전압(kVp)을 올리면 최대 에너지와 높이가 함께 커진다(출력은 대략 kVp 제곱에 비례). 여과를 늘리면 낮은 에너지가 먼저 빠져 평균 에너지와 반가층이 커진다(선질 경화). 특성선 막대는 0.5 keV 칸 하나에 모은 것이라 높이는 칸 폭에 따라 달라진다(세기는 넓이). 자료: NIST XAAMDI·X선 전이 에너지, IAEA LiveChart.';
  }
  async function load(src) {
    const s = { ...DEFAULT_DATA, ...(src || {}) };
    const get = async (u) => (isUrl(u) ? importData(u) : u);
    return { attenuation: await get(s.attenuation), lines: await get(s.lines) };
  }
  handle.ready = load(st.data).then((t) => { tables = t; build(); sync(); draw(); return handle; });
  return handle;
}
