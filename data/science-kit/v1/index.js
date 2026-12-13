// Numerical primitives only. All controls, pedagogy and rendering belong to the caller.
const tools = [
 ['spring','용수철','탄성력 발생','k'],['ruler','눈금자','길이 차 측정','extension,length'],
 ['bob','진자 추와 줄','회전축에서 질량중심까지의 거리 설정','length'],['timer','초시계','시간 측정','period,time,gap'],
 ['source','직류 전원','전위차 설정','voltage'],['resistor','저항기','저항 설정','resistance'],['ammeter','전류계','직렬 전류 측정','current'],
 ['pipette','피펫','분취 부피 설정','aliquot'],['flask','부피 플라스크','최종 부피 설정','final'],
 ['cuvette','큐벳','광로 길이 설정','path'],['photometer','분광광도계','흡광도 또는 투과율 판독','absorbance,transmission'],
 ['eyepiece','접안렌즈','접안 배율과 시야수 설정','ocular,fieldNumber'],['objective','대물렌즈','배율 설정','objective'],
 ['scale','대물 마이크로미터','표본면 시야 지름 대조','field'],
 ['station','지진계','두 파의 도착 시각 판독','time,gap'],['layer','균질 지층','경로와 속도 설정','distance,speed,vp,vs'],
 ['slab','흡수판','단색 빔의 경로 길이 설정','mu,thickness'],['counter','가상 계수기','초기값 대비 비율 판독','relative']
].map(([id,name,role,keys])=>({id,name,role,quantities:keys.split(',')}));
const variables={
 extension:['늘어난 길이','m',0,0.3,0.1], k:['용수철 상수','N/m',1,100,10],
 length:['진자 길이','m',0.05,3,1],g:['중력 가속도','m/s²',1,25,9.81],
 voltage:['전압','V',0,12,6],resistance:['저항','Ω',100,10000,300],
 stock:['원액 농도','mol/L',0,1,0.01],aliquot:['분취량','mL',0.1,20,5],final:['최종 부피','mL',1,500,50],
 epsilon:['몰 흡광계수','L/(mol·cm)',0,1000,100],path:['광로 길이','cm',0.1,2,1],
 concentration:['농도','mol/L',0,0.01,0.001],absorbance:['흡광도','1',0,20,0.1],
 ocular:['접안 배율','×',5,20,10],objective:['대물 배율','×',1,100,40],fieldNumber:['시야수','mm',10,25,20],
 distance:['진원까지 거리','km',0,500,120],speed:['전파 속도','km/s',1,10,6],
 vp:['P파 속도','km/s',3,9,6],vs:['S파 속도','km/s',1,5,3],
 mu:['선감쇠계수','cm⁻¹',0,1000,0.2059],thickness:['두께','cm',0,10000,1],
 elapsed:['경과 시간','h',0,72,6],halfLife:['반감기','h',0.5,100,6]
};
const specs=[
 ['spring','물리','훅의 법칙','spring ruler','extension k','force','힘의 크기','N','F=kx','탄성 한계 안의 이상 용수철',s=>s.k*s.extension],
 ['pendulum','물리','단진자 주기','bob ruler timer','length g','period','주기','s','T=2π√(L/g)','작은 진폭, 마찰과 줄 질량 무시',s=>2*Math.PI*Math.sqrt(s.length/s.g)],
 ['current','물리','옴의 법칙','source resistor ammeter','voltage resistance','current','전류','mA','I=1000V/R','온도 일정, 이상 저항과 계기',s=>1000*s.voltage/s.resistance],
 ['dilution','화학','용액 희석','pipette flask','aliquot final stock','concentration','농도','mol/L','C=C₀V₁/V₂','용질 보존, V₂는 최종 부피',s=>s.stock*s.aliquot/s.final],
 ['absorbance','화학','비어 람베르트 법칙','cuvette photometer','concentration path epsilon','absorbance','흡광도','1','A=εlc','고정 파장, 산란 무시, 선형 가정. 장비 측정 범위와 다름',s=>s.epsilon*s.path*s.concentration],
 ['transmission','화학','빛의 투과율','cuvette photometer','absorbance','transmission','투과율','%','T=100×10⁻ᴬ','바탕 보정된 이상 신호',s=>100*10**(-s.absorbance)],
 ['microscope','생물','현미경 총배율','eyepiece objective','objective ocular','magnification','총배율','×','M=M₁M₂','중간 배율 1, 배율은 해상도와 구분',s=>s.ocular*s.objective],
 ['field','생물','현미경 시야 지름','eyepiece objective scale','objective fieldNumber','field','시야 지름','mm','D=FN/M대물','중간 배율 1, 접안 시야수 고정',s=>s.fieldNumber/s.objective],
 ['travel','지구과학','지진파 주시','station layer timer','distance speed','time','도달 시간','s','t=d/v','직선 경로와 균질 매질',s=>s.distance/s.speed],
 ['arrivalGap','지구과학','P파 S파 도착 시간차','station layer timer','distance vp vs','gap','도착 시간차','s','Δt=d(1/vs−1/vp)','같은 경로와 균질 매질, 실제 지구 구조 역산 불가',s=>s.distance*(1/s.vs-1/s.vp)],
 ['attenuation','방사선물리','감쇠 반가층','slab counter','thickness mu','relative','상대 투과율','%','I/I₀=exp(−μx)','단색 좁은 빔, 산란 제외. 기본값은 물 60 keV, 밀도 1 g/cm³',s=>100*Math.exp(-s.mu*s.thickness)],
 ['decay','방사선물리','방사성 붕괴','counter timer','elapsed halfLife','relative','남은 비율','%','N/N₀=2^(−t/T)','한 핵종의 기댓값, 기본 반감기는 가상값',s=>100*2**(-s.elapsed/s.halfLife)]
];
const functions=new Map();
const models=specs.map(([id,subject,name,toolIds,keys,key,label,unit,formula,limit,compute])=>{
 functions.set(id,compute);
 const inputs=keys.split(' ').map(key=>{
  const [label,unit,min,max,value]=variables[key];
  return {key,label,unit,min,max,value};
 });
 return {id,subject,name,tools:toolIds.split(' '),inputs,output:{key,label,unit},formula,limit,
  source:id==='attenuation'?'기본 μ 근거: photon-attenuation / water / 0.06 MeV / NIST SRD 126':'이상식 · 예시 매개변수'};
});
function freeze(obj){
 for(const v of Object.values(obj))if(v && typeof v==='object')freeze(v);
 return Object.freeze(obj);
}
export const kit=freeze({version:1,tools,models});
export function find(query){
 const q=query.trim().toLowerCase();
 return q?models.filter(m=>[m.id,m.name,m.subject,...m.inputs.map(v=>v.label),...tools.filter(t=>m.tools.includes(t.id)).map(t=>t.name)].some(s=>s.toLowerCase().includes(q))):[];
}
export function run(id,values={}){
 const m=models.find(x=>x.id===id);
 if(!m)throw new RangeError('unknown model '+id);
 const inputs=Object.fromEntries(m.inputs.map(v=>[v.key,v.value]));
 for(const [key,value] of Object.entries(values)){
  const v=m.inputs.find(x=>x.key===key);
  if(!v||!Number.isFinite(value)||value<v.min||value>v.max)throw new RangeError(id+' / '+key);
  inputs[key]=value;
 }
 if(id==='dilution'&&inputs.aliquot>inputs.final)throw new RangeError('분취량이 최종 부피보다 큼');
 if(id==='arrivalGap'&&inputs.vs>=inputs.vp)throw new RangeError('P파 속도는 S파보다 커야 함');
 return {...m.output,value:functions.get(id)(inputs),inputs,model:id,origin:'calculated'};
}

// Inject the separately versioned photon-attenuation data. Do not interpolate across edges.
export function coefficient(data,material,energyKeV){
 if(data?.id!=='photon-attenuation'||!Object.hasOwn(data.materials,material)||
   !Number.isFinite(energyKeV)||energyKeV<=0) throw new RangeError('물질 또는 에너지 확인');
 const m=data.materials[material];
 const rows=m.rows.filter(r=>Math.abs(r[0]*1000-energyKeV)<1e-9);
 if(rows.length!==1)throw new RangeError('표에 없는 에너지 또는 흡수단 중복값');
 const mu=m.density_g_cm3*rows[0][1];
 if(!(mu>0&&Number.isFinite(mu)))throw new RangeError('계수 확인');
 return {material,energyKeV,mu,unit:'cm⁻¹',density_g_cm3:m.density_g_cm3,source:data.id};
}

export function halfValueLayer(data,material,energyKeV){
 const basis=coefficient(data,material,energyKeV);
 return {key:'hvl',unit:'cm',value:Math.LN2/basis.mu,basis,origin:'calculated'};
}
