# 콜레스테롤(스테로이드 고리 넷) 쓰는 법

세포막 유동성을 조절하고 스테로이드 호르몬·담즙산의 원료가 되는 지질. 판판한 고리 넷과 곁사슬, 한쪽 끝 OH 하나.

원본: PubChem CID 5997 (PubChem 3D 형태(conformer)). 공공 영역. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/cholesterol/v1/';
const v = await mount(el, { model: M + 'cholesterol.glb.js', meta: M + 'meta.js', rep: 'ballstick', color: 'element' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| molecule 분자 | 콜레스테롤 | 콜레스테롤 C27H46O |

원자 74개(수소 포함), 결합 77개. 분자식 C27H46O, 분자량 386.7.

카이랄 중심(3D 좌표에서 읽은 CIP): C2 R, C3 S, C4 S, C5 S, C6 R, C8 R, C13 R, C22 S (원자 번호는 PubChem SDF 순서, 1부터).

## 보기와 색

- 보기: `v.setRep('ballstick')` 막대공(기본) | `'stick'` 막대 | `'spacefill'` 공간 채움(반데르발스 반지름). `'cartoon'`·`'surface'` 를 주면 막대·공간 채움으로 바뀐다.
- 이중·삼중 결합은 나란한 막대 두세 개로 그렸다(방향족 고리는 케쿨레 구조로 단일·이중을 번갈아).
- 색: `v.setColor('element')` 원소(CPK: 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 수소 흰색) | `'hydrophobicity'` 원자 무리 소수성(무거운 원자 + 붙은 수소의 Crippen logP 기여 합, 주황 = 기름을 좋아함, 파랑 = 물을 좋아함).

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 3β-OH(물 쪽 머리) | `oh` | 분자에서 유일한 친수 부분. 막에서는 인지질 머리 쪽을 향한다. |
| 스테로이드 고리 넷 | `rings` | A·B·C·D 네 고리(육각 셋 + 오각 하나)가 붙은 판판한 뼈대. 스테로이드 호르몬·담즙산·비타민 D 의 공통 뼈대. |
| 카이랄 중심 | `chiral` | 3D 좌표에서 읽은 R/S 를 이름표로 단다 |

## 수업에서 보여 줄 것

- 양친매성이지만 거의 소수성(`setColor('hydrophobicity')`).
- 막 속 방향: OH 는 위, 고리와 꼬리는 지방산 사슬 사이로.
- 카이랄 중심 여덟: 자연은 한 가지만 쓴다.
- 스타틴(HMG-CoA 환원효소 억제)으로 만들기를 줄인다.

## 시점 셋(바로 쓰는 코드)

### 1. 원소 색 막대공

C 회색·O 빨강·N 파랑, 이중 결합은 두 줄.

```js
v.setRep('ballstick'); v.setColor('element');
v.focus(() => true, { from: [0, 0, 1], distance: 2.0 });
```

### 2. 3β-OH(물 쪽 머리)

이 부분만 밝게, 나머지는 흐리게.

```js
v.setRep('ballstick');
v.showSite('3β-OH(물 쪽 머리)', { dim: true });
```

### 3. 공간 채움(소수성 색)

분자의 실제 부피와 기름/물 친화 부분.

```js
v.setRep('spacefill'); v.setColor('hydrophobicity');
v.focus(() => true, { from: [0.3, 0.3, 1], distance: 2.2 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들린다.
- 수소 결합·전하 분포·정전기 퍼텐셜은 그리지 않았다.
- PubChem 계산 3D 형태(한 형태)다. 실제 분자는 여러 형태 사이를 움직인다.

## 흔한 실수

- 콜레스테롤을 지방산으로 말하기. 스테로이드(고리 넷)다.

## 출처·사용 허가

- PubChem (NCBI/NLM) 3D 형태, 공공 영역. 모형 변환 room821 phedy-materials
- 사용 허가: 공공 영역(PubChem 화합물 자료, NCBI/NLM)
