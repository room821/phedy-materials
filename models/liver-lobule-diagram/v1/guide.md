# 간소엽 · 육각 배열·중심정맥·여섯 문맥역

Existing liver-lobule v1 plate/sinusoid network with physical scale corrected; Gray1918 figs1090–1094

room821 phedy-materials CC BY4.0; Gray Anatomy1918 public domain

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-lobule-diagram-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.plate|간판|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.sinusoid|굴모세혈관|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.central_vein|중심정맥|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.hepatic_vein|간정맥|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.portal_tract|문맥역|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.portal_venule|소엽사이문맥|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.arteriole|소엽사이동맥|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.bile_duct|소엽사이담관|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.canaliculus|쓸개모세관|Preserved reference lobular network; Gray1090–1094 topology. Source mapping 1 displayed metre = 5mm actual. Thus original XYZ ×5000 -> µm. Not measured donor geometry.|
|liver.context|확대 조각 위치 틀 1|reference-layout|

한계:

- 교과 배치 기본. 소엽 꼭짓점 반지름600µm, 두께400µm. 사람 간의 소엽 경계는 가상의 경계이며 육각 벽이 실재한다는 뜻이 아니다.
- 쓸개모세관과 틈의 굵기는 가독성 과장. 실측 비율은 별도 판.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
