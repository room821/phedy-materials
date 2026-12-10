# 호흡세기관지 → 세 갈래 컵 관벽 → 말단 주머니 송이

lung-pair 3차 판. 단위 `um` (1 좌표 = 1 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-respiratory-unit-viewer.html).

부위는 **제자리에서 강조**한다. `meta.views`의 `show`는 진하게 칠할 노드이고, `ghost`는 같은 판에 회색 반투명으로 남길 모든 나머지 노드다. `show`만 켜는 isolate 방식이 아니다. 기본은 `focus_alveolus`. 보기 페이지의 메뉴 또는 선택 콜백은 `review3/context-view.js`의 `applyView(v, key)`로 v7 `setColor`, `ghost`, `highlight`를 호출한다. 카메라는 선택 부위가 아니라 같은 판 전체를 맞춘다.

```js
// mount는 함께 전달한 repo/parts/model-viewer/v7/viewer.js 사용
// GLTFLoader가 바꾸기 전 원본 노드명 매핑을 포함한 판이다.
import { applyView } from '../../codex/lung-pair/review3/context-view.js';
const v = await mount(el, { model, meta, look: 'schematic' });
applyView(v, meta.default_view);
applyView(v, 'focus_alveolus');
```

name_ko의 **(추정)**은 형태 후보다. 공기공간 덩이는 조직이 아니며 watershed 경계는 계산 절단면이다. 구조 색은 조직 실물색이 아니라 공통 이름표다. 미확인 구조를 선택하면 전체 관찰 문맥은 회색으로 남고 ‘못 가름’을 표시한다.

|공통 이름|구조 ID|노드|근거|
|---|---|---|---|
|허파꽈리관|lung.alveolar_duct|lung.alveolar_duct__cup_wall_1|Gray975 기반 설명 도식. 육각 입구를 공유하는 열린 컵의 안·바깥 면만 연결한 관벽. 원통 기저·구 부착 없음. 관 앞쪽 컵을 제거하여 공통 통로와 안쪽 오목면 노출.|
|허파꽈리주머니|lung.alveolar_sac|lung.alveolar_sac__terminal_cluster_1|각 꽈리관 끝 공통 뜰의 벽을 여러 열린 컵으로 둘러싼 주머니 송이. 근위 입구와 앞쪽 절개는 열려 있다.|
|허파꽈리관|lung.alveolar_duct|lung.alveolar_duct__cup_wall_2|Gray975 기반 설명 도식. 육각 입구를 공유하는 열린 컵의 안·바깥 면만 연결한 관벽. 원통 기저·구 부착 없음. 관 앞쪽 컵을 제거하여 공통 통로와 안쪽 오목면 노출.|
|허파꽈리주머니|lung.alveolar_sac|lung.alveolar_sac__terminal_cluster_2|각 꽈리관 끝 공통 뜰의 벽을 여러 열린 컵으로 둘러싼 주머니 송이. 근위 입구와 앞쪽 절개는 열려 있다.|
|허파꽈리관|lung.alveolar_duct|lung.alveolar_duct__cup_wall_3|Gray975 기반 설명 도식. 육각 입구를 공유하는 열린 컵의 안·바깥 면만 연결한 관벽. 원통 기저·구 부착 없음. 관 앞쪽 컵을 제거하여 공통 통로와 안쪽 오목면 노출.|
|허파꽈리주머니|lung.alveolar_sac|lung.alveolar_sac__terminal_cluster_3|각 꽈리관 끝 공통 뜰의 벽을 여러 열린 컵으로 둘러싼 주머니 송이. 근위 입구와 앞쪽 절개는 열려 있다.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__three_open_outlets|근위 열린 호흡세기관지의 세 갈래 내강. 원통형 면은 근위부에만 있고 꽈리관 구간에는 없다.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_1|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_2|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_3|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_4|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_5|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|허파꽈리|lung.alveolus|lung.alveolus__wall_cup_6|관벽을 이루는 열린 허파꽈리 컵 1개. 관벽의 같은 면과 제자리에서 겹쳐 강조한다. 실측 공기공간 아님.|
|혈관|lung.blood_vessel|lung.blood_vessel|관 옆을 지나는 설명용 혈관 가지. 동맥·정맥 계통과 미세혈관은 그리지 않음.|


## 위치 연결과 한계

- Gray975의 분기·공통 통로·말단 주머니 관계를 표현한 교육용 도식이며 실측 표본이 아니다.
- 앞쪽 컵을 걷어내 내부 오목면을 보인다. 육각 분할·세 갈래·컵 크기·벽 두께는 표시용 근사다.
- 주머니의 구면 배치도 컵 면만 사용하며 꽉 찬 구가 아니다. 실제판 주머니는 못 가름.
- 선택 꽈리 6개는 같은 관벽 컵을 강조하는 겹침 면이다. 실제 watershed 방 12개와 일대일 대응하지 않는다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

room821 phedy-materials / ladder-lung, constructed textbook schematic after Gray Anatomy 1918, figs. 974–975 (public domain); organ context: HuBMAP CCF 3D Reference Object Library v1.2, VH_M_Lung (CC BY 4.0).


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
