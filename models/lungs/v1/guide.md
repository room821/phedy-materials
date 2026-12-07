# 허파 묶음(hub-lungs) 쓰는 법

이 문서는 묶음에 무엇이 들어 있고, 수업에서 무엇을 어떻게 보여 줄 수 있는지 적은 것이다.
출처는 HuBMAP CCF 3D Reference Object Library v1.2 의 허파(VH_M_Lung, Visible Human 남성 실측 분할, CC BY 4.0)다. room821 이 BodyParts3D 몸 좌표의 허파 자리(가슴우리·세로칸·기관지 나무)에 닮음 변환(크기·회전·자리)으로 맞췄다. 모양은 실측 그대로이고, 자리 맞춤 때문에 갈비뼈·가로막과 몇 mm 겹치거나 뜰 수 있다.
화면에 출처(v.credit)를 적는다. 예전 근사 허파(lungs)를 대신한다.

## 같은 몸 좌표

- 모든 계통 묶음은 한 몸 좌표(Y 위, +Z 몸 앞, +X 환자 왼쪽, m)를 쓴다. 그대로 겹친다.
  ```js
  const v = await mount(el, {
    model: ['hub-lungs/lungs.glb', 'skeleton/skeleton-body.glb', 'arteries/arteries.glb', 'veins/veins.glb'],
    meta:  ['hub-lungs/meta.json', 'skeleton/meta.json', 'arteries/meta.json', 'veins/meta.json'],
  });
  ```
  게시본에서는 같은 자리의 .glb.js·meta.js 를 준다. 모형마다 노드 이름을 따로 찾으므로 이름이 겹쳐도 섞이지 않는다.

## 들어 있는 것(57개)

| group | 부위(name_ko) |
|---|---|
| segment_right_upper | 오른허파 꼭대기구역·뒤구역·앞구역 |
| segment_right_middle | 오른허파 가쪽구역·안쪽구역 |
| segment_right_lower | 오른허파 위구역·안쪽바닥구역·앞바닥구역·가쪽바닥구역·뒤바닥구역 |
| segment_left_upper | 왼허파 꼭대기구역·뒤구역·앞구역·위혀구역·아래혀구역 |
| segment_left_lower | 왼허파 위구역·안쪽바닥구역·앞바닥구역·가쪽바닥구역·뒤바닥구역 |
| airway | 기관, 기관용골 |
| bronchus | 오른주기관지·왼주기관지, 중간기관지, 엽기관지 다섯, 구역기관지(오른쪽 10, 왼쪽 10), 기관지(갈림 부분) |
| cartilage | 기관연골, 기관지 연골, 후두 연골(방패·반지·모뿔·잔뿔·후두덮개) |
| hilum | 오른허파문, 왼허파문 |

- 허파는 기관지허파구역(오른쪽 10, 왼쪽 10)으로 나뉘어 있다. 엽은 group 으로 고른다: `v.isolate((p) => p.group === 'segment_right_middle')`.
- 구역기관지 이름이 구역 이름과 짝을 이룬다(오른쪽 앞바닥구역기관지 ↔ 오른허파 앞바닥구역).
- 왼허파는 안쪽바닥구역이 따로 있다(앞안쪽바닥구역으로 합쳐 세는 교과서도 있다. 교안에 어느 쪽을 따르는지 적는다).

없는 것: 허파동맥·허파정맥(arteries·veins 묶음), 가슴막, 허파꽈리(미세 구조는 따로), 기관지동맥, 림프절.

## 보이게 하는 법

- 기관지 나무는 허파 속에 있어 겉이 가린다. 구역을 모두 `v.ghost((p) => p.group.startsWith('segment'), 0.15)` 하고 기관지만 본다.
- 보기: 구역 이름 시험은 `'atlas'`(구역마다 색이 갈린다), 실물은 `'realistic'`, 다른 계통과의 관계는 `'schematic'`.
- 가로 단면(CT 맞대기): `v.clip({ part: '기관용골', normal: [0, 1, 0] })` 로 용골 높이 위를 걷고 위에서 본다. 자른 면이 채워져 구역 경계가 보인다.

## 수업에서 자주 보여 주는 것

### 1. 엽과 틈새

```js
const lobe = { segment_right_upper: '#d98c5f', segment_right_middle: '#e8c15a', segment_right_lower: '#7fa86b',
               segment_left_upper: '#6a9ed3', segment_left_lower: '#a88bc9' };
for (const [g, c] of Object.entries(lobe)) v.highlight((p) => p.group === g, { color: c });
v.focus('오른허파문', { from: [-1, 0.1, 0.2] });   // 오른쪽 옆: 빗틈새·수평틈새
```
- 왼쪽 옆에서는 빗틈새 하나만 있다. 혀구역(위혀·아래혀)은 오른허파 중간엽에 해당한다.

### 2. 구역기관지 하나 따라가기(기관지내시경·구역 절제)

```js
v.ghost(() => true, 0.1);
v.highlight(['기관', '오른주기관지', '중간기관지', '오른아래엽기관지', '오른쪽 위구역기관지', '오른허파 위구역'], { color: '#d9412b' });
v.flow(['기관', '오른주기관지', '중간기관지', '오른아래엽기관지', '오른쪽 위구역기관지'], { color: '#ffcc00' });
```

### 3. 흡인이 잘 가는 곳

- 오른주기관지가 왼쪽보다 짧고 굵고 곧다. 누운 자세 흡인은 오른허파 아래엽 위구역·위엽 뒤구역으로 간다.
- `v.highlight(['오른주기관지', '왼주기관지'])` 뒤 앞에서(`from: [0, 0, 1]`) 각도를 비교한다.

## 흔한 실수

- 왼쪽·오른쪽은 환자 기준(+X 가 환자 왼쪽).
- 예전 근사 허파(lungs, 엽 다섯)와 같이 띄운다. 둘 중 하나만 쓴다.
- '허파' 처럼 이름 일부만 주면 구역 스무 개가 다 잡힌다.
- 자리 맞춤의 몇 mm 어긋남을 해부학 사실처럼 말한다.
