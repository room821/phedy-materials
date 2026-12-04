// phedy 재료 부품: 3D 모형 보기 (v5, 2026-12-04)
// 모형을 띄우는 데서 그치지 않고, 수업 도식과 같은 시간으로 움직이게 하는 손잡이를 준다.
//   v3: 강조(highlight), 비치게(ghost), 감추기(hide), 그것만 보기(isolate), 시점 옮기기(focus), 이름표(label)
//   v4: 부위 크기 바꾸기(pulse: 수축·이완), 부위를 지나는 흐름 점(flow), 매 장면 부르기(onFrame),
//       심장 한 주기 돌리기(heartCycle: 방·실 수축 + 판막 여닫힘 + 피 흐름을 시간 하나로)
//   v5: heartCycle 의 피 흐름 점도 시간 t 로만 움직인다(멈추면 멈추고, 느린 구간에선 같이 느려지고, 막대를 끌면 따라옴).
//       cyc.slowSpots() 로 판막 넷이 다 닫힌 두 구간을 받고, 재생은 재생 시계(parts/playback/v1/clock.js)로 서서히 느리게.
// three.js 와 모형은 jsDelivr npm 에서 받는다(Claude 게시형 아티팩트·대화창 그림 모두 열림, 12-04 실측).
//
// 쓰는 법:
//   import { mount, clock } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/model-viewer/v5/viewer.js';
//   const v = await mount(el, { model: '<.glb.js>', meta: '<meta.js>', onPick: (p) => {} });
//   v.parts                         // [{ key, name_ko, name_en, group, nodes }]
//   v.ghost('group:room', 0.15)     // 방 벽을 비치게 → 안쪽 판막이 보이고 눌림
//   v.highlight('승모판')            // 한 부위 강조(나머지는 그대로). { dim: true } 면 나머지를 흐리게
//   v.focus('승모판')                // 그 부위로 시점 이동
//   v.label(['승모판', '대동맥판'])   // 떠 있는 이름표
//   v.isolate('group:valve'); v.reset();
//   // 움직임(v4): 도식이 쓰는 시간 t(0~1, 한 주기)를 그대로 넘기면 3D가 같이 뛴다
//   const cyc = v.heartCycle();          // 심장 모형 전용: 수축·판막·흐름 묶음
//   cyc.set(t);                          // 도식의 시간 막대·재생에서 매번 부른다
//   const clk = clock({ periodMs: 4000, slow: cyc.slowSpots(0.25), onTime: (t) => { drawDiagram(t); cyc.set(t); } });
//   clk.play(); clk.seek(0.3);           // 재생·막대는 이 시계 하나로(느린 구간 앞뒤로 서서히)
//   v.pulse('좌심실', 0.88);              // 한 부위를 제 중심으로 0.88배(1 이면 원래)
//   v.pulse(['좌심실','group:cartery'], 0.9, { about: ['좌심실','우심실'] })  // 붙은 부위를 한 점 중심으로 같이
//   const f = v.flow(['좌심방','승모판','좌심실','대동맥판',{ part:'대동맥', at:[0.5,1,0.5] }], { color:'#e23' });
//   f.setSpeed(0); f.setVisible(false); f.remove();   // 판막이 닫히면 멈추기
//   v.onFrame((dt, now) => { ... });     // 매 장면 부름
//   v.anchor('대동맥', [0.5, 1, 0.5])     // 부위 상자 안의 점(0~1), 흐름 길 잡을 때
// 부위 고르기(q): 이름(한국어·영어, 대소문자 무시), 'group:이름'(heart 는 valve·room·vessel·cartery·cvein·papillary,
//   다른 모형은 kind 값), 그 배열, 또는 (part) => boolean.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/+esm';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js/+esm';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js/+esm';
import { clock } from '../../playback/v1/clock.js';
export { clock };

const isModule = (u) => /\.m?js(\?|#|$)/.test(String(u));
const low = (s) => String(s ?? '').trim().toLowerCase();

async function loadMeta(meta) {
  if (!meta) return null;
  if (typeof meta === 'object') return meta;
  if (isModule(meta)) return (await import(meta)).default;
  return (await fetch(meta)).json();
}

function b64ToBuffer(b64) {
  const s = atob(b64);
  const a = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
  return a.buffer;
}

async function loadModel(model) {
  const loader = new GLTFLoader();
  if (isModule(model)) {
    const b64 = (await import(model)).default;
    return new Promise((res, rej) => loader.parse(b64ToBuffer(b64), '', res, rej));
  }
  return loader.loadAsync(model);
}

export async function mount(el, { model, meta, onPick, background = null, autoRotate = false } = {}) {
  const [info, gltf] = await Promise.all([loadMeta(meta), loadModel(model)]);
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
  el.appendChild(canvas);
  const labelLayer = document.createElement('div');
  labelLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;font:600 13px/1.2 system-ui,sans-serif';
  el.appendChild(labelLayer);

  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: background == null });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  if (background != null) scene.background = new THREE.Color(background);
  const cam = new THREE.PerspectiveCamera(35, 1, 0.001, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(0.4, 0.6, 0.8); scene.add(sun);
  const ctl = new OrbitControls(cam, canvas); ctl.enableDamping = true; ctl.autoRotate = autoRotate;
  scene.add(gltf.scene);

  // 메시마다 재질을 따로 두어 한 부위만 바꿀 수 있게 하고, 처음 상태를 기억한다.
  const meshes = [];
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.userData._base = { color: o.material.color.clone(), opacity: o.material.opacity, transparent: o.material.transparent,
      emissive: o.material.emissive ? o.material.emissive.clone() : null, depthWrite: o.material.depthWrite };
    o.userData._m0 = o.matrix.clone();
    meshes.push(o);
  });

  // 부위 목록: meta.parts 가 정본(노드 이름 목록), 없으면 노드 extras 로 만든다.
  const byName = new Map();
  gltf.scene.traverse((o) => { if (o.name) byName.set(o.name, o); });
  const rawParts = (info && Array.isArray(info.parts)) ? info.parts : [];
  const parts = rawParts.map((p) => ({
    key: p.name_ko || p.name_en,
    name_ko: p.name_ko || null,
    name_en: p.name_en || null,
    group: p.group || p.kind || null,
    nodes: (p.nodes || []).filter((n) => byName.has(n)),
  }));
  const partOfNode = new Map();
  for (const p of parts) for (const n of p.nodes) partOfNode.set(n, p);
  const meshesOf = (p) => {
    const out = [];
    for (const n of p.nodes) byName.get(n).traverse((o) => { if (o.isMesh) out.push(o); });
    return out;
  };

  function select(q) {
    if (q == null) return [];
    if (typeof q === 'function') return parts.filter(q);
    if (Array.isArray(q)) return [...new Set(q.flatMap((x) => select(x)))];
    const s = low(q);
    if (s.startsWith('group:')) { const g = s.slice(6); return parts.filter((p) => low(p.group) === g); }
    const exact = parts.filter((p) => low(p.key) === s || low(p.name_ko) === s || low(p.name_en) === s);
    if (exact.length) return exact;
    return parts.filter((p) => low(p.name_ko).includes(s) || low(p.name_en).includes(s));
  }
  const meshSet = (q) => new Set(select(q).flatMap(meshesOf));

  function restore(m) {
    const b = m.userData._base;
    m.visible = true;
    m.material.color.copy(b.color);
    m.material.opacity = b.opacity; m.material.transparent = b.transparent; m.material.depthWrite = b.depthWrite;
    if (b.emissive) m.material.emissive.copy(b.emissive);
    m.userData._ghost = false;
    m.material.needsUpdate = true;
    if (m.userData._pulsed) { m.matrix.copy(m.userData._m0); m.matrix.decompose(m.position, m.quaternion, m.scale); m.matrixAutoUpdate = true; m.userData._pulsed = false; }
  }
  function setGhost(m, opacity) {
    m.material.transparent = true; m.material.opacity = opacity; m.material.depthWrite = false;
    m.userData._ghost = true; m.material.needsUpdate = true;
  }

  const labels = new Map(); // key -> { div, part }
  function centerOf(p) {
    const box = new THREE.Box3();
    for (const m of meshesOf(p)) if (m.visible) box.expandByObject(m);
    return box.isEmpty() ? null : box.getCenter(new THREE.Vector3());
  }

  const api = {
    scene: gltf.scene, three: THREE, camera: cam, controls: ctl,
    meta: info, credit: info && info.credit,
    parts: parts.map(({ key, name_ko, name_en, group }) => ({ key, name_ko, name_en, group })),
    find: (q) => select(q).map((p) => p.key),
    reset() { meshes.forEach(restore); api.clearLabels(); return api; },
    show(q) { meshSet(q).forEach((m) => { m.visible = true; }); return api; },
    hide(q) { meshSet(q).forEach((m) => { m.visible = false; }); return api; },
    isolate(q) { const keep = meshSet(q); meshes.forEach((m) => { m.visible = keep.has(m); }); return api; },
    ghost(q, opacity = 0.15) { meshSet(q).forEach((m) => setGhost(m, opacity)); return api; },
    unghost(q) { meshSet(q).forEach((m) => { const v = m.visible; restore(m); m.visible = v; }); return api; },
    highlight(q, { color = '#ffb020', dim = false } = {}) {
      const on = meshSet(q);
      meshes.forEach((m) => {
        if (on.has(m)) {
          if (m.userData._ghost) { m.material.opacity = 1; m.material.transparent = false; m.material.depthWrite = true; m.userData._ghost = false; }
          if (m.material.emissive) m.material.emissive.set(color).multiplyScalar(0.55);
          else m.material.color.set(color);
          m.material.needsUpdate = true;
        } else if (dim && m.visible) setGhost(m, 0.12);
      });
      return api;
    },
    unhighlight(q) { meshSet(q).forEach((m) => { const b = m.userData._base; if (b.emissive) m.material.emissive.copy(b.emissive); else m.material.color.copy(b.color); }); return api; },
    focus(q, { duration = 600, distance = 1.4 } = {}) {
      const box = new THREE.Box3();
      meshSet(q).forEach((m) => box.expandByObject(m));
      if (box.isEmpty()) return api;
      // 아주 작은 부위도 둘레가 보이게, 모형 전체 크기의 절반 거리보다 가까이 가지 않는다.
      const c = box.getCenter(new THREE.Vector3()), s = Math.max(box.getSize(new THREE.Vector3()).length(), sizeAll * 0.5);
      const dir = cam.position.clone().sub(ctl.target).normalize();
      const fromP = cam.position.clone(), fromT = ctl.target.clone(), toP = c.clone().add(dir.multiplyScalar(s * distance));
      const t0 = performance.now();
      anim = (now) => {
        const k = Math.min(1, (now - t0) / duration), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        cam.position.lerpVectors(fromP, toP, e); ctl.target.lerpVectors(fromT, c, e);
        if (k >= 1) anim = null;
      };
      return api;
    },
    label(q, text) {
      for (const p of select(q)) {
        if (labels.has(p.key)) labels.get(p.key).div.remove();
        const d = document.createElement('div');
        d.textContent = text ?? p.name_ko ?? p.name_en;
        d.style.cssText = 'position:absolute;transform:translate(-50%,-120%);padding:3px 7px;border-radius:6px;background:rgba(15,17,22,.82);color:#fff;white-space:nowrap';
        labelLayer.appendChild(d); labels.set(p.key, { div: d, part: p });
      }
      return api;
    },
    clearLabels(q) {
      const keys = q == null ? [...labels.keys()] : select(q).map((p) => p.key);
      for (const k of keys) { labels.get(k)?.div.remove(); labels.delete(k); }
      return api;
    },
    setAutoRotate(on) { ctl.autoRotate = !!on; return api; },
    // ---- v4: 움직임 ----
    anchor(q, at = [0.5, 0.5, 0.5]) {
      const box = baseBox(q);
      if (!box) return null;
      return new THREE.Vector3(box.min.x + (box.max.x - box.min.x) * at[0], box.min.y + (box.max.y - box.min.y) * at[1], box.min.z + (box.max.z - box.min.z) * at[2]);
    },
    pulse(q, k = 1, { about = null } = {}) {   // about: 이 점을 중심으로(없으면 부위마다 제 중심). 이어진 부위를 함께 줄일 때
      const pivot = about == null ? null : (about.isVector3 ? about : api.anchor(about));
      for (const p of select(q)) {
        const c = pivot || baseCenter(p);
        if (!c) continue;
        const M = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeScale(k, k, k)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
        for (const m of meshesOf(p)) {
          const parentW = m.parent ? m.parent.matrixWorld : new THREE.Matrix4();
          const baseW = new THREE.Matrix4().multiplyMatrices(parentW, m.userData._m0);
          const inv = new THREE.Matrix4().copy(parentW).invert();
          m.matrixAutoUpdate = false;
          m.matrix.copy(inv.multiply(M).multiply(baseW));
          m.userData._pulsed = k !== 1;
          if (k === 1) { m.matrix.copy(m.userData._m0); m.matrixAutoUpdate = true; }
        }
      }
      return api;
    },
    flow(points, { color = '#e0303a', count = 24, size = null, speed = 0.35, closed = false } = {}) {
      const pts = points.map((w) => (w && w.isVector3) ? w.clone()
        : Array.isArray(w) && typeof w[0] === 'number' ? new THREE.Vector3(...w)
        : typeof w === 'object' && w && w.part ? api.anchor(w.part, w.at)
        : api.anchor(w)).filter(Boolean);
      if (pts.length < 2) return { setSpeed() {}, setVisible() {}, setProgress() {}, remove() {} };
      const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
      const r0 = size ?? sizeAll * 0.006;
      const geo = new THREE.SphereGeometry(r0, 10, 8);
      const mat = new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.95 });
      const inst = new THREE.InstancedMesh(geo, mat, count);
      inst.renderOrder = 10; inst.frustumCulled = false;
      gltf.scene.parent.add(inst);
      const st = { speed, u: 0, visible: true, manual: null };
      const dummy = new THREE.Object3D();
      const place = () => {
        for (let i = 0; i < count; i++) {
          const u = ((((st.manual ?? st.u) + i / count) % 1) + 1) % 1;
          dummy.position.copy(curve.getPointAt(u)); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
      };
      place();
      const tick = (dt) => { if (st.visible && st.manual == null && st.speed) { st.u = (st.u + dt / 1000 * st.speed) % 1; place(); } };
      frameFns.add(tick);
      return {
        curve,
        setSpeed(k) { st.speed = k; st.manual = null; return this; },
        setProgress(u) { st.manual = ((u % 1) + 1) % 1; place(); return this; },  // 바깥 시간으로 직접 옮길 때
        setVisible(b) { st.visible = !!b; inst.visible = !!b; return this; },
        setColor(c) { mat.color.set(c); return this; },
        remove() { frameFns.delete(tick); inst.removeFromParent(); geo.dispose(); mat.dispose(); },
      };
    },
    onFrame(fn) { frameFns.add(fn); return () => frameFns.delete(fn); },
    heartCycle(opts = {}) { return heartCycle(api, opts); },
  };

  // 움직이기 전 모양 기준의 상자(pulse 로 줄여도 흐름 길·중심이 흔들리지 않게)
  const baseBoxes = new Map();
  function baseBox(q) {
    const box = new THREE.Box3();
    for (const p of select(q)) {
      if (!baseBoxes.has(p.key)) { const b = new THREE.Box3(); for (const m of meshesOf(p)) { m.updateWorldMatrix(true, false); const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); b.union(g.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(m.parent ? m.parent.matrixWorld : new THREE.Matrix4(), m.userData._m0))); } baseBoxes.set(p.key, b); }
      box.union(baseBoxes.get(p.key));
    }
    return box.isEmpty() ? null : box;
  }
  const baseCenter = (p) => { const b = baseBox((x) => x === p); return b && b.getCenter(new THREE.Vector3()); };
  const frameFns = new Set();
  let last = performance.now();
  const box = new THREE.Box3().setFromObject(gltf.scene);
  const c = box.getCenter(new THREE.Vector3()), sizeAll = box.getSize(new THREE.Vector3()).length();
  ctl.target.copy(c); cam.position.set(c.x, c.y, c.z + sizeAll * 1.1); cam.near = sizeAll / 100; cam.far = sizeAll * 10; cam.updateProjectionMatrix();
  let anim = null;

  // 누르기: 감췄거나 비치게 한 부위는 지나쳐 안쪽을 고른다.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(meshes.filter((m) => m.visible && !m.userData._ghost), false)[0];
    let o = hit && hit.object, p = null;
    while (o && !(p = partOfNode.get(o.name))) o = o.parent;
    const x = hit && hit.object.userData;
    if (onPick) onPick(p
      ? { key: p.key, name_ko: p.name_ko, name_en: p.name_en, group: p.group, label_ko: (hit.object.parent?.userData?.label_ko) || x.label_ko || p.name_ko }
      : null);
  });

  function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const ro = new ResizeObserver(size); ro.observe(el); size();
  const v3 = new THREE.Vector3();
  (function loop(now) {
    const tnow = now ?? performance.now(), dt = Math.max(0, Math.min(100, tnow - last)); last = tnow;
    if (anim) anim(tnow);
    for (const fn of frameFns) { try { fn(dt, tnow); } catch (e) { console.error(e); } }
    ctl.update(); r.render(scene, cam);
    const w = el.clientWidth, h = el.clientHeight;
    for (const { div, part } of labels.values()) {
      const pc = centerOf(part);
      if (!pc) { div.style.display = 'none'; continue; }
      v3.copy(pc).project(cam);
      div.style.display = v3.z < 1 ? '' : 'none';
      div.style.left = `${(v3.x * 0.5 + 0.5) * w}px`; div.style.top = `${(-v3.y * 0.5 + 0.5) * h}px`;
    }
    requestAnimationFrame(loop);
  })();
  return api;
}

// ---- 심장 한 주기(v5: 흐름도 t 로) ----
// t: 0~1(한 주기). 방 수축 0~0.12, 심실 수축 0.13~0.45(앞쪽 0.13~0.2 는 등용적: 판막 넷 다 닫힘), 나머지 이완.
// 판막: 방실판(승모판·삼첨판)은 심실 수축 동안 닫힘, 반월판(대동맥판·폐동맥판)은 사출기(0.2~0.45)에만 열림.
// 열린 판막은 초록, 닫힌 판막은 빨강으로 칠하고, 피 흐름 점은 그 판막이 열린 구간에서만 흐른다.
// 실제 압력·시점은 도식이 정한다 — phases 로 바꿀 수 있다.
function heartCycle(v, { phases = {}, flow = true, squeeze = 0.14, colors = { open: '#22c55e', closed: '#ef4444' } } = {}) {
  const P = { atrialEnd: 0.12, ivcStart: 0.13, ejectStart: 0.2, ejectEnd: 0.45, ivrEnd: 0.52, ...phases };
  const has = (n) => v.find(n).length > 0;
  if (!has('좌심실') || !has('승모판')) throw new Error('heartCycle 은 심장 모형(heart-3d)에서만 써요');
  v.ghost('group:room', 0.18).ghost('group:vessel', 0.25).ghost('group:cartery', 0.2).ghost('group:cvein', 0.2).ghost('group:papillary', 0.35);
  const VC = v.anchor(['좌심실', '우심실'], [0.5, 0.6, 0.5]), AC = v.anchor(['좌심방', '우심방']);
  const smooth = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const L = flow ? {
    inL: v.flow([{ part: '좌심방', at: [0.8, 0.8, 0.4] }, '좌심방', '승모판', { part: '좌심실', at: [0.5, 0.3, 0.5] }], { color: '#e0303a', count: 14 }),
    outL: v.flow([{ part: '좌심실', at: [0.5, 0.25, 0.5] }, '대동맥판', { part: '대동맥', at: [0.5, 0.95, 0.5] }], { color: '#e0303a', count: 14 }),
    inR: v.flow([{ part: '상대정맥', at: [0.5, 0.9, 0.5] }, '우심방', '삼첨판', { part: '우심실', at: [0.5, 0.3, 0.5] }], { color: '#3b6fe0', count: 14 }),
    outR: v.flow([{ part: '우심실', at: [0.5, 0.3, 0.5] }, '폐동맥판', { part: '폐동맥줄기', at: [0.5, 0.95, 0.5] }], { color: '#3b6fe0', count: 14 }),
  } : null;
  const LAPS = 4;   // 한 주기 동안 흐름 점이 길을 도는 횟수의 배율(빠르기 1 = 주기당 4바퀴)
  let state = null, playing = null;
  const api = {
    t: 0,
    state: () => state,
    set(t) {
      t = ((t % 1) + 1) % 1; api.t = t;
      const atrial = t < P.atrialEnd ? Math.sin(Math.PI * t / P.atrialEnd) : 0;
      const vent = t >= P.ivcStart && t < P.ivrEnd ? Math.sin(Math.PI * smooth(P.ivcStart, P.ivrEnd, t)) : 0;
      // 심실 쪽(심실·유두근·방실판·관상혈관)은 두 심실 가운데를 중심으로 함께, 심방은 두 심방 가운데를 중심으로
      v.pulse(['좌심실', '우심실', 'group:papillary', '승모판', '삼첨판', 'group:cartery', 'group:cvein'], 1 - squeeze * vent, { about: VC });
      v.pulse(['좌심방', '우심방'], 1 - squeeze * 0.8 * atrial, { about: AC });
      const avOpen = !(t >= P.ivcStart && t < P.ivrEnd);       // 방실판
      const slOpen = t >= P.ejectStart && t < P.ejectEnd;       // 반월판
      state = { t, avOpen, slOpen, phase: t < P.atrialEnd ? '심방 수축기' : t < P.ivcStart ? '심실 충만기' : t < P.ejectStart ? '등용적 수축기' : t < P.ejectEnd ? '심실 사출기' : t < P.ivrEnd ? '등용적 이완기' : '심실 충만기' };
      v.unhighlight('group:valve');
      v.highlight(['승모판', '삼첨판'], { color: avOpen ? colors.open : colors.closed });
      v.highlight(['대동맥판', '폐동맥판'], { color: slOpen ? colors.open : colors.closed });
      if (L) {
        // 흐름 점 자리는 t 만으로 정한다: 들어오는 피는 심방 수축 때 빠르게(1.6), 충만기엔 천천히(0.6), 나가는 피는 사출기에 1.4
        const inU = LAPS * (1.6 * Math.min(t, P.atrialEnd) + 0.6 * Math.max(0, Math.min(t, P.ivcStart) - P.atrialEnd) + 0.6 * Math.max(0, t - P.ivrEnd));
        const outU = LAPS * 1.4 * Math.max(0, Math.min(t, P.ejectEnd) - P.ejectStart);
        L.inL.setVisible(avOpen).setProgress(inU); L.inR.setVisible(avOpen).setProgress(inU);
        L.outL.setVisible(slOpen).setProgress(outU); L.outR.setVisible(slOpen).setProgress(outU);
      }
      return api;
    },
    // 판막 넷이 다 닫힌 두 구간(등용적 수축·이완). clock 의 slow 에 그대로 넣는다
    slowSpots(rate = 0.25) { return [{ from: P.ivcStart, to: P.ejectStart, rate }, { from: P.ejectEnd, to: P.ivrEnd, rate }]; },
    // 도식 없이 3D만 돌릴 때. 도식이 있으면 clock 을 직접 만들어 onTime 에서 cyc.set 과 도식을 같이 부른다
    play(periodMs = 4000, { slow = null } = {}) {
      api.stop();
      playing = clock({ periodMs, slow: slow ?? api.slowSpots(), start: api.t, onTime: (t) => api.set(t) }).play();
      return api;
    },
    stop() { if (playing) { playing.pause(); playing = null; } return api; },
    remove() { api.stop(); if (L) Object.values(L).forEach((f) => f.remove()); v.reset(); },
  };
  api.set(0);
  return api;
}
