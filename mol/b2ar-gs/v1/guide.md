# 베타2 수용체 + 작용제 + Gs 단백질(활성형) 쓰는 법

GPCR 신호의 첫 순간: 작용제가 붙은 β2 수용체가 삼량체 Gs(α·β·γ)를 붙잡아 Gαs 에서 GDP 가 빠진 상태(2012 노벨 화학상 연구). 비활성형 b2ar-carazolol 과 짝지어 쓴다.

원본: RCSB PDB 3SN6 (베타2 아드레날린 수용체와 Gs 단백질 복합체(작용제 결합, 활성형), X선 결정학), 비대칭 단위(asymmetric unit), 사슬 A, B, G, R. CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/b2ar-gs/v1/';
const v = await mount(el, { model: M + 'b2ar-gs.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | β2 수용체, Gαs, Gβ, Gγ | β2 수용체 30-341, Gαs 9-394, Gβ 1-340, Gγ 5-62 |
| ligand 리간드 | BI-167107(작용제) |  |
| site 자리(강조할 때 보임) | 작용제 결합 주머니, Gαs α5 나선(수용체 속으로), TM6(활성형에서 벌어짐) | 잔기: 작용제 결합 주머니 = R:TRP109, R:THR110, R:ASP113, R:VAL117, R:PHE193, R:ALA200, R:SER203, R:SER204, R:SER207, R:PHE290, R:ASN293, R:TYR308, R:ILE309, R:ASN312; Gαs α5 나선(수용체 속으로) = A:ARG380, A:ASP381, A:ILE382, A:ILE383, A:GLN384, A:ARG385, A:MET386, A:HIS387, A:LEU388, A:ARG389, A:GLN390, A:TYR391, A:GLU392, A:LEU393, A:LEU394; TM6(활성형에서 벌어짐) = R:CYS265, R:LEU266, R:LYS267, R:GLU268, R:HIS269, R:LYS270, R:ALA271, R:LEU272, R:LYS273, R:THR274, R:LEU275, R:GLY276, R:ILE277, R:ILE278, R:MET279, R:GLY280, R:THR281, R:PHE282, R:THR283, R:LEU284, R:CYS285, R:TRP286, R:LEU287, R:PRO288, R:PHE289, R:PHE290, R:ILE291, R:VAL292, R:ASN293, R:ILE294, R:VAL295, R:HIS296, R:VAL297, R:ILE298 |

원자 8059개(물·결정화 첨가물·수소 뺌), 잔기 1031개, 사슬 4개, 결합 8222개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(896개 원자).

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
| 작용제 결합 주머니 | `orthosteric` | 작용제는 TM5 Ser203·Ser207 까지 수소 결합해 TM5 를 안쪽으로 당긴다. 이 움직임이 세포 안쪽 TM6 를 바깥으로 약 14 Å 벌린다. |
| Gαs α5 나선(수용체 속으로) | `a5` | Gαs 의 C 끝 α5 나선이 벌어진 TM6 사이로 들어가 수용체 속에 꽂힌다. 이 접촉이 Gαs 의 GDP 를 빠져나가게 한다(교환 인자 작용). |
| TM6(활성형에서 벌어짐) | `tm6` | 활성화의 표지. 비활성형(b2ar-carazolol)과 비교하면 세포 안쪽 끝이 바깥으로 크게 벌어져 있다. |

## 수업에서 보여 줄 것

- GPCR → G 단백질 → 효소 연쇄의 시작: 수용체(파랑, 막) 아래에 Gαs(주황)·Gβ(초록)·Gγ(보라).
- 활성화 움직임: TM6 가 벌어지고(`showSite('TM6(활성형에서 벌어짐)')`) 그 틈에 Gαs α5 나선이 꽂힌다.
- Gαs 다음 단계: GTP 가 붙으면 Gαs 가 떨어져 아데닐산 고리화효소를 켜 cAMP 를 만든다(이 모형에는 없음).
- 콜레라 독소는 Gαs 를 늘 켜 두고(ADP-리보실화), 백일해 독소는 Gi 를 막는다.

## 시점 셋(바로 쓰는 코드)

### 1. 수용체와 삼량체 G 단백질

사슬 색, 위가 세포 밖.

```js
v.setRep('cartoon'); v.setColor('chain');
v.label(['β2 수용체', 'Gαs', 'Gβ', 'Gγ']);
v.focus('group:chain', { from: [0, 0, 1], distance: 1.25 });
```

### 2. 수용체 속에 꽂힌 α5 나선

접촉 부분만 밝게.

```js
v.showSite('Gαs α5 나선(수용체 속으로)', { dim: true, from: [1, 0, 0.4], distance: 3 });
```

### 3. 작용제 주머니

Ser203·Ser207 까지 닿는 작용제.

```js
v.showSite('작용제 결합 주머니', { dim: true, from: [0, 0.3, 1] });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 1.0 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 결정화를 돕는 나노바디와 T4 라이소자임을 뺐다.
- 세포막은 그리지 않았다.
- Gαs 의 나선 영역(α-helical domain)은 결정에서 흔들려 위치가 덜 정확하다.
- GDP·GTP 가 없는 순간(빈 상태)이다.

## 흔한 실수

- G 단백질 세 소단위를 막관통 단백질로 말하기. 세포막 안쪽 면에 지질 꼬리로 붙은 말초 단백질이다.

## 출처·사용 허가

- RCSB PDB 3SN6 (Rasmussen SGF, DeVree BT, Zou Y, et al. Nature 2011;477:549-555), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Rasmussen SGF, DeVree BT, Zou Y, et al. Nature 2011;477:549-555
- RCSB 항목: https://www.rcsb.org/structure/3SN6
