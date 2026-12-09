# 광자 질량감쇠계수 표 쓰는 법

NIST XAAMDI(Hubbell·Seltzer, 표준 참조 자료 126)의 μ/ρ(질량감쇠계수)와 μen/ρ(질량에너지흡수계수)를 물질 17종에 대해 담은 표다. 값은 NIST 평가값(이론 계산 기반)이며 측정값이 아니다. 미국 정부 저작물이라 공공 저작물이다(출처 표시 권장).
시뮬 부품 attenuation-sim 과 xray-spectrum-sim 이 이 표를 읽는다.

## 들어 있는 것

| 키 | 물질 | 밀도(g/cm³, NIST 표) | 비고 |
|---|---|---|---|
| water | 물(액체) | 1.00 | |
| soft-tissue | 연조직(ICRU-44) | 1.06 | |
| cortical-bone | 치밀뼈(ICRU-44) | 1.92 | Ca·P 가 있어 K 흡수 끝이 4 keV 근처 |
| adipose | 지방조직(ICRU-44) | 0.95 | |
| lung | 허파 조직(ICRU-44) | 1.05 | 조직 자체 밀도. 공기 찬 허파는 약 0.26 |
| air | 공기(건조, 해수면) | 0.001205 | |
| pmma | PMMA(아크릴) | 1.19 | 팬텀 재료 |
| concrete | 콘크리트(보통) | 2.30 | 차폐벽 |
| aluminium | 알루미늄 Al | 2.699 | 여과판, 반가층 측정 |
| copper | 구리 Cu | 8.96 | 여과판 |
| molybdenum | 몰리브데넘 Mo | 10.22 | 유방촬영 양극·여과판 |
| rhodium | 로듐 Rh | 12.41 | 유방촬영 양극·여과판 |
| iodine | 아이오딘 I | 4.93 | 조영제(K 끝 33.2 keV) |
| barium | 바륨 Ba | 3.50 | 조영제(K 끝 37.4 keV) |
| gadolinium | 가돌리늄 Gd | 7.90 | MRI 조영제, 형광판(K 끝 50.2 keV) |
| tungsten | 텅스텐 W | 19.3 | 양극, 차폐(K 끝 69.5 keV) |
| lead | 납 Pb | 11.35 | 차폐(K 끝 88.0 keV) |

에너지 범위 1 keV ~ 20 MeV, 물질마다 36~59 줄(전체 804 줄). 흡수 끝에서는 같은 에너지가 두 줄 있다: 앞 줄은 끝 바로 아래, 뒤 줄(edge 칸에 "K" 등)은 끝 바로 위 값이다.

data.json 모양(같은 내용이 data.js 에 `export default {...}` 로도 있다. 게시형 아티팩트처럼 fetch 가 막힌 곳에서는 data.js 를 import 한다):

```json
{ "columns": ["energy_MeV", "mu_rho_cm2_g", "mu_en_rho_cm2_g", "edge"],
  "materials": { "water": { "name_ko": "물(액체)", "density_g_cm3": 1.0, "Z": null, "rows": [[0.001, 4078, 4065, null], ...] }, ... } }
```

## 쓰는 법

표 사이 값은 로그-로그 직선으로 보간한다(NIST 권장 방식). attenuation-sim 이 내보내는 `muAt(rows, E_MeV, col)` 을 그대로 써도 된다.

```js
import { muAt } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/attenuation-sim/v1/index.js';
const d = (await import('https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/photon-attenuation/v1/data.js')).default;   // fetch 대신 import(게시형 아티팩트에서도 열림)
const pb = d.materials.lead;
const mu = muAt(pb.rows, 0.1405, 1) * pb.density_g_cm3;   // Tc-99m 140.5 keV, 선감쇠계수 cm^-1
const hvl_mm = Math.LN2 / mu * 10;                          // 약 0.26 mm
```

그래프는 가로·세로 둘 다 로그 눈금으로 그린다. 끝 두 줄을 그대로 이으면 수직으로 뛰는 턱이 저절로 그려진다.

## 이 표로 바로 나오는 값(좁은 빔, 단일 에너지)

| 물질·에너지 | HVL |
|---|---|
| Al, 30 keV | 2.28 mm |
| Al, 60 keV | 9.25 mm |
| 물, 60 keV | 3.37 cm |
| 물, 1.25 MeV(Co-60 평균) | 11.0 cm |
| 납, 140.5 keV(Tc-99m) | 0.26 mm |
| 납, 661.7 keV(Cs-137) | 5.5 mm |
| 납, 1.25 MeV(Co-60) | 10.4 mm |
| 콘크리트, 1.25 MeV | 5.2 cm |

교과서·차폐 표에 흔히 나오는 납 6.5 mm(Cs-137), 12 mm(Co-60), 콘크리트 6.2 cm(Co-60)는 넓은 빔(산란 포함) 값이라 위 표보다 크다. 이 차이가 좁은 빔과 넓은 빔의 차이다.

## 시험에 자주 나오는 것

- μ(선감쇠계수, cm⁻¹) = (μ/ρ) x ρ. HVL = 0.693/μ, TVL = 2.303/μ = 약 3.32 HVL, 평균자유행로 = 1/μ.
- 같은 물질이면 μ/ρ 는 밀도와 상관없다(물과 얼음, 물과 수증기가 같다). 허파는 μ/ρ 는 연조직과 비슷하지만 밀도가 낮아 μ 가 작다.
- 광전 효과 영역에서 μ/ρ 는 대략 Z³/E³ 에 비례한다. 그래서 뼈·조영제·납은 낮은 에너지에서 대비가 크다.
- 흡수 끝 바로 위에서 μ/ρ 가 갑자기 커진다(K 껍질 전자를 떼어 낼 수 있게 되어서). 아이오딘 33.2 keV, 바륨 37.4 keV 가 조영제로 좋은 까닭, 납 앞치마가 88 keV 바로 아래에서 상대적으로 약해지는 까닭.
- μen/ρ 는 흡수되어 남는 에너지(선량)에 쓰고, μ/ρ 는 빔이 얼마나 줄어드는지(투과·차폐)에 쓴다. 콤프턴 영역에서 둘의 차이는 산란 광자가 가지고 나가는 에너지다.
- 연조직의 μ/ρ 는 약 30 keV 아래에서 광전, 그 위로 콤프턴이 주로 정한다.

## 못 하는 것·주의

- 20 MeV 위는 없다(XCOM 데이터 photon-interactions 은 100 MeV 까지).
- 혼합물 밀도는 NIST 표의 대표값이다. 실제 뼈·허파·콘크리트 밀도는 사람·제품마다 다르다.
- 이 표는 좁은 빔 계수다. 빌드업(넓은 빔) 값은 없다.
- 조영제는 순수 원소 값이다. 실제 조영제 용액은 무게 비율로 섞어 계산해야 한다(μ/ρ 혼합 = Σ w_i (μ/ρ)_i).

## 출처

Hubbell, J.H. and Seltzer, S.M. (2004), Tables of X-Ray Mass Attenuation Coefficients and Mass Energy-Absorption Coefficients (version 1.4), NIST, DOI 10.18434/T4D01F. https://physics.nist.gov/PhysRefData/XrayMassCoef/ (2026-12-09 받음). 화합물 조성은 ICRU Report 44.
