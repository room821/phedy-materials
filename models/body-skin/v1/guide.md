# 겹쳐 띄우기/확대 연결

겹쳐 띄우기/확대 연결: skeleton-body-3d와 중심 이동 없이 겹친다. 한 단위=1000000 um. 오른쪽 집게손가락 피부의 [-0.3047839705218648, 0.6711434264735755, 0.19125486079904938] m에서 fingertip-3d로 들어간다.

- 다음 단: fingertip-3d
- 단위: m; 한 단위 = 1000000 um.

몸 좌표는 중심 이동·자동 크기 맞춤 없이 그대로 겹친다. skeleton-body.glb, muscles-upper_limb, arteries, veins, nerves를 같은 장면에 추가하고 피부 부위를 숨겨 벗긴다. 각 GLB를 각각 가운데 정렬하면 정합이 깨진다.

원본 피부는 겉면+속면 껍질이다. 각 부위는 원본 겉면·속면과 새로 이은 얇은 절단 벽으로 구성한 닫힌 한 연결 성분이다. 절단 벽은 몸속을 채우는 마개가 아니라 원본 피부 두께 사이만 잇는다. 전체 원본 외피를 검사할 때는 내부 절단 벽을 제외한다. 같은 폴더 surface-provenance.json에 원본 면과 새 절단 벽의 구분을 기록했다. source_surface_made=false, cut_wall_made=true이며 복합 조각의 made=true는 이 새 벽을 포함한다.

## 부위 목록

|한국어|English|노드|조직 종류|근사|닫힌 고형물|
|---|---|---|---|---|---|
|왼쪽 위팔 피부|Left upper arm skin|skin_arm_L|skin|True|True|
|오른쪽 위팔 피부|Right upper arm skin|skin_arm_R|skin|True|True|
|왼쪽 손등 피부|Left dorsum of hand skin|skin_dorsum_L|skin|True|True|
|오른쪽 손등 피부|Right dorsum of hand skin|skin_dorsum_R|skin|True|True|
|얼굴 피부|Facial skin|skin_face|skin|True|True|
|왼쪽 집게손가락 피부|Left index finger skin|skin_finger_L_index|skin|True|True|
|왼쪽 새끼손가락 피부|Left little finger skin|skin_finger_L_little|skin|True|True|
|왼쪽 가운데손가락 피부|Left middle finger skin|skin_finger_L_middle|skin|True|True|
|왼쪽 반지손가락 피부|Left ring finger skin|skin_finger_L_ring|skin|True|True|
|왼쪽 엄지손가락 피부|Left thumb skin|skin_finger_L_thumb|skin|True|True|
|오른쪽 집게손가락 피부|Right index finger skin|skin_finger_R_index|skin|True|True|
|오른쪽 새끼손가락 피부|Right little finger skin|skin_finger_R_little|skin|True|True|
|오른쪽 가운데손가락 피부|Right middle finger skin|skin_finger_R_middle|skin|True|True|
|오른쪽 반지손가락 피부|Right ring finger skin|skin_finger_R_ring|skin|True|True|
|오른쪽 엄지손가락 피부|Right thumb skin|skin_finger_R_thumb|skin|True|True|
|왼쪽 발 피부|Left foot skin|skin_foot_L|skin|True|True|
|오른쪽 발 피부|Right foot skin|skin_foot_R|skin|True|True|
|왼쪽 아래팔 피부|Left forearm skin|skin_forearm_L|skin|True|True|
|오른쪽 아래팔 피부|Right forearm skin|skin_forearm_R|skin|True|True|
|머리 피부|Scalp skin|skin_head|skin|True|True|
|왼쪽 종아리 피부|Left leg skin|skin_leg_L|skin|True|True|
|오른쪽 종아리 피부|Right leg skin|skin_leg_R|skin|True|True|
|목 피부|Neck skin|skin_neck|skin|True|True|
|왼쪽 손바닥 피부|Left palm skin|skin_palm_L|skin|True|True|
|오른쪽 손바닥 피부|Right palm skin|skin_palm_R|skin|True|True|
|왼쪽 넓적다리 피부|Left thigh skin|skin_thigh_L|skin|True|True|
|오른쪽 넓적다리 피부|Right thigh skin|skin_thigh_R|skin|True|True|
|몸통 뒷면 피부|Posterior trunk skin|skin_trunk_back|skin|True|True|
|몸통 앞면 피부|Anterior trunk skin|skin_trunk_front|skin|True|True|

## 치수 대조

|항목|만든 값|출처 기준|허용 오차·해석|
|---|---|---|---|
|전신 위아래 범위|1.7194711999999999 m|unchanged FJ2810 surface (bp3d)|surface error <0.1 um; source_mesh|

## 바꾸어 쓰기

GLB의 노드 이름으로 각 구조를 찾아 visible/material/scale을 바꾼다. `parts[].nodes`, `kind`, 한국어·영어 이름은 meta.json에 있고 GLB extras에도 있다. 색은 해부학적 정답이 아니므로 조직 종류별로 자유롭게 바꾼다. 크기를 바꾸면 meta 치수도 갱신하고 실제 크기와 교육용 확대를 구분한다. 이 폴더의 catalog-entry.json은 기존 목록에 등록할 때 사용할 준비 자료다. 공유 목록은 이번 작업에서 수정하지 않았다.

## 약점

- 전신 겉면·속면은 원본 좌표를 보존한다. 절단 벽은 새 근사이며 원본 실측 피부로 해석하지 않는다. 조각을 합칠 때 서로 맞닿는 내부 절단 벽은 전체 외피에서 제외한다.
- 손목·손허리손가락관절·손 가장자리 경계는 뼈로 계산한 매끈한 평면이다. 실제 개인의 비평면 피부 주름을 실측한 것은 아니다. 손 이외의 부위 경계는 연결성분 정리 후에도 원본 삼각형 해상도에 따른 굴곡이 있다.
- 임상 피부절·피판 영역이 아니라 교육용 벗기기 영역이다.

## 출처와 검증

저작권: BodyParts3D, © DBCLS, CC BY 4.0; 근사 구조: room821 phedy-materials / ladder-hand / CC BY 4.0. 원문 문장이나 그림은 복제하지 않았으며 수치와 구조 관계만 참고했다. 참고 자료마다 sources의 evidence 범위를 구분한다.

- bp3d: [BodyParts3D 4.0, DBCLS: FJ2810 / FMA7163 and skeleton landmarks](https://lifesciencedb.jp/bp3d/). supplied local OBJ and existing skeleton GLB; load: (x,z,-y)/1000

validation.json에 저장 전·GLB 재읽기 후의 watertight/winding/비매니폴드·퇴화면 검사가 있다. body-skin의 개별 열린 패치는 의도된 표면 구분이며 전체 조립의 닫힘을 별도 검사한다. winding 일관성은 자가교차 없음이나 임상 형태 적합성의 증명이 아니다.
