# 허파 전체 · 허파동맥·정맥과 기관지 나무

lung-pair 3차 판. 단위 `m` (1 좌표 = 1e+06 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-organ-diagram-3d-viewer.html).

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
|허파엽|lung.lobe|lung.lobe__VH_M_right_posterior_basal|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_upper_R|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_anterior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_posterior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_apical_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_superior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_posterior_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_medial_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_lateral_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_anterior_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_lower_R|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_middle_R|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_medial_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_right_lateral_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_R|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_superior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_posetrior_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_medial_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_lateral_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_anterior_basal_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_lower_L|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_lingula_inferior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_apical_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_anterior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_posterior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파엽|lung.lobe|lung.lobe__VH_M_left_lingula_superior_bronchopulmonary_segment|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_upper_L|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파문|lung.hilum|lung.hilum__VH_M_hilum_L|기존 lungs/v1의 원본 형상 재사용. 장기 문맥의 같은 구조 이름·색을 적용. 개별 구역 명칭은 source_name_ko로 보존.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__BP3D_FJ2924|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파동맥 가지|lung.pulmonary_artery|lung.pulmonary_artery__BP3D_FJ3019|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ2925|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ2933|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ2944|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ2950|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ2955|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ3020|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ3031|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|허파정맥 가지|lung.pulmonary_vein|lung.pulmonary_vein__BP3D_FJ3040|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2441|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2442|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2443|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2444|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2445|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2446|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2447|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2448|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2449|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2450|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2451|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2452|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2453|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2454|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2455|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2456|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2457|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2458|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2459|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2460|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2461|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2462|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2463|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2464|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2465|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2466|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2467|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2468|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2469|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2470|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2471|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2472|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2473|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2474|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2475|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2476|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2477|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2478|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2479|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2480|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2481|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2482|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2483|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2484|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2485|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2486|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2487|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2488|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2489|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2490|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2491|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2492|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2493|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2494|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2495|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2496|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2497|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2498|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2499|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2500|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2501|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2502|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2503|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2504|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2505|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2506|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2507|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2508|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2509|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2510|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2511|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2512|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2513|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2514|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2515|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2516|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2517|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2518|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2519|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2520|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2521|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2522|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2523|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2524|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2525|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2526|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2527|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2528|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2529|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2530|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2531|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2532|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2533|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2534|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2535|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2536|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2537|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2538|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2539|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|
|기관지|lung.bronchus|lung.bronchus__BP3D_FJ2540|BodyParts3D 원본 노드의 몸 좌표를 유지한 삼각형 표면(QEM). 별도 위치·배율·회전 정합 없음.|


## 위치 연결과 한계

- HuBMAP 기반 허파 표면과 BodyParts3D 혈관·기관지는 서로 다른 표본의 몸 좌표를 공유한다. 몸 좌표는 그대로이며 미세 정합·표본 일치는 주장하지 않는다.
- 실제판에서 허파동맥·허파정맥은 못 가름. 도식의 두 계통을 실제 혈관 일반 후보와만 비교한다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

HuBMAP CCF 3D Reference Object Library v1.2 (Visible Human male), CC BY 4.0 / 몸 좌표 맞춤 room821 / BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
