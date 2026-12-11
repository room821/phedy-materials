# 간 반절단 · HiP-CT 원본 단면과 관강 후보

LADAF-2021-17 liver22.56µm complete organ BM18; s4 surface and s2 section

Human Organ Atlas / HiP-CT / ESRF, CC BY4.0; DOI 10.15151/ESRF-DC-2222689488

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-real-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.organ|간|Largest connected tissue envelope from source 22.56µm dataset s4=360.96µm; threshold19500, Gaussian0.8, closing3vox, hole-fill. Kept source y>=102873.6µm. Outer shape follows measured mask, no synthetic organ primitive.|
|liver.organ|간|Source s2 y=1140 section90.24µm, original gray values, window19700–22000. No fabricated histological texture.|
|liver.portal_vein|간문맥(추정)|Connected low-signal lumen component label2876, threshold19650 after Gaussian0.8, eroded organ mask2vox. Branching vascular-shaped lumen is observed; portal-vs-hepatic venous identity is tentative from root/branch morphology, not histologically validated. Geometry not copied from reference donor.|
|liver.hepatic_vein|간정맥(추정)|Connected low-signal lumen component label1032, threshold19650 after Gaussian0.8, eroded organ mask2vox. Branching vascular-shaped lumen is observed; portal-vs-hepatic venous identity is tentative from root/branch morphology, not histologically validated. Geometry not copied from reference donor.|
|liver.vessel|정체 미확정 관강(추정)|Nine other large connected low-signal lumina, branching/ring wall appearances; no artery/vein/duct identity assigned.|
|liver.context|확대 조각 위치 틀 1|official-HOA-metadata-registration|

한계:

- 문맥·간정맥은 다른 두 관강 연결 성분의 후보 동정. 두 계통으로 확정된 완전 나무가 아니며 미세 가지 단절·미분할이 있다.
- 고유간동맥·온간관·쿠이노 구역·엽 경계·미세 소엽은 이 사실판에서 못 가름.
- 측정 단면의 회색조가 사실 근거이며 구조색은 선택용 식별색이다.

선택 뷰마다 `status_ko`를 확인한다. 못 가름: 왼엽, 오른엽, 꼬리엽, 네모엽, 고유간동맥, 온간관, 간소엽, 간세엽, 문맥역, 소엽사이문맥, 소엽사이동맥, 소엽사이담관, 중심정맥, 간판, 굴모세혈관, 쓸개모세관, 간세포, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

DOI: https://doi.org/10.15151/ESRF-DC-2222689488

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
