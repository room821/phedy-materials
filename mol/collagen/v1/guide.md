# 콜라겐 삼중나선(Gly-X-Y 반복, 하이드록시프롤린) 쓰는 법

콜라겐 분자(트로포콜라겐)의 한 토막. 가닥 셋이 각자 왼쪽으로 꼬인 폴리프롤린 II 나선이 되어, 함께 오른쪽으로 꼬인 삼중나선을 만든다. 실제 콜라겐(약 300 nm)의 약 3% 길이(약 9 nm)다.

원본: RCSB PDB 1BKV (콜라겐 모양 펩타이드 T3-785(3형 콜라겐 조각 포함), X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/collagen/v1/';
const v = await mount(el, { model: M + 'collagen.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 가닥 1, 가닥 2, 가닥 3 | 가닥 1 2-30, 가닥 2 31-60, 가닥 3 61-90 |
| site 자리(강조할 때 보임) | 글라이신(셋째 자리마다), 하이드록시프롤린, 3형 콜라겐 서열 구간 | 잔기: 글라이신(셋째 자리마다) = A:GLY3, A:GLY6, A:GLY9, A:GLY12, A:GLY15, A:GLY18, A:GLY21, A:GLY24, A:GLY27, A:GLY30, B:GLY33, B:GLY36, B:GLY39, B:GLY42, B:GLY45, B:GLY48, B:GLY51, B:GLY54, B:GLY57, B:GLY60, C:GLY63, C:GLY66, C:GLY69, C:GLY72, C:GLY75, C:GLY78, C:GLY81, C:GLY84, C:GLY87, C:GLY90; 하이드록시프롤린 = A:HYP2, A:HYP5, A:HYP8, A:HYP20, A:HYP23, A:HYP26, A:HYP29, B:HYP32, B:HYP35, B:HYP38, B:HYP50, B:HYP53, B:HYP56, B:HYP59, C:HYP62, C:HYP65, C:HYP68, C:HYP80, C:HYP83, C:HYP86, C:HYP89; 3형 콜라겐 서열 구간 = A:ALA13, A:ARG14, A:GLY15, A:LEU16, A:ALA17, A:GLY18, A:PRO19, A:HYP20, A:GLY21, B:ALA43, B:ARG44, B:GLY45, B:LEU46, B:ALA47, B:GLY48, B:PRO49, B:HYP50, B:GLY51, C:ALA73, C:ARG74, C:GLY75, C:LEU76, C:ALA77, C:GLY78, C:PRO79, C:HYP80, C:GLY81 |

원자 563개(물·결정화 첨가물·수소 뺌), 잔기 89개, 사슬 3개, 결합 601개. 막대공은 모든 원자(563개 원자).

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
| 글라이신(셋째 자리마다) | `gly` | 세 가닥이 꼬인 축 가운데로 향하는 자리에는 곁사슬이 없는 Gly 만 들어간다. 그래서 서열이 Gly-X-Y 로 반복된다. 이 자리 Gly 가 다른 아미노산으로 바뀌면 골형성 부전증처럼 콜라겐이 약해진다. |
| 하이드록시프롤린 | `hyp` | Y 자리 프롤린에 수산기(-OH)가 붙은 것(프롤릴 수산화효소, 비타민 C 필요). 삼중나선을 단단하게 한다. 비타민 C 가 모자라면 괴혈병. |
| 3형 콜라겐 서열 구간 | `t3` | 가운데 구간은 사람 3형 콜라겐 서열(Gly-Ile-Thr-Gly-Ala-Arg-Gly-Leu-Ala-Gly)이고 양쪽은 (Pro-Hyp-Gly) 반복이다. |

## 수업에서 보여 줄 것

- Gly-X-Y 반복: Gly 자리가 모두 축 가운데를 향한다(`showSite('글라이신(셋째 자리마다)')`).
- 하이드록시프롤린과 비타민 C(괴혈병): `showSite('하이드록시프롤린')`.
- 알파 나선과 다른 나선: 수소 결합이 가닥 안이 아니라 가닥 사이에 있다. 띠 보기로 세 가닥 꼬임을 보이고, 막대공으로 바꿔 빽빽함을 보인다.
- 질병: 골형성 부전증(Gly 치환), 엘러스-단로스 증후군(콜라겐 이상).

## 시점 셋(바로 쓰는 코드)

### 1. 세 가닥 꼬임

가닥마다 색. 옆에서 길게.

```js
v.setRep('cartoon'); v.setColor('chain');
v.focus('group:chain', { from: [0, 0.3, 1], distance: 1.1 });
```

### 2. 가운데로 향한 글라이신

축을 따라 내려다보면 Gly 가 가운데 모인다.

```js
v.setRep('ballstick');
v.showSite('글라이신(셋째 자리마다)', { dim: true, labels: false, from: [1, 0, 0], distance: 1.6 });
```

### 3. 하이드록시프롤린

수산기(빨간 O)가 바깥을 향한다.

```js
v.setRep('ballstick');
v.showSite('하이드록시프롤린', { dim: true, from: [0, 0, 1], distance: 1.2 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.5 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 실제 콜라겐이 아닌 짧은 합성 펩타이드(30개 아미노산 x 3)다. 원섬유(피브릴)의 엇갈린 배열·교차 결합은 없다.
- 띠 보기에서 세 가닥은 둥근 관으로 그렸다(나선·병풍이 아니라 폴리프롤린 II 나선).

## 흔한 실수

- 콜라겐 삼중나선을 알파 나선 셋이라고 말하기. 가닥 하나하나는 알파 나선보다 훨씬 늘어난 왼쪽 나선이다.

## 출처·사용 허가

- RCSB PDB 1BKV (Kramer RZ, Bella J, Mayville P, Brodsky B, Berman HM. Nat Struct Biol 1999;6:454-457), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Kramer RZ, Bella J, Mayville P, Brodsky B, Berman HM. Nat Struct Biol 1999;6:454-457
- RCSB 항목: https://www.rcsb.org/structure/1BKV
