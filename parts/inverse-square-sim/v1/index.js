// phedy 재료 부품: 역제곱 법칙 시뮬 (inverse-square-sim v1, 2026-12-09)
// 점선원에서 거리 r 의 선량률 D(r) = D(1 m) · (1 m / r)². 위 그림에서 검출기를 끌어 옮기면 아래 그래프의 점과 읽은 값이 따라간다.
// 같은 광자가 r 에서 1칸, 2r 에서 4칸, 3r 에서 9칸으로 퍼지는 교과서 그림을 같이 그린다.
// 외부 라이브러리·데이터 없음(SVG).
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/inverse-square-sim/v1/index.js';
//   const sim = mount(el, { doseRateAt1m: 100, unit: 'μSv/h', distanceM: 2 });
//   sim.set({ distanceM: 3 })        // 검출기 자리(m)
//   sim.values()                       // { distanceM, doseRate, ratioTo1m }
//   sim.onChange((v) => {})            // 끌거나 막대를 움직일 때마다
// 옵션: doseRateAt1m(기본 100), unit(기본 'μSv/h'), distanceM(기본 2), minM(0.25), maxM(5), logY(false), showAreas(true), controls(true)
// 순수 함수: doseAt(D1, r)

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
// 글자 크기 배율: 그림이 좁게 그려져도 화면에서 글자가 약 14px 아래로 작아지지 않게(최대 1.35배)
let FS = 1;
const fontScale = (svg, W) => { const w = svg.getBoundingClientRect().width; return w > 0 ? Math.min(1.35, Math.max(1, (14 / 13) * W / w)) : 1; };
const C = { ink: '#1d232b', axis: '#555d66', grid: '#e4e7eb', main: '#1f5fbf', det: '#c2410c', ray: '#b9c3d3', area: '#dbe6f7' };
export const doseAt = (D1, r) => D1 / (r * r);

function el(name, attrs = {}, parent) { const e = document.createElementNS(NS, name); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function text(parent, x, y, s, a = {}) { const t = el('text', { x, y, fill: C.ink, 'font-family': FONT, ...a, 'font-size': +((a['font-size'] || 13) * FS).toFixed(1) }, parent); t.textContent = s; return t; }
function nice(x) { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
const f3 = (x) => (x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x >= 1 ? x.toFixed(2) : x.toPrecision(3));

const STYLE = `
.phedy-isq{font-family:${FONT};color:${C.ink};}
.phedy-isq .ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:8px 0 4px;font-size:14px}
.phedy-isq .ctl label{display:flex;gap:6px;align-items:center}
.phedy-isq .ctl input[type=range]{width:180px}
.phedy-isq .ctl input[type=number]{width:80px;font:inherit;font-size:14px}
.phedy-isq .out{font-size:14px;line-height:1.6;margin-top:4px}
.phedy-isq .note{font-size:13px;color:#555d66;margin-top:4px}
.phedy-isq svg .drag{cursor:ew-resize}
`;

export function mount(host, options = {}) {
  const st = { doseRateAt1m: 100, unit: 'μSv/h', distanceM: 2, minM: 0.25, maxM: 5, logY: false, showAreas: true, controls: true, ...options };
  const root = document.createElement('div'); root.className = 'phedy-isq';
  const style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style); host.appendChild(root);
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  const W = 860, H = 610;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '역제곱 법칙: 거리와 선량률' });
  svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block'; svg.style.touchAction = 'none';
  const out = document.createElement('div'); out.className = 'out';
  const note = document.createElement('div'); note.className = 'note';
  if (st.controls) root.appendChild(ctl);
  root.append(svg, out, note);

  let rafR = 0, lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(root.getBoundingClientRect().width); if (w === lastW) return; lastW = w; cancelAnimationFrame(rafR); rafR = requestAnimationFrame(() => draw()); });
  ro.observe(root);
  const listeners = new Set();
  let destroyed = false, ui = {}, dragging = false;
  const values = () => ({ distanceM: st.distanceM, doseRate: doseAt(st.doseRateAt1m, st.distanceM), ratioTo1m: 1 / (st.distanceM * st.distanceM), unit: st.unit });
  const handle = {
    ready: Promise.resolve(null), svg,
    set(o = {}) { Object.assign(st, o); st.distanceM = Math.min(st.maxM, Math.max(st.minM, st.distanceM)); sync(); draw(); return handle; },
    get state() { return { ...st }; }, values,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    destroy() { destroyed = true; ro.disconnect(); root.remove(); listeners.clear(); },
  };
  handle.ready = Promise.resolve(handle);

  // 위 그림 좌표
  const gx = 70, gw = 740, gy = 40, gh = 190, axisY = gy + gh / 2;
  const GX = (r) => gx + gw * r / st.maxM;
  // 아래 그래프 좌표
  const px = 90, py = 350, pw = 720, ph = 200;
  const PX = (r) => px + pw * r / st.maxM;

  function build() {
    if (!st.controls) return;
    ctl.textContent = '';
    const lab = (t, input, extra) => { const l = document.createElement('label'); l.append(t, input); if (extra) l.append(extra); ctl.appendChild(l); return input; };
    const r = document.createElement('input'); r.type = 'range'; r.min = st.minM * 100; r.max = st.maxM * 100; r.step = 5; ui.rl = document.createElement('span'); ui.r = lab('거리', r, ui.rl);
    const d1 = document.createElement('input'); d1.type = 'number'; d1.min = 0.01; d1.step = 'any'; ui.d1 = lab(`1 m 에서 선량률 (${st.unit})`, d1);
    const lg = document.createElement('input'); lg.type = 'checkbox'; ui.log = lab('세로축 로그', lg);
    r.oninput = () => { st.distanceM = +r.value / 100; sync(); draw(); };
    d1.onchange = () => { const x = +d1.value; if (x > 0) { st.doseRateAt1m = x; draw(); } };
    lg.onchange = () => { st.logY = lg.checked; draw(); };
  }
  function sync() { if (!ui.r) return; ui.r.value = Math.round(st.distanceM * 100); ui.rl.textContent = st.distanceM.toFixed(2) + ' m'; ui.d1.value = st.doseRateAt1m; ui.log.checked = !!st.logY; }

  function toSvgX(ev) { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()).x; }
  function dragTo(ev) {
    const x = toSvgX(ev);
    const isTop = true; const r = ((x - (isTop ? gx : px)) / (isTop ? gw : pw)) * st.maxM;
    st.distanceM = Math.round(Math.min(st.maxM, Math.max(st.minM, r)) * 100) / 100; sync(); draw();
  }
  svg.addEventListener('pointerdown', (ev) => { if (ev.target.closest && ev.target.closest('.drag')) { dragging = true; svg.setPointerCapture(ev.pointerId); dragTo(ev); } });
  svg.addEventListener('pointermove', (ev) => { if (dragging) dragTo(ev); });
  svg.addEventListener('pointerup', () => { dragging = false; });

  function draw() {
    if (destroyed) return;
    svg.textContent = '';
    FS = fontScale(svg, W);
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg);
    const v = values();
    text(svg, gx, 24, '점선원과 검출기 (검출기를 끌어 옮겨 보세요)', { 'font-size': 15, 'font-weight': 600 });
    // 퍼지는 빔(원뿔)과 1·4·9 칸
    const half = gh / 2 - 8;
    const spread = half / st.maxM;  // r 에서 반폭(그림 단위)
    el('path', { d: `M${GX(0)},${axisY} L${GX(st.maxM)},${axisY - half} L${GX(st.maxM)},${axisY + half} Z`, fill: '#f5f8fc', stroke: C.ray }, svg);
    if (st.showAreas) {
      for (const n of [1, 2, 3]) {
        const r0 = n * 1.0; if (r0 > st.maxM) continue;
        const h = spread * r0; const x = GX(r0);
        // 그 거리에서 같은 빔이 덮는 넓이: 한 변이 n 배인 정사각형 = n x n 칸(칸 크기는 1 m 의 넓이와 같음)
        const cell = 2 * spread;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          el('rect', { x: x - h + j * cell, y: axisY - h + i * cell, width: cell, height: cell, fill: C.area, 'fill-opacity': 0.85, stroke: '#7f9cc9', 'stroke-width': 0.9 }, svg);
        }
        text(svg, x, axisY + half + 18, `${n} m: ${n * n}칸`, { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis });
      }
    }
    // 선원
    el('circle', { cx: GX(0), cy: axisY, r: 7, fill: C.ink }, svg);
    text(svg, GX(0), axisY - 14, '선원', { 'text-anchor': 'middle', 'font-size': 13 });
    // 거리 축
    el('line', { x1: GX(0), y1: gy + gh + 30, x2: GX(st.maxM), y2: gy + gh + 30, stroke: C.axis }, svg);
    for (let r = 0; r <= st.maxM + 1e-9; r += 1) { el('line', { x1: GX(r), y1: gy + gh + 26, x2: GX(r), y2: gy + gh + 34, stroke: C.axis }, svg); text(svg, GX(r), gy + gh + 50, r + ' m', { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis }); }
    // 검출기(끌기)
    const dx = GX(v.distanceM);
    const det = el('g', { class: 'drag' }, svg);
    el('rect', { x: dx - 9, y: axisY - 26, width: 18, height: 52, rx: 3, fill: '#fff', stroke: C.det, 'stroke-width': 2.4 }, det);
    el('rect', { x: dx - 22, y: axisY - 40, width: 44, height: 80, fill: 'transparent' }, det);
    text(svg, dx, axisY - 34, `검출기 ${v.distanceM.toFixed(2)} m`, { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, fill: C.det });

    // 그래프
    text(svg, px, py - 16, `선량률 대 거리: D(r) = D(1 m) x (1/r)², D(1 m) = ${st.doseRateAt1m} ${st.unit}`, { 'font-size': 15, 'font-weight': 600 });
    const rmin = st.minM;
    const dmax = doseAt(st.doseRateAt1m, rmin);
    let Y, ticks;
    if (st.logY) {
      const top = Math.ceil(Math.log10(dmax)), bot = Math.floor(Math.log10(doseAt(st.doseRateAt1m, st.maxM)));
      Y = (d) => py + ph * (1 - (Math.log10(d) - bot) / (top - bot));
      ticks = []; for (let k = bot; k <= top; k++) ticks.push(Math.pow(10, k));
    } else {
      const top = nice(Math.min(dmax, doseAt(st.doseRateAt1m, 0.5)) * 1.0);
      Y = (d) => py + ph * (1 - Math.min(d, top * 1.08) / top);
      ticks = []; for (let k = 0; k <= 4; k++) ticks.push(top * k / 4);
    }
    for (const d of ticks) { el('line', { x1: px, y1: Y(d), x2: px + pw, y2: Y(d), stroke: C.grid }, svg); text(svg, px - 8, Y(d) + 4, f3(d), { 'text-anchor': 'end', 'font-size': 12.5, fill: C.axis }); }
    for (let r = 0; r <= st.maxM + 1e-9; r += 0.5) { el('line', { x1: PX(r), y1: py, x2: PX(r), y2: py + ph, stroke: C.grid }, svg); text(svg, PX(r), py + ph + 18, String(r), { 'text-anchor': 'middle', 'font-size': 12.5, fill: C.axis }); }
    text(svg, px + pw / 2, py + ph + 40, '거리 r (m)', { 'text-anchor': 'middle' });
    text(svg, 28, py + ph / 2, `선량률 (${st.unit})`, { 'text-anchor': 'middle', transform: `rotate(-90 28 ${py + ph / 2})` });
    el('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: C.axis }, svg);
    const defs = el('defs', {}, svg); const cp = el('clipPath', { id: 'isq-clip' }, defs); el('rect', { x: px, y: py, width: pw, height: ph }, cp);
    const g = el('g', { 'clip-path': 'url(#isq-clip)' }, svg);
    let d = ''; for (let i = 0; i <= 300; i++) { const r = rmin + (st.maxM - rmin) * i / 300; d += (i ? 'L' : 'M') + PX(r).toFixed(1) + ',' + Y(doseAt(st.doseRateAt1m, r)).toFixed(1); }
    el('path', { d, fill: 'none', stroke: C.main, 'stroke-width': 2.4 }, g);
    // 1, 2, 3 m 기준점
    for (const r of [1, 2, 3, 4]) if (r <= st.maxM) { el('circle', { cx: PX(r), cy: Y(doseAt(st.doseRateAt1m, r)), r: 3.2, fill: C.main }, g); text(svg, PX(r) + 6, Y(doseAt(st.doseRateAt1m, r)) - 7, r === 1 ? '1' : `1/${r * r}`, { 'font-size': 12.5, fill: C.main }); }
    const cy = Y(v.doseRate);
    el('line', { x1: PX(v.distanceM), y1: py, x2: PX(v.distanceM), y2: py + ph, stroke: C.det, 'stroke-width': 1.2 }, g);
    el('circle', { cx: PX(v.distanceM), cy, r: 6, fill: '#fff', stroke: C.det, 'stroke-width': 2.4, class: 'drag' }, svg);

    out.innerHTML = '';
    const add = (k, val) => { const s = document.createElement('span'); s.style.marginRight = '18px'; s.innerHTML = `${k} <b>${val}</b>`; out.appendChild(s); };
    add('거리', v.distanceM.toFixed(2) + ' m'); add('선량률', `${f3(v.doseRate)} ${st.unit}`); add('1 m 대비', `${f3(v.ratioTo1m)} 배 (= 1/${f3(1 / v.ratioTo1m)})`);
    note.textContent = '점선원·공기 감쇠와 산란 무시를 가정한 식이다. 선원 크기의 몇 배보다 가까우면(선원이 점으로 보이지 않으면) 식이 맞지 않는다. 거리를 2배로 하면 1/4, 3배로 하면 1/9.';
    for (const fn of listeners) fn(v);
  }
  build(); sync(); draw();
  return handle;
}
