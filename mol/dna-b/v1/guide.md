# B형 DNA 이중나선(12염기쌍, CGCGAATTCGCG) 쓰는 법

드루-디커슨 12량체: 처음으로 원자 수준에서 풀린 B형 DNA. 한 바퀴 약 10.5 염기쌍, 지름 약 2 nm, 넓은 홈과 좁은 홈이 번갈아 보인다.

원본: RCSB PDB 1BNA (B형 DNA 12염기쌍(드루-디커슨 12량체), X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/dna-b/v1/';
const v = await mount(el, { model: M + 'dna-b.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 가닥 A(5'-CGCGAATTCGCG-3'), 가닥 B(상보 가닥) | 가닥 A(5'-CGCGAATTCGCG-3') 1-12, 가닥 B(상보 가닥) 13-24 |
| site 자리(강조할 때 보임) | G-C 염기쌍(수소 결합 셋), A-T 염기쌍(수소 결합 둘), EcoRI 인식 서열 GAATTC, 좁은 홈(AATT) | 잔기: G-C 염기쌍(수소 결합 셋) = A:DG4, B:DC21; A-T 염기쌍(수소 결합 둘) = A:DA5, B:DT20; EcoRI 인식 서열 GAATTC = A:DG4, A:DA5, A:DA6, A:DT7, A:DT8, A:DC9, B:DG16, B:DA17, B:DA18, B:DT19, B:DT20, B:DC21; 좁은 홈(AATT) = A:DA5, A:DA6, A:DT7, A:DT8, B:DA17, B:DA18, B:DT19, B:DT20 |

원자 486개(물·결정화 첨가물·수소 뺌), 잔기 24개, 사슬 2개, 결합 544개. 막대공은 모든 원자(486개 원자).

## 보기와 색

- 보기: `v.setRep('cartoon')` 띠(알파 나선 = 넓은 리본, 베타 병풍 = 화살표, 고리 = 가는 관) | `'ballstick'` 막대공 | `'surface'` 분자 겉면(용매 배제 겉면, 탐침 1.4 Å).
  리간드·헴·이온·당사슬은 세 보기 모두에서 막대공으로 보인다. 겉면은 고분자만으로 떠서 결합 주머니가 움푹 보이고 리간드가 그 안에 앉는다.
  `v.setRep('surface', { opacity: 0.45, withCartoon: true })` 처럼 겉면을 비치게 하고 띠를 같이 볼 수 있다.
- 색: `v.setColor('chain')` 사슬(기본) | `'element'` 원소(CPK) | `'ss'` 이차구조(나선 자홍, 병풍 노랑, 고리 회색; DNA 는 염기 A 빨강·T 파랑·G 초록·C 노랑) | `'hydrophobicity'` 소수성(Kyte-Doolittle, 주황 = 소수성, 파랑 = 친수성, 흰색 = 중간).
  사슬 색에서 리간드는 원소 색에 탄소만 리간드 색으로 칠한다.

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| G-C 염기쌍(수소 결합 셋) | `gc` | 구아닌과 사이토신은 수소 결합 세 개로 짝짓는다. |
| A-T 염기쌍(수소 결합 둘) | `at` | 아데닌과 타이민은 수소 결합 두 개로 짝짓는다. |
| EcoRI 인식 서열 GAATTC | `ecori` | 제한효소 EcoRI 가 알아보는 6염기쌍 회문 서열. 이 12량체는 EcoRI 자리를 가운데 품도록 만들었다. |
| 좁은 홈(AATT) | `minor` | 가운데 AATT 구간은 좁은 홈이 특히 좁다. 네트롭신 같은 약물이 이 홈에 들어간다. |

## 수업에서 보여 줄 것

- 이중나선 기본: 당-인산 등뼈(바깥) + 염기쌍(안쪽). 띠 보기에서 등뼈는 관, 염기는 판.
- 상보 짝: `setColor('ss')` 로 염기 색(A 빨강·T 파랑·G 초록·C 노랑). 마주 보는 판이 늘 A-T, G-C.
- 수소 결합 수: G-C 셋, A-T 둘(`showSite`). 막대공 보기로 원자 사이 거리를 보인다.
- 역평행: 두 가닥의 5'→3' 방향이 반대.
- 넓은 홈·좁은 홈: 겉면 보기로 돌려 보며 홈 두 종류를 찾는다. 단백질(전사 인자)은 주로 넓은 홈에서 염기를 읽는다.

## 시점 셋(바로 쓰는 코드)

### 1. 이중나선 옆모습(염기 색)

등뼈 관과 염기 판, 상보 짝.

```js
v.setRep('cartoon'); v.setColor('ss');
v.focus('group:chain', { from: [1, 0, 0], distance: 1.2 });
```

### 2. G-C 쌍과 A-T 쌍

막대공으로 꺼낸 두 쌍. 수소 결합 수를 세게 한다.

```js
v.setRep('cartoon'); v.setColor('element');
v.showSite('G-C 염기쌍(수소 결합 셋)', { dim: true, from: [0, 1, 0], distance: 1.6 });
```

### 3. 넓은 홈·좁은 홈(겉면)

가닥 색 겉면을 돌려 가며 본다.

```js
v.setRep('surface'); v.setColor('chain');
v.setAutoRotate(true);
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.5 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 수소 결합은 선으로 그리지 않았다(원자 사이 거리로 보인다).
- 12염기쌍 짧은 조각이라 한 바퀴 남짓만 보인다. 실제 염색체 DNA 는 히스톤에 감긴다.

## 흔한 실수

- 염기쌍이 나선 바깥에 있다고 말하기. 염기는 안쪽, 인산은 바깥.
- A-T 쌍 수소 결합을 셋이라고 말하기.

## 출처·사용 허가

- RCSB PDB 1BNA (Drew HR, Wing RM, Takano T, Broka C, Tanaka S, Itakura K, Dickerson RE. PNAS 1981;78:2179-2183), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Drew HR, Wing RM, Takano T, Broka C, Tanaka S, Itakura K, Dickerson RE. PNAS 1981;78:2179-2183
- RCSB 항목: https://www.rcsb.org/structure/1BNA
