# MHC 1형(HLA-A2) + 바이러스 펩타이드 쓰는 법

모든 유핵세포가 세포 안 단백질 조각(펩타이드)을 세포 겉에 내보이는 MHC 1형 분자. 바이러스에 감염된 세포는 바이러스 펩타이드를 내보여 CD8+ 세포독성 T세포에 들킨다. 이 구조는 HLA-A2 가 HTLV-1 바이러스 Tax 펩타이드를 품은 모습이다.

원본: RCSB PDB 1HHK (HLA-A2 와 HTLV-1 Tax 펩타이드(LLFGYPVYV), X선 결정학), 비대칭 단위(asymmetric unit), 사슬 A, B, C. CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/mhc1-peptide/v1/';
const v = await mount(el, { model: M + 'mhc1-peptide.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | 무거운 사슬(α 사슬), β2-마이크로글로불린, Tax 펩타이드(9개) | 무거운 사슬(α 사슬) 1-275, β2-마이크로글로불린 0-99, Tax 펩타이드(9개) 1-9 |
| site 자리(강조할 때 보임) | 펩타이드 홈(α1·α2 나선), B 주머니(P2 고정 잔기), F 주머니(P9 고정 잔기), CD8 결합 고리(α3) | 잔기: 펩타이드 홈(α1·α2 나선) = A:PRO57, A:GLU58, A:TYR59, A:TRP60, A:ASP61, A:GLY62, A:GLU63, A:THR64, A:ARG65, A:LYS66, A:VAL67, A:LYS68, A:ALA69, A:HIS70, A:SER71, A:GLN72, A:THR73, A:HIS74, A:ARG75, A:VAL76, A:ASP77, A:LEU78, A:GLY79, A:THR80, A:LEU81, A:ARG82, A:GLY83, A:TYR84, A:TYR85, A:MET138, A:ALA139, A:ALA140, A:GLN141, A:THR142, A:THR143, A:LYS144, A:HIS145, A:LYS146, A:TRP147, A:GLU148, A:ALA149, A:ALA150, A:HIS151, A:VAL152, A:ALA153, A:GLU154, A:GLN155, A:LEU156, A:ARG157, A:ALA158, A:TYR159, A:LEU160, A:GLU161, A:GLY162, A:THR163, A:CYS164, A:VAL165, A:GLU166, A:TRP167, A:LEU168, A:ARG169, A:ARG170, A:TYR171, A:LEU172, A:GLU173, A:ASN174, A:GLY175; B 주머니(P2 고정 잔기) = A:TYR7, A:PHE9, A:ALA24, A:MET45, A:GLU63, A:LYS66, A:VAL67, A:HIS70, A:TYR99, C:LEU2; F 주머니(P9 고정 잔기) = A:ASP77, A:THR80, A:LEU81, A:TYR84, A:VAL95, A:TYR116, A:TYR123, A:THR143, A:LYS146, A:TRP147, C:VAL9; CD8 결합 고리(α3) = A:ASP223, A:GLN224, A:THR225, A:GLN226, A:ASP227, A:THR228, A:GLU229 |

원자 3161개(물·결정화 첨가물·수소 뺌), 잔기 384개, 사슬 3개, 결합 3255개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(1092개 원자).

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
| 펩타이드 홈(α1·α2 나선) | `groove` | 나선 두 개가 벽, 베타 병풍 여덟 가닥이 바닥인 홈에 8~10개 펩타이드가 길게 눕는다. T세포 수용체는 위에서 나선 둘과 펩타이드를 함께 읽는다. |
| B 주머니(P2 고정 잔기) | `pocket_b` | HLA-A2 는 펩타이드 2번 자리(P2)의 Leu·Met 을 B 주머니에, 마지막 자리(P9)의 Val·Leu 를 F 주머니에 꽂아 붙잡는다(고정 잔기, anchor). |
| F 주머니(P9 고정 잔기) | `pocket_f` | 펩타이드 C 끝 고정 잔기 자리. Tyr84·Thr143·Lys146 이 펩타이드 끝 카복실기를 붙잡는다. |
| CD8 결합 고리(α3) | `cd8` | α3 도메인의 고리에 세포독성 T세포의 CD8 이 붙는다. 그래서 MHC I 은 CD8+ T세포에게 펩타이드를 보인다. |

## 수업에서 보여 줄 것

- 세 사슬: 무거운 사슬(α1·α2·α3) + β2m + 펩타이드.
- 홈 위에서 내려다보기: 나선 두 벽 사이에 누운 펩타이드(`v.focus(..., { from: [0, 1, 0] })`).
- 고정 잔기와 HLA 형: 사람마다 HLA 가 달라 붙잡는 펩타이드(B·F 주머니에 맞는 아미노산)가 다르다 → 장기 이식 거부, 약물 과민(HLA-B*57:01 아바카비르) 연결.
- MHC I(CD8, 세포 안 항원)과 MHC II(CD4, 세포 밖 항원) 비교.

## 시점 셋(바로 쓰는 코드)

### 1. 옆모습(세 사슬)

위가 펩타이드 홈, 아래가 막 쪽.

```js
v.setRep('cartoon'); v.setColor('chain');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.2 });
```

### 2. T세포 쪽에서 본 홈과 펩타이드

위에서 내려다보면 나선 둘 사이 펩타이드.

```js
v.setRep('surface'); v.setColor('chain');
v.focus('Tax 펩타이드(9개)', { from: [0, 1, 0.15], distance: 3.2 });
```

### 3. 고정 잔기 주머니

P2·P9 가 꽂히는 주머니.

```js
v.setRep('cartoon');
v.showSite('B 주머니(P2 고정 잔기)', { dim: true, from: [0, 1, 0.3] });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.7 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 막을 지나는 부분과 세포질 꼬리는 없다(녹는 조각).
- T세포 수용체·CD8 은 없다.

## 흔한 실수

- 펩타이드가 MHC 와 공유 결합한다고 말하기. 수소 결합과 주머니 맞춤으로 붙는다.

## 출처·사용 허가

- RCSB PDB 1HHK (Madden DR, Garboczi DN, Wiley DC. Cell 1993;75:693-708), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Madden DR, Garboczi DN, Wiley DC. Cell 1993;75:693-708
- RCSB 항목: https://www.rcsb.org/structure/1HHK
