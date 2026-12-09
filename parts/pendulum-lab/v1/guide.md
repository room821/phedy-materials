# 단진자 (pendulum-lab v1)

줄 길이에 따른 주기를 기록한다. 작은 진폭 근사와 큰 진폭 보정을 비교한다. x는 길이(m), y는 주기(s). 기본 추세선은 멱 맞춤이다.

```js
import { mount } from './index.js';
const sim = mount(el, { noise:false });
sim.set({ length:1.5, amplitude:Math.PI/3, correction:'on' });
sim.measure();
// 수업 자료 해제 시 sim.destroy();
```

| mount·set 옵션 | 기본값 (SI) | 범위·뜻 |
|---|---|---|
| length | 1 m | 0.01~10 m |
| amplitude | π/18 rad | 0~0.95π, 평형 위치에서 최대 각도 |
| correction | 'on' | 'on': 큰 진폭 보정, 'off': 작은 진폭 근사 |
| g | 9.80665 m/s² | 0.01~100 |

공통 옵션 `noise`, `noiseLevel`, `random`, `fit`, `controls`와 API는 [공통 안내](../../lab-bench/v1/guide.md) 참고. 물리 옵션은 모두 set으로 변경 가능하다. amplitude, correction, g 변경은 기록을 초기화하고 length 변경은 유지한다. 손잡이는 길이 0.1~3 m, 진폭 0~80°이며 API는 위 범위를 지원한다.

## 수업 예 두 가지

1. 길이를 바꾸어 멱 지수 0.5와 T²/L의 일정함 확인.

```js
sim.set({ noise:false, correction:'off', fit:'power' });
for (const length of [0.25,0.5,1,2]) {
  sim.set({ length }); sim.measure();
}
```

2. 진폭 60°에서 보정 주기의 비 비교. 조건 변경 시 기록은 초기화된다.

```js
sim.set({ length:1, amplitude:Math.PI/3, correction:'off' });
const small = sim.measure().y;
sim.set({ correction:'on' });
const large = sim.measure().y; // large/small ≈ 1.073182
```

## 식·출처·검증

작은 진폭 T₀=2π√(L/g). 큰 진폭 T=4√(L/g)K(sin(θ₀/2))=T₀/AGM(1,cos(θ₀/2)). K는 제1종 완전 타원적분, AGM은 산술기하평균이다. 이는 이상 단진자의 큰 진폭 주기를 근사 급수 없이 계산한다.

[OpenStax University Physics Vol.1 §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)의 작은 진폭 식과 운동방정식 θ″=−(g/L)sinθ가 기준이다. 예제15.3의 L=0.75000 m, g=9.8281 m/s² → T=1.7357 s를 반올림 허용 ±10⁻⁵ s로 대조한다. 큰 진폭 보정은 위 운동방정식의 에너지 적분이며 독립 RK4로 측정한 80° 주기와 ±2×10⁻⁷ s로 대조한다. 기본 g는 관용 표준 중력이다.

순수 함수 `period(opts) → 주기(s)`와 `experiment`를 export한다. `node out/pendulum-lab/v1/test.mjs`: 교과서 값·길이/중력 비례·60° 기준·독립 수치 적분·입력 경계 검증.

## 근사·약점

마찰·줄 질량·추 크기·줄 늘어남을 무시한 점질량 모형이다. 감쇠·복합 진자·구동 진동은 없다. 진폭 0은 주기의 수학적 극한이며 정지한 추의 실제 주기를 측정한다는 뜻은 아니다. 그림 길이는 가독성을 위한 도식이며 자로 재는 눈금이 아니다. 시간 애니메이션은 없고 최대 진폭의 모형과 주기를 표시한다. 오차는 y에만 적용하고 readout은 이론값이다.

## 시연

demo.html은 `import { mount } from "./index.js"`를 쓰는 HTTP(S)용 ESM 시연이다. 파일 더블클릭은 out/offline.html을 사용한다. 외부 데이터·라이브러리 요청 없음. 실험과 lab-bench를 같은 상대 구조로 배포한다.
