# 코안·곁코굴 묶음(nasal-sinuses) 쓰는 법

이 문서는 묶음에 무엇이 들어 있고, 수업에서 무엇을 어떻게 보여 줄 수 있는지 적은 것이다.
모든 부위는 room821 이 만든 근사다(made: true). skeleton 묶음의 머리뼈(위턱뼈·이마뼈·나비뼈·벌집뼈·보습뼈·입천장뼈·코뼈·코연골·아래코선반)를
0.4 mm 격자로 채운 부피에서 깎아 냈다. 코눈물관은 eye-ear 묶음 것을 쓰고 끝만 이었다. 화면에 출처(v.credit)를 적는다.

## 먼저 알아 둘 것: 뼈 부피에서 깎은 근사

- 코안 공기: 두 벽(뼈·연골) 사이의 빈 칸 가운데 코 안쪽 씨앗에서 이어진 것만. 줄마다 양쪽에 벽이 있는 곳만 넣어 얼굴 밖·눈확으로 새지 않게 했다.
- 곁코굴: 뼈 부피 속에서 벽 0.8~1.1 mm 를 남기고 깎았다.
  - 위턱굴: 위턱뼈 몸통(속 빈 곳 포함)을 둥근 덮개 안에서 깎음, 한쪽 약 10 cm3.
  - 이마굴: 미간 바로 위 이마뼈 두꺼운 곳, 좌우로 넓고 위아래로 납작한 덮개 안(OpenStax 724 앞모습). 둘 합쳐 약 2.7 cm3, 높이 약 1.1 cm. 크기는 사람마다 많이 달라 근사.
  - 나비굴: 나비뼈 몸통, 가운데 칸막이로 좌우.
  - 벌집굴: 벌집뼈 미로 속을 보로노이로 20칸쯤 나눠 앞·중간·뒤 무리로 묶음. 칸 수·경계는 근사.
- 코선반: 아래코선반은 skeleton 뼈를 0.8 mm 두께 점막으로 감쌌다. 중간·위코선반은 BodyParts3D 벌집뼈가 한 덩어리라
  아래 가장자리(중간코선반)와 뒤위 안쪽(위코선반)을 높이·자리로 잘라 감쌌다. 모양이 실제보다 뭉툭하다.
- 콧길(공기 칸): 아래콧길 = 아래코선반 밑·가쪽, 중간콧길 = 아래코선반 위 ~ y 1.5065 사이 가쪽, 위콧길 = 그 위 뒤쪽 가쪽,
  나비벌집오목 = 뒤위, 코안뜰 = 앞(z > 0.183), 나머지 = 온콧길. 뼈 모양으로가 아니라 자리로 나눈 근사다.
- 코중격: 보습뼈·코중격연골 사이가 BodyParts3D 에서 비어 있어(벌집뼈 수직판이 따로 없음) 가운데 공기 칸을 한 판(두께 1.8 mm)으로 메웠다.
- 배출구(고리)와 흐름 길(meta.paths): 각 굴과 해당 콧길이 가장 가까운 곳에 구멍을 두었다. 위턱굴 구멍은 굴 위쪽 30% 안에서 골랐다(바닥보다 높음).
  코눈물관은 eye-ear 관 아래 끝에서 아래콧길 가쪽벽까지 왼쪽 0.8 mm, 오른쪽 2.7 mm 를 이었다.

## 같은 몸 좌표

```js
const v = await mount(el, {
  model: ['nasal-sinuses/nasal-sinuses.glb', 'skeleton/skeleton-body.glb', 'eye-ear/eye-ear-body.glb'],
  meta:  ['nasal-sinuses/meta.json', 'skeleton/meta.json', 'eye-ear/meta.json'],
});
```

## 들어 있는 것(18개)

| group | 부위(name_ko) | 실측/근사 |
|---|---|---|
| mucosa | 코중격(점막으로 덮인 판) | 근사 |
| mucosa | 아래코선반(점막) | 뼈는 BodyParts3D, 점막 두께 근사 |
| mucosa | 중간코선반(점막), 위코선반(점막) | 근사(벌집뼈를 잘라 냄) |
| air_space | 아래콧길, 중간콧길, 위콧길, 나비벌집오목, 온콧길, 코안뜰(모두 공기) | 근사, 반투명 |
| paranasal_air_space | 위턱굴, 이마굴, 나비굴 | 근사(뼈 부피에서 깎음), 반투명 |
| paranasal_air_space | 앞벌집굴, 중간벌집굴, 뒤벌집굴 | 근사(칸 나눔), 반투명 |
| landmark | 곁코굴 구멍(배출구) | 근사(고리 표시) |
| mucosa | 이마코관·코눈물관 끝·반달틈새 | 근사 |

meta.paths(흐름 길, `v.flow('path:<이름>')`):
- `maxillary_sinus_to_middle_meatus_left/right`, `frontal_sinus_to_middle_meatus_left/right`, `anterior_ethmoidal_cells_to_middle_meatus_*`, `middle_ethmoidal_cells_to_middle_meatus_*`
- `posterior_ethmoidal_cells_to_superior_meatus_*`, `sphenoidal_sinus_to_sphenoethmoidal_recess_*`
- `nasolacrimal_duct_to_inferior_meatus_*`(눈물주머니 -> 코눈물관 -> 아래콧길), `semilunar_hiatus_*`

## 보이게 하는 법

- 굴과 콧길은 모든 보기에서 반투명이다(재질 투명도). 뼈를 함께 보려면 머리뼈를 ghost 로 옅게.
- 색: 곁코굴(name_en 의 'paranasal air space')과 콧길·나비벌집오목(air space, meatus)은 atlas·realistic 에서 air(옅은 파랑, 비침)로 나온다. 도식 보기도 모형 색을 옅은 파랑 계열로 맞췄다. 코선반 점막 셋은 아래(짙은 분홍) -> 중간 -> 위(옅은 분홍)로 색을 달리했다. 굴끼리 갈라 보이려면 highlight 로 칠한다.
- 코중격 판이 가운데를 막으므로 가쪽벽을 보려면 코중격을 감추거나 clip 한다.

## 수업에서 자주 보여 주는 것

### 1. 곁코굴 네 쌍(OpenStax 724 비교)

```js
const HEAD = (p) => /(위턱뼈|입천장뼈|보습뼈|나비뼈|광대뼈|이마뼈|벌집뼈|코뼈|아래코선반|눈물뼈|코연골|아래턱뼈|관자뼈|마루뼈|뒤통수뼈)/.test(p.name_ko);
const SIN = (p) => /(굴$|굴 |벌집굴)/.test(p.name_ko);
v.isolate((p) => SIN(p) || HEAD(p));
v.ghost(HEAD, 0.15);
v.highlight('이마굴', { color: '#e88aa0' }); v.highlight('벌집굴', { color: '#a8d060' });
v.highlight('위턱굴', { color: '#e8a060' }); v.highlight('나비굴', { color: '#e8c060' });
v.focus(SIN, { from: [0, 0, 1], distance: 1.6 });   // 옆에서: from [1, 0, 0]
```

### 2. 가쪽벽과 콧길(Gray 855·856 비교)

코중격과 왼쪽 반을 걷어 내고 오른쪽 가쪽벽을 안쪽에서 본다(앞이 왼쪽, Gray 855 와 같은 방향).
```js
const RIGHT = (p) => /^(오른쪽 위턱뼈|오른쪽 입천장뼈|오른쪽 코뼈|오른쪽 눈물뼈|오른쪽 가쪽코연골|오른쪽 큰코날개연골)$/.test(p.name_ko);
v.isolate((p) => /(코선반\(점막|아래콧길|중간콧길|위콧길|나비벌집오목|배출구|이마코관|이마굴|나비굴)/.test(p.name_ko) || RIGHT(p));
v.ghost((p) => RIGHT(p) || (/(콧길|오목|굴)/.test(p.name_ko) && !/구멍/.test(p.name_ko)), 0.18);
v.clip({ part: '코중격', normal: [1, 0, 0] });
v.label(['아래코선반(점막)', '중간코선반(점막)', '위코선반(점막)', '아래콧길(공기)', '중간콧길(공기)', '나비벌집오목(공기)', '이마코관·코눈물관 끝·반달틈새']);
v.focus((p) => /코선반\(점막/.test(p.name_ko), { from: [1, 0, 0], distance: 1.7 });
```
- 선반 셋이 위아래로 걸리고 각 선반 밑이 같은 이름의 콧길이다. 이마굴에서 내려오는 관(이마코관)이 중간콧길 반달틈새로, 코눈물관 끝이 아래콧길 앞쪽으로 열린다.
- 머리뼈 가운데 뼈(벌집뼈·나비뼈·이마뼈)는 자르면 뚜껑이 불투명하게 그려져 가쪽벽을 가리므로 넣지 않는다.

### 2b. 코중격(Gray 854 비교)

```js
v.isolate((p) => /(코중격|보습뼈|코사이막연골|벌집뼈|코뼈|나비뼈|이마뼈)/.test(p.name_ko));
v.clip({ part: '보습뼈', normal: [1, 0, 0], offset: 0.0003 });
v.focus('코중격', { from: [1, 0, 0], distance: 1.5 });
```
- 코중격 판은 보습뼈·벌집뼈 수직판·코중격연골 자리를 한 장으로 덮은 근사라, 단면에서 뼈와 연골의 경계는 보이지 않는다(Gray 854 의 세 부분 나눔은 skeleton 의 보습뼈·코사이막연골로만 가늠).

### 3. 배출 길(어디로 열리나)

```js
v.isolate((p) => /(굴|콧길|코선반|오목|배출구|이마코관|코눈물관|눈물주머니)/.test(p.name_ko));
v.ghost('코선반', 0.25);
for (const s of ['left']) for (const k of ['maxillary_sinus_to_middle_meatus', 'frontal_sinus_to_middle_meatus', 'posterior_ethmoidal_cells_to_superior_meatus',
  'sphenoidal_sinus_to_sphenoethmoidal_recess', 'nasolacrimal_duct_to_inferior_meatus']) v.flow(`path:${k}_${s}`);
v.label(['곁코굴 구멍(배출구)', '이마코관·코눈물관 끝·반달틈새']);
v.focus(['코선반', '콧길'], { from: [-1, 0.1, 0.2], distance: 1.7 });
```
- 중간콧길: 이마굴·앞·중간 벌집굴·위턱굴. 위콧길: 뒤 벌집굴. 나비벌집오목: 나비굴. 아래콧길: 코눈물관.

### 4. 앞머리 관상 단면(위턱굴·중간콧길·코선반)

```js
v.clip({ part: '중간코선반', normal: [0, 0, 1] });
v.focus(['코선반', '콧길', '위턱굴', '벌집굴', '코중격'], { from: [0, 0, 1], distance: 1.6 });
```
- 위턱굴 구멍이 굴 위쪽에 있어 누우면 고이기 쉽다는 것, 위 어금니 뿌리와 바닥이 가깝다는 것(teeth3 함께)을 보여 준다.

## 못 보여 주는 것

- 갈고리돌기·벌집뼈융기(bulla) 같은 가쪽벽 세부 뼈 모양(반달틈새는 홈 관 하나로만), 코선반 속 정맥 얼기, 냄새 점막 구역, 키셀바흐 부위.
- 실제 굴 모양의 개인차(이마굴 없는 사람, 위턱굴 속 칸막이 등). 굴 크기는 이 몸 좌표의 뼈 크기에 맞춘 근사다.
- 공기 칸의 경계는 격자(0.4 mm)라 얇은 틈(위콧길·반달틈새)은 실제보다 두껍거나 끊겨 보인다.
- 코안뜰 피부·코털, 바깥코 피부(코연골만 skeleton 에 있음).

## 흔한 실수

- 굴·콧길 모양을 실측이라고 말한다(모두 뼈 부피에서 깎거나 자리로 나눈 근사).
- 위턱굴이 아래콧길로 열린다고 말한다(중간콧길, 아래콧길은 코눈물관).
- 나비굴이 위콧길로 열린다고 말한다(나비벌집오목).
- 코중격 판 전체를 보습뼈로 말한다(보습뼈·벌집뼈 수직판·코중격연골이 함께 이루고, 이 판은 그 사이 빈 곳까지 메운 근사).
- 왼쪽·오른쪽은 환자 기준(+X 가 환자 왼쪽).

출처: room821 근사(CC BY 4.0). 기준 뼈: BodyParts3D (c) DBCLS CC BY 4.0(skeleton·eye-ear 묶음).
비교 도판: Gray's Anatomy 854·855·856·859·862(공유 저작물), OpenStax 724 Paranasal Sinuses(CC BY 3.0).
