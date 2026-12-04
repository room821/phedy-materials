# phedy-materials

수업 자료를 만들 때 AI 가 가져다 쓰는 재료(3D 모형, 그림, 계산 부품) 모음입니다.
파일은 jsDelivr npm 으로 받습니다: `https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/<경로>`
모형은 `.glb.js`(base64 를 담은 JS 모듈), 이름표는 `meta.js` 로 냅니다. Claude 게시형 아티팩트가 jsDelivr npm 스크립트만 열고 fetch 를 막아서입니다(2026-12-04).
원본 `.glb`·`meta.json` 은 이 저장소와 옛 주소 `https://cdn.jsdelivr.net/gh/room821/phedy-materials@v2/<경로>` 에 그대로 있습니다.
목록 정본은 index.json 입니다.

3D 해부 모형 (출처 BodyParts3D, CC BY 4.0)
- models/heart/v1: 심장(방·판막·관상혈관·큰 혈관), 부위별 한국어 이름표
- models/skeleton/v1: 전신 뼈대(뼈·갈비연골·척추사이원반)
- models/digestive/v1: 소화계통(식도·위·장·간·이자·쓸개)
- models/respiratory/v1: 기관·기관지 가지·폐혈관·가로막 (폐 겉모양은 원본에 없음)
- models/brain/v1: 뇌(이랑·뇌실·뇌줄기·소뇌)
- models/urinary/v1: 콩팥·요관·방광·요도
- models/eye/v1: 안구·눈물기관·바깥눈근육

심장 말고는 부위 이름이 영어뿐입니다(meta.json 의 name_en).

부품
- parts/model-viewer/v4: v3 에 움직임을 더한 부품. 부위 수축·이완(pulse), 부위를 지나는 흐름 점(flow), 매 장면 부르기(onFrame), 심장 한 주기(heartCycle: 방·실 수축, 판막 여닫힘 색, 열린 판막으로만 피 흐름). 도식과 같은 시간 t 로 움직인다
- parts/model-viewer/v5: v4 에서 심장 피 흐름 점도 시간 t 로만 움직이게(멈춤·느린 구간·막대 끌기와 맞음), cyc.slowSpots(), 재생 시계 clock 을 함께 내보냄
- parts/playback/v1/clock.js: 재생 시계. 도식과 3D 가 같이 읽는 t 를 돌리고, 막히는 순간만 느리게 하되 앞뒤로 서서히(three 필요 없음)
- parts/model-viewer/v3: 3D 모형을 띄우고 부위를 다루는 부품. 강조·비치게·감추기·그것만 보기·시점 옮기기·이름표, 누른 부위 이름. 수업 도식과 이어 쓰는 용도
- parts/model-viewer/v2: 띄우기와 누른 부위 이름만(three.js 는 jsDelivr npm)
- parts/model-viewer/v1: 옛 판(three.js 를 esm.sh 에서 받음, 게시형 아티팩트에서는 막힘)

npm 으로 낼 때: `npm publish` (prepack 이 scripts/build-npm.mjs 로 .glb.js·meta.js 를 만든다)

라이선스는 LICENSE.md (코드: 비상업 사용만, 모형: CC BY 4.0).
