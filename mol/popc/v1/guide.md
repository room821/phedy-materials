# POPC(포스파티딜콜린, 막 인지질) 쓰는 법

세포막에 가장 흔한 인지질 가운데 하나. 글리세롤에 포화 지방산(팔미트산, sn-1)과 불포화 지방산(올레산, sn-2), 인산-콜린 머리가 붙었다.

원본: PubChem CID 5497103 (PubChem 에 3D 형태가 없어 PubChem SMILES 로 RDKit(ETKDG + MMFF) 형태 300개를 만들고 가장 가늘고 긴(꼬리가 나란한) 것을 골랐다). 공공 영역. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/popc/v1/';
const v = await mount(el, { model: M + 'popc.glb.js', meta: M + 'meta.js', rep: 'ballstick', color: 'element' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| molecule 분자 | POPC(포스파티딜콜린) | POPC(포스파티딜콜린) C42H82NO8P |

원자 134개(수소 포함), 결합 133개. 분자식 C42H82NO8P, 분자량 760.1.

카이랄 중심(3D 좌표에서 읽은 CIP): C20 R, P23 Tet_CCW (원자 번호는 PubChem SDF 순서, 1부터).

## 보기와 색

- 보기: `v.setRep('ballstick')` 막대공(기본) | `'stick'` 막대 | `'spacefill'` 공간 채움(반데르발스 반지름). `'cartoon'`·`'surface'` 를 주면 막대·공간 채움으로 바뀐다.
- 이중·삼중 결합은 나란한 막대 두세 개로 그렸다(방향족 고리는 케쿨레 구조로 단일·이중을 번갈아).
- 색: `v.setColor('element')` 원소(CPK: 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 수소 흰색) | `'hydrophobicity'` 원자 무리 소수성(무거운 원자 + 붙은 수소의 Crippen logP 기여 합, 주황 = 기름을 좋아함, 파랑 = 물을 좋아함).

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 친수성 머리(콜린 + 인산) | `head` | 양전하 콜린과 음전하 인산. 막 바깥(물)을 향한다. |
| 올레산 꼬리의 시스 이중 결합 | `cis` | 이 꺾임이 꼬리를 굽혀 막을 유연하게 한다. |
| 에스터 결합 둘(글리세롤-지방산) | `ester` | 글리세롤 골격에 지방산 둘이 에스터로 붙는다. |
| 카이랄 중심 | `chiral` | 3D 좌표에서 읽은 R/S 를 이름표로 단다 |

## 수업에서 보여 줄 것

- 양친매성: 머리 친수(파랑), 꼬리 소수(주황)(`setColor('hydrophobicity')`).
- 시스 이중 결합의 꺾임.
- 이중층에서 머리는 물 쪽, 꼬리는 마주 보며 안쪽.

## 시점 셋(바로 쓰는 코드)

### 1. 원소 색 막대공

C 회색·O 빨강·N 파랑, 이중 결합은 두 줄.

```js
v.setRep('ballstick'); v.setColor('element');
v.focus(() => true, { from: [0, 0, 1], distance: 2.0 });
```

### 2. 친수성 머리(콜린 + 인산)

이 부분만 밝게, 나머지는 흐리게.

```js
v.setRep('ballstick');
v.showSite('친수성 머리(콜린 + 인산)', { dim: true });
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
- PubChem 형태는 꼬리를 길게 편 한 형태다. 막 속 꼬리는 늘 흔들린다.

## 흔한 실수

- 인지질 꼬리가 물을 향한다고 말하기.

## 출처·사용 허가

- PubChem (NCBI/NLM) 3D 형태, 공공 영역. 모형 변환 room821 phedy-materials
- 사용 허가: 공공 영역(PubChem 화합물 자료, NCBI/NLM)
