# 허파 구조 목록

도식판과 실제판은 structure_id로 묶는다. 색은 표시색이고 실측 조직색이 아니다. name_ko 끝의 (추정)은 스캔에서 정체를 검증하지 못한 후보이다. 개별 방은 instance_id로 구별한다. null 온톨로지는 미기입이지 새 번호가 아니다.

|id|한국어|English|색|단계|부모|
|---|---|---|---|---|---|
|lung.organ|허파|Lung|#D69AA5|허파 전체|—|
|lung.lobe|허파엽|Lobe of lung|#BA799C|허파 전체|lung.organ|
|lung.bronchus|기관지|Bronchus|#E6AB41|허파 전체|lung.organ|
|lung.bronchiole|세기관지|Bronchiole|#F2C46D|허파소엽|lung.lobule|
|lung.terminal_bronchiole|종말세기관지|Terminal bronchiole|#E39A38|허파소엽, 허파꽈리 단위|lung.acinus|
|lung.respiratory_bronchiole|호흡세기관지|Respiratory bronchiole|#E77441|허파소엽, 허파꽈리 단위|lung.acinus|
|lung.alveolar_duct|허파꽈리관|Pulmonary alveolar duct|#249FAD|허파꽈리 단위|lung.acinus|
|lung.alveolar_sac|허파꽈리주머니|Alveolar sac|#9772CB|허파꽈리 단위|lung.acinus|
|lung.alveolus|허파꽈리|Alveolus of lung|#E4B83E|허파꽈리 단위, 허파꽈리 사이막|lung.alveolar_sac|
|lung.pore_of_kohn|콘공(허파꽈리 구멍)|Pore of Kohn|#39BBA7|허파꽈리 사이막|lung.alveolar_septum|
|lung.pulmonary_artery|허파동맥 가지|Pulmonary artery branch|#477ED0|허파 전체, 허파소엽, 허파꽈리 단위|lung.organ|
|lung.pulmonary_vein|허파정맥 가지|Pulmonary vein branch|#D75172|허파 전체, 허파소엽, 허파꽈리 단위|lung.organ|
|lung.blood_vessel|혈관|Blood vessel|#C54A68|허파 전체, 허파소엽, 허파꽈리 단위, 허파꽈리 사이막|lung.organ|
|lung.bronchiolar_wall|세기관지 벽|Bronchiolar wall|#D39A51|허파꽈리 단위|lung.bronchiole|
|lung.capillary|모세혈관|Pulmonary capillary|#D95C76|허파꽈리 사이막|lung.alveolar_septum|
|lung.interlobular_septum|소엽사이막|Interlobular septum|#B4AA95|허파소엽|lung.lobule|
|lung.pleura|가슴막|Pleura|#A3B5D1|허파 전체, 허파소엽|lung.organ|
|lung.lobule|허파소엽|Secondary pulmonary lobule|#C99599|허파소엽|lung.organ|
|lung.acinus|허파세엽|Pulmonary acinus|#DFA491|허파소엽, 허파꽈리 단위|lung.lobule|
|lung.alveolar_septum|허파꽈리 사이막|Interalveolar septum|#D9A9A0|허파꽈리 단위, 허파꽈리 사이막|lung.alveolus|
|lung.type_i_pneumocyte|1형 허파꽈리세포|Type I pneumocyte|#76B8C5|허파꽈리 사이막|lung.alveolar_septum|
|lung.type_ii_pneumocyte|2형 허파꽈리세포|Type II pneumocyte|#AD78BB|허파꽈리 사이막|lung.alveolar_septum|
|lung.smooth_muscle|민무늬근|Smooth muscle|#9B8D78|허파소엽, 허파꽈리 단위|lung.bronchiole|
|lung.lymphatic|림프관|Lymphatic vessel|#65A86B|허파소엽|lung.interlobular_septum|
|lung.hilum|허파문|Hilum of lung|#8F9EAE|허파 전체|lung.organ|
|lung.lower_lobe_basal|아래엽 기저부|Lower-lobe basal region|#51B6EF|허파 전체|lung.lobe|
