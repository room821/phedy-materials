# 겹쳐 띄우기/확대 연결

겹쳐 띄우기/확대 연결: thick-skin-fingertip-3d의 진피유두 모세혈관 고리 [112.5, -600.0, 200.0] um에 가운데 고리를 맞춘다. 한 단위=1 um. 가운데 유입다리 [-12.0, 44.08163265306122, 0.0] um에서 capillary-rbc-3d로 확대. 여러 유두와 공통 유두밑 세동맥·세정맥 망이 한 장면이다. 손톱주름은 x>=950 um의 별도 비교 부위이며 기본 zoom에서 숨긴다.

- 다음 단: capillary-rbc-3d
- 단위: um; 한 단위 = 1 um.

```json
{
  "parent": "thick-skin-fingertip-3d",
  "part": "진피유두 모세혈관 고리",
  "anchor": [
    112.5,
    -600.0,
    200.0
  ],
  "normal": [
    0,
    1,
    0
  ],
  "unit_um": 1,
  "basis_parent": [
    [
      1.0,
      0.0,
      0.0
    ],
    [
      0.0,
      1.0,
      0.0
    ],
    [
      0.0,
      0.0,
      1.0
    ]
  ],
  "local_origin": [
    0,
    0,
    0
  ],
  "children": [
    "capillary-rbc-3d"
  ],
  "anchor_kind": "central_loop_base_midpoint"
}
```

정확한 겹침: parentPoint = anchor + basis_parent @ (localPoint - local_origin) × (unit_um / parent.unit_um). `basis_parent`의 열이 로컬 X,Y,Z축이다. normal 하나만으로 회전각을 정하지 않는다. L3은 미터 부모에 1e-6 배, L4·L5는 um 부모에 1배를 적용한다. 확대 보기에서는 이 배율을 따로 키울 수 있지만 표시 치수는 원래 um를 쓴다.

다섯 진피유두에 각각 고리가 있고 아래 공통 세동맥·세정맥 망에 이어진다. 조직 조각은 투명하다. x>=950 um 영역의 이름에는 손톱주름 별도 비교가 명시되어 있다. 기본 L3 확대 연결에서는 nailfold_loop_*와 nailfold_context를 숨기고, 비교할 때만 별도로 연다. 글로무스는 이 묶음에서 제거했으며 L2에 있다.

## 부위 목록

|한국어|English|노드|조직 종류|근사|닫힌 고형물|
|---|---|---|---|---|---|
|진피유두 조직 조각(투명)|Papillary dermal field with five papillae|papillary_dermal_field|dermis|True|True|
|진피유두 모세혈관 고리|Dermal papillary capillary loops|papillary_loop_0, papillary_loop_1, papillary_loop, papillary_loop_3, papillary_loop_4|capillary|True|True|
|유두밑 세동맥 가지|Branches of subpapillary arterial plexus|afferent_arteriole_0, afferent_arteriole_1, afferent_arteriole_2, afferent_arteriole_3, afferent_arteriole_4|artery|True|True|
|유두밑 세정맥 가지|Branches of subpapillary venous plexus|efferent_venule_0, efferent_venule_1, efferent_venule_2, efferent_venule_3, efferent_venule_4|vein|True|True|
|유두밑 세동맥 망|Shared subpapillary arterial plexus|arterial_plexus|artery|True|True|
|유두밑 세정맥 망|Shared subpapillary venous plexus|venous_plexus|vein|True|True|
|손톱주름 모세혈관 고리(별도 비교)|Nailfold capillary loops, separate site inset|nailfold_loop_0, nailfold_loop_1, nailfold_loop_2, nailfold_loop_3|capillary|True|True|
|손톱주름 조직(별도 비교·투명)|Nailfold dermal context, separate site inset|nailfold_context|dermis|True|True|

## 치수 대조

|항목|만든 값|출처 기준|허용 오차·해석|
|---|---|---|---|
|진피유두 모세혈관 내경|7 um|5–8 um (brief)|±0.05 um; supported_representative|
|고리 높이|120 um|fits inside 150 um papilla (duke)|±0.1 um; illustrative|
|진피유두 중심 간격|225 um|matches L3 basal ridge field (brief)|±0.1 um; illustrative|
|손톱주름 축방향 길이|207 um|healthy median projected length (nailfold)|±0.1 um; supported_representative|
|손톱주름 고리 간격|143 um|healthy median spacing (nailfold)|±0.1 um; supported_representative|

## 바꾸어 쓰기

GLB의 노드 이름으로 각 구조를 찾아 visible/material/scale을 바꾼다. `parts[].nodes`, `kind`, 한국어·영어 이름은 meta.json에 있고 GLB extras에도 있다. 색은 해부학적 정답이 아니므로 조직 종류별로 자유롭게 바꾼다. 크기를 바꾸면 meta 치수도 갱신하고 실제 크기와 교육용 확대를 구분한다. 이 폴더의 catalog-entry.json은 기존 목록에 등록할 때 사용할 준비 자료다. 공유 목록은 이번 작업에서 수정하지 않았다.

## 약점

- 다섯 진피유두·고리와 유두밑 망은 연속된 한 조직 장면이다. 분기관 접합부는 겹쳐 맞춘 관벽이며 관강의 불리언 합집합은 하지 않았다.
- 손톱주름은 x=1000 um부터 시작하는 명시된 별도 비교 부위다. 기본 L3 zoom에는 이 비교 부위를 숨긴다. 해당 부위만 몸쪽손톱주름 대체 연결을 쓴다.
- 글로무스는 L4에서 제거했다. 손끝 깊은 글로무스는 L2를 사용한다. 유두층 조직은 혈관을 볼 수 있도록 투명하다.

## 출처와 검증

저작권: BodyParts3D, © DBCLS, CC BY 4.0; 근사 구조: room821 phedy-materials / ladder-hand / CC BY 4.0. 원문 문장이나 그림은 복제하지 않았으며 수치와 구조 관계만 참고했다. 참고 자료마다 sources의 evidence 범위를 구분한다.

- brief: [BRIEF.md project dimensions](BRIEF.md). required lumen diameter 5–8 um and RBC targets; other unsourced choices explicitly marked illustrative
- duke: [Duke Histology: UCSF 180 human fingertip and UMich 112 plantar skin](https://histology.oit.duke.edu/MBS/SysSci/SS-Skin/SS-Skin.html). deep interlocking rete ridges; eccrine coils; Meissner in papillae; Pacinian at dermis/hypodermis
- nailfold: [Ingegnoli et al. 2013. Nailfold capillary patterns in healthy subjects](https://www.sciencedirect.com/science/article/pii/S0026286213001027). median projected loop length 207 um; intercapillary distance 143 um. This is axial length, not total centerline arc length

validation.json에 저장 전·GLB 재읽기 후의 watertight/winding/비매니폴드·퇴화면 검사가 있다. body-skin의 개별 열린 패치는 의도된 표면 구분이며 전체 조립의 닫힘을 별도 검사한다. winding 일관성은 자가교차 없음이나 임상 형태 적합성의 증명이 아니다.
