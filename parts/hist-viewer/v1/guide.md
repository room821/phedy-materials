# hist-viewer v1

로컬 ES 모듈 연표·지도 부품. CDN·원격 글꼴·런타임 외부 요청 없음. 데이터 5종을 불러온다. 기존 map-viewer의 실제 mount를 `../../map-viewer/v1/index.js`에서 읽기 전용으로 참조한다. 코드의 PolyForm Noncommercial 조건 때문에 새 묶음에 복사하지 않았다. scripts/serve.py는 해당 로컬 경로를 기존 repo로 연결한다. 확인한 원본 해시는 review2/repo-readonly.json에 있다. 지도 위 역사 점은 동일 Natural Earth 투영으로 겹친다.

```js
import {mount} from './index.js';
const viewer=mount(host,{year:1592,range:'early',urlState:false});
await viewer.ready;
viewer.set({kind:'ruler',query:'세종'});
viewer.set({range:'modern',zoom:3,year:1919,mapMode:'world'});
await viewer.mapReady; // 비동기 경계 전환 완료
viewer.select('state:joseon');
console.log(viewer.state);
viewer.destroy();
```

dataBase 기본은 이 모듈 기준 `../../../data/`. 패키지는 `parts/<id>/v1/`, `data/<id>/v1/` 배치이므로 별도 설정 없이 읽힌다. 독립 실행 시 `{dataBase:'/out-data/'}`로 역사 데이터 위치를 지정할 수 있다. 지리 데이터는 `../../../data/geo-world/v1/data.js`와 해당 디렉터리의 `countries-10m.js`·`countries-50m.js`를 공유한다. 지도·지리 파일을 이 부품 안에 복사하지 않는다. 이미 읽은 데이터는 `{data:{periods,states,rulers,events,ladder}}`로 전달할 수 있다. 여러 인스턴스에는 urlState를 false로 둔다. `ready` 실패는 호출자가 처리하며 화면의 재시도로 회복할 수 있다. 로딩 중 해제도 지원한다.

범위 overview(-3500~2026), prehistory(-700000~-2000), ancient, medieval, early, modern. 연도는 역사식 BCE 음수/CE 양수, 0년 없음. 확대 1~10 뒤 가로 스크롤. Ctrl/브라우저 줌과 구별한다. 국가 막대는 겹침 3줄까지만 표시하고 초과 항목 수를 알린다. 검색 목록에는 전부 있다. 검색 결과는 앞 120개를 표시하며 필터로 좁힌다.

사건 클릭 → 연도 변경·상세·지도 점. 국가 클릭 → 존속·수도·관련 임금·사건. 임금 검색 → 이름·묘호·복수 재위·국가 연결. 장소는 상세에서 현재 geo ID를 확인할 수 있으며 역사 영토와 동일시하지 않는다. 출처는 새 탭 링크다.

지도는 선택 시점에 걸친 사건과 재위 시점이 확인된 수도를 표시한다. 선택한 사건의 확인된 위치도 함께 표시한다. 시점 미상 수도는 기본 숨김이며 체크하면 빈 원으로 구별한다. '한반도'는 10m, '세계'는 50m 경계를 사용하며 전환 시 공유 모듈을 읽는다. 경계선·경위선은 화면 배율에 비례해 굵어지지 않는다. 수도는 출처의 장소 이름을 작게 표시하고, 확대에서는 사건 이름도 표시한다. 같은 사건·수도는 이름을 중복하지 않고 이름끼리 겹치면 일부를 생략한다. 전체 장소 이름은 점의 툴팁·접근성 이름으로 확인한다. 브라우저 크기가 바뀌면 이름 배치를 다시 계산한다. 좌표 미상은 임의 점 없이 안내한다. 여러 사건이 같은 좌표면 점이 겹칠 수 있으므로 검색 목록으로 고를 수 있다. 장소점·사건·국가 막대는 키보드 Enter/Space로 선택할 수 있다.

기존 map-viewer는 저장소의 PolyForm Noncommercial, 그 내부 D3는 기존 vendor/LICENSE-d3.txt의 ISC/MIT 고지를 따른다. 새 코드·큐레이션은 CC BY 4.0(역사 기준판 / phedy, 2026), 배경은 Natural Earth Public Domain. 이 묶음만으로 상업 사용 가능한 전체 지도 코드가 제공되는 것은 아니다. 해당 지도 소스의 숨겨진 일반 탐색 UI 대신 역사 전용 상세·크레딧을 노출한다. 실제 브라우저 검수는 review2/browser-review.json과 PNG에 있다.

사다리의 탐색 노드에 빠진 상세·출처 필드는 같은 ID의 원래 시대·국가·임금·사건 레코드로 보충한다. 수도 장소 이름·좌표는 사다리 `places`의 원자료 값을 유지한다. 시점 미상 수도에 임의의 유효 연도를 붙이지 않는다.
