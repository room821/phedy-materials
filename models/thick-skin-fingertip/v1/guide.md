# 겹쳐 띄우기/확대 연결

겹쳐 띄우기/확대 연결: fingertip-3d 원본 피부의 [-0.3047839705485151, 0.6711434264043591, 0.1912548607400527] m에 로컬 융선 꼭대기 [0,20,0] um를 맞춘다. 한 단위=1 um. +Y=피부 바깥. 진피유두 고리의 [112.5, -600.0, 200.0] um에서 papillary-capillary-3d로 확대한다. Z=0 앞면은 이미 잘린 단면이며 두 바닥능선/450 um와 진피유두의 맞물림을 볼 수 있다.

- 다음 단: papillary-capillary-3d
- 단위: um; 한 단위 = 1 um.

```json
{
  "parent": "fingertip-3d",
  "part": "손끝 손바닥면 피부와 지문 융선",
  "anchor": [
    -0.3047839705485151,
    0.6711434264043591,
    0.1912548607400527
  ],
  "normal": [
    0.6451079278140561,
    0.5385073005288527,
    0.5420753164907833
  ],
  "unit_um": 1,
  "basis_parent": [
    [
      0.7367524684036486,
      0.6451079278140561,
      -0.20256248856238313
    ],
    [
      -0.6264578417539206,
      0.5385073005288527,
      -0.5635250303066829
    ],
    [
      -0.25445308566836183,
      0.5420753164907833,
      0.8008795030747551
    ]
  ],
  "local_origin": [
    0,
    20,
    0
  ],
  "children": [
    "papillary-capillary-3d"
  ],
  "anchor_kind": "ridge_crest_on_source_skin"
}
```

정확한 겹침: parentPoint = anchor + basis_parent @ (localPoint - local_origin) × (unit_um / parent.unit_um). `basis_parent`의 열이 로컬 X,Y,Z축이다. normal 하나만으로 회전각을 정하지 않는다. L3은 미터 부모에 1e-6 배, L4·L5는 um 부모에 1배를 적용한다. 확대 보기에서는 이 배율을 따로 키울 수 있지만 표시 치수는 원래 um를 쓴다.

피부 겉은 y≈0, 피부밑은 y≈-2600 um. Z=0 앞면은 이미 잘린 면이라 표피능선과 진피유두 경계의 물결이 보인다. 진피 그물층은 별도 투명 부위이며 숨기면 샘·소체를 직접 본다. 표피 다섯 층은 아래→위 바닥·가시·과립·투명·각질층. 마이스너는 유두 속, 파치니는 피부밑에 있다. 털·피지샘은 없다.

## 부위 목록

|한국어|English|노드|조직 종류|근사|닫힌 고형물|
|---|---|---|---|---|---|
|바닥층|Stratum basale|stratum_basale|epidermis|True|True|
|가시층|Stratum spinosum|stratum_spinosum|epidermis|True|True|
|과립층|Stratum granulosum|stratum_granulosum|epidermis|True|True|
|투명층|Stratum lucidum|stratum_lucidum|epidermis|True|True|
|각질층|Stratum corneum|stratum_corneum|epidermis|True|True|
|진피유두와 유두층|Dermal papillae and papillary dermis|dermal_papillae|dermis|True|True|
|표피 샘능선(땀관 능선)|Primary glandular rete ridge|gland_rete|region_marker|True|True|
|표피 사이능선|Intermediate rete ridge|inter_rete|region_marker|True|True|
|진피 그물층(투명 관찰 부위)|Reticular dermis, transparent inspection region|reticular_dermis|dermis|True|True|
|피부밑 지방소엽|Septated subcutaneous fat lobules|fat_0_0, fat_0_1, fat_0_2, fat_1_0, fat_1_1, fat_1_2, fat_2_0, fat_2_1, fat_2_2, fat_3_0, fat_3_1, fat_3_2, fat_4_0, fat_4_1, fat_4_2|adipose|True|True|
|피부밑 지방 섬유 사이막|Fibrous septa between adipose lobules|fat_septum_x_0, fat_septum_x_1, fat_septum_x_2, fat_septum_x_3, fat_septum_z_0, fat_septum_z_1|connective|True|True|
|에크린 땀샘 분비부|Eccrine secretory coil|eccrine_coil_0, eccrine_coil_1|gland|True|True|
|진피 땀관|Dermal sweat duct|eccrine_dermal_duct_0, eccrine_dermal_duct_1|gland|True|True|
|표피 나선 땀관|Acrosyringium opening on glandular ridge|acrosyringium_0, acrosyringium_1|gland|True|True|
|촉각소체(마이스너) 피막|Meissner corpuscle capsule|meissner_capsule_0, meissner_capsule_1, meissner_capsule_2|nerve|True|True|
|촉각소체 층판세포|Meissner lamellar cells|meissner_lamellae_0, meissner_lamellae_1, meissner_lamellae_2|nerve|True|True|
|촉각소체 신경종말|Meissner sensory axon|meissner_axon_0, meissner_axon_1, meissner_axon_2|nerve|True|True|
|층판소체(파치니) 동심 층판|Pacinian concentric lamellae|pacinian_lamella_0, pacinian_lamella_1, pacinian_lamella_2, pacinian_lamella_3, pacinian_lamella_4, pacinian_lamella_5, pacinian_lamella_6, pacinian_lamella_7, pacinian_lamella_8|nerve|True|True|
|층판소체 속알과 신경|Pacinian core and axon|pacinian_axon|nerve|True|True|
|진피유두 모세혈관 고리|Dermal papillary capillary loop|papillary_capillary|capillary|True|True|
|유두밑 세동맥|Subpapillary arteriole|subpapillary_arteriole|artery|True|True|
|유두밑 세정맥|Subpapillary venule|subpapillary_venule|vein|True|True|

## 치수 대조

|항목|만든 값|출처 기준|허용 오차·해석|
|---|---|---|---|
|피부 덩이 범위|[2000, 600, 2620] um|cutaway representative field (brief)|exact grid; illustrative|
|각질층 평균 두께|300 um|fingerpad OCT approx 300 (skin_oct)|280–320 um ridge profile; supported_representative|
|바닥층 두께|10 um|single basal layer illustrative (skin_histology)|±0.1 um; illustrative|
|과립층 두께|35 um|3–4 cell layers morphology (duke)|±0.1 um; illustrative|
|투명층 두께|15 um|thick-skin transparent layer (duke)|±0.1 um; illustrative|
|지문 융선 주기|450 um|representative surface ridge period (skin_oct)|±50 um; supported_representative|
|샘능선·사이능선 간격|225 um|two basal ridges per surface ridge (duke, brief)|geometric spacing exact; biological schematic; illustrative|
|진피유두 높이|150 um|representative interlocking relief (duke)|±2 um; illustrative|
|촉각소체 길이·지름|[110, 36] um|80–150 /20–40 (meissner)|within range; supported_representative|
|층판소체 길이·지름|[800, 400] um|Pacinian up to 1000 (duke_size)|±1 um; supported_representative|

## 바꾸어 쓰기

GLB의 노드 이름으로 각 구조를 찾아 visible/material/scale을 바꾼다. `parts[].nodes`, `kind`, 한국어·영어 이름은 meta.json에 있고 GLB extras에도 있다. 색은 해부학적 정답이 아니므로 조직 종류별로 자유롭게 바꾼다. 크기를 바꾸면 meta 치수도 갱신하고 실제 크기와 교육용 확대를 구분한다. 이 폴더의 catalog-entry.json은 기존 목록에 등록할 때 사용할 준비 자료다. 공유 목록은 이번 작업에서 수정하지 않았다.

## 약점

- Z=0은 실제 닫힌 절단면이다. Y≈-600 경계가 샘능선·사이능선과 진피유두를 번갈아 드러낸다. 개인 조직의 미세 배열과 층 비율은 교육용 근사다.
- 샘능선·사이능선 선택용 표식은 바닥층에 겹치는 1 um 부분이다. 별도 표피층이 아니다.
- 진피 그물층과 유두층은 GLB에서 투명하며 별도 부위다. 조직에서 땀샘·소체 체적을 빼는 전수 불리언은 하지 않았다. 파치니 위치의 지방은 함께 숨겨 내부를 관찰한다.
- 표피 다섯 층에는 땀관 나선에 맞춘 실제 내강을 뚫었다. 각 층의 안쪽 벽은 땀관 내강과 겹치는 경계이며 조직 세포별 벽은 생략했다.

## 출처와 검증

저작권: BodyParts3D, © DBCLS, CC BY 4.0; 근사 구조: room821 phedy-materials / ladder-hand / CC BY 4.0. 원문 문장이나 그림은 복제하지 않았으며 수치와 구조 관계만 참고했다. 참고 자료마다 sources의 evidence 범위를 구분한다.

- brief: [BRIEF.md project dimensions](BRIEF.md). required lumen diameter 5–8 um and RBC targets; other unsourced choices explicitly marked illustrative
- duke: [Duke Histology: UCSF 180 human fingertip and UMich 112 plantar skin](https://histology.oit.duke.edu/MBS/SysSci/SS-Skin/SS-Skin.html). deep interlocking rete ridges; eccrine coils; Meissner in papillae; Pacinian at dermis/hypodermis
- duke_size: [Duke DPT Histology: Skin](https://histology.oit.duke.edu/DPT/Skin/skinHistology.html). Meissner about 150 um long; Pacinian up to 1 mm diameter
- meissner: [Histology, Meissner Corpuscle, StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK518980/). diameter 20–40 um, length 80–150 um
- skin_histology: [Vela-Romera et al. 2019. Characterization of the human ridged and non-ridged skin](https://doi.org/10.1007/s00418-018-1701-x). ridged skin 30–60 viable epithelial layers; layer proportions here are teaching choices, not copied measurements
- skin_oct: [Adams et al. Finger pad friction and its role in grip and touch (2013), Fig 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC3565724/). finger-pad OCT, stratum corneum about 300 um; fingerprint ridge dimensions in Fig 1

validation.json에 저장 전·GLB 재읽기 후의 watertight/winding/비매니폴드·퇴화면 검사가 있다. body-skin의 개별 열린 패치는 의도된 표면 구분이며 전체 조립의 닫힘을 별도 검사한다. winding 일관성은 자가교차 없음이나 임상 형태 적합성의 증명이 아니다.
