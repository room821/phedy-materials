# 허파꽈리 · 굵은 공기 축과 개별 방

lung-pair 3차 판. 단위 `m` (1 좌표 = 1e+06 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-alveoli-real-3d-viewer.html).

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
|허파꽈리관(추정)|lung.alveolar_duct|lung.alveolar_duct|공기 신호 Gaussian.65<18500의 3D 골격. 실제 EDT 반경>=31복셀(151.9µm)의 굵은 축을 선택하고 local clearance의 .33배(최대11복셀) 안 공기만 표시. 큰 3개 연결성분. 골격의 굵은 축 후보이지 조직 관벽의 확정 동정 아님.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_042|공기 공간 EDT watershed 구획 42. 크기 144781복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_018|공기 공간 EDT watershed 구획 18. 크기 112699복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_056|공기 공간 EDT watershed 구획 56. 크기 102313복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_071|공기 공간 EDT watershed 구획 71. 크기 98170복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_038|공기 공간 EDT watershed 구획 38. 크기 96076복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_032|공기 공간 EDT watershed 구획 32. 크기 86389복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_061|공기 공간 EDT watershed 구획 61. 크기 66918복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_077|공기 공간 EDT watershed 구획 77. 크기 54660복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_089|공기 공간 EDT watershed 구획 89. 크기 52333복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_066|공기 공간 EDT watershed 구획 66. 크기 48838복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_086|공기 공간 EDT watershed 구획 86. 크기 42631복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|허파꽈리(추정)|lung.alveolus|lung.alveolus__room_092|공기 공간 EDT watershed 구획 92. 크기 40923복셀, crop 안에 완전히 포함. 관 축의 watershed 구역에 인접한 방. 실제 해부학적 꽈리와 일대일 검증 안 됨.|
|혈관(추정)|lung.blood_vessel|lung.blood_vessel|Gaussian.65>24500, opening2로 남는 찬 밝은 관 코어. CC>=120, 공분산 장축/중간축>2; 원 밝기>21500 안으로 1복셀 확장. 세기관지 벽이나 두꺼운 접합 조직 혼입 가능. 동·정맥 구별 못 함.|
|허파꽈리 사이막|lung.alveolar_septum|lung.alveolar_septum|원본 4.9µm, Gaussian.65>18500의 관찰 벽. 공기 공간 구획을 이해하는 반투명 문맥. 취득 crop 경계에 캡을 만들지 않음.|
|허파꽈리관(추정)|lung.alveolar_duct|lung.alveolar_duct__observed_wall|원본 밝은 사이막 메시에서 선택 공기축의 국소 EDT 반경 0.65–1.3배(+4복셀) 범위 표면을 분류. 벽은 원본 삼각형 그대로이며 별도 입구 고리 덩이를 만들지 않음. 관벽·꽈리 입구 둘레 형태 후보.|
|허파꽈리 사이막|lung.alveolar_septum|lung.alveolar_septum__detail_landmark|선택 실제 방 인근 관찰 벽 위의 대표 사이막 확대 위치. 2.45µm 스캔의 정합 좌표가 아니며 틀 크기도 표본 범위가 아님.|


## 위치 연결과 한계

- 허파꽈리관·개별 꽈리는 거리변환 골격과 watershed의 형태 후보이며 수동 정답 검증은 없다.
- 혈관/세기관지의 완전 구분 및 동맥/정맥 구별은 못 가름. 고신호 찬 관 후보만 혈관(추정)으로 표시.
- 색 덩이는 실제 저신호 공기 복셀의 경계이며 조직이 아니다. watershed 분할면은 계산 경계이다.
- 허파꽈리주머니는 못 가름. 전체 공기 골격 끝점 둘레의 완전 방 무리를 재검사했으나 공통 뜰과 진짜 말단을 검증하지 못해 확정 노드 없음.
- 하늘색 사이막 위치 틀은 대표 확대 자리(추정)이며 2.45µm 입력의 정합 경계가 아니다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

Human Organ Atlas (HiP-CT, ESRF), donor LADAF-2020-27, CC BY 4.0, DOI: 10.15151/ESRF-DC-572191782


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
