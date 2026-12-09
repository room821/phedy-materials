# 아트로핀(무스카린 수용체 길항제) 쓰는 법

벨라돈나 알칼로이드. 무스카린 아세틸콜린 수용체 경쟁 길항제(서맥·유기인 중독 치료, 산동). 약은 (R)·(S) 라세미.

원본: PubChem CID 174174 (PubChem 3D 형태(conformer)). 공공 영역. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/atropine/v1/';
const v = await mount(el, { model: M + 'atropine.glb.js', meta: M + 'meta.js', rep: 'ballstick', color: 'element' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| molecule 분자 | 아트로핀 | 아트로핀 C17H23NO3 |

원자 44개(수소 포함), 결합 46개. 분자식 C17H23NO3, 분자량 289.4.

카이랄 중심(3D 좌표에서 읽은 CIP): C5 R, C6 S, C11 s, C14 S (원자 번호는 PubChem SDF 순서, 1부터).

## 보기와 색

- 보기: `v.setRep('ballstick')` 막대공(기본) | `'stick'` 막대 | `'spacefill'` 공간 채움(반데르발스 반지름). `'cartoon'`·`'surface'` 를 주면 막대·공간 채움으로 바뀐다.
- 이중·삼중 결합은 나란한 막대 두세 개로 그렸다(방향족 고리는 케쿨레 구조로 단일·이중을 번갈아).
- 색: `v.setColor('element')` 원소(CPK: 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 수소 흰색) | `'hydrophobicity'` 원자 무리 소수성(무거운 원자 + 붙은 수소의 Crippen logP 기여 합, 주황 = 기름을 좋아함, 파랑 = 물을 좋아함).

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 트로페인 고리(질소 다리) | `tropane` | 양전하 질소가 아세틸콜린의 4차 암모늄 자리를 흉내. |
| 에스터(트로핀산) | `ester` | 아세틸콜린 에스터와 닮은 자리. |
| 카이랄 중심 | `chiral` | 3D 좌표에서 읽은 R/S 를 이름표로 단다 |

## 수업에서 보여 줄 것

- 아세틸콜린 모형과 비교: 양전하 질소와 에스터.
- 니코틴 수용체(nachr)에는 거의 안 붙는다.

## 시점 셋(바로 쓰는 코드)

### 1. 원소 색 막대공

C 회색·O 빨강·N 파랑, 이중 결합은 두 줄.

```js
v.setRep('ballstick'); v.setColor('element');
v.focus(() => true, { from: [0, 0, 1], distance: 2.0 });
```

### 2. 트로페인 고리(질소 다리)

이 부분만 밝게, 나머지는 흐리게.

```js
v.setRep('ballstick');
v.showSite('트로페인 고리(질소 다리)', { dim: true });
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

## 출처·사용 허가

- PubChem (NCBI/NLM) 3D 형태, 공공 영역. 모형 변환 room821 phedy-materials
- 사용 허가: 공공 영역(PubChem 화합물 자료, NCBI/NLM)
