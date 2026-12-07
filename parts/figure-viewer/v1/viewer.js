// phedy 재료 부품: 2D 그림 보기 (v1, 2026-12-06)
// figures/<이름>/v1/figure.js 를 띄우고, 값(params)을 바꿔 다시 그리고, 부위를 강조하고,
// 한국어 이름표를 그림 밖(위·아래 여백)에 두고 가는 선으로 잇는다. 이름표는 화면에서 늘 14px 이상.
// 움직임·비교·그래프는 쓰는 쪽 코드가 짠다. 이 부품은 모양과 이름표만 맡는다.
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/figure-viewer/v1/viewer.js';
//   import fig from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/figures/sarcomere/v1/figure.js';
//   const v = mount(el, { figure: fig, params: { length: 2.6 }, labels: ['z', 'm', 'aband'] });
//   v.set({ length: 2.1 })          // 값 바꿔 다시 그림(매 장면 불러도 됨)
//   v.highlight(['thin'])           // 나머지를 흐리게. v.highlight(null) 로 풀기
//   v.labels(['thin', { id: 'thick', text: '미오신' }])   // 이름표 바꾸기. [] 면 없앰
//   v.measure()                     // 그림이 쓰는 값(figure.measure 가 있으면)
//   v.svg, v.parts                  // <svg>, [{ id, name_ko, name_en }]
//   v.onDraw((g, el, anchors) => {}) // 그림 위에 덧그리기(같은 좌표계)

const NS = 'http://www.w3.org/2000/svg';
const textW = (s, size) => [...String(s)].reduce((w, c) => w + (c.charCodeAt(0) > 0x1100 ? 0.95 : 0.58), 0) * size;

export function mount(host, { figure, params = {}, labels = [], minFont = 14, colors = {} } = {}) {
  if (!figure || typeof figure.draw !== 'function') throw new Error('figure 가 없거나 draw 가 없어요');
  const [vx, vy, vw, vh] = figure.viewBox;
  const ink = colors.ink || 'var(--ink, #1d232b)', line = colors.line || 'var(--muted, #555d66)';
  const bg = colors.label || 'var(--card, #ffffff)';
  const cur = {};
  for (const [k, d] of Object.entries(figure.params || {})) cur[k] = params[k] ?? d.default;
  let want = labels.slice(), lit = null, anchors = {}, hooks = [];

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', figure.title_ko || figure.id);
  svg.style.display = 'block'; svg.style.width = '100%'; svg.style.height = 'auto';
  host.appendChild(svg);
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) {
      const v = attrs[k];
      if (v === undefined || v === null || (typeof v === 'number' && !isFinite(v))) throw new Error(`${name} 의 ${k} 값이 ${v}`);
      e.setAttribute(k, v);
    }
    (parent || svg).appendChild(e); return e;
  };

  const nameOf = (id) => (figure.parts.find((p) => p.id === id) || {}).name_ko || id;

  function scale() { const w = svg.getBoundingClientRect().width || vw; return w / vw; }

  function render() {
    svg.textContent = '';
    const s = scale(), fs = Math.max(minFont / s, 13);            // 그림 단위 글 크기 → 화면 minFont 이상
    const items = want.map((it) => (typeof it === 'string' ? { id: it, text: nameOf(it) } : { id: it.id, text: it.text ?? nameOf(it.id) }));
    const rowH = fs * 1.9, pad = fs * 0.6;

    // 이름표를 위·아래 줄에 나눠 앉힌다(닿는 점이 그림 위쪽 절반이면 위로)
    // 그림에는 화면 배율을 넘긴다(작은 화면에서 잔무늬를 줄이고 선을 굵게 그리라고)
    const g = el('g', {});
    anchors = figure.draw(g, el, { ...cur }, { scale: s }) || {};
    const placed = { top: [], bot: [] };
    for (const it of items) {
      const a = anchors[it.id]; if (!a) continue;
      const side = a[1] < vy + vh / 2 ? 'top' : 'bot';
      placed[side].push({ ...it, a, w: textW(it.text, fs) + pad * 2 });
    }
    // 한 줄에 안 들어가면 줄을 늘린다(겹치지 않게 x 순서로 밀어 앉힘)
    // 한 줄에 닿는 점의 x 순서 그대로 앉히고, 겹치면 옆으로 민다(순서를 지키니 선이 서로 엇갈리지 않음).
    // 한 줄 폭이 모자라면 번갈아 두 줄로.
    const pack = (row) => {
      for (const it of row) it.cx = Math.min(Math.max(it.a[0], vx + it.w / 2), vx + vw - it.w / 2);
      for (let i = 1; i < row.length; i++) {
        const p = row[i - 1], q = row[i], min = p.cx + (p.w + q.w) / 2 + pad;
        if (q.cx < min) q.cx = min;
      }
      const last = row[row.length - 1];
      if (last && last.cx + last.w / 2 > vx + vw) {
        last.cx = vx + vw - last.w / 2;
        for (let i = row.length - 2; i >= 0; i--) {
          const p = row[i], q = row[i + 1], max = q.cx - (p.w + q.w) / 2 - pad;
          if (p.cx > max) p.cx = max;
        }
      }
    };
    const lay = (arr) => {
      arr.sort((p, q) => p.a[0] - q.a[0]);
      const need = arr.reduce((s, it) => s + it.w + pad, 0);
      const rows = need <= vw ? [arr] : [arr.filter((_, i) => i % 2 === 0), arr.filter((_, i) => i % 2 === 1)];
      rows.forEach((row, r) => { for (const it of row) it.row = r; pack(row); });
      return rows.length;
    };
    const nTop = lay(placed.top), nBot = lay(placed.bot);
    const rowsOf = (arr) => arr.reduce((m, it) => Math.max(m, it.row + 1), 0);
    const topH = nTop ? rowsOf(placed.top) * rowH + fs : 0, botH = nBot ? rowsOf(placed.bot) * rowH + fs : 0;
    svg.setAttribute('viewBox', `${vx} ${vy - topH} ${vw} ${vh + topH + botH}`);

    // 강조
    if (lit) {
      const on = new Set(lit);
      g.querySelectorAll('[data-part]').forEach((n) => { if (!on.has(n.getAttribute('data-part'))) n.setAttribute('opacity', 0.22); });
    }

    // 덧그리기
    for (const h of hooks) h(g, el, anchors);

    // 이름표와 선
    const lab = el('g', { 'font-family': 'Pretendard, -apple-system, "Apple SD Gothic Neo", sans-serif' });
    for (const side of ['top', 'bot']) {
      for (const it of placed[side]) {
        // 0번 줄이 그림에 가장 가깝다(선이 짧은 것부터 안쪽)
        const ly = side === 'top' ? vy - fs * 0.5 - it.row * rowH - rowH / 2 : vy + vh + fs * 0.5 + it.row * rowH + rowH / 2;
        const edgeY = side === 'top' ? ly + rowH * 0.42 : ly - rowH * 0.42;
        el('line', { x1: it.cx, y1: edgeY, x2: it.a[0], y2: it.a[1], stroke: line, 'stroke-width': Math.max(1, 1.2 / s) }, lab);
        el('circle', { cx: it.a[0], cy: it.a[1], r: Math.max(2.5, 3 / s), fill: line }, lab);
        el('rect', { x: it.cx - it.w / 2, y: ly - rowH * 0.42, width: it.w, height: rowH * 0.84, rx: fs * 0.3, fill: bg, stroke: line, 'stroke-width': Math.max(0.8, 1 / s) }, lab);
        const t = el('text', { x: it.cx, y: ly + fs * 0.35, 'font-size': fs, 'text-anchor': 'middle', fill: ink, 'font-weight': 600 }, lab);
        t.textContent = it.text;
      }
    }
  }

  let raf = 0;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); });
  ro.observe(host);
  render();

  return {
    svg,
    parts: figure.parts.map((p) => ({ id: p.id, name_ko: p.name_ko, name_en: p.name_en })),
    set(p) { Object.assign(cur, p); render(); },
    get params() { return { ...cur }; },
    highlight(ids) { lit = ids ? [].concat(ids) : null; render(); },
    labels(list) { want = (list || []).slice(); render(); },
    measure() { return figure.measure ? figure.measure({ ...cur }) : null; },
    anchors() { return { ...anchors }; },
    onDraw(fn) { hooks.push(fn); render(); },
    destroy() { ro.disconnect(); svg.remove(); },
  };
}
