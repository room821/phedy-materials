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
- parts/model-viewer/v6: 기관 전용 코드(heartCycle)를 빼고 어느 모형에나 통하는 손잡이만. 다른 한국어 이름(aliases_ko)으로도 고르고, 모형에 담긴 관 가운데 길을 v.flow('path:<이름>') 로 쓴다
- models/<이름>/v1/guide.md: 모형마다 쓰는 법(묶음·보이게 하는 법·자주 보여 주는 움직임과 시간표·못 보여 주는 것). scripts/build-guides.mjs 가 index.json 의 notes_ko 로 싣는다(연결이 그대로 돌려줌)
- parts/playback/v1/clock.js: 재생 시계. 도식과 3D 가 같이 읽는 t 를 돌리고, 막히는 순간만 느리게 하되 앞뒤로 서서히(three 필요 없음)
- parts/model-viewer/v3: 3D 모형을 띄우고 부위를 다루는 부품. 강조·비치게·감추기·그것만 보기·시점 옮기기·이름표, 누른 부위 이름. 수업 도식과 이어 쓰는 용도
- parts/model-viewer/v2: 띄우기와 누른 부위 이름만(three.js 는 jsDelivr npm)
- parts/model-viewer/v1: 옛 판(three.js 를 esm.sh 에서 받음, 게시형 아티팩트에서는 막힘)

과목 기준판 (1.12.0)
- 허파 도식·사실 짝: models/lung-*(도식 4, 사실 3), data/lung-structures 같은 구조 id·이름·색으로 이어짐
- 화학: data/chem-elements·chem-groups·chem-molecules·chem-crystals·chem-ladder, 보기 parts/chem-viewer/v1
- 지리: data/geo-world·geo-korea·geo-physical·geo-ladder, 보기 parts/map-viewer/v1

과목 기준판 (1.13.0)
- 콩팥 도식·사실 짝: models/kidney-*·renal-lobe*(도식 4, 사실 3), data/kidney-structures 같은 구조 id·이름·색
- 생물: 실측 세포(Janelia COSEM FIB-SEM) models/cell-*·organelle-*, data/bio-levels·bio-organelles·bio-cells·bio-taxa, 보기 parts/bio-viewer/v1
- 물리: data/phys-quantities·phys-constants·phys-phenomena·phys-particles·phys-scales(크기 사다리, 칸마다 도식·사실), 보기 parts/phys-viewer/v1
- 화학·지리 표와 보기(chem-viewer·map-viewer)는 1.12.0 주소에 그대로 있다(index.json 의 ref)

과목 기준판 (1.14.0)
- 간 도식·사실 짝: models/liver-*(도식 6, 사실 4), data/liver-structures 같은 구조 id·이름·색
- 역사: data/hist-periods·hist-states·hist-rulers·hist-events·hist-ladder(Wikidata 번호, 날짜 불확도·출처 대조), 보기 parts/hist-viewer/v1(나란한 연표 + 현재 지도 위 사건·수도). 이 판에는 지도 보기와 세계 경계(data/geo-world 일부)도 함께 실음
- 다시 만든 모형: 림프절·편도·유방·태반·내분비·후두와 가슴샘·눈알·전립샘 구역은 HuBMAP 실측으로, 허파꽈리·호흡 단위·허파소엽·사이막·콩팥엽·콩팥단위·뼈단위 도식은 실측 수치로 생성. 뼈단위 사실판 osteon-real-3d 추가
- 보기 부품 v7: meta 의 view 칸으로 첫 화면(방향·대상·비침·감춤) 지정. 첫 화면이 잘못돼 있던 14개 모형에 적용

다시 만든 모형 (1.15.0)
- 피부·손끝·조직 도식 10개(피부, 두꺼운 피부, 손끝, 진피유두 모세혈관, 모세혈관과 적혈구, 작은창자 벽, 샘 조직 셋, 지라, 굽슬세정관, 기본 조직 16가지): 손으로 조립한 옛 판 대신 실측 수치(크기·굵기·갈래·밀도, 출처는 meta)로 생성
- 사실판 셋 추가: papillary-capillary-real(모세혈관 현미경 실측 고리), capillary-rbc-real(실측 모세혈관·적혈구 표면), heart-inner-real(사람 심장 실측 분할 긴축 절개)
- 심장 속·전도계: HuBMAP 심장 위에 다시 만듦(heart-inner·heart-conduction 은 서로 같은 심장 좌표, 몸 전체·heart-3d 와는 겹치지 않음)
- 빠진 근육(muscles-gap): 실제 CT 분할(깨물근·관자근·날개근·배근육 등)로 교체, 얼굴 표정근·넓은등근은 못 구해 뺌

과목 기준판 (1.16.1)
- 언어: data/lang-families(어족·언어 1,426, Glottolog)·lang-korean(방언·한글 자모·표준 발음·로마자)·lang-phonemes(IPA 107)·lang-features(WALS·Grambank)·lang-ladder·lang-articulation(실측 MRI 성도 단면 22소리), 보기 parts/lang-viewer/v1(언어 지도·계통 나무·IPA 표·자모 표·방언 지도). 이 판에는 지도 보기와 세계 경계도 함께 실음
- 넙다리뼈 몸통 도식·사실 짝: models/femoral-diaphysis(-real), 사람 CT 실측

npm 으로 낼 때: `npm publish` (prepack 이 scripts/build-npm.mjs 로 .glb.js·meta.js 를 만든다)

라이선스는 LICENSE.md (코드: 비상업 사용만, 모형: CC BY 4.0).
