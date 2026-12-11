# phys-viewer v1

단위 환산·단위식 차원 검사, 네 축의 로그 크기 사다리와 짝지은 삽화, 현상 검색→기존 시뮬 실행, 상수·입자 표를 제공하는 ES 모듈이다. 외부 JS 라이브러리·글꼴·CDN이 필요 없다. Shadow DOM을 사용하며 기존 시뮬은 별도의 중첩 Shadow DOM에서 실행해 스타일이 섞이지 않는다.

```js
import {mount, convert, checkDimensions} from './index.js';
import q from '../../../data/phys-quantities/v1/data.js';
const view = mount(document.getElementById('viewer'), {syncHash:true});
await view.ready;
view.set({tab:'scales', axis:'length', selectedId:'phys-scale:length:hydrogen'});
console.log(view.getState());
console.log(convert(32,'DEG_F','K',{units:q.units})); // 273.15
console.log(convert(18,'DEG_F','K',{units:q.units,difference:true})); // 10
console.log(checkDimensions('N','kg*m/s^2',q.units).compatible); // true
view.destroy();
```

`mount()`는 `{ready,set,getState,destroy}`를 반환한다. 준비 실패는 화면에 오류를 보여주고 ready를 reject하므로 호출자가 처리한다. `destroy()`는 열어 둔 시뮬의 destroy/dispose도 호출하고 예약된 비동기 로딩 결과가 UI를 되살리지 않게 한다. 한 호스트에는 인스턴스 하나만 만든다.

옵션의 `tab`은 units/scales/phenomena/constants/particles, `axis`는 length/mass/time/energy다. `selectedId`는 사다리 항목 ID다. `syncHash=true`면 탭·축·사다리 선택이 URL에 저장되며 새로고침 후 복원된다. 검색어·입력값·실험 기록은 영구 저장하지 않는다. `onNavigate(state)`로 선택 변화를 받는다. 키보드로 탭을 이동할 때 좌우/Home/End 키를 지원하며 모든 입력에 이름을 제공한다.

기본 자료 경로는 저장소 자리 기준 `../../../data/<id>/v1/data.js`다. 작업 폴더의 demo는 `dataBase:'../../../out-data/'`를 넘긴다. `dataBase`는 index.js URL을 기준으로 해석되는 묶음 루트다. 끝에 `/`를 붙인다. 이미 읽은 자료는 `data: {'phys-quantities': q, ...나머지 4묶음}`으로 전달할 수 있다.

`materialBase`는 기존 재료의 `parts/...` 경로를 해석할 저장소 루트 URL이고 기본값은 저장소 루트다. 시뮬 모듈의 mount와 ready가 끝난 뒤 성공으로 표시한다. 실패하면 안내와 재실행 가능한 버튼을 유지한다. lab-bench는 실험대 안내 후 단진자 예제를 연다. 현재 12개 연결 중 11개 실행 부품+1개 공통 틀이다. 연결된 모형이 해당 법칙의 모든 물리 변수를 계산한다는 뜻은 아니다.

단위식은 단위 기호·QUDT 접미사, `* / ^ ( )`, 정수 지수를 지원한다. 예: `kg*m/s^2`, `V*A`, `J/(N*m)`. 암시적 곱셈, 수치 계수(1 제외), 수학 함수, 물리량 기호로 쓴 방정식은 지원하지 않는다. 차원만 비교하므로 값의 환산이나 법칙의 진위를 검증하지 않는다. 섭씨·화씨는 단독 차원 검사만 허용하고 복합식에서는 K로 바꾼다. parseDimension·formatDimension도 export한다. 유한한 number만 환산하고 차원이 다르면 오류를 던진다.

사다리 슬라이더는 **항목 순서**, 아래 눈금은 log10 SI 값이다. 길이 22단은 `scale-plates.js`가 같은 ID의 도식·사실 칸을 만든다. 관측·계산·좌표·분할·해부 모형을 구별하며 15단의 빈 사실 칸은 명시한다. 이미지·SVG를 누르면 원본 크기로 열린다. 수소에는 1p·1e 도식과 직접 계산한 1s 확률 밀도, 지구와 태양에는 NASA 관측 자료, 물·세포·사람에는 기존 재료 기반 자료를 제공한다. 모든 길이 선택에서 이웃 단을 값의 비율대로 겹쳐 비교하고, 작은 길이가 1픽셀 미만이면 점선 위치 안내라고 적는다. 560px 이하는 두 칸을 위아래로 배치한다. 숫자 출처·대표값 여부·타 기준판 링크 상태를 표시한다. 모바일에서는 대상 그림이 목록 위로 이동하며 상수·입자 표는 가로로 스크롤할 수 있다.

실행:

```sh
python3 scripts/serve.py --port 8766
# http://127.0.0.1:8766/out-parts/phys-viewer/v1/demo.html
```

단순 HTTP 서버도 새 데이터와 뷰어는 제공하지만 기존 시뮬까지 실행하려면 scripts/serve.py의 가상 /parts·/data 경로나 저장소의 실제 배치가 필요하다. file:// 직접 열기는 ES 모듈 보안 정책 때문에 지원하지 않는다. 납품 배치는 out-data→data, out-parts→parts로 옮기면 된다. 저장소 자체·index.json·기존 자료를 이 작업에서 수정하지 않았다.

6차 검수에서 실제 Chromium으로 사다리 82칸과 390×844 모바일 길이 22칸을 확인했다. 그림 43개를 모두 디코딩했고 공용 세포 모듈의 로딩·다운로드 해시를 검증했다. 전후 비교와 검수 로그는 개발 납품물에 별도 보존하며 npm에 포함하지 않는다. 기존 환산·차원 검사와 DOM 회귀도 통과했다. 전체 기존 시뮬의 개별 물리 정확도를 새로 검증한 것은 아니다.


화면 삽화는 `phys-scales/v1/assets/` 바로 아래 43개 파일만 사용한다. `dataBase`는 이 그림 경로의 루트를 바꾼다. 패키지에는 검수 폴더·원본 GLB·계산 중간 파일을 포함하지 않는다. 원자료의 출처 URL·SHA-256은 `data.source_artifacts`와 각 그림의 `*_source`에 보존한다. 원본 메시 렌더는 개발 때 model-viewer v7을 사용하며 화면 표시에는 WebGL/CDN이 필요 없다.

08의 ‘세포 3D 원자료’를 열면 같은 패키지의 공용 모델을 내려받을 수 있다. `loadCellModel(id)`는 `index.js`와 `scale-plates.js`에서 export하며 `{buffer: ArrayBuffer, meta}`를 반환한다. `import.meta.url` 기준 `../../../models/cell-animal-diagram/v1/cell-animal-diagram-3d.glb.js` 또는 `../../../models/cell-jurkat-real/v1/cell-jurkat-real-3d.glb.js`와 같은 폴더 `meta.js`를 import하고, default base64를 GLB 바이트로 복원한다. `dataBase`는 공용 모델 경로에 영향을 주지 않는다. 그림은 기존 검수 렌더를 유지하며 모델은 생물 5차 패키징판이다. `render_model_sha256`과 `model_sha256`으로 두 버전의 출처를 구별한다.
