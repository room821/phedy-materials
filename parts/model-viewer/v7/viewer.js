// phedy 재료 부품: 3D 모형 보기 (v7, 2026-12-07)
// 어느 모형에도 통하는 손잡이만 둔다. 기관별로 "무엇이 언제 어떻게 움직이나"는 코드에 넣지 않고,
// 모형마다 붙은 쓰는 법 문서(models/<이름>/v1/guide.md)를 읽고 만드는 쪽이 시간표로 짠다.
//   v3: 강조(highlight), 비치게(ghost), 감추기(hide), 그것만 보기(isolate), 시점 옮기기(focus), 이름표(label)
//   v4: 크기 바꾸기(pulse: 수축·이완), 부위를 지나는 흐름 점(flow), 매 장면 부르기(onFrame)
//   v5: 흐름 점을 바깥 시간으로 옮기기(setProgress), 재생 시계(clock)
//   v6: 심장 전용 heartCycle 을 뺐다(심장 지식은 models/heart/v1/guide.md 로).
//   v7: 자르기(clip·unclip) — 부위 가운데를 지나는 면으로 모형을 잘라 속 층을 본다. focus 에 보는 쪽(from)
//       보기(look): mount(el, { look }) 또는 v.setLook('schematic'|'atlas'|'realistic') — 도식(계통 색)·도판(조직 색)·사실(근육결·윤기). looks.js
// three.js 와 모형은 jsDelivr npm 에서 받는다(Claude 게시형 아티팩트·대화창 그림 모두 열림).
//
// 쓰는 법:
//   import { mount, clock } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/model-viewer/v7/viewer.js';
//   const v = await mount(el, { model: '<.glb.js>', meta: '<meta.js>', onPick: (p) => {} });
//   v.parts                          // [{ key, name_ko, name_en, group, region, made }]  q 에 (p) => p.region === 'upper_limb' 처럼
//   여러 모형 겹치기: mount(el, { model: [a.glb.js, b.glb.js], meta: [a.meta.js, b.meta.js] }) — 계통 묶음은 모두 같은 몸 좌표
//   v.ghost('group:<묶음>', 0.15)     // 겉을 비치게 → 안쪽 부위가 보이고 눌림
//   v.highlight(q, { color })        // 강조. { dim: true } 면 나머지를 흐리게. v.unhighlight(q)
//   v.clip({ part: q, normal: [1,0,0], offset: 0 })  // q 가운데를 지나는 면으로 자름(normal 쪽을 걷어냄). v.unclip()
//   v.focus(q, { from: [1,0,0] })     // 그 방향에서 보기(자른 면을 볼 때)
//   v.setLook('realistic')            // 보기 바꾸기. 구조 관계는 'schematic'(기본), 이름 익히기는 'atlas', 실물 알아보기는 'realistic'
//   v.focus(q); v.label([..]); v.isolate(q); v.hide(q); v.show(q); v.reset();
//   v.pulse(q, 0.88, { about: [부위들] })   // q 를 0.88배(1 이면 원래). about 를 주면 그 가운데를 중심으로 같이
//   const f = v.flow([부위, 부위, { part, at:[x,y,z] }], { color, count })  // 부위를 잇는 길에 흐름 점
//   const g = v.flow('path:왼쪽 소변길')  // 모형에 담긴 관 가운데 길(v.paths 에 이름). 관 안을 지나야 하면 이것을 쓴다
//   f.setProgress(u) 바깥 시간으로 자리 옮기기, f.setVisible(b), f.setSpeed(k)(혼자 흐르게), f.remove()
//   v.anchor(q, [0.5,1,0.5])         // 부위 상자 안의 점(0~1), 흐름 길 잡을 때
//   v.onFrame((dt, now) => {})
//   // 시간: 도식과 3D 를 시간 t(한 주기 0~1) 하나로 같이 움직인다
//   const clk = clock({ periodMs: 4000, slow: [{ from, to, rate: 0.25 }], onTime: (t) => { drawDiagram(t); move3d(t); } });
//   clk.toggle(); clk.seek(x); clk.onTime(fn);   // 느린 구간 앞뒤로 속도가 서서히 바뀐다
// 부위 고르기(q): 이름(한국어·다른 한국어 이름(aliases_ko)·영어, 대소문자 무시), 'group:이름'(묶음은 모형 문서에), 그 배열, 또는 (part) => boolean.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/+esm';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js/+esm';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js/+esm';
import { clock } from '../../playback/v1/clock.js';
import { applyLook, tissueOf, fixDefaultMaterial } from './looks.js';
export { clock };

const isModule = (u) => /\.m?js(\?|#|$)/.test(String(u));
const low = (s) => String(s ?? '').trim().toLowerCase();

// CDN 보조 모듈이 다른 three 판의 재질을 돌려줘도 renderer 와 같은 생성자로 복사한다.
// 외부 재질의 clone() 을 쓰면 새 renderer 의 폐기된 onBuild 훅이 호출될 수 있다.
function cloneMaterial(material) {
  const Type = THREE[material.type];
  const copy = Type && material.constructor !== Type ? new Type().copy(material) : material.clone();
  copy.onBeforeCompile = material.onBeforeCompile;
  copy.customProgramCacheKey = material.customProgramCacheKey;
  return copy;
}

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

export async function mount(el, { model, meta, onPick, background = null, autoRotate = false, look = 'schematic', ao = false } = {}) {
  // 같은 몸 좌표의 모형 여럿을 겹쳐 띄울 수 있다: model·meta 를 같은 순서의 배열로.
  const models = Array.isArray(model) ? model : [model];
  const metas = Array.isArray(meta) ? meta : [meta];
  const loaded = await Promise.all(models.map((m, i) => Promise.all([loadMeta(metas[i]), loadModel(m)])));
  const gltf = { scene: new THREE.Group() };
  for (const [, g] of loaded) gltf.scene.add(g.scene);
  const infos = loaded.map(([m]) => m).filter(Boolean);
  const info = infos.length <= 1 ? (infos[0] || null) : {
    parts: [], credit: [...new Set(infos.map((m) => m.credit).filter(Boolean))].join(' / '),
    paths: Object.assign({}, ...infos.map((m) => m.paths || {})),
  };
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
  el.appendChild(canvas);
  const labelLayer = document.createElement('div');
  labelLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;font:600 13px/1.2 system-ui,sans-serif';
  el.appendChild(labelLayer);

  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: background == null, stencil: true });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  if (background != null) scene.background = new THREE.Color(background);
  const initialView = loaded.length === 1 ? info?.view : null;
  const cam = new THREE.PerspectiveCamera(35, 1, 0.001, 100);
  if (initialView?.up) cam.up.set(...initialView.up).normalize();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(0.4, 0.6, 0.8); scene.add(sun);
  const head = new THREE.PointLight(0xffffff, 0.7, 0, 0); cam.add(head); scene.add(cam);   // 머리등: 뇌 바닥처럼 아래·뒤에서 볼 때도 보는 쪽 면이 어둡지 않게
  const ctl = new OrbitControls(cam, canvas); ctl.enableDamping = true; ctl.autoRotate = autoRotate;
  scene.add(gltf.scene);

  // 메시마다 재질을 따로 두어 한 부위만 바꿀 수 있게 하고, 처음 상태를 기억한다.
  const meshes = [];
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.material = cloneMaterial(o.material);
    // 파일을 줄이려고 노멀을 뺀 모형: 여기서 다시 만든다(GLTFLoader 가 켠 평면 음영도 끈다)
    // 양자화된 모형(KHR_mesh_quantization: 정수 꼭짓점 + 노드 배율)은 float 로 풀고 노드 변환을 꼭짓점에 굽는다.
    // 조직 셰이더가 부위 좌표를 mm 로 읽으므로(looks.js) 꼭짓점이 실제 몸 좌표여야 결·얼룩 크기가 맞다.
    const pa = o.geometry.attributes.position;
    if (pa && !(pa.array instanceof Float32Array)) {
      const g = o.geometry.clone(); const f = new Float32Array(pa.count * 3);
      for (let i = 0; i < pa.count; i++) { f[3 * i] = pa.getX(i); f[3 * i + 1] = pa.getY(i); f[3 * i + 2] = pa.getZ(i); }
      g.setAttribute('position', new THREE.BufferAttribute(f, 3)); g.deleteAttribute('normal');
      o.updateMatrix(); g.applyMatrix4(o.matrix); o.geometry = g;
      o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(1, 1, 1); o.updateMatrix();
    }
    if (!o.geometry.attributes.normal) { o.geometry.computeVertexNormals(); o.material.flatShading = false; o.material.needsUpdate = true; }
    fixDefaultMaterial(o);
    o.material.side = THREE.DoubleSide;   // 자른 면 안쪽도 보이게
    o.userData._base = { color: o.material.color.clone(), opacity: o.material.opacity, transparent: o.material.transparent,
      emissive: o.material.emissive ? o.material.emissive.clone() : null, depthWrite: o.material.depthWrite };
    o.userData._m0 = o.matrix.clone();
    meshes.push(o);
  });

  if (look !== 'schematic') applyLook(r, scene, meshes, look);

  // 부위 목록: meta.parts 가 정본(노드 이름 목록), 없으면 노드 extras 로 만든다.
  // 모형마다 노드 이름을 따로 찾는다(겹쳐 띄울 때 이름이 겹쳐도 섞이지 않게). 부위는 노드 객체를 든다.
  const parts = [];
  for (const [m, g] of loaded) {
    const byName = new Map();
    g.scene.traverse((o) => {
      if (o.name) byName.set(o.name, o);
      // GLTFLoader sanitizes dots/slashes in Object3D.name. meta uses the
      // original glTF node name, so also index the parser's source identity.
      const sourceIndex = g.parser?.associations?.get(o)?.nodes;
      const sourceName = sourceIndex == null ? null : g.parser?.json?.nodes?.[sourceIndex]?.name;
      if (sourceName) { byName.set(sourceName, o); o.userData._sourceNodeName = sourceName; }
    });
    for (const p of ((m && Array.isArray(m.parts)) ? m.parts : [])) {
      parts.push({
        key: p.name_ko || p.name_en,
        name_ko: p.name_ko || null,
        name_en: p.name_en || null,
        group: p.group || p.kind || null,
        aliases: Array.isArray(p.aliases_ko) ? p.aliases_ko : [],
        region: p.region || null,        // 몸 부위(head_neck·trunk·upper_limb·lower_limb), 계통 묶음에만
        made: !!p.made,                  // 원본에 없어 만든 근사면 true
        nodes: (p.nodes || []).filter((n) => byName.has(n)).map((n) => byName.get(n)),
      });
    }
    if (info && infos.length > 1 && m) info.parts.push(...(m.parts || []));
  }
  const partOfNode = new Map();
  for (const p of parts) for (const n of p.nodes) partOfNode.set(n, p);
  const meshesOf = (p) => {
    const out = [];
    for (const n of p.nodes) n.traverse((o) => { if (o.isMesh && !o.userData._cap) out.push(o); });
    return out;
  };

  function select(q) {
    if (q == null) return [];
    if (typeof q === 'function') return parts.filter(q);
    if (Array.isArray(q)) return [...new Set(q.flatMap((x) => select(x)))];
    const s = low(q);
    if (s.startsWith('group:')) { const g = s.slice(6); return parts.filter((p) => low(p.group) === g); }
    const exact = parts.filter((p) => low(p.key) === s || low(p.name_ko) === s || low(p.name_en) === s || p.aliases.some((a) => low(a) === s));
    if (exact.length) return exact;
    return parts.filter((p) => low(p.name_ko).includes(s) || low(p.name_en).includes(s) || p.aliases.some((a) => low(a).includes(s)));
  }
  const meshSet = (q) => new Set(select(q).flatMap(meshesOf));

  const colors = new Map(), transforms = new Map();
  function colorMesh(m, color, opacity) {
    let saved = colors.get(m);
    if (!saved) {
      saved = { material: m.material, base: m.userData._base };
      colors.set(m, saved);
      // 수업 색은 꼭짓점 색·조직 셰이더·텍스처와 곱하지 않는 단색이다.
      m.material = new THREE.MeshStandardMaterial({ side: m.material.side,
        roughness: m.material.roughness ?? 0.6, metalness: 0,
        opacity: saved.base.opacity, transparent: saved.base.transparent, depthWrite: saved.base.depthWrite });
      if (saved.base.emissive) m.material.emissive.copy(saved.base.emissive);
    }
    saved.color = color; saved.opacity = opacity;
    m.material.color.set(color);
    const op = opacity ?? saved.base.opacity;
    const transparent = opacity == null ? saved.base.transparent : op < 1;
    const depthWrite = opacity == null ? saved.base.depthWrite : op >= 1;
    m.material.opacity = op; m.material.transparent = transparent; m.material.depthWrite = depthWrite;
    m.userData._base = { ...saved.base, color: m.material.color.clone(), opacity: op,
      emissive: saved.base.emissive || new THREE.Color('#000000'), transparent, depthWrite };
    m.material.needsUpdate = true;
  }
  function clearMeshColor(m) {
    const saved = colors.get(m);
    if (!saved) return;
    m.material.dispose(); m.material = saved.material; m.userData._base = saved.base;
    colors.delete(m);
  }

  const selectedNodes = (q) => [...new Set(select(q).flatMap((p) => p.nodes))];
  function transformRoots(q) {
    const nodes = selectedNodes(q), all = new Set(nodes);
    return nodes.filter((n) => { for (let p = n.parent; p; p = p.parent) if (all.has(p)) return false; return true; });
  }
  function triple(value, fallback, scalar = false) {
    const a = value == null ? fallback : scalar && typeof value === 'number' ? [value, value, value]
      : value.isVector3 ? value.toArray() : value;
    if (!Array.isArray(a) || a.length !== 3 || !a.every(Number.isFinite)) throw new TypeError('좌표는 유한한 수 셋이어야 합니다.');
    return a;
  }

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

  // 자르기: 모형마다 재질에 자르는 면을 걸고(fill 이면) 자른 면을 그 조직 색으로 메운다(스텐실 뚜껑).
  // 큰 부위부터 그려 속 부위 뚜껑이 겉 부위 뚜껑을 덮는다. 열린 껍질 메시는 뚜껑이 생기지 않는다.
  r.localClippingEnabled = true;
  let clipState = null;
  const capRoot = new THREE.Group(); scene.add(capRoot);
  const capGeo = new THREE.PlaneGeometry(1, 1);
  function applyClip() {
    for (const m of meshes) {
      m.material.clippingPlanes = clipState ? [clipState.plane] : null;
      m.material.needsUpdate = true;
      for (const ch of [...m.children]) if (ch.userData._cap) { m.remove(ch); ch.material.dispose(); }
    }
    for (const cap of capRoot.children) cap.material.dispose();
    capRoot.clear();
    if (!clipState || !clipState.fill) return;
    const pl = clipState.plane;
    const vol = (m) => { const b = new THREE.Box3().setFromObject(m), s3 = b.getSize(new THREE.Vector3()); return s3.x * s3.y * s3.z; };
    const order = meshes.filter((m) => m.visible !== false).sort((a, b) => vol(b) - vol(a));
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pl.normal.clone().negate());
    const at = pl.projectPoint(new THREE.Box3().setFromObject(gltf.scene).getCenter(new THREE.Vector3()), new THREE.Vector3());   // 모형 가운데 앞
    order.forEach((m, i) => {
      const base = 10 + i * 3;
      const mk = (side, op) => {
        const mat = new THREE.MeshBasicMaterial({ side, colorWrite: false, depthWrite: false, depthTest: false, clippingPlanes: [pl],
          stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, stencilFail: op, stencilZFail: op, stencilZPass: op });
        const o = new THREE.Mesh(m.geometry, mat); o.renderOrder = base + (side === THREE.BackSide ? 0 : 1);
        o.userData._cap = true; o.raycast = () => {}; m.add(o);
      };
      mk(THREE.BackSide, THREE.IncrementWrapStencilOp);
      mk(THREE.FrontSide, THREE.DecrementWrapStencilOp);
      // 뚜껑은 부위의 지금 재질을 복제해 쓴다: 사실 보기에서는 결·얼룩 셰이더가 자른 면에도 이어진다(uCapM 로 부위 좌표를 맞춤)
      const capMat = m.material.clone();
      capMat.userData = { _capM: new THREE.Matrix4(), _cut: true };
      capMat.onBeforeCompile = m.material.onBeforeCompile; capMat.customProgramCacheKey = m.material.customProgramCacheKey;   // clone() 은 셰이더 손질을 옮기지 않는다
      Object.assign(capMat, { side: THREE.DoubleSide, clippingPlanes: null, transparent: false, opacity: 1, depthWrite: true,
        stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc,
        stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp });
      if (m.userData._tissue === 'clear' && capMat.color) { capMat.transparent = true; capMat.opacity = 0.35; capMat.depthWrite = false; }   // 유리체·수정체 자른 면도 비치게
      const shaded = String(m.material.customProgramCacheKey()).startsWith('phedy-real');
      if (capMat.color && !shaded) capMat.color.multiplyScalar(0.92);   // 셰이더 없는 보기는 살짝 어둡게 해 겉면과 가른다
      if (capMat.emissive && capMat.color) capMat.emissive.copy(capMat.color).multiplyScalar(0.4);   // 아래를 향한 자른 면은 해·하늘빛을 못 받아 까맣게 나온다: 제 색으로 조금 밝혀 어느 쪽에서 봐도 읽히게
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.scale.setScalar(sizeAll * 4); cap.quaternion.copy(q); cap.position.copy(at);
      cap.onBeforeRender = () => { capMat.userData._capM.copy(m.matrixWorld).invert().multiply(cap.matrixWorld); };
      cap.renderOrder = base + 2; cap.raycast = () => {};
      cap.userData.source = m;
      cap.onAfterRender = (rr) => rr.clearStencil();
      capRoot.add(cap);
    });
  }

  // Eight box corners in the requested camera basis; include depth as well as
  // horizontal/vertical FOV so oblique views and portrait hosts fit without clipping.
  function tightDistance(box, center, direction) {
    const basis = new THREE.Matrix4().lookAt(direction, new THREE.Vector3(), cam.up);
    const right = new THREE.Vector3().setFromMatrixColumn(basis, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(basis, 1);
    const back = new THREE.Vector3().setFromMatrixColumn(basis, 2);
    const tanV = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / cam.zoom;
    const tanH = tanV * cam.aspect;
    let distance = 0;
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const v = new THREE.Vector3(x, y, z).sub(center);
      distance = Math.max(distance, v.dot(back) + Math.max(Math.abs(v.dot(right)) / tanH, Math.abs(v.dot(up)) / tanV));
    }
    return Math.max(distance, Number.EPSILON);
  }

  const api = {
    setLook(name) {
      const keep = [...colors].map(([m, s]) => [m, s.color, s.opacity]);
      keep.forEach(([m]) => clearMeshColor(m));
      applyLook(r, scene, meshes, name);
      keep.forEach(([m, color, opacity]) => colorMesh(m, color, opacity));
      applyClip(); return api;
    },   // 'schematic' 도식 | 'atlas' 도판 | 'realistic' 사실
    tissueOf(q) { return [...meshSet(q)].map((m) => m.userData._tissue || tissueOf(m)); },
    scene: gltf.scene, three: THREE, camera: cam, controls: ctl, renderer: r,
    meta: info, credit: info && info.credit,
    paths: Object.keys((info && info.paths) || {}),   // v.flow('path:<이름>') 로 쓰는 관 가운데 길 이름
    parts: parts.map(({ key, name_ko, name_en, group, region, made }) => ({ key, name_ko, name_en, group, region, made })),
    find: (q) => select(q).map((p) => p.key),
    nodes: selectedNodes,
    setColor(q, color, { opacity } = {}) {
      if (opacity != null && (!Number.isFinite(opacity) || opacity < 0 || opacity > 1)) throw new RangeError('opacity 는 0~1이어야 합니다.');
      const c = new THREE.Color(color);
      meshSet(q).forEach((m) => colorMesh(m, c, opacity)); applyClip(); return api;
    },
    clearColor(q) { (q == null ? [...colors.keys()] : meshSet(q)).forEach(clearMeshColor); applyClip(); return api; },
    transform(q, { scale, position, rotation, about = 'center' } = {}) {
      const s = triple(scale, [1, 1, 1], true), t = triple(position, [0, 0, 0]), rot = triple(rotation, [0, 0, 0]);
      const explicit = about === 'center' ? null : triple(about, [0, 0, 0]);
      const nodes = transformRoots(q);
      if (!nodes.length) return api;
      // 기준 상태에서 상자를 구한다. 같은 호출을 반복해도 크기·이동이 누적되지 않는다.
      for (const n of nodes) {
        if (n.matrixAutoUpdate) n.updateMatrix();
        if (!transforms.has(n)) transforms.set(n, { matrix: n.matrix.clone(), auto: n.matrixAutoUpdate });
        n.matrix.copy(transforms.get(n).matrix);
        n.matrixAutoUpdate = false;
      }
      const box = new THREE.Box3();
      nodes.forEach((n) => { n.updateWorldMatrix(true, true); box.expandByObject(n); });
      const pivot = explicit ? new THREE.Vector3(...explicit) : box.getCenter(new THREE.Vector3());
      const M = new THREE.Matrix4().makeTranslation(...t)
        .multiply(new THREE.Matrix4().makeTranslation(pivot.x, pivot.y, pivot.z))
        .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot, 'XYZ')))
        .multiply(new THREE.Matrix4().makeScale(...s))
        .multiply(new THREE.Matrix4().makeTranslation(-pivot.x, -pivot.y, -pivot.z));
      for (const n of nodes) {
        const parentW = n.parent ? n.parent.matrixWorld : new THREE.Matrix4();
        const baseW = new THREE.Matrix4().multiplyMatrices(parentW, transforms.get(n).matrix);
        n.matrix.copy(parentW).invert().multiply(M).multiply(baseW);
        n.matrix.decompose(n.position, n.quaternion, n.scale); n.updateWorldMatrix(false, true);
      }
      applyClip(); return api;
    },
    resetTransform(q) {
      const all = q == null ? [...transforms.keys()] : selectedNodes(q);
      for (const n of all) {
        const saved = transforms.get(n); if (!saved) continue;
        n.matrix.copy(saved.matrix); n.matrix.decompose(n.position, n.quaternion, n.scale);
        n.matrixAutoUpdate = saved.auto; transforms.delete(n); n.updateWorldMatrix(true, true);
      }
      applyClip(); return api;
    },
    reset() { meshes.forEach(restore); api.clearLabels(); return api; },
    show(q) { meshSet(q).forEach((m) => { m.visible = true; }); return api; },
    hide(q) { meshSet(q).forEach((m) => { m.visible = false; }); return api; },
    selectionCount(q) { return meshSet(q).size; },
    isolate(q) { const keep = meshSet(q); if (!keep.size) return api; meshes.forEach((m) => { m.visible = keep.has(m); }); return api; },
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
    focus(q, { duration = 600, distance = null, from = null, fit = null } = {}) {
      const box = new THREE.Box3();
      (q === 'all' ? meshes.filter((m) => m.visible) : meshSet(q)).forEach((m) => box.expandByObject(m));
      if (box.isEmpty()) return api;
      // 아주 작은 부위도 둘레가 보이게 너무 가까이 가지 않는다: 모형 크기의 절반, 단 12 cm 를 넘지 않게(온몸 모형에서도 작은 부위를 볼 수 있게).
      const c = box.getCenter(new THREE.Vector3()), s = Math.max(box.getSize(new THREE.Vector3()).length(), Math.min(sizeAll * 0.5, 0.12));
      const dir = from ? new THREE.Vector3(...from).normalize() : cam.position.clone().sub(ctl.target).normalize();
      const d = fit === 'tight' ? tightDistance(box, c, dir) * (distance ?? 1.08) : s * (distance ?? 1.4);
      if (fit === 'tight') { cam.near = Math.max(Number.EPSILON, Math.min(sizeAll / 100, d / 100)); cam.far = Math.max(sizeAll * 10, d + sizeAll * 2); cam.updateProjectionMatrix(); }
      const fromP = cam.position.clone(), fromT = ctl.target.clone(), toP = c.clone().add(dir.multiplyScalar(d));
      const t0 = performance.now();
      anim = (now) => {
        const k = duration > 0 ? Math.min(1, Math.max(0, now - t0) / duration) : 1, e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        cam.position.lerpVectors(fromP, toP, e); ctl.target.lerpVectors(fromT, c, e);
        if (k >= 1) anim = null;
      };
      if (duration <= 0) { anim(t0); ctl.update(); }
      return api;
    },
    clip({ part = null, normal = [1, 0, 0], offset = 0, fill = true } = {}) {
      const box = new THREE.Box3();
      (part ? meshSet(part) : new Set(meshes)).forEach((m) => box.expandByObject(m));
      if (box.isEmpty()) return api;
      const n = new THREE.Vector3(...normal).normalize(), c = box.getCenter(new THREE.Vector3());
      const pl = new THREE.Plane(n.clone().negate(), 0); pl.constant = n.dot(c) + offset * sizeAll;   // n 쪽을 걷어냄
      clipState = { plane: pl, fill };
      applyClip();
      return api;
    },
    unclip() { clipState = null; applyClip(); return api; },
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
      // 'path:<이름>' 은 모형에 담긴 관 가운데 길(meta.paths, 모형 모양에서 계산함)로 펼친다
      const PATHS = (info && info.paths) || {};
      const expand = (w) => (typeof w === 'string' && w.startsWith('path:'))
        ? (PATHS[w.slice(5).trim()] || (console.warn('없는 길: ' + w + ' (있는 길: ' + Object.keys(PATHS).join(', ') + ')'), []))
        : [w];
      points = (typeof points === 'string' ? [points] : points).flatMap(expand);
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

  // The renderer discards intersections on the negative side of the clip plane.
  function renderedSurface(hit) {
    return hit.object.material.clippingPlanes?.every(plane => plane.distanceToPoint(hit.point) >= -sizeAll * 1e-7) ?? true;
  }

  // Filled sections are stencil masks, not full rectangular pick targets.
  // Cast from the cut point through the retained half of the source mesh.
  const sectionRay = new THREE.Raycaster();
  const sectionMaterial = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  function containsCutPoint(mesh, point, normal) {
    const epsilon = sizeAll * 1e-7;
    sectionRay.set(point, normal);
    sectionRay.near = epsilon;
    const material = mesh.material;
    let intersections;
    try {
      mesh.material = sectionMaterial;
      intersections = sectionRay.intersectObject(mesh, false);
    } finally {
      mesh.material = material;
    }
    let crossings = 0, previous = -Infinity;
    for (const hit of intersections) {
      if (hit.distance - previous <= epsilon) continue;
      previous = hit.distance;
      crossings++;
    }
    return crossings % 2 === 1;
  }

  // 누르기: 감췄거나 비치게 한 부위는 지나쳐 안쪽을 고른다.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const pickable = meshes.filter((m) => m.visible && !m.userData._ghost);
    let hit = ray.intersectObjects(pickable, false).find(renderedSurface);
    if (clipState?.fill) {
      const plane = clipState.plane;
      const point = ray.ray.intersectPlane(plane, new THREE.Vector3());
      if (point && (!hit || ray.ray.origin.distanceTo(point) <= hit.distance)) {
        // The stencil draws in this order; the last matching layer is on top.
        const cap = [...capRoot.children].reverse().find(({ userData: { source } }) =>
          pickable.includes(source) && containsCutPoint(source, point, plane.normal));
        if (cap) hit = { object: cap.userData.source };
      }
    }
    let o = hit && hit.object, p = null;
    while (o && !(p = partOfNode.get(o))) o = o.parent;
    const x = hit && hit.object.userData;
    if (onPick) onPick(p
      ? { key: p.key, name_ko: p.name_ko, name_en: p.name_en, group: p.group, label_ko: (hit.object.parent?.userData?.label_ko) || x.label_ko || p.name_ko }
      : null);
  });

  // 그늘(ambient occlusion): 부위가 겹친 틈·근육 사이 골이 어두워져 층이 입체로 읽힌다. v.setAO(true) 또는 mount 의 ao
  let composer = null, aoPass = null;
  api.setAO = async (on = true) => {
    if (!on) { composer = null; return api; }
    const base = 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/';
    const [{ EffectComposer }, { RenderPass }, { GTAOPass }, { OutputPass }] = await Promise.all(
      ['EffectComposer.js', 'RenderPass.js', 'GTAOPass.js', 'OutputPass.js'].map((f) => import(base + f + '/+esm')));
    const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight), pr = r.getPixelRatio();
    const rt = new THREE.WebGLRenderTarget(w * pr, h * pr, { type: THREE.HalfFloatType, stencilBuffer: true, samples: 4 });
    composer = new EffectComposer(r, rt);
    composer.addPass(new RenderPass(scene, cam));
    aoPass = new GTAOPass(scene, cam, w, h);
    aoPass.updateGtaoMaterial({ radius: sizeAll * 0.025, distanceExponent: 1.5, thickness: sizeAll * 0.01, scale: 1.2, samples: 16 });
    aoPass.blendIntensity = 1.0;
    composer.addPass(aoPass);
    composer.addPass(new OutputPass());
    size();
    return api;
  };
  function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (composer) composer.setSize(w, h); }
  const ro = new ResizeObserver(() => { size(); if (initialView && !viewMoved) frameInitialView(); });
  // Only a single model's explicit opt-in changes its initial screen. Composite
  // mounts keep their shared body coordinates and the existing whole-scene view.
  let viewMoved = false;
  function frameInitialView() {
    api.focus(initialView.target ?? 'all', { ...initialView, duration: 0 });
  }
  if (initialView) {
    for (const [m] of loaded) for (const p of m?.parts || []) {
      if (p.color) api.setColor(p.name_ko || p.name_en, p.color, { opacity: p.display_alpha });
    }
    if (initialView.ghost) api.ghost(initialView.ghost, initialView.ghostOpacity ?? 0.15);
    if (initialView.hide) api.hide(initialView.hide);
    if (initialView.clip) api.clip(initialView.clip);
    ctl.addEventListener('start', () => { viewMoved = true; });
  }
  ro.observe(el); size();
  if (initialView) frameInitialView();
  const v3 = new THREE.Vector3();
  (function loop(now) {
    const tnow = now ?? performance.now(), dt = Math.max(0, Math.min(100, tnow - last)); last = tnow;
    if (anim) anim(tnow);
    for (const fn of frameFns) { try { fn(dt, tnow); } catch (e) { console.error(e); } }
    ctl.update(); if (composer) composer.render(); else r.render(scene, cam);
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
  if (ao) await api.setAO(true);
  return api;
}
