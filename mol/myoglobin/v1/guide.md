# 미오글로빈(향유고래, 산소 결합형) 쓰는 법

향유고래 미오글로빈. 근육에서 산소를 붙잡아 두는 단백질로, 처음으로 원자 구조가 풀린 단백질(Kendrew 1958)이다. 이 항목은 1.0 Å 원자 분해능 산소 결합형이라 헴 위 O2 까지 보인다.

원본: RCSB PDB 1A6M (산소미오글로빈, 원자 분해능(1.0 Å), X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/myoglobin/v1/';
const v = await mount(el, { model: M + 'myoglobin.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 글로빈 사슬 | 글로빈 사슬 1-151 |
| heme 헴 | 헴 |  |
| ligand 리간드 | 산소 분자 |  |
| site 자리(강조할 때 보임) | 헴 주머니, 헴을 둘러싼 소수성 잔기 | 잔기: 헴 주머니 = A:HIS64, A:HIS93; 헴을 둘러싼 소수성 잔기 = A:THR39, A:LYS42, A:PHE43, A:ARG45, A:HIS64, A:THR67, A:VAL68, A:LEU89, A:SER92, A:HIS93, A:HIS97, A:ILE99, A:TYR103, A:PHE138 |

원자 1249개(물·결정화 첨가물·수소 뺌), 잔기 151개, 사슬 1개, 결합 1283개. 막대공은 모든 원자(1204개 원자).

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
| 헴 주머니 | `heme` | Fe2+ 와 근위 His93(F8) 배위, 그 반대쪽에 O2, O2 와 수소 결합하는 원위 His64(E7). |
| 헴을 둘러싼 소수성 잔기 | `pocket` | 헴에서 4 Å 안 잔기. Leu·Val·Phe·Ile 같은 소수성 잔기가 대부분이라 Fe2+ 가 물에 닿아 Fe3+ 로 산화되지 않는다. |

## 수업에서 보여 줄 것

- 글로빈 접힘: 나선 8개가 헴을 감싸는 모양(`setColor('ss')`). 헤모글로빈 사슬 하나와 거의 같은 모양이다(헤모글로빈 모형과 나란히).
- 헴 주머니 안쪽은 소수성(`setColor('hydrophobicity')`), 겉은 친수성: 물에 잘 녹는 공 모양 단백질의 원리.
- 산소 결합 곡선이 쌍곡선(협동성 없음)인 까닭: 사슬이 하나뿐이라 서로 알릴 상대가 없다. 헤모글로빈(S자)과 비교.
- 근위 His93 과 원위 His64 의 역할.

## 시점 셋(바로 쓰는 코드)

### 1. 나선 여덟 개와 헴

이차구조 색으로 나선이 대부분임을 보인다.

```js
v.setRep('cartoon'); v.setColor('ss');
v.focus('글로빈 사슬', { from: [0, 0, 1], distance: 1.2 });
```

### 2. 헴 주머니(근위·원위 히스티딘과 O2)

자리 잔기를 막대공으로 꺼내 이름표.

```js
v.setColor('chain');
v.showSite('헴 주머니', { dim: true });
```

### 3. 소수성 안, 친수성 겉

겉면을 비치게 하고 소수성 색으로.

```js
v.setColor('hydrophobicity');
v.setRep('surface', { opacity: 0.55, withCartoon: true });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.6 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 원자 분해능 구조라 곁사슬 두 자리(altloc)가 있는 곳이 많다. 첫 번째 자리만 썼다.

## 흔한 실수

- 미오글로빈이 혈액에서 산소를 나른다고 말하기. 근육 세포 안에서 산소를 저장·전달한다.

## 출처·사용 허가

- RCSB PDB 1A6M (Vojtechovsky J, Chu K, Berendzen J, Sweet RM, Schlichting I. Biophys J 1999;77:2153-2174), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Vojtechovsky J, Chu K, Berendzen J, Sweet RM, Schlichting I. Biophys J 1999;77:2153-2174
- RCSB 항목: https://www.rcsb.org/structure/1A6M
