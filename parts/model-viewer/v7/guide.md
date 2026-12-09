# 3D 모형 보기 부품 v7

실측 모양과 부위 이름을 수업에 맞춰 바꿔 쓰는 본보기다. `viewer.js`는 three.js 0.160.0과 GLTFLoader·OrbitControls, `looks.js`, `../../playback/v1/clock.js`를 사용한다. 이 작업 폴더에는 playback 원본이 없으므로 옮길 때 기존 배포의 경로를 유지한다.

```js
import { mount } from '<부품 주소>/model-viewer/v7/viewer.js';
const v = await mount(el, { model: '<모형>.glb.js', meta: '<meta>.js' });
```

`.glb.js`는 base64 문자열, `meta.js`는 객체의 default export다. 기존 import 로딩을 쓴다. 몸 좌표 모형을 겹칠 때는 `model: [a, b]`, `meta: [aMeta, bMeta]`를 같은 순서로 준다. `.glb`와 JSON 주소를 주는 기존 로컬 시험 경로도 유지한다.

## 부위 질의와 기존 손잡이

`q`는 한국어·영어 이름 또는 별명(대소문자 무시), `'group:bone'` 같은 묶음, 이들의 배열, `(part) => boolean`이다. 정확히 같은 이름이 있으면 먼저 선택하고, 없으면 부분 문자열로 찾는다. 중복 선택은 한 번만 적용한다. `null`은 보통 빈 선택이다. 새 `clearColor()`와 `resetTransform()`은 인수를 생략하면 각각 전체 수업 색·변환을 해제한다.

기존 `show`, `hide`, `isolate`, `ghost(q, opacity)`, `unghost`, `highlight(q, {color, dim})`, `unhighlight`, `reset`, `focus(q, {from, distance, duration})`, `label`, `clearLabels`, `clip`, `unclip`, `setLook`, `setAO`, `pulse`, `anchor`, `flow`, `onFrame`, `clock`의 이름과 호출법은 유지한다. `reset`은 보이기·일시 강조 등을 복원하는 기존 함수다. 새 영구 변형은 `resetTransform`, 수업 색은 `clearColor`로 따로 되돌린다.

## 수업 색과 부위 변환

```js
v.setColor('심장근육층', '#cb6176', { opacity: 0.9 });
v.highlight('심장근육층', { color: '#ffd166' });
v.unhighlight('심장근육층'); // 수업 색은 유지
v.reset();                 // 수업 색은 유지
v.clearColor('심장근육층'); // 보관한 원래 재질로

v.transform('심장근육층', {
  scale: [1.2, 1, 1.1], position: [0.02, 0, 0],
  rotation: [0, Math.PI / 8, 0], about: 'center',
});
v.resetTransform('심장근육층');
```

`setColor`는 원래 재질 객체와 복원 기준을 보관하고 단색 MeshStandardMaterial을 쓴다. 꼭짓점 색·텍스처·조직 셰이더가 지정 색과 곱해지지 않는다. `opacity`는 0~1이며 생략하면 수업 색 적용 전의 기본 투명도를 쓴다. `highlight`는 발광색을 통한 일시 강조로 별개다. `setLook`을 바꾸어도 수업 색은 남고, 그 뒤 `clearColor`하면 새 look의 기본 재질로 돌아간다. `ghost` 등 기존 투명도 함수는 지금 보이는 투명도를 변경할 수 있다.

`transform`의 `scale`은 배수 하나 또는 `[x,y,z]`, `position`은 이동량, `rotation`은 라디안 XYZ 오일러 회전이다. 모두 **장면의 월드 축** 기준이다. `about`은 선택한 부위 전체의 기준 상자 중심(기본 `'center'`) 또는 장면 좌표 `[x,y,z]`/Vector3다. 적용 순서는 중심 기준 배율 → 회전 → 이동이다. 처음 호출 직전의 노드 행렬을 기준으로 계산하므로 반복 호출이 누적되지 않는다. 생략한 성분은 배율 1, 이동·회전 0으로 돌아간다. 부모와 자식을 함께 선택하면 부모에 한 번만 적용한다. 각기 따로 변형한 부모·자식은 같은 질의나 `resetTransform()`으로 함께 복원한다. 외부에서 부모를 움직인 경우 현재 부모 행렬을 기준으로 계산한다. 직접 geometry를 편집한 것은 이 함수로 복원되지 않는다.

`pulse`는 기존 수축 애니메이션용 메시 변환이다. 같은 노드에서 `pulse`와 `transform`을 동시에 구동하면 행렬을 서로 덮을 수 있으므로 하나의 방식으로 제어한다. 부위 전체를 늘리는 것은 해부학적 벽 두께를 바꾸는 일과 다르다.

## 장면 직접 만지기

| 속성·함수 | 뜻 |
|---|---|
| `v.scene` | 로딩한 모형 root들을 담은 THREE.Group. 렌더용 Scene 자체는 아니며 조명·카메라는 부모 Scene에 있다 |
| `v.three` | 뷰어와 같은 three.js 네임스페이스. 다른 판을 추가 import하지 않고 재료·도형을 만든다 |
| `v.camera` | PerspectiveCamera |
| `v.renderer` | WebGLRenderer. `domElement`는 canvas |
| `v.controls` | OrbitControls. 회전 중심은 `target` |
| `v.parts` | `{ key, name_ko, name_en, group, region, made }` 목록. geometry나 노드 참조는 포함하지 않는다 |
| `v.find(q)` | 질의에 해당하는 부위 key 문자열 배열 |
| `v.nodes(q)` | meta.parts[].nodes에 연결된 실제 Object3D 배열. 중복 제거. Group도 Mesh도 가능하며 자손 Mesh는 traverse로 찾는다 |

```js
console.table(v.parts);
console.log(v.find('심장'));
const THREE = v.three;
const meshSet = new Set();
for (const node of v.nodes('심장근육층')) {
  node.traverse((o) => { if (o.isMesh && !o.userData._cap) meshSet.add(o); });
}
for (const mesh of meshSet) {
  // 공유 geometry를 바꾸지 않도록 복제하고 원래 좌표도 보관한다.
  const original = mesh.geometry;
  const edited = original.clone();
  mesh.geometry = edited;
  const p = edited.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    // 로컬 꼭짓점 예시. 실제 수업의 영역·변형 식으로 바꾼다.
    p.setX(i, p.getX(i) * 1.1);
  }
  p.needsUpdate = true;
  edited.computeVertexNormals();
  edited.computeBoundingBox();
  edited.computeBoundingSphere();
  // 복원할 때: mesh.geometry = original; edited.dispose();
}
const marker = new THREE.Mesh(new THREE.SphereGeometry(0.004),
  new THREE.MeshBasicMaterial({ color: '#ffcc00' }));
v.scene.add(marker);
marker.position.set(0, 1, 0);
// 제거할 때 geometry·material도 dispose한다.
```

자르기 중 geometry를 교체했다면 `unclip()` 후 `clip(...)`을 다시 호출해 단면 보조 메시도 갱신한다. 직접 추가한 메시의 숨기기·재질·수명은 직접 관리한다(`v.parts`에는 자동 등록되지 않는다).

몸 좌표 묶음의 단위는 **m**, **+Y 위, +Z 몸 앞, +X 환자 왼쪽**이다. 앞에서 볼 때 화면 오른쪽이 환자의 왼쪽이다. 실제 생성 코드 `tools/anat_common.py`는 원본 `(x,y,z)`를 `(x/1000,z/1000,-y/1000)`으로 바꾸고, `tools/lungs_build.py`는 x<0을 오른쪽으로 분류한다. viewer는 가져온 좌표를 다시 회전·정규화하지 않는다. 자체 좌표 모형(심장 전용 등)과 분자(nm)는 각각 meta의 `units`·`axes`를 따른다. 위 정점 속성은 메시 **로컬 좌표**이므로 장면 좌표에서 계산하려면 `localToWorld`/`worldToLocal` 또는 `matrixWorld`와 그 역행렬을 쓴다.
