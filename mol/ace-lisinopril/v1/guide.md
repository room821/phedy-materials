# 안지오텐신 전환효소 + 리시노프릴(ACE 억제제) 쓰는 법

레닌-안지오텐신계의 효소. 안지오텐신 I(10개 아미노산) 끝 두 개를 잘라 혈관 수축 호르몬 안지오텐신 II 를 만들고, 혈관 이완 물질 브래디키닌을 분해한다. ACE 억제제(-pril)의 표적. 이 구조는 혈압약 리시노프릴이 활성 자리에 앉은 모습이다.

원본: RCSB PDB 1O86 (사람 안지오텐신 전환효소(고환형 tACE)와 리시노프릴, X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/ace-lisinopril/v1/';
const v = await mount(el, { model: M + 'ace-lisinopril.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | ACE 사슬 | ACE 사슬 40-617 |
| ligand 리간드 | GLN, 리시노프릴 |  |
| ion 이온 | 아연 이온, 염화 이온(ACE 1), 염화 이온(ACE 2) |  |
| site 자리(강조할 때 보임) | 아연 활성 자리(HEXXH), 리시노프릴 결합 주머니, 염화 이온 자리 둘 | 잔기: 아연 활성 자리(HEXXH) = A:HIS383, A:GLU384, A:HIS387, A:GLU411; 리시노프릴 결합 주머니 = A:GLU162, A:GLN281, A:HIS353, A:ALA354, A:HIS383, A:GLU384, A:HIS387, A:GLU411, A:PHE457, A:LYS511, A:PHE512, A:HIS513, A:TYR520, A:TYR523; 염화 이온 자리 둘 = A:ARG186, A:ARG489, A:ARG522 |

원자 4692개(물·결정화 첨가물·수소 뺌), 잔기 574개, 사슬 1개, 결합 4829개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(995개 원자).

## 보기와 색

- 보기: `v.setRep('cartoon')` 띠(알파 나선 = 넓은 리본, 베타 병풍 = 화살표, 고리 = 가는 관) | `'ballstick'` 막대공 | `'surface'` 분자 겉면(용매 배제 겉면, 탐침 1.4 Å).
  리간드·헴·이온·당사슬은 세 보기 모두에서 막대공으로 보인다. 겉면은 고분자만으로 떠서 결합 주머니가 움푹 보이고 리간드가 그 안에 앉는다.
  `v.setRep('surface', { opacity: 0.45, withCartoon: true })` 처럼 겉면을 비치게 하고 띠를 같이 볼 수 있다.
  막대공 보기는 결합 자리 둘레 잔기만 원자로 그리고, 나머지는 띠를 옅게 같이 보인다(파일 크기 때문).
- 색: `v.setColor('chain')` 사슬(기본) | `'element'` 원소(CPK) | `'ss'` 이차구조(나선 자홍, 병풍 노랑, 고리 회색; DNA 는 염기 A 빨강·T 파랑·G 초록·C 노랑) | `'hydrophobicity'` 소수성(Kyte-Doolittle, 주황 = 소수성, 파랑 = 친수성, 흰색 = 중간).
  사슬 색에서 리간드는 원소 색에 탄소만 리간드 색으로 칠한다.

## 자리(sites)

`v.showSite('<이름>')` 로 그 자리 잔기를 막대공으로 꺼내 색칠하고 이름표를 단 뒤 그쪽으로 시점을 옮긴다. `v.clearSite()` 로 되돌린다.

| 자리 | 열쇠(key) | 설명 |
|---|---|---|
| 아연 활성 자리(HEXXH) | `zinc` | His383·His387(HEMGH 모티프)과 Glu411 이 Zn2+ 를 붙잡고, Glu384 가 물 분자를 활성화해 펩타이드 결합을 끊는다. 안지오텐신 I 의 끝 두 아미노산(His-Leu)을 잘라 안지오텐신 II 를 만든다. |
| 리시노프릴 결합 주머니 | `pocket` | 리시노프릴이 기질(안지오텐신 I 끝)을 흉내 내어 S1·S1'·S2' 주머니에 앉는다. 프롤린 끝 카복실기 ↔ Lys511·Tyr520, 가운데 카복실기 ↔ Zn2+, 페닐프로필기 → S1 주머니, 라이신 아민 ↔ Glu162. |
| 염화 이온 자리 둘 | `chloride` | ACE 는 염화 이온이 있어야 잘 일한다. Cl2(Arg522 근처)가 활성 자리 가까이에서 기질 결합을 돕는다. |

## 수업에서 보여 줄 것

- 효소 속 깊은 틈의 아연 활성 자리(`showSite('아연 활성 자리(HEXXH)')`).
- 기질 흉내 약물: 리시노프릴이 안지오텐신 I 끝(Phe-His-Leu)을 닮아 주머니마다 들어맞는다(`showSite('리시노프릴 결합 주머니')`).
- 약리: ACE 억제 → 안지오텐신 II 감소(혈관 확장, 알도스테론 감소) + 브래디키닌 증가(마른기침, 혈관부종 부작용).
- 카토프릴(티올기)·에날라프릴(전구약물) 과 비교: 모두 아연을 붙잡는 기를 가진다.

## 시점 셋(바로 쓰는 코드)

### 1. 효소 전체와 틈 속 약물

겉면을 비치게 해 속 약물을 본다.

```js
v.setRep('surface', { opacity: 0.45, withCartoon: true });
v.focus('group:chain', { from: [0, 0, 1], distance: 1.2 });
```

### 2. 아연과 HEXXH

His·His·Glu 가 아연을 붙잡음.

```js
v.setRep('cartoon');
v.showSite('아연 활성 자리(HEXXH)', { dim: true });
```

### 3. 리시노프릴을 붙잡는 잔기

주머니 잔기 이름표.

```js
v.setRep('cartoon');
v.showSite('리시노프릴 결합 주머니', { dim: true, distance: 2.4 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.8 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 체세포형 ACE 의 C 영역에 해당하는 고환형 ACE 다(체세포형은 N·C 두 영역).
- 막에 박힌 끝(막관통 부분)은 없다.

## 흔한 실수

- ACE 억제제가 안지오텐신 II 수용체를 막는다고 말하기. 그것은 ARB(-sartan)다.

## 출처·사용 허가

- RCSB PDB 1O86 (Natesh R, Schwager SLU, Sturrock ED, Acharya KR. Nature 2003;421:551-554), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Natesh R, Schwager SLU, Sturrock ED, Acharya KR. Nature 2003;421:551-554
- RCSB 항목: https://www.rcsb.org/structure/1O86
