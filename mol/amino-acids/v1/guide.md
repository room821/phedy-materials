# 표준 아미노산 20가지(L형, 곁사슬 성질별) 쓰는 법

단백질을 만드는 아미노산 20가지를 한 파일에 5열 4줄로 늘어놓았다. 줄마다 곁사슬 성질(비극성·방향족·극성·산성·염기성)이 대체로 같고, 부품 이름은 아미노산 한국어 이름이다. 모두 L형이며 PubChem 중성형(쯔비터이온 아님)이다.

원본: PubChem CID 750, 5950, 6287, 6106, 6306, 6137, 145742, 6140, 6305, 6057, 5951, 6288, 5862, 6267, 5961, 5960, 33032, 5962, 6322, 6274 (PubChem 3D 형태(conformer)). 공공 영역. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/amino-acids/v1/';
const v = await mount(el, { model: M + 'amino-acids.glb.js', meta: M + 'meta.js', rep: 'ballstick', color: 'element' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| 비극성  | 글라이신, 알라닌, 발린, 류신, 아이소류신, 메싸이오닌, 프롤린 | 글라이신 C2H5NO2, 알라닌 C3H7NO2, 발린 C5H11NO2, 류신 C6H13NO2, 아이소류신 C6H13NO2, 메싸이오닌 C5H11NO2S, 프롤린 C5H9NO2 |
| 방향족  | 페닐알라닌, 트립토판, 타이로신 | 페닐알라닌 C9H11NO2, 트립토판 C11H12N2O2, 타이로신 C9H11NO3 |
| 극성  | 세린, 트레오닌, 시스테인, 아스파라진, 글루타민 | 세린 C3H7NO3, 트레오닌 C4H9NO3, 시스테인 C3H7NO2S, 아스파라진 C4H8N2O3, 글루타민 C5H10N2O3 |
| 산성(음전하)  | 아스파르트산, 글루탐산 | 아스파르트산 C4H7NO4, 글루탐산 C5H9NO4 |
| 염기성(양전하)  | 라이신, 아르지닌, 히스티딘 | 라이신 C6H14N2O2, 아르지닌 C6H14N4O2, 히스티딘 C6H9N3O2 |

원자 384개(수소 포함), 결합 370개.

## 보기와 색

- 보기: `v.setRep('ballstick')` 막대공(기본) | `'stick'` 막대 | `'spacefill'` 공간 채움(반데르발스 반지름). `'cartoon'`·`'surface'` 를 주면 막대·공간 채움으로 바뀐다.
- 이중·삼중 결합은 나란한 막대 두세 개로 그렸다(방향족 고리는 케쿨레 구조로 단일·이중을 번갈아).
- 색: `v.setColor('element')` 원소(CPK: 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 수소 흰색) | `'hydrophobicity'` 원자 무리 소수성(무거운 원자 + 붙은 수소의 Crippen logP 기여 합, 주황 = 기름을 좋아함, 파랑 = 물을 좋아함) | `'molecule'` 분자 무리 색.

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| α-탄소(카이랄, 글라이신 빼고) | `alpha` | 아미노기·카복실기·수소·곁사슬(R)이 붙은 탄소. 글라이신은 R 이 H 라 카이랄이 아니다. |
| 아미노기 | `amine` | 펩타이드 결합에서 다음 아미노산의 카복실기와 만난다. 프롤린은 고리 안 2차 아민. |
| 카복실기 | `carboxyl` | 펩타이드 결합에서 물 하나가 빠진다. |

## 수업에서 보여 줄 것

- 공통 뼈대(아미노기·α-탄소·카복실기) + 곁사슬 R.
- 성질별 묶음: `setColor('molecule')` 은 성질 색, `setColor('hydrophobicity')` 은 원자별 소수성.
- L형과 카이랄: `showSite('카이랄 중심')`. 트레오닌·아이소류신은 카이랄 중심이 둘.
- 시스테인 SH → 이황화 결합(인슐린 모형), 프롤린 고리 → 콜라겐 모형.

## 시점 셋(바로 쓰는 코드)

### 1. 20가지 전체(성질 색)

줄마다 같은 성질.

```js
v.setRep('ballstick'); v.setColor('molecule');
v.focus(() => true, { from: [0, 0, 1], distance: 1.15 });
```

### 2. 하나만 크게

부품 이름으로 고른다.

```js
v.setColor('element');
v.isolate('트립토판');
v.focus('트립토판', { distance: 2.5 });
```

### 3. α-탄소 찾기

공통 뼈대.

```js
v.reset();
v.showSite('α-탄소(카이랄, 글라이신 빼고)', { dim: true, labels: false });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들린다.
- 수소 결합·전하 분포·정전기 퍼텐셜은 그리지 않았다.
- 생리적 pH 의 쯔비터이온(NH3+ / COO-)이 아니라 PubChem 의 중성형이다.
- 곁사슬 이온화 상태(Asp·Glu 음전하, Lys·Arg 양전하)도 그리지 않았다.

## 흔한 실수

- 세포 단백질에 D형 아미노산이 들어간다고 말하기(리보솜은 L형만 쓴다).

## 출처·사용 허가

- PubChem (NCBI/NLM) 3D 형태, 공공 영역. 모형 변환 room821 phedy-materials
- 사용 허가: 공공 영역(PubChem 화합물 자료, NCBI/NLM)
