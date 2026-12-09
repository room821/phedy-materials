# 특성 X선 에너지·흡수 끝 표 쓰는 법

X선관 양극(W, Mo, Rh, Cu), 차폐(Pb), 조영제(I, Ba, Gd) 원소 8개의 K·L 특성 X선 에너지와 K·L 흡수 끝 에너지다. NIST X선 전이 에너지 데이터베이스(표준 참조 자료 128)에서 받았다. 측정값(direct)이 있으면 그 값을, 없으면 combined, 그것도 없으면 이론값을 썼고 value_from 칸에 적었다(109 줄 가운데 108 줄이 direct 측정값, Cu L1 흡수 끝 하나만 combined). 공공 저작물(미국 정부).
W·Mo·Rh 의 K 선끼리 세기 비(K_relative_intensity)를 IAEA LiveChart(ENSDF) 붕괴 자료에서 따로 넣었다. xray-spectrum-sim 이 이 표를 읽는다.

## 들어 있는 것

원소마다 Kα2(KL2), Kα1(KL3), Kβ3(KM2), Kβ1(KM3), Kβ2(KN2·KN3, 있는 것만), K 흡수 끝, Lα1·Lα2·Lβ1·Lγ1, L1·L2·L3 흡수 끝.

| 원소 | Kα1 (keV) | Kβ1 (keV) | K 흡수 끝 (keV) | 쓰임 |
|---|---|---|---|---|
| W(74) | 59.32 | 67.25 | 69.51 | 진단 X선관 양극 |
| Mo(42) | 17.48 | 19.61 | 20.00 | 유방촬영 양극·여과 |
| Rh(45) | 20.22 | 22.72 | 23.22 | 유방촬영 양극·여과 |
| Cu(29) | 8.05 | 8.91 | 8.98 | 결정학 X선관, 여과 |
| Pb(82) | 74.97 | 84.94 | 88.01 | 차폐 |
| I(53) | 28.61 | 32.30 | 33.17 | 요오드 조영제 |
| Ba(56) | 32.19 | 36.38 | 37.45 | 바륨 조영제 |
| Gd(64) | 43.00 | 48.70 | 50.23 | MRI 조영제, 증감지(Gd₂O₂S) |

K 선 세기 비(Kα1 = 1): W 는 Kα2 0.576, Kβ1·3 0.331, Kβ2 0.091(Ta-182 → W-182). Mo 는 0.525·0.262·0.040(Tc-95 → Mo-95). Rh 는 0.528·0.272·0.045(Pd-103 → Rh-103).

## 쓰는 법

```js
const d = (await import('https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/xray-lines/v1/data.js')).default;   // fetch 대신 import(게시형 아티팩트에서도 열림)
const W = d.rows.filter((r) => r.element === 'W' && !r.is_edge);   // W 의 선들
const kEdge = d.rows.find((r) => r.element === 'W' && r.transition_iupac === 'K edge').energy_keV;   // 69.51
```

스펙트럼 그림에 세로선으로 긋거나, 원소를 행·선 종류를 열로 한 표로 보여 준다. 흡수 끝은 attenuation 표의 턱과 같은 에너지라 둘을 겹쳐 보여 주면 좋다.

## 시험에 자주 나오는 것

- 특성 X선은 안쪽 껍질 빈자리를 바깥 전자가 채우며 낸다. 에너지 = 두 껍질 결합에너지 차이라 원소마다 정해진 값(선 스펙트럼).
- 관전압이 K 결합에너지보다 높아야 K 선이 나온다: 텅스텐은 69.5 kVp 넘어야 K 선. 그래서 60 kVp 에서는 텅스텐 K 선이 없다.
- 언제나 K 흡수 끝 > Kβ > Kα. Kα 는 L → K, Kβ 는 M(또는 N) → K.
- 모즐리 법칙: 특성 X선 진동수의 제곱근은 Z 에 비례(√f ∝ Z − 1). 위 표의 Kα 로 직접 확인할 수 있다.
- 유방촬영은 Mo·Rh 의 Kα(17.5·20.2 keV)를 쓰고, 같은 원소 여과판의 K 끝(20.0·23.2 keV)이 그 위 에너지를 깎아 낸다.
- 조영제 K 끝(I 33.2, Ba 37.4 keV)이 진단 빔 평균 에너지 근처에 있어 대비가 크다.

## 못 하는 것·주의

- Kα1 과 Kα2 는 0.1~2 keV 차이라 보통 검출기로는 하나로 보인다.
- L 선 세기 비, M 선은 없다.
- K 선 세기 비는 방사성 붕괴(전자포획·내부전환)에서 생긴 K 빈자리 기준이다. X선관에서도 K 선끼리의 비는 거의 같지만, 특성선과 제동복사의 비는 이 표로 정할 수 없다.

## 출처

Deslattes, R.D., Kessler, E.G. Jr., Indelicato, P., de Billy, L., Lindroth, E., Anton, J., Coursey, J.S., Schwab, D.J., Chang, C., Sukumar, R., Olsen, K., and Dragoset, R.A. (2005), X-ray Transition Energies (version 1.2), NIST, DOI 10.18434/T4859Z. https://physics.nist.gov/PhysRefData/XrayTrans/Html/search.html (2026-12-09 받음). K 선 세기 비: IAEA LiveChart of Nuclides API(ENSDF), Ta-182·Tc-95·Pd-103 decay_rads.
