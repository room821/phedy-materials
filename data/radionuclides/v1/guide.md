# 의료·방사선방어 핵종 표 쓰는 법

핵의학·방사선치료·방사선방어 수업에 자주 나오는 핵종 27개의 반감기, 붕괴 방식(분기 비율), 딸 핵종, 주요 방출선(에너지·수율)이다. IAEA LiveChart of Nuclides API 로 받았고 원자료는 ENSDF 평가 자료다(NNDC NuDat 와 같은 원자료). 핵종마다 ENSDF 평가자와 평가 기준일을 ensdf_ref·ensdf_cutoff 칸에 남겼다.
시뮬 부품 decay-sim 이 반감기를 이 표에서 읽는다.

## 들어 있는 것

| 쓰임 | 핵종 |
|---|---|
| SPECT·감마카메라 | Tc-99m, I-123, Tl-201, In-111, Xe-133 |
| PET | F-18, C-11, N-13, O-15, Ga-68 |
| 치료 | I-131, Lu-177, Y-90, Ra-223, Sr-89, I-125(근접), Ir-192(근접), Co-60(원격) |
| 발생기 어미 | Mo-99(→Tc-99m), Sr-90(→Y-90), Ge-68 은 Ga-68 항목의 parent_generator 에 반감기만 |
| 교정·방어·자연 | Cs-137, Am-241, Ra-226, Rn-222, K-40, C-14, H-3 |

한 핵종 모양:

```json
{ "id": "Tc-99m", "Z": 43, "A": 99, "isomer_level_keV": 142.68, "half_life": 6.0072, "half_life_unit": "h", "half_life_s": 21625.9,
  "decay_modes": [{ "mode": "IT", "percent": 99.9963, "daughter": "Tc-99" }, ...],
  "emissions": [{ "type": "gamma", "energy_keV": 140.511, "yield_percent": 89.0 }, ...] }
```

- emissions 의 type: gamma(감마선), xray(딸 원자의 K X선), beta-(평균·최대 에너지), beta+(평균 에너지·최대 에너지), alpha, annihilation(소멸 광자 511 keV, 양전자 수율 x2).
- 수율 1 % 이상만 넣었다. 내부전환 전자·오제 전자는 뺐다(I-125 의 오제 전자처럼 생물학적으로 중요한 것도 빠져 있다).
- half_life_unit: s, m(분), h, d, Y(년).
- Mo-99 의 to_metastable: 베타 붕괴 가운데 Tc-99m 준위에 닿는 몫을 이 표의 베타·감마(내부전환 포함) 수율로 더해 87.8 % 로 계산했다(교과서 값 약 87~88 %).
- Cs-137 의 to_metastable: Ba-137m 으로 94.7 %, Ba-137m 반감기 2.552 분. 661.7 keV(85.1 %)는 Ba-137m 이 내지만 Cs-137 붕괴당 수율로 적는 관례를 따랐다.

## 쓰는 법

```js
const d = (await import('https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/radionuclides/v1/data.js')).default;   // fetch 대신 import(게시형 아티팩트에서도 열림)
const tc = d.nuclides.find((n) => n.id === 'Tc-99m');
const lambda = Math.LN2 / tc.half_life_s;          // 붕괴 상수 s^-1
const A = (A0, t_s) => A0 * Math.exp(-lambda * t_s);  // 6시간 뒤 A0 의 약 절반
```

표로 보여 줄 때는 반감기를 half_life + half_life_unit 그대로 쓰고(교과서와 같은 단위), 계산할 때는 half_life_s 를 쓴다.

## 시험에 자주 나오는 것

- 붕괴 상수 λ = 0.693/T½, 평균 수명 τ = 1/λ = 1.443 T½, A = λN.
- Tc-99m: 6.01 시간, IT, 140.5 keV(89 %). 영상에 좋은 까닭: 감마 에너지가 감마카메라에 알맞고 베타가 없음, 반감기가 검사 시간에 맞음, 발생기로 얻음.
- PET 핵종은 모두 양전자 방출, 소멸 광자 511 keV 두 개가 반대 방향. 반감기 순서 O-15(2.04 분) < N-13(9.96 분) < C-11(20.4 분) < Ga-68(67.7 분) < F-18(109.8 분).
- I-131: 8.02 일, β−(평균 192 keV) + 364 keV 감마(81.5 %), 치료와 영상 둘 다.
- Co-60: 5.27 년, 1.17·1.33 MeV 감마 두 개. Cs-137: 30.1 년, 662 keV. Ir-192: 73.8 일, 평균 약 380 keV.
- Mo-99(65.9 시간)/Tc-99m(6.01 시간): 과도 평형, 딸 최대 약 23 시간 뒤. Sr-90(28.9 년)/Y-90(64 시간), Ge-68/Ga-68: 영년 평형.
- 알파: Am-241 5.49 MeV, Ra-226 4.78 MeV, Rn-222 5.49 MeV. Ra-223 은 알파 치료.
- 몸 안 자연 방사능: K-40(1.25 x 10⁹ 년, 1,461 keV 감마), C-14(5,700 년, 약한 베타).
- H-3: 12.3 년, 베타 평균 5.7 keV(아주 약함).

## 못 하는 것·주의

- 딸 핵종의 반감기는 표에 있는 핵종끼리만 이어진다(Tc-99, Ba-137m, Ge-68 빼고는 딸 항목이 따로 없다).
- 방출선은 1 % 이상만이라 붕괴도 전체가 아니다. 붕괴 도식 전체는 원자료(LiveChart, NuDat)에서 본다.
- 베타 최대 에너지는 β− 만 원자료 값이고, β+ 최대 에너지는 전자포획 에너지에서 1,022 keV 를 뺀 값이다.
- 평가 자료는 해마다 고쳐진다. 소수점 아래 넷째 자리는 교과서와 다를 수 있다.

## 출처

IAEA Nuclear Data Section, LiveChart of Nuclides, API https://nds.iaea.org/relnsd/v1/data (fields=ground_states, decay_rads, levels; 2026-12-09 받음). 원자료 ENSDF(Evaluated Nuclear Structure Data File), 각 핵종의 평가자는 data.json(data.js) 의 ensdf_ref.
