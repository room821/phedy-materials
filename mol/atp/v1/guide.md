# ATP(아데노신 삼인산) 쓰는 법

세포의 에너지 화폐. 아데닌 + 리보스 + 인산 셋. PubChem 형태는 전하 없는(양성자 붙은) 형이다. 세포 안에서는 인산이 음전하를 띠고 Mg2+ 와 묶여 있다.

원본: PubChem CID 5957 (PubChem 3D 형태(conformer)). 공공 영역. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/atp/v1/';
const v = await mount(el, { model: M + 'atp.glb.js', meta: M + 'meta.js', rep: 'ballstick', color: 'element' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| molecule 분자 | ATP(아데노신 삼인산) | ATP(아데노신 삼인산) C10H16N5O13P3 |

원자 47개(수소 포함), 결합 49개. 분자식 C10H16N5O13P3, 분자량 507.18.

카이랄 중심(3D 좌표에서 읽은 CIP): P1 S, P2 S, C22 R, C23 S, C24 R, C25 R (원자 번호는 PubChem SDF 순서, 1부터).

## 보기와 색

- 보기: `v.setRep('ballstick')` 막대공(기본) | `'stick'` 막대 | `'spacefill'` 공간 채움(반데르발스 반지름). `'cartoon'`·`'surface'` 를 주면 막대·공간 채움으로 바뀐다.
- 이중·삼중 결합은 나란한 막대 두세 개로 그렸다(방향족 고리는 케쿨레 구조로 단일·이중을 번갈아).
- 색: `v.setColor('element')` 원소(CPK: 탄소 회색, 산소 빨강, 질소 파랑, 황 노랑, 인 주황, 수소 흰색) | `'hydrophobicity'` 원자 무리 소수성(무거운 원자 + 붙은 수소의 Crippen logP 기여 합, 주황 = 기름을 좋아함, 파랑 = 물을 좋아함).

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 인산 셋(α·β·γ) | `triphosphate` | 고에너지 인산 무수물 결합 둘(α-β, β-γ). γ 인산이 떨어지며 ADP + Pi 가 된다. |
| 리보스(2′-OH 있음) | `ribose` | DNA 의 데옥시리보스와 달리 2′ 탄소에 OH 가 있다. |
| 아데닌 염기 | `adenine` | 퓨린 고리 둘. |
| 카이랄 중심 | `chiral` | 3D 좌표에서 읽은 R/S 를 이름표로 단다 |

## 수업에서 보여 줄 것

- 세 부분: 염기·당·인산(`showSite`).
- ATP → ADP + Pi 가수분해와 에너지 짝짓기.
- cAMP·NAD+·RNA 뉴클레오타이드와 공통 뼈대.

## 시점 셋(바로 쓰는 코드)

### 1. 원소 색 막대공

C 회색·O 빨강·N 파랑, 이중 결합은 두 줄.

```js
v.setRep('ballstick'); v.setColor('element');
v.focus(() => true, { from: [0, 0, 1], distance: 2.0 });
```

### 2. 인산 셋(α·β·γ)

이 부분만 밝게, 나머지는 흐리게.

```js
v.setRep('ballstick');
v.showSite('인산 셋(α·β·γ)', { dim: true });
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
- 인산의 음전하와 Mg2+ 는 없다.

## 흔한 실수

- 고에너지 결합이 인산과 리보스 사이에 있다고 말하기. 인산과 인산 사이다.

## 출처·사용 허가

- PubChem (NCBI/NLM) 3D 형태, 공공 영역. 모형 변환 room821 phedy-materials
- 사용 허가: 공공 영역(PubChem 화합물 자료, NCBI/NLM)
