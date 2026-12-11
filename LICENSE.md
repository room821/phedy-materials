# 라이선스 / License

이 저장소는 두 가지 라이선스로 나뉩니다.

## 1. 코드 (parts/ 폴더, 그 밖의 .js 파일)
PolyForm Noncommercial License 1.0.0
https://polyformproject.org/licenses/noncommercial/1.0.0

- 수업·연구·개인 학습 등 비상업적 사용은 자유롭게 할 수 있습니다.
- 상업적 사용(유료 서비스·제품에 넣기, 재판매 등)은 주식회사 룸821의 별도 허락이 필요합니다.
- Copyright (c) 2026 주식회사 룸821 (Room821)

## 2. 3D 모형 (models/ 폴더)
원본: BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International
https://creativecommons.org/licenses/by/4.0/

- 우리가 다듬은 부분(한국어 이름표, 줄인 메시, 묶음)도 CC BY 4.0 으로 냅니다.
- 쓸 때는 위 원본 출처와 「다듬음: phedy」를 함께 표기해 주세요.

## 3. 그 밖의 원자료 (항목마다 index.json 의 credit·license, 폴더의 meta.json 이 정본)
- 3D 모형 일부: HuBMAP CCF 3D Reference Object Library (CC BY 4.0), Human Organ Atlas HiP-CT 스캔 (ESRF, CC BY 4.0, 모형 meta 의 DOI), Gray's Anatomy 1918 도판 (퍼블릭 도메인) 참고
- 분자: RCSB PDB 좌표 (CC0), PubChem 계산값 (NCBI 이용 정책)
- 화학 기준판(data/chem-*): ChEBI (CC BY 4.0, EMBL-EBI), PubChem
- 지리 기준판(data/geo-*): Natural Earth (퍼블릭 도메인), geoBoundaries 대한민국 경계: 나라·시도 퍼블릭 도메인 / 시군구 CC BY 3.0 / 읍면동 공공누리 제1유형 (data/geo-korea/v1/licenses/ 에 출처 유형별로 나눠 둠)
- 세포 실측 모형(models/cell-*, organelle-*): Janelia COSEM / OpenOrganelle FIB-SEM 분할 (CC BY 4.0, Heinrich et al. 2021, doi:10.1038/s41586-021-03977-3)
- 생물 기준판(data/bio-*): Gene Ontology·Cell Ontology (CC BY 4.0), Uberon (CC BY 3.0), NCBI Taxonomy (NCBI 이용 정책)
- 물리 기준판(data/phys-*): CODATA 2022 (NIST), QUDT (CC BY 4.0), PDG 수치; 크기 사다리 그림은 NASA·NOAA·USGS·CDC PHIL (미국 정부 저작물), ESO (CC BY 4.0), RCSB PDB (CC0), 칸마다 meta·data 의 출처가 정본
- 방사선 표(data/photon-*, xray-lines): NIST 표준 참조 자료 (미국 정부 저작물)
- 간 짝(models/liver-*): HuBMAP CCF v1.2 (CC BY 4.0), Human Organ Atlas HiP-CT (CC BY 4.0, DOI 10.15151/ESRF-DC-2222689488, 10.15151/ESRF-DC-2222688790), OpenOrganelle jrc_mus-liver (CC BY 4.0)
- 심장 속·전도계(models/heart-inner*, heart-conduction): HuBMAP Heart Male v1.3 (Browne & Schlehlein, DOI 10.48539/HBM564.WKNG.249, CC BY 4.0); 사실판 심근·심장막: Höhne et al., Segmented Internal Organs of the Visible Human Male, Zenodo 10.5281/zenodo.15882019 (CC BY 4.0)
- 빠진 근육(models/muscles-gap): NLM Visible Human Project Male 냉동 CT (퍼블릭 도메인), TotalSegmentator 공개 과제 head_muscles·abdominal_muscles 로 로컬 분할 (Wasserthal et al., DOI 10.1148/ryai.230024, 가중치 Apache-2.0), Höhne et al. Zenodo 10.5281/zenodo.15882019 (CC BY 4.0)
- 모세혈관·적혈구(models/capillary-rbc*): BioImage Archive S-BIAD3187 (Vanderleest & Arboleda-Velasquez), H01 (Shapson-Coe et al. 2024, doi 10.1126/science.adk4858), 적혈구 형상 Waibel et al. (원 세포 Simionato et al.) — 모두 CC BY 4.0, 세부는 meta
- 피부·손끝·조직 도식(models/skin, thick-skin-fingertip, fingertip, papillary-capillary*, gut-wall, gland-micro, spleen-micro, seminiferous-micro, basic-tissues): 문헌 수치만 썼고 그림·메시는 옮기지 않음(수치 출처는 각 meta). 손끝 겉면 HuBMAP Skin (CC BY 4.0), 진피유두 고리 실측 Nakajima et al. PLOS ONE 2022 (CC BY 4.0)
- 언어(data/lang-*): Glottolog 5.4 (CC BY 4.0), WALS Online (CC BY 4.0), Grambank (CC BY 4.0), Wikidata (CC0), 국립국어원 어문 규정(사실만), 조음 단면 Birkholz et al. 2020 Dresden Vocal Tract Dataset doi 10.6084/m9.figshare.11897187.v1 (CC0)
- 넙다리뼈 몸통(models/femoral-diaphysis*): Aldieri et al. 2025 HFValid collection v3, DOI 10.6092/unibo/amsacta/8431 (CC BY 4.0)
- 뼈단위 사실판(models/osteon-real): Østergaard et al. 2023, Zenodo 10.5281/zenodo.7743859 (CC BY 4.0); 내분비 일부 TotalSegmentator (Wasserthal et al., CC BY 4.0)
- 역사 기준판(data/hist-*): Wikidata (CC0), 국사편찬위원회 우리역사넷 교과 용어·연대기와 숫자 사실만 대조(문장 복제 없음), 현재 지도 Natural Earth (퍼블릭 도메인)
- 우리가 정리·번역·계산한 부분은 CC BY 4.0 으로 냅니다. 같은 조건 공개(BY-SA) 원자료는 이 패키지에 넣지 않습니다.
