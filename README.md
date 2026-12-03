# phedy-materials

수업 자료를 만들 때 AI 가 가져다 쓰는 재료(3D 모형, 그림, 계산 부품) 모음입니다.
파일은 jsDelivr 로 받습니다: `https://cdn.jsdelivr.net/gh/room821/phedy-materials@<버전>/<경로>`
목록 정본은 index.json 입니다.

3D 해부 모형 (출처 BodyParts3D, CC BY 4.0)
- models/heart/v1: 심장(방·판막·관상혈관·큰 혈관), 부위별 한국어 이름표
- models/skeleton/v1: 전신 뼈대(뼈·갈비연골·척추사이원반)
- models/digestive/v1: 소화계통(식도·위·장·간·이자·쓸개)
- models/respiratory/v1: 기관·기관지 가지·폐혈관·가로막 (폐 겉모양은 원본에 없음)
- models/brain/v1: 뇌(이랑·뇌실·뇌줄기·소뇌)
- models/urinary/v1: 콩팥·요관·방광·요도
- models/eye/v1: 안구·눈물기관·바깥눈근육

심장 말고는 부위 이름이 영어뿐입니다(meta.json 의 name_en).

부품
- parts/model-viewer/v1: 3D 모형을 화면에 띄우고 누른 부위 이름을 돌려주는 부품

라이선스는 LICENSE.md (코드: 비상업 사용만, 모형: CC BY 4.0).
