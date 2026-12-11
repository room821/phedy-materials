# 넙다리뼈 몸통 · 사람 CT 실측 반절개

`model.glb`와 `meta.json`을 v7 `mount`에 함께 전달한다. 미터 단위이며 `meta.view`에 첫 시점을 저장했다.

```js
const v = await mount(el, { model: './model.glb', meta: './meta.json' });
v.hide(['골수안과 황색골수', '적색골수']);
v.focus('all', { fit: 'tight', from: [.65, .65, 1], distance: 1.15 });
```

색은 구조 구별용이다. 최초 여섯 부위 이름은 기존 meta를 유지했고 `적색골수`를 추가했다. `view`의 기본 카메라에서 상하 절개면이 모두 들어온다. 사실판의 골수공간 표식은 기본 화면에서 숨긴다.

| 부위 | 노드 | 설명 |
|---|---|---|
|넙다리뼈 몸통 치밀뼈|cortical_bone|실측 CT의 분할 표면.|
|뼈막|periosteal_surface|실측 겉뼈 표면 패치. 뼈막 조직의 실측 두께/분할이 아니다.|
|뼈속막|endosteal_surface|분할 골수 공간에 접한 실측 속면 표식. 속뼈막 세포층 자체는 못 구함.|
|골수안과 황색골수|medullary_space|실측 골수공간의 공간 표식. 황색/적색 성분은 CT에서 분할하지 못함.|
|골수안 가장자리 해면뼈 잔기둥|apparent_trabecular_ridges|실측 임상 CT에서 분할한 170 HU 이상 골수 내 신호 융선. 부분체적 영향이 크며 개별 잔기둥의 참 두께는 알 수 없음.|
|영양동맥과 골수 가지|없음|모양 없음(못 구함): 원본 CT에서 영양관·영양동맥을 확정할 수 없음. 같은 이름 유지, 빈 노드. 문헌 기반 형상은 도식판에만 있음.|
|적색골수|없음|모양 없음(못 구함): CT에서 적색골수 조직을 별도로 확정하지 못함.|

## 출처와 범위

Aldieri, La Mattina, Szyszko, Baruffaldi & Viceconti (2025), HFValid collection v3, DOI 10.6092/unibo/amsacta/8431, CC BY 4.0. Modified: Pat001 ROI, classical CT thresholds, half-section, bounded surface smoothing, structure colours, QEM; femur-remake (2026).

- 임상 CT 0.703×0.703×2 mm, 절편 두께 2.5 mm. 개별 잔기둥의 참 두께·뼈단위·미세 혈관·막은 이 해상도로 확정할 수 없다.
- 원본 실측 37개 단면, 중심 좌표와 원래 곡률 보존. native X 평면으로 반절개. 상하 절단면은 표시용 인공 단면.
- 해면뼈는 170 HU 이상 골수 내 신호 융선의 표면이며, 개별 잔기둥 해상도/조직학적 정답 분할로 주장하지 않는다.
- 앞 묶음의 BodyParts3D 좌표·형상과 정합되지 않는다. 이전 확대 anchor와 child_links를 재사용하지 않았다.
- 영양관/동맥 분할 못 구함. 뼈막과 속뼈막은 해당 뼈 표면만 표시. 미세한 구멍이 영양관이라는 해부학 판정은 하지 않음.

원본 전체와의 정확한 좌표 정합을 주장하는 이전 zoom/child_links는 제거했다. 카탈로그와 다른 모형은 수정하지 않았다.
