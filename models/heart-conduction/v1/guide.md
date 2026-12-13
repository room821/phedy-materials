정합 승인 전 다른 심장과 중첩 금지. 별도 시점으로 전환한다.
<!-- coords -->
겹쳐 띄우기: 자체 좌표 묶음이다(원점 가운데). 다른 모형과 한 화면에 겹치면 자리가 맞지 않으니 따로 띄운다(나란히 두 칸 등).
# 심장 전도계 · 결절부터 푸르키녜 그물까지 · 수치 도식

`model.glb`와 `meta.json`을 기존 model-viewer/v7에 함께 전달한다. 단위는 m. 첫 화면은 meta.view가 지정한다.

실측 수치로 생성한 도식(모양은 생성, 실측 아님); HRA 심장 사이막·실제 심실 속면에 투영한 수업 도식. SAN 14.8×4.3×2 mm, AVN 5×5×2 mm, His 약 20 mm·지름 1.5–2 mm, LBB 원위 확장 폭 10 mm·길이 30 mm, RBB 근위 지름 약 1 mm 문헌 참고. 그물 생성은 8 mm 가지 길이의 수치 모형 참고(사람 실측 밀도 아님). 가는 망 선의 0.44–0.68 mm 굵기는 화면 식별용이며 20–40 µm 개별 세포를 뜻하지 않음.

모든 전도 조직은 생성 도식이며 환자 전도계 CT 분할이 아니다. 심내막 그물은 HRA 실제 속면의 연결 삼각형을 따라 생성; 불규칙 표본의 최단경로 나무와 국소 문합. 결절사이 세 경로는 기능적 우선 전달 경로를 시각화한 것으로, 조직학적으로 독립된 세 절연 다발이라고 주장하지 않음.

전도 조직의 직접 실측판 없음. 원래 부위 이름·영문 이름·key를 보존했고 같은 이름의 색은 두 판에서 같다. `parts[].nodes`가 비어 있는 부위의 사유는 source_note에 있다.

이 파일의 실제 v7 검수·전/1차/2차 비교는 remake-heart/review2/index.html, 수치와 한계는 remake-heart/REPORT2.md에 있다.

Kristen Browne and Heidi Schlehlein, HuBMAP Human Reference Atlas, Heart Male v1.3 (2024), DOI:10.48539/HBM564.WKNG.249; based on NLM Visible Human Male. Adapted: mesh extraction, translation, teaching colours.; numerical adaptations by room821, CC BY 4.0

## 출처

- https://cdn.humanatlas.io/digital-objects/ref-organ/heart-male/v1.3/assets/3d-vh-m-heart.glb — CC BY 4.0
- https://doi.org/10.1038/s41598-017-07694-8 — 수치·해부학적 배치 참고; 형상은 생성
- https://doi.org/10.3389/fcvm.2026.1872859 — 수치·해부학적 배치 참고; 형상은 생성
- https://doi.org/10.1038/s41598-017-00504-1 — 수치·해부학적 배치 참고; 형상은 생성
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10105878/ — 수치·해부학적 배치 참고; 형상은 생성
- https://www.sciencedirect.com/science/article/pii/S0025619626079413 — 수치·해부학적 배치 참고; 형상은 생성
- https://doi.org/10.1016/j.jbiomech.2015.12.025 — 수치·해부학적 배치 참고; 형상은 생성
- https://doi.org/10.1002/ar.a.20109 — 수치·해부학적 배치 참고; 형상은 생성
