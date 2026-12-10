# 한국 경계 분리 묶음 — cc-by-3.0

기하 및 원 레이블의 라이선스: **CC BY 3.0**. 출처: geoBoundaries; citypopulation.de. Boundary year 2020. Simplified and spatially linked for geo-korea v1. Daegu/Gyeongbuk ADM1 derived by dissolving KOR ADM2 (2020), membership effective 2023-07-01.

`data.json`은 이 라이선스의 기준 항목입니다. 경계 파일: adm1.geojson, adm2.geojson. Public Domain의 시도는 15개, CC BY 3.0에는 시군구와 그 합집합으로 다시 만든 대구·경북 시도가 들어 있습니다. 17개 시도 전체 지도는 루트 `layers.ADM1`을 사용하세요. `data.js`와 경계 `*.js`는 JSON과 같은 내용입니다.

한국어 이름·부모 관계를 대조한 필드에는 **별도의 출처 조건**이 있습니다. `name_source.source_id=citypopulation-labels`인 native 레이블은 Thomas Brinkhoff: City Population 및 원통계 출처 통계청을 표시하고 CC BY 3.0 조건을 유지합니다. 공공누리 경계 묶음의 보강된 이름을 전부 공공누리 원자료라고 소개하지 마세요. CC BY 분리 묶음의 `names.json`은 보강 레이블과 출처만 따로 제공합니다.

기준일 2026-12-10, 원 시도 경계 2021·시군구 2020·읍면동 2018입니다. BRIEF2의 강원·전북 명칭과 군위 편입을 반영했습니다. 대구·경북은 원 시군구 경계의 내부 공유선을 제거한 합집합입니다. `valid_from`과 `name_history`의 미확인 시점은 null이고 기간 끝은 미포함입니다. 시도 17개의 행정표준코드 2자리만 채웠으며 시군구 이하는 null입니다. 추정 이름에는 `(추정)`이 있습니다. 추가 변경 목록과 반영 범위는 REPORT2.md에 있으며 현재 행정구역 전체 명부를 보장하지 않습니다.

전체 ID·단계 이동·값 표 연결 방법은 [geo-korea guide](../../guide.md)를 읽으세요. `parent_id`가 이 묶음 밖을 가리키면 부모 데이터 묶음도 읽어야 합니다. 대한민국은 geo-world의 `iso:KOR`를 참조합니다. 영광군의 보충 항목은 경계가 없고 세종은 중복 표현을 하나의 기준 ID로 연결했습니다.
