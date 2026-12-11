# 넙다리뼈 몸통 · 실측 윤곽 기반 구조 도식

`model.glb`와 `meta.json`을 v7 `mount`에 함께 전달한다. 미터 단위이며 `meta.view`에 첫 시점을 저장했다.

```js
const v = await mount(el, { model: './model.glb', meta: './meta.json' });
v.hide(['골수안과 황색골수', '적색골수']);
v.focus('all', { fit: 'tight', from: [.65, .65, 1], distance: 1.15 });
```

색은 구조 구별용이다. 최초 여섯 부위 이름은 기존 meta를 유지했고 `적색골수`를 추가했다. `view`의 기본 카메라에서 상하 절개면이 모두 들어온다. 사실판의 골수공간 표식은 기본 화면에서 숨긴다.

| 부위 | 노드 | 설명 |
|---|---|---|
|넙다리뼈 몸통 치밀뼈|cortical_bone, cortical_direction_relief|동일 CT 외곽·속면에서 만든 치밀뼈, 1.1mm 문헌 영양관. 미세 방향 결은 다른 사람 µCT 관 지름 통계에 따른 22.9–116.5um 조각 표시.|
|뼈막|periosteum|실측 외곽을 따르는 두께 0.10mm 도식 막.|
|뼈속막|endosteum|실측 속면을 따르는 두께 0.01mm 도식 막.|
|골수안과 황색골수|yellow_marrow|실측 공동 윤곽 안의 생성 색상 구획. 황색/적색 골수 비율과 경계는 설명용이며 실측 아님.|
|골수안 가장자리 해면뼈 잔기둥|trabecular_transition|CT 골수공간의 몸쪽 20mm를 경계로 삼아 생성한 비주기 해면 그물. 다른 사람 넙다리뼈머리 논문 Tb.Th0.17±0.03mm 수치를 참조했으며 좌표·연결은 실측 아님. 세부 수치 sources/schematic-trabeculae.json.|
|영양동맥과 골수 가지|nutrient_artery|문헌 0.91–1.62mm 영양공 범위 중 1.1mm 구멍과 근위 방향 통과를 선택. 동맥 외경0.76mm는 공간에 맞춘 도식 설정, 이 사람의 실측값 아님. 분기 좌표·개수 생성.|
|적색골수|red_marrow|적색골수의 도식 표식. CT에서 실측한 조직 성분이 아니며 색상과 경계 모두 생성.|

## 출처와 범위

Aldieri, La Mattina, Szyszko, Baruffaldi & Viceconti (2025), HFValid collection v3, DOI 10.6092/unibo/amsacta/8431, CC BY 4.0. Modified: Pat001 ROI, classical CT thresholds, half-section, bounded surface smoothing, structure colours, QEM; femur-remake (2026). Diagram numerical micro-canal statistics: Østergaard et al. (2023), DOI 10.5281/zenodo.7743859, CC BY 4.0.

- 임상 CT 0.703×0.703×2 mm, 절편 두께 2.5 mm. 개별 잔기둥의 참 두께·뼈단위·미세 혈관·막은 이 해상도로 확정할 수 없다.
- 원본 실측 37개 단면, 중심 좌표와 원래 곡률 보존. native X 평면으로 반절개. 상하 절단면은 표시용 인공 단면.
- 해면뼈는 170 HU 이상 골수 내 신호 융선의 표면이며, 개별 잔기둥 해상도/조직학적 정답 분할로 주장하지 않는다.
- 앞 묶음의 BodyParts3D 좌표·형상과 정합되지 않는다. 이전 확대 anchor와 child_links를 재사용하지 않았다.
- 막·영양관·동맥·골수 색상 경계·뼈단위 방향 결은 생성한 교육용 도식이다. 동맥 분기 모양과 적색골수 위치는 이 표본의 실측 아님.
- 방향 결은 미세한 73um급 relief 표식이며 완전한 뼈단위 층판/시멘트선 모형이 아니다.

실측 수치로 생성한 도식(모양은 생성, 실측 아님). 주 뼈 외곽·치밀뼈 속면·72mm 길이·지름 변화는 HFValid Pat001 CT 기반; 뼈막100um(10.1111/joa.12133), 속뼈막10um(J Nucl Med 40:2115), 영양관1.1mm(문헌 범위0.91–1.62mm), 방향결22.9–116.5um(10.5281/zenodo.7743859 별도 표본). 동맥0.76mm·분기·골수 적/황 경계는 생성 설정이며 실측 아님. 해면뼈는 논문 Tb.Th0.17mm를 참고한 비주기 생성 그물이며 표본 좌표가 아니다.

원본 전체와의 정확한 좌표 정합을 주장하는 이전 zoom/child_links는 제거했다. 카탈로그와 다른 모형은 수정하지 않았다.
