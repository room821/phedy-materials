# 겹쳐 띄우기/확대 연결

겹쳐 띄우기/확대 연결: body-skin-3d 오른쪽 집게손가락 피부의 DIP 원위부를 같은 면으로 잘랐다. skeleton-body FJ3193과 같은 몸 좌표, 한 단위=1000000 um. 표면점 [-0.3047839705485151, 0.6711434264043591, 0.1912548607400527] m에서 thick-skin-fingertip-3d로 확대한다. 겹쳐 보면 지문 고랑을 제외한 외형이 한 손가락이다.

- 다음 단: thick-skin-fingertip-3d, papillary-capillary-3d
- 단위: m; 한 단위 = 1000000 um.

몸 좌표는 중심 이동·자동 크기 맞춤 없이 그대로 겹친다. skeleton-body.glb, muscles-upper_limb, arteries, veins, nerves를 같은 장면에 추가하고 피부 부위를 숨겨 벗긴다. 각 GLB를 각각 가운데 정렬하면 정합이 깨진다.

오른손 끝마디뼈 FJ3193과 함께 연다. 기존 joint-wrist-hand는 왼손이므로 오른손 L1 대용으로 쓰지 않는다. `volar_pad`는 원본 집게손가락 피부의 끝마디와 같은 면이다. 겹쳐 정합을 확인한 뒤 중복 표면의 깜빡임을 피하려면 그 부위만 숨기거나 clip한다. 손톱판을 숨기면 바닥·바탕질이 보이고, 근위주름을 숨기면 뿌리가 드러난다. 손톱반달은 표식이다.

## 부위 목록

|한국어|English|노드|조직 종류|근사|닫힌 고형물|
|---|---|---|---|---|---|
|손끝 손바닥면 피부와 지문 융선|Source fingertip skin with incised friction grooves|volar_pad|skin|True|True|
|손톱판|Nail plate|nail_plate|keratin|True|True|
|손톱바닥|Nail bed|nail_bed|dermis|True|True|
|손톱뿌리|Nail root beneath proximal fold|nail_root|keratin|True|True|
|손톱바탕질|Nail matrix under root and proximal plate|nail_matrix|epithelium|True|True|
|손톱반달|Lunula over distal matrix|lunula|nail_region|True|True|
|몸쪽손톱주름|Proximal nail fold covering nail root|proximal_fold|skin|True|True|
|가쪽손톱주름 노쪽|Lateral nail fold 노쪽|lateral_fold_노쪽|skin|True|True|
|가쪽손톱주름 자쪽|Lateral nail fold 자쪽|lateral_fold_자쪽|skin|True|True|
|손톱위층(큐티클)|Cuticle sealing proximal plate|eponychium|keratin|True|True|
|손톱아래층|Hyponychium beneath free edge|hyponychium|epithelium|True|True|
|손끝 지방 격실|Fingertip pulp fat compartments|pulp_fat_0_0, pulp_fat_0_1, pulp_fat_0_2, pulp_fat_1_0, pulp_fat_1_1, pulp_fat_1_2, pulp_fat_2_0, pulp_fat_2_1, pulp_fat_2_2|adipose|True|True|
|손끝 섬유 사이막|Fibrous pulp septa|pulp_septum_0, pulp_septum_1, pulp_septum_2, pulp_septum_3|connective|True|True|
|고유바닥쪽손가락동맥 노쪽|Proper palmar digital artery 노쪽|digital_artery_노쪽|artery|True|True|
|고유바닥쪽손가락동맥 자쪽|Proper palmar digital artery 자쪽|digital_artery_자쪽|artery|True|True|
|손가락동맥 끝 고리|Terminal digital arterial arcade within pulp|terminal_arterial_arch|artery|True|True|
|글로무스 소체 피막|Glomus body capsule|glomus_capsule_0, glomus_capsule_1, glomus_capsule_2|connective|True|True|
|글로무스 세동맥-세정맥 문합관|Glomus AV shunt canal|glomus_canal_0, glomus_canal_1, glomus_canal_2|artery|True|True|

## 치수 대조

|항목|만든 값|출처 기준|허용 오차·해석|
|---|---|---|---|
|손톱판 법선 두께|0.5 mm|plate 0.3–0.65 mm (nail, nail_ultrasound)|±0.005 mm; supported_representative|
|손톱바탕질 길이|3.4 mm|mean 3.4, range 1–5.3 (nail_ultrasound)|±0.01 mm; supported_representative|
|손톱판 길이·너비|[17, 8.4] mm|source-skin fitted illustrative footprint (bp3d)|not population reference; illustrative|
|지문 간격|450 um|representative ridge period (skin_oct)|±50 um; supported_representative|
|지문 고랑 깊이|40 um|shallow incision on source surface (skin_oct)|0–40 um; choice not measured; illustrative|
|글로무스 피막 크기|[400, 400, 500] um|clusters 300–600 um (glomus)|within range; supported_representative|
|동맥 내경|460 um|illustrative digital terminal segment (brief)|not measured; illustrative|

## 바꾸어 쓰기

GLB의 노드 이름으로 각 구조를 찾아 visible/material/scale을 바꾼다. `parts[].nodes`, `kind`, 한국어·영어 이름은 meta.json에 있고 GLB extras에도 있다. 색은 해부학적 정답이 아니므로 조직 종류별로 자유롭게 바꾼다. 크기를 바꾸면 meta 치수도 갱신하고 실제 크기와 교육용 확대를 구분한다. 이 폴더의 catalog-entry.json은 기존 목록에 등록할 때 사용할 준비 자료다. 공유 목록은 이번 작업에서 수정하지 않았다.

## 약점

- 피부 곡면은 원본을 직접 재사용하며 지문 고랑만 최대 40 um 들어간다. 손톱·혈관·격실은 그 피부와 뼈에 맞춘 교육용 근사다.
- 손톱판은 원본 등쪽 피부 광선 교점을 직접 따라간다. 개인의 실측 손톱 경계가 아니며 손톱바닥·바탕질과 원본 피부 조직 체적은 겹친다. 단면 수업에서는 피부를 숨긴다.
- 지문은 실제 개인 지문 복원이 아니다. 섬유 사이막은 대표 격실벽이다. L1 기존 joint-wrist-hand는 왼손이므로 연결하지 않는다.

## 출처와 검증

저작권: BodyParts3D, © DBCLS, CC BY 4.0; 근사 구조: room821 phedy-materials / ladder-hand / CC BY 4.0. 원문 문장이나 그림은 복제하지 않았으며 수치와 구조 관계만 참고했다. 참고 자료마다 sources의 evidence 범위를 구분한다.

- bp3d: [BodyParts3D 4.0, DBCLS: FJ2810 / FMA7163 and skeleton landmarks](https://lifesciencedb.jp/bp3d/). supplied local OBJ and existing skeleton GLB; load: (x,z,-y)/1000
- brief: [BRIEF.md project dimensions](BRIEF.md). required lumen diameter 5–8 um and RBC targets; other unsourced choices explicitly marked illustrative
- glomus: [Arteriovenous Anastomosis in Human Hand Digital Skin (2021)](https://www.jstage.jst.go.jp/article/tdcpublication/62/2/62_2020-0036/_pdf). clusters 0.3–0.6 mm; 0.5–1.5 mm below basal layer; channels 10–30 um
- nail: [Wollina et al. 2001. Calculation of nail plate and nail matrix parameters by 20 MHz ultrasound](https://pubmed.ncbi.nlm.nih.gov/11301643/). control means 0.397–0.481 mm across digits; not an index-specific 0.5 mm measurement
- nail_ultrasound: [Nail unit ultrasound: a complete guide of the nail diseases (2017)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5573700/). plate 0.3–0.65 mm; matrix length 1–5.3 mm, mean 3.4 mm
- skin_oct: [Adams et al. Finger pad friction and its role in grip and touch (2013), Fig 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC3565724/). finger-pad OCT, stratum corneum about 300 um; fingerprint ridge dimensions in Fig 1

validation.json에 저장 전·GLB 재읽기 후의 watertight/winding/비매니폴드·퇴화면 검사가 있다. body-skin의 개별 열린 패치는 의도된 표면 구분이며 전체 조립의 닫힘을 별도 검사한다. winding 일관성은 자가교차 없음이나 임상 형태 적합성의 증명이 아니다.
