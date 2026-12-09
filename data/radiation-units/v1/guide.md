# 방사선 단위·상수·ICRP 가중계수·선량한도 표 쓰는 법

방사선물리·방사선관리 첫 단원에 쓰는 숫자를 한곳에 모은 표다. SI 단위와 옛 단위, 환산, 물리 상수(CODATA 2018), ICRP 103 방사선가중계수(w_R)·조직가중계수(w_T, ICRP 60·26 값 나란히), ICRP 선량한도. 숫자는 출판물 값이고 설명 문장은 직접 썼다(ICRP 원문을 옮기지 않음).

## 들어 있는 것

| 칸 | 내용 | 줄 수 |
|---|---|---|
| units | 방사능, 조사선량, 흡수선량, 커마, 등가선량, 유효선량(SI·옛 단위·환산) | 6 |
| derived | 1 R 에 해당하는 공기 커마 8.76 mGy, W_air 33.97 eV | 2 |
| constants | c, h, e, eV, N_A, 전자·양성자·중성자·원자질량단위 정지 에너지, r_e, 톰슨 단면적, hc, 콤프턴 파장 | 13 |
| radiation_weighting_icrp103 · neutron_wR_icrp103 | w_R(광자 1, 전자 1, 양성자 2, 알파 20, 중성자는 에너지 함수) | 5 + 식 3 |
| radiation_weighting_icrp60 | 옛 w_R(중성자 계단식 5·10·20·10·5, 양성자 5) | 9 |
| tissue_weighting | 조직 15개의 w_T(ICRP 103 / 60 / 26) | 15 |
| remainder_tissues_icrp103 | 나머지 조직 14개(성별 하나씩) | 14 |
| dose_limits_icrp | 직업·일반인·임신 작업자·환자 | 9 |

조직가중계수 합은 세 판 모두 1 이다(스크립트가 확인).

## 쓰는 법

```js
const d = (await import('https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/radiation-units/v1/data.js')).default;   // fetch 대신 import(게시형 아티팩트에서도 열림)
// 유효선량 E = Σ w_T · H_T
const H = { '허파(폐)': 10, '위': 2 };   // mSv
const E = d.tissue_weighting.reduce((s, r) => s + (H[r.tissue_ko] || 0) * r.w_T_icrp103, 0);   // 1.44 mSv
// 중성자 w_R(ICRP 103)
const wR_n = (E) => E < 1 ? 2.5 + 18.2 * Math.exp(-(Math.log(E) ** 2) / 6)
  : E <= 50 ? 5.0 + 17.0 * Math.exp(-(Math.log(2 * E) ** 2) / 6) : 2.5 + 3.25 * Math.exp(-(Math.log(0.04 * E) ** 2) / 6);
```

수업용 표는 tissue_weighting 을 ICRP 103 / 60 두 칸으로 나란히 보여 주면 "생식샘 0.20 → 0.08, 젖가슴 0.05 → 0.12" 같은 변화가 바로 보인다.

## 시험에 자주 나오는 것

- 1 Ci = 3.7 x 10¹⁰ Bq(정확값), 1 mCi = 37 MBq. 1 R = 2.58 x 10⁻⁴ C/kg. 1 Gy = 100 rad, 1 Sv = 100 rem.
- 흡수선량(Gy) → 등가선량(Sv): 방사선 종류(w_R). 등가선량 → 유효선량(Sv): 조직(w_T).
- 커마와 흡수선량은 단위가 같지만 다른 양이다(커마는 넘겨준 에너지, 흡수선량은 그 자리에 남은 에너지). 전자평형이면 같다(제동복사 무시).
- ICRP 103 w_T: 0.12(적색골수·결장·허파·위·젖가슴·나머지), 0.08(생식샘), 0.04(방광·식도·간·갑상샘), 0.01(뼈 표면·뇌·침샘·피부).
- ICRP 103 선량한도: 직업 유효선량 5년 평균 20 mSv/년(한 해 50 mSv 넘지 않음), 일반인 1 mSv/년. 수정체 직업 한도는 ICRP 118(2012)이 150 → 20 mSv/년으로 낮췄다.
- 방사선방어 세 원칙: 정당화, 최적화(ALARA), 선량한도. 환자 의료 피폭에는 선량한도가 없고 진단참고준위(DRL)를 쓴다.
- 전자 정지 에너지 0.511 MeV → 쌍생성 문턱 1.022 MeV. E(keV) = 1.24 / λ(nm).

## 못 하는 것·주의

- 국내 법령(원자력안전법 시행령 별표, 진단용 방사선 발생장치의 안전관리에 관한 규칙)의 한도는 넣지 않았다. 국내 값은 ICRP 권고와 다를 수 있으니(특히 수정체) 국가시험 문제는 법령 원문으로 확인한다.
- 운영량(Hp(10), H*(10))과 선량환산계수(ICRP 116)는 없다.
- 1 R ≈ 8.76 mGy(공기 커마)는 W_air 로 계산한 값이다. 교과서에 흔한 "1 R ≈ 0.876 rad(공기)" 와 같은 값이고, 연조직 흡수선량으로는 약 0.96 rad(f 인자)라 따로 다룬다.

## 출처

- ICRP Publication 103 (2007), Ann. ICRP 37(2-4): w_R, w_T, 선량한도.
- ICRP Publication 60 (1991), ICRP Publication 26 (1977): 옛 가중계수.
- ICRP Publication 118 (2012): 수정체 한도.
- CODATA 2018 권장값, NIST https://physics.nist.gov/cuu/Constants/ (공공 자료). 2019 SI 정의값은 exact: true.
- ICRU Report 90 (2016): W_air = 33.97 eV.
- 2026-12-09 정리.
