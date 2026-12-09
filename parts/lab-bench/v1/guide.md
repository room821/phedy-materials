# 공통 실험대 (lab-bench v1)

장치 그림과 손잡이 옆의 **측정** 단추로 결과를 표에 한 줄씩 추가하고 그래프에 점으로 표시한다. 선형·멱·지수 맞춤, 기울기·R², 정규분포 우연 오차, CSV 복사를 제공한다. SVG 기반 ES 모듈 하나이며 외부 라이브러리와 fetch가 없다. CSS는 `.phedy-bench` 안으로 한정된다.

## 장착

```js
import { mount } from './index.js';
const experiment = {
  title: '훅의 법칙', subtitle: '힘과 늘어난 길이',
  defaults: { extension: 0.1, stiffness: 10 },
  controls: [{ key:'extension', label:'늘어난 길이 (m)', min:0, max:0.5, step:0.01 }],
  axes: { x:'늘어난 길이 (m)', y:'힘 (N)' },
  measure: s => ({ x:s.extension, y:s.stiffness*s.extension }),
  draw(svg, state) { /* SVG 요소를 svg에 추가. 문서는 svg.ownerDocument 사용 */ },
  seriesKey: s => String(s.stiffness),
};
const sim = mount(el, { experiment, noise: false });
sim.set({ extension: 0.2 });
sim.measure();
sim.destroy();
```

| mount 옵션 | 기본값 | 뜻 |
|---|---|---|
| experiment | 필수 | `draw(svg,state), controls, measure(state) → {x,y}, axes`를 가진 설명 객체 |
| noise | true | y에 정규 우연 오차 적용 |
| noiseLevel | 0.01 | 상대 표준편차, 0~1. σ = \|이론 y\| × noiseLevel |
| random | Math.random | [0,1) 난수 함수. 재현 가능한 수업·테스트용 주입 |
| fit | 'linear' | 'linear', 'power', 'exponential', 'none' |
| controls | true | 장치 손잡이와 측정 단추 표시. false이면 API의 measure() 사용 |
| 실험별 상태 | experiment.defaults | 각 실험 안내 참고 |

`set(opts)`는 위 설정과 실험 상태를 갱신하고 같은 핸들을 반환한다. 유효성 검사 실패는 예외를 던지고 상태·기록을 보존한다. `destroy()`는 해당 인스턴스의 DOM과 이벤트를 해제하며 반복 호출 가능하다. 해제 뒤 set/clear는 무동작, measure는 null이다. 상태·기록은 메모리에만 보관되고 새로고침하면 사라진다.

| 확장 API | 반환·동작 |
|---|---|
| measure() | 한 번 측정·그리기, 새 행의 사본. 무한대 등 유한 측정값이 없으면 null과 안내 |
| rows / state | 현재 기록 배열 / 상태의 사본 |
| clear() | 기록 삭제, 설정 유지 |
| csv() | 머리행과 전체 기록, CRLF, 원래 숫자 정밀도 유지 |
| element | 생성한 section DOM |

## 설명 객체 확장

- `controls`: 배열 또는 상태를 받아 배열 반환. range: `{key,label,min,max,step,format?}`. select: `{key,label,type:'select',options:[[값,이름],...],numeric?,parse?}`. 접근성 label과 키보드 조작 지원.
- `axes`: `{x,y}` 또는 상태에 따른 함수. 이름에 SI 단위 포함.
- `validate(state)`: 선택 사항. 잘못된 물리 상태에서 예외 발생.
- `seriesKey(state)`: 선택 사항. 고정 조건을 나타내는 문자열. 값이 바뀌면 기록을 초기화해 서로 다른 조건의 맞춤을 방지한다.
- `readout(state)`: 선택 사항. `[[이름,표시값],...]`의 이론값 요약.
- `columns(state)`: 선택 사항. 표·CSV 추가 열 `{key,label}` 배열. measure의 결과에서 읽는다.
- `note`: 근사·해석 안내. draw는 640×340 SVG 좌표계를 사용하며 호출마다 자식 요소가 지워진다.

## 수업 예

1. demo.html의 훅의 법칙에서 오차를 끄고 늘어난 길이 0.1, 0.2, 0.3 m를 측정한다. 선형 맞춤의 기울기는 10 N/m, R²는 1이다.
2. `noiseLevel: 0.05`로 같은 값을 반복 측정한다. CSV를 스프레드시트로 옮겨 평균·표준편차를 비교한다. 고정 난수 함수로 실습 자료를 재현할 수 있다.

## 식·출처·검증

선형 `y = a + bx`는 원래 좌표에서 최소제곱. 멱 `y = ax^b`는 ln(x), ln(y)에서, 지수 `y = a exp(bx)`는 x, ln(y)에서 최소제곱한다. R²는 세 모형 모두 원래 y 좌표에서 `1 − Σ(y−ŷ)²/Σ(y−평균 y)²`. 기울기는 선형에서 b, 멱·지수에서는 마지막 측정 x에서의 미분값이며 단위는 y축 단위/x축 단위다. 독립 정규 오차는 Box–Muller 변환으로 생성한다.

회귀 정의: [NIST/SEMATECH e-Handbook, Least Squares](https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm). 가우스 난수: Box & Muller, *A Note on the Generation of Random Normal Deviates*, Annals of Mathematical Statistics 29 (1958), 610–611. 훅의 법칙은 선형 탄성 영역만 적용한다.

`node out/lab-bench/v1/test.mjs`: 회귀 기준 자료, 정규분포 100000회, CSV 인용과 수치 범위 검증. 허용 오차는 각 테스트 이름·본문에 명시한다. 브라우저 검증은 `out/browser-tests.html`에서 실행한다.

## 근사·약점

멱·지수 맞춤은 원래 y 잔차 최소화가 아닌 **로그 선형화**이며 오차 가정이 다르다. 멱은 x,y>0, 지수는 y>0, 모든 맞춤은 서로 다른 x 두 개 이상이어야 한다. 불가능하면 추세선을 생략한다. 높은 R² 자체는 물리 모형의 타당성 증명이 아니다. 상수 y에 완전 일치하면 R²=1로 정의한다.

오차는 y에만 적용하며 x 오차·체계 오차·양자화·상관 오차를 다루지 않는다. 이론 y가 0이면 오차도 0이다. 부호·범위를 클리핑하지 않으므로 큰 상대 오차에서는 음수 측정도 가능하다. 충돌 보존량 등 추가 열은 실험의 이론값이다. CSV에는 측정값, 눈에 보이는 손잡이의 당시 설정, 숨은 고정 조건을 포함한 SI 설정 JSON을 기록한다. clipboard API를 쓸 수 없으면 선택된 textarea를 직접 복사한다. 브라우저 textarea는 줄바꿈을 LF로 표시한다.

## 열기·배포

각 demo.html은 `import { mount } from "./index.js"`를 사용하는 표준 ESM 페이지다. HTTP(S) 정적 호스팅에서 열거나, 가능하면 루트에서 `python3 -m http.server 8000` 실행 후 `http://localhost:8000/out/index.html`로 연다. 브라우저의 file:// 모듈 제한 때문에 더블클릭 시에는 루트의 **out/offline.html**을 사용한다. 이 파일은 동일 소스를 data URL 모듈로 묶어 외부 요청 없이 작동한다. 수정 뒤 `node build-offline.mjs`로 재생성한다.

실험별 폴더와 lab-bench 폴더의 상대 위치를 유지해 `out/<id>/v1`을 패키지의 `parts/<id>/v1`으로 옮기면 된다. import 관계는 `../../lab-bench/v1/index.js`다.
