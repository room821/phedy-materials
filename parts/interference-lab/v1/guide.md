# 이중 슬릿 간섭 (interference-lab v1)

슬릿 간격·파장·스크린 거리에 따른 무늬 간격과 단일 슬릿 회절 포락선을 표시한다. x는 스크린 거리(m), y는 무늬 간격(m). 세기는 중심값으로 정규화한 I/I₀다.

```js
import { mount } from './index.js';
const sim = mount(el, { noise:false });
sim.set({ slitDistance:0.0005, wavelength:500e-9,
  screenDistance:2, slitWidth:0.00005 });
sim.measure();
// 수업 자료 해제 시 sim.destroy();
```

| mount·set 옵션 | 기본값 (SI) | 범위·뜻 |
|---|---|---|
| slitDistance | 0.00025 m | 10⁻⁶~0.01, 두 슬릿 중심 간격 d |
| wavelength | 550×10⁻⁹ m | 100×10⁻⁹~3000×10⁻⁹ |
| screenDistance | 1 m | 0.01~100, 스크린 거리 L |
| slitWidth | 0.00005 m | 0~d, 각 슬릿 폭 w. 0은 점슬릿 극한, API로 설정 |

공통 옵션·API는 [공통 안내](../../lab-bench/v1/guide.md) 참고. 모든 물리 옵션을 set으로 바꿀 수 있다. slitDistance, wavelength, slitWidth 변경은 기록을 초기화하고 screenDistance 변경은 유지한다. 손잡이 범위는 d=0.0001~0.001 m, 파장=380~750×10⁻⁹ m, L=0.2~3 m이며 API는 더 넓은 범위다.

## 수업 예 두 가지

1. 스크린 거리와 무늬 간격의 비례를 확인하고 기울기 λ/d 계산.

```js
sim.set({ noise:false, fit:'linear' });
for (const screenDistance of [0.5,1,1.5,2]) {
  sim.set({screenDistance}); sim.measure();
}
```

2. 점슬릿과 유한 폭 슬릿을 비교하고 결락 차수 확인.

```js
sim.set({ slitWidth:0 }); // 회절 포락선 없음
sim.set({ slitWidth:sim.state.slitDistance/3 }); // 3차 간섭 무늬 소멸
```

## 식·출처·검증

Δy=λL/d. α=πdy/(λL), β=πwy/(λL), I/I₀=(sinβ/β)²cos²α. β=0에서 sinc=1. 점선 포락선은 sinc²β, 첫 회절 최소는 y=±λL/w다. 무늬 간격은 이상 간섭 차수 간격이며 포락선 때문에 실제 국소 최대 위치는 조금 이동할 수 있다.

[OpenStax Vol.3 §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference), [§4.3](https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction). 예제4.3의 w/d=1/3, m=1에서 I/I₀=0.684를 반올림 허용 ±0.0005로 대조한다. 기본 조건의 첫 차수 위치는 정확 sinθ 관계와 상대 차 10⁻⁵ 미만이다.

순수 함수 `spacing(opts) → 무늬 간격(m)`, `intensity(y,opts) → I/I₀`와 `experiment`를 export한다. y는 스크린 중심으로부터 거리(m). `node out/interference-lab/v1/test.mjs`: 교과서 세기·간격·비례·중앙·대칭·간섭/회절 영점·세기 범위·입력 경계 검증.

## 근사·약점

동일 세기·동일 위상 단색광, 균일 평행 조명, 프라운호퍼 원거리 회절·작은 각도 근사다. 임의 API 옵션이 자동으로 원거리 조건을 보장하지는 않는다. 일반적으로 L≫d²/λ, 관찰 |y|≪L에서 해석한다. 근거리·큰 각도·비결맞음·다색광은 계산하지 않는다. 표시 범위는 ±8Δy와 ±0.15L 중 작은 값으로 자동 조절되므로 다른 조건의 픽셀 무늬 간격이 같아 보일 수 있다. 숫자와 눈금으로 비교한다. 초록색은 정규화 세기 표시이며 실제 파장별 색 재현이 아니다. 오차는 측정 y에만 추가한다.

## 시연

demo.html은 `import { mount } from "./index.js"`를 쓰는 HTTP(S)용 ESM 시연이다. 파일 더블클릭은 out/offline.html을 사용한다. 외부 데이터·라이브러리 요청 없음. 실험과 lab-bench를 같은 상대 구조로 배포한다.
