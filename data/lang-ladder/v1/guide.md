# 언어 계층·자모·지도 연결

개념 크기 사다리와 지도 연결에 쓴다. 계통도는 glottolog_classification만 따라간다. 자모/소리는 written_with·representative_sound_correspondence로 이동한다. geo_refs는 외부 ID를 검증한 연결이며 좌표를 임의 지역 중심으로 스냅하지 않는다.

## 공통 사용 규칙

`data.json` 또는 동등한 로컬 ES 모듈 `data.js`를 읽는다. 표준 코드는 `external_ids`를 이용한다. 로컬 id를 ISO나 Glottocode로 소개하지 않는다. null을 추정값으로 채우지 않는다. `meta.json`의 출처·라이선스와 행별 근거를 함께 표시한다.

- written_with는 자모 소속이며 음소의 생물학적 하위 분류가 아니다.
- 한 언어에 여러 나라 연결 가능. 지도 점은 국적·영토·주권 주장을 뜻하지 않는다.
- parent_id는 각 묶음의 1차 트리. 다른 관계는 edges로만 잇는다. 제주어를 한국어의 Glottolog 자식으로 재분류하지 않는다.
