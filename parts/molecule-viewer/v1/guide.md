# 분자 보기 부품(molecule-viewer v1) 쓰는 법

단백질·DNA·작은 분자 모형(`mol/<id>/v1/`)을 수업 쪽에 띄우는 부품. 3D 모형 보기 부품
`parts/model-viewer/v7/viewer.js` 를 그대로 불러 쓰고(복사하지 않음) 분자에만 필요한 손잡이 셋을 더한다.

- 보기 바꾸기: 띠(cartoon) / 막대공(ballstick) / 겉면(surface). 작은 분자는 막대공 / 막대(stick) / 공간 채움(spacefill)
- 색 바꾸기: 사슬(chain) / 원소(element, CPK) / 이차구조(ss) / 소수성(hydrophobicity). 아미노산 묶음은 분자 무리(molecule)도
- 자리 강조: meta 의 `sites`(헴 주머니, 결합 주머니, 활성 자리 등)를 막대공으로 꺼내 색칠하고 이름표를 붙인 뒤 그쪽으로 시점을 옮긴다

색은 모형(glb) 꼭짓점 색으로 칠한다. 메시마다 담긴 원자 구간 표(`atom_runs`)와 장면에 담긴 원자·잔기 표(`scene.extras.mol`)를
읽어 원자별 색을 꼭짓점에 옮기므로, 모형을 다시 받지 않고 색만 바뀐다. 보기 부품의 조직 색(looks.js)은 쓰지 않는다(look 은 늘 `schematic`).
의존은 three.js 하나이며 model-viewer 가 이미 받은 것(`v.three`)을 같이 쓴다.

## 수업 쪽에 붙이기

```html
<div id="mol" style="height: 480px"></div>
<script type="module">
  import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
  const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/hemoglobin-deoxy/v1/';
  const v = await mount(document.getElementById('mol'), {
    model: M + 'hemoglobin-deoxy.glb.js',   // 모형(base64 스크립트 모듈, import 로 읽음)
    meta: M + 'meta.js',                    // 설명(스크립트 모듈)
    rep: 'cartoon', color: 'chain',         // 처음 보기·색(빼면 meta 의 첫 보기, 사슬 색)
    background: '#ffffff',
    onPickAtom: (a) => console.log(a),   // 누른 원자의 잔기(빼면 고르기 꺼짐)
  });
  v.focus('group:chain', { from: [0, 0, 1], distance: 1.3 });
</script>
```

게시형 아티팩트는 fetch 와 jsDelivr gh 가 막히고 jsDelivr npm 의 스크립트 모듈 import 만 열린다. 그래서 모형은 npm 으로 낼 때
`<id>.glb.js`(`export default "<base64>"`)와 `meta.js`(`export default {...}`)로 바뀌고, 이 부품은 fetch 를 쓰지 않는다
(읽기는 model-viewer 가 import 로 한다). `.glb`·`meta.json` 주소는 로컬 시험에서만 쓴다(model-viewer 가 fetch 로 읽음).

모형마다 `guide.md` 의 "보기 셋"에 그 모형용 코드가 있다. 아래는 모든 분자 모형에 쓰는 손잡이다.

## 손잡이

| 손잡이 | 하는 일 |
|---|---|
| `v.setRep(rep, { opacity, withCartoon })` | 보기 바꾸기. `'cartoon'·'ballstick'·'surface'`, 한국어 `'띠'·'막대공'·'겉면'` 도 된다. 작은 분자는 `'ballstick'·'stick'·'spacefill'`(단백질 이름을 주면 가까운 것으로 바꿔 준다). 겉면은 `opacity`(0~1)와 `withCartoon: true`(속 띠 같이)로 비치게 할 수 있다 |
| `v.setColor(mode)` | 색 바꾸기. `'chain'·'element'·'ss'·'hydrophobicity'`(`'사슬'·'원소'·'이차구조'·'소수성'`), 아미노산 묶음은 `'molecule'` 도. 작은 분자에 `'chain'·'ss'` 를 주면 원소 색 |
| `v.showSite(name, { dim, labels, focus, from, distance, color, duration })` | 자리 강조. 이름은 meta `sites` 의 `name_ko` 나 `key`. 자리 잔기·리간드를 막대공으로 꺼내 색칠, 나머지는 흐리게(`dim`), 잔기 이름표(`labels`), 그쪽으로 시점 이동(`focus`). 겉면 보기에서는 겉면 밖에서 본다 |
| `v.clearSite()` · `v.focusSite(name)` | 강조 끄기 · 강조 없이 시점만 옮기기 |
| `v.legend()` | 지금 색의 범례 `[{ label, color }]`. 화면 범례를 그릴 때 |
| `v.residueInfo(atomIndex)` | `{ chain, chain_ko, resn, seq, element, element_ko, kind, ss }` |
| `v.reps` · `v.colors` · `v.sites` · `v.mol` | 이 모형에서 쓸 수 있는 보기·색·자리(`[{ key, name_ko }]`)·원자 수 등 |

model-viewer 의 손잡이(`focus`, `label`, `isolate`, `hide`, `show`, `reset`, `ghost`, `highlight`, `clip`, `onFrame`, `setAutoRotate`, `clock` 등)는
그대로 쓴다. `hide·show·isolate·reset` 은 보기 바꾸기와 어긋나지 않게 이 부품이 감싸 두었다(감춘 사슬은 보기를 바꿔도 감춘 채).

## 부위 이름

`focus`·`isolate`·`label` 등에 주는 이름은 meta `parts` 의 `name_ko`(또는 `aliases_ko`)다.

- 사슬: `'α1 사슬'`, `'β2 수용체'`, `'무거운 사슬 1'` …
- 리간드: `'헴(α1)'`, `'카라졸롤'`, `'포도당(촉매 반쪽)'` 처럼 이름 + 붙은 사슬·자리(같은 리간드가 여럿일 때)
- 무리: `'group:chain'`(단백질 사슬 전체), `'group:ligand'`, `'group:heme'`, `'group:ion'`, `'group:glycan'`(당사슬), `'group:site'`
- 작은 분자: 분자 이름(`'아스피린(아세틸살리실산)'`), 아미노산 묶음은 `'트립토판'` 처럼 아미노산 이름

## 보기마다 모양

- 띠: 알파 나선은 넓은 리본, 베타 병풍은 화살표 판, 고리는 가는 관. DNA 는 인산 등뼈 관 + 염기 판. 리간드(헴·약물·당)는 늘 막대공으로 같이 보인다
- 막대공: 원자 공 + 결합 막대(반씩 두 원자 색). 큰 단백질(원자 약 2,000개 넘음)은 리간드·자리 둘레 잔기만 막대공이고, 나머지는 옅은 띠로 같이 보인다(`v.mol.partialBallstick`)
- 겉면: 용매(물 분자 1.4 Å)가 닿는 분자 겉면(SES)을 사슬별로 떴다. 리간드는 겉면 위·속에 막대공으로
- 작은 분자: 막대공(이중·삼중 결합은 나란한 막대 둘·셋), 막대, 공간 채움(반데르발스 반지름)

## 색 뜻

- 사슬: meta `chains[].color`(같은 단백질의 두 복사본은 진한 색·옅은 색)
- 원소(CPK): 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 철 갈색, 아연 회보라
- 이차구조: 알파 나선 자홍, 베타 병풍 노랑, 고리 회색. DNA 는 염기 색(A 빨강, T 파랑, G 초록, C 노랑)
- 소수성: 잔기별 Kyte-Doolittle 값(작은 분자는 원자별 Crippen logP 기여)을 파랑(친수) - 흰색 - 주황(소수)으로

## 모형 파일 안 약속(다른 도구가 만들 때)

- 노드 이름: `cartoon_<사슬>`, `atoms_<사슬>`, `surface_<사슬>`, `lig_<잔기명>_<원 사슬><번호>`, `glycan_<사슬>`, `site_<자리 key>`,
  작은 분자는 `ballstick_<key>`·`stick_<key>`·`spacefill_<key>`. 꼭짓점이 65,000 개를 넘는 메시는 `_1`, `_2` … 로 나눈다
- 노드 extras: `{ rep, chain | ligand | site | mol }`. 메시 extras: `atom_runs`(원자 번호, 꼭짓점 수 짝 목록. 꼭짓점은 원자 순서로 정렬)
- 장면 extras `mol`: 원소 표, 원자별 원소(36진 한 글자씩), 잔기 표(사슬·이름·번호·종류·이차구조·첫 원자·소수성), 사슬 색, 자리(원자 구간·이름표 좌표·색)
- 좌표 단위 nm(1 = 10 Å). 법선은 넣지 않는다(보기 부품이 다시 계산)

## 시험 쪽

`demo.html?id=<id>` — 같은 판 묶음의 `mol/<id>/v1/<id>.glb.js`·`meta.js` 를 띄워 보기·색·자리 단추와 범례, 원자 누르기를 시험한다.
다른 곳의 모형은 `demo.html?glb=<주소>&meta=<주소>`.

## 수업 색·원자·금속 자리

```js
v.setChainColors({ A: '#184e9e', 'α2': '#85b8ef', 'β1 사슬': '#ce621c' });
v.setColor('chain');
console.table(v.legend()); // 지정한 색 반영
const iron = v.atoms({ element: 'Fe', ligand: 'HEM' });
v.markAtoms(iron, { color: '#ffc43d', radius: 0.065, label: true });
v.clearMarks();
console.table(v.sites.filter((s) => s.key.startsWith('metal_')));
```

| 새 손잡이 | 뜻 |
|---|---|
| `setChainColors({ 사슬: 색 })` | 사슬 id(`A`), 한국어 이름(`α1 사슬`), 끝의 `사슬`을 뺀 이름(`α1`) 허용. 대소문자·앞뒤 공백 무시. 일부만 지정하면 나머지 유지. 없는 사슬은 오류. 현재 색 모드를 바꾸지 않고 `chain` 모드일 때 즉시 재칠한다. 다른 모드에서 지정해도 다음 `setColor('chain')`에 적용하며 범례도 동기화한다 |
| `atoms({ element, chain, residue, ligand })` | 조건은 AND, 각 값의 배열은 OR. 생략한 조건은 제한 없음. 숨긴 보기·사슬도 검색 |
| `markAtoms(list, { color, radius, label })` | `atoms()` 결과 또는 첫 모형의 원자 index 배열을 받아 장면 좌표에 공을 더한다. 반복 호출은 추가. `radius`는 장면 단위(nm), 양수. `label: true`는 원소·사슬·잔기, 문자열은 공통 이름표. 공은 깊이 검사 없이 앞에 그리는 수업용 표시이며 물리적 원자 크기가 아니다 |
| `clearMarks()` | 강조 공과 그 이름표를 제거하고 geometry·material을 해제 |
| `atomPositionCoverage` | 모형별 `{ model, total, positioned, sphere }`. 원자 표의 수, 좌표를 얻은 수, 공에서 중심을 복원한 수 |

`element`는 `'Fe'`, `'FE'`, `'철'`; `chain`은 위와 같은 id·한국어 이름을 받는다. `residue`는 잔기명(`'HEM'`), 번호(142 또는 `'142'`), `'HEM142'`, `'A:142'`, `{ resn: 'HEM', seq: 142 }`를 받는다. `ligand: true`는 리간드·이온·당사슬, `false`는 그 밖의 원자다. 문자열은 잔기 코드나 meta.ligands의 한국어 이름(`'HEM'`/`'헴'`)으로 해당 리간드만 고른다. 작은 분자의 잔기 종류 `s`는 이 리간드 범주에 넣지 않는다.

반환은 `[{ index, element, element_ko, chain, resn, seq, position: [x,y,z], model, positionSource }]`다. `index`는 GLB 원자 표의 0 시작 번호이며 여러 모형을 겹치면 `{ model, index }`로 구별한다. 좌표는 현재 Object3D 변환을 반영한 **월드 장면 좌표(nm)**다. 반환 배열·좌표를 바꾸어도 모형은 바뀌지 않는다. `markAtoms`는 호출 당시 원자 위치를 다시 읽어 표시하며, 나중에 부위를 변형하면 `clearMarks()` 후 다시 표시한다.

현재 생성기의 `scene.extras.mol`에는 **원자 좌표 배열이 없다**. 로딩 때 geometry와 `atom_runs`를 읽어 위치를 보관한다. 생성기는 원자 공을 먼저 만들고 원자 번호로 stable 정렬한다. 따라서 막대공·리간드·자리의 첫 대칭 꼭짓점(oct 구 6개 또는 ico 구 12개)의 평균에서 공 중심을 복원한다(`positionSource: 'sphere'`). 대칭성 검사를 통과한 공을 우선하며 결합 막대를 함께 평균하지 않는다. 공이 없는 띠·겉면 원자는 구간 상자 중심인 **근사 위치**(`'bounds'`)다. 메시 분할·일부 막대공 때문에 원자 자체가 꼭짓점에 전혀 나타나지 않으면 좌표를 복구할 수 없어 결과에서 빠진다. `v.mol.atoms`와 `atomPositionCoverage`로 빠진 수를 확인한다. 정밀한 전체 원자 분석은 원본 PDB/SDF 좌표가 필요하다.

철·아연·마그네슘·칼슘·구리 등 좌표가 있는 금속 원자는 `sites`에 `metal_<모형번호>_<원자번호>` key로 자동 추가한다. 이름 예는 `철 자리(헴 A 142)`이며 한국어 원소명·리간드 이름·원본 사슬 id·잔기 번호를 포함한다. `showSite`로 선택하면 금속 한 원자의 색과 공·이름표·시점을 강조한다. 기존 헴 주머니는 주변 잔기를 포함한 별도 자리로 유지한다. `clearSite`는 자동 금속 공을 제거한다. 직접 만든 `markAtoms` 표시는 따로 `clearMarks`로 지운다.

## 장면 직접 만지기

`v.scene`은 모형 root들을 담은 THREE.Group, `v.three`는 model-viewer가 쓰는 같은 three.js, `v.camera`와 `v.renderer`는 실제 카메라와 렌더러다. `v.parts`는 부위 요약, `v.find(q)`는 key 목록, `v.nodes(q)`는 연결된 Object3D 배열이다. `setColor`는 이 부품에서는 **색 모드** 선택이므로 임의의 사슬 색은 `setChainColors`로 바꾼다. `transform`·`resetTransform`은 model-viewer에서 그대로 쓸 수 있다.

```js
const THREE = v.three;
const nodes = v.nodes('α1 사슬');
const seen = new Set();
for (const node of nodes) node.traverse((mesh) => {
  if (!mesh.isMesh || mesh.userData._cap || seen.has(mesh)) return;
  seen.add(mesh);
  mesh.geometry = mesh.geometry.clone();
  const p = mesh.geometry.getAttribute('position');
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * 1.1);
  p.needsUpdate = true;
  mesh.geometry.computeVertexNormals();
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
});
```

위 예는 모양을 과장하는 수업용 변형이다. 직접 정점을 바꾸면 로딩 때 복원한 원자 위치 캐시는 자동 재계산되지 않는다. 원래 geometry를 보관해 직접 복원한다. 노드의 이동·회전·배율은 `atoms()`가 매번 현재 행렬을 적용하므로 반영된다. 분자 단위는 **nm(1 nm = 10 Å)**이고 몸 좌표 m와 다르다. 몸 좌표의 좌우 규칙을 분자에 적용하지 않는다. 각 meta의 `axes`에 적힌 주축 배치를 따른다.

## meta·GLB extras 스키마 상세

아래는 `tools/mol_build.py`의 실제 출력(v1)과 이 부품이 읽는 필드다. GLTFLoader는 GLB `extras`를 Object3D/geometry가 아닌 해당 Mesh의 `userData`로 옮긴다. `scene.extras.mol`은 로딩된 모형 root의 `userData.mol`에서 읽는다.

- **meta**: `id`, `kind: 'molecule'`, `version: 1`, `file`, `units: 'nm'`, `axes`, `source`, `credit`, `license`, `representations`, `colorings`, `counts`, `parts`, `chains`, `ligands`, `sites`. model-viewer가 실제 선택에 쓰는 것은 `parts[].{ name_ko, name_en, group, aliases_ko, nodes }`이며 `nodes`는 문자열 배열이다. `chains`는 `{ id, name_ko, name_en?, color, ... }`; `ligands`는 `{ code, name_ko, color?, ... }`. meta.sites는 `{ key, name_ko, aliases_ko?, residues?, ligand?, ... }` 같은 설명이며, 색칠용 원자 구간은 아래 GLB mol.sites에서 읽는다.
- **scene.extras.mol**:
  - `version: 1`, `kind: 'macromolecule' | 'small'`, `units: 'nm'`.
  - `elements: ['C','FE','N', ...]`: 원소 기호의 표. 생성기는 정렬된 고유 원소를 **대문자**로 저장한다.
  - `atom_el`: 원자마다 한 글자인 36진 문자열. 예: `elements: ['C','FE','N']`, `atom_el: '0201'`이면 C,N,C,FE. 글자를 `parseInt(c,36)`으로 해석해 elements의 **0 시작 인덱스**를 얻는다. 원자 번호나 원자번호(Z)가 아니다. `atom_el.length`가 원자 수다.
  - `chains: [{ id, name_ko, color }]`: 잔기 표에서 참조하는 사슬 목록.
  - `residues: { chain, name, seq, kind, ss, first_atom, hyd }`: 평행 배열/문자열. `chain[r]`은 chains의 0 시작 인덱스, `name[r]`은 잔기명, `seq[r]`는 잔기 번호, `first_atom[r]`은 첫 원자 index. 잔기 r의 범위는 `[first_atom[r], first_atom[r+1])`, 마지막은 atom_el.length까지다. `kind`는 원소당이 아니라 잔기당 한 글자: p 단백질, n 핵산, l 리간드, i 이온, g 당사슬, s 작은 분자. `ss`는 H 나선/E 병풍/C 고리, N 핵산/L 기타. `hyd`는 잔기 소수성 수치 또는 null.
  - `ligand_colors: { 잔기코드: '#hex' }`(고분자), `atom_hyd: number[]`, `mol_colors: color[]`(작은 분자), `partial_ballstick: boolean`, `reps: string[]`, `colorings: string[]`.
  - `sites: [{ key, name_ko, atoms, labels, color, nodes }]`: `atoms`는 `[[시작,끝), ...]` 의미의 **반열린 원자 구간**을 `[start,end]` 배열로 저장. `labels`는 `[x,y,z,문자열]` 배열(nm, 모형 root 로컬 좌표), 빈 문자열은 시점 기준점. `nodes`는 자리 막대공 노드 이름 배열. 자동 금속 자리는 런타임에 추가하며 원본 mol·meta 객체는 수정하지 않는다.
- **노드 extras**: `{ rep, chain?, ligand?, site?, mol? }`. rep는 cartoon/ballstick/surface/ligand/site 또는 작은 분자의 stick/spacefill. chain은 사슬 id, ligand는 잔기 코드(당사슬 묶음은 glycan), site는 자리 key, mol은 작은 분자 key.
- **메시 extras**: `{ atom_runs: [atomIndex, vertexCount, atomIndex, vertexCount, ...] }`. 원자 index는 mol의 **0 시작 원자 번호**다. vertexCount는 삼각형·인덱스 수가 아니라 POSITION의 연속 꼭짓점 수다. 처음부터 누적해 POSITION 범위를 찾는다. 모든 count의 합은 position.count와 같다. 한 원자의 공과 결합 반쪽이 같은 구간에 함께 들어갈 수 있다. 같은 원자는 다른 보기·메시에도 반복 등장한다.
- **노드 이름**: cartoon_<사슬id>, atoms_<사슬id>(rep=ballstick), surface_<사슬id>, lig_<잔기명>_<원본사슬><번호>(뒤에 삽입코드가 붙을 수 있음), glycan_<사슬id>, site_<자리key>. 작은 분자는 ballstick_<분자key>/stick_<분자key>/spacefill_<분자key>. 분할 메시에는 `_1`, `_2` 등이 붙는다. 이름 파싱보다 meta.parts[].nodes와 extras를 우선한다.

POSITION은 float32 VEC3(nm), 면 인덱스는 uint16이다. 기본 생성기는 법선을 생략하므로 model-viewer가 계산한다. 원자 좌표·결합 목록 자체는 extras에 저장하지 않는다.
