# 왼허파 일부 판 · 빈 기관지와 찬 혈관 후보

lung-pair 3차 판. 단위 `m` (1 좌표 = 1e+06 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-real-3d-viewer.html).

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
|기관지(추정)|lung.bronchus|lung.bronchus|3축 단면에서 밝은 벽에 둘러싸인 저신호 내강을 추적. 내강 CC>=40복셀, 실제 밝은 벽 2.5복셀 이내. 속이 찬 혈관 후보와 분리.|
|혈관(추정)|lung.blood_vessel|lung.blood_vessel|기관지의 저신호 내강에서 >2.5복셀 떨어진 고신호 솔리드 코어. opening1, CC>=45, 공분산 장축비>=1.25 후 원 신호 안으로 1복셀 확장. 동맥/정맥 구별 못 함.|
|왼허파 일부 관찰 외피(추정)|lung.organ|lung.organ|스캔 일부의 질감 기반 ROI 외피. 해부학적 허파 전체나 가슴막 분할이 아니다. 계산상 잘린 경계 폐쇄면은 별도 옅은 단면 노드로 분리.|
|아래엽 기저부(추정)|lung.lower_lobe_basal|lung.lower_lobe_basal|dataset 경로 VOI-02-lower-lobe-basal. 원본 정합 메타 없음. 스캔 장축 80백분위 단면 안의 중심점에 표시한 대표 위치이며 실제 VOI 좌표가 아니다.|
|스캔·ROI 잘린 면(계산상 폐쇄)|lung.organ|lung.organ__crop_closure|원본 ROI 외피의 기존 폐쇄 삼각형 중 경계 3.21mm 이내·축 법선 성분>0.50인 면을 그대로 분리. 실제 가슴막이나 새로운 해부학 면이 아닌 계산상 절단 단면.|


## 위치 연결과 한계

- 이 입력 스캔·관찰 ROI는 왼허파 전체가 아니다. 네모난 경계는 표본·스캔·ROI 절단이며 허파의 정상 외곽이 아니다.
- 속이 빈 관벽/찬 고신호 관의 분리 후보이다. 위상차 신호·부분체적·불완전 링 때문에 오분류 가능.
- 허파동맥과 허파정맥은 못 가름. 엽간열도 안정적으로 못 가름.
- 하늘색 큐브는 아래엽 기저부의 추정 위치 표식이며 실제 미세 VOI 등록 영역이 아니다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

Human Organ Atlas (HiP-CT, ESRF), donor LADAF-2020-27, CC BY 4.0, DOI: 10.15151/ESRF-DC-572196058


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
