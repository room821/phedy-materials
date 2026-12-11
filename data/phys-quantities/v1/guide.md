# phys-quantities v1 — 물리량·단위

54개 물리량, SI 기본 물리량 7개, 단위 73개. 이름으로 검색한 뒤 `http://qudt.org/vocab/quantitykind/…` 또는 `…/unit/…` IRI로 확정한다. QUDT.org 3.5.4, CC BY 4.0을 바탕으로 선별·한국어화했다. 정의 문장은 복사하지 않았고 현재 SI 정의는 BIPM을 따른다.

```js
import d from './data.js';
const velocity = d.quantities.find(q => q.id.endsWith('/Velocity'));
const electronVolt = d.units.find(u => u.id.endsWith('/EV'));
```

`dimension`은 `{L,M,T,I,Θ,N,J}` 정수 지수다. 마지막 J는 광도이고 에너지 단위 줄(J)과 구별한다. QUDT dimension vector의 L/M/T/E/H/A/I를 각각 L/M/T/I/Θ/N/J로 변환했다. 각도와 입체각은 SI에서 차원 1이다. `rank`는 스칼라·벡터·축벡터다. 관성모멘트는 지정된 고정축 성분으로 사용한다.

물리량의 `parent_ids`·`child_ids`는 **직접 작성한 교육용 의존 관계**다. 속도는 변위의 시간 변화율, 가속도는 속도의 시간 변화율이다. 수학적 부분집합이나 QUDT의 공식 상하위 분류라고 설명하지 않는다. `parent_relation_ko`를 함께 읽는다. 모든 크기에서 쓸 수 있는 개념이므로 물리량 자체에 nm 같은 크기를 부여하지 않으며 `ladder_level`로 기본/유도 단계를 구별한다.

환산은 `SI = x × multiplier + offset`, 역환산은 `(SI − offset) / multiplier`다. **원래 QUDT의 오프셋은 곱셈 전 값**이다. 내보낸 `offset`은 `qudt_offset_decimal × multiplier_decimal`로 정규화한 곱셈 후 SI 오프셋이다. 원본 십진 문자열도 보존한다. 예: 32 °F → 273.15 K. 온도차에서는 양쪽 오프셋을 모두 제외하며 18 °F 차이는 10 K 차이다. 섭씨·화씨를 곱·나눗셈 단위식에 쓰지 말고 K로 바꾼다.

`quantity_ids`는 같은 차원의 후보이며 의미가 같은 물리량이라는 뜻은 아니다. Hz/Bq, Gy/Sv, J/N·m을 차원만 보고 같은 물리량으로 취급하지 않는다. 단위 계층은 첫 번째 일관된 SI 기준 단위로의 환산 탐색이다. 특히 Bq→Hz 간선은 같은 차원을 찾는 탐색이며 붕괴와 주기 운동을 동일시하지 않는다.

비SI는 eV·keV·MeV, Å, 표준 기압, bar, Torr, 열화학 cal/kcal, 광년(율리우스년), au, pc, L, t, 분·시간·일, 각도, °C·°F 등을 포함한다. cal은 반드시 열화학 cal이다. 열량 단위의 다른 정의를 자동으로 섞지 않는다. 무작위 접두사를 무제한 생성하지 않고 표에 있는 단위만 지원한다.

숫자의 원본은 행별 `field_sources`, 필드 뜻은 `meta.json`, 고정 버전 입력과 SHA-256은 작업 루트 `sources/manifest.json`에 있다. `data.js`는 `data.json`과 같은 객체를 내보낸다. JavaScript number는 배정밀도 표시·계산용이며 십진 문자열을 자의적으로 유효숫자 보증으로 바꾸지 않는다.
