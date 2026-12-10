# chem-viewer v1

외부 라이브러리·CDN 없이 동작하는 ES 모듈 SVG 부품이다. PubChem 원자·결합 JSON으로 깊이 정렬 공·막대를 그리고, 결정은 실제 격자 벡터와 분율좌표로 전개한다. 기존 parts의 `mount(element, options)` 형태와 ES 모듈 호출 방식을 따른다. 기존 GLB molecule-viewer와 나란히 사용할 수 있으며 원본 부품은 수정하지 않는다.

```js
import {mount, buildCrystalScene, fractionalToCartesian} from './index.js';
import molecules from '../../../out-data/chem-molecules/v1/data.js';
const water = molecules.molecules.find(m => m.pubchem_cid === 962);
const view = mount(document.getElementById('view'), {
  data: water,
  representation: 'ballstick', // 또는 spacefill
  hydrogens: true,
  onPickAtom(atom) { console.log(atom.id, atom.element, atom.x, atom.y, atom.z); }
});
view.setRepresentation('spacefill');
view.setHydrogens(false);
view.setHighlightAtomIds([1]); // 1기반 SDF 번호
view.reset();
// view.setData(crystal, {repeat: 3}); view.setRepeat(5);
// view.getState(); view.exportSVG(); view.dispose();
```

호스트 컨테이너에 높이를 설정한다(예: `height: 480px`). `setData`는 몰 좌표, 결정 행, 원소 행을 받는다. 분류를 보여 줄 때는 `exemplar_molecule_id`의 분자와 SMARTS 원자 번호를 전달한다. 원소는 한 개의 상징 공이며 Å 눈금을 표시하지 않는다.

- 좌표 단위는 Å. nm GLB와 조합할 때 ×0.1.
- 3D 분자는 주축을 맞춘 초기 시점으로 보여 준다. 원본 xyz는 바꾸지 않고 시점만 회전한다.
- 드래그·방향키 회전, 휠·+/− 확대, Home/0 초기화. 원자를 클릭하거나 Enter로 선택하면 onPickAtom을 호출한다.
- `setRepeat`는 1~5 정수만 허용한다. 기본 셀의 반열린 좌표를 그대로 번역하므로 경계 중복이 없다. 화면의 셀 모서리에는 원자가 생략되어 있을 수 있다.
- `getState().atomCount`는 표시 가능한 자리 수, `effectiveAtomCount`는 점유율 가중 수다. H 숨김 설정은 자료의 원자 수를 바꾸지 않는다.
- 3D 없는 항목은 원본 2D 도식을 표시하고 `dimension=2` 및 화면 배지를 유지한다. 3D로 가장하지 않으며 2D 도식에는 물리적 길이 눈금을 표시하지 않는다.
- 공의 반지름과 색은 구별을 위한 표시값이다. spacefill도 정량적인 반데르발스 표면이 아니다.
- 결정 선은 셀 경계다. 금속 결합·이온 결합·수소결합을 추측하여 막대로 연결하지 않는다. 분자 결합 차수는 SDF의 단일·이중·삼중을 보존한다.
- 2D SVG 투영과 깊이 정렬을 사용한다. 교차하는 두 긴 막대의 정확한 3D 가림, 전자 궤도, 분자 동역학·에너지 최적화는 제공하지 않는다.
- `dispose()`는 이벤트·예약 프레임·SVG를 제거한다. 한 호스트에는 인스턴스 하나를 두고 교체할 때 dispose한다.

실행: 저장소 루트에서 `python3 -m http.server 8765 --bind 127.0.0.1`, 브라우저에서 `/out-parts/chem-viewer/v1/demo.html`. 파일을 직접 더블클릭하면 브라우저의 ES 모듈 정책 때문에 읽지 못할 수 있다. 단계·선택 항목은 URL hash에 보존된다. 데이터 파일과 이 부품만으로 네트워크 없이 실행할 수 있다(HTTP 제공은 필요).


## 2차 검토 반영

분자 화면은 `primary_group_ids`의 한국어 이름과 분류 버튼, ‘위 단계 · 원소 구성’의 모든 조성 원소, ‘아래 단계 · 이 분자가 있는 결정’의 모든 결정 링크를 각각 보여 준다. 결정이 없으면 명시적인 빈 상태를 표시한다. 분자의 단계 연결에는 개수 제한을 적용하지 않는다. 링크를 누르면 해당 단계·ID가 URL에 반영된다.

RDKit 생성 배좌는 ‘3D · SMILES 생성’ 배지·설명·SVG 출처 문구로 PubChem과 구별한다. 기존 PDB 거대분자·복합체 16개는 데모 하단 펼침 목록에서 원래 ID·GLB 경로·PDB 출처로 찾는다. GLB 렌더링은 기존 molecule-viewer에서 해당 재료를 사용한다.
