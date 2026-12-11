# 생명의 조직 단계 사다리 · bio-levels v1

```js
import data from './data.js';
const byId = new Map(data.levels.map(row => [row.id, row]));
```

기준 행은 `levels`에 있다. JSON과 JS는 같은 내용이다. 한국어 이름이 null이면 원문 이름과 ‘한국어 미확인’을 표시하며 새 이름을 추측하지 않는다. 같은 ID를 다른 표의 개별 실체로 복제하지 말고 참조한다.

`ladder_level`은 조직 단계다. 크기는 `size.unit`이 μm이며 `dimension`, `kind`, `context_ko`, `source_url`을 함께 읽는다. 단일 평균값을 관찰 범위로 표현하지 않는다. null은 0이 아니고, 종의 모든 세포에 적용할 값이 아니다. 도식 GLB의 길이는 표시용이므로 이 수치를 도식 좌표에서 재측정하지 않는다.

`parent_ids`는 원본 is_a 경로에서 선택된 가장 가까운 조상이다. `ontology_parent_ids`는 원본 직접 부모이며 파일 밖의 ID일 수 있다. `part_of_ids`와 `diagram_container_id`는 포함 관계이므로 분류 부모와 합치지 않는다. 자식이 없다는 것은 이 부분집합의 끝이라는 뜻이다.

- 분자→생물권의 11단계는 학습 탐색 순서이며 모든 생물이 모든 중간 단계를 가진다는 뜻이 아니다. 단세포 생물은 조직·기관·기관계가 없다.
- 생명 단계의 부모는 다음 큰 조직 단계로 정의한다. 단계 사이 참조 사례는 실제 포함·계보·표본 정합을 주장하지 않는다.
- CHEBI:25367과 COB:0000022 등은 개념 연결이다. 이 표에서 원자료 실체를 재복제하지 않는다.
- 개체군·군집·논 생태계 예시는 가상. geo-korea의 전라남도 ID와 geo-world의 iso:KOR은 위치 참조이며 생태계 경계나 개체 수 자료가 아니다.

출처·버전·라이선스·필드 설명은 meta.json, 원본과 SHA-256은 sources/에 있다. 번역·선정·연결·표시색을 수정했다. CC BY 자료를 재배포할 때 제공자·원문 URL·버전·라이선스 및 수정 사실을 유지한다. 원자료는 보증 없이 제공된다.

`direction=small_to_large`, `default_level`과 `default_organelle`은 권장 시작 상태다. `models`는 도식 3종과 실측 1종의 재료 ID 매핑이며 셀 엔티티를 다시 만든 ID가 아니다. `datasets`는 이 data.js 파일을 기준으로 다른 생물 모듈을 읽는 상대 URL이다. `levels[].references`의 dataset/id를 해당 기준판에서 조회하고 material_id는 기존 카탈로그에서 조회한다.
