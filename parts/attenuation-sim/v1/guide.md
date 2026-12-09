# 지수 감쇠·반가층 시뮬(attenuation-sim) 쓰는 법

단일 에너지 광자 빔이 판을 지날 때의 투과율 I/I₀ = exp(−μx) 를 그린다. μ 는 photon-attenuation 표(NIST XAAMDI)에서 로그-로그 보간으로 읽은 μ/ρ 에 밀도를 곱한 값이다. 세 칸으로 그린다.

- 왼쪽: 판과 빔. 들어간 10줄 가운데 투과율만큼만 나간다(확률을 그림으로 나타낸 것, 실제 광자 수가 아님).
- 오른쪽: 투과율 곡선, HVL·2 HVL·TVL 표시, 지금 두께의 점. '곡선 남기기'로 비교 곡선(회색 점선)을 4개까지 남긴다.
- 아래: 그 물질의 μ/ρ(실선)·μen/ρ(점선) 대 에너지(로그-로그), 지금 에너지 점. 흡수 끝 턱이 보인다.

ES 모듈 하나, 외부 라이브러리 없음(SVG). 데이터는 data.js(`export default`) 를 import 로 읽는다(fetch 안 씀, 게시형 아티팩트에서도 열림). options.data 는 이미 읽은 객체나 data.js 주소, 둘 다 받는다. 상대 주소는 페이지 기준으로 푼다.

## 쓰는 법

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/attenuation-sim/v1/index.js';
const sim = mount(document.getElementById('sim'), {
  data: 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/photon-attenuation/v1/data.js',   // 생략하면 같은 패키지 안 data.js
  material: 'water', energyKeV: 60,
});
await sim.ready;
```

| 옵션·손잡이 | 뜻 |
|---|---|
| material | photon-attenuation 의 키(water, soft-tissue, cortical-bone, adipose, lung, air, pmma, concrete, aluminium, copper, molybdenum, rhodium, iodine, barium, gadolinium, tungsten, lead) |
| energyKeV | 광자 에너지(막대는 10 keV ~ 10 MeV, set 으로는 1 keV ~ 20 MeV) |
| thicknessCm | 판 두께(투과율을 읽는 자리). null 이면 HVL |
| xMaxCm | 가로축 끝. null 이면 TVL 의 약 1.25배로 자동(에너지를 바꾸면 축도 바뀐다) |
| logY | 세로축 로그(투과율이 직선으로 보임) |
| beam | 'narrow' 좁은 빔, 'broad' 넓은 빔(낮은 원자번호 물질만 B = 1 + μx 근사 곡선) |
| materials | 고를 수 있는 물질 키 배열(줄이고 싶을 때) |
| controls | false 면 내장 조절 막대를 숨기고 set 으로만 움직인다 |
| sim.set({...}) | 옵션을 바꾸고 다시 그림 |
| sim.pin() / sim.clearPins() | 지금 곡선 남기기 / 지우기 |
| sim.values() | { mu_rho, mu_en_rho, mu, density, hvl_cm, tvl_cm, mfp_cm, thickness_cm, transmission } |
| sim.onChange(fn) | 그릴 때마다 values 를 받는다(문제 풀이 화면과 잇기) |
| muAt(rows, E_MeV, col) | 내보낸 순수 함수: 표 보간 |

## 수업에서 자주 보여 주는 장면

### 1. 반가층 정의와 지수 감쇠

물 60 keV 에서 두께 막대를 0 → HVL → 2 HVL → TVL 로 옮기며 1 → 1/2 → 1/4 → 1/10 을 본다. 세로축 로그를 켜면 같은 곡선이 직선이 되고, 기울기가 −μ 다.

```js
sim.set({ material: 'water', energyKeV: 60, thicknessCm: null });   // HVL 3.37 cm
sim.set({ logY: true });
```

### 2. 에너지가 높을수록 잘 뚫는다(같은 물질)

```js
sim.set({ material: 'lead', energyKeV: 140.5, xMaxCm: 2 }); sim.pin();   // Tc-99m: HVL 0.26 mm
sim.set({ energyKeV: 661.7 }); sim.pin();                                // Cs-137: 5.5 mm
sim.set({ energyKeV: 1250 });                                            // Co-60: 10.4 mm
```

xMaxCm 를 고정해야 곡선끼리 같은 축에서 비교된다.

### 3. 원자번호와 밀도(같은 에너지)

100 keV 에서 물 → 치밀뼈 → 알루미늄 → 납. 아래 칸에서 납의 K 끝(88 keV) 위·아래 값을 비교하면 "88 keV 바로 아래 광자가 납을 더 잘 지난다"가 보인다(energyKeV 87 과 89).

### 4. 좁은 빔과 넓은 빔

beam: 'broad' 로 바꾸면 물·연조직 등에서 (1 + μx)exp(−μx) 곡선이 겹친다. 차폐 표의 HVL(예 Cs-137 납 6.5 mm)이 이 시뮬의 좁은 빔 값(5.5 mm)보다 큰 까닭을 설명한다.

## 확인한 것

- 아래 칸 μ/ρ·μen/ρ 곡선을 NIST XAAMDI 의 물·납 그래프와 나란히 놓고 봤다(renders/compare-nist-water.png, compare-nist-lead.png). 납의 M·L·K 끝 자리, μen/ρ 가 100 keV 위에서 μ/ρ 아래로 갈라지는 모양, 3~4 MeV 근처 최소, 물의 μen/ρ 60~80 keV 오목이 같다. NIST 그림은 100 MeV 까지, 이 부품은 표가 있는 20 MeV 까지.
- HVL 은 표 격자 위 값으로 손계산과 같다(Al 30 keV: 0.693/(1.128 x 2.699) = 2.28 mm). 교과서 값과 비교: 납 Tc-99m 0.26 mm(교과서 약 0.3 mm), 납 Co-60 10.4 mm(교과서 차폐값 약 12 mm, 넓은 빔), 물 Co-60 11.0 cm.

## 못 보여 주는 것·약점

- 단일 에너지만. X선관처럼 여러 에너지가 섞인 빔의 HVL·선질 경화는 xray-spectrum-sim 으로 본다.
- 넓은 빔 곡선은 B = 1 + μx 근사다. 실제 빌드업 인자는 물질·에너지·두께·기하에 따라 달라 이 곡선은 '방향'만 보여 준다. 납·텅스텐 등 Z > 13 에서는 그리지 않는다.
- 허파 밀도는 NIST 표의 1.05 g/cm³(조직 자체)다. 공기 찬 허파(약 0.26)는 밀도를 바꿔 계산해야 한다(설명 글에 적어 둠).
- 화면 폭이 640px 보다 좁으면 글자가 10px 아래로 작아진다(최대 1.35배까지만 키움). 휴대폰은 가로로.

## 흔한 실수

- μ/ρ 와 μ 를 섞는다: HVL 은 μ(= μ/ρ x ρ)로 계산한다.
- TVL 을 HVL 의 10배로 착각한다: TVL = 3.32 HVL.
- 흡수 끝 바로 위·아래 값을 한 값으로 다룬다: 표에는 같은 에너지 두 줄이 있다.
- 자동 가로축 상태로 두 곡선을 비교한다: xMaxCm 를 고정한다.
