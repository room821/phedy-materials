# 베타2 아드레날린 수용체 + 카라졸롤(차단제, 비활성형) 쓰는 법

G 단백질 결합 수용체(GPCR)의 대표. 아드레날린·노르아드레날린이 붙으면 Gs 를 깨워 cAMP 를 만든다(기관지 평활근 이완). 이 항목은 차단제 카라졸롤이 붙은 비활성형이다. 활성형(작용제 + Gs 단백질)은 b2ar-gs.

원본: RCSB PDB 2RH1 (사람 베타2 아드레날린 수용체(카라졸롤 결합, 비활성형), X선 결정학(지질 입방상)), 비대칭 단위(asymmetric unit). CC0. 좌표는 nm(1 = 10 Å).

보기 부품: molecule-viewer v1(model-viewer v7 위에 보기·색·자리 손잡이를 더한 것).

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/molecule-viewer/v1/molecule.js';
const M = 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/mol/b2ar-carazolol/v1/';
const v = await mount(el, { model: M + 'b2ar-carazolol.glb.js', meta: M + 'meta.js', rep: 'cartoon', color: 'chain' });
```

모형(`.glb.js`)과 설명(`meta.js`)은 스크립트 모듈로 import 한다(게시형 아티팩트에서는 fetch 가 막혀 있음).

## 들어 있는 것

| 무리(group) | 부위(name_ko) | 비고 |
|---|---|---|
| chain 사슬 | β2 수용체 | β2 수용체 29-342 |
| ligand 리간드 | 카라졸롤, 콜레스테롤(β2AR 1), 콜레스테롤(β2AR 2), 콜레스테롤(β2AR 3), 팔미트산(Cys341 팔미토일화) |  |
| site 자리(강조할 때 보임) | 카라졸롤 결합 주머니, 이온 자물쇠(DRY-TM6) | 잔기: 카라졸롤 결합 주머니 = A:TRP109, A:ASP113, A:VAL114, A:PHE193, A:SER203, A:SER204, A:SER207, A:TRP286, A:PHE289, A:PHE290, A:ASN293, A:TYR308, A:ASN312, A:TYR316; 이온 자물쇠(DRY-TM6) = A:ASP130, A:ARG131, A:GLU268 |

원자 2391개(물·결정화 첨가물·수소 뺌), 잔기 282개, 사슬 1개, 결합 2464개. 막대공은 결합 자리 둘레 잔기만(나머지는 띠로)(1093개 원자).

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
| 카라졸롤 결합 주머니 | `orthosteric` | 막 바깥쪽 1/3 깊이의 주머니. 아민(+)이 Asp113 과 염다리, 수산기가 Asn312·Asp113 과 수소 결합. 작용제(아드레날린)는 카테콜 OH 로 Ser203·Ser207 까지 붙잡아 TM5 를 당긴다(활성형 모형 b2ar-gs 와 비교). |
| 이온 자물쇠(DRY-TM6) | `ionic_lock` | TM3 의 DRY 모티프 Arg131 과 TM6 Glu268. 비활성형에서 가깝게 붙어 TM6 를 닫아 둔다(이 구조에서는 조금 벌어져 있음). 활성화되면 TM6 가 바깥으로 크게 벌어진다. |

## 수업에서 보여 줄 것

- 막관통 7회 나선(TM1~7): 띠 보기 세로로 세워 위(세포 밖)·아래(세포 안)를 짚는다.
- 약물 결합 주머니: 막 바깥쪽 깊숙이. `showSite('카라졸롤 결합 주머니')` 로 Asp113·Ser203·Ser207·Asn312.
- 작용제·차단제 차이: 같은 주머니에 앉지만 작용제만 TM5·TM6 를 움직인다. b2ar-gs 와 같은 시점으로 번갈아 본다.
- 약리: 살부타몰(β2 작용제, 천식), 프로프라놀롤(비선택 차단제), 카라졸롤(연구용 차단제). 겉면 보기에서 주머니 입구가 세포 밖을 향함.

## 시점 셋(바로 쓰는 코드)

### 1. 막 속 일곱 나선(세로)

위 = 세포 밖. 차단제(주황)가 위쪽 1/3 에.

```js
v.setRep('cartoon'); v.setColor('ss');
v.focus('group:chain', { from: [0, 0, 1], distance: 1.2 });
```

### 2. 결합 주머니 잔기

Asp113·Ser203·Ser207·Asn312 이름표.

```js
v.setColor('chain');
v.showSite('카라졸롤 결합 주머니', { dim: true, from: [0, 0.3, 1] });
```

### 3. 세포 밖에서 본 주머니 입구(겉면)

겉면 구멍 속 차단제.

```js
v.setRep('surface'); v.setColor('hydrophobicity');
v.focus('group:chain', { from: [0, 1, 0.05], distance: 1.3 });
```

## 단순화한 것·못 보여 주는 것

- 정지한 한 순간의 구조다. 실제 분자는 늘 흔들리고, 결정 구조는 결정 속 모습이다.
- 물, 결정화 첨가물(황산·인산 이온, 글리세롤 등), 수소 원자는 뺐다.
- 겉면은 격자에서 뜬 근사(격자 간격 약 0.7 Å)이고 면 수를 줄였다. 전하(정전기 퍼텐셜)는 칠하지 않았다.
- 결정화를 위해 넣은 T4 라이소자임을 뺐다. 그 자리(셋째 세포 안 고리)는 끊겨 보인다.
- 세포막(지질 이중층)은 그리지 않았다. 막 높이는 소수성 색(주황 띠)으로 짐작한다.
- N 끝 1-28 과 C 끝 343 이후는 결정에서 안 보여 없다.

## 흔한 실수

- 차단제가 수용체 '바깥 표면'에 붙는다고 말하기. 막 속으로 꽤 깊이 들어간 주머니다.

## 출처·사용 허가

- RCSB PDB 2RH1 (Cherezov V, Rosenbaum DM, Hanson MA, et al. Science 2007;318:1258-1265), CC0. 모형 변환 room821 phedy-materials
- 사용 허가: CC0 1.0 (PDB 자료는 공공 영역)
- 원 논문: Cherezov V, Rosenbaum DM, Hanson MA, et al. Science 2007;318:1258-1265
- RCSB 항목: https://www.rcsb.org/structure/2RH1
