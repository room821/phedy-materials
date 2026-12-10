# geo-world v1 — AI가 고르고 연결하는 법

`data.json`은 기준 목록, `meta.json`은 필드·출처·한계, `*.geojson`은 표현입니다. 모듈 환경에서는 같은 내용의 `data.js`, `countries-110m.js` 등을 import 합니다. 외부 서버나 CDN이 필요 없습니다.

## 무엇을 고르는가

- 세계 전체: `countries-110m` (1:110,000,000, GeoJSON 1 MB 미만).
- 대륙·나라: `countries-50m`, 작은 섬·세부 지역: `countries-10m`.
- 세계의 주·도: `subdivisions-10m`. `subdivisions-50m`은 선택된 나라만 있어 전체 시도 목록으로 쓰면 안 됩니다.
- 한국 시도는 `geo-korea`의 ID를 사용합니다. 세계 Admin1의 한국 17개는 별도 기준 항목으로 다시 넣지 않았고, 한국 항목의 `external_ids.natural_earth`로 연결합니다.

나라·지역은 `iso:KOR` 같은 ID입니다. `iso_alpha2`, `iso_alpha3`, `iso_numeric` 세 칸으로 외부 표와 연결합니다. 숫자 코드는 `"004"`처럼 **문자열로 보존**합니다. ISO가 없는 분쟁·기지·지도 단위는 `kind: "map-unit"`, ISO 칸은 null입니다. 이들을 독립국 수에 포함하지 마세요. ISO 249개는 속령 등도 포함한 나라·지역의 수입니다.

경계는 축척마다 표현 개수가 다릅니다. `boundary_variants`에 없는 표현을 임의 생성하지 말고 더 자세한 파일이나 목록 선택을 제공하세요. 별도 경계가 없는 11개 ISO 지역도 목록에는 있습니다. 프랑스에 프랑스령 기아나가 포함되는 등, 원자료의 묶음 단위와 ISO 지역 단위가 일치하지 않는 경우가 있습니다. 원 경계를 겹쳐 합산하지 마세요.

## 값 표를 ISO로 연결해 칠하기

```js
import {mount, joinValues} from '../../../out-parts/map-viewer/v1/index.js';
import world from './data.js';
// 설명용 가상 점수. 실측 통계가 아니다.
const rows = [{code:'KR', value:80}, {code:'JP', value:0}];
const result = joinValues(rows, world.countries, {
  key:'code', keyType:'ISO-alpha2', value:'value'
});
if (result.unmatched.length) console.warn('미연결 ISO', result.unmatched);
const map = mount(document.querySelector('#map'));
await map.ready;
await map.setValues(result.values, {label:'가상 점수', unit:'점', domain:[0,100]});
```

`ISO-alpha3`와 `ISO-numeric`도 지원합니다. 중복 키는 예외를 내고, null·빈 문자열·비수치 값은 `missing`으로 돌려줍니다. 0은 유효 값입니다. 이름은 동명이인·번역·변경 문제가 있으므로 결합 키로 쓰지 마세요. 행정 단위 값은 자동 합산하거나 부모로 전파하지 않습니다.

## 다른 재료와 함께

`capital_ids`는 `geo-physical.features[].id`를 가리킵니다. 한 나라의 수도가 여러 개일 수 있고, 입력의 수도 플래그가 없으면 배열이 비어 있습니다. 빈 배열을 “수도 없음”이라고 단정하지 마세요. 수도의 한국어 이름은 확인되지 않으면 null입니다. `population`은 나라의 Natural Earth POP_EST, 연도는 `population_year`이며 최신 인구라고 소개하지 않습니다.

사다리 이동에는 `geo-ladder`를, 한국의 시군구·읍면동에는 `geo-korea`를, 지형과 도시에는 `geo-physical`을 씁니다. 나라 행정 단계와 물리적 크기는 별개이므로 zoom 권장값을 면적·거리 값으로 바꾸지 마세요.

출처: [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) (Public Domain). 경계에 관한 입장을 나타내지 않는 학습용 표현입니다. 보충된 식별자 사실은 [UNSD M49](https://unstats.un.org/unsd/methodology/m49/)를 대조했습니다. 한국어 나라 이름은 입력 NAME_KO를 우선 보존했으며, 모든 표기를 외교부 최신 목록으로 재검증한 자료는 아닙니다.
