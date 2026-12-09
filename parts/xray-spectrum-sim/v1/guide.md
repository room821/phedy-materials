# X선관 스펙트럼 시뮬(xray-spectrum-sim) 쓰는 법

X선관에서 나오는 스펙트럼을 근사로 그린다. 근사라는 것을 그림 안에 적어 두었다.

- 제동복사: 크라머스 근사. 에너지 플루언스 Ψ(E) ∝ mA x Z x (kVp − E), 광자 수 N(E) = Ψ(E)/E.
- 특성 X선: 양극 원소의 K 선. 에너지는 NIST(xray-lines), K 선끼리 세기 비는 IAEA LiveChart(같은 표). 특성선 전체 세기는 (kVp/E_K − 1)^1.63 꼴(Green·Cosslett) 근사이며, 비례 상수는 텅스텐 100 kVp·알루미늄 2.5 mm 에서 특성선이 광자의 약 10 % 가 되게 맞췄다(측정으로 확인한 값 아님).
- 여과: 알루미늄 총 여과(0.5 ~ 10 mm), μ/ρ 는 NIST(photon-attenuation).
- 읽는 값: 평균 에너지(광자 수 가중), 반가층(공기 커마 기준, mm Al, μen/ρ 공기 사용), 출력(공기 커마 상대값), 특성선 몫.

0.5 keV 칸으로 계산한다. ES 모듈 하나, 외부 라이브러리 없음(SVG). 데이터는 data.js(`export default`) 를 import 로 읽는다(fetch 안 씀, 게시형 아티팩트에서도 열림). options.data 는 이미 읽은 객체나 data.js 주소, 둘 다 받는다. 상대 주소는 페이지 기준으로 푼다. 두 표를 따로 받는다: { attenuation, lines }.

## 쓰는 법

```js
import { mount } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/parts/xray-spectrum-sim/v1/index.js';
const sim = mount(el, {
  data: { attenuation: 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/photon-attenuation/v1/data.js', lines: 'https://cdn.jsdelivr.net/npm/phedy-materials@<판>/data/xray-lines/v1/data.js' },   // 생략하면 같은 패키지 안
  kVp: 80, mA: 100, filterAlMm: 2.5, anode: 'W',
});
await sim.ready;
```

| 옵션·손잡이 | 뜻 |
|---|---|
| kVp | 관전압 20 ~ 150 |
| mA | 관전류 10 ~ 500(곡선 높이만 바뀜) |
| filterAlMm | 알루미늄 총 여과 mm(막대는 0.5 ~ 10) |
| anode | 'W'(기본), 'Mo', 'Rh' |
| show | 'photons' 광자 수(기본) / 'energy' 에너지 플루언스 |
| showUnfiltered | 여과 전 제동복사 점선(기본 true) |
| fixedY | 세로축 끝 값을 고정(조절 막대의 '세로축 고정'이 지금 값으로 고정) |
| sim.pin() / sim.clearPins() | 지금 곡선을 회색 점선으로 남기기(3개까지) |
| sim.values() | { meanKeV, hvlAlMm, outputRel, charFraction, kEdgeKeV } |
| spectrum(params, tables) | 내보낸 순수 함수: { E[], raw[], brems[], total[], lines[], meanKeV, hvlAlMm, ... } |

## 수업에서 자주 보여 주는 장면

### 1. kVp 와 mA

```js
sim.set({ kVp: 80, mA: 100 }); sim.pin();
sim.set({ mA: 200 });              // 모양 같고 높이 2배
sim.set({ mA: 100, kVp: 100 });    // 최대 에너지·높이 모두 커짐, 출력 약 (100/80)² 배
```

'세로축 고정'을 켜고 바꾸면 높이 차이가 그대로 보인다.

### 2. 선질 경화(여과)

```js
sim.set({ kVp: 80, filterAlMm: 1 }); sim.pin();   // 평균 35.8 keV, HVL 1.09 mm Al
sim.set({ filterAlMm: 5 });                        // 평균 45.5 keV, HVL 3.60 mm Al, 출력은 약 1/5
```

낮은 에너지 쪽이 먼저 깎이는 모양, 평균 에너지·반가층이 커지고 출력이 주는 것을 같이 본다.

### 3. 특성선이 나오는 조건

텅스텐 K 결합에너지 69.5 keV. 65 kVp 에서는 K 선이 없고(그림에 문구가 뜸) 70 kVp 를 넘으면 Kα(59.3)·Kβ(67.2 근처) 막대가 생긴다. 특성선 에너지는 kVp 를 올려도 그대로다.

## 확인한 것

- 모양: Wikimedia Commons 'TubeSpectrum.jpg'(Rh 양극 60 kV, 공공 저작물, 가로축 파장)와 이 부품의 spectrum() 을 파장(λ = 1239.84/E pm)으로 바꿔 나란히 놓았다(renders/compare-commons-rh60.png). λmin 20.7 pm 에서 시작, 55 pm(Kβ)·61 pm(Kα) 자리의 선, 긴 파장 쪽으로 천천히 주는 연속 스펙트럼이 같다. 다른 점: 기준 그림은 λmin 바로 위에서 더 천천히 올라 40 pm 근처가 가장 높고, 이 부품은 30 pm 근처가 가장 높다. 선 높이는 칸 폭에 따라 달라 비교하지 않았다(기준 그림은 Kα 가 연속의 약 9배, 이 부품은 0.5 keV 칸에서 더 높음).
- 숫자: 텅스텐 80 kVp·Al 2.5 mm 에서 평균 41.0 keV, HVL 2.24 mm Al. 실제 관(진단용, 총 여과 2.5 mm Al)의 측정 HVL 은 보통 약 2.5~3.2 mm Al 라 이 근사가 조금 부드럽다(양극 자체 흡수를 넣지 않아 낮은 에너지가 남음). 출력 비 120/80 kVp = 2.36(제곱 법칙 2.25).
- 여과를 1 → 2.5 → 5 mm 로 늘리면 평균 35.8 → 41.0 → 45.5 keV, HVL 1.09 → 2.24 → 3.60 mm Al 로 커진다(선질 경화 방향 맞음).

## 못 보여 주는 것·약점

- 크라머스 근사다. 양극 자체 흡수(발뒤꿈치 효과 포함), 관 창·기름층, L 선, 표적 각도, 전압 파형(맥동)은 넣지 않았다. 실제 스펙트럼 계산은 TASMIP·SpekCalc 같은 모형을 쓴다.
- 특성선 전체 세기의 비례 상수는 텅스텐에 맞춘 근사다. Mo·Rh(유방촬영)는 선 에너지만 믿을 수 있고 세기(특성선 몫)는 확인하지 않았다. 유방촬영의 Mo·Rh 여과(K 끝 여과)도 없다(알루미늄만).
- 총 여과 0 mm 는 막대에서 막았다(크라머스 광자 수가 낮은 에너지에서 끝없이 커져 평균·HVL 이 뜻을 잃음).
- 출력·광자 수는 상대값이다(mGy/mAs 같은 절대값 아님).
- 화면 폭이 640px 보다 좁으면 글자가 작아진다.

## 흔한 실수

- 특성선 에너지가 kVp 를 따라 움직인다고 생각한다: 양극 원소가 정한다.
- 평균 에너지를 kVp 의 절반이라고 외운다: 여과에 따라 1/3 ~ 1/2 쯤이고, 여과를 늘리면 커진다.
- mA 를 올리면 투과력이 커진다고 생각한다: 양만 늘고 선질(모양)은 그대로다.
