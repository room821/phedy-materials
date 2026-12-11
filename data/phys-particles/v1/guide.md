# phys-particles v1 — 기본 입자 17종과 교과 입자

쿼크 6·렙톤 6·게이지 보손 4·힉스 1 = 표준 모형 17종이다. 양성자·중성자·알파 입자·중양성자·양전자 5종을 더해 총 22행이다. 전자는 표준 모형 항목을 재사용하며 추가 복제하지 않는다. W±는 한 종, 글루온의 색 상태도 한 종으로 센다. W⁺를 대표 행으로 두고 반입자 ID -24를 연결했다.

```js
import d from './data.js';
const standard = d.particles.filter(p => p.standard_model_species); // 17
const electron = d.particles.find(p => p.id === 'pdg:11');
```

`pdg:<MC번호>`는 PDG의 실제 Monte Carlo 입자 번호를 접두사로 묶은 ID다. `antiparticle_id`는 원래 PDG 번호에 따른 참조이며 상대 반입자 행이 이 22종 안에 없을 수 있다. `parent_ids`·`child_ids`는 family→입자 계층이며 `ladder_level`로 family·elementary·composite를 구분한다. 양전자는 elementary다.

`mass_MeV_c2`의 단위는 MeV/c², 전하는 e, 스핀 양자수는 ħ 단위다. 표준 모형 입자를 고전적 구체나 회전하는 작은 공으로 설명하지 않는다. `mass_status=theory-zero`인 광자·글루온의 0은 표준 모형 값이고 실험 상한이나 검출 결과를 0으로 반올림한 값이 아니다.

중성미자 3행은 맛 상태다. 맛 상태는 여러 질량 고유상태의 중첩이므로 단일 질량을 배정하지 않고 null로 두었다. 0으로 채우거나 PDG의 맛별 유효 상한을 확정 질량으로 바꾸지 않는다.

쿼크의 질량 정의는 `mass_scheme`에 있다. u,d,s는 μ=2 GeV에서의 MSbar, c,b는 자기 질량 척도의 MSbar, t는 직접 재구성값이다. 쿼크 5종 오차는 90% CL이며 CODATA 표준 불확도와 같은 통계량으로 취급하지 않는다. `uncertainty_kind`를 읽는다. 알파 입자·중양성자는 전자를 제외한 벌거벗은 핵이다.

전자·뮤온·양성자·중성자·알파·중양성자·양전자 질량은 CODATA 2022의 정확한 원문 행에서 가져왔다. 쿼크·W/Z/H·타우는 PDG 2025에서 선별한 사실만 인용했다. PDF·표·사진·서술을 복제하지 않았다. 모든 값의 출처는 행별 `field_sources`에 있다. 인용: S. Navas et al. (Particle Data Group), Phys. Rev. D 110, 030001 (2024) and 2025 update.
