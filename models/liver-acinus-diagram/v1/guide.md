# 간세엽 · 치수 비율을 맞춘 연결 간판과 1·2·3구역

Accepted reference radial plate topology / Gray1918 perfusion relationships; COSEM jrc_mus-liver cell/ECS local thickness-to-space estimate; calculated laminar reconstruction

room821 phedy-materials CC BY 4.0; Gray1918 public domain; Janelia COSEM / OpenOrganelle CC BY 4.0, DOI10.1038/s41586-021-03977-3

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-acinus-diagram-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.zone1|간세엽 1구역(문맥주위)|Continuous radial laminae with windows and anastomoses. Accepted reference plate midsection skeleton; parallel distance bands thickness16.0760µm, gap3.4346µm from COSEM local cell/ECS proxies. Three teaching perfusion zones, not donor boundaries.|
|liver.zone2|간세엽 2구역(중간)|Continuous radial laminae with windows and anastomoses. Accepted reference plate midsection skeleton; parallel distance bands thickness16.0760µm, gap3.4346µm from COSEM local cell/ECS proxies. Three teaching perfusion zones, not donor boundaries.|
|liver.zone3|간세엽 3구역(중심정맥주위)|Continuous radial laminae with windows and anastomoses. Accepted reference plate midsection skeleton; parallel distance bands thickness16.0760µm, gap3.4346µm from COSEM local cell/ECS proxies. Three teaching perfusion zones, not donor boundaries.|
|liver.central_vein|중심정맥|Same accepted reference vascular course, retained in place. Clipped slab depth ±70µm; not measured donor vascular segmentation.|
|liver.portal_tract|문맥역|Same accepted reference vascular course, retained in place. Clipped slab depth ±70µm; not measured donor vascular segmentation.|
|liver.portal_venule|소엽사이문맥|Same accepted reference vascular course, retained in place. Clipped slab depth ±70µm; not measured donor vascular segmentation.|
|liver.arteriole|소엽사이동맥|Same accepted reference vascular course, retained in place. Clipped slab depth ±70µm; not measured donor vascular segmentation.|
|liver.bile_duct|소엽사이담관|Same accepted reference vascular course, retained in place. Clipped slab depth ±70µm; not measured donor vascular segmentation.|

한계:

- 간세엽 경계·관류 1·2·3구역은 교육용. 실측 세엽의 개별 분할이 아니다.
- 간판 두께는 COSEM 추정 간세포 4개의 최소 PCA 폭, 간격은 밝은 ECS 관강 후보 골격의 국소 지름에 맞춘 비율이다. 직접 동정한 인간 간판의 조직계측이나 정상치가 아니다.
- 판 연결·창·중간 판 삽입은 참조 방사 구조에서 계산. 간판 전체가 COSEM 실측 메시라는 뜻은 아니다.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간정맥, 간판, 굴모세혈관, 쓸개모세관, 간세포, 쿠퍼세포, 간별세포, 정체 미확정 관강, 주변 관찰 조직, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

DOI: https://doi.org/10.1038/s41586-021-03977-3

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
