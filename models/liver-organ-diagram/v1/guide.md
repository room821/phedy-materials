# 간 · HuBMAP 구역과 HiP-CT 실측 나무 정리판

HuBMAP CCF v1.2 native VH_M_Liver; HiP-CT LADAF-2021-17 complete-organ lumen masks2876/1032; calculated parallel artery/duct

HuBMAP CCF 3D Reference Object Library v1.2 CC BY 4.0; Human Organ Atlas / HiP-CT / ESRF CC BY 4.0, DOI10.15151/ESRF-DC-2222689488; educational arrangement room821 CC BY 4.0

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-organ-diagram-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.segment_1|쿠이노 1구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_2|쿠이노 2구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_3|쿠이노 3구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_4a|쿠이노 4a구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_4b|쿠이노 4b구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_5|쿠이노 5구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_6|쿠이노 6구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_7|쿠이노 7구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.segment_8|쿠이노 8구역|Original HuBMAP CCF v1.2 native surface patch; metres→µm only. No warping.|
|liver.porta|간문|Original HuBMAP porta patch.|
|liver.portal_vein|간문맥|HiP-CT complete-organ connected lumen label2876, exact source used in real plate; measured medial courses retained; thin-branch support dilation3vox (nominal display radius≥650µm before smoothing), Taubin24 pairs. Portal/hepatic identity remains tentative. Common similarity fit to different-donor HuBMAP shell.|
|liver.hepatic_vein|간정맥|HiP-CT complete-organ connected lumen label1032, exact source used in real plate; measured medial courses retained; thin-branch support dilation3vox (nominal display radius≥650µm before smoothing), Taubin24 pairs. Portal/hepatic identity remains tentative. Common similarity fit to different-donor HuBMAP shell.|
|liver.hepatic_artery|고유간동맥|Calculated companion of actual portal skeleton label2876, radius ratio0.34, minimum radius330µm. Smooth parallel offset by max(portal radius,1100µm support clearance) + companion radius +450µm. No measured artery/duct identity or source trajectory claimed.|
|liver.hepatic_duct|온간관|Calculated companion of actual portal skeleton label2876, radius ratio0.27, minimum radius330µm. Smooth parallel offset by max(portal radius,1100µm support clearance) + companion radius +450µm. No measured artery/duct identity or source trajectory claimed.|

한계:

- 실측 나무의 문맥·간정맥 정체는 사실판과 같은 후보 동정이다. 말단 단절은 원 분할에 남아 있다.
- HuBMAP 겉면과 HiP-CT 나무는 다른 공여자. 공통 회전·등방 배율의 설명 배치이며 실제 구역별 관류 정합이 아니다.
- 간동맥·간관은 실측 문맥 경로를 나란히 따른 굵기 비율 도식이다. 실측으로 분할한 관이 아니다.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 간소엽, 간세엽, 문맥역, 소엽사이문맥, 소엽사이동맥, 소엽사이담관, 중심정맥, 간판, 굴모세혈관, 쓸개모세관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 주변 관찰 조직.

DOI: https://doi.org/10.15151/ESRF-DC-2222689488

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
