# 인슐린(A·B 사슬, 이황화 결합 셋, 아연) 쓰는 법

돼지 인슐린 결정의 비대칭 단위: 인슐린 분자 둘(이량체)과 아연 이온 둘. 분자 하나는 A 사슬(21개)과 B 사슬(30개)이 이황화 결합 둘로 이어진 것이다. 사람 인슐린과는 B30 하나만 다르다(돼지 Ala, 사람 Thr).

원본: RCSB PDB 4INS (돼지 인슐린 2Zn 결정 구조, 1.5 Å, X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/insulin/v1/';
const v = await mount(el, { model: M + 'insulin.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | A 사슬(분자 1), B 사슬(분자 1), A 사슬(분자 2), B 사슬(분자 2) | A 사슬(분자 1) 1-21, B 사슬(분자 1) 1-30, A 사슬(분자 2) 1-21, B 사슬(분자 2) 1-30 |
| ion 이온 | 아연 이온(B1), 아연 이온(B2) |  |
| site 자리(강조할 때 보임) | 이황화 결합 셋(분자 1), 이량체 접촉면(B24-B26), 아연 자리(His B10) | 잔기: 이황화 결합 셋(분자 1) = A:CYS6, A:CYS7, A:CYS11, A:CYS20, B:CYS7, B:CYS19; 이량체 접촉면(B24-B26) = B:PHE24, B:PHE25, B:TYR26, D:PHE24, D:PHE25, D:TYR26; 아연 자리(His B10) = B:HIS10, D:HIS10 |

원자 808개(물·결정화 첨가물·수소 뺌), 잔기 102개, 사슬 4개, 결합 828개. 막대공은 모든 원자(806개 원자).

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
| 이황화 결합 셋(분자 1) | `ss` | A6-A11(사슬 안), A7-B7, A20-B19(사슬 사이). 프로인슐린에서 C 펩타이드가 잘려 나가도 두 사슬이 이 다리로 붙어 있다. |
| 이량체 접촉면(B24-B26) | `dimer` | B 사슬 C 끝의 Phe24-Phe25-Tyr26 이 두 분자 사이 역평행 베타 병풍을 만든다. 속효성 인슐린 유사체(리스프로: B28·B29 자리 바꿈, 아스파트: B28 Asp)는 이 근처를 바꿔 이량체·육량체가 빨리 풀리게 했다. |
| 아연 자리(His B10) | `zinc` | B 사슬 10번 히스티딘이 아연에 배위한다. 육량체에서는 세 분자의 His B10 이 아연 하나를 둘러싼다. |

## 수업에서 보여 줄 것

- 프로인슐린 → 인슐린: C 펩타이드가 잘려 나가 A·B 두 사슬이 남고, 이황화 결합으로 붙어 있다(`showSite('이황화 결합 셋(분자 1)')`).
- 단량체·이량체·육량체: 혈액에서 작용하는 것은 단량체. 주사 약물이 육량체로 저장되어 천천히 풀린다.
- 속효성 유사체가 B28·B29 를 바꾸는 까닭(이량체 접촉면).
- B 사슬 중앙 나선과 A 사슬 두 짧은 나선(`setColor('ss')`).

## 시점 셋(바로 쓰는 코드)

### 1. 분자 하나의 두 사슬

분자 2 는 감추고 분자 1 만.

```js
v.isolate(['A 사슬(분자 1)', 'B 사슬(분자 1)']);
v.setRep('cartoon'); v.setColor('chain');
```

### 2. 이황화 결합 셋

노란 황 원자 쌍.

```js
v.setColor('chain');
v.showSite('이황화 결합 셋(분자 1)', { dim: true });
```

### 3. 이량체 접촉면

두 분자의 B 사슬 끝이 마주 붙는다.

```js
v.reset();
v.showSite('이량체 접촉면(B24-B26)', { dim: true, from: [0, 0, 1] });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.5 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 육량체가 아니라 이량체와 아연 둘만이다.
- 돼지 인슐린(사람과 B30 하나 다름).

## 흔한 실수

- A 사슬과 B 사슬이 펩타이드 결합으로 이어졌다고 말하기. 이황화 결합으로 붙어 있다.

## 출처·사용 허가

- RCSB PDB 4INS (Baker EN, Blundell TL, Cutfield JF, et al. Philos Trans R Soc Lond B 1988;319:369-456), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Baker EN, Blundell TL, Cutfield JF, et al. Philos Trans R Soc Lond B 1988;319:369-456
- RCSB 항목: https://www.rcsb.org/structure/4INS
