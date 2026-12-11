# 생쥐 간세포 조각 · 실측 소기관과 추정 세포 경계

OpenOrganelle / Janelia COSEM jrc_mus-liver registered PM/ECS, nucleus, mitochondria, ER labels

Janelia Research Campus COSEM / OpenOrganelle CC BY 4.0; Heinrich et al. DOI10.1038/s41586-021-03977-3

좌표: **µm**. 원본 모형을 다시 m로 간주하지 않는다. 구조색은 식별용이며 조직의 실측 색이 아니다.

기본 보기: 교과 배치와 사실 단면을 각각 화면에 맞춘다. 크기 비교는 중심 기준면 눈금으로 한다. 선택은 제자리 강조이며 나머지 모든 부위를 0.12 불투명도로 남긴다. 집합 선택은 하위 구조색을 유지한다. CT 텍스처는 선택 후에도 보존한다.

실행: codex/liver-pair에서 `python3 serve3.py` 후 `http://127.0.0.1:8843/review3/viewer.html?model=liver-sinusoid-real-3d` . 기본 v7 API를 직접 쓸 때는 `meta.views`를 adapter처럼 적용한다. `setLook('atlas')`·`setLook('realistic')`는 식별색/CT 재질을 덮으므로 이 짝 검수에서는 schematic을 유지한다.

|structure_id|부위|근거|
|---|---|---|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance98; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance98; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered nucleus segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance98; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered mitochondria segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance98; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered ER segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance127; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance127; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered nucleus segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance127; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered mitochondria segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance127; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered ER segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance141; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance141; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered nucleus segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance141; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered mitochondria segmentation; 128nm working grid, not 4nm detail.|
|liver.hepatocyte|간세포(추정)|Janelia COSEM jrc_mus-liver; nucleus instance141; PM/ECS-seeded cell boundary estimate. Native position/scale, quarter cutaway. Cell type not separately annotated, hepatocyte morphology candidate. Registered ER segmentation; 128nm working grid, not 4nm detail.|
|liver.sinusoid|굴모세혈관(추정)|ECS segmentation intersected with bright EM lumen>170 and2.5µm neighbourhood of selected cells. Sinusoidal-space candidate only; endothelium and fenestrae not segmented.|

한계:

- 생쥐 간 자료이며 사람 HiP-CT 공여자와 다르다. 실측 분할의 종류색은 조직색이 아니다.
- 세포 외형은 PM/ECS와 핵 씨앗으로 추정한 경계이며 수작업 확정 세포 인스턴스가 아니다. 간세포형은 형태 후보.
- 핵·미토콘드리아·소포체 위치·크기는 원자료 정합.128nm 작업격자이며4nm 초미세 구조나 내피 창을 복원한 것이 아니다.
- 쿠퍼세포·별세포·담세관·내피/창의 검증된 전용 주석을 확보하지 못해 해당 메시를 넣지 않았다.

선택 뷰마다 `status_ko`를 확인한다. 못 가름: 왼엽, 오른엽, 꼬리엽, 네모엽, 간문, 간문맥, 고유간동맥, 온간관, 간정맥, 간소엽, 간세엽, 문맥역, 소엽사이문맥, 소엽사이동맥, 소엽사이담관, 중심정맥, 쓸개모세관, 쿠퍼세포, 간별세포, 간세엽 1구역(문맥주위), 간세엽 2구역(중간), 간세엽 3구역(중심정맥주위), 정체 미확정 관강, 주변 관찰 조직, 쿠이노 1구역, 쿠이노 2구역, 쿠이노 3구역, 쿠이노 4a구역, 쿠이노 4b구역, 쿠이노 5구역, 쿠이노 6구역, 쿠이노 7구역, 쿠이노 8구역.

DOI: https://doi.org/10.1038/s41586-021-03977-3

확대 링크와 부모 좌표는 `meta.zoom`, 전체 사다리는 `codex/liver-pair/ladder.json`. 위치 틀은 비해부학적 landmark이다.
