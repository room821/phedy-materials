// phedy 재료 부품: 재생 시계 (playback v1, 2026-12-04)
// 도식과 3D가 같이 읽는 시간 t(0~1, 한 주기)를 돌린다. 막히는 순간만 느리게 보여 주되
// 속도는 서서히 바뀐다(툭 브레이크 밟듯 끊기지 않게). three.js 가 필요 없어서 3D가 실패해도 쓴다.
//
// 쓰는 법:
//   import { clock } from 'https://cdn.jsdelivr.net/npm/phedy-materials@<버전>/parts/playback/v1/clock.js';
//   const clk = clock({
//     periodMs: 4000,                                  // 느린 구간 빼고 한 주기 4초
//     slow: [{ from: 0.13, to: 0.19, rate: 0.25 }],    // 이 구간은 1/4 빠르기(앞뒤로 서서히)
//     onTime: (t) => setTime(t),                       // 도식 그리기 + cyc.set(t) 를 여기서 한 번에
//   });
//   playBtn.onclick = () => { clk.toggle(); playBtn.textContent = clk.playing ? '멈춤' : '재생'; };
//   slider.oninput = () => clk.seek(slider.value / 1000);   // 손으로 옮기면 그 자리로(재생 중이면 거기서 이어서)
//   clk.onTime((t) => { slider.value = Math.round(t * 1000); });
// 손잡이: play() pause() toggle() seek(t) onTime(fn)→끊기 setPeriod(ms) setSlow(slow) rateAt(t) t playing
//   ramp: 느려지기 시작해 다 느려질 때까지의 폭(주기 비율, 기본 0.04). 0 이면 툭 바뀐다(쓰지 말 것)
//   loop: false 면 한 주기 끝에서 멈춘다

const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const wrap = (t) => ((t % 1) + 1) % 1;

// 구간 [from, to] 안이면 1, 앞뒤 ramp 폭에서 서서히 0 으로(한 주기를 넘어 이어지는 경우도 계산)
function weight(t, from, to, ramp) {
  let best = 0;
  for (const k of [-1, 0, 1]) {
    const a = from + k, b = to + k;
    let w;
    if (t >= a && t <= b) w = 1;
    else if (ramp > 0 && t < a) w = smooth(1 - (a - t) / ramp);
    else if (ramp > 0 && t > b) w = smooth(1 - (t - b) / ramp);
    else w = 0;
    if (w > best) best = w;
  }
  return best;
}

export function rateAt(t, slow = [], ramp = 0.04) {
  let r = 1;
  for (const s of slow) {
    const rate = Math.max(0.02, Math.min(1, s.rate ?? 0.25));
    const w = weight(wrap(t), s.from, s.to, ramp);
    r = Math.min(r, 1 - (1 - rate) * w);
  }
  return r;
}

export function clock({ periodMs = 4000, slow = [], ramp = 0.04, loop = true, onTime = null, start = 0 } = {}) {
  const fns = new Set();
  if (onTime) fns.add(onTime);
  let t = wrap(start), playing = false, last = 0, raf = 0;
  const emit = () => { for (const fn of fns) { try { fn(t); } catch (e) { console.error(e); } } };
  const step = (now) => {
    if (!playing) return;
    const dt = Math.max(0, Math.min(100, now - last)); last = now;
    let next = t + (dt / periodMs) * rateAt(t, slow, ramp);
    if (next >= 1) {
      if (loop) next -= 1;
      else { next = 1; playing = false; }
    }
    t = next; emit();
    if (playing) raf = requestAnimationFrame(step);
  };
  const api = {
    get t() { return t; },
    get playing() { return playing; },
    play() { if (playing) return api; if (!loop && t >= 1) t = 0; playing = true; last = performance.now(); raf = requestAnimationFrame(step); return api; },
    pause() { playing = false; cancelAnimationFrame(raf); return api; },
    toggle() { return playing ? api.pause() : api.play(); },
    seek(x) { t = loop ? wrap(x) : Math.max(0, Math.min(1, x)); last = performance.now(); emit(); return api; },
    onTime(fn) { fns.add(fn); return () => fns.delete(fn); },
    setPeriod(ms) { periodMs = Math.max(100, ms); return api; },
    setSlow(s) { slow = s || []; return api; },
    rateAt: (x) => rateAt(x, slow, ramp),
  };
  emit();
  return api;
}
