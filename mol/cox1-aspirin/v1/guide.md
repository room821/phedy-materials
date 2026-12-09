# COX-1 + 아스피린(Ser530 아세틸화, 살리실산) 쓰는 법

프로스타글란딘을 만드는 첫 효소 COX-1. 아라키돈산 → PGG2(사이클로옥시제네이스) → PGH2(퍼옥시데이스). 이 결정은 아스피린이 Ser530 을 아세틸화한 뒤의 모습으로, 아세틸-Ser530 과 남은 살리실산이 통로 속에 보인다. 양(sheep) 효소이고 사람 COX-1 과 아미노산 번호가 같다.

원본: RCSB PDB 3N8Y (아스피린이 아세틸화한 사이클로옥시제네이스-1(양), X선 결정학), 비대칭 단위(asymmetric unit), 사슬 B. CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/cox1-aspirin/v1/';
const v = await mount(el, { model: M + 'cox1-aspirin.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | COX-1 사슬 | COX-1 사슬 32-584 |
| heme 헴 | 헴 |  |
| ligand 리간드 | 살리실산 |  |
| glycan 당사슬 | 당사슬(COX-1) |  |
| site 자리(강조할 때 보임) | 아세틸화된 Ser530, COX 통로(Arg120·Tyr355·Tyr385), 퍼옥시데이스 자리(헴) | 잔기: 아세틸화된 Ser530 = B:OAS530; COX 통로(Arg120·Tyr355·Tyr385) = B:ARG120, B:TYR348, B:TYR355, B:TYR385, B:ILE523, B:OAS530; 퍼옥시데이스 자리(헴) = B:HIS207, B:HIS388 |

원자 4632개(물·결정화 첨가물·수소 뺌), 잔기 553개, 사슬 1개, 결합 4796개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(998개 원자).

## 보기와 색

- 보기: `v.setRep('cartoon')` 띠(알파 나선 = 넓은 리본, 베타 병풍 = 화살표, 고리 = 가는 관) | `'ballstick'` 막대공 | `'surface'` 분자 겉면(용매 배제 겉면, 탐침 1.4 Å).
  리간드·헴·이온·당사슬은 세 보기 모두에서 막대공으로 보인다. 겉면은 고분자만으로 떠서 결합 주머니가 움푹 보이고 리간드가 그 안에 앉는다.
  `v.setRep('surface', { opacity: 0.45, withCartoon: true })` 처럼 겉면을 비치게 하고 띠를 같이 볼 수 있다.
  막대공 보기는 결합 자리 둘레 잔기만 원자로 그리고, 나머지는 띠를 옅게 같이 보인다(파일 크기 때문).
- 색: `v.setColor('chain')` 사슬(기본) | `'element'` 원소(CPK) | `'ss'` 이차구조(나선 자홍, 병풍 노랑, 고리 회색; DNA 는 염기 A 빨강·T 파랑·G 초록·C 노랑) | `'hydrophobicity'` 소수성(Kyte-Doolittle, 주황 = 소수성, 파랑 = 친수성, 흰색 = 중간).
  사슬 색에서 리간드는 원소 색에 탄소만 리간드 색으로 칠한다.

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 아세틸화된 Ser530 | `ser530` | 아스피린은 COX 통로 속 Ser530 의 OH 에 아세틸기를 공유 결합으로 넘긴다(되돌릴 수 없음). 불룩해진 아세틸기가 통로를 막아 아라키돈산이 Tyr385 까지 못 들어간다. 혈소판은 핵이 없어 새 효소를 못 만들므로 효과가 혈소판 수명(약 7~10일) 내내 간다. |
| COX 통로(Arg120·Tyr355·Tyr385) | `channel` | 막 쪽 입구(Arg120·Tyr355)에서 안쪽 촉매 Tyr385 까지 이어진 긴 소수성 통로. 이부프로펜·나프록센 같은 NSAID 는 입구 Arg120 근처에 되돌릴 수 있게 붙어 막는다. Ile523 은 COX-2 에서 Val 이라 COX-2 선택 억제제(셀레콕시브)가 옆 주머니로 들어갈 수 있다. |
| 퍼옥시데이스 자리(헴) | `peroxidase` | 효소 위쪽의 헴 자리. 사이클로옥시제네이스 자리가 만든 PGG2 를 PGH2 로 바꾼다. 아스피린은 이 자리를 막지 않는다. |

## 수업에서 보여 줄 것

- 아스피린의 비가역 억제: `showSite('아세틸화된 Ser530')`. 다른 NSAID(이부프로펜)는 가역적.
- 두 활성 자리: 아래쪽 COX 통로와 위쪽 퍼옥시데이스(헴).
- COX-1 과 COX-2: 통로 523 번(COX-1 Ile, COX-2 Val) 차이로 선택 억제제가 생긴다.
- 막 결합: 막 결합 영역의 소수성 나선이 막 안쪽 한 겹에 박힌다(`setColor('hydrophobicity')`). 기질 아라키돈산은 막에서 통로로 바로 들어온다.
- 저용량 아스피린의 항혈소판 효과(TXA2 감소)와 위장 부작용(위점막 PG 감소).

## 시점 셋(바로 쓰는 코드)

### 1. 효소 전체와 두 자리

띠 보기, 헴(초록)과 살리실산(빨강).

```js
v.setRep('cartoon'); v.setColor('ss');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.25 });
```

### 2. 아세틸-Ser530 과 살리실산

통로 속 공유 결합 자리.

```js
v.setColor('chain');
v.showSite('아세틸화된 Ser530', { dim: true });
```

### 3. COX 통로 따라가기

입구 Arg120 에서 Tyr385 까지.

```js
v.showSite('COX 통로(Arg120·Tyr355·Tyr385)', { dim: true, distance: 2.6 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.9 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 실제 효소는 이량체인데 사슬 하나만 넣었다.
- 막은 그리지 않았다.
- 결정 속 살리실산은 일부만 차 있다(다른 분자에는 다이클로페낙이 같은 자리에).

## 흔한 실수

- 아스피린이 헴(퍼옥시데이스 자리)을 막는다고 말하기. COX 통로의 Ser530 을 아세틸화한다.

## 출처·사용 허가

- RCSB PDB 3N8Y (Sidhu RS, Lee JY, Yuan C, Smith WL. Biochemistry 2010;49:7069-7079), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Sidhu RS, Lee JY, Yuan C, Smith WL. Biochemistry 2010;49:7069-7079
- RCSB 항목: https://www.rcsb.org/structure/3N8Y
