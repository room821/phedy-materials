# map-viewer v1

SVG 지도 ES 모듈입니다. 세계는 D3의 Natural Earth 1, 한국은 표준 위선 30°·38°, 중앙 경선 127.5°의 등각 원뿔 투영입니다. 한국 투영은 교육용 표시이며 EPSG:5179/UTM-K 좌표계 자체는 아닙니다. 입력 좌표는 항상 경도·위도입니다. D3는 로컬 `vendor/d3-geo.js`에 묶었고 라이선스는 `vendor/LICENSE-d3.txt`에 있습니다. CDN·원격 글꼴·외부 네트워크 요청은 없습니다.

한국 제목 옆에는 **기준일 2026-12-10**을 표시합니다. 강원·전북 현재 명칭과 군위군의 대구 편입을 반영했으며 전국 시도 지도는 `korea.layers.ADM1`의 혼합 라이선스 레이어를 읽습니다. 원 경계 시점과 이번에 반영하지 않은 추가 행정구역 변경은 출처 표시 및 [REPORT2](../../../REPORT2.md)에 구분되어 있습니다.

## 실행

`demo-offline.html`은 데이터·경계·부품을 한 파일에 묶은 추가 데모입니다. 최신 브라우저에서 파일을 직접 열 수 있고 서버·CDN이 필요 없습니다. 내장 gzip을 `DecompressionStream`으로 풀므로 이를 지원하는 브라우저가 필요합니다. 표준 모듈 예제는 아래의 `demo.html`입니다.

작업 폴더에서 `python3 -m http.server 8765 --bind 127.0.0.1`을 실행한 뒤 `http://127.0.0.1:8765/out-parts/map-viewer/v1/demo.html`을 엽니다. file://에서는 브라우저 모듈 보안 정책 때문에 동작하지 않을 수 있습니다. 저장소로 옮길 때는 out-data→data, out-parts→parts 구조로 옮기고, 데모의 import 경로를 함께 바꾸세요. 부품의 기본 데이터 로더는 두 구조를 지원합니다.

```js
import {mount,joinValues} from './index.js';
const map = mount(document.querySelector('#map'), {
  selection:'iso:KOR', labels:true, physical:false,
  // dataBase: '/out-data/', // 데이터 묶음의 루트. 끝에 /를 붙인다.
  // data: {world,korea,physical,ladder}, // 이미 읽었다면 직접 전달 가능
  onNavigate({id,record}) { console.log(id,record.name_ko); }
});
await map.ready;
await map.navigate('KR'); // alpha2, alpha3, canonical id, Korean shapeID 지원
await map.setValues({'iso:KOR':80,'iso:JPN':0}, {
  label:'가상 점수 (통계 아님)',unit:'점',domain:[0,100]
});
await map.set({labels:false,physical:true,boundaryScale:'10m'});
console.log(map.state);
map.destroy();
```

`setValues`는 Map 또는 `{canonicalId: number}` 객체를 받고 0을 보존합니다. null·NaN·알 수 없는 ID를 직접 넘기면 오류입니다. 외부 표는 `joinValues(rows, records, {key, value, keyType})` 또는 `map.join(rows, opts)`로 검사합니다. keyType은 id, ISO-alpha2/3/numeric, geoBoundaries-shapeID입니다. `map.join()`은 values/unmatched/missing과 `applied` Promise를 돌려주므로 `await result.applied`로 완료를 기다립니다. 중복 키는 자동 덮어쓰지 않습니다. 기존 값을 지우려면 `setValues({})`입니다.

`navigate`·`set`·`setValues`는 비동기이며 완료 후 화면이 바뀝니다. 뒤늦게 읽힌 과거 요청이 새 선택을 덮어쓰지 않게 요청 순서를 검사합니다. 잘못된 ID·파일 실패는 오류를 표시하고 직전 선택을 유지합니다. 같은 지역을 다시 선택해 재시도할 수 있습니다. `ready`와 API Promise의 오류는 호출자가 처리하세요. 해제한 지도는 재사용하지 않습니다.

지도 영역·옆 목록에서 클릭 또는 Enter/Space로 아래 단계로 이동합니다. 위 단계 버튼과 breadcrumb로 돌아갑니다. 작은 지역은 현재 축척에 경계가 없어도 목록에서 고를 수 있습니다. 한국어 이름이 없으면 원문으로 표시하고 선택 정보에 미확인을 알립니다. 마지막 단계에서 자식이 없음을 알립니다. 모바일에서는 목록이 지도 아래로 이동합니다. 이름 표시는 겹침을 줄여 일부만 배치하며 모든 이름은 목록에 있습니다.

값 색 범위는 제공한 `domain` 또는 전체 값의 최솟값·최댓값입니다. 같은 값만 있으면 중간색, 누락된 값은 회색입니다. 값은 부모·자식으로 자동 합산하지 않습니다. 인구를 보여 줄 때는 기준 연도·모집단 정의를 함께 보세요.

컴포넌트 소스는 이 작업물의 코드이고, D3 라이선스와 지리 데이터 라이선스는 별도로 보존합니다. 한국 지도 아래의 출처 표시를 제거하려면 해당 출처를 동일한 화면이나 동등하게 접근 가능한 위치에서 제공해야 합니다.
