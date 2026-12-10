# geo-physical v1 — 자연 지형과 도시

목록은 `data.json`, 설명과 출처는 `meta.json`입니다. `data.js`와 각 경계의 `*.js`는 같은 객체를 내보내는 로컬 ES 모듈입니다.

## 선택

- 육지 배경: `land` (Natural Earth 110m).
- 해안선: `coastline` (50m). 이름이 없는 선분에는 한국어 고유 이름을 만들지 않았습니다.
- 강·호수 중심선: `river` (50m). **하천 전체가 아니라 원자료의 선분**입니다. 동일한 이름의 선분을 이름만으로 중복 제거하면 지류·구간을 잃습니다.
- 호수: `lake` (50m). `name_ko`가 있으면 쓰고 없으면 원문·미확인 상태를 보여 주세요.
- 도시: `city` (10m populated_places_simple), `major_city_ids`는 인구 100만 이상 또는 입력에서 나라 수도로 표시한 도시입니다. 전체 7,342개 도시 목록도 보존합니다.

`id`가 `ne:`이면 Natural Earth 외부 ID입니다. 외부 ID가 없는 해안선·강 등은 **원 기하의 SHA-256 일부로 만든 `derived:` ID**를 사용하며 이를 국제 표준 코드라고 소개하면 안 됩니다. 원 입력 파일·0부터 시작하는 feature 순번과 입력 파일 해시도 함께 제공합니다. 이름 없는 지형의 name 필드는 null입니다.

도시의 `population`은 원문 `pop_max`, `population_min`은 `pop_min`입니다. 둘은 같은 기준·같은 행정 면적의 추정 오차 범위가 아닙니다. 음수 누락 코드(-99)는 null로 바꿉니다. **입력에 도시 인구 연도가 없으므로 population_year는 null**입니다. 최신 인구·행정동 인구·정확한 도시권 비교로 표현하지 마세요. 원자료의 수도 레이블과 일부 주요 도시를 명시적 목록에서 한국어로 번역했고, 그 밖의 미확인 이름은 비어 있습니다. 입력의 옛 도시 이름·수도 플래그는 그대로 보존하므로 현재 이름·수도 현황을 뜻하지 않습니다.

호수 원본은 412개 feature지만 6쌍이 같은 NE ID를 공유합니다. 같은 ID의 다각형 조각을 합쳐 **406개 원본 기준 항목**으로 만들었고 `source_feature_indices`와 `name_aliases`로 원문을 추적할 수 있습니다. BRIEF2에서 **카스피해(`wd:Q5484`) 이름 항목 1개를 보충해 목록은 407개**입니다. 카스피해는 입력 호수 레이어에 없으므로 bbox·대표점·경계가 없고 `boundary_missing_reason`이 있습니다. 호수 경계 레이어는 원래 406개 그대로이며 임의의 경계를 만들지 않았습니다.

`major_water_entities`는 교과서에서 다루는 강 35곳·호수 15곳, 총 50곳의 한국어 이름과 연결 ID를 제공합니다. [명시적 이름 목록](../../../sources/major-water-names.json)에 원문 별칭이 있습니다. 양쯔강의 `Chang Jiang`·`Yangtze`, 라인강의 `Rhein`·`Rhin`·`Rhine` 같은 구간 이름에 같은 한국어를 적용하지만 원래 구간 ID·기하는 합치지 않습니다. `source_name_ko`에 보강 전 한국어 값(null 포함)을 보존합니다. 기존 미해결 이름 7,510개 중 68개 구간을 해결했고 나머지 7,442개는 null입니다. 50곳 전체의 명칭 표는 [REPORT2](../../../REPORT2.md)에 있습니다.

## 다른 재료와 연결

`parent_id`가 있으면 geo-world 나라·지역 ID입니다. 수도는 geo-world의 `capital_ids`로 이 표를 참조합니다. 지형의 parent는 대체로 null입니다. 국경을 건너는 강을 한 나라의 소유로 추정하지 마세요.

```js
import physical from './data.js';
const cities = physical.features.filter(r =>
  r.kind === 'city' && r.parent_id === 'iso:KOR');
const capitalsById = new Map(physical.features
  .filter(r => r.kind === 'city').map(r => [r.id,r]));
const capitalRows = country.capital_ids.map(id => capitalsById.get(id));
await map.set({physical:true}); // 해안선·강·호수·도시 표시
```

물리적 지형은 행정 사다리의 자식으로 넣지 않습니다. `geo-ladder`는 나라→시도→시군구→읍면동 이동을 위한 자료이고, 강·도시는 별도의 겹침 레이어입니다. 지도 부품은 현재 화면 바깥의 지형을 bbox로 걸러 표시하며, 도시 표시는 혼잡을 줄이기 위해 화면별 상한이 있습니다. 원 도시 표는 잘리지 않습니다.

원자료 Loire 하천 중 1개 feature의 좌표가 비어 있습니다. 이름과 ID·출처는 보존하고, bbox·대표점은 null로 둡니다. 빈 기하를 새로 그리지 않습니다.

출처: [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), Public Domain. 표준 출처 문구: “Made with Natural Earth.”
