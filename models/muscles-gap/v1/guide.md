# 근육 · Visible Human 머리와 몸통 · 표면 정리 도식판

`model.glb`와 `meta.json`을 기존 model-viewer/v7에 함께 전달한다. 단위는 m. 첫 화면은 meta.view가 지정한다.

CT·수동 분할에서 얻은 실제 외형을 바탕으로 표면을 더 정리한 도식. 근육 외형을 새로 지어내지 않음. 섬유/힘줄/근막을 임의 생성하지 않음.

공개 CT에 로컬 CPU 추론만 사용; cloud inference 0. 얼굴 표정근·분리 힘줄/근막/배곧은근 나눔힘줄/배세모근은 해당 과제에 독립 라벨 없음. 직접 분할을 확보하지 못한 부위만 이름을 남기고 비움. 머리와 몸통을 함께 보는 정면 첫 화면; 같은 공여자 CT 윤곽을 희미하게 표시.

짝: `muscles-gap-real-3d`. 원래 부위 이름·영문 이름·key를 보존했고 같은 이름의 색은 두 판에서 같다. `parts[].nodes`가 비어 있는 부위의 사유는 source_note에 있다.

이 파일의 실제 v7 검수·전/1차/2차 비교는 remake-heart/review2/index.html, 수치와 한계는 remake-heart/REPORT2.md에 있다.

Courtesy of the U.S. National Library of Medicine. Visible Human Project® Male frozen CT, public domain. Local automatic segmentation: TotalSegmentator 2.18.0, open head_muscles Dataset777 and abdominal_muscles Dataset952, Apache-2.0 weights; Wasserthal et al., DOI:10.1148/ryai.230024. SIO abdominal manual labels: Höhne et al., DOI:10.5281/zenodo.15882019, CC BY 4.0. Mesh processing by room821, CC BY 4.0.

## 출처

- https://www.nlm.nih.gov/research/visible/visible_human.html — public domain
- https://github.com/wasserth/TotalSegmentator — Apache-2.0
- https://doi.org/10.5281/zenodo.15882019 — CC BY 4.0
