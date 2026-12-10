# 원소 기준판을 읽고 쓰는 법

118개 원소의 공식 원자번호를 `id: element:<Z>`로 쓴다. 기호나 한국어 이름 대신 ID로 결합한다. 이름은 대한화학회 명명법이며 `aliases_ko`에는 원문이 인정한 병용·옛이름을 보존했다. 각 필드의 출처와 결측 규칙은 meta.json에 있다.

```js
import data from './data.js';
const oxygen = data.elements.find(e => e.atomic_number === 8);
console.log(oxygen.name_ko, oxygen.electron_configuration);
```

- 원소 선택: 고등 화학은 Z=1~20과 Fe/Cu/Zn/Ag 등을 먼저 고른다. 분자의 원소는 chem-molecules의 `element_ids`로 찾는다.
- 족·주기는 성질 비교에 쓴다. `group=null`은 란타넘족·악티늄족의 분리 행 관례다. `block=f`는 여기서 선택한 주기율표 배치이며 전자배치 마지막 글자만으로 추정한 값이 아니다.
- `atomic_weight`는 CIAAW 2024 약식 표준 상대원자량(무차원), `atomic_weight_uncertainty`는 ± 값이다. 표준 원자량이 없는 원소는 null이다. `pubchem_atomic_weight_raw`의 방사성 동위원소 질량을 표준 원자량으로 바꿔 쓰지 않는다.
- 전기음성도는 폴링 척도이다. null을 0으로 계산하지 않는다.
- `standard_state`는 상온 대표 상태이다. 원문이 Expected로 적은 값은 `standard_state_prediction`으로만 보존했다. 이는 실측 상태가 아니다. 구체적인 기준 온도는 원자료에 제시되지 않았다.
- 표시색은 PubChem CPK 색이다. 반지름은 pm이며 단일한 단단한 원자 경계를 뜻하지 않는다. 이 부품의 공 크기는 식별용이다.

사다리의 `element`는 원소 종류라는 개념이다. 원자 하나를 공으로 보여 줄 수 있지만 원소 항목 자체에 측정된 3D 좌표를 부여하지 않는다. 실제 분자는 chem-molecules, 결정은 chem-crystals, 단계 이동은 chem-ladder를 함께 읽는다.
