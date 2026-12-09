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
    onPickAtom: (a) => console.log(v.residueInfo(a)),   // 누른 원자의 잔기(빼면 고르기 꺼짐)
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
