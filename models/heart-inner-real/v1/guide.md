# 심장 속 · 사실판 · SIO 실측 심근/HRA 참조 판막

`model.glb`와 `meta.json`을 기존 model-viewer/v7에 함께 전달한다. 단위는 m. 첫 화면은 meta.view가 지정한다.

SIO 1 mm 영상 수동 분할 심근·심장막 및 HRA 원본 판막·꼭지근. 잡음 성분 제거·Taubin 평활화·같은 긴축 평면으로 절개. 새 건삭·첨판 세부·살기둥을 사실판에 넣지 않음. HRA는 전문가 제작 참조 표면이며 직접 µCT 분할과 구분. 두 출처 강체 정합의 1차 오차를 유지한다.

첫 화면은 실측 심근만 앞쪽 절개, 실측 심장막 전체는 hide. HRA 판막·꼭지근은 통째로 유지. SIO 심근 안의 요철은 원래 label에서 유래하나 살기둥·사이막 등으로 별도 라벨링하지 않았다. 같은 Visible Human Male 기반 자료이나 HRA는 재제작 참조 장기임. 표면 거리 통계는 해부학적 내부 표지 정합 정확도의 보장이 아님.

짝: `heart-inner-3d`. 원래 부위 이름·영문 이름·key를 보존했고 같은 이름의 색은 두 판에서 같다. `parts[].nodes`가 비어 있는 부위의 사유는 source_note에 있다.

이 파일의 실제 v7 검수·전/1차/2차 비교는 remake-heart/review2/index.html, 수치와 한계는 remake-heart/REPORT2.md에 있다.

Kristen Browne and Heidi Schlehlein, HuBMAP Human Reference Atlas, Heart Male v1.3 (2024), DOI:10.48539/HBM564.WKNG.249; based on NLM Visible Human Male. Adapted: mesh extraction, translation, teaching colours.; Karl Heinz Höhne, Bernhard Pflesser, Andreas Pommert, Martin Riemer, Thomas Schiemann, Rainer Schubert, Udo Schumacher and Ulf Tiede. Segmented Internal Organs of the Visible Human Male (2025), DOI:10.5281/zenodo.15882019, CC BY 4.0. Adapted: label extraction, 0.45 mm Gaussian isosurface smoothing, decimation, rigid alignment, teaching colours.

## 출처

- https://cdn.humanatlas.io/digital-objects/ref-organ/heart-male/v1.3/assets/3d-vh-m-heart.glb — CC BY 4.0
- https://doi.org/10.5281/zenodo.15882019 — CC BY 4.0
