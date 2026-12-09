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
const EL_KO = { H: '수소', C: '탄소', N: '질소', O: '산소', S: '황', P: '인', FE: '철', ZN: '아연', CL: '염소', BR: '브로민', CA: '칼슘', NA: '나트륨', MG: '마그네슘', K: '칼륨', F: '플루오린', I: '아이오딘', SE: '셀레늄', CU: '구리', MN: '망가니즈', CO: '코발트', NI: '니켈', MO: '몰리브데넘', CD: '카드뮴', HG: '수은', LI: '리튬', AL: '알루미늄', SR: '스트론튬', BA: '바륨', W: '텅스텐', V: '바나듐', CR: '크로뮴', AG: '은', AU: '금', PT: '백금', PB: '납', CS: '세슘', RB: '루비듐' };
const METALS = new Set('LI NA K RB CS MG CA SR BA AL V CR MN FE CO NI CU ZN MO CD W HG AG AU PT PB'.split(' '));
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
    T.root = root; T.model = tables.length;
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
  const chainColors = new Map();

  function chainMatches(c, query) {
    const q = low(query);
    return low(c.id) === q || low(c.name_ko) === q || low(c.name_ko).replace(/\s*사슬$/, '') === q;
  }
  const chainColor = (c) => chainColors.get(c.id) || c.color;

  // 좌표 표가 없는 v1 GLB: atom_runs 의 원자 공을 우선 읽고, 나머지는 구간 상자 중심을 쓴다.
  // mol_build.py 는 공을 먼저 만들고 원자 번호로 stable 정렬한다. 공의 첫 6(oct)/12(ico)
  // 꼭짓점이 대칭이므로 결합 막대가 같은 구간에 붙어도 중심이 밀리지 않는다.
  v.scene.updateWorldMatrix(true, true);
  for (const T of tables) T.positions = new Array(T.nA);
  for (const m of meshes) {
    const T = m.userData._T, attr = m.geometry.attributes.position, runs = m.userData.atom_runs;
    const rep = m.userData.rep;
    const sphereRep = ['ballstick', 'ligand', 'site', 'stick', 'spacefill'].includes(rep);
    const oct = T.kind !== 'small' && (rep !== 'ligand' || m.userData.ligand === 'glycan');
    const count = oct ? 6 : 12;
    let start = 0;
    for (let k = 0; k < runs.length; k += 2) {
      const index = runs[k], end = start + runs[k + 1], box = new THREE.Box3();
      for (let i = start; i < end; i++) box.expandByPoint(new THREE.Vector3().fromBufferAttribute(attr, i));
      let point = box.getCenter(new THREE.Vector3()), source = 'bounds';
      if (sphereRep && end - start >= count) {
        const pts = Array.from({ length: count }, (_, i) => new THREE.Vector3().fromBufferAttribute(attr, start + i));
        const center = pts.reduce((c, p) => c.add(p), new THREE.Vector3()).multiplyScalar(1 / count);
        const radii = pts.map((p) => p.distanceTo(center)), r = radii[0];
        // 메시 분할로 공 중간부터 시작한 구간을 정확한 중심으로 오인하지 않는다.
        // 원통 고리도 등거리일 수 있으므로 원본 공의 반대편 꼭짓점 짝과 입체 부피도 검사한다.
        const eps = Math.max(1e-6, r * 1e-3);
        const pairs = oct ? [[0, 1], [2, 3], [4, 5]] : [[0, 3], [1, 2], [4, 7], [5, 6], [8, 11], [9, 10]];
        const [a, b, c] = [0, 2, 4].map((i) => pts[i].clone().sub(center));
        const volume = Math.abs(a.x * (b.y * c.z - b.z * c.y) - a.y * (b.x * c.z - b.z * c.x) + a.z * (b.x * c.y - b.y * c.x));
        if (r > 0 && volume > r ** 3 * 0.1 && radii.every((x) => Math.abs(x - r) < eps)
          && pairs.every(([i, j]) => pts[i].clone().add(pts[j]).multiplyScalar(0.5).distanceTo(center) < eps)) {
          point = center; source = 'sphere';
        }
      }
      const rank = source === 'sphere' ? 0 : sphereRep ? 1 : rep === 'cartoon' ? 2 : 3;
      const old = T.positions[index];
      if (!old || rank < old.rank) T.positions[index] = { point, node: m, source, rank };
      start = end;
    }
  }

  function atomRecord(T, index) {
    if (!T || !Number.isInteger(index) || index < 0 || index >= T.nA) return null;
    const p = T.positions[index]; if (!p) return null;
    p.node.updateWorldMatrix(true, false);
    const r = T.atomRes[index], ch = T.mol.chains[T.R.chain[r]], element = T.el[index];
    return { index, element, element_ko: EL_KO[element] || element, chain: ch && ch.id,
      resn: T.R.name[r], seq: T.R.seq[r], position: p.point.clone().applyMatrix4(p.node.matrixWorld).toArray(),
      model: T.model, positionSource: p.source };
  }

  // 금속은 실제로 좌표를 찾은 원자만 자리로 만든다. 기존 주머니와 구별되는 한 원자 자리다.
  for (const T of tables) {
    for (let i = 0; i < T.nA; i++) {
      if (!METALS.has(T.el[i]) || !T.positions[i]) continue;
      const r = T.atomRes[i], ch = T.mol.chains[T.R.chain[r]], resn = T.R.name[r];
      const ligand = ((v.meta && v.meta.ligands) || []).find((l) => l.code === resn);
      const name_ko = `${EL_KO[T.el[i]] || T.el[i]} 자리(${ligand?.name_ko || resn} ${ch?.id || ''} ${T.R.seq[r]})`;
      const key = `metal_${T.model}_${i}`;
      const local = T.positions[i].point.clone().applyMatrix4(T.positions[i].node.matrixWorld).applyMatrix4(T.root.matrixWorld.clone().invert());
      const site = { key, name_ko, atoms: [[i, i + 1]], labels: [[...local.toArray(), name_ko]], color: CPK[T.el[i]] || '#ffb020',
        nodes: [], _metal: true, _atom: i, _T: T };
      T.extraSites.push(site);
      const mask = new Uint8Array(T.nA); mask[i] = 1; T.siteMask[key] = mask;
    }
  }
  const allSites = tables.flatMap((T) => [...(T.mol.sites || []), ...T.extraSites]);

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
    return { mol, kind: mol.kind, nA, el, atomRes, R, siteMask, cache: {}, extraSites: [] };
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
      } else c = C(chainColor(chains[T.R.chain[r]]));   // chain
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
    const all = allSites;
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
  function clearTags() { tags = tags.filter((t) => { if (t.mark) return true; t.div.remove(); return false; }); }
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
    for (const t of tags) {
      const root = t.root || v.scene.children[0];
      root?.updateWorldMatrix(true, false);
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
  api.reset = () => { v.reset(); meshes.forEach((m) => { m.userData._userHidden = false; m.material.color.set('#ffffff'); }); removeMarks(new Set(siteMarks)); st.site = null; st.dim = false; clearTags(); applyVis(); paint(); return api; };
  api.unghost = (q) => { v.unghost(q); applyVis(); return api; };

  api.reps = small ? ['ballstick', 'stick', 'spacefill'] : ['cartoon', 'ballstick', 'surface'];
  api.colors = T0.mol.colorings.slice();
  api.sites = allSites.map((s) => ({ key: s.key, name_ko: s.name_ko }));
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
  api.setChainColors = (palette) => {
    if (!palette || typeof palette !== 'object' || Array.isArray(palette)) throw new TypeError('사슬 색은 { 사슬: 색 } 객체여야 합니다.');
    const updates = [];
    for (const [query, color] of Object.entries(palette)) {
      const found = tables.flatMap((T) => T.mol.chains.filter((c) => chainMatches(c, query)));
      if (!found.length) throw new Error('없는 사슬: ' + query);
      const hex = '#' + C(color).getHexString();
      found.forEach((c) => updates.push([c.id, hex]));
    }
    updates.forEach(([id, color]) => chainColors.set(id, color));
    tables.forEach((T) => { delete T.cache.chain; });
    if (st.color === 'chain') paint();
    return api;
  };
  api.atoms = ({ element, chain, residue, ligand } = {}) => {
    const matches = (q, test) => q == null || (Array.isArray(q) ? q : [q]).some(test);
    const out = [];
    for (const T of tables) for (let i = 0; i < T.nA; i++) {
      const r = T.atomRes[i], R = T.R, ch = T.mol.chains[R.chain[r]];
      const isLigand = ['l', 'g', 'i'].includes(R.kind[r]);
      if (!matches(element, (x) => low(x) === low(T.el[i]) || low(x) === low(EL_KO[T.el[i]]))) continue;
      if (!matches(chain, (x) => ch && chainMatches(ch, x))) continue;
      if (!matches(residue, (x) => typeof x === 'number' ? R.seq[r] === x
        : typeof x === 'object' && x ? (x.resn == null || low(x.resn) === low(R.name[r])) && (x.seq == null || x.seq === R.seq[r])
        : [R.name[r], String(R.seq[r]), `${R.name[r]}${R.seq[r]}`, `${ch?.id}:${R.seq[r]}`].some((s) => low(s) === low(x)))) continue;
      if (typeof ligand === 'boolean' ? isLigand !== ligand : !matches(ligand, (x) => isLigand &&
        (low(x) === low(R.name[r]) || ((v.meta && v.meta.ligands) || []).some((l) => l.code === R.name[r] && low(l.name_ko) === low(x))))) continue;
      const a = atomRecord(T, i); if (a) out.push(a);
    }
    return out;
  };
  const marks = [], siteMarks = new Set();
  function removeMarks(remove) {
    tags = tags.filter((t) => { if (!remove.has(t.mark)) return true; t.div.remove(); return false; });
    for (let i = marks.length - 1; i >= 0; i--) if (remove.has(marks[i])) {
      const m = marks.splice(i, 1)[0]; m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); siteMarks.delete(m);
    }
  }
  api.markAtoms = (list, { color = '#ffb020', radius = 0.065, label = null } = {}) => {
    if (!Number.isFinite(radius) || radius <= 0) throw new RangeError('radius 는 양수여야 합니다.');
    const resolved = list.map((a) => typeof a === 'number' ? atomRecord(T0, a)
      : a && atomRecord(tables[a.model ?? 0], a.index)).filter(Boolean);
    for (const a of resolved) {
      const geo = new THREE.SphereGeometry(radius, 16, 12), mat = new THREE.MeshBasicMaterial({ color, depthTest: false });
      const ball = new THREE.Mesh(geo, mat); ball.renderOrder = 20;
      v.scene.add(ball); v.scene.updateWorldMatrix(true, false);
      ball.position.copy(v.scene.worldToLocal(new THREE.Vector3(...a.position)));
      marks.push(ball);
      if (label) {
        const d = document.createElement('div'); d.textContent = label === true ? `${a.element_ko} ${a.chain || ''}:${a.resn}${a.seq}` : String(label);
        d.style.cssText = 'position:absolute;transform:translate(-50%,-130%);padding:2px 6px;background:#222;color:white;white-space:nowrap';
        layer.appendChild(d); tags.push({ div: d, p: ball.position.clone(), root: v.scene, mark: ball });
      }
    }
    return api;
  };
  api.clearMarks = () => {
    removeMarks(new Set(marks));
    return api;
  };
  api.atomPositionCoverage = tables.map((T) => ({ model: T.model, total: T.nA, positioned: T.positions.filter(Boolean).length,
    sphere: T.positions.filter((p) => p?.source === 'sphere').length }));
  api.showSite = (q, { color = null, dim = true, labels = true, focus = true, from = null, distance = 1.8, duration = 600 } = {}) => {
    const s = findSite(q);
    if (!s) { console.warn('없는 자리: ' + q + ' (있는 자리: ' + api.sites.map((x) => x.name_ko).join(', ') + ')'); return api; }
    st.site = s; st.dim = dim; st.siteColor = color;
    removeMarks(new Set(siteMarks)); clearTags();
    if (s._metal) {
      const first = marks.length;
      api.markAtoms([atomRecord(s._T, s._atom)], { color: color || s.color, label: labels ? s.name_ko : null });
      marks.slice(first).forEach((m) => siteMarks.add(m));
    }
    applyVis(); paint();
    if (!s._metal) { if (labels) makeTags(s); else clearTags(); }
    if (focus) {
      const root = s._T?.root || v.scene.children[0];
      root.updateWorldMatrix(true, false);
      const pts = s._metal ? [new THREE.Vector3(...atomRecord(s._T, s._atom).position)]
        : (s.labels || []).map(([x, y, z]) => new THREE.Vector3(x, y, z).applyMatrix4(root.matrixWorld));
      // 겉면 보기에서는 자리가 겉면 속에 묻혀 있을 수 있어 카메라가 겉면 안으로 들어가지 않게 멀리서 본다.
      focusPoints(pts, { from, distance, duration, minSize: !small && st.rep === 'surface' ? sizeAll * 0.75 : null });
    }
    return api;
  };
  api.clearSite = () => { removeMarks(new Set(siteMarks)); st.site = null; st.dim = false; clearTags(); applyVis(); paint(); return api; };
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
    const out = mol.chains.map((c) => ({ label: c.name_ko, color: chainColor(c) }));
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
