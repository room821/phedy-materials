# 간소엽 · 실제 굵기 비율 비교판

Existing lobular reference physically calibrated, canalicular transverse scale corrected

room821 phedy-materials CC BY4.0; Gray1918 public domain

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-lobule-proportional-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.plate|간판|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.sinusoid|굴모세혈관|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.central_vein|중심정맥|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.hepatic_vein|간정맥|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.portal_tract|문맥역|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.portal_venule|소엽사이문맥|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.arteriole|소엽사이동맥|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.bile_duct|소엽사이담관|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|
|liver.canaliculus|쓸개모세관|Physical-scale reference anatomy. Canaliculus diameter reduced 5µm→0.8µm about component centreline; plate thickness22µm, sinusoid width~10µm retained. Geometry is educational, not donor segmentation.|

한계:

- 대표 치수의 비율판. 살아 있는 간 실측 세포 배치가 아님. 담세관은 실제 비율에서 가늘게 보이는 것이 정상이다.
- 기존 간판/굴 사이 디세 공간 표시용 틈2µm는 유지되어 전 미세구조가 완전한 실측 비율이라는 뜻은 아니다.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 주변 관찰 조직, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
