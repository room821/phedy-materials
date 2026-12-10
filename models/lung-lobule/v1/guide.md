# 허파소엽 · 불규칙 사이막과 허파세엽, 중앙 기도와 동맥

lung-pair 3차 판. 단위 `um` (1 좌표 = 1 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-lobule-viewer.html).

부위는 **제자리에서 강조**한다. `meta.views`의 `show`는 진하게 칠할 노드이고, `ghost`는 같은 판에 회색 반투명으로 남길 모든 나머지 노드다. `show`만 켜는 isolate 방식이 아니다. 기본은 `focus_bronchus`. 보기 페이지의 메뉴 또는 선택 콜백은 `review3/context-view.js`의 `applyView(v, key)`로 v7 `setColor`, `ghost`, `highlight`를 호출한다. 카메라는 선택 부위가 아니라 같은 판 전체를 맞춘다.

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
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_8|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_8|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_8|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_9|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_9|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_9|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_10|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_10|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_10|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_11|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_11|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_11|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_12|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_12|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_12|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_13|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_13|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_13|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_14|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_14|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_14|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_15|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_15|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_15|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_16|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_16|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_16|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_17|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_17|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_17|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_18|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_18|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_18|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_19|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_19|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_19|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_20|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_20|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_20|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_21|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_21|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_21|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_22|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_22|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_22|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_23|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_23|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_23|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_24|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_24|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_24|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_25|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_25|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_25|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_26|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_26|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_26|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|소엽사이막|lung.interlobular_septum|lung.interlobular_septum__septum_27|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__septal_vein_27|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|림프관|lung.lymphatic|lung.lymphatic__septal_lymph_27|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__lobular_bronchiole|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__central_artery|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_0|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_1|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_2|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_3|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_4|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_5|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_6|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|세기관지|lung.bronchiole|lung.bronchiole__branch_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|종말세기관지|lung.terminal_bronchiole|lung.terminal_bronchiole__terminal_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파세엽|lung.acinus|lung.acinus__acinus_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__acinar_artery_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|호흡세기관지|lung.respiratory_bronchiole|lung.respiratory_bronchiole__acinar_airway_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__acinar_vein_7|기존 교과서 도식 형상을 그대로 보존하고 공통 구조 ID·색을 적용. 복합 기도 벽에는 주변 꽈리가 포함됨.|


## 위치 연결과 한계

- 불규칙 다면체 소엽과 여덟 세엽은 교육용 대표 배열이다. 개인의 실측 소엽이나 전체 세엽 수가 아니다.
- 반투명 세엽은 실제로 부피를 채우는 울퉁불퉁한 허파꽈리 실질 덩이이다. 표면 돌기는 여러 꽈리를 합친 낮은 배율의 조직 표시이며 개별 200 um 꽈리로 해석하지 않는다.
- 사이막은 굴곡 있는 100 um 닫힌 막 조각이다. 앞쪽도 남겨 두되 더 투명하게 나눠 중앙 나무와 세엽을 볼 수 있게 했다.
- 기도와 동맥의 곡선 분지는 함께 들어가며 정맥과 림프관은 주변 사이막에 분지한다. 혈관 굵기는 가독성을 위한 대표값이다.
- 소엽의 관벽은 분지마다 닫힌 재료로 겹쳐 접합했다. 이 배율의 분기 내강 전체를 불리언으로 합치지는 않았다. 다음 호흡부 단계에서 연속 공기길을 별도로 검사한다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

room821 phedy-materials / ladder-lung, constructed textbook schematic after Gray Anatomy 1918, figs. 974–975 (public domain); organ context: HuBMAP CCF 3D Reference Object Library v1.2, VH_M_Lung (CC BY 4.0).


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
