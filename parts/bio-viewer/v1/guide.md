# bio-viewer v1 · 패키지 배치

11개 생물 조직 단계, 세포 60종, 소기관 38개, 대표 생물 168종을 연결하는 ES 모듈입니다. 세포 비교는 4차의 실측 모양 정리판과 Jurkat 실측 ¼ 절단을 나란히 보여 줍니다. 아래의 가까이 보기에서 닫힌 외곽과 소기관 확대판도 엽니다.

```js
import {mount} from './parts/bio-viewer/v1/index.js';
const view = mount(document.querySelector('#app'));
await view.ready;
view.selectOrganelle('GO:0005739');
view.selectOrganelle(null);
await view.showModel('organelle-mitochondrion-real-3d');
await view.navigate('bio-level:organism');
view.destroy();
```

배치는 `parts/bio-viewer/v1/`, `data/bio-*/v1/data.js`, `models/<ID에서 -3d 제거>/v1/<원 GLB 이름>.glb.js`, 같은 폴더의 `meta.js`입니다. 기본 `modelBase`는 index.js의 `import.meta.url` 기준 `../../../models/`입니다. `options.modelBase`는 같은 폴더 규칙의 모델 루트를 받습니다.

GLB 모듈은 base64 문자열, meta 모듈은 객체를 default export합니다. 동적 import → base64 → ArrayBuffer → GLTFLoader.parse 순서로 읽습니다. 정수 위치는 노드 변환을 구운 float32 위치로 풀고 노멀을 다시 계산합니다. Draco 디코더는 사용하지 않습니다. 원 GLB와 base64 모듈 모두 개별 6MB 미만입니다. preview.glb.js는 실측 파생 SVG fallback이며 측정용이 아닙니다.

`demo-local.html`은 동봉 Three.js 0.160.0을 사용합니다. `demo.html`은 CDN을 사용하며 공용 model-viewer/v7과 같은 +esm Three.js·GLTFLoader·OrbitControls URL을 사용해 모듈을 공유합니다. 로컬 데모 import map도 v7의 정확한 CDN URL을 같은 vendor 파일로 연결할 수 있게 구성했습니다. Three.js MIT 고지를 유지합니다.

출처는 로드한 각 meta.credit와 라이선스를 화면 하단에 표시합니다. 외부 원문 GO·NCBI와 수치 출처는 그대로 연결합니다. 가까이 보기는 부품 내부에서 제공하므로 별도 검수 페이지가 필요하지 않습니다.

`options.level`, `options.hash=false`, `options.data={levels,organelles,cells,taxa}`, `onNavigate`, `onSelect`, `onError`를 지원합니다. `ready`, `navigate`, `setCellType('animal')`, `selectOrganelle`, `showModel`, `getState`, `destroy`가 공개 API입니다. 상태는 URL hash에 보존합니다. 이름 선택은 GO ID를 받으며 meta.parts[].nodes와 extras.organelle_id로 연결합니다. v7을 직접 쓸 때는 부위 한국어 이름으로 선택합니다.

드래그·휠, 방향키·+/−·Home, 이름 버튼, 선택 상태와 aria-live 설명을 제공합니다. 650px 이하에서는 비교 모형을 세로로 배치합니다. 기본 선택은 두 세포 비교에 적용되고, 가까이 보기에서는 구조를 직접 눌러 강조할 수 있습니다.

식물·세균·중심체 확대는 4차와 같이 제외합니다. 조면·활면 소포체는 분리하지 않습니다. 외곽에는 PM/ECS에서 추정·보간한 구간이 있고, 핵막 개구는 원 ne에서 실측 np 주석 영역을 차집합으로 연 파생 표면입니다. 채널 직경의 직접 측정값이 아닙니다. 표시색과 정리판 배치는 학습용입니다.
