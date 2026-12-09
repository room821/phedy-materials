# 광전·콤프턴·쌍생성 확률 시뮬(interactions-sim) 쓰는 법

물질 하나의 상호작용별 질량 단면적(NIST XCOM)을 에너지 1 keV ~ 100 MeV 에 대해 그리고, 어느 작용이 우세한지 구역을 나눠 보여 준다. 아래에는 교과서의 '세 구역 그림'(흡수체 원자번호 Z 대 광자 에너지, 광전=콤프턴 선과 콤프턴=쌍생성 선)을 원소 15개의 XCOM 값으로 그리고, 지금 물질·에너지를 점으로 찍는다. 혼합물(물·연조직·치밀뼈)은 경계 에너지를 원소 선에 대어 거꾸로 찾은 유효 Z 에 찍는다.

ES 모듈 하나, 외부 라이브러리 없음(SVG). 데이터는 photon-interactions 표. 데이터는 data.js(`export default`) 를 import 로 읽는다(fetch 안 씀, 게시형 아티팩트에서도 열림). options.data 는 이미 읽은 객체나 data.js 주소, 둘 다 받는다. 상대 주소는 페이지 기준으로 푼다.

## 쓰는 법

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/interactions-sim/v1/index.js';
const sim = mount(el, { data: 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/photon-interactions/v1/data.js', material: 'water', energyKeV: 100 });
await sim.ready;
```

| 옵션·손잡이 | 뜻 |
|---|---|
| material | water, soft-tissue, cortical-bone, h, c, o, al, ca, fe, cu, mo, sn, i, ba, gd, w, lead, u |
| energyKeV | 1 ~ 100,000 |
| mode | 'cross' 단면적 로그-로그(기본) / 'fraction' 전체 상호작용 가운데 몫(세로 0~1) |
| showCoherent | 간섭성 산란 곡선(기본 true) |
| showMap | 세 구역 그림(기본 true) |
| controls | false 면 조절 막대 숨김 |
| sim.set / sim.values() | values: { photoelectric, compton, pair, coherent, total (cm²/g), frac: {...}, dominant } |
| partsAt(rows, E_MeV), effectiveZ(bounds, E) | 내보낸 순수 함수 |

## 수업에서 자주 보여 주는 장면

### 1. 진단 영역에서 연조직과 뼈

```js
sim.set({ material: 'soft-tissue', energyKeV: 30, mode: 'fraction' });   // 광전 40 %, 콤프턴 48 %, 간섭성 12 %
sim.set({ energyKeV: 80 });                                              // 콤프턴 92 %
sim.set({ material: 'cortical-bone', energyKeV: 30 });                   // 뼈는 30 keV 에서 광전 약 80 %
```

뼈와 연조직의 광전 몫 차이 = 영상 대조도. kVp 를 올리면 콤프턴이 늘어 대조도가 떨어진다.

### 2. 원자번호에 따른 경계 이동

물 → 아이오딘 → 납 순서로 물질만 바꾸면 위 칸의 음영 구역(콤프턴 우세)이 좁아지고, 아래 칸의 점이 위로 올라간다. 납은 0.56 MeV 까지 광전, 4.75 MeV 부터 쌍생성이 우세하다.

### 3. 쌍생성 문턱

```js
sim.set({ material: 'lead', energyKeV: 1000 });   // 쌍생성 0
sim.set({ energyKeV: 1100 });                     // 1.022 MeV 를 넘어 생기기 시작(0.2 %)
```

## 확인한 것

- 세 구역 그림을 Wikimedia Commons 의 'Dominant Photon-Matter Interaction'(Michael Weinold, CC BY-SA 4.0, 역시 XCOM 값)과 나란히 놓았다(renders/compare-commons-dominance.png). 납 근처 광전=콤프턴 약 0.5 MeV, 콤프턴=쌍생성 4~5 MeV, 낮은 Z 에서 쌍생성 경계가 수십 MeV 로 가는 모양이 같다. 그 그림은 원소마다 별표, 이 부품은 15개 원소를 이은 꺾은선이다.
- 경계 값을 교과서 값과 비교: 물 광전=콤프턴 28 keV(교과서 약 25~30 keV), 납 0.56 MeV(약 0.5 MeV), 납 콤프턴=쌍생성 4.75 MeV(약 5 MeV). 유효 Z: 연조직 7.6, 치밀뼈 13.8(교과서 7.4, 13.8 안팎).
- 위 칸 곡선은 XCOM 표 값을 그대로 이은 것이다(보간 없음, 점 사이 직선).

## 못 보여 주는 것·약점

- 광핵 반응, 전자의 제동복사 등 광자 밖 과정은 없다.
- 세 구역 그림의 선은 원소 15개를 이은 꺾은선이다(H 와 C 사이, U 위는 비어 있음). 유효 Z 는 이 선에서 찾은 값이라 교과서 정의(전자 수 가중 지수 2.94 등)와 소수점이 다를 수 있다.
- 세 구역 그림의 Z 축은 0~100, 에너지는 10 keV ~ 100 MeV 만.
- 화면 폭이 640px 보다 좁으면 글자가 작아진다.

## 흔한 실수

- '우세 = 그것만 일어난다'로 읽는다: 경계에서는 두 작용이 반반이고, 'fraction' 모드로 보면 섞여 있음을 보여 줄 수 있다.
- 콤프턴 질량 단면적이 Z 에 따라 크게 변한다고 생각한다: 수소 빼고 거의 같다(전자 수/질량이 비슷).
- 쌍생성 문턱을 0.511 MeV 로 쓴다: 1.022 MeV(전자 두 개).
