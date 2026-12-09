# 광자 상호작용별 단면적 표(XCOM) 쓰는 법

NIST XCOM 에서 받은 상호작용별 질량 단면적(cm²/g)이다. 간섭성(레일리) 산란, 비간섭성(콤프턴) 산란, 광전 흡수, 쌍생성(핵 전기장), 삼중쌍생성(전자 전기장), 전체 감쇠(간섭성 포함·뺌) 일곱 칸. 물질 18종, 1 keV ~ 100 MeV, XCOM 표준 격자(전체 1,193 줄). 공공 저작물(미국 정부).
dominance_boundaries 에는 두 작용이 같아지는 에너지를 이 표에서 계산해 넣었다(교과서 '세 구역 그림'의 선).
시뮬 부품 interactions-sim 이 이 표를 읽는다.

## 들어 있는 것

| 키 | 물질 | Z |
|---|---|---|
| water, soft-tissue, cortical-bone | 물, 연조직(ICRU-44), 치밀뼈(ICRU-44) | 혼합물(무게 비율은 NIST XAAMDI Table 2) |
| h, c, o, al, ca, fe, cu | 수소, 탄소, 산소, 알루미늄, 칼슘, 철, 구리 | 1, 6, 8, 13, 20, 26, 29 |
| mo, sn, i, ba, gd, w, lead, u | 몰리브데넘, 주석, 아이오딘, 바륨, 가돌리늄, 텅스텐, 납, 우라늄 | 42, 50, 53, 56, 64, 74, 82, 92 |

한 줄: `[E_MeV, 간섭성, 콤프턴, 광전, 쌍생성_핵, 쌍생성_전자, 전체(간섭성 포함), 전체(간섭성 뺌), 끝 표시]`. 끝 표시가 있는 줄(예 "82 K")은 흡수 끝 바로 위 값이다.

## 우세 경계(이 표에서 계산한 값)

| 물질 | 광전 = 콤프턴 | 콤프턴 = 쌍생성 |
|---|---|---|
| 물 | 28 keV | 24 MeV |
| 연조직 | 28 keV | 24 MeV |
| 치밀뼈 | 55 keV | 17 MeV |
| 알루미늄(13) | 52 keV | 15 MeV |
| 아이오딘(53) | 286 keV | 6.1 MeV |
| 텅스텐(74) | 467 keV | 5.0 MeV |
| 납(82) | 556 keV | 4.75 MeV |

표 격자 사이를 로그-로그 직선으로 보간해 찾은 값이라 둘째 자리쯤은 계산 방법에 따라 다를 수 있다. 높은 Z 는 흡수 끝 때문에 광전과 콤프턴이 여러 번 엇갈려서, 광전이 마지막으로 콤프턴 아래로 내려가는 점을 썼다.

## 쓰는 법

```js
import { partsAt } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/interactions-sim/v1/index.js';
const d = (await import('https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/photon-interactions/v1/data.js')).default;   // fetch 대신 import(게시형 아티팩트에서도 열림)
const p = partsAt(d.materials.water.rows, 0.06);   // 60 keV
p.frac.compton   // 전체 상호작용 가운데 콤프턴 몫(약 0.86)
```

그래프는 가로·세로 로그 눈금. 쌍생성은 1.022 MeV 아래에서 0 이라 로그 그래프에서는 그 점부터 그린다.

## 시험에 자주 나오는 것

- 광전 효과: 낮은 에너지·높은 Z 에서 우세, 대략 Z³/E³(질량 단면적은 Z³ 근처, 원자당은 Z⁴~Z⁵). 영상 대조도의 근원이고 환자 선량이 커진다.
- 콤프턴 산란: 진단 영역(약 30 keV 이상)부터 수 MeV 까지 연조직에서 우세. 전자 밀도에 비례해 Z 와 거의 상관없다(수소 빼고 질량 단면적이 비슷함). 산란선 때문에 대조도가 떨어지고 작업자 피폭의 주 원인.
- 쌍생성: 문턱 1.022 MeV, 높은 에너지·높은 Z 에서 우세, 대략 Z 에 비례(원자당 Z²). 소멸 광자 511 keV 두 개.
- 간섭성 산란: 에너지를 잃지 않음, 낮은 에너지에서 몇 % 정도.
- 물의 광전=콤프턴 약 25~30 keV, 납 약 0.5 MeV, 납의 콤프턴=쌍생성 약 5 MeV 는 그림 읽기 문제로 자주 나온다.

## 못 하는 것·주의

- 광핵 반응(수 MeV 이상의 (γ,n))은 XCOM 에 없다.
- 혼합물의 유효 Z 는 interactions-sim 이 경계 에너지를 원소 곡선에 대어 거꾸로 찾는다(물·연조직 약 7.5, 치밀뼈 약 13.8). 교과서마다 유효 Z 정의가 달라 소수점 값은 다를 수 있다.
- 원소는 15개뿐이라 세 구역 그림의 선은 그 점들을 이은 꺾은선이다.

## 출처

Berger, M.J., Hubbell, J.H., Seltzer, S.M., Chang, J., Coursey, J.S., Sukumar, R., Zucker, D.S., and Olsen, K. (2010), XCOM: Photon Cross Section Database (version 1.5), NIST, DOI 10.18434/T48G6X. https://physics.nist.gov/PhysRefData/Xcom/html/xcom1.html (2026-12-09 받음, 웹 양식에 원소 번호·무게 비율을 넣어 받은 결과).
