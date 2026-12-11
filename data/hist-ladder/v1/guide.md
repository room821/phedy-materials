# 역사 탐색 사다리 v1

AI가 시대·국가·임금·사건·장소를 고를 때 쓰는 기준판. `data.json` 또는 같은 내용의 로컬 `data.js`를 읽는다. 만들어진 날 2026-12-11.

- 로컬 `id`로 결합한다. Q번호는 `external_ids.wikidata`와 `qid_relation`을 함께 읽는다. `subject`/`topic`은 독립 사건 번호가 아니다.
- `parent_id`/`child_ids`는 1차 탐색 경로. 여러 재위·시대 중첩·수도·장소는 hist-ladder의 유형 있는 `edges`로 이동한다.
- 연도는 BCE 음수, CE 양수이며 0년은 없다. `time.start.year === null`을 0으로 바꾸지 않는다. 세기 값은 earliest/latest 범위를 사용하고 `approximate`면 “경”을 표시한다. 전승을 실증 연대처럼 소개하지 않는다.
- `time.end=null`과 `open_end=true`는 존속 중이고, `open_end=false`는 미상이다. `wikidata_times`/`wikidata_reigns`와 날짜 차이 목록 `review/date-discrepancies.json`을 확인한다.
- 한국어 고유명 미확인은 비어 있다. 원문 이름을 대체 표시하되 한국어 확인으로 간주하지 않는다. 개인 이름과 묘호·시호·왕호를 구분한다.
- 연도·좌표·이름의 원문 링크는 `field_sources`. 공식 기관 본문·이미지는 포함하지 않았다. 인용 링크만 따라간다.
- 지도 점은 hist-ladder.places의 `coordinates`를 사용한다. `geo_refs`는 현재 지리 맥락이며 옛 영토가 아니다. 좌표가 없는 곳은 지도 점을 만들지 않는다.
- 수도 `validity_status=undated`는 그 시점의 수도라고 단정하지 않는다. 부품에서도 날짜 확인 수도와 미상 수도를 구별한다.

```js
import data from './data.js';
// 배열 필드는 meta.counts 참조. 이름 대신 로컬 id를 키로 사용.
```

원자료: Wikidata CC0, Natural Earth Public Domain. 국사편찬위원회·백과·위키백과는 사실 대조 링크만 사용하며 본문·사진·CC BY-SA 표현은 포함하지 않음. 데이터 스냅샷과 해시는 sources/manifest.json.

## 패키지 용량과 상세 조회

배포 파일은 `data.js`만이며 `data.json`은 검수·내보내기용이다. `nodes`는 탐색용이다. 중복 감사 필드 `wikidata_times`, `wikidata_reigns`, `source_snapshot_date`, `unit_mapping`, `date_evidence`와 장소 외 노드의 `field_sources`는 뺐다. 해당 상세·출처는 같은 `id`로 hist-periods/states/rulers/events에서 읽는다. 장소의 출처·좌표·지리 연결은 보존한다.
