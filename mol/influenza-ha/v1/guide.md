# 인플루엔자 헤마글루티닌(HA 삼량체 + 시알산 수용체) 쓰는 법

인플루엔자 바이러스 겉의 헤마글루티닌(HA) 삼량체. 원체마다 HA1(머리: 시알산 수용체 결합)과 HA2(줄기: 막 융합)로 되어 있다. 이 결정은 H3 아형(X-31, 1968 홍콩형 계열)에 수용체 유사체 시알릴락토스가 붙은 것이다.

원본: RCSB PDB 1HGG (인플루엔자 헤마글루티닌(H3)과 시알릴락토스, X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/influenza-ha/v1/';
const v = await mount(el, { model: M + 'influenza-ha.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | HA1(원체 1), HA2(원체 1), HA1(원체 2), HA2(원체 2), HA1(원체 3), HA2(원체 3) | HA1(원체 1) 1-328, HA2(원체 1) 1-175, HA1(원체 2) 1-328, HA2(원체 2) 1-175, HA1(원체 3) 1-328, HA2(원체 3) 1-175 |
| ligand 리간드 | 시알릴락토스(수용체 자리, 원체 1), 시알릴락토스(두 번째 자리, 원체 1), 시알릴락토스(수용체 자리, 원체 2), 시알릴락토스(두 번째 자리, 원체 2), 시알릴락토스(수용체 자리, 원체 3), 시알릴락토스(두 번째 자리, 원체 3) |  |
| glycan 당사슬 | 당사슬(HA1-1), 당사슬(HA2-1), 당사슬(HA1-2), 당사슬(HA2-2), 당사슬(HA1-3), 당사슬(HA2-3) |  |
| site 자리(강조할 때 보임) | 수용체 결합 자리(원체 1), 융합 펩타이드(HA2 N 끝, 원체 1) | 잔기: 수용체 결합 자리(원체 1) = A:TYR98, A:GLY134, A:GLY135, A:SER136, A:ASN137, A:TRP153, A:THR155, A:HIS183, A:GLU190, A:LEU194, A:TRP222, A:GLY225, A:LEU226, A:SER228; 융합 펩타이드(HA2 N 끝, 원체 1) = B:GLY1, B:LEU2, B:PHE3, B:GLY4, B:ALA5, B:ILE6, B:ALA7, B:GLY8, B:PHE9, B:ILE10, B:GLU11, B:ASN12, B:GLY13, B:TRP14, B:GLU15, B:GLY16, B:MET17, B:ILE18, B:ASP19, B:GLY20, B:TRP21, B:TYR22, B:GLY23 |

원자 12402개(물·결정화 첨가물·수소 뺌), 잔기 1509개, 사슬 6개, 결합 12696개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(597개 원자).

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
| 수용체 결합 자리(원체 1) | `rbs` | HA1 머리 끝의 얕은 주머니. 바닥 Tyr98·Trp153·His183·Tyr195, 벽 130 고리·190 나선·220 고리. 226·228 번 잔기가 α2,3(새) / α2,6(사람) 시알산 결합 선호를 가른다. |
| 융합 펩타이드(HA2 N 끝, 원체 1) | `fusion` | HA0 가 숙주 단백질분해효소에 HA1·HA2 로 잘리면 생기는 HA2 의 N 끝 소수성 조각. 엔도솜이 산성이 되면 HA2 가 크게 접혀 이 조각을 엔도솜 막에 꽂는다. |

## 수업에서 보여 줄 것

- 바이러스 붙기: HA 머리가 세포 겉 시알산에 붙는다(`showSite('수용체 결합 자리(원체 1)')`).
- 막 융합: 엔도솜 산성 → HA2 접힘 → 융합 펩타이드가 엔도솜 막에 꽂힘.
- 항원 변이(소변이): 머리 겉 항원 자리 잔기가 바뀌어 해마다 백신을 바꾼다. 줄기(HA2)는 덜 변해 범용 백신 표적.
- H(헤마글루티닌)와 N(뉴라미니데이스, 오셀타미비르 표적): 붙기와 떨어지기의 짝.
- 새·사람 감염: α2,3 / α2,6 시알산 결합 선호(226·228 번).

## 시점 셋(바로 쓰는 코드)

### 1. 삼량체 옆모습(HA1·HA2)

진한 색 HA1 머리, 옅은 색 HA2 줄기.

```js
v.setRep('cartoon'); v.setColor('chain');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.15 });
```

### 2. 머리 주머니 속 시알산

겉면 주머니에 앉은 시알릴락토스.

```js
v.setRep('surface');
v.showSite('수용체 결합 자리(원체 1)', { dim: false, labels: false, distance: 3.2 });
```

### 3. 수용체 결합 자리 잔기

Tyr98·Trp153·His183·Glu190.

```js
v.setRep('cartoon');
v.showSite('수용체 결합 자리(원체 1)', { dim: true });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 1.1 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 막을 지나는 부분은 없다(브로멜라인으로 잘라 낸 녹는 조각).
- 당사슬은 일부 당만 있다.
- 결정에는 시알릴락토스가 원체마다 둘 붙어 있다. 머리 끝 수용체 결합 자리 것과, 결정 속에서만 보이는 두 번째 자리 것이다. 두 번째 것은 '두 번째 자리' 이름으로 구별했다.

## 흔한 실수

- HA 가 바이러스를 세포에서 떼어 낸다고 말하기. 떼어 내는 것은 뉴라미니데이스(NA)다.

## 출처·사용 허가

- RCSB PDB 1HGG (Sauter NK, Hanson JE, Glick GD, et al. Biochemistry 1992;31:9609-9621), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Sauter NK, Hanson JE, Glick GD, et al. Biochemistry 1992;31:9609-9621
- RCSB 항목: https://www.rcsb.org/structure/1HGG
