// phedy 재료 부품: 3D 모형 보기 (v2, 2026-12-04)
// v1 과 다른 점: three.js 를 jsDelivr npm 에서 받고, 모형·meta 를 JS 모듈(.glb.js / meta.js)로도 받는다.
// Claude 게시형 아티팩트 페이지는 jsDelivr npm 스크립트만 열고 그 밖의 주소와 fetch 를 막는다(12-04 실측).
// 쓰는 법: import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/model-viewer/v2/viewer.js';
//          mount(element, { model: '<.glb.js 또는 .glb 주소>', meta: '<meta.js 또는 meta.json 주소>', onPick: (part) => {} });
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/+esm';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js/+esm';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js/+esm';

const isModule = (u) => /\.m?js(\?|#|$)/.test(String(u));

async function loadMeta(meta) {
  if (!meta) return null;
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

export async function mount(el, { model, meta, onPick } = {}) {
  const [info, gltf] = await Promise.all([loadMeta(meta), loadModel(model)]);
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
  el.appendChild(canvas);
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, 0.001, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(0.4, 0.6, 0.8); scene.add(sun);
  const ctl = new OrbitControls(cam, canvas); ctl.enableDamping = true;
  scene.add(gltf.scene);
  const box = new THREE.Box3().setFromObject(gltf.scene);
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()).length();
  ctl.target.copy(c); cam.position.set(c.x, c.y, c.z + s * 1.5); cam.near = s / 100; cam.far = s * 10; cam.updateProjectionMatrix();
  const ray = new THREE.Raycaster(), m = new THREE.Vector2();
  canvas.addEventListener('click', (e) => {
    const b = canvas.getBoundingClientRect();
    m.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(m, cam);
    const hit = ray.intersectObjects(scene.children, true)[0];
    let o = hit && hit.object;
    while (o && !o.userData.name_en) o = o.parent;
    if (o && onPick) onPick({ name_ko: o.userData.label_ko || o.userData.name_ko || null, name_en: o.userData.name_en, node: o.name });
  });
  function size() { const w = el.clientWidth, h = el.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(el); size();
  (function loop() { ctl.update(); r.render(scene, cam); requestAnimationFrame(loop); })();
  return { scene: gltf.scene, meta: info, credit: info && info.credit, three: THREE };
}
