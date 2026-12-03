// phedy 재료 부품: 3D 모형 보기 (v1)
// 쓰는 법: import { mount } from 'https://cdn.jsdelivr.net/gh/room821/phedy-materials@v1/parts/model-viewer/v1/viewer.js';
//          mount(document.getElementById('stage'), { model: '<glb 주소>', meta: '<meta.json 주소>', onPick: (part) => {} });
// three.js 는 esm.sh 에서 받는다(대화창 허용 CDN).
import * as THREE from 'https://esm.sh/three@0.160.0';
import { GLTFLoader } from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js';

export async function mount(el, { model, meta, onPick } = {}) {
  const info = meta ? await (await fetch(meta)).json() : null;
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
  const gltf = await new GLTFLoader().loadAsync(model);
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
  return { scene: gltf.scene, meta: info, credit: info && info.credit };
}
