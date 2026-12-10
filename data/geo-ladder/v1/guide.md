# geo-ladder v1 — 세계 → 나라 → 시도 → 시군구 → 읍면동

이 자료는 지리 항목을 복제하는 또 다른 목록이 아니라 **기준 항목을 함께 읽는 연결 규칙**입니다. `root`는 유일한 가상 세계 노드입니다. 나라·지역은 geo-world, 한국 행정 단위는 geo-korea, 지형·도시는 geo-physical에서 읽습니다. `datasets`의 상대 경로는 이 data 모듈 URL을 기준으로 해석합니다.

```js
import ladder from './data.js';
const modules = await Promise.all(Object.entries(ladder.datasets).map(async ([id,path]) =>
  [id,(await import(new URL(path, new URL('./data.js', import.meta.url)))).default]));
const data = Object.fromEntries(modules);
```

단계별 고르는 법은 `levels`에 있습니다. 세계는 110m, 나라 확대는 50m→10m, 한국 시도·시군구·읍면동은 각 ADM 경계입니다. 110m·50m·10m은 **110/50/10 미터가 아니라 1:110,000,000 / 1:50,000,000 / 1:10,000,000 명목 축척**입니다. 웹 zoom은 화면 크기·투영에 따른 탐색 권장값일 뿐 실제 물체의 크기나 거리 사다리가 아닙니다. 개별 경계의 일반화 허용오차(도)는 meta의 layer 정보에서 확인하세요.

`example_path`는 세계→대한민국→서울특별시→종로구→사직동의 실제 기준 ID입니다. `zoom_links`는 데모의 ID 해시 링크입니다. 일반적인 모든 단계의 이동은 원 항목의 `parent_id`·`child_ids`로 만듭니다. 브라우저 주소에 `#id=iso:KOR`, `#id=gb:...`를 넣으면 같은 화면을 다시 열 수 있습니다.

```js
import {mount} from '../../../out-parts/map-viewer/v1/index.js';
const map = mount(document.querySelector('#map'));
await map.ready;
await map.navigate(ladder.example_path[1]); // 대한민국 → 시도 지도
await map.navigate(ladder.example_path[2]); // 서울 → 자치구 지도
await map.navigate(ladder.example_path[3]); // 종로 → 읍면동 지도
await map.navigate(ladder.example_path[4]); // 사직동 상세
```

나라 이외의 지역·분쟁 지도 단위도 level 1에 있으므로 나라 수를 단순히 root.child_ids.length로 말하지 마세요. 세계의 모든 나라는 입력에서 제공하는 Admin1까지만 내려갈 수 있습니다. ADM2·ADM3는 한국만 제공합니다. 세종은 ADM2가 ADM1의 중복 표현이라 단계를 건너뜁니다. 자식이 없다는 것은 “행정구역이 없음”이 아니라 “이 자료가 그 아래 단계를 제공하지 않음”입니다.

한국 부모 링크는 공간 추정이고 원 경계는 혼합 연도입니다. `geo-korea/meta.json`의 주의사항과 검토 목록을 함께 읽으세요. 지형·도시의 목록은 행정 단위 child_ids와 섞지 않습니다. 값 표는 ISO나 geoBoundaries ID로 연결하며 실제 예제는 각 데이터 guide에 있습니다. 현재 행정표준코드 crosswalk는 제공하지 않습니다.

라이선스는 참조한 항목에서 이어집니다. 인덱스가 하나라는 이유로 CC BY 3.0·공공누리 경계를 퍼블릭 도메인으로 바꾸지 마세요.
