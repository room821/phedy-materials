# 실험 기구 형상 18종

영점·입구·광축·단자를 가진 독립 GLB 모음. 수업 화면·색칠 정책·측정 순서는 포함하지 않는다. 특정 제조사 기기의 스캔이 아니다. 설계 형상과 기구 규격 예시의 차이는 각 항목의 approx_ko와 sources에서 확인한다.

## 선택해서 불러오기

science-kit의 도구 ID와 equipment의 키가 같다. 이 폴더의 index.js를 실제 배포된 URL 또는 로컬에서 import한다. 모듈은 목록만 읽고 선택한 파일 하나를 추가 import한다. 아래 코드는 외부의 Three.js GLTFLoader 인스턴스를 사용한다.

```js
const {equipment, load, level, seat, checkFit} = await import(moduleURL);
const model = async id => (await loader.parseAsync((await load(id)).buffer, '')).scene;
const meter = await model('photometer');
const cell = await model('cuvette');
cell.position.set(...seat('photometer','cuvette'));
meter.add(cell);
const entry = cell.getObjectByName('window_0');
const heightM = level('cuvette',2) / 1000;
checkFit('pipette',{aliquot:5});
```

- GLB는 m, Y축 위쪽. ports.xyz_mm과 bounds_mm은 기구 로컬 좌표 mm. seat의 반환은 m다. 몸체에 따라 배율을 따로 정규화하면 조립할 수 없다.
- parts[].key가 GLB 노드 이름이다. 각 기구 루트 안에서 조회한다. 숫자 표시창은 값을 쓸 수 있도록 비웠다. display_mm과 display 연결점을 사용한다.
- detail_center_mm과 detail_width_mm이 있으면 세부 관찰용 카메라에 사용한다. 대물 마이크로미터는 +Z에서 정면으로 본다.
- level(id,mL)은 플라스크·피펫의 내부 단면 부피와 큐벳의 바닥 두께를 반영한 액면 Y값이다. 액체 메시, 메니스커스, 굴절 및 교정 오차는 포함되지 않는다. 마개는 stopper와 ribs를 함께 움직인다.
- checkFit은 inputs에 포함된 고정 치수만 검사한다. 5 mL 피펫, 50 mL 플라스크, 1 cm 큐벳, 300 Ω 저항기, 40배 대물렌즈, 0.204 m 진자, 1 cm 흡수판과 다른 조건을 같은 외형으로 표시하지 않는다. 다른 값에는 별도 형상 또는 치수 재계산이 필요하다.
- 분광광도계 원점 기준 셀 바닥은 (71,51,10) mm, 광축 높이는 66 mm다. 광축이 액면보다 높은 조건에는 용액 측정값을 표시하지 않는다. 물리적으로 확인한 결합은 이 기구 쌍뿐이다.
- layer는 경로 계산용 균질 영역이다. slab은 물성값을 넣기 전의 측정용 판이다. 전자 기기의 내부 회로·광학계, 실제 센서 응답, 교정 자료는 포함하지 않는다.
- 생성 스크립트는 scripts/equipment/build.py에 있다. NumPy·SciPy·trimesh 4.12.2를 사용했다. 생성한 바이트의 해시는 catalog.json에 기록한다.
