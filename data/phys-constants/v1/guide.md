# phys-constants v1 — CODATA 2022 상수 42개

NIST의 [전체 ASCII 표](https://physics.nist.gov/cuu/Constants/Table/allascii.txt)를 네트워크로 받아 `sources/codata-2022-allascii.txt`에 **바이트 그대로** 보존했다. 원문이 2022 adjustment인지 확인하고 고정폭 60/25/25/나머지 열을 파싱했다. 그중 교과용 42개를 선별했다. 최신판 자동 교체를 하지 않는다.

```js
import d from './data.js';
const h = d.constants.find(c => c.id === 'codata2022:h');
console.log(h.value_text, h.uncertainty_text, h.unit);
```

`codata2022:*`는 이 묶음의 로컬 안정 ID다. NIST가 부여한 국제 상수 번호라고 설명하지 않는다. `source_name`은 원문 행을 정확히 식별하며 `external_ids.nist_ascii_row`는 해당 행의 텍스트 위치를 가리키는 URL이다. 원본 파일 해시를 meta에 넣었다.

`value_text`, `uncertainty_text`, `raw_line`은 원문을 보존한다. `value`는 공백·말줄임표만 제거해 만든 계산용 float다. `...`는 무한 소수의 표시 생략이며 불확도가 아니다. `display_truncated=true`이면 원문 숫자가 유한한 정확값이라고 주장하지 않는다. `exact=true`이면 권장 관계가 정확하며 불확도 0이다. `uncertainty`가 있는 값은 CODATA 표준 불확도다. 정확한 관계라도 float 표시에는 반올림이 있다.

`is_defining_constant`는 이 표에 있는 SI 정의 상수 c·h·e·kB·NA 다섯 개만 가리킨다. SI 기본 물리량 7개와 개수가 다르다. 세슘 전이 주파수와 광효율 정의값은 해당 CODATA 전체 표에 없어서 이 표에 임의 추가하지 않았다. g₀와 표준 대기압은 정의된 기준이며 실제 장소의 g와 기압을 뜻하지 않는다. 진공 투자율과 유전율은 2019 SI 이후 측정 불확도가 있는 값이다.

`parent_ids`는 관련 물리량을 찾는 참조이고 상수의 단위와 부모 물리량의 차원이 반드시 같다는 뜻은 아니다(예: G→힘). 이 표의 `child_ids`는 비어 있다. 상수에 단일 물리 크기를 강제하지 않고 `ladder_level=constant`를 사용한다. 원문 단위를 자동 환산하지 않는다.
