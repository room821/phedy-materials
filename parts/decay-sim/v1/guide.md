# 방사능 붕괴·방사 평형 시뮬(decay-sim) 쓰는 법

어미 → 딸 두 단계 붕괴를 베이트먼 식으로 계산해 어미·딸 방사능을 시간에 대해 그린다. 처음 어미 방사능을 1, 딸을 0 으로 둔다. 과도 평형(Mo-99/Tc-99m), 영년 평형(Sr-90/Y-90, Ge-68/Ga-68), 평형 없음(딸이 더 오래 삶)을 고르고, 발생기 용리(일정 간격으로 딸을 다 뽑기)를 넣을 수 있다. 반감기는 radionuclides 표(IAEA LiveChart, ENSDF)에서 읽는다. Mo-99 → Tc-99m 은 분기 87.8 %(같은 표에서 계산)를 쓴다.

ES 모듈 하나, 외부 라이브러리 없음(SVG). 데이터는 data.js(`export default`) 를 import 로 읽는다(fetch 안 씀, 게시형 아티팩트에서도 열림). options.data 는 이미 읽은 객체나 data.js 주소, 둘 다 받는다. 상대 주소는 페이지 기준으로 푼다.

딸 방사능 식: A₂(t) = b·A₁(0)·λ₂/(λ₂ − λ₁)·(e^(−λ₁t) − e^(−λ₂t)), b 는 딸로 가는 분기 비율.

## 쓰는 법

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/decay-sim/v1/index.js';
const sim = mount(el, { data: 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/radionuclides/v1/data.js', preset: 'mo99-tc99m' });
await sim.ready;
```

| 옵션·손잡이 | 뜻 |
|---|---|
| preset | 'mo99-tc99m' 과도 평형, 'sr90-y90' 영년 평형, 'ge68-ga68' 영년 평형, 'no-eq' 평형 없음(어미 1 시간·딸 10 시간, 가상의 예) |
| parentHalfLifeH, daughterHalfLifeH | 반감기(시간 단위). 주면 preset 대신 직접 값 |
| branching | 딸로 가는 몫(0~1) |
| spanH | 가로축 끝(시간). 가로축 단위는 초·분·시간·일·년 중 저절로 |
| logY | 세로축 로그(기본 true) |
| elutionEveryH | 0 이면 안 뽑음, 24 면 24 시간마다 딸을 0 으로 |
| sim.values() | { lambda1, lambda2, branching, tmaxH, ratioEq, kind } |
| bateman({ l1, l2, b, A1_0, A2_0 }, t) | 내보낸 순수 함수 |

## 수업에서 자주 보여 주는 장면

### 1. 과도 평형과 Tc-99m 발생기

```js
sim.set({ preset: 'mo99-tc99m' });         // 딸 최대 22.8 시간, 평형에서 딸/어미 0.966
sim.set({ elutionEveryH: 24 });            // 매일 용리: 톱니 모양, 날마다 최대값이 줄어듦
```

로그 축에서 평형 뒤 두 선이 나란히(같은 기울기 = 어미 반감기) 가는 것이 핵심이다.

### 2. 영년 평형

```js
sim.set({ preset: 'sr90-y90' });   // 딸이 어미와 같아짐(30일 축)
```

딸 반감기의 약 7배(7 x 64 시간 ≈ 19 일)면 99 % 이상 찬다. 합 곡선(회색 점선)이 어미의 2배로 간다.

### 3. 평형 없음

```js
sim.set({ preset: 'no-eq', logY: false });
```

어미가 먼저 거의 사라지고, 그 뒤 딸이 제 반감기로 준다.

## 확인한 것

- 영년 평형을 Wikimedia Commons 'Secular eq.png'(Rb-81/Kr-81m, 공공 저작물, 축 글이 페르시아어)와 나란히 놓았다(renders/compare-commons-secular.png). 같은 반감기(4.57 시간, 13.1 초)를 넣으면 딸이 0.1 → 1 로 차오르는 모양과 약 60 초에 거의 평형인 점이 같다.
- Mo-99/Tc-99m: 딸 최대 시각 22.8 시간(교과서 약 23 시간), 평형 딸/어미 0.966(교과서 약 0.96). 분기 87.8 % 는 radionuclides 표에서 계산한 값.
- 식은 λ₁ = λ₂ 일 때 따로 처리했다(A₂ = b·A₁(0)·λt·e^(−λt)).

## 못 보여 주는 것·약점

- 두 단계까지만. Ra-226 → Rn-222 → … 처럼 긴 계열은 없다.
- 방사능은 상대값이다(Bq 단위·처음 양을 넣는 칸 없음).
- 용리는 딸을 한순간에 100 % 뽑는다고 본다(실제 용리 효율 70~90 % 는 넣지 않음).
- 'no-eq' 예는 실제 핵종이 아니라 반감기 1 시간·10 시간의 가상 예다.
- 화면 폭이 640px 보다 좁으면 글자가 작아진다.

## 흔한 실수

- 과도 평형에서 딸이 어미보다 '적다'고 외운다: 분기 1 이면 딸/어미 = λ₂/(λ₂ − λ₁) > 1. Mo-99 는 분기 때문에 0.96.
- 영년 평형과 과도 평형을 반감기 비로 가르지 않는다: 어미가 딸보다 아주 길면(이 부품은 100배 넘으면) 영년.
- 평형을 '방사능이 변하지 않는 상태'로 생각한다: 평형에서도 둘 다 어미 반감기로 준다(영년은 사람 시간으로 거의 안 보일 뿐).
