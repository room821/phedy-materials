# 교과 분자·화학 실체 302종

먼저 `course_tags`로 범위를 정하고 한국어 이름·분자식으로 후보를 좁힌 뒤 **CID로 확정**한다. 고등·일반화학, 유기화학, 아미노산 20종, 핵산 염기 5종, 당, 지방산, 대표 비타민·약물·환경 물질을 포함한다. 역할 태그는 효능·안전성·투약 안내가 아니다.

```js
import molecules from './data.js';
import groups from '../../chem-groups/v1/data.js';
const water = molecules.molecules.find(m => m.pubchem_cid === 962);
const classes = water.primary_group_ids.map(id => groups.groups.find(g => g.id === id));
const aminoAcids = molecules.molecules.filter(m => m.course_tags.includes('amino-acid'));
```

`id=pubchem:<CID>`가 기준 ID이고 ChEBI ID는 `chebi_id`에 있다. 동일 CID는 한 번만 들어간다. 동의어나 옛 이름으로 항목을 복제하지 않는다. 같은 분자식이라도 이성질체가 다르면 CID가 다르다. α/β-D-글루코피라노스처럼 의도적으로 구분한 종은 별개 항목이다.

- `formula`, `molecular_weight`, `iupac_name`, `smiles`는 PubChem 계산 성질이다. 분자식 순서는 PubChem의 Hill 순서다. `molecular_weight`는 표시 단위 g/mol인 몰질량 수치다.
- `smiles`는 입체정보를 보존한다. `connectivity_smiles`만 사용하면 입체이성질체를 잃는다. `formal_charge`와 `undefined_stereocenters`도 읽는다.
- 당은 CID가 나타내는 열린 사슬·고리·아노머를 구별한다. 이 자료의 단일 구조는 수용액의 평형 혼합물을 대표하지 않는다. `chebi_mapping.scope`에 넓은 ChEBI 분류로의 연결을 명시했다. 모든 ChEBI 매핑이 해당 CID의 입체종과 일대일 대응한다는 뜻은 아니다.
- `entity_kind=disconnected_formula_unit`인 염·분리 이온은 독립된 한 분자 모형이 아니다. 해당 SDF의 연결 방식은 결정 구조가 아니다. 결정 배열은 chem-crystals를 쓴다.

`scale.extent_angstrom`는 원자 중심 경계상자의 축별 길이, `bounding_diagonal_nm`는 그 대각선 길이다. 원자 반지름을 포함하지 않은 배좌 의존 크기이며 2D 항목은 null이다. 각 기준판의 `zoom_parent_ids`와 `zoom_child_ids`는 분류 계층과 구별되는 단계 이동 참조다.

## 분류 선택과 조상

선택·표시는 `primary_group_ids`를 사용한다. `group_ids`와 `parent_ids`도 같은 가까운 갈래만 담는다. 93개 분류 중 ChEBI 자기 자신·is_a 조상, SMARTS 작용기, 명시적인 교과 분류 후보를 모은 뒤 다른 후보의 조상인 갈래를 제거하고, 범용 루트인 화학 실체·분자 실체·화학 물질은 선택 목록에서 제외한다. ChEBI는 DAG이므로 서로 조상 관계가 아닌 여러 갈래를 모두 남긴다. 에탄올은 **일차 알코올**, 아스피린은 **벤젠류·카복실산 에스터·카복실산**이다.

`ancestors`는 해당 화학종과 분류 후보의 전체 ChEBI is_a 조상 ID를 보존하며 93개 밖의 ID도 포함한다. `classification_ids`는 원문 is_a 자기 자신·선정 조상의 검증용 색인이다. 선택 UI에는 쓰지 않는다. `group_memberships`는 관계별 근거를 보존한다. `curated_textbook_class`는 `scripts/membership-overrides.tsv`의 16개 교과 분류로, 원문 is_a만으로는 최상위 분자 실체만 남던 무기 분자·무기산·산화물을 보완한다. ChEBI 원문 간선을 추가했다고 해석하지 않는다.

## 좌표 사용

`structure_3d`가 있을 때만 3D라고 표시한다. 272종은 PubChem 계산 배좌이고, 12종은 원본 입체정보 SMILES에서 RDKit 2025.9.2 ETKDGv3(seed=20261210)로 생성해 MMFF94 또는 UFF 최적화가 수렴한 배좌다. `coordinate_status=rdkit_3d`, `structure_3d.source`, `coordinate_recovery`로 생성·수집을 구별한다. 실험 구조·결정 배열·에너지 전역 최소를 뜻하지 않는다.

나머지 18종은 2D를 보존했다. 분리 이온·금속 배위의 상대 위치가 정해지지 않거나 힘장 매개변수가 없어 신뢰할 수 있는 배좌를 만들지 못했다. 이들은 PubChem 3D 재요청에서도 404였다. 2D의 z=0을 흔들어 3D로 만들지 않는다. 생성·실패·재요청 기록은 `sources/generated-3d/recovery.json`, SDF는 같은 폴더에 있다. 배포 데이터에는 필요한 원자·결합 좌표와 생성 로그가 내장된다.

원자: `{id,element,x,y,z,formal_charge,isotope}`. 결합: `{atom1,atom2,order,aromatic}`. 원자 번호는 **1기반 SDF 순서**, 좌표는 **Å**다. 배열 위치로 접근할 때 `id-1`을 사용하되 ID 존재 여부를 검사한다. 원문 SDF 경로와 SHA-256을 각 구조에 보존했다.

```js
import {mount} from '../../../out-parts/chem-viewer/v1/index.js';
const viewer = mount(document.querySelector('#view'), {data: water});
```

기존 `mol/*/v1`의 GLB는 **nm**라 좌표를 겹칠 때 Å×0.1로 변환한다. `legacy_mol_links[].mol_id`는 기존 재료 폴더 ID이고, 같은 CID임을 확인한 경우에만 연결했다. 복합체 속에 같은 이름의 리간드가 보인다는 이유로 전체 복합체를 같은 분자로 연결하지 않았다. 17개 기존 폴더에 36개 교과 종이 연결된다(아미노산 폴더는 20종 묶음).

`legacy_pdb_materials`는 기존 PDB 거대분자·복합체 16개의 별도 참조 배열이다. `id=mol:<기존 폴더 id>`와 `mol_id`, PDB ID, `path`, GLB 파일명, nm 단위, 원본 meta/GLB SHA-256과 라이선스를 보존한다. 예: `mol:insulin` → `mol/insulin/v1/insulin.glb`, PDB `4INS`. 경로는 `../../../repo`를 기준으로 해석한다. 원본 파일은 복제하거나 수정하지 않았다. 302개 CID 표에 단백질을 억지로 대응시키지 않으며, 30개 결측 항목에 단백질은 없었다. 소분자 POPC는 원래의 정확한 CID 연결을 유지한다. 뷰어 데모의 ‘기존 PDB 거대분자·복합체’에서 ID·경로·출처를 확인한다.

분류는 chem-groups, 결정은 chem-crystals, 확대·축소는 chem-ladder와 함께 사용한다. `classification_ids`와 `has_functional_motif`는 다른 관계다. 모든 작용기 검출이나 완전한 생화학 반응망을 제공하지 않는다.

출처·권리: ChEBI 온톨로지 CC BY 4.0; PubChem PUG REST의 계산 성질·SDF는 NCBI 정책을 따른다. PubChem에 제3자 자료가 포함된다는 정책을 보존했으며 전체 PubChem을 일괄적으로 CC0라고 선언하지 않는다. 제3자 설명문·이미지는 출력 자료에 복사하지 않았다.
