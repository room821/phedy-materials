# 작용기·물질 분류를 고르는 법

고등 화학·일반화학·유기화학·생화학에서 쓰는 93개 구조 분류를 ChEBI release 258에서 선정했다. `id`는 ChEBI 공식 ID이다. 한국어는 교과 용어로 큐레이션했다. 약물·비타민 같은 **역할**은 ChEBI 구조 계층과 혼합하지 않고 chem-molecules의 `course_tags`에 둔다.

```js
import data from './data.js';
const alcohol = data.groups.find(g => g.name_en === 'alcohol');
const children = alcohol.child_ids.map(id => data.groups.find(g => g.id === id));
```

`source_parent_ids`는 원문 전체 온톨로지의 직접 is_a 부모다. 선택하지 않은 ID도 있다. `parent_ids`는 이 기준판에서 만나는 가장 가까운 상위 분류이고, `parent_paths`는 생략한 중간 노드까지 포함한 실제 경로다. 경로의 각 인접 쌍은 원문 is_a이다. 다중 부모 DAG를 단일 트리로 바꾸거나 같은 ID를 여러 번 만들지 않는다.

`child_ids`는 선택된 하위 **분류**이며 분자들은 `member_molecule_ids`로 별도 연결한다. 해당 목록은 아래 관계의 합집합이다. 분자 항목의 `group_memberships[].relation`을 읽어 구별한다.

1. `is_a_transitive`: ChEBI의 실제 is_a 조상인 분류.
2. `is_a_self`: 분자의 ChEBI ID 자체가 선정된 분류인 경우.
3. `curated_textbook_class`: 명시적인 교과 분류 보완이며 ChEBI is_a와 구별한다.
4. `has_functional_motif`: SMARTS로 검출한 부분구조. 이를 분자 전체의 is_a로 해석하지 않는다. 예를 들어 아스피린의 에스터 부분이 아스피린 전체를 단순 에스터 물질 한 종류로 완전히 정의하지 않는다.

`functional_smarts`는 수업용 대표 검색식으로 모든 유기화학 예외를 포괄하지 않는다. 아마이드 질소를 아민으로 세거나 카복실산 OH를 알코올로 세지 않도록 제한했다. `functional_group_matches[].atom_ids`는 선택된 SDF의 **1부터 시작하는 원자 ID**다.

`exemplar_molecule_id`를 chem-molecules에서 찾아 예시 구조를 보여 준다. 예시가 2D뿐이면 3D처럼 표시하지 않는다. 분류 자체에는 고정 길이·좌표가 없으며, 원자·펩타이드 등 일부 선정 분류는 현재 분자 표에 직접 대응하는 예시가 없다. 빈 목록은 해당 분류가 존재하지 않는다는 뜻이 아니다.

출처: ChEBI team, EMBL-EBI, Chemical Entities of Biological Interest, release 258, 2026-12-04. CC BY 4.0. 선정·한국어 번역·경로 압축은 이 기준판의 가공이다. 전체 OBO 해시와 선정 원문은 sources/에 기록했다.

분자 선택·라벨은 `primary_group_ids`를 쓴다. `member_molecule_ids`는 넓은 분류 검색도 가능하도록 모든 근거 관계를 보존하며, 사다리의 분류→분자 `zoom=true` 연결은 가장 가까운 갈래에만 둔다.
