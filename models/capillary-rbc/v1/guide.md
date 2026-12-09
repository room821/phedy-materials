# 겹쳐 띄우기/확대 연결

겹쳐 띄우기/확대 연결: papillary-capillary-3d의 진피유두 모세혈관 고리 유입다리 중심 [-12.0, 44.08163265306122, 0.0] um. 한 단위=1 um. +Y 쪽 절반을 실제로 제거한 반관으로 관 속 휘어진 적혈구 세 개가 한 줄로 보인다. 로컬 +Z가 혈류 방향이고 +Y가 혈관 바깥 방향. 모세혈관 속 적혈구 2 중심 [0,0,0] um에서 기존 hemoglobin-oxy / hemoglobin-deoxy를 별도 분자 좌표로 확대한다. 양오목 안정 치수 7.5 / 2.5 / 1.0 um, 관 내 변형 후 최대 가로지름 6.225 um.

- 다음 단: hemoglobin-oxy, hemoglobin-deoxy
- 단위: um; 한 단위 = 1 um.

```json
{
  "parent": "papillary-capillary-3d",
  "part": "진피유두 모세혈관 고리",
  "anchor": [
    -12.0,
    44.08163265306122,
    0.0
  ],
  "normal": [
    0.0,
    0.0,
    1.0
  ],
  "unit_um": 1,
  "basis_parent": [
    [
      -1.0,
      0.0,
      0.0
    ],
    [
      0.0,
      0.0,
      1.0
    ],
    [
      0.0,
      1.0,
      0.0
    ]
  ],
  "local_origin": [
    0,
    0,
    0
  ],
  "children": [
    "hemoglobin-oxy",
    "hemoglobin-deoxy"
  ],
  "anchor_kind": "lumen_center_on_afferent_limb"
}
```

정확한 겹침: parentPoint = anchor + basis_parent @ (localPoint - local_origin) × (unit_um / parent.unit_um). `basis_parent`의 열이 로컬 X,Y,Z축이다. normal 하나만으로 회전각을 정하지 않는다. L3은 미터 부모에 1e-6 배, L4·L5는 um 부모에 1배를 적용한다. 확대 보기에서는 이 배율을 따로 키울 수 있지만 표시 치수는 원래 um를 쓴다.

혈류는 로컬 +Z. Y>0 쪽 벽을 실제로 제거한 반관이라 +Y에서 관 속 적혈구 3개가 한 줄로 보인다. 반관 벽 재료 자체는 닫힌 고형물이다. rbc_rest_reference는 비교용 자유 적혈구로 x=8.5 um에 놓았다. 안의 세포로 세지 않는다.

## 부위 목록

|한국어|English|노드|조직 종류|근사|닫힌 고형물|
|---|---|---|---|---|---|
|내피세포 1|Endothelial cell 1|endothelial_0_0|endothelium|True|True|
|내피세포 핵|Endothelial nuclei|endothelial_nucleus_0_0, endothelial_nucleus_0_1, endothelial_nucleus_1_0, endothelial_nucleus_1_1, endothelial_nucleus_2_0, endothelial_nucleus_2_1|nucleus|True|True|
|내피세포 2|Endothelial cell 2|endothelial_0_1|endothelium|True|True|
|내피세포 3|Endothelial cell 3|endothelial_1_0|endothelium|True|True|
|내피세포 4|Endothelial cell 4|endothelial_1_1|endothelium|True|True|
|내피세포 5|Endothelial cell 5|endothelial_2_0|endothelium|True|True|
|내피세포 6|Endothelial cell 6|endothelial_2_1|endothelium|True|True|
|내피세포 이음부|Endothelial intercellular junctions|junction_long_0, junction_long_1, junction_long_2|junction|True|True|
|내피세포 가로 이음부|Transverse endothelial junction on half-vessel|junction_circumferential|junction|True|True|
|모세혈관 바닥막(열린 반관)|Cutaway capillary basement membrane|basement_membrane|basement_membrane|True|True|
|혈관주위세포 몸통|Pericyte soma|pericyte_soma|pericyte|True|True|
|혈관주위세포 돌기|Circumferential pericyte processes|pericyte_process_0, pericyte_process_1, pericyte_process_2|pericyte|True|True|
|혈관주위세포 세로 돌기|Longitudinal pericyte process|pericyte_longitudinal|pericyte|True|True|
|모세혈관 속 적혈구 1|Deformed intraluminal erythrocyte 1|rbc_0|rbc|True|True|
|모세혈관 속 적혈구 2|Deformed intraluminal erythrocyte 2|rbc_1|rbc|True|True|
|모세혈관 속 적혈구 3|Deformed intraluminal erythrocyte 3|rbc_2|rbc|True|True|
|비교용 자유 적혈구(안정 상태)|Free comparison erythrocyte, resting biconcave form|rbc_rest_reference|rbc_reference|True|True|

## 치수 대조

|항목|만든 값|출처 기준|허용 오차·해석|
|---|---|---|---|
|모세혈관 내경|7 um|5–8 um BRIEF target (brief)|±0.01 um; supported_representative|
|혈관 토막 길이|45 um|illustrative segment (brief)|±0.01 um; illustrative|
|내피세포 벽 두께|0.35 um|non-nuclear thickness 0.2–0.7 um (wall)|±0.005 um; supported_representative|
|바닥막 두께|0.08 um|60–100 nm (basement)|±0.002 um; supported_representative|
|안정 적혈구 지름|7.5 um|7.82 ± 0.62 um, BRIEF 7.5 (rbc, rbc_table, brief)|±0.01 um; supported_representative|
|안정 적혈구 가장자리 최대 두께|2.5 um|2.58 ± 0.27 um, BRIEF 2.5 (rbc, rbc_table, brief)|±0.01 um; supported_representative|
|안정 적혈구 가운데 두께|1.0 um|0.81 ± 0.35 um, BRIEF 1.0 (rbc, rbc_table, brief)|±0.001 um; supported_representative|
|휘어진 적혈구 가로 지름|6.225 um|7.5 * 0.83; illustrative volume-preserving deformation (brief)|radial clearance at least 0.38 um; illustrative|
|내피 이음부 표시 너비|0.03 um|geometric marker, not molecular junction measurement (brief)|±0.001 um; illustrative|
|혈관주위세포 크기|[2.4, 2.8, 6.6] um|illustrative soma; not population reference (capillary)|no biological tolerance asserted; illustrative|

## 바꾸어 쓰기

GLB의 노드 이름으로 각 구조를 찾아 visible/material/scale을 바꾼다. `parts[].nodes`, `kind`, 한국어·영어 이름은 meta.json에 있고 GLB extras에도 있다. 색은 해부학적 정답이 아니므로 조직 종류별로 자유롭게 바꾼다. 크기를 바꾸면 meta 치수도 갱신하고 실제 크기와 교육용 확대를 구분한다. 이 폴더의 catalog-entry.json은 기존 목록에 등록할 때 사용할 준비 자료다. 공유 목록은 이번 작업에서 수정하지 않았다.

## 약점

- 적혈구의 안정 형태는 BRIEF 치수로 보정한 양오목 원반이다. 관 안 변형은 체적을 보존하는 압축·굽힘 좌표변환이며 유체-막 역학 계산이나 실측 변형이 아니다. 표면적은 보존하지 않는다.
- 혈관주위세포 돌기는 대표 세 개만 보였다. 실제 바닥막은 혈관주위세포도 감싸지만 이 모형의 바닥막은 반원통으로 단순화해 내피만 감싼다.
- 내피 이음부는 선택 가능한 가는 표시다. tight/adherens junction 단백질 구조, 소포, glycocalyx는 생략했다. 핵은 세포벽과 겹치는 별도 부품이다.
- 비교용 자유 적혈구는 관 옆 x=8.5 um에 놓았다. 관 안 세포로 세지 않는다. 헤모글로빈 파일은 기존 것을 연결하며 기존 분자 meta는 변경하지 않았다.

## 출처와 검증

저작권: BodyParts3D, © DBCLS, CC BY 4.0; 근사 구조: room821 phedy-materials / ladder-hand / CC BY 4.0. 원문 문장이나 그림은 복제하지 않았으며 수치와 구조 관계만 참고했다. 참고 자료마다 sources의 evidence 범위를 구분한다.

- basement: [Sarin 2010. Physiologic upper limits of pore size of different blood capillary types](https://vascularcell.com/index.php/vc/article/download/10.1186-2040-2384-2-14/68?inline=1). continuous non-sinusoidal basement membrane 60–100 nm
- brief: [BRIEF.md project dimensions](BRIEF.md). required lumen diameter 5–8 um and RBC targets; other unsourced choices explicitly marked illustrative
- capillary: [Braverman 2000. The Cutaneous Microcirculation](https://www.sciencedirect.com/science/article/pii/S0022202X15528510). continuous cutaneous endothelium; external basement membrane can be multilaminar; thin laminae 25–100 nm
- rbc: [Evans and Fung 1972. Improved measurements of the erythrocyte geometry](https://doi.org/10.1016/0026-2862(72)90069-6). resting biconcave geometry; representative measured diameter 7.82 ± 0.62 um, min thickness 0.81 ± 0.35, max 2.58 ± 0.27 (reported again in RBC shape study Table 1)
- rbc_table: [Non-uniform distribution of myosin-mediated forces governs red blood cell membrane curvature (2020), Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC7274484/). Evans–Fung measured ranges, supporting BRIEF target 7.5 / 2.5 / 1.0 um
- wall: [Dermal Capillary Clearance: Physiology and Modeling (2005)](https://stacks.cdc.gov/view/cdc/189941/cdc_189941_DS1.pdf). non-nuclear capillary endothelium 0.2–0.7 um; simplified model uses 0.35 um

validation.json에 저장 전·GLB 재읽기 후의 watertight/winding/비매니폴드·퇴화면 검사가 있다. body-skin의 개별 열린 패치는 의도된 표면 구분이며 전체 조립의 닫힘을 별도 검사한다. winding 일관성은 자가교차 없음이나 임상 형태 적합성의 증명이 아니다.
