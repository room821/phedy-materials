# phys-phenomena v1 — 법칙에서 실험·시뮬로

6개 단원 → 61개 법칙·현상 → 61개 대표 실험 제안. 역학·열역학·파동·전자기·광학·현대 물리를 다룬다. 고등 물리 I·II와 대학 일반물리를 포괄하는 직접 작성한 교과 목록이며, 교육과정의 공식 성취기준 번호별 매핑이나 모든 교재의 완전한 목차는 아니다.

```js
import p from './data.js';
const law = p.laws.find(x => x.id === 'phys-law:pendulum');
const experiments = law.child_ids.map(id => p.experiments.find(e => e.id === id));
const materials = law.simulation_ids.map(id => p.existing_materials.find(m => m.id === id));
```

`phys-chapter:*`, `phys-law:*`, `phys-experiment:*`는 로컬 안정 ID다. 확인하지 못한 국제 법칙 ID는 `external_ids={}`로 두고 `external_id_status`를 명시했다. 이름이 비슷하다고 Wikidata 번호를 추정하지 않는다. `formula`는 사람이 읽는 수식이며 실행 가능한 대수 언어나 LaTeX 파서 입력이 아니다. `assumptions_ko`를 생략하고 일반 법칙처럼 확대 적용하지 않는다. `quantity_ids`·`constant_ids`는 같은 묶음의 다른 기준판에 대한 정확한 ID다.

실험은 직접 제안한 시범·탐구 활동이다. 실행한 실험이나 측정 데이터가 아니다. 원본 교재의 실험 절차·문제·이미지를 복제하지 않았다. 공식 번호가 없는 물리 사실과 자체 설명의 출처는 `editorial-physics`다.

기존 저장소 재료 17개는 ID·파일 경로만 참조한다. 5개 방사선 표와 12개 시뮬/공통 부품을 모두 연결했다. `lab-bench`는 `role=framework`이고 독립 실험이 아니다. 뷰어는 안내 후 `pendulum-lab` 예제를 열어 공통 실험대 기능을 보여준다. 나머지 11개는 실행 부품이다. 시뮬이 없는 법칙은 `simulation_status=시뮬 없음`, 빈 `simulation_ids`다.

연결의 범위를 주의한다. `inverse-square-sim`은 방사선 세기의 역제곱 모형으로 만유인력·소리 세기의 **같은 거리 의존성을 비교**하는 재료이며 중력이나 음향 자체를 시뮬하는 부품은 아니다. `interactions-sim`은 광자 상호작용 우세 영역을 보여주며 광전 정지전압이나 콤프턴 산란각의 개별 실험을 재현하지 않는다. `xray-lines`와 보어 법칙의 연결도 원자 전이와의 관련성이다.

시뮬 파일의 실제 경로는 `existing_materials[].files.module`, 기존 표는 `.files.data`다. 저장소 기준 루트에서 해석한다. 파일을 복제하거나 기존 재료의 라이선스를 이 기준판 라이선스로 바꾸지 않는다. 스크립트 `scripts/serve.py`는 작업 폴더의 새 결과물과 기존 저장소의 부품·자료를 같은 HTTP 원점으로 제공한다.
