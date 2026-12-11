# 문맥역 · 실측 관강 윤곽의 벽·상피 정리판

HiP-CT native4.14µm portal vicinity; calculated wall/epithelial reconstruction; Gray1918 fig1093

Human Organ Atlas / HiP-CT / ESRF CC BY 4.0; DOI10.15151/ESRF-DC-2222688790; calculated teaching reconstruction room821 CC BY4.0; Gray1918 public domain

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-portal-diagram-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.portal_venule|소엽사이문맥|Wall reconstructed about native HiP-CT component 191; source lumen path/calibre preserved, wall thickness 8µm is instructional. Companion artery assignment NOT confirmed in source.|
|liver.arteriole|소엽사이동맥|Wall reconstructed about native HiP-CT component 146; source lumen path/calibre preserved, wall thickness 18µm is instructional. Companion artery assignment NOT confirmed in source.|
|liver.bile_duct|소엽사이담관|Cuboidal epithelial ring follows a separately observed low-signal section contour near portal candidate; serial extension and cell boundaries calculated. Source duct identity/epithelium NOT resolved by CT. Not measured individual epithelial cells.|
|liver.portal_tract|문맥역|Calculated connective-tissue mantle, 65µm neighbourhood of measured lumina, not histological CT segmentation.|

한계:

- 문맥 가지와 인접 관강의 실측 윤곽·비율·배치를 바탕으로 벽을 계산했다.
- 동맥·담관 정체는 CT에서 미검증. 담관 상피 세포 경계와 직렬 연장은 교육용 계산이며 실측 세포 분할이 아니다.
- 실측 문맥역 전체의 세 관 조직학 동정 요구는 미달성이다.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간정맥, 중심정맥, 간판, 굴모세혈관, 쓸개모세관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 주변 관찰 조직, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
