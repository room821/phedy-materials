# 화학 사다리와 ID 연결

이 파일은 네 기준판의 항목을 복제하지 않는 전역 색인이다. `nodes`의 `dataset_id`와 `record_id`로 실제 표를 읽는다. 원소 118 + 분류 93 + 분자 302 + 단위세포 20 + 격자 참조 20 = 553개 노드다. `lattice:*`는 해당 `crystal:*`의 반복 방법만 참조한다.

```js
import graph from './data.js';
const node = graph.nodes.find(n => n.id === 'pubchem:962');
const next = graph.edges.filter(e => e.source === node.id && e.zoom);
// water → crystal:H2O-ice-Ih → lattice:H2O-ice-Ih
```

`levels`의 교육적 순서는 원소 → 작용기·분류 → 분자 → 결정 단위세포 → 격자다. 모든 분자가 결정 단계로 이어지거나 이 순서가 항상 실제 길이 증가를 뜻하지는 않는다. 분류는 개념이며 고정 길이가 없다. 큰 분자가 작은 단위세포보다 클 수도 있다. 물리적 크기는 실제 좌표·셀 벡터에서 계산한다.

관계 종류:

| relation | 의미 |
|---|---|
| selected_is_a_parent | ChEBI의 실제 경로를 통해 선정한 상위 분류 → 하위 분류 |
| is_a_transitive | ChEBI 분류 → 해당 조상에 속한 분자 |
| is_a_self | 선정된 ChEBI 분류 자체와 일치하는 화학종 |
| curated_textbook_class | 명시적 교과 분류 보완; 원문 ChEBI is_a와 구별 |
| has_functional_motif | 분류 → 해당 부분구조를 가진 분자; 전체 분자의 is_a로 간주하지 않음 |
| present_in_group_exemplar | 원소 → 그 원소를 가진 예시 분자의 분류; 해당 분류의 필수 조성이라는 주장이 아님 |
| element_in_composition | 원소 → 분자 조성; 모든 조성 원소로 이동 가능 |
| element_in_crystal | 원소 → 해당 원소가 들어 있는 결정 |
| crystalline_form_of | 분자·화학종 CID → 해당 종의 결정 상 |
| repeat_unit_cell | 단위세포 → 격자 참조. repeat에 n의 범위·기본값·전개식 포함 |

`zoom=true`만 UI 단계 이동에 사용한다. 노드의 `parent_ids`/`child_ids`는 이 탐색 연결의 역색인으로, 다른 데이터의 분류상 부모와는 의미가 다르다. 같은 source/target이어도 `is_a_transitive`와 `has_functional_motif`가 동시에 성립할 수 있어 관계 종류까지 포함해 중복을 검사한다.

`example_routes`는 실제 간선을 따라 갈 수 있는 물→얼음, 알코올→에탄올, 염화 소듐, 탄소 동소체 예시다. 단위세포에서 n×n×n 격자를 만들 때 원자당 xyz를 기준판에 추가하지 말고 `buildCrystalScene` 또는 뷰어를 사용한다. 모든 ID가 기준판 안에서 해석되는지 review/validation.json에서 검수했다.

분류→분자 간선 중 `zoom=true`는 그 분자의 `primary_group_ids`에 해당하는 것만 남긴다. 넓은 조상 관계는 근거 간선으로 보존하되 탐색을 채우지 않는다. 원소 조성→분자는 모두 zoom 연결이다. 기존 PDB 재료 16개는 chem-molecules의 `legacy_pdb_materials`에 별도 참조하며 이 553개 그래프에 분자 성질을 지어내어 추가하지 않는다.
