# 헥소키네이스 I(포도당·포도당 6-인산 결합) 쓰는 법

해당 과정 첫 단계(포도당 + ATP → 포도당 6-인산 + ADP)를 맡는 효소. 사람 헥소키네이스 I(뇌형)은 닮은 반쪽 둘이 이어진 큰 효소로, 이 결정에서는 두 반쪽에 포도당과 포도당 6-인산(G6P)이 하나씩 붙어 있다. ATP 는 없다.

원본: RCSB PDB 1HKB (사람 뇌 헥소키네이스 I 과 포도당·포도당 6-인산 복합체, X선 결정학), 비대칭 단위(asymmetric unit), 사슬 A. CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/hexokinase/v1/';
const v = await mount(el, { model: M + 'hexokinase.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 헥소키네이스 I 사슬 | 헥소키네이스 I 사슬 16-914 |
| ligand 리간드 | 포도당(조절 반쪽), 포도당 6-인산(조절 반쪽), 포도당(촉매 반쪽), 포도당 6-인산(촉매 반쪽) |  |
| ion 이온 | 칼슘 이온 1, 칼슘 이온 2 |  |
| site 자리(강조할 때 보임) | 촉매 반쪽 포도당 자리, 촉매 반쪽 G6P 자리(산물 억제), 조절 반쪽 포도당 자리 | 잔기: 촉매 반쪽 포도당 자리 = A:SER603, A:PHE604, A:THR620, A:LYS621, A:ASN656, A:ASP657, A:THR658, A:ILE677, A:ASN683, A:GLU708, A:GLN739, A:GLU742; 촉매 반쪽 G6P 자리(산물 억제) = A:ASP532, A:THR536, A:SER603, A:ASP657, A:GLY679, A:THR680, A:ASP861, A:THR863, A:SER897; 조절 반쪽 포도당 자리 = A:SER155, A:PHE156, A:THR172, A:LYS173, A:ASN208, A:ASP209, A:ASN235, A:GLU260, A:GLN291, A:GLU294 |

원자 7090개(물·결정화 첨가물·수소 뺌), 잔기 899개, 사슬 1개, 결합 7194개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(1100개 원자).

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
| 촉매 반쪽 포도당 자리 | `glc_c` | 뒤쪽 절반(촉매)의 포도당 자리. Asp657 이 포도당 6번 OH 를 활성화하고, Glu708·Glu742·Asn656·Ser603 등이 포도당 OH 와 수소 결합한다. 포도당이 붙으면 두 작은 엽이 닫히는 유도 맞춤(induced fit)이 일어난다. |
| 촉매 반쪽 G6P 자리(산물 억제) | `g6p_c` | 산물 포도당 6-인산(G6P)이 붙는 자리. 헥소키네이스 I 은 G6P 에 억제되어 세포에 G6P 가 쌓이면 포도당 인산화를 멈춘다(간의 글루코키네이스는 G6P 에 억제되지 않는다). |
| 조절 반쪽 포도당 자리 | `glc_n` | 앞쪽 절반에도 포도당·G6P 자리가 있다(촉매 활성은 없음, 조절 역할). |

## 수업에서 보여 줄 것

- 효소-기질 복합체와 유도 맞춤: 포도당이 갈라진 틈(두 엽 사이)에 들어가 앉는다. 겉면 보기로 틈과 그 안의 포도당을 보인다.
- 해당 과정 첫 단계와 비가역성, 산물 억제(G6P): `showSite('촉매 반쪽 G6P 자리(산물 억제)')`.
- 헥소키네이스와 글루코키네이스 비교: Km 이 낮음(포도당 친화도 높음), G6P 억제 받음 / 간·이자 베타세포의 글루코키네이스는 Km 이 높고 G6P 억제 없음.
- 두 반쪽이 닮음: 유전자 중복으로 생긴 효소(`setColor('ss')` 로 두 반쪽 접힘 비교).

## 시점 셋(바로 쓰는 코드)

### 1. 효소 전체와 두 반쪽

띠 보기, 포도당(주황)과 G6P(자홍) 막대공.

```js
v.setRep('cartoon'); v.setColor('ss');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.25 });
```

### 2. 촉매 틈 속 포도당(겉면)

겉면에 움푹한 틈과 그 안의 포도당.

```js
v.setRep('surface'); v.setColor('chain');
v.showSite('촉매 반쪽 포도당 자리', { dim: false, labels: false, distance: 3 });
```

### 3. 포도당을 붙잡는 잔기

자리 잔기를 막대공으로.

```js
v.setRep('cartoon');
v.showSite('촉매 반쪽 포도당 자리', { dim: true });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.9 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 결정 속 두 분자 가운데 하나(사슬 A)만.
- ATP·Mg2+ 가 없는 상태라 인산이 옮겨 가는 순간은 보이지 않는다.
- 포도당이 붙지 않은 열린 모양은 없다(닫힌 모양만).

## 흔한 실수

- G6P 를 기질로 말하기. 이 효소의 산물이자 억제제다.

## 출처·사용 허가

- RCSB PDB 1HKB (Aleshin AE, Zeng C, Bartunik HD, Fromm HJ, Honzatko RB. J Mol Biol 1998;282:345-357), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Aleshin AE, Zeng C, Bartunik HD, Fromm HJ, Honzatko RB. J Mol Biol 1998;282:345-357
- RCSB 항목: https://www.rcsb.org/structure/1HKB
