// phedy 재료 부품: 분자 보기 (molecule-viewer v1, 2026-12-09)
// 3D 모형 보기 부품(model-viewer v7)을 그대로 불러 쓰고(복사하지 않음), 분자에 필요한 손잡이 셋을 더한다.
//   1) 보기 바꾸기: 띠(cartoon) / 막대공(ballstick) / 겉면(surface). 작은 분자는 막대공 / 막대(stick) / 공간 채움(spacefill)
//   2) 색 바꾸기: 사슬(chain) / 원소(element, CPK) / 이차구조(ss) / 소수성(hydrophobicity) [/ 분자 무리(molecule)]
//      모형(glb) 메시마다 담긴 원자 구간 표(atom_runs)와 원자·잔기 표(scene extras.mol)로 꼭짓점 색을 칠한다.
//      looks.js 의 조직 색은 쓰지 않는다(보기 부품 look 은 늘 'schematic').
//   3) 자리 강조: 리간드·결합 주머니 잔기·헴·활성 자리(meta 의 sites)를 막대공으로 꺼내 색칠·이름표·시점 이동
// three.js 는 model-viewer 가 받은 것(jsDelivr npm three@0.160.0)을 v.three 로 같이 쓴다. 다른 의존 없음.
//
// 쓰는 법:
//   import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
//   const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/insulin/v1/';
//   const v = await mount(el, { model: M + 'insulin.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain', onPickAtom: (a) => {} });
//   모형·meta 는 fetch 하지 않고 model-viewer 처럼 스크립트 모듈로 import 한다(.glb·meta.json 주소를 주면 model-viewer 가 fetch 로 읽음: 로컬 시험용).
//   v.setRep('surface', { opacity: 0.5, withCartoon: true })   // 띠 | 막대공 | 겉면 (한국어 이름도 됨)
//   v.setColor('ss')                                           // 사슬 | 원소 | 이차구조 | 소수성 | 분자
//   v.showSite('헴 주머니(α1)', { dim: true, labels: true, focus: true, from: [0,0,1], color })
//   v.clearSite();  v.sites  // [{ key, name_ko }]
//   v.legend()                                                 // 지금 색의 범례 [{ label, color }] (화면 범례를 그릴 때)
//   v.residueInfo(atomIndex)                                   // { chain, chain_ko, resn, seq, element, kind }
//   model-viewer 손잡이(ghost·highlight·isolate·hide·show·focus·label·clip·flow·pulse·onFrame·clock)는 그대로 쓴다.
//   부위 이름: 사슬('α1 사슬'), 리간드('헴(α1)'), 자리('헴 주머니(α1)'), 무리('group:chain'·'group:ligand'·'group:site'·'group:heme'·'group:glycan')
import { mount as mountModel, clock } from '../../model-viewer/v7/viewer.js';
export { clock };

const REP_ALIAS = { cartoon: 'cartoon', ribbon: 'cartoon', '띠': 'cartoon', '리본': 'cartoon', '만화': 'cartoon',
  ballstick: 'ballstick', 'ball-and-stick': 'ballstick', 'ball_and_stick': 'ballstick', '막대공': 'ballstick', '공막대': 'ballstick',
  surface: 'surface', '겉면': 'surface', '표면': 'surface', '분자 표면': 'surface',
  stick: 'stick', licorice: 'stick', '막대': 'stick', spacefill: 'spacefill', cpk: 'spacefill', '공간 채움': 'spacefill', '공간채움': 'spacefill' };
const COLOR_ALIAS = { chain: 'chain', '사슬': 'chain', element: 'element', cpk: 'element', '원소': 'element', ss: 'ss', secondary: 'ss',
  '이차구조': 'ss', '이차 구조': 'ss', hydrophobicity: 'hydrophobicity', hydrophobic: 'hydrophobicity', '소수성': 'hydrophobicity', molecule: 'molecule', '분자': 'molecule' };
const CPK = { H: '#ffffff', C: '#909090', N: '#3050f8', O: '#ff0d0d', S: '#e6c832', P: '#ff8000', FE: '#e06633', ZN: '#7d80b0', CL: '#1ff01f',
  BR: '#a62929', CA: '#3dff00', NA: '#ab5cf2', MG: '#8aff00', K: '#8f40d4', SE: '#ffa100', F: '#90e050', I: '#940094', CU: '#c88033', MN: '#9c7ac7' };
const EL_KO = { H: '수소', C: '탄소', N: '질소', O: '산소', S: '황', P: '인', FE: '철', ZN: '아연', CL: '염소', BR: '브로민', CA: '칼슘', NA: '나트륨', MG: '마그네슘', K: '칼륨', F: '플루오린', I: '아이오딘' };
const SS_COL = { H: '#d6336c', E: '#f2b705', C: '#bdbdbd' };
const BASE_COL = { A: '#e04848', T: '#3a6fd8', U: '#3a6fd8', G: '#3aa655', C: '#f0c020' };
const HYD_POS = '#e07020', HYD_NEG = '#2f6fc0', HYD_MID = '#f2f2f2';
const DIM = '#dcdcdc';
const low = (s) => String(s ?? '').trim().toLowerCase();

export async function mount(el, opts = {}) {
  const { rep = null, color = null, onPickAtom = null, ...rest } = opts;
  const v = await mountModel(el, { ...rest, look: 'schematic' });
  const THREE = v.three;
  const C = (h) => new THREE.Color(h);

  // ---- 표 읽기: 모형(장면)마다 scene extras.mol
  const tables = [];
  const meshes = [];
  for (const root of v.scene.children) {
    const mol = root.userData && root.userData.mol;
    if (!mol) continue;
    const T = decode(mol);
    tables.push(T);
    root.traverse((o) => {
      if (!o.isMesh || !o.userData.atom_runs) return;
      o.userData._T = T;
      const runs = o.userData.atom_runs, n = o.geometry.attributes.position.count;
      const va = new Int32Array(n);
      for (let k = 0, p = 0; k < runs.length; k += 2) { va.fill(runs[k], p, p + runs[k + 1]); p += runs[k + 1]; }
      o.userData._va = va;
      // 꼭짓점 색을 쓰도록: 재질 색은 흰색(곱해지므로), 보기 부품이 기억한 처음 색도 흰색으로
      o.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      o.material.vertexColors = true; o.material.color.set('#ffffff'); o.material.needsUpdate = true;
      if (o.userData._base) o.userData._base.color = new THREE.Color('#ffffff');
      meshes.push(o);
    });
  }
  if (!tables.length) throw new Error('분자 표(scene extras.mol)가 없는 모형이에요. molecule-viewer 는 mol_build.py 로 만든 glb 만 읽어요.');
  const T0 = tables[0];
  const small = T0.kind === 'small';
  const metaSites = ((v.meta && v.meta.sites) || []);

  // ---- 상태
  const st = { rep: null, color: null, site: null, dim: false, surfaceOpacity: 1, withCartoon: false, siteColor: null };

  function decode(mol) {
    const nA = mol.atom_el.length;
    const el = new Array(nA);
    for (let i = 0; i < nA; i++) el[i] = mol.elements[parseInt(mol.atom_el[i], 36)];
    const R = mol.residues, nR = R.first_atom.length;
    const atomRes = new Int32Array(nA);
    for (let r = 0; r < nR; r++) atomRes.fill(r, R.first_atom[r], r + 1 < nR ? R.first_atom[r + 1] : nA);
    const siteMask = {};
    for (const s of mol.sites || []) {
      const m = new Uint8Array(nA);
      for (const [a, b] of s.atoms) m.fill(1, a, b);
      siteMask[s.key] = m;
    }
    return { mol, kind: mol.kind, nA, el, atomRes, R, siteMask, cache: {} };
  }

  function gradient(t) {   // -1 친수 .. +1 소수
    const c = C(HYD_MID);
    return t >= 0 ? c.lerp(C(HYD_POS), Math.min(1, t)) : c.lerp(C(HYD_NEG), Math.min(1, -t));
  }
  function ligandColor(T, r, e) {
    if (e !== 'C') return C(CPK[e] || '#ff69b4');
    const kind = T.R.kind[r];
    if (kind === 'g') return C('#e0a030');
    return C((T.mol.ligand_colors || {})[T.R.name[r]] || '#3fae5a');
  }
  function atomColors(T, mode) {
    if (T.cache[mode]) return T.cache[mode];
    const out = new Float32Array(T.nA * 3);
    const chains = T.mol.chains;
    for (let i = 0; i < T.nA; i++) {
      const e = T.el[i], r = T.atomRes[i], kind = T.R.kind[r];
      let c;
      const het = kind === 'l' || kind === 'g' || kind === 'i';
      if (mode === 'element') c = C(CPK[e] || '#ff69b4');
      else if (het) c = mode === 'hydrophobicity' ? C(e === 'C' ? '#b0b0b0' : (CPK[e] || '#b0b0b0')).lerp(C('#d0d0d0'), 0.4) : ligandColor(T, r, e);
      else if (kind === 's') {   // 작은 분자
        if (mode === 'hydrophobicity') c = gradient((T.mol.atom_hyd[i] || 0) / 0.6);
        else if (mode === 'molecule') c = e === 'C' || e === 'H' ? C((T.mol.mol_colors || [])[r] || '#909090') : C(CPK[e] || '#ff69b4');
        else c = C(CPK[e] || '#ff69b4');
      } else if (mode === 'ss') {
        if (kind === 'n') { const b = String(T.R.name[r]).replace(/^D/, ''); c = (e === 'P' || e === 'O') ? C(SS_COL.C) : C(BASE_COL[b] || SS_COL.C); }
        else c = C(SS_COL[T.R.ss[r]] || SS_COL.C);
      } else if (mode === 'hydrophobicity') {
        const h = T.R.hyd[r];
        c = h == null ? C('#c8c8c8') : gradient(h / 4.5);
      } else c = C(chains[T.R.chain[r]].color);   // chain
      out[3 * i] = c.r; out[3 * i + 1] = c.g; out[3 * i + 2] = c.b;
    }
    return (T.cache[mode] = out);
  }

  function paint() {
    const mode = st.color;
    const dimC = C(DIM), tmp = new THREE.Color();
    for (const m of meshes) {
      const T = m.userData._T, va = m.userData._va, col = m.geometry.attributes.color.array;
      const ac = atomColors(T, mode);
      const mask = st.site ? T.siteMask[st.site.key] : null;
      const sc = st.site ? C(st.siteColor || st.site.color || '#ffb020') : null;
      const isSiteMesh = m.userData.rep === 'site';
      const isLig = m.userData.rep === 'ligand';
      for (let k = 0; k < va.length; k++) {
        const a = va[k];
        let r = ac[3 * a], g = ac[3 * a + 1], b = ac[3 * a + 2];
        if (mask) {
          if (mask[a]) {
            // 자리 원자: 막대공(자리·리간드)은 원소 색에 탄소만 자리 색, 띠·겉면은 자리 색
            if (isSiteMesh || isLig || m.userData.rep === 'ballstick' || m.userData.rep === 'stick' || m.userData.rep === 'spacefill') {
              if (T.el[a] === 'C' && !isLig) { r = sc.r; g = sc.g; b = sc.b; }
              else if (isLig && T.el[a] === 'C') { /* 리간드 탄소는 제 색 */ }
              else if (!isLig) { const e = C(CPK[T.el[a]] || '#ff69b4'); r = e.r; g = e.g; b = e.b; }
            } else { r = sc.r; g = sc.g; b = sc.b; }
          } else if (st.dim && !isLig) {
            tmp.setRGB(r, g, b).lerp(dimC, 0.72); r = tmp.r; g = tmp.g; b = tmp.b;
          }
        }
        col[3 * k] = r; col[3 * k + 1] = g; col[3 * k + 2] = b;
      }
      m.geometry.attributes.color.needsUpdate = true;
    }
  }

  // ---- 보이기: 보기(rep)·자리·사용자 감추기를 함께
  function setOpacity(m, op) {
    m.material.opacity = op; m.material.transparent = op < 1; m.material.depthWrite = op >= 1; m.material.needsUpdate = true;
    if (m.userData._base) { m.userData._base.opacity = op; m.userData._base.transparent = op < 1; m.userData._base.depthWrite = op >= 1; }
  }
  function inRep(m) {
    const r = m.userData.rep, cur = st.rep;
    if (r === 'ligand') return cur !== 'spacefill' || true;
    if (r === 'site') return !!(st.site && m.userData.site === st.site.key) && cur !== 'ballstick';
    if (r === cur) return true;
    if (r === 'cartoon' && cur === 'ballstick' && T0.mol.partial_ballstick) return true;
    if (r === 'cartoon' && cur === 'surface' && st.withCartoon) return true;
    return false;
  }
  function applyVis() {
    for (const m of meshes) {
      m.visible = inRep(m) && !m.userData._userHidden;
      const r = m.userData.rep;
      if (m.userData._ghost) continue;   // 보기 부품 ghost 가 건 투명은 그대로
      if (r === 'cartoon') setOpacity(m, st.rep === 'ballstick' && T0.mol.partial_ballstick ? 0.28 : 1);
      if (r === 'surface') setOpacity(m, st.surfaceOpacity);
    }
  }

  function normRep(x) {
    let r = REP_ALIAS[low(x)] || REP_ALIAS[x];
    if (!r) throw new Error('없는 보기: ' + x + ' (띠·막대공·겉면 / cartoon·ballstick·surface)');
    if (small) { if (r === 'cartoon') r = 'stick'; if (r === 'surface') r = 'spacefill'; }
    else { if (r === 'stick') r = 'ballstick'; if (r === 'spacefill') r = 'surface'; }
    return r;
  }
  function findSite(q) {
    if (q && typeof q === 'object') return q;
    const s = low(q);
    const all = T0.mol.sites || [];
    const alias = (k) => (metaSites.find((x) => x.key === k) || {}).aliases_ko || [];
    return all.find((x) => low(x.key) === s || low(x.name_ko) === s || alias(x.key).some((a) => low(a) === s))
      || all.find((x) => low(x.name_ko).includes(s) || alias(x.key).some((a) => low(a).includes(s))) || null;
  }

  // ---- 자리 이름표(잔기마다)
  const layer = document.createElement('div');
  layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;font:600 12px/1.2 system-ui,sans-serif';
  el.appendChild(layer);
  let tags = [];
  const v3 = new THREE.Vector3();
  function clearTags() { tags.forEach((t) => t.div.remove()); tags = []; }
  function makeTags(site) {
    clearTags();
    for (const [x, y, z, text] of site.labels || []) {
      if (!text) continue;
      const d = document.createElement('div');
      d.textContent = text;
      d.style.cssText = 'position:absolute;transform:translate(-50%,-130%);padding:2px 6px;border-radius:5px;background:rgba(15,17,22,.78);color:#fff;white-space:nowrap';
      layer.appendChild(d); tags.push({ div: d, p: new THREE.Vector3(x, y, z) });
    }
  }
  v.onFrame(() => {
    if (!tags.length) return;
    const w = el.clientWidth, h = el.clientHeight;
    const root = v.scene.children[0];
    for (const t of tags) {
      v3.copy(t.p); if (root) v3.applyMatrix4(root.matrixWorld); v3.project(v.camera);
      t.div.style.display = v3.z < 1 ? '' : 'none';
      t.div.style.left = `${(v3.x * 0.5 + 0.5) * w}px`; t.div.style.top = `${(-v3.y * 0.5 + 0.5) * h}px`;
    }
  });

  // ---- 시점 옮기기(점 묶음으로)
  let anim = null;
  v.onFrame((dt, now) => { if (anim) anim(now); });
  const sizeAll = new THREE.Box3().setFromObject(v.scene).getSize(new THREE.Vector3()).length();
  function focusPoints(pts, { from = null, distance = 1.8, duration = 600, minSize = null } = {}) {
    if (!pts.length) return;
    const box = new THREE.Box3();
    for (const p of pts) box.expandByPoint(p);
    const c = box.getCenter(new THREE.Vector3());
    // 너무 가까이 가지 않게: 자리가 작아도 둘레 약 2 nm(단백질) 는 보이게, 작은 분자는 분자 크기만큼.
    const s = Math.max(box.getSize(new THREE.Vector3()).length(), minSize ?? Math.min(2.0, sizeAll * 0.9));
    const dir = from ? new THREE.Vector3(...from).normalize() : v.camera.position.clone().sub(v.controls.target).normalize();
    const p0 = v.camera.position.clone(), t0p = v.controls.target.clone(), p1 = c.clone().add(dir.multiplyScalar(s * distance));
    // 보기 부품의 focus 가 같은 장면에서 시점을 옮기는 중이어도 이쪽이 뒤에 돌아 이긴다(끝난 뒤 몇 장면 더 붙잡음)
    const t0 = performance.now();
    let hold = 3;
    anim = (now) => {
      const k = duration > 0 ? Math.min(1, Math.max(0, now - t0) / duration) : 1, e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      v.camera.position.lerpVectors(p0, p1, e); v.controls.target.lerpVectors(t0p, c, e);
      if (k >= 1 && --hold <= 0) anim = null;
    };
  }

  // ---- 원자 고르기(누른 곳의 잔기)
  if (onPickAtom) {
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    let down = null;
    const cv = v.renderer.domElement;
    cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
    cv.addEventListener('pointerup', (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
      const b = cv.getBoundingClientRect();
      ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, v.camera);
      const hit = ray.intersectObjects(meshes.filter((m) => m.visible && !(m.material.transparent && m.material.opacity < 0.5)), false)[0];
      if (!hit) { onPickAtom(null); return; }
      const a = hit.object.userData._va[hit.face.a];
      onPickAtom(api.residueInfo(a, hit.object.userData._T));
    });
  }

  // ---- 바깥 손잡이: model-viewer 손잡이를 감싸 사슬로 이어 쓰게(반환값이 v 이면 이 api 로)
  const api = {};
  for (const [k, fn] of Object.entries(v)) {
    if (typeof fn === 'function') api[k] = (...a) => { const r = fn(...a); return r === v ? api : r; };
    else api[k] = fn;
  }
  Object.defineProperty(api, 'meta', { get: () => v.meta });
  // 감추기·보이기·그것만 보기는 보기(rep)와 겹치게: 사용자가 감춘 것만 따로 기억한다
  api.hide = (q) => { meshes.forEach((m) => { m.visible = true; }); v.hide(q); meshes.forEach((m) => { if (!m.visible) m.userData._userHidden = true; }); applyVis(); return api; };
  api.show = (q) => { meshes.forEach((m) => { m.visible = false; }); v.show(q); meshes.forEach((m) => { if (m.visible) m.userData._userHidden = false; }); applyVis(); return api; };
  api.isolate = (q) => { v.isolate(q); meshes.forEach((m) => { m.userData._userHidden = !m.visible; }); applyVis(); return api; };
  api.reset = () => { v.reset(); meshes.forEach((m) => { m.userData._userHidden = false; m.material.color.set('#ffffff'); }); st.site = null; st.dim = false; clearTags(); applyVis(); paint(); return api; };
  api.unghost = (q) => { v.unghost(q); applyVis(); return api; };

  api.reps = small ? ['ballstick', 'stick', 'spacefill'] : ['cartoon', 'ballstick', 'surface'];
  api.colors = T0.mol.colorings.slice();
  api.sites = (T0.mol.sites || []).map((s) => ({ key: s.key, name_ko: s.name_ko }));
  api.mol = { kind: T0.kind, chains: T0.mol.chains, atoms: T0.nA, residues: T0.R.first_atom.length, partialBallstick: !!T0.mol.partial_ballstick };
  api.setRep = (r, { opacity = null, withCartoon = false } = {}) => {
    st.rep = normRep(r);
    st.withCartoon = !!withCartoon && st.rep === 'surface';
    st.surfaceOpacity = opacity == null ? (st.withCartoon ? 0.45 : 1) : opacity;
    applyVis(); return api;
  };
  api.setColor = (c) => {
    const m = COLOR_ALIAS[low(c)] || COLOR_ALIAS[c];
    if (!m) throw new Error('없는 색: ' + c + ' (사슬·원소·이차구조·소수성 / chain·element·ss·hydrophobicity)');
    st.color = (small && (m === 'chain' || m === 'ss')) ? 'element' : m;
    paint(); return api;
  };
  api.showSite = (q, { color = null, dim = true, labels = true, focus = true, from = null, distance = 1.8, duration = 600 } = {}) => {
    const s = findSite(q);
    if (!s) { console.warn('없는 자리: ' + q + ' (있는 자리: ' + api.sites.map((x) => x.name_ko).join(', ') + ')'); return api; }
    st.site = s; st.dim = dim; st.siteColor = color;
    applyVis(); paint();
    if (labels) makeTags(s); else clearTags();
    if (focus) {
      const root = v.scene.children[0];
      const pts = (s.labels || []).map(([x, y, z]) => new THREE.Vector3(x, y, z).applyMatrix4(root.matrixWorld));
      // 겉면 보기에서는 자리가 겉면 속에 묻혀 있을 수 있어 카메라가 겉면 안으로 들어가지 않게 멀리서 본다.
      focusPoints(pts, { from, distance, duration, minSize: !small && st.rep === 'surface' ? sizeAll * 0.75 : null });
    }
    return api;
  };
  api.clearSite = () => { st.site = null; st.dim = false; clearTags(); applyVis(); paint(); return api; };
  api.focusSite = (q, o = {}) => api.showSite(q, { dim: false, labels: false, ...o });
  api.residueInfo = (a, T = T0) => {
    const r = T.atomRes[a], R = T.R, ch = T.mol.chains[R.chain[r]];
    const kind = { p: 'protein', n: 'nucleic', l: 'ligand', i: 'ion', g: 'glycan', s: 'small' }[R.kind[r]];
    return { atom: a, element: T.el[a], element_ko: EL_KO[T.el[a]] || T.el[a], resn: R.name[r], seq: R.seq[r], kind,
      chain: ch && ch.id, chain_ko: kind === 'small' ? R.name[r] : (ch && ch.name_ko), ss: { H: '알파 나선', E: '베타 병풍', C: '고리' }[R.ss[r]] || null };
  };
  api.legend = () => {
    const m = st.color, mol = T0.mol;
    if (m === 'element') {
      const seen = [...new Set(T0.el)];
      return seen.map((e) => ({ label: EL_KO[e] || e, color: CPK[e] || '#ff69b4' }));
    }
    if (m === 'ss') {
      const out = [{ label: '알파 나선', color: SS_COL.H }, { label: '베타 병풍', color: SS_COL.E }, { label: '고리', color: SS_COL.C }];
      if (T0.R.kind.includes('n')) out.push(...Object.entries({ A: '아데닌', T: '타이민', G: '구아닌', C: '사이토신' }).map(([k, l]) => ({ label: l, color: BASE_COL[k] })));
      return out;
    }
    if (m === 'hydrophobicity') return [{ label: small ? '기름을 좋아함(소수성)' : '소수성', color: HYD_POS }, { label: '중간', color: HYD_MID }, { label: small ? '물을 좋아함(친수성)' : '친수성', color: HYD_NEG }];
    if (m === 'molecule') return (v.meta && v.meta.parts || []).map((p, i) => ({ label: p.name_ko, color: (mol.mol_colors || [])[i] || '#909090' }));
    const out = mol.chains.map((c) => ({ label: c.name_ko, color: c.color }));
    for (const [k, c] of Object.entries(mol.ligand_colors || {})) {
      const lp = ((v.meta && v.meta.ligands) || []).find((x) => x.code === k);
      out.push({ label: (lp && lp.name_ko) || k, color: c });
    }
    return out;
  };

  // ---- 처음 상태
  api.setRep(rep || (v.meta && v.meta.representations && v.meta.representations[0]) || (small ? 'ballstick' : 'cartoon'));
  api.setColor(color || (small ? 'element' : 'chain'));
  return api;
}
