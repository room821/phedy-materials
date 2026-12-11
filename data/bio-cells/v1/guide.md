# 교과 세포 60종 · bio-cells v1

```js
import data from './data.js';
const byId = new Map(data.cells.map(row => [row.id, row]));
```

기준 행은 `cells`에 있다. JSON과 JS는 같은 내용이다. 한국어 이름이 null이면 원문 이름과 ‘한국어 미확인’을 표시하며 새 이름을 추측하지 않는다. 같은 ID를 다른 표의 개별 실체로 복제하지 말고 참조한다.

`ladder_level`은 조직 단계다. 크기는 `size.unit`이 μm이며 `dimension`, `kind`, `context_ko`, `source_url`을 함께 읽는다. 단일 평균값을 관찰 범위로 표현하지 않는다. null은 0이 아니고, 종의 모든 세포에 적용할 값이 아니다. 도식 GLB의 길이는 표시용이므로 이 수치를 도식 좌표에서 재측정하지 않는다.

`parent_ids`는 원본 is_a 경로에서 선택된 가장 가까운 조상이다. `ontology_parent_ids`는 원본 직접 부모이며 파일 밖의 ID일 수 있다. `part_of_ids`와 `diagram_container_id`는 포함 관계이므로 분류 부모와 합치지 않는다. 자식이 없다는 것은 이 부분집합의 끝이라는 뜻이다.

- 이번 판은 CL과 UBERON을 연결할 수 있는 동물 세포 60종에 집중한다. 식물 세포 종류는 PO 기반 추가 판이 필요하여 임의 CL ID를 부여하지 않았다.
- 혈소판은 포유류의 세포 조각이며 완전한 유핵 세포로 설명하지 않는다.
- 위치와 해부 모형은 대표 연결이며 보편적인 직접 part_of 관계나 일대일 실측 대응이 아니다.

출처·버전·라이선스·필드 설명은 meta.json, 원본과 SHA-256은 sources/에 있다. 번역·선정·연결·표시색을 수정했다. CC BY 자료를 재배포할 때 제공자·원문 URL·버전·라이선스 및 수정 사실을 유지한다. 원자료는 보증 없이 제공된다.
