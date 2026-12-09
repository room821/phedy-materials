# 원자 모형의 변천

톰슨의 건포도 푸딩 → 러더퍼드 산란 → 보어 수소 원자 → 충돌에 의한 여기·전리 비교를 한 부품에서 단계별로 표시한다. 그림과 수치 패널이 넓은 화면에서 나란히, 360px 화면에서 세로로 배치된다. 손잡이는 단계에 따라 1–3개다.

```js
import { mount } from './index.js';
const sim = mount(document.querySelector('#sim'), { stage: 'bohr' });
sim.set({ upperN: 4, direction: 'absorption' });
// 수업 자료 제거 시
sim.destroy();
```

## mount 옵션과 set

`set(opts)`는 아래 모든 옵션을 부분 변경하고 같은 핸들을 반환한다. `state`는 현재 옵션의 복사본이다. 잘못된 값은 DOM을 변경하기 전에 예외로 거절한다. `destroy()`는 여러 번 호출해도 안전하고 자기 인스턴스만 제거한다. 제거 후 `set()`은 아무 동작도 하지 않는다.

| 옵션 | 기본값 | 허용값·단위 |
|---|---|---|
| stage | `thomson` | `thomson`, `rutherford`, `bohr`, `ionization` |
| upperN | 3 | 정수 2–6, 반드시 lowerN보다 큼 |
| lowerN | 2 | 정수 1–5, API로 변경 |
| direction | `emission` | `emission` 방출, `absorption` 흡수 |
| incidentEV | 10.2 | 0–20 eV, 충돌 전자의 운동에너지 |
| controls | true | 손잡이 표시 여부 |
| animate | true | 궤도·산란 입자·전이 점의 움직임 |

## 수업 예 두 가지

1. `sim.set({stage:'rutherford'})`에서 입사 방향으로 대부분 통과하는 경로와 드문 후방 산란을 비교한다. 오른쪽 구간 수는 입체각을 적분한 값이며, 그림의 보라색 큰 각 경로는 알아보기 위한 강조다. 90° 이상은 수용각 1° 이상 사건 중 약 0.0076 %다.
2. `sim.set({stage:'bohr',upperN:3,lowerN:2,direction:'emission'})`으로 발머 Hα 공기 파장 약 656.3 nm를 확인한다. `upperN:4`, `upperN:5`로 486.1, 434.0 nm와 비교한다. 이어 `stage:'ionization',incidentEV:10.2`와 `incidentEV:14`로 결합 유지와 전자 탈출을 비교한다.

## 식과 출처

- 수소 에너지 `Eₙ = −13.5984346/n² eV`, 각운동량 `L=nℏ=nh/2π`. 수소의 환산질량을 반영한 결합 에너지. [NIST Atomic Spectra Database](https://physics.nist.gov/asd), [NIST CODATA 상수](https://physics.nist.gov/cuu/Constants/). 미세구조는 생략한다.
- `ΔE = E상위 − E하위`, `λ진공 = hc/ΔE`, `hc=1239.841984 eV·nm`. 표준 공기 굴절률의 대표값 1.000277로 나눈 공기 파장을 함께 표시한다. 이 굴절률은 전 파장에서 정밀한 공기 분산식이 아니다.
- 러더퍼드 `dσ/dΩ ∝ sin⁻⁴(θ/2)`. 구간 입자 수는 `∫sinθ sin⁻⁴(θ/2)dθ = −2cot²(θ/2)`에 비례한다. [러더퍼드 원 논문, Philosophical Magazine 21 (1911)](https://doi.org/10.1080/14786440508637080). 각도 구간 수에 단순히 중심각의 `sin⁻⁴`을 사용하지 않는다.
- 여기: 바닥상태에서 n=2의 에너지 차이 10.198826 eV. 전리: 13.598435 eV. 이 패널은 **충돌 전자**의 에너지 전달 가능성을 다루며, 임의 에너지의 광자가 준위 차이와 무관하게 흡수된다는 뜻이 아니다.

`bohrEnergy(n)`, `angularMomentum(n)`, `photonTransition(upper,lower)`, `rutherfordDifferential(thetaDeg)`, `rutherfordBins(edges,total)`, `collisionOutcome(incidentEV)` 순수 함수를 내보낸다. 네트워크 요청 없이 `node test.mjs`로 검증한다. 발머 공기 파장 허용오차 ±0.15 nm, 진공 ±0.02 nm, 준위 ±0.002 eV.

## 근사·약점과 눈으로 볼 곳

- 보어 궤도는 역사적 도식이다. 현대 원자 궤도함수·확률분포가 아니다. n≥3의 궤도 반지름을 세 번째 원으로 압축한다. 에너지 준위 위치와 숫자는 실제 식을 따른다.
- 러더퍼드는 1–180°의 조건부 분포다. θ→0에서 발산하므로 임의로 전체 입사 입자 중 비율로 해석하면 안 된다. 금박 두께·입사 에너지·원자번호에 따른 절대 단면적과 전체 투과율은 계산하지 않는다.
- 충돌에서 가능한 가장 높은 결합 준위만 예시한다. 실제 전이 확률·산란과 이차 전자에 대한 에너지 분배는 계산하지 않는다. 전리 후 여분 에너지는 결합 에너지를 뺀 값이다.
- `demo.html`은 빌드 없이 로컬 HTTP 서버에서 연다. `file://`에서는 브라우저가 ES 모듈을 차단할 수 있다. 이 폴더 최상위에서 `python3 -m http.server 8765 --bind 127.0.0.1` 후 해당 시연 주소로 이동한다.
- 사람 확인: 네 단계 전환, 보어 흡수·방출 방향, n=6의 준위 이름표, 360px에서 범례·컨트롤 줄바꿈.
