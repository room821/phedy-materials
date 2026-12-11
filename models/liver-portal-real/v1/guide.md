# 문맥역 주변 후보 · 4.14µm 원본 관강 추적

LADAF-2021-17 liver4.14µm VOI-03 native refinement around adjacent vessel complex

Human Organ Atlas / HiP-CT / ESRF CC BY4.0; DOI 10.15151/ESRF-DC-2222688790

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-portal-real-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.portal_venule|소엽사이문맥(추정)|Native4.14µm local refinement of component191: Gaussian0.8, low signal<15500 within coarse-prior dilation4native voxels. Tissue identity unresolved; no arbitrary tubular primitive.|
|liver.vessel|정체 미확정 관강(추정)|Native4.14µm local refinement of component146: Gaussian0.8, low signal<15500 within coarse-prior dilation4native voxels. Tissue identity unresolved; no arbitrary tubular primitive.|
|liver.portal_tract|문맥역(추정)|High-signal measured tissue surface around the selected paired-lumen complex; portal tract identity tentative. Not a labelled connective-tissue mask.|
|liver.context|주변 관찰 조직|Measured native4.14µm source section on an exact planar image patch, not generated texture.|

한계:

- 소엽사이문맥은 형태 후보. 옆 관강을 동맥 또는 담관이라고 확정하지 않았다.
- 소엽사이동맥·소엽사이담관·문맥역의 조직학적 경계·중심정맥·세포형은 못 가름.

선택 뷰마다 `status_ko`를 확인한다. 못 가름: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간정맥, 간소엽, 간세엽, 소엽사이동맥, 소엽사이담관, 중심정맥, 간판, 굴모세혈관, 쓸개모세관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

DOI: https://doi.org/10.15151/ESRF-DC-2222688790

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
