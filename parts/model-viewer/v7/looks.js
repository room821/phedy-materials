// phedy 재료 부품: 보기(look) — 같은 모형을 세 가지로 그린다. 모형 쪽은 부위마다 조직 종류(kind·group)만 있으면 된다.
//   schematic 도식: 모형에 든 계통 색 그대로(구조 관계를 가르칠 때, 기본)
//   atlas     도판: 조직별 해부 도판 색, 부드러운 실내광(이름 익히기·국소해부)
//   realistic 사실: 근육결·힘줄 윤기·뼈 결·혈관 반사를 셰이더로(실물 알아보기·실습 전). 손으로 칠한 질감은 아님
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/+esm';
import { RoomEnvironment } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js/+esm';

// 노드 정보(kind·group·재질 이름)를 조직 종류로
export function tissueOf(o) {
  const u = { ...(o.parent?.userData || {}), ...(o.userData || {}) };
  const s = `${u.kind || ''} ${u.group || ''} ${o.material?.name || ''} ${u.name_en || ''}`.toLowerCase();
  const has = (re) => re.test(s);
  // 뇌: 무리(group)로 가른다. 뇌실(뇌척수액)·백색질·회색질 핵·겉질(이랑)
  const g = `${u.group || ''}`.toLowerCase();
  if (/ventricle|csf|aqueduct|central canal/.test(g) || has(/\bventricle\b|cerebral aqueduct|central canal of/) && !has(/heart|cardiac|atri|myocard/)) return 'csf';
  if (/white_matter|commissure|brainstem/.test(g)) return 'white';
  if (/thalamus|basal_ganglia|amygdala|hypothalamus|hippocampus|basal_forebrain|epithalamus|subthalamus|nucleus/.test(g)) return 'grey';
  if (/^gyrus|olfactory|cerebellum/.test(g)) return 'brain';
  // 눈알: 투명 매질·공막·포도막·망막(이름에 nerve·ligament 가 들어도 눈 조직으로)
  if (has(/\bcornea|\blens\b|vitreous|aqueous humo/) && !has(/zonule|suspensory|ligament/)) return 'clear';
  if (has(/sclera\b|\bsclera |corneo.?scleral|limbus/) && !has(/venous sinus|schlemm/)) return 'sclera';
  if (has(/choroid plexus|plexus choroid/)) return 'plexus';   // 맥락얼기: 눈 맥락막(choroid)과 다른 혈관 조직
  if (has(/\biris\b|choroid|ciliary (body|process|muscle)|optic choroid/)) return 'uvea';
  if (has(/retina|macula|fovea|optic (nerve head|disc)|ora serrata/)) return 'retina';
  if (has(/conjunctiva/)) return 'mucosa';
  // 림프 조직(림프절·편도): 피막은 피막 색, 혈관·림프관은 그대로, 나머지는 림프구 보라. 지방은 노랑
  if (has(/lymph node|lymphoid|paracortex|tonsil/) && !has(/vessel|lymphatic|arter|vein/)) return has(/capsule/) ? 'capsule' : has(/germinal/) ? 'germinal' : has(/follicle|nodule|mantle/) ? 'follicle' : has(/medulla/) ? 'lymphmed' : 'lymphoid';
  if (has(/adipose|\bfat\b/)) return 'fat';
  // 샘 세포(HE 색): 콜로이드 분홍, 벽세포 호산성, 주세포·샘꽈리세포 호염기성, 이자섬 옅음
  if (has(/colloid/)) return 'colloid';
  if (has(/islet/) && !has(/capillar|vessel|arter|vein/)) return 'islet';
  if (has(/parietal cell|oxyntic/)) return 'parietal';
  if (has(/zymogen/)) return 'zymogen';
  if (has(/chief cell|zymogenic|acinar cell|pancreatic acin/)) return 'chief';
  // 내분비: 부신 겉질 세 층·속질(콩팥 규칙보다 먼저: suprarenal 에 renal 이 들어서), 갑상샘·부갑상샘, 뇌하수체 뒤엽(신경 조직)
  if (has(/zona glomerulosa/)) return 'zglom';
  if (has(/zona fasciculata/)) return 'zfasc';
  if (has(/zona reticularis/)) return 'zret';
  if (has(/adrenal medulla|suprarenal medulla/)) return 'amed';
  if (has(/adrenal|suprarenal gland/) && !has(/vein|artery|vessel/)) return 'zfasc';
  if (has(/parathyroid/)) return 'parathy';
  if (has(/thyroid gland|lobe of thyroid|isthmus of thyroid/)) return 'thyroid';
  if (has(/neurohypophysis|posterior lobe of pituitary|pars nervosa|pituitary stalk|infundibulum \(/)) return 'white';
  // 콩팥 속 구조: 겉질(알갱이)·피라미드(유두로 모이는 줄무늬)·유두·피막·콩팥문(굴 지방). 콩팥 말이 함께 있을 때만
  const renal = has(/renal|kidney|nephron|medulla \(|kcortex|medulla$/);
  if (has(/renal pyramid/) || (has(/pyramid/) && renal)) return 'medulla';
  if (has(/renal papilla/) || (has(/papilla/) && renal)) return 'papilla';
  if (has(/kidney capsule|renal capsule/) || (has(/capsule/) && renal)) return 'capsule';
  if (has(/hilum of kidney/)) return 'fat';
  if (has(/cortex of kidney|renal cortex|renal column|kcortex/) || (has(/\bcolumn\b/) && renal)) return 'kcortex';
  if (has(/medulla\b/) && renal && !has(/oblongata|adrenal|suprarenal/)) return 'medulla';
  if (has(/calyx|renal pelvis|ureter/)) return 'mucosa';
  // 말이집·슈반세포: 흰빛. 세포핵·핵소체·니슬소체: 헤마톡실린 보라(척추 속질핵 pulposus 는 제외)
  if (has(/myelin|schwann/) && !has(/schwann cell nucle|nucleus of schwann/)) return 'white';
  if (has(/\bnucle(us|i|olus)\b|nissl|chromatin/) && !has(/pulposus|nucleus of solitary|nuclei of/) && !/brain|nucle/.test(g)) return 'nucleus';
  // 림프관·암죽관: 교과서 관례대로 옅은 연두(림프절·림프소절은 장기로)
  if (has(/lacteal|lymphatic|lymph vessel|lymph capillar|thoracic duct|cisterna chyli/) && !has(/node|follicle|nodule|endolymph|perilymph/)) return 'lymph';
  // 담관·담세관: 교과서 관례대로 초록빛 노랑
  if (has(/\bbile\b|biliary|hering/)) return 'bile';
  if (has(/corpus cavernosum|corpora cavernosa|corpus spongiosum|crus of (penis|clitoris)|bulb of (penis|vestibule)|\bglans\b|erectile/) && !has(/albuginea|urethra|fascia|arter|vein|nerve/)) return 'erectile';   // 발기 조직: 피가 찬 해면 조직
  if (has(/articular capsule|joint capsule|capsule of .*joint/) && !has(/bursa/)) return 'jcapsule';   // 관절주머니: 인대와 같은 섬유 조직이지만 도판에서 따로 보이게
  if (has(/peritoneal fold|lesser omentum/) && !has(/vessel|arter|vein|duct/)) return 'serosa';   // 복막 주름: 이름에 ligament 가 있어도 장막
  if (has(/tendon|aponeuros|intersection|ligament|fascia/)) return 'tendon';
  if (has(/enamel/)) return 'enamel';
  if (has(/dentin|cementum/)) return 'dentin';
  if (has(/pulp/)) return 'pulp';
  if (has(/paranasal|air space|sphenoethmoidal|(inferior|middle|superior|common) (nasal )?meatus|nasal meatus/) && !has(/acoustic|auditory|wall|bone|concha/)) return 'air';   // 코곁굴·콧길 공기: 옅은 파랑, 비치게
  if (has(/gingiva|mucosa/)) return 'mucosa';
  if (has(/cartilage|disk|disc/)) return 'cartilage';
  if (has(/serous pericard|pericardial cavity|pericardial space|peritoneum|peritoneal|mesentery|mesocolon|omentum|omental bursa|lesser sac/) && !has(/vessel|arter|vein|lymph/)) return 'serosa';   // 장막심장막·심장막안: 얇고 반들한 장막
  if (has(/spongy|cancellous|trabecul/) && !has(/carneae|septomarginal|cordis/)) return 'spongy';   // 심장 살기둥(trabeculae carneae)은 뼈가 아니다
  if (has(/\bbone\b|skeleton|vertebra|\brib\b|skull/)) return 'bone';
  if (has(/cartery|artery|aorta|arterial/)) return 'artery';
  if (has(/cvein|vein|vena|venous|sinus/)) return 'vein';
  if (has(/nerve|plexus|ganglion|spinal cord/)) return 'nerve';
  if (has(/valve/)) return 'valve';
  if (has(/brain|cerebr|gyrus|cortex/)) return 'brain';
  if (has(/lung/)) return 'lung';
  if (has(/muscle|room|papillary|myocard/)) return 'muscle';
  return 'organ';
}

const ATLAS = { muscle: 0xb5463c, tendon: 0xe2e8ea, bone: 0xe8dfc8, cartilage: 0xcfe0e6, artery: 0xc8322b, vein: 0x3b5aa8, nerve: 0xf0d050,
  valve: 0xf1e6cf, brain: 0xc9a99c, lung: 0xe9a5a0, organ: 0xb9786a, enamel: 0xf6f3ea, dentin: 0xeadbb2, pulp: 0xc9474f, mucosa: 0xe39a9c,
  kcortex: 0xb8604c, medulla: 0x8e3434, papilla: 0xd9a48c, capsule: 0xe9e0d2, jcapsule: 0xc4d0d8, plexus: 0xb4525c, serosa: 0xeadbd2, erectile: 0xc95a68, air: 0xbcd6ea, fat: 0xf0d58a, spongy: 0xcf9a78,
  white: 0xf3ece2, grey: 0xb39184, csf: 0x7fb6d9, clear: 0xdcecf2, sclera: 0xf4f1ea, uvea: 0x6b4a3a, retina: 0xe0956e, lymph: 0xc9dc8a, bile: 0x9cbf3a, nucleus: 0x5b4a8a, lymphoid: 0x9c82b4, follicle: 0x5f437f, germinal: 0xc4b0dc, lymphmed: 0xd8b6c8,
  zglom: 0xd9893c, zfasc: 0xefd27e, zret: 0xa4553d, amed: 0x8c6d8c, thyroid: 0xb35a4c, parathy: 0xd9a35e,
  colloid: 0xe8a3bd, islet: 0xdcc6d6, parietal: 0xe4889a, chief: 0x8466b0, zymogen: 0xe0909e };
// 투명 매질(각막·수정체·유리체·방수): 겉보기 모두에서 비치게
const CLEAR_OPACITY = 0.28;
const REAL = { muscle: 0x8e2a24, tendon: 0xeee6d2, bone: 0xe3d7bc, cartilage: 0xd5e2e4, artery: 0xa3221d, vein: 0x4b3f6e, nerve: 0xf2e2b0,
  valve: 0xf0e2c8, brain: 0xd9b7a9, lung: 0xd88d8a, organ: 0x8a3d2f, enamel: 0xf4efe2, dentin: 0xe6d3a3, pulp: 0xb33a40, mucosa: 0xd9817f,
  kcortex: 0x9a4a38, medulla: 0x6e2226, papilla: 0xc98e78, capsule: 0xe6dccb, jcapsule: 0xd3d8da, plexus: 0x9a3e48, serosa: 0xe2d0c6, erectile: 0xa8444f, air: 0xc6dbe8, fat: 0xe8c66e, spongy: 0xb47a62,
  white: 0xeee3d3, grey: 0xa88676, csf: 0x9cc4dc, clear: 0xe6f0f4, sclera: 0xf0ebe0, uvea: 0x4e3226, retina: 0xc9744f, lymph: 0xe2e0b0, bile: 0x8aa83e, nucleus: 0x4f3f78, lymphoid: 0xc09aa6, follicle: 0x9c7088, germinal: 0xd8c0cc, lymphmed: 0xd9b4b4,
  zglom: 0xc67a34, zfasc: 0xe2c16a, zret: 0x8e4632, amed: 0x7a5c78, thyroid: 0x9c4438, parathy: 0xc98f4e,
  colloid: 0xd98fa8, islet: 0xcdb2c4, parietal: 0xd27a8a, chief: 0x7a5c9e, zymogen: 0xcf7f8e };

// 부위 모양에서 결 방향: 긴 축, 그리고 한쪽 끝이 좁으면(부채꼴) 그 끝(닿는 곳)으로 모이는 방향
function fiberInfo(geo, cone = false) {
  if (geo.userData._fiber) return geo.userData._fiber;
  const p = geo.attributes.position, n = p.count, st = Math.max(1, Math.floor(n / 4000));
  const c = new THREE.Vector3(); let m = 0;
  for (let i = 0; i < n; i += st) { c.x += p.getX(i); c.y += p.getY(i); c.z += p.getZ(i); m++; }
  c.multiplyScalar(1 / m);
  const C = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < n; i += st) { const x = p.getX(i) - c.x, y = p.getY(i) - c.y, z = p.getZ(i) - c.z; C[0] += x * x; C[1] += x * y; C[2] += x * z; C[3] += y * y; C[4] += y * z; C[5] += z * z; }
  const mul = (v) => new THREE.Vector3(C[0] * v.x + C[1] * v.y + C[2] * v.z, C[1] * v.x + C[3] * v.y + C[4] * v.z, C[2] * v.x + C[4] * v.y + C[5] * v.z);
  let a1 = new THREE.Vector3(0.3, 1, 0.2).normalize(); for (let k = 0; k < 40; k++) a1 = mul(a1).normalize();
  // 축 양 끝 단면 폭을 비교해 좁은 쪽을 꼭짓점(apex)으로
  const ends = (a) => {
    let lo = Infinity, hi = -Infinity; const proj = [];
    for (let i = 0; i < n; i += st) { const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)); const t = v.clone().sub(c).dot(a); proj.push([t, v]); lo = Math.min(lo, t); hi = Math.max(hi, t); }
    const L = hi - lo || 1, w = (sel) => { let s = 0, k = 0; for (const [t, v] of proj) if (sel(t)) { const d = v.clone().sub(c); d.sub(a.clone().multiplyScalar(d.dot(a))); s += d.length(); k++; } return k ? s / k : 0; };
    const w0 = w((t) => t < lo + L * 0.15), w1 = w((t) => t > hi - L * 0.15);
    return { a, lo, hi, L, w0, w1, r: Math.max(w0, w1) / (Math.min(w0, w1) + 1e-9) };
  };
  let E = ends(a1);
  if (cone) {   // 피라미드처럼 밑면이 넓고 납작한 원뿔은 가장 긴 축이 밑면을 가로지른다: 세 주축 가운데 양 끝 폭 차이가 가장 큰 축이 원뿔 축
    const a2 = (() => { let v = new THREE.Vector3(0.7, -0.2, 0.6); for (let k = 0; k < 40; k++) { v = mul(v); v.sub(a1.clone().multiplyScalar(v.dot(a1))).normalize(); } return v; })();
    for (const ax of [a2, new THREE.Vector3().crossVectors(a1, a2).normalize()]) { const e = ends(ax); if (e.r > E.r) E = e; }
  }
  const { a, lo, hi, L, w0, w1 } = E;
  const fan = Math.max(w0, w1) > 2.2 * Math.min(w0, w1) + 1e-6 && L > 0;
  const apex = c.clone().add(a.clone().multiplyScalar((w0 < w1 ? lo : hi) - L * 0.15 * (w0 < w1 ? 1 : -1)));
  return (geo.userData._fiber = { axis: a, apex, fan: fan ? 1 : 0 });
}

const GLSL_NOISE = `
float hsh(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hsh(i+vec3(0,0,0)),hsh(i+vec3(1,0,0)),f.x),mix(hsh(i+vec3(0,1,0)),hsh(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hsh(i+vec3(0,0,1)),hsh(i+vec3(1,0,1)),f.x),mix(hsh(i+vec3(0,1,1)),hsh(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec2 worley(vec3 x){ vec3 i = floor(x), f = fract(x); float d1 = 9.0, d2 = 9.0;
  for (int a=-1;a<=1;a++) for (int b=-1;b<=1;b++) for (int c=-1;c<=1;c++) { vec3 g = vec3(a,b,c);
    vec3 o = vec3(hsh(i+g), hsh(i+g+17.3), hsh(i+g+41.7)); float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
  return vec2(d1, d2); }`;

// 모형이 결을 알려 주면(glTF extras: fiber_apex [x,y,z] 부위 좌표, 있으면 fiber_axis) 그것을 쓰고, 없으면 모양에서 짐작한다
function givenFiber(ud, geo) {
  if (!ud || !Array.isArray(ud.fiber_apex)) return null;
  const apex = new THREE.Vector3(...ud.fiber_apex);
  let axis;
  if (Array.isArray(ud.fiber_axis)) axis = new THREE.Vector3(...ud.fiber_axis).normalize();
  else { geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(new THREE.Vector3()); axis = apex.clone().sub(c).normalize(); }
  return { axis, apex, fan: ud.fiber_fan === 0 ? 0 : 1 };   // fiber_fan: 0 이면 나란한 결(창자 근육층 등), 없으면 한 점으로 모이는 결(피라미드)
}

function realMaterial(tissue, geo, ud) {
  const col = new THREE.Color(REAL[tissue] ?? REAL.organ);
  const P = { muscle: [0.55, 0.30, 0.08], tendon: [0.30, 0.65, 0.35], bone: [0.75, 0.0, 0.0], cartilage: [0.35, 0.3, 0.3], artery: [0.35, 0.2, 0.25], vein: [0.4, 0.2, 0.2],
    nerve: [0.45, 0.4, 0.15], enamel: [0.18, 0.2, 0.6], dentin: [0.6, 0.0, 0.0], pulp: [0.5, 0.3, 0.2], mucosa: [0.45, 0.35, 0.25], organ: [0.5, 0.25, 0.2],
    brain: [0.55, 0.25, 0.15], lung: [0.6, 0.2, 0.1], valve: [0.4, 0.4, 0.2], kcortex: [0.6, 0.2, 0.15], medulla: [0.55, 0.2, 0.15], papilla: [0.5, 0.2, 0.2],
    capsule: [0.3, 0.5, 0.5], jcapsule: [0.4, 0.4, 0.3], plexus: [0.45, 0.3, 0.4], serosa: [0.3, 0.3, 0.7], erectile: [0.5, 0.3, 0.2], air: [0.1, 0.0, 0.9], fat: [0.45, 0.3, 0.3], white: [0.5, 0.3, 0.2], grey: [0.55, 0.25, 0.15], csf: [0.15, 0.1, 0.8],
    clear: [0.05, 0.0, 1.0], sclera: [0.4, 0.3, 0.5], uvea: [0.6, 0.3, 0.1], retina: [0.5, 0.3, 0.3], lymph: [0.35, 0.3, 0.45], bile: [0.4, 0.3, 0.4], nucleus: [0.5, 0.2, 0.2], lymphoid: [0.55, 0.25, 0.2], follicle: [0.55, 0.25, 0.2], germinal: [0.55, 0.25, 0.2], lymphmed: [0.5, 0.25, 0.2], zglom: [0.5, 0.25, 0.2], zfasc: [0.5, 0.25, 0.2], zret: [0.5, 0.25, 0.2], amed: [0.5, 0.25, 0.2], thyroid: [0.5, 0.3, 0.2], parathy: [0.5, 0.25, 0.2], colloid: [0.3, 0.2, 0.6], islet: [0.55, 0.25, 0.2], parietal: [0.5, 0.25, 0.25], chief: [0.5, 0.25, 0.25], zymogen: [0.5, 0.25, 0.25] }[tissue] || [0.5, 0.2, 0.1];
  const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: P[0], sheen: P[1], sheenColor: new THREE.Color(tissue === 'muscle' ? 0xffb0a0 : 0xffffff), sheenRoughness: 0.5,
    clearcoat: P[2], clearcoatRoughness: 0.35, side: THREE.DoubleSide });
  const fib = ['muscle', 'tendon', 'nerve', 'medulla'].includes(tissue) ? (givenFiber(ud, geo) || fiberInfo(geo, tissue === 'medulla')) : null;   // 피라미드: 유두(좁은 끝)로 모이는 곧은세관 줄무늬
  const mode = fib ? 1 : tissue === 'bone' || tissue === 'dentin' ? 2 : tissue === 'spongy' ? 4 : ['artery', 'vein', 'organ', 'brain', 'mucosa', 'lung', 'kcortex', 'papilla', 'fat', 'white', 'grey'].includes(tissue) ? 3 : 0;
  // uCapM: 자른 면(뚜껑) 판의 점을 그 부위 물체 좌표로 옮기는 행렬. 부위 자신은 단위 행렬이라 그대로, 뚜껑은 viewer 가 매 그리기마다 채운다.
  m.onBeforeCompile = function (sh) {
    if (!(this.userData._capM instanceof THREE.Matrix4)) this.userData._capM = new THREE.Matrix4();
    sh.uniforms.uCapM = { value: this.userData._capM };
    sh.uniforms.uCut = { value: this.userData._cut ? 1 : 0 };   // 자른 면: 빛이 비스듬히 들지 않아 결이 묻히므로 색 줄무늬·알갱이를 더 세게
    sh.uniforms.uAxis = { value: fib ? fib.axis : new THREE.Vector3(0, 1, 0) };
    sh.uniforms.uApex = { value: fib ? fib.apex : new THREE.Vector3() };
    sh.uniforms.uFan = { value: fib ? fib.fan : 0 };
    sh.uniforms.uMode = { value: mode };
    sh.uniforms.uFreq = { value: tissue === 'tendon' ? 0.9 : tissue === 'nerve' ? 0.5 : 0.55 };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj; uniform mat4 uCapM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = (uCapM * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vObj; uniform vec3 uAxis; uniform vec3 uApex; uniform float uFan; uniform int uMode; uniform float uFreq; uniform float uCut;
${GLSL_NOISE}
vec3 fiberDir(){ vec3 a = normalize(uAxis); if (uFan > 0.5) { vec3 d = vObj - uApex; float l = length(d); if (l > 1e-5) a = normalize(mix(a, d / l, 0.85)); } return a; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 p = vObj * 1000.0;  // mm
  if (uMode == 1) { vec3 a = fiberDir(); vec3 b = normalize(cross(a, vec3(0.31,0.83,0.46))); vec3 c = cross(a, b);
    float s = dot(p, b) + 0.9 * vnoise(vec3(dot(p,a)*0.06, dot(p,c)*0.25, 0.0));
    float st = sin(s * 6.2831 * uFreq); float g = vnoise(p * vec3(0.9, 0.9, 0.9));
    if (uCut < 0.5) normal = normalize(normal + (0.11 * st + 0.05 * (g - 0.5)) * normalize(cross(normal, a))); }
  else if (uMode == 2) { float g = vnoise(p * 0.9) + 0.5 * vnoise(p * 2.7);
    normal = normalize(normal + 0.08 * (g - 0.75) * normalize(cross(normal, vec3(0.2, 0.9, 0.3)))); }
  else if (uMode == 3) { float g = vnoise(p * 0.35) + 0.5 * vnoise(p * 1.1);
    normal = normalize(normal + 0.04 * (g - 0.75) * normalize(cross(normal, vec3(0.6, 0.2, 0.7)))); } }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 p = vObj * 1000.0;
  if (uMode == 1) { vec3 a = fiberDir(); vec3 b = normalize(cross(a, vec3(0.31,0.83,0.46)));
    float g = vnoise(vec3(dot(p,b)*0.8, dot(p,a)*0.05, 0.0)); if (uCut < 0.5) diffuseColor.rgb *= 0.86 + 0.24 * g;
    if (uCut > 0.5) {   // 자른 면: 결을 가로지르는 두 방향에서 가는 줄. 부채꼴이면 꼭짓점을 지나는 방사선(옆 거리 / 꼭짓점까지 거리)
      vec3 a0 = normalize(uAxis), b0 = normalize(cross(a0, vec3(0.31,0.83,0.46))), c0 = cross(a0, b0);
      vec3 d = p - uApex * 1000.0; float t = abs(dot(d, a0)) + 1.0;
      float u1 = uFan > 0.5 ? dot(d, b0) / t * 22.0 : dot(p, b0), u2 = uFan > 0.5 ? dot(d, c0) / t * 22.0 : dot(p, c0);
      // 결에 수직인 두 좌표로는 촘촘히, 결 방향으로는 느리게 변하는 잡음: 결을 가로질러 자르면 다발 덩이와 그 사이 막(근육다발막),
      // 결과 나란히 자르면 길게 늘어난 줄(피라미드의 곧은세관 줄무늬)이 된다. 0.5 둘레의 가는 띠를 어두운 막으로 그린다.
      float n1 = vnoise(vec3(u1 * 0.35, u2 * 0.35, dot(d, a0) * 0.02)), n2 = vnoise(vec3(u1 * 1.1, u2 * 1.1, dot(d, a0) * 0.05 + 7.0));
      float septa = 1.0 - smoothstep(0.0, 0.045, abs(n1 - 0.5));
      if (uFan > 0.5) {   // 콩팥피라미드: 유두로 모이는 밝고 어두운 곧은 줄(곧은세관·곧은혈관 다발)
        float s = 0.5 + 0.5 * sin((u1 + u2) * 1.3 + 3.0 * vnoise(vec3(u1 * 0.6, u2 * 0.6, t * 0.01)));
        diffuseColor.rgb *= 0.80 + 0.24 * s + 0.06 * (n2 - 0.5);
      } else diffuseColor.rgb *= 0.90 + 0.10 * n1 + 0.06 * (n2 - 0.5) - 0.20 * septa; } }
  else if (uMode == 2) { float g = vnoise(p * 0.25) * 0.6 + vnoise(p * 1.3) * 0.4; diffuseColor.rgb *= 0.90 + 0.14 * g;
    if (uCut > 0.5) diffuseColor.rgb *= 0.9 + 0.18 * vnoise(p * 2.2); }
  else if (uMode == 3) { float g = vnoise(p * 0.15); diffuseColor.rgb *= 0.9 + 0.16 * g;
    if (uCut > 0.5) { float d = vnoise(p * 2.4); diffuseColor.rgb *= 0.92 + 0.08 * g + 0.10 * smoothstep(0.72, 0.9, d); } }
  else if (uMode == 4) {   // 해면뼈: 크기 고르지 않은 골수 구멍(약 0.5~2 mm)을 가는 뼈잔기둥이 둘러싸고, 기둥이 군데군데 끊겨 구멍끼리 이어진다
    vec3 q = p * 0.55 + 1.1 * vec3(vnoise(p * 0.22), vnoise(p * 0.22 + 5.0), vnoise(p * 0.22 + 9.0));
    vec2 w = worley(q); float e = w.y - w.x;
    float wall = 1.0 - smoothstep(0.04, 0.10 + 0.10 * vnoise(p * 0.9), e);
    float keep = smoothstep(0.30, 0.45, vnoise(q * 1.7 + 3.0));          // 끊긴 기둥
    float bone = wall * keep;
    float marrow = (1.0 - bone) * (0.8 + 0.35 * vnoise(p * 2.6));
    diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.22, 1.16, 1.08), diffuseColor.rgb * vec3(0.55, 0.30, 0.27), clamp(marrow, 0.0, 1.0)); } }`);
  };
  m.customProgramCacheKey = () => `phedy-real-${mode}`;
  return m;
}

// 재질 없이 온 모형(glTF 기본 재질: 흰색·금속 1 이라 회색으로 보임)은 도식 보기에서도 조직 색을 입힌다
export function fixDefaultMaterial(o) {
  const m = o.material;
  if (!m || !m.isMeshStandardMaterial || m.map || m.color.getHex() !== 0xffffff || m.metalness !== 1) return;
  m.color.set(ATLAS[tissueOf(o)] ?? ATLAS.organ); m.metalness = 0; m.roughness = 0.6; m.needsUpdate = true;
}

let _env = null;
export function applyLook(renderer, scene, meshes, look) {
  if (look === 'schematic') {
    renderer.toneMapping = THREE.NoToneMapping; scene.environment = null;
  } else {
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = look === 'realistic' ? 1.0 : 1.1;
    if (!_env) { const pm = new THREE.PMREMGenerator(renderer); _env = pm.fromScene(new RoomEnvironment(), 0.04).texture; }
    scene.environment = _env;
  }
  for (const o of meshes) {
    const t = tissueOf(o);
    o.userData._tissue = t;
    if (!o.userData._schematic) o.userData._schematic = o.material;
    let m;
    if (look === 'schematic') m = o.userData._schematic.clone();
    else if (look === 'atlas') m = new THREE.MeshStandardMaterial({ color: ATLAS[t] ?? ATLAS.organ, roughness: t === 'enamel' ? 0.3 : 0.6, metalness: 0, side: THREE.DoubleSide,
      transparent: o.userData._schematic.transparent, opacity: o.userData._schematic.opacity });
    else m = realMaterial(t, o.geometry, Object.keys(o.userData).some((k) => k.startsWith('fiber_')) ? o.userData : o.parent && o.parent.userData);
    m.side = THREE.DoubleSide;
    if (look === 'realistic' && o.userData._schematic.transparent && o.userData._schematic.opacity < 1) {   // 모형이 반투명으로 준 막(시냅스 말단 등)은 사실 보기에서도
      m.transparent = true; m.opacity = o.userData._schematic.opacity; m.depthWrite = false; }
    if (t === 'air' && look !== 'schematic') { m.transparent = true; m.opacity = 0.4; m.depthWrite = false; }
    if (t === 'clear' && look !== 'schematic') { m.transparent = true; m.opacity = CLEAR_OPACITY; m.depthWrite = false; }
    if (o.material !== o.userData._schematic) o.material.dispose?.();
    o.material = m;
    o.userData._base = { color: m.color.clone(), opacity: m.opacity, transparent: m.transparent, emissive: m.emissive ? m.emissive.clone() : null, depthWrite: m.depthWrite };
  }
}
