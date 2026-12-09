// phedy-materials / charged-particle-sim / v1 — 외부 의존성 없는 ES 모듈

const NS = 'http://www.w3.org/2000/svg';
const C = { ink:'#1d232b', muted:'#596675', grid:'#e1e8ed', blue:'#185db4', orange:'#bb4816', teal:'#087b76', purple:'#7845ad' };
const STYLE = `
.rad-part{font:14px/1.55 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#1d232b;max-width:100%;min-width:0;background:#fff;box-sizing:border-box}
.rad-part *{box-sizing:border-box}.rad-part .rad-controls{display:flex;flex-wrap:wrap;gap:12px 20px;padding:12px 0;border-bottom:1px solid #e1e8ed}
.rad-part label{display:flex;align-items:center;flex-wrap:wrap;gap:8px;max-width:100%;font-weight:600}
.rad-part select,.rad-part button{font:inherit;max-width:100%;border:1px solid #a7b4c1;border-radius:6px;background:#fff;padding:6px 9px;color:inherit;min-height:36px}
.rad-part input[type=range]{width:136px;max-width:100%;accent-color:#185db4}.rad-part output{font-variant-numeric:tabular-nums;font-weight:400}
.rad-part :focus-visible{outline:3px solid #185db4;outline-offset:3px}.rad-part .rad-panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:16px;margin:16px 0}
.rad-part svg{display:block;width:100%;height:auto;overflow:hidden;background:#f8fafc;border-radius:8px}
.rad-part .rad-status{padding:10px 12px;border-left:3px solid #185db4;background:#f1f6fc;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.rad-part .rad-note{color:#596675;font-size:13px;margin:8px 0}.rad-part .rad-controls[hidden]{display:none}
`;
function allowsMotion(){return typeof globalThis.matchMedia!=='function'||!globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function node(tag, attrs={}, parent) {
  const e=document.createElementNS(NS,tag);
  for(const [k,v] of Object.entries(attrs)) if(v!=null)e.setAttribute(k,String(v));
  if(parent)parent.appendChild(e); return e;
}
function txt(g,x,y,value,attrs={}) { const e=node('text',{x,y,fill:C.ink,'font-size':13,...attrs},g);e.textContent=value;return e; }
function line(g,x1,y1,x2,y2,color=C.grid,attrs={}) { return node('line',{x1,y1,x2,y2,stroke:color,...attrs},g); }
function circle(g,cx,cy,r,fill,attrs={}) { return node('circle',{cx,cy,r,fill,...attrs},g); }
function path(g,d,color,width=2,attrs={}) { return node('path',{d,fill:'none',stroke:color,'stroke-width':width,...attrs},g); }
function svgPanel(parent,label,w=360,h=320) {
  const s=node('svg',{viewBox:`0 0 ${w} ${h}`,role:'img','aria-label':label},parent);
  const t=node('title',{},s);t.textContent=label;return s;
}
function selectControl(parent,label,key,choices,state,onChange) {
  const l=document.createElement('label');l.append(label);const e=document.createElement('select');
  e.dataset.key=key;
  for(const [value,name]of choices){const o=document.createElement('option');o.value=value;o.textContent=name;e.append(o);}
  e.value=state[key];e.addEventListener('change',()=>onChange({[key]:e.value}));l.append(e);parent.append(l);
}
function rangeControl(parent,label,key,min,max,step,unit,state,onChange) {
  const l=document.createElement('label');l.append(label);const e=document.createElement('input');e.type='range';e.min=min;e.max=max;e.step=step;e.value=state[key];e.dataset.key=key;
  const o=document.createElement('output');o.textContent=`${state[key]} ${unit}`;
  e.addEventListener('input',()=>{o.textContent=`${e.value} ${unit}`;onChange({[key]:Number(e.value)});});l.append(e,o);parent.append(l);
}
function syncControls(target,fresh) {
  const oldInputs=[...target.querySelectorAll('[data-key]')],newInputs=[...fresh.querySelectorAll('[data-key]')];
  for(const e of oldInputs)if(!newInputs.some(n=>n.dataset.key===e.dataset.key&&n.tagName===e.tagName))e.parentNode.remove();
  newInputs.forEach((n,i)=>{
    const e=oldInputs.find(e=>e.dataset.key===n.dataset.key&&e.tagName===n.tagName);
    if(!e){target.insertBefore(n.parentNode,target.children[i]??null);return;}
    if(target.children[i]!==e.parentNode)target.insertBefore(e.parentNode,target.children[i]??null);
    const signature=s=>[...s.children].map(o=>o.value+'\0'+o.textContent).join('\n');
    if(e.tagName==='SELECT'&&signature(e)!==signature(n))e.replaceChildren(...n.childNodes);
    for(const a of ['min','max','step'])if(n.hasAttribute(a))e.setAttribute(a,n.getAttribute(a));
    e.value=n.value;
    const oldOutput=e.parentNode.querySelector('output'),newOutput=n.parentNode.querySelector('output');
    if(oldOutput&&newOutput)oldOutput.textContent=newOutput.textContent;
  });
}
function shell(host) {
  if(!host||typeof host.appendChild!=='function')throw new TypeError('mount: DOM 요소 필요');
  const root=document.createElement('section');root.className='rad-part';
  const style=document.createElement('style');style.textContent=STYLE;root.append(style);
  const controls=document.createElement('div');controls.className='rad-controls';
  const panels=document.createElement('div');panels.className='rad-panels';
  const status=document.createElement('div');status.className='rad-status';status.setAttribute('aria-live','polite');
  const note=document.createElement('p');note.className='rad-note';root.append(controls,panels,status,note);host.appendChild(root);
  return {root,controls,panels,status,note};
}
function numeric(value,min,max,name) { if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)throw new RangeError(`${name}: ${min}–${max}`);return value; }
function choice(value,allowed,name) {if(!allowed.includes(value))throw new RangeError(`${name}: ${allowed.join(', ')}`);return value;}
function flags(s) {for(const k of ['controls','animate'])if(k in s&&typeof s[k]!=='boolean')throw new TypeError(`${k}: boolean 필요`);return s;}
function poly(g,points,color,width=2,attrs={}) {return path(g,points.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(3)},${y.toFixed(3)}`).join(' '),color,width,attrs);}
function motion(e,seconds,attrs={}) {return node('animate',{dur:`${seconds}s`,repeatCount:'indefinite',...attrs},e);}
function axes(g,{x=54,y=40,w=278,h=212,xMax=1,yMax=1,xLabel='',yLabel='',xTicks=4,yTicks=4}={}) {
  const X=v=>x+w*v/xMax,Y=v=>y+h*(1-v/yMax);
  for(let i=0;i<=yTicks;i++){const v=yMax*i/yTicks;line(g,x,Y(v),x+w,Y(v));txt(g,x-7,Y(v)+4,Number(v.toPrecision(3)),{'text-anchor':'end','font-size':12});}
  for(let i=0;i<=xTicks;i++){const v=xMax*i/xTicks;line(g,X(v),y,X(v),y+h);txt(g,X(v),y+h+20,Number(v.toPrecision(3)),{'text-anchor':'middle','font-size':12});}
  line(g,x,y,x,y+h,C.muted);line(g,x,y+h,x+w,y+h,C.muted);
  txt(g,x+w/2,y+h+44,xLabel,{'text-anchor':'middle'});txt(g,x,y-15,yLabel,{'font-size':12});return {X,Y};
}

// NIST ESTAR: https://physics.nist.gov/PhysRefData/Star/Text/ESTAR.html
// Water (liquid), lead; pedagogically rounded representative mass stopping powers.
// E [MeV], collision/radiative [MeV cm²/g]. Sparse, rounded: NOT the full ESTAR table.
// Offline representative values, allow 15% against full ESTAR; no precision dosimetry.
export const ESTAR=Object.freeze({
  water:Object.freeze([[1,1.85,.018],[10,1.97,.22],[100,2.20,2.9]].map(Object.freeze)),
  lead:Object.freeze([[1,1.12,.15],[10,1.23,1.5],[100,1.50,15.5]].map(Object.freeze))
});
// NIST PSTAR, liquid water, CSDA range [g/cm²]; rho=1 g/cm³ => same number in cm.
// https://physics.nist.gov/PhysRefData/Star/Text/PSTAR.html
export const PSTAR_WATER=Object.freeze([[50,2.227],[100,7.718],[150,15.77],[200,25.96],[250,37.94]].map(Object.freeze));
// Bortfeld, Med Phys 24 (1997) 2024–2033, doi:10.1118/1.598116.
// Primary stopping term only: R=alpha E^p; convolve residual-range power law with Gaussian.
// Nuclear loss and nonelastic secondary dose omitted. Carbon: heuristic range fit, not Bortfeld validation.
export const BRAGG=Object.freeze({proton:Object.freeze({alpha:.0022,p:1.77}),carbon:Object.freeze({alpha:.00065,p:1.77})});
export function stoppingPower(material,energyMeV){
  choice(material,['water','lead'],'material');numeric(energyMeV,1,100,'energyMeV');const table=ESTAR[material];
  let i=0;while(i<table.length-2&&energyMeV>table[i+1][0])i++;
  const [e0,c0,r0]=table[i],[e1,c1,r1]=table[i+1],t=Math.log(energyMeV/e0)/Math.log(e1/e0);
  const collision=c0*(c1/c0)**t,radiative=r0*(r1/r0)**t;return {collision,radiative,total:collision+radiative};
}
export function particleRange(energyMeV,particle='proton'){
  choice(particle,['proton','carbon'],'particle');numeric(energyMeV,1,500,'energyMeV');const {alpha,p}=BRAGG[particle];return alpha*energyMeV**p;
}
export function rangeSigma(rangeCm,particle='proton'){
  numeric(rangeCm,.0001,1000,'rangeCm');choice(particle,['proton','carbon'],'particle');
  return particle==='proton'?.012*rangeCm**.935:.006*rangeCm**.935;
}
export function braggDose(depthCm,energyMeV=150,particle='proton'){
  numeric(depthCm,0,1000,'depthCm');const R=particleRange(energyMeV,particle),sigma=rangeSigma(R,particle),d=R-depthCm;
  if(d< -8*sigma)return 0;
  const {alpha,p}=BRAGG[particle];
  // u = residual range; t=u^(1/p) removes integrable Bragg singularity at u=0.
  // D = alpha^(-1/p) ∫ G(t^p-(R-z); sigma) dt. Simpson 128 panels, ±8 sigma.
  const lo=Math.max(0,d-8*sigma)**(1/p),hi=Math.max(0,d+8*sigma)**(1/p),steps=128,h=(hi-lo)/steps;
  let sum=0;for(let i=0;i<=steps;i++){const t=lo+h*i,x=(t**p-d)/sigma;sum+=(i===0||i===steps?1:i%2?4:2)*Math.exp(-x*x/2);}
  return sum*h/3/(Math.sqrt(2*Math.PI)*sigma*alpha**(1/p));
}
export function singleBragg(energyMeV=150,particle='proton',points=240){
  numeric(points,40,1000,'points');if(!Number.isInteger(points))throw new RangeError('points: 정수 필요');
  const R=particleRange(energyMeV,particle),sigma=rangeSigma(R,particle),end=R+5*sigma;
  const depths=Array.from({length:points+1},(_,i)=>end*i/points),doses=depths.map(z=>braggDose(z,energyMeV,particle)),peak=Math.max(...doses);
  return {rangeCm:R,sigmaCm:sigma,depths,doses:doses.map(v=>v/peak*100)};
}
export function sobp(energyMeV=150,particle='proton',widthCm=4,points=240){
  const single=singleBragg(energyMeV,particle,points),R=single.rangeCm;
  numeric(widthCm,.5,Math.min(10,R*.7),'widthCm');
  const sigma=single.sigmaCm,{alpha,p}=BRAGG[particle],start=R-widthCm,end=R-.8*sigma,layers=21;
  const ranges=Array.from({length:layers},(_,i)=>start+(R-start)*i/(layers-1));
  const energies=ranges.map(r=>(r/alpha)**(1/p));
  const zfit=Array.from({length:81},(_,i)=>start+(end-start)*i/80);
  const basis=energies.map(e=>zfit.map(z=>braggDose(z,e,particle)));
  // Nonnegative coordinate descent; objective Σ (Σ wj Dj(z) - 1)^2 over target interval.
  const weights=Array(layers).fill(0),prediction=Array(zfit.length).fill(0),norm=basis.map(col=>col.reduce((a,v)=>a+v*v,0));
  for(let it=0;it<240;it++)for(let j=0;j<layers;j++){
    const col=basis[j],gradient=col.reduce((a,v,i)=>a+v*(1-prediction[i]),0),next=Math.max(0,weights[j]+gradient/norm[j]),delta=next-weights[j];
    weights[j]=next;for(let i=0;i<prediction.length;i++)prediction[i]+=delta*col[i];
  }
  const doses=single.depths.map(z=>energies.reduce((a,e,j)=>a+weights[j]*braggDose(z,e,particle)*100,0));
  const plateau=prediction.map(v=>v*100);
  return {...single,singleDoses:single.doses,doses,weights,energies,targetStartCm:start,targetEndCm:end,
    flatnessPercent:(Math.max(...plateau)-Math.min(...plateau))/(Math.max(...plateau)+Math.min(...plateau))*100};
}
export function trackMetrics(points){
  if(!Array.isArray(points)||points.length<2||points.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v))))throw new TypeError('2차원 점 배열 필요');
  let trackLength=0;for(let i=1;i<points.length;i++)trackLength+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);
  return {trackLength,projectedRange:points.at(-1)[0]-points[0][0],displacement:Math.hypot(points.at(-1)[0]-points[0][0],points.at(-1)[1]-points[0][1])};
}
function normalize(s){
  choice(s.mode,['stopping','bragg','track'],'mode');choice(s.material,['water','lead'],'material');stoppingPower(s.material,s.electronEnergyMeV);
  numeric(s.energyMeV,s.particle==='carbon'?100:50,s.particle==='carbon'?400:250,'energyMeV');const R=particleRange(s.energyMeV,s.particle);
  numeric(s.sobpWidthCm,.5,Math.min(10,R*.7),'sobpWidthCm');return flags(s);
}
export function mount(host,options={}){
  let state=normalize({mode:'stopping',material:'water',electronEnergyMeV:10,particle:'proton',energyMeV:150,sobpWidthCm:4,controls:true,...options}),dead=false;
  const ui=shell(host);let cachedKey='',cachedBragg;
  function set(opts={}){if(dead)return handle;state=normalize({...state,...opts});render();return handle;}
  function render(){
    const controlBox=document.createElement('div');ui.panels.replaceChildren();ui.controls.hidden=!state.controls;
    selectControl(controlBox,'주제','mode',[['stopping','저지능'],['bragg','브래그 피크·SOBP'],['track','비정·비적']],state,set);
    const g=svgPanel(ui.panels,'하전입자와 물질의 상호작용 그래프',360,330),h=svgPanel(ui.panels,'물리량과 모형 비교',360,330);
    if(state.mode==='stopping'){
      selectControl(controlBox,'물질','material',[['water','물'],['lead','납']],state,set);
      rangeControl(controlBox,'전자 에너지','electronEnergyMeV',1,100,1,'MeV',state,set);
      const a={x:54,y:57,w:274,h:202},X=e=>a.x+a.w*Math.log10(e)/2,Y=v=>a.y+a.h*(1-(Math.log10(v)+2)/4);
      txt(g,18,26,'전자 질량 저지능 · 로그 축',{'font-size':16,'font-weight':600});txt(g,54,44,'MeV·cm²/g',{'font-size':12});
      for(const e of [1,10,100]){line(g,X(e),a.y,X(e),259);txt(g,X(e),280,e,{'text-anchor':'middle'});}
      for(const v of [.01,.1,1,10,100]){line(g,a.x,Y(v),328,Y(v));txt(g,46,Y(v)+4,v,{'text-anchor':'end','font-size':12});}
      txt(g,186,306,'전자 운동에너지 (MeV)',{'text-anchor':'middle'});
      for(const [key,col]of [['collision',C.blue],['radiative',C.orange]]){
        poly(g,Array.from({length:101},(_,i)=>{const e=10**(i/50);return [X(e),Y(stoppingPower(state.material,e)[key])];}),col,2.5);
        for(const row of ESTAR[state.material])circle(g,X(row[0]),Y(row[key==='collision'?1:2]),3,col);
      }
      line(g,X(state.electronEnergyMeV),a.y,X(state.electronEnergyMeV),259,C.purple,{'stroke-dasharray':'4 3'});
      const p=stoppingPower(state.material,state.electronEnergyMeV);
      txt(h,20,32,state.material==='water'?'물 · 저원자번호 물질':'납 · 고원자번호 물질',{'font-size':16,'font-weight':600});
      [['충돌 저지능',p.collision,C.blue],['방사 저지능',p.radiative,C.orange],['총 질량 저지능',p.total,C.ink]].forEach(([name,v,col],i)=>{txt(h,20,90+i*58,name,{fill:col});txt(h,330,90+i*58,v.toFixed(3),{'text-anchor':'end','font-weight':600});});
      txt(h,20,278,'충돌: 여기·전리');txt(h,20,307,'방사: 제동복사');
      ui.status.textContent=`${state.electronEnergyMeV} MeV · 방사 저지능 / 충돌 저지능 = ${(p.radiative/p.collision).toFixed(3)}`;
      ui.note.textContent='NIST ESTAR 반올림 대표값 1·10·100 MeV(원 표 대비 약 15 % 수준). 점: 표 값, 선: 로그–로그 보간. 선밀도 저지능 변환은 밀도 곱셈. 정밀 선량 계산용 아님.';
    }else if(state.mode==='bragg'){
      const beam=`${state.particle}:${state.energyMeV}`;
      const bs={...state,beam},choices=[['proton:150','양성자 150 MeV'],['proton:200','양성자 200 MeV'],['carbon:290','탄소 290 MeV/u'],['carbon:400','탄소 400 MeV/u']];
      if(!choices.some(([k])=>k===beam))choices.push([beam,`${state.particle==='carbon'?'탄소':'양성자'} ${state.energyMeV} · 직접 값`]);
      selectControl(controlBox,'입자·에너지','beam',choices,bs,o=>{const [particle,e]=o.beam.split(':');set({particle,energyMeV:+e});});
      rangeControl(controlBox,'SOBP 폭','sobpWidthCm',.5,Math.min(10,particleRange(state.energyMeV,state.particle)*.7),.5,'cm',state,set);
      const key=[state.energyMeV,state.particle,state.sobpWidthCm].join('/');if(key!==cachedKey){cachedBragg=sobp(state.energyMeV,state.particle,state.sobpWidthCm);cachedKey=key;}
      const b=cachedBragg,xMax=Math.ceil(b.depths.at(-1)/5)*5,yMax=Math.ceil(Math.max(110,...b.doses)/20)*20;
      txt(g,18,25,'깊이–선량 · 물',{'font-size':16,'font-weight':600});
      const {X,Y}=axes(g,{y:55,h:205,xMax,yMax,xLabel:'깊이 (cm)',yLabel:'상대 선량 (%)',yTicks:4});
      node('rect',{x:X(b.targetStartCm),y:55,width:X(b.targetEndCm)-X(b.targetStartCm),height:205,fill:C.teal,opacity:.08},g);
      poly(g,b.depths.map((z,i)=>[X(z),Y(b.singleDoses[i])]),C.blue,2);
      poly(g,b.depths.map((z,i)=>[X(z),Y(b.doses[i])]),C.teal,2.5);
      txt(h,20,33,state.particle==='proton'?'양성자 · Bortfeld 일차 성분':'탄소 이온 · 정성적 확장 모형',{'font-size':16,'font-weight':600});
      line(h,20,70,46,70,C.blue,3);txt(h,54,75,'단일 에너지 · 최대값 100');
      line(h,20,109,46,109,C.teal,3);txt(h,54,114,'SOBP · 목표 선량 100');
      txt(h,20,167,`평균 비정 R₀ = ${b.rangeCm.toFixed(2)} cm`);txt(h,20,200,`비정 퍼짐 σ = ${b.sigmaCm.toFixed(3)} cm`);
      txt(h,20,233,`중첩 에너지층 ${b.energies.length}개`);txt(h,20,266,`평탄도 ±${b.flatnessPercent.toFixed(1)} %`);
      txt(h,20,308,state.particle==='carbon'?'핵파쇄 꼬리 미포함':'핵반응·이차 입자 미포함',{'font-size':13,fill:C.muted});
      ui.status.textContent=`${state.particle==='proton'?'양성자':'탄소'} ${state.energyMeV} ${state.particle==='proton'?'MeV':'MeV/u'} · SOBP 목표 ${b.targetStartCm.toFixed(2)}–${b.targetEndCm.toFixed(2)} cm`;
      ui.note.textContent='R = αEᵖ, 잔여 비정의 거듭제곱 저지능과 가우스 비정 퍼짐의 합성곱. SOBP는 음이 아닌 에너지층 가중치로 근사 평탄화. 탄소는 같은 일차 성분의 정성적 확장이며 임상 선량 예측 불가.';
    }else{
      selectControl(controlBox,'입자','particle',[['proton','양성자'],['carbon','탄소 이온']],state,o=>set({...o,energyMeV:o.particle==='proton'?150:290}));
      rangeControl(controlBox,'운동에너지','energyMeV',state.particle==='proton'?50:100,state.particle==='proton'?250:400,1,state.particle==='proton'?'MeV':'MeV/u',state,o=>{
        const R=particleRange(o.energyMeV,state.particle);set({...o,sobpWidthCm:Math.min(state.sobpWidthCm,Math.min(10,R*.7))});
      });
      const R=particleRange(state.energyMeV,state.particle),points=Array.from({length:49},(_,i)=>[i/48*R,.06*R*Math.sin(i*.57)*Math.sin(i/48*Math.PI)]),m=trackMetrics(points);
      txt(g,18,28,'비적 · 입자가 지나간 경로',{'font-size':16,'font-weight':600});
      const X=x=>35+290*x/R,Y=y=>134-290*y/R;
      poly(g,points.map(([x,y])=>[X(x),Y(y)]),C.orange,3);circle(g,35,134,5,C.blue);circle(g,325,134,5,C.orange);
      line(g,35,202,325,202,C.blue,2);line(g,35,193,35,211,C.blue,2);line(g,325,193,325,211,C.blue,2);
      txt(g,180,231,'투영 비정 · 진행축 방향 도달 깊이',{'text-anchor':'middle'});
      txt(g,35,108,'입사');txt(g,290,108,'정지');txt(g,20,297,'비적 길이 ≥ 변위 ≥ 투영 비정',{'font-size':14});
      txt(h,20,35,'서로 다른 길이의 정의',{'font-size':16,'font-weight':600});
      txt(h,20,93,`투영 비정 ${m.projectedRange.toFixed(2)} cm`);txt(h,20,139,`비적 길이 ${m.trackLength.toFixed(2)} cm`);
      txt(h,20,185,'CSDA 비정: ∫ dE/S(E)');txt(h,20,233,'비적: 상호작용의 공간적 궤적');
      txt(h,20,285,'경로 굴곡은 교육용 예시',{'font-size':13,fill:C.muted});
      ui.status.textContent=`물 속 비정 근사 ${R.toFixed(2)} cm · 비적 길이 / 투영 비정 ${(m.trackLength/m.projectedRange).toFixed(3)}`;
      ui.note.textContent='비적과 투영 비정의 기하학적 차이. 굴곡 경로는 결정론적 개념도이며 다중 산란 계산 결과가 아님. CSDA 비정과 투영 비정은 실제로 일치하지 않을 수 있음.';
    }
    syncControls(ui.controls,controlBox);
  }
  const handle={set,get state(){return {...state};},destroy(){if(dead)return;dead=true;cachedBragg=null;ui.root.remove();}};render();return handle;
}
