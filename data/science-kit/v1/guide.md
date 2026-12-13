# 과학 실험 재료
index.js의 kit.tools는 기구의 역할과 물리량을 나타내는 명세다. 기구 사진이나 3D 형상은 제공하지 않는다.
kit.models는 식과 입력 단위·예시 범위·근거·한계다. find('큐벳')으로 필요한 기구를 쓰는 모델을 찾는다.
run('current',{voltage:6,resistance:300})은 20 mA를 반환한다. 모든 수치는 명시 단위로 입력한다.
기본 범위는 가상 실험용이다. 장비 사양이나 안전 한계에 사용할 수 없다. origin=calculated를 실측으로 표시하지 않는다.
기본 물 감쇠계수만 NIST SRD 126의 photon-attenuation 표를 따른다. 나머지 초기값은 예시다.

물질과 에너지를 바꿀 때는 별도 photon-attenuation의 data.js 기본 객체를 coefficient(data,'water',60)에 전달한다. 반환한 mu를 run('attenuation',{mu,thickness:1})에 사용한다. 에너지 단위는 keV, 두께는 cm다. 단일 행으로 특정할 수 없는 에너지와 중복 흡수단은 거절한다. 물질·밀도·에너지·근거를 결과에 함께 보관한다.

기구 형상은 science-equipment에서 같은 도구 ID로 조회한다. 실제 실험 조건과 표시 사양은 checkFit으로 대조한다.

반가층을 묻는 경우 run('attenuation')의 투과율(%)을 그대로 답하면 안 된다. related에서 photon-attenuation의 data 모듈을 불러온다. 같은 에너지에서 halfValueLayer(data,'water',60)과 halfValueLayer(data,'cortical-bone',60)을 비교한다. value는 단색 좁은 빔에서 ln(2)/μ로 계산한 두께(cm)다. basis에 물질·밀도·에너지·선감쇠계수를 보존한다. 1 cm 고정 흡수판 모형으로 다른 두께를 표현하지 않는다.
