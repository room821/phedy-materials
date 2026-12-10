# geo-korea v1 — 한국 행정 계층

`country_id: "iso:KOR"`는 geo-world의 대한민국을 참조합니다. 별도의 한국 나라 항목을 중복 생성하지 않습니다. `country_shape_id`는 geoBoundaries ADM0의 외부 ID이며 다른 개체가 아닙니다.

`units`는 시도(사다리 level 2), 시군구(level 3), 읍면동(level 4)입니다. `shape_id`는 **원본 geoBoundaries shapeID 문자열**, 일반적인 `id`는 `gb:` 접두사를 붙인 전역 키입니다. `parent_id`와 `child_ids`로 이동하고, 동명인 중구·동구·고성군 등을 이름으로 합치지 마세요. 세종은 입력 ADM1/ADM2가 같은 도시를 표현하므로 ADM2 shapeID를 ADM1의 별칭으로 연결했습니다. 세종 읍면동은 시도 아래에 직접 연결됩니다.

입력 ADM2에서 빠진 **영광군**은 원출처 표의 외부 ID로 `citypop:36440` 항목을 보충했습니다. shapeID·행정표준코드·ADM2 경계는 미확인이라 비어 있고, 이 항목의 bbox는 11개 읍면의 외접 범위입니다. 이를 실제 군 경계라고 그리지 마세요. 영광군을 선택하면 제공된 읍면 경계를 보여 줍니다.

## 자료의 시점과 불확실성

**기준일 2026-12-10, 원 경계 2021**입니다. 시군구 경계는 2020년, 읍면동은 2018년 자료입니다. 강원특별자치도(2023-06-11), 전북특별자치도(2024-01-18) 명칭과 군위군의 대구 편입(2023-07-01)을 반영했습니다. 대구·경북 시도 경계는 편입 후 소속 시군구의 원 경계 합집합으로 다시 만들었습니다. 나머지 추가 변경은 [REPORT2](../../../REPORT2.md)에 목록화했으며, 부천·화성 일반구나 인천 2026년 구 개편까지 반영한 전체 최신 명부는 아닙니다.

모든 한국 단위에 `valid_from`, `name_history`, `reference_date`가 있습니다. `valid_from`은 이번에 적용한 이름·부모·파생 경계 상태의 시행일이며 설립일이 아닙니다. 미확인 시행일은 null입니다. `name_history`의 각 항목은 `{name_ko, valid_from, valid_to}`이고 기간은 시작 포함·끝 미포함입니다. 예를 들어 강원도 이력의 끝 `2023-06-11`과 강원특별자치도의 시작일이 이어집니다. 옛 이름의 시작일을 모르면 null이며, 변경하지 않은 단위의 한 개짜리 이력은 모든 과거 이름을 조사했다는 뜻이 아닙니다. 군위군의 `parent_history`에는 경북→대구 소속 기간도 있습니다. 원 영문 이름·ISO 코드·`boundary_year`는 출처 스냅샷 값으로 보존합니다.

입력에는 부모 코드가 없습니다. 먼저 자식 안의 9×9 격자 표본과 내부 대표점을 부모 폴리곤에 대입해 추정한 뒤, 원출처의 통계 행정구역 표와 이름·소속을 대조했습니다. **동명 항목은 위치로 구분**했고, 옛 행정동은 명시적인 번역·부모 보정 목록을 적용했습니다. `parent_assignment.method/status/matched_fraction`과 `name_source`를 확인하세요. `matched_fraction`은 최초 공간 검사 값이므로 원출처 대조로 부모가 교정된 뒤에도 낮을 수 있습니다. 최초 오연결·보정 목록은 `review/build-audit.json`과 `review/enrichment.json`에 남깁니다. 서로 다른 시점·정밀도 자료라 정확한 경계 포함 관계나 공식 코드 crosswalk를 보장하지 않습니다.

한국어 이름은 대부분 원출처 표의 Native 칸을 대조했고(`reference-native`), 과거 행정동·다른 로마자 표기는 명시적인 목록에서 번역했습니다(`translated`, `translated-historical`). **5개 불확실한 이름은 `(추정)`**으로 표시합니다(`estimated`). 계양2/3동은 원문·대조 표에 동일한 영문 이름이 있어 위치로 구분한 추정입니다. 이 상태는 공식 기관의 검증을 뜻하지 않습니다. 향후 모르는 이름은 null로 남기고 원문 `name_en`을 보존하세요. 발음 역변환은 한글 레이블을 생성하는 데 쓰지 않았고, 이미 알려진 한국어 레이블을 대조할 검색 키로만 사용했습니다. `external_ids.administrative_standard_code`는 **시도 17개만 2자리 문자열**로 제공합니다(강원 51, 전북 52, 세종 36, 제주 50). 시군구 이하는 null입니다. source ISO 코드와 행정표준코드를 서로 덮어쓰지 마세요.

## 필요한 만큼 경계 읽기

`layers.ADM1`이 가리키는 루트 `adm1.geojson`(17개 시도)을 전국 화면에서 읽고, 선택한 시도의 `child_ids`에 맞는 ADM2 feature만 고릅니다. Public Domain 묶음의 ADM1만 읽으면 대구·경북이 빠진 15개입니다. 그다음 선택한 시군구의 자식만 ADM3에서 고릅니다. 세종처럼 단계를 건너뛰는 경우에는 실제 자식의 level로 파일을 선택합니다. 경계별 `id`는 기준 항목 ID와 같습니다. 대구·경북은 원 ADM2의 정확히 일치하는 내부 공유선을 제거해 합쳤으며 추가 단순화를 하지 않았습니다. `boundary_derivation`에 입력 ID와 원 경계 연도가 있습니다. 표시용 ADM2는 별도로 단순화되어 작은 차이가 남을 수 있습니다. 좌표는 경도·위도, 단위는 도입니다. 일반화된 경계를 측량이나 정밀 거리 계산에 쓰지 마세요.

## 행정 ID로 값 표 연결하기

```js
import korea from './data.js';
import {joinValues} from '../../../out-parts/map-viewer/v1/index.js';
const jongno = korea.units.find(r => r.name_ko === '종로구');
// 실제 통계 대신 연결 방법만 보이는 가상 점수. 실사용에서는 외부 표를 읽는다.
const rows = [{shapeID: jongno.shape_id, value: 70}];
const joined = joinValues(rows, korea.units, {
  key:'shapeID', keyType:'geoBoundaries-shapeID'
});
await map.setValues(joined.values, {label:'가상 점수', unit:'점', domain:[0,100]});
await map.navigate(jongno.parent_id); // 서울의 구를 칠한 화면
```

공식 행정표준코드를 가진 표라면 먼저 **같은 기준 연도의 검증된 crosswalk**를 별도 확보하세요. 이름이 닮았다고 10자리 코드를 만들어 붙이지 마세요. 비율을 부모 단계로 표시할 때는 분자·분모를 따로 합산해야 하며, 지도 부품은 이를 대신하지 않습니다.

## 출처와 분리된 라이선스 묶음

- `licenses/public-domain/`: ADM0와 변경하지 않은 15개 시도의 ADM1 경계·항목. Natural Earth / geoBoundaries, Public Domain.
- `licenses/cc-by-3.0/`: ADM2와 그 합집합으로 다시 만든 대구·경북 ADM1(2개). geoBoundaries / citypopulation.de, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). 단순화·부모 연결·번역·시군구 경계 합집합을 수행했음을 표시합니다. CC BY 기준 항목은 시군구 228개와 파생 시도 2개입니다.
- `licenses/kogl-type-1/`: ADM3. 통계청(KoStat), Justin Meyers, geoBoundaries 및 [원출처 경로](https://github.com/southkorea/southkorea-maps/tree/master/kostat/2018/json), [공공누리 1유형](https://www.kogl.or.kr/info/licenseType1.do). 단순화·부모 연결·번역을 수행했음을 표시합니다.

보강된 한국어 레이블·통계상 소속에는 별도로 [Thomas Brinkhoff: City Population](https://www.citypopulation.de/en/southkorea/) 및 원통계 출처 통계청을 표시합니다([CC BY 3.0 이용 조건](https://www.citypopulation.de/en/help/termsofuse/)). `name_source`, `name_license_id`를 보존하세요. 공공누리 경계에 CC BY 레이블을 보강했다고 원래 경계 라이선스가 바뀌는 것은 아닙니다. `licenses/cc-by-3.0/names.json`에 보강 레이블만 따로 분리했습니다. 이 웹사이트의 지도 좌표·인구 수치는 복사하지 않았습니다.

루트 `data.json`은 이들을 함께 조회하는 **혼합 라이선스 인덱스**입니다. 전부 퍼블릭 도메인이라고 표시하면 안 됩니다. 항목별 `source_id`, `license_id`와 묶음별 meta를 보존하세요. CC BY-SA·ODbL 데이터는 사용하지 않았습니다. 파일 생성일과 원 경계의 기준 연도는 서로 다릅니다.
