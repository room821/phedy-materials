# IgG 항체 전체(무거운 사슬 둘·가벼운 사슬 둘, Fab·Fc, 당사슬) 쓰는 법

IgG 전체 분자(Y 모양에 가까운 T 모양): 무거운 사슬 둘(파랑)과 가벼운 사슬 둘(초록), Fab 팔 둘과 Fc 줄기 하나, 경첩, Fc 당사슬. 생쥐 IgG2a 단클론 항체지만 사람 IgG 와 구조가 같다.

원본: RCSB PDB 1IGT (생쥐 IgG2a 단클론 항체 전체 구조, X선 결정학), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/igg/v1/';
const v = await mount(el, { model: M + 'igg.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 무거운 사슬 1, 가벼운 사슬 1, 무거운 사슬 2, 가벼운 사슬 2 | 무거운 사슬 1 1-474, 가벼운 사슬 1 1-214, 무거운 사슬 2 1-474, 가벼운 사슬 2 1-214 |
| glycan 당사슬 | 당사슬(H1), 당사슬(H2) |  |
| site 자리(강조할 때 보임) | 항원 결합 자리(Fab 1, CDR 여섯), 항원 결합 자리(Fab 2, CDR 여섯), 경첩 부위(이황화 결합), Fc 당사슬 자리(Asn297) | 잔기: 항원 결합 자리(Fab 1, CDR 여섯) = B:GLY26, B:PHE27, B:THR28, B:PHE29, B:SER30, B:ASP31, B:TYR32, B:TYR33, B:MET34, B:TYR35, B:TYR50, B:ILE51, B:SER52, B:ASN52, B:GLY53, B:GLY54, B:GLY55, B:SER56, B:THR57, B:TYR58, B:TYR59, B:PRO60, B:ASP61, B:THR62, B:VAL63, B:LYS64, B:GLY65, B:HIS95, B:GLY96, B:GLY97, B:TYR100, B:TYR100, B:ALA100, B:MET100, B:ASP101, B:TYR102, A:HIS24, A:ALA25, A:SER26, A:GLN27, A:ASN28, A:ILE29, A:ASN30, A:VAL31, A:TRP32, A:LEU33, A:SER34, A:LYS50, A:ALA51, A:SER52, A:ASN53, A:LEU54, A:HIS55, A:THR56, A:GLN89, A:GLN90, A:GLY91, A:GLN92, A:SER93, A:TYR94, A:PRO95, A:LEU96, A:THR97; 항원 결합 자리(Fab 2, CDR 여섯) = D:GLY26, D:PHE27, D:THR28, D:PHE29, D:SER30, D:ASP31, D:TYR32, D:TYR33, D:MET34, D:TYR35, D:TYR50, D:ILE51, D:SER52, D:ASN52, D:GLY53, D:GLY54, D:GLY55, D:SER56, D:THR57, D:TYR58, D:TYR59, D:PRO60, D:ASP61, D:THR62, D:VAL63, D:LYS64, D:GLY65, D:HIS95, D:GLY96, D:GLY97, D:TYR100, D:TYR100, D:ALA100, D:MET100, D:ASP101, D:TYR102, C:HIS24, C:ALA25, C:SER26, C:GLN27, C:ASN28, C:ILE29, C:ASN30, C:VAL31, C:TRP32, C:LEU33, C:SER34, C:LYS50, C:ALA51, C:SER52, C:ASN53, C:LEU54, C:HIS55, C:THR56, C:GLN89, C:GLN90, C:GLY91, C:GLN92, C:SER93, C:TYR94, C:PRO95, C:LEU96, C:THR97; 경첩 부위(이황화 결합) = B:GLU226, B:PRO227, B:ARG228, B:GLY229, B:PRO230, B:THR231, B:ILE232, B:LYS235, B:PRO236, B:CYS237, B:PRO238, B:PRO239, B:CYS240, B:LYS241, D:GLU226, D:PRO227, D:ARG228, D:GLY229, D:PRO230, D:THR231, D:ILE232, D:LYS235, D:PRO236, D:CYS237, D:PRO238, D:PRO239, D:CYS240, D:LYS241; Fc 당사슬 자리(Asn297) = B:ASN314, D:ASN314 |

원자 10434개(물·결정화 첨가물·수소 뺌), 잔기 1316개, 사슬 4개, 결합 10733개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(895개 원자).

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
| 항원 결합 자리(Fab 1, CDR 여섯) | `paratope1` | 가벼운 사슬 CDR L1·L2·L3 과 무거운 사슬 CDR H1·H2·H3 고리 여섯이 Fab 끝에 모여 항원 결합 면을 만든다. 항체마다 이 고리 서열만 크게 다르다(가변 영역). CDR 범위는 카바트(Kabat) 기준 근사. |
| 항원 결합 자리(Fab 2, CDR 여섯) | `paratope2` | 두 번째 팔. IgG 는 항원 결합 자리가 둘(2가)이다. |
| 경첩 부위(이황화 결합) | `hinge` | Fab 팔과 Fc 줄기를 잇는 유연한 부분. 두 무거운 사슬이 여기서 이황화 결합으로 이어진다(Cys-Pro-Pro-Cys). 팔 사이 각도가 바뀌어 거리가 다른 두 항원을 함께 잡는다. 파파인은 이 위를 잘라 Fab 둘과 Fc 로 나눈다. |
| Fc 당사슬 자리(Asn297) | `fc_glycan` | CH2 도메인 Asn(EU 번호 297, 이 파일 번호 314)에 붙은 N-당사슬. 두 CH2 사이를 벌려 Fc 수용체·보체(C1q) 결합에 필요하다. |

## 수업에서 보여 줄 것

- 사슬 넷과 도메인 열둘: 가벼운 사슬 VL·CL, 무거운 사슬 VH·CH1·CH2·CH3. 띠 보기에서 베타 샌드위치(면역글로불린 접힘)가 줄지어 있음(`setColor('ss')` 로 노란 병풍).
- 항원 결합 자리 = CDR 여섯(`showSite('항원 결합 자리(Fab 1, CDR 여섯)')`), 가변 영역은 팔 끝.
- Fc 의 기능: 식세포 Fc 수용체, 보체 C1q, 태반 통과(FcRn). Fc 당사슬.
- 효소 절단: 파파인 → Fab 2 + Fc, 펩신 → F(ab')2.
- 단클론 항체 약물(-mab)의 구조 기본.

## 시점 셋(바로 쓰는 코드)

### 1. 항체 전체와 사슬 넷

무거운 사슬 파랑, 가벼운 사슬 초록, 당사슬 주황.

```js
v.setRep('cartoon'); v.setColor('chain');
v.label(['무거운 사슬 1', '가벼운 사슬 1', '무거운 사슬 2', '가벼운 사슬 2']);
v.focus('group:chain', { from: [0, 0, 1], distance: 1.2 });
```

### 2. 팔 끝 항원 결합 자리

CDR 여섯을 빨강으로(겉면).

```js
v.setRep('surface');
v.showSite('항원 결합 자리(Fab 1, CDR 여섯)', { dim: true, distance: 3 });
```

### 3. 경첩과 Fc 당사슬

유연한 연결 부분과 당사슬.

```js
v.setRep('cartoon');
v.showSite('경첩 부위(이황화 결합)', { dim: true, distance: 3 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 1.0 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 결정 속 한 순간의 팔 각도다. 실제 경첩은 많이 휘어진다.
- CDR 범위는 서열 규칙(카바트)으로 정한 근사다.
- 항원은 없다.

## 흔한 실수

- 가벼운 사슬이 Fc 에 들어간다고 말하기. Fc 는 무거운 사슬 둘의 CH2·CH3 만이다.

## 출처·사용 허가

- RCSB PDB 1IGT (Harris LJ, Larson SB, Hasel KW, McPherson A. Biochemistry 1997;36:1581-1597), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Harris LJ, Larson SB, Hasel KW, McPherson A. Biochemistry 1997;36:1581-1597
- RCSB 항목: https://www.rcsb.org/structure/1IGT
