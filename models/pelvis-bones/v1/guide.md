# 골반뼈 묶음(hub-pelvis-bones) 쓰는 법

이 문서는 묶음에 무엇이 들어 있고, 수업에서 무엇을 어떻게 보여 줄 수 있는지 적은 것이다.
출처는 HuBMAP CCF 3D Reference Object Library v1.2 의 골반(VH_M_Pelvis, Visible Human 남성 실측 분할, CC BY 4.0)이다.
room821 이 볼기뼈 둘을 한 닮음 변환(크기 0.93)으로 BodyParts3D 볼기뼈에, 엉치뼈와 꼬리뼈를 같은 크기의 굳은 몸 변환으로 BodyParts3D 엉치뼈에 맞췄다. 모양은 실측 그대로다.
화면에 출처(v.credit)를 적는다.

이 묶음의 쓸모는 둘이다. 꼬리뼈가 따로 있고, 엉덩뼈·궁둥뼈·두덩뼈가 나뉘어 있으며 뼈마다 치밀뼈(겉)와 해면뼈(속)가 따로 있다.

## 같은 몸 좌표

- 모든 계통 묶음은 한 몸 좌표(Y 위, +Z 몸 앞, +X 환자 왼쪽, m)를 쓴다.
  ```js
  const v = await mount(el, {
    model: ['hub-pelvis-bones/hub-pelvis-bones.glb', 'skeleton/skeleton-body.glb', 'muscles-trunk/muscles-trunk.glb'],
    meta:  ['hub-pelvis-bones/meta.json', 'skeleton/meta.json', 'muscles-trunk/meta.json'],
  });
  v.hide(['오른쪽 볼기뼈', '왼쪽 볼기뼈']);   // skeleton 쪽 볼기뼈(이 묶음과 겹침)
  ```
  skeleton 의 엉치뼈는 이름이 같아('엉치뼈') 이름으로는 한쪽만 숨길 수 없다. 둘이 거의 겹치므로(평균 3 mm) 그대로 두어도 되고, 깜빡임이 보이면 skeleton 없이 이 묶음만 쓴다.

## 들어 있는 것(14개)

| group | 부위(name_ko) |
|---|---|
| compact_bone | 왼쪽·오른쪽 엉덩뼈 치밀뼈, 왼쪽·오른쪽 궁둥뼈 치밀뼈, 왼쪽·오른쪽 두덩뼈 치밀뼈 |
| spongy | 왼쪽·오른쪽 엉덩뼈 해면뼈, 왼쪽·오른쪽 궁둥뼈 해면뼈, 왼쪽·오른쪽 두덩뼈 해면뼈 |
| bone | 엉치뼈, 꼬리뼈 |

- 엉덩뼈·궁둥뼈·두덩뼈 경계는 어른 뼈에서는 보이지 않는 선(볼기뼈절구에서 Y 자로 붙음)이다. 원본이 나눈 선을 따른 것이고, 실제 뼈에 금이 있는 것이 아니다.
- 해면뼈는 치밀뼈 속을 거의 채우는 한 덩어리다. 잔기둥(trabecula) 하나하나는 없다. 미세 구조는 micro-osteon 묶음.
- 엉치뼈·꼬리뼈는 치밀/해면으로 나뉘어 있지 않다.
- 맞춤 숫자는 meta.json 의 `fit`: BodyParts3D 볼기뼈와 평균 3~3.5 mm, 엉치뼈+꼬리뼈와 3 mm.

없는 것: 엉치엉덩관절·두덩결합의 연골과 인대, 엉치결절인대·엉치가시인대, 골수(색만 해면뼈로), 넙다리뼈.

## 꼬리뼈가 놓인 자리

- skeleton 묶음(BodyParts3D)에는 꼬리뼈가 따로 없다. 대신 BodyParts3D '엉치뼈' 아래 끝 약 1.5 cm 가 가는 꼬리처럼 이어져 있는데, 이 묶음의 꼬리뼈가 바로 그 자리에 놓인다(꼬리뼈 3 mm 안에 BodyParts3D 엉치뼈 끝 꼭짓점 213 개).
- 꼬리근(muscles-trunk 의 왼·오른 꼬리근, 엉덩꼬리근) 안쪽 끝이 꼬리뼈에 0.2~0.7 mm 로 닿는다. 골반바닥 근육 닿는 곳을 보여 줄 수 있다.
- 엉치뼈는 볼기뼈 변환에서 11도 더 돌려 맞췄다(VH 의 엉치뼈 아래쪽이 BodyParts3D 보다 1.5 cm 뒤로 휘어 있었음). 엉치엉덩관절 면은 0.2 mm 로 붙어 있다.

## 보이게 하는 법

- 해면뼈는 치밀뼈 속에 있어 보이지 않는다. 치밀뼈를 비치게 한다: `v.ghost((p) => p.group === 'compact_bone', 0.15)`.
- 보기: `'atlas'`·`'realistic'` 에서 치밀뼈는 뼈 색, 해면뼈는 붉은 갈색(장기 색)으로 갈린다. 보기 부품에 해면뼈 전용 조직 색이 없어서 장기 색을 빌린 것이다. `'schematic'` 은 모두 회색.
- 자르기(clip)는 자른 면을 치밀뼈 색으로 채워 속의 해면뼈가 가려진다. 겉과 속 차이는 ghost 로 보여 준다.

## 수업에서 자주 보여 주는 것

### 1. 볼기뼈를 이루는 세 뼈

```js
v.highlight((p) => /엉덩뼈 치밀뼈/.test(p.name_ko), { color: '#d98c5f' });
v.highlight((p) => /궁둥뼈 치밀뼈/.test(p.name_ko), { color: '#6a9ed3' });
v.highlight((p) => /두덩뼈 치밀뼈/.test(p.name_ko), { color: '#7fa86b' });
v.focus('왼쪽 엉덩뼈 치밀뼈', { from: [1, 0, 0.2] });   // 왼쪽 옆: 볼기뼈절구에서 셋이 만난다
```

### 2. 치밀뼈와 해면뼈

```js
v.ghost((p) => p.group === 'compact_bone', 0.15);
v.focus(['왼쪽 엉덩뼈 치밀뼈', '왼쪽 두덩뼈 치밀뼈'], { from: [1, 0, 0.3] });
```
- 엉덩뼈 날개 가운데는 얇아 해면뼈가 적고, 엉덩뼈능선·볼기뼈절구 둘레·궁둥뼈결절은 두껍다.

### 3. 꼬리뼈와 골반바닥

```js
v.isolate(['엉치뼈', '꼬리뼈', '왼쪽 꼬리근', '오른쪽 꼬리근']);   // muscles-trunk 함께
v.highlight('꼬리뼈', { color: '#d9412b' });
v.focus('꼬리뼈', { from: [1, -0.3, 0] });
```
(근육 이름은 muscles-trunk meta.json 의 name_ko 로 확인한다.)

## 흔한 실수

- 왼쪽·오른쪽은 환자 기준(+X 가 환자 왼쪽).
- skeleton 의 볼기뼈와 이 묶음의 치밀뼈를 같이 보여 두 겹이 깜빡인다.
- 해면뼈를 '골수' 로 설명한다(조각은 해면뼈 덩어리 모양일 뿐 골수가 따로 있지 않다).
- 엉덩뼈·궁둥뼈·두덩뼈 사이 선을 어른 뼈의 실제 틈으로 말한다.
