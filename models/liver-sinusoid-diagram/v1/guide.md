# 간세포 정리판 · 두 간판과 사이 굴 공간

OpenOrganelle / Janelia COSEM jrc_mus-liver four distinct PM/ECS boundary estimates and registered organelle segmentations; reorganized teaching layout

Janelia Research Campus COSEM / OpenOrganelle CC BY 4.0; Heinrich et al. DOI10.1038/s41586-021-03977-3

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-sinusoid-diagram-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.hepatocyte|간세포 98 · 추정 외형 정리|COSEM jrc_mus-liver nucleus instance98; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline.|
|liver.hepatocyte|핵 · 세포98|COSEM jrc_mus-liver nucleus instance98; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered nucleus; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|미토콘드리아 · 세포98|COSEM jrc_mus-liver nucleus instance98; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered mitochondria; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|간세포 127 · 추정 외형 정리|COSEM jrc_mus-liver nucleus instance127; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline.|
|liver.hepatocyte|핵 · 세포127|COSEM jrc_mus-liver nucleus instance127; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered nucleus; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|미토콘드리아 · 세포127|COSEM jrc_mus-liver nucleus instance127; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered mitochondria; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|간세포 141 · 추정 외형 정리|COSEM jrc_mus-liver nucleus instance141; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline.|
|liver.hepatocyte|핵 · 세포141|COSEM jrc_mus-liver nucleus instance141; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered nucleus; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|미토콘드리아 · 세포141|COSEM jrc_mus-liver nucleus instance141; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered mitochondria; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|간세포 89 · 추정 외형 정리|COSEM jrc_mus-liver nucleus instance89; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline.|
|liver.hepatocyte|핵 · 세포89|COSEM jrc_mus-liver nucleus instance89; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered nucleus; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.hepatocyte|미토콘드리아 · 세포89|COSEM jrc_mus-liver nucleus instance89; PM/ECS-seeded inferred cell boundary. Measured unique cell surface rigidly rotated and translated into a one-cell-thick teaching row. No cell clones, no manufactured cell outline. Internal registered mitochondria; same cell rigid transform. Ten largest intersecting mitochondrial instances retained for diagram clarity; smaller mitochondria and ER omitted.|
|liver.sinusoid|굴모세혈관 자리 · 내피 분할 없음|Calculated open tube marking the sinusoidal space between two reorganized hepatocyte rows. Width from local bright-ECS candidate EDT. No measured endothelium or fenestrae.|
|liver.canaliculus|쓸개모세관 자리 · 계산|Educational canalicular location between apposed hepatocytes within the same plate row; calculated interface seam, NOT observed canalicular segmentation.|
|liver.canaliculus|쓸개모세관 자리 · 계산|Educational canalicular location between apposed hepatocytes within the same plate row; calculated interface seam, NOT observed canalicular segmentation.|

한계:

- 생쥐 간 실측을 재배치한 교육용 정리판. 사실판의 원위치 조직 배치와 다르며 사람 공여자와 정합되지 않는다.
- 4개의 서로 다른 핵 인스턴스 주변에서 PM/ECS 경계를 추정했다. 수작업 확정 간세포 인스턴스·세포형 주석이 아니다.
- 소기관은 각 세포와 같은 강체 변환. 외형은 ¼ 절단.128nm/256nm 작업격자이며 초미세 구조를 합성하지 않았다.
- 굴은 옅은 관 모양 자리만 표시. 내피·창·쿠퍼세포 분할은 없다. 녹색 쓸개모세관은 같은 줄 세포 사이의 계산한 자리이며 관강 실측이 아니다.
- 가독성를 위해 세포별 미토콘드리아 인스턴스 중 부피 상위10개만 표시했다. ER와 작은 소기관은 생략했다. 녹색 자리는 분할이 아니다.

선택 뷰마다 `status_ko`를 확인한다. 개별 메시 없음: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간정맥, 간세엽, 문맥역, 소엽사이문맥, 소엽사이동맥, 소엽사이담관, 중심정맥, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 주변 관찰 조직, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

DOI: https://doi.org/10.1038/s41586-021-03977-3

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
