# 결정 단위세포 20종

NaCl, CsCl, 다이아몬드, 흑연, 얼음 Ih, ZnS(섬아연석), CaF2(형석), Cu·Al·Ag·Au·Ni·Pb fcc, Fe·W bcc, Si·Ge 다이아몬드형, Mg·Zn·Ti hcp를 제공한다.

`id`는 조성·상·프로토타입을 구분한 지역 ID다. `external_ids`는 AFLOW 구조 프로토타입, 국제 공간군 번호, 공식 원자번호 및 있는 경우 PubChem CID다. **프로토타입 번호는 특정 시료의 COD/ICSD 측정 레코드가 아니다.** 확인하지 않은 COD 번호를 만들지 않았다.

```js
import data from './data.js';
import {mount} from '../../../out-parts/chem-viewer/v1/index.js';
const nacl = data.crystals.find(c => c.id === 'crystal:NaCl-rocksalt');
const viewer = mount(document.querySelector('#view'), {data: nacl, repeat: 3});
viewer.setRepeat(2); // 2 × 2 × 2
```

`cell`은 관용 세포이며 길이는 Å, 각도는 도이다. `lattice_vectors_angstrom`은 a,b,c **행 벡터**다. 분율좌표 f를 직교좌표로 바꾸는 식은 `r[j]=sum_i f[i]*vectors[i][j]`다. 육방정의 γ=120°를 90°로 바꿔 그리지 않는다.

`sites`는 대칭을 이미 전개한 기저 전체다. 추가로 공간군 대칭을 다시 적용하면 중복된다. `[0,1)`의 반열린 세포라 경계 원자는 한 번만 들어간다. 반복은 i,j,k=0…n−1에 대해 `r=A·(f+[i,j,k])`이며 기본 n=3, 뷰어는 1~5를 지원한다. 격자 전체 좌표를 자료 안에 복제 저장하지 않는다.

NaCl은 Cl 4a/Na 4b인 fcc 브라베 격자, CsCl은 서로 다른 두 이온을 기저로 갖는 **단순 입방 브라베 격자**다. CsCl을 bcc 금속과 동일한 브라베 격자로 설명하지 않는다. 흑연은 AB 적층 벌집 구조이며 hcp 금속의 두 원자 기저와 다르다. 다이아몬드형은 원점 설정이 다른 표와 1/8 평행이동으로 같을 수 있다.

얼음 Ih는 P63/mmc 평균구조다. O 4자리(점유율 1), H 16자리(점유율 0.5)가 있으므로 실효 원자 수는 12, 조성은 H8O4다. 16개 H 자리를 동시에 점유한 단일 원자 배열이나 하나의 정해진 물 분자 배향으로 해석하지 않는다. 뷰어의 옅은 H는 부분 점유 자리다. 국소 물 분자 배향·양성자 무질서 샘플러·수소결합을 계산하지 않는다.

각 행의 `field_sources`, `conditions`, `notes_ko`를 먼저 읽는다. 격자상수는 출처가 명시된 교과 대표값이며 서로 다른 온도·압력 자료가 섞일 수 있다. 미확인 온도·압력은 null이다. WebElements의 Ge 공간군 표기 불일치는 그대로 전파하지 않고 AFLOW 다이아몬드형 공간군 227로 교정했다. 정밀 회절·열역학 계산에는 원 논문 시료 조건을 사용한다.

원소·조성 비교에는 chem-elements, 동일 화학종 연결에는 chem-molecules, 반복 격자 참조에는 chem-ladder를 같이 읽는다. 원자료의 설명문·그림 대신 수치 사실과 독립적인 대칭 전개를 사용했다.
