# 허파꽈리 사이막 · 공유 벽과 모세혈관

lung-pair 3차 판. 단위 `m` (1 좌표 = 1e+06 μm). [맞대기 검수](../../codex/lung-pair/review3/index.html), [REPORT3](../../codex/lung-pair/REPORT3.md), [v7 보기](../../codex/lung-pair/review3/lung-septum-diagram-3d-viewer.html).

부위는 **제자리에서 강조**한다. `meta.views`의 `show`는 진하게 칠할 노드이고, `ghost`는 같은 판에 회색 반투명으로 남길 모든 나머지 노드다. `show`만 켜는 isolate 방식이 아니다. 기본은 `focus_alveolar_septum`. 보기 페이지의 메뉴 또는 선택 콜백은 `review3/context-view.js`의 `applyView(v, key)`로 v7 `setColor`, `ghost`, `highlight`를 호출한다. 카메라는 선택 부위가 아니라 같은 판 전체를 맞춘다.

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
|허파꽈리 사이막|lung.alveolar_septum|lung.alveolar_septum|두 허파꽈리 사이의 공유 벽. 과장된 표시 두께 14µm, 콘공은 벽을 관통하는 구멍. 실측 조직 아님.|
|콘공(허파꽈리 구멍)|lung.pore_of_kohn|lung.pore_of_kohn|도식 공유 벽의 두 면을 잇는 통로. 주위 청록 테두리로 표시. 크기는 설명용이며 실제 스캔 동정과 독립.|
|모세혈관|lung.capillary|lung.capillary|공유 벽 안의 모세혈관 그물. 직경 8µm의 대표 표시. 세로·가로 연결은 교육용 단순화.|
|1형 허파꽈리세포|lung.type_i_pneumocyte|lung.type_i_pneumocyte__01|얇고 넓게 벽 표면을 덮는 1형 세포의 위치·형태 도식.|
|1형 허파꽈리세포|lung.type_i_pneumocyte|lung.type_i_pneumocyte__02|얇고 넓게 벽 표면을 덮는 1형 세포의 위치·형태 도식.|
|1형 허파꽈리세포|lung.type_i_pneumocyte|lung.type_i_pneumocyte__03|얇고 넓게 벽 표면을 덮는 1형 세포의 위치·형태 도식.|
|1형 허파꽈리세포|lung.type_i_pneumocyte|lung.type_i_pneumocyte__04|얇고 넓게 벽 표면을 덮는 1형 세포의 위치·형태 도식.|
|1형 허파꽈리세포|lung.type_i_pneumocyte|lung.type_i_pneumocyte__05|얇고 넓게 벽 표면을 덮는 1형 세포의 위치·형태 도식.|
|2형 허파꽈리세포|lung.type_ii_pneumocyte|lung.type_ii_pneumocyte__01|벽 표면 접합부의 둥근 2형 세포 도식. 층판소체는 생략.|
|2형 허파꽈리세포|lung.type_ii_pneumocyte|lung.type_ii_pneumocyte__02|벽 표면 접합부의 둥근 2형 세포 도식. 층판소체는 생략.|
|2형 허파꽈리세포|lung.type_ii_pneumocyte|lung.type_ii_pneumocyte__03|벽 표면 접합부의 둥근 2형 세포 도식. 층판소체는 생략.|
|허파꽈리|lung.alveolus|lung.alveolus__side_1|공유 사이막 양쪽 공기 공간의 교육용 반구 윤곽. 조직이 아닌 위치도.|
|허파꽈리|lung.alveolus|lung.alveolus__side_2|공유 사이막 양쪽 공기 공간의 교육용 반구 윤곽. 조직이 아닌 위치도.|


## 위치 연결과 한계

- 벽·세포·구멍은 읽기 위한 대표 크기다. 이 도식에서 실제 혈액공기장벽 두께를 재면 안 된다.
- Gray974–975는 관·주머니 배열의 기준이다. 세포 종류와 미세 장벽 두께를 직접 판독한 자료가 아니다.
- 두 공기 윤곽은 반투명 위치도이며 실제판에서 새로 만든 꽈리 모양으로 사용하지 않는다.

zoom·child_links·related_children의 registration_verified=false 연결은 대표 확대 자리이며 실측 정합이 아니다. 하늘색 틀은 만든 설명용 표식(made=true, role=landmark)이다. 이전 review/review2 자료는 과거 판이며 현재 검수는 이 문서 위의 lung-pair/review3 링크다.

## 출처

lung-pair constructed schematic; Gray 1918 refs public domain


축척은 unit_um(한 좌표의 μm)을 우선 사용합니다. m=1000000, mm=1000, um=1입니다. review3/physical-scale.js의 scaleBar는 카메라 기준 거리를 원본 좌표로 받아 μm 환산 후 mm·μm·nm 눈금을 고릅니다. 확대·회전·크기 변경 때 다시 계산합니다. units를 무시하고 m로 가정하지 않습니다.
