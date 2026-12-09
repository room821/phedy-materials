# 코로나19 바이러스 스파이크 단백질(삼량체, 닫힌 상태) 쓰는 법

코로나19 바이러스(SARS-CoV-2) 겉의 스파이크 단백질 삼량체. 원체마다 S1(머리: N 끝 영역 + 수용체 결합 영역)과 S2(줄기: 막 융합)로 되어 있고, 겉을 N-당사슬이 덮는다. 이 구조는 세 RBD 가 모두 누운 닫힌 상태, 융합 전 모양을 고정한 변형(2P)이다.

원본: RCSB PDB 6VXX (사스코로나바이러스-2 스파이크 당단백질(닫힌 상태), 저온 전자현미경(cryo-EM)), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/sars2-spike/v1/';
const v = await mount(el, { model: M + 'sars2-spike.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 스파이크 원체 A, 스파이크 원체 B, 스파이크 원체 C | 스파이크 원체 A 27-1147, 스파이크 원체 B 27-1147, 스파이크 원체 C 27-1147 |
| glycan 당사슬 | 당사슬(A), 당사슬(B), 당사슬(C) |  |
| site 자리(강조할 때 보임) | 수용체 결합 영역(RBD, 원체 A), ACE2 접촉 잔기(RBM), 융합 펩타이드(S2', 원체 A) | 잔기: 수용체 결합 영역(RBD, 원체 A) = A:ARG319, A:VAL320, A:GLN321, A:PRO322, A:THR323, A:GLU324, A:SER325, A:ILE326, A:VAL327, A:ARG328, A:PHE329, A:PRO330, A:ASN331, A:ILE332, A:THR333, A:ASN334, A:LEU335, A:CYS336, A:PRO337, A:PHE338, A:GLY339, A:GLU340, A:VAL341, A:PHE342, A:ASN343, A:ALA344, A:THR345, A:ARG346, A:PHE347, A:ALA348, A:SER349, A:VAL350, A:TYR351, A:ALA352, A:TRP353, A:ASN354, A:ARG355, A:LYS356, A:ARG357, A:ILE358, A:SER359, A:ASN360, A:CYS361, A:VAL362, A:ALA363, A:ASP364, A:TYR365, A:SER366, A:VAL367, A:LEU368, A:TYR369, A:ASN370, A:SER371, A:ALA372, A:SER373, A:PHE374, A:SER375, A:THR376, A:PHE377, A:LYS378, A:CYS379, A:TYR380, A:GLY381, A:VAL382, A:SER383, A:PRO384, A:THR385, A:LYS386, A:LEU387, A:ASN388, A:ASP389, A:LEU390, A:CYS391, A:PHE392, A:THR393, A:ASN394, A:VAL395, A:TYR396, A:ALA397, A:ASP398, A:SER399, A:PHE400, A:VAL401, A:ILE402, A:ARG403, A:GLY404, A:ASP405, A:GLU406, A:VAL407, A:ARG408, A:GLN409, A:ILE410, A:ALA411, A:PRO412, A:GLY413, A:GLN414, A:THR415, A:GLY416, A:LYS417, A:ILE418, A:ALA419, A:ASP420, A:TYR421, A:ASN422, A:TYR423, A:LYS424, A:LEU425, A:PRO426, A:ASP427, A:ASP428, A:PHE429, A:THR430, A:GLY431, A:CYS432, A:VAL433, A:ILE434, A:ALA435, A:TRP436, A:ASN437, A:SER438, A:ASN439, A:ASN440, A:LEU441, A:ASP442, A:SER443, A:LYS444, A:GLY447, A:ASN448, A:TYR449, A:ASN450, A:TYR451, A:LEU452, A:TYR453, A:ARG454, A:LYS462, A:PRO463, A:PHE464, A:GLU465, A:ARG466, A:ASP467, A:ILE468, A:TYR489, A:PHE490, A:PRO491, A:LEU492, A:GLN493, A:SER494, A:TYR495, A:GLY496, A:PHE497, A:GLN498, A:PRO499, A:THR500, A:ASN501, A:VAL503, A:GLY504, A:TYR505, A:GLN506, A:PRO507, A:TYR508, A:ARG509, A:VAL510, A:VAL511, A:VAL512, A:LEU513, A:SER514, A:PHE515, A:GLU516, A:LEU517, A:LEU518, A:HIS519, A:ALA520, A:PRO521, A:ALA522, A:THR523, A:VAL524, A:CYS525, A:GLY526, A:PRO527, A:LYS528, A:LYS529, A:SER530, A:THR531, A:ASN532, A:LEU533, A:VAL534, A:LYS535, A:ASN536, A:LYS537, A:CYS538, A:VAL539, A:ASN540, A:PHE541; ACE2 접촉 잔기(RBM) = A:LYS417, A:TYR449, A:TYR453, A:TYR489, A:GLN493, A:GLY496, A:GLN498, A:THR500, A:ASN501, A:TYR505; 융합 펩타이드(S2', 원체 A) = A:SER816, A:PHE817, A:ILE818, A:GLU819, A:ASP820, A:LEU821, A:LEU822, A:PHE823, A:ASN824, A:LYS825, A:VAL826, A:THR827 |

원자 23652개(물·결정화 첨가물·수소 뺌), 잔기 2916개, 사슬 3개, 결합 24249개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(417개 원자).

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
| 수용체 결합 영역(RBD, 원체 A) | `rbd` | S1 머리의 수용체 결합 영역. 닫힌 상태에서는 세 RBD 모두 '누워(down)' 있고, ACE2 에 붙으려면 하나가 '일어서야(up)' 한다. 중화 항체와 백신이 가장 많이 겨냥하는 곳. |
| ACE2 접촉 잔기(RBM) | `rbm` | ACE2 와 맞닿는 잔기. 변이주에서 바뀐 자리(K417N/T, E484K, N501Y 등)가 여기 모인다. 이 구조에서는 455-456·470-490 부근 고리가 흐려 일부가 없다. |
| 융합 펩타이드(S2', 원체 A) | `fusion` | Arg815 뒤(S2' 자리)가 TMPRSS2 등으로 잘리면 드러나 세포막에 꽂히는 소수성 조각. 이어서 S2 가 접히며 바이러스막과 세포막을 합친다. |

## 수업에서 보여 줄 것

- 삼량체와 S1·S2: 원체 셋이 꼬여 길이 약 15 nm 의 곤봉 모양(`setColor('chain')`).
- RBD 와 ACE2: `showSite('수용체 결합 영역(RBD, 원체 A)')`. 닫힌 상태에서는 접촉면이 일부 가려져 있다.
- 당사슬 방패(주황 막대공): 항체가 닿을 수 있는 면을 줄인다.
- 백신 항원: mRNA 백신은 이 스파이크(2P 고정형)를 만들게 한다.
- 변이주 자리(N501Y 등)와 항체 회피.

## 시점 셋(바로 쓰는 코드)

### 1. 삼량체 옆모습

원체 셋, 위가 머리(S1), 아래가 줄기(S2).

```js
v.setRep('cartoon'); v.setColor('chain');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.15 });
```

### 2. 위에서 본 RBD 셋(겉면)

누운 RBD 와 당사슬.

```js
v.setRep('surface');
v.showSite('수용체 결합 영역(RBD, 원체 A)', { dim: false, labels: true, from: [0, 1, 0.2], distance: 4 });
```

### 3. ACE2 접촉 잔기

변이 자리 이름표.

```js
v.setRep('surface');
v.showSite('ACE2 접촉 잔기(RBM)', { dim: true, distance: 3 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 1.4 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 파일 크기 때문에 띠를 거칠게(잔기당 3점) 그렸고, 겉면은 1.4 Å 격자로 떴다.
- 막대공 보기는 ACE2 접촉 잔기 둘레만이다.
- 전자현미경에서 흐린 고리(일부 RBM, 630 고리, 676-689 S1/S2 자리 등)는 구조에 없어 띠가 끊겨 보인다.
- 당사슬은 단백질에 붙은 첫 한두 당만 있다(실제는 훨씬 크다).
- 막을 지나는 부분·세포질 꼬리, 융합 전 고정 변형(K986P·V987P)과 S1/S2 절단 자리 변형이 들어간 구조다.

## 흔한 실수

- 스파이크 하나에 RBD 가 하나라고 말하기. 원체마다 하나, 삼량체에 셋이다.

## 출처·사용 허가

- RCSB PDB 6VXX (Walls AC, Park YJ, Tortorici MA, Wall A, McGuire AT, Veesler D. Cell 2020;181:281-292), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Walls AC, Park YJ, Tortorici MA, Wall A, McGuire AT, Veesler D. Cell 2020;181:281-292
- RCSB 항목: https://www.rcsb.org/structure/6VXX
