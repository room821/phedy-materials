# 교과 대표 생물 분류 · bio-taxa v1

```js
import data from './data.js';
const byId = new Map(data.taxa.map(row => [row.id, row]));
```

기준 행은 `taxa`에 있다. JSON과 JS는 같은 내용이다. 한국어 이름이 null이면 원문 이름과 ‘한국어 미확인’을 표시하며 새 이름을 추측하지 않는다. 같은 ID를 다른 표의 개별 실체로 복제하지 말고 참조한다.

`ladder_level`은 조직 단계다. 크기는 `size.unit`이 μm이며 `dimension`, `kind`, `context_ko`, `source_url`을 함께 읽는다. 단일 평균값을 관찰 범위로 표현하지 않는다. null은 0이 아니고, 종의 모든 세포에 적용할 값이 아니다. 도식 GLB의 길이는 표시용이므로 이 수치를 도식 좌표에서 재측정하지 않는다.

`parent_ids`는 원본 is_a 경로에서 선택된 가장 가까운 조상이다. `ontology_parent_ids`는 원본 직접 부모이며 파일 밖의 ID일 수 있다. `part_of_ids`와 `diagram_container_id`는 포함 관계이므로 분류 부모와 합치지 않는다. 자식이 없다는 것은 이 부분집합의 끝이라는 뜻이다.

- 원본 NCBI 전체 lineage를 보존한 선정 부분집합. 중간 clade·no rank를 지우지 않는다.
- 3역 6계는 teaching_kingdoms 별도 교육 overlay다. 원생생물계는 비단일계통이고 이 판에서는 조류를 포함한다. 식물계는 육상식물 범위. 바이러스는 3역 밖이어서 제외했다.
- 한국어 종명 미확인 3종은 null. 희귀 생물의 음역 표기는 공식 한국명 확정이 아니다.
- NCBI 현재 채택명과 교과 학명 동의명을 구별한다. 검색·응답 원본은 sources/taxonomy/에 있다.

출처·버전·라이선스·필드 설명은 meta.json, 원본과 SHA-256은 sources/에 있다. 번역·선정·연결·표시색을 수정했다. CC BY 자료를 재배포할 때 제공자·원문 URL·버전·라이선스 및 수정 사실을 유지한다. 원자료는 보증 없이 제공된다.

## 분류 계층과 교과 체계

`taxa`에는 대표 168종과 NCBI가 응답한 중간 조상 전체가 있다. `representative_ids`만 종 선정 목록으로 센다. 조상은 kingdom·phylum·class뿐 아니라 domain·clade·no rank 등을 포함한다. 이 표는 전체 생물 분류 목록이 아니다. `parent_id`는 원본 직접 부모이고 `child_ids`는 이 부분집합에 포함된 자식만이다.

`domains`는 3역의 실제 NCBI ID다. `teaching_kingdoms`의 id/name_ko/domain_id/member_ids는 교과용 6계 화면 묶음이다. 별도 생물 분류군을 만들어 공식 NCBI 부모를 바꾸지 않는다. `external_ids`는 대응 가능한 범위만 제공하고, 대응 ID가 없는 원생생물계는 빈 객체로 둔다. 식물계는 육상식물 범위로 명시하여 녹조류를 포함한 Viridiplantae와 혼동하지 않는다. 원생생물계는 비단일계통이며 조류를 포함한 교육상 묶음이다.

`scientific_name`은 현재 NCBI 채택명, `textbook_scientific_name`은 검색에 쓴 익숙한 학명이다. 예를 들어 완두는 교과의 Pisum sativum과 현재 NCBI의 Lathyrus oleraceus를 구분해 같은 taxid 3888로 연결한다. `textbook_name_status`를 읽고 이전 이름을 현재 채택명인 것처럼 덮어쓰지 않는다. NCBI 채택명이 다른 분류 체계에서도 반드시 채택된다는 주장은 아니다.

Magnoliopsida는 이 NCBI 계층의 속씨식물 범위다. 전통적 ‘쌍떡잎식물강’ 이름을 그대로 붙이지 않았다. 한국어 미확인 조상·희귀 종은 null을 유지한다. 희귀 종의 한글 음역이 공식 국가 생물 목록 표준명이라는 뜻은 아니다.
