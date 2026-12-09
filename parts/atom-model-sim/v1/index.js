// phedy-materials / atom-model-sim / v1 — 외부 의존성 없는 ES 모듈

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

// CODATA 2022: hc=1239.841984 eV nm, hbar=1.054571817e-34 J s.
// NIST ASD hydrogen ionization energy 13.5984346 eV (reduced-mass hydrogen).
export const ATOM_CONSTANTS=Object.freeze({bindingEV:13.5984346,hcEVnm:1239.841984,hbar:1.054571817e-34,airIndex:1.000277});
export function bohrEnergy(n){numeric(n,1,100,'n');if(!Number.isInteger(n))throw new RangeError('n: 정수 필요');return -ATOM_CONSTANTS.bindingEV/n**2;}
export function angularMomentum(n){bohrEnergy(n);return n*ATOM_CONSTANTS.hbar;}
export function photonTransition(upper,lower){
  const energyEV=bohrEnergy(upper)-bohrEnergy(lower);if(energyEV<=0)throw new RangeError('upper > lower 필요');
  const wavelengthNm=ATOM_CONSTANTS.hcEVnm/energyEV;
  return {energyEV,wavelengthNm,airWavelengthNm:wavelengthNm/ATOM_CONSTANTS.airIndex};
}
// Rutherford dσ/dΩ ∝ csc^4(θ/2). 각도 구간 수는 dΩ=2π sinθ dθ 적분.
// ∫ sinθ csc^4(θ/2)dθ = -2 cot²(θ/2). 최소 수용각 없이 총확률 정규화 불가능.
export function rutherfordDifferential(thetaDeg){numeric(thetaDeg,.001,180,'thetaDeg');return 1/Math.sin(thetaDeg*Math.PI/360)**4;}
export function rutherfordBins(edges=[1,5,10,20,45,90,180],total=1000000){
  numeric(total,1,1e9,'total');if(edges.length<2)throw new RangeError('구간 2개 이상 필요');
  edges.forEach((e,i)=>{numeric(e,0.001,180,'edge');if(i&&e<=edges[i-1])throw new RangeError('edge: 오름차순 필요');});
  const cot2=d=>1/Math.tan(d*Math.PI/360)**2,den=cot2(edges[0])-cot2(edges.at(-1));
  return edges.slice(0,-1).map((a,i)=>({from:a,to:edges[i+1],probability:(cot2(a)-cot2(edges[i+1]))/den,count:total*(cot2(a)-cot2(edges[i+1]))/den}));
}
// 바닥상태 수소에 충돌 전자가 전달할 수 있는 에너지. 광자 연속 흡수 모형 아님.
export function collisionOutcome(incidentEV){
  numeric(incidentEV,0,1000,'incidentEV');const I=ATOM_CONSTANTS.bindingEV;
  if(incidentEV>=I)return {kind:'ionization',level:null,transferEV:I,ejectedEV:incidentEV-I};
  let n=1;for(let k=2;k<=100;k++)if(I*(1-1/k**2)<=incidentEV+1e-10)n=k;
  return {kind:n===1?'elastic':'excitation',level:n,transferEV:I*(1-1/n**2),ejectedEV:0};
}
function normalize(s){
  choice(s.stage,['thomson','rutherford','bohr','ionization'],'stage');
  bohrEnergy(s.upperN);bohrEnergy(s.lowerN);numeric(s.upperN,2,6,'upperN');numeric(s.lowerN,1,5,'lowerN');
  photonTransition(s.upperN,s.lowerN);choice(s.direction,['emission','absorption'],'direction');numeric(s.incidentEV,0,20,'incidentEV');return flags(s);
}
export function mount(host,options={}){
  let state=normalize({stage:'thomson',upperN:3,lowerN:2,direction:'emission',incidentEV:10.2,controls:true,animate:true,...options});
  const ui=shell(host);let dead=false;
  function set(opts={}){if(dead)return handle;const next=normalize({...state,...opts});state=next;render();return handle;}
  function atom(g,n=1){
    for(let k=1;k<=3;k++)circle(g,175,145,32*k,'none',{stroke:C.grid,'stroke-width':1.5});
    circle(g,175,145,10,C.orange);txt(g,175,149,'+',{'text-anchor':'middle',fill:'#fff'});
    const e=circle(g,175+32*Math.min(n,3),145,5,C.blue);
    if(state.animate && allowsMotion())node('animateTransform',{attributeName:'transform',type:'rotate',from:'0 175 145',to:'360 175 145',dur:'6s',repeatCount:'indefinite'},e);
  }
  function render(){
    const controlBox=document.createElement('div');ui.panels.replaceChildren();ui.controls.hidden=!state.controls;
    selectControl(controlBox,'단계','stage',[['thomson','1 · 톰슨'],['rutherford','2 · 러더퍼드'],['bohr','3 · 보어'],['ionization','4 · 여기·전리']],state,set);
    const g=svgPanel(ui.panels,'원자 모형과 입자 상호작용',360,320);
    const h=svgPanel(ui.panels,'모형의 수치와 에너지 비교',360,320);
    if(state.stage==='thomson'){
      txt(g,18,28,'톰슨 · 건포도 푸딩 모형',{'font-size':16,'font-weight':600});circle(g,180,163,106,'#fae9d9',{stroke:'#ce9760'});
      for(let i=0;i<12;i++){const a=i*2.4,r=30+((i*37)%62);txt(g,180+Math.cos(a)*r,167+Math.sin(a)*r,'+',{'text-anchor':'middle',fill:C.orange,'font-size':18});}
      for(const [x,y] of [[130,120],[223,124],[157,196],[235,188],[179,151]]){circle(g,x,y,7,C.blue);txt(g,x,y+4,'−',{'text-anchor':'middle',fill:'#fff'});}
      txt(g,180,294,'양전하에 박힌 전자',{'text-anchor':'middle'});
      txt(h,20,40,'양전하의 연속 분포',{'font-size':17,'font-weight':600});
      txt(h,20,84,'전자: 음전하');txt(h,20,116,'원자 전체: 전기적 중성');
      txt(h,20,176,'예상: 알파 입자의 작은 편향');path(h,'M25 220 Q180 208 330 220',C.orange,3);
      txt(h,20,275,'한계: 큰 산란각의 설명 부족');
      ui.status.textContent='1904 · 양전하의 연속 분포와 전자';ui.note.textContent='역사적 모형 · 실제 원자의 전하 분포와 다른 개념도';
    }else if(state.stage==='rutherford'){
      txt(g,18,28,'러더퍼드 · 알파 입자 산란',{'font-size':16,'font-weight':600});
      node('rect',{x:173,y:52,width:12,height:205,fill:'#ead08d'},g);txt(g,178,285,'얇은 금박',{'text-anchor':'middle'});
      for(let i=0;i<9;i++){
        const y=70+i*20;line(g,24,y,177,y,C.orange,{'stroke-width':1.4});
        const d=`M24 ${y} L177 ${y} L333 ${y+(i-4)*1.3}`;path(g,d,C.orange,1.4);
        if(state.animate && allowsMotion()){const e=circle(g,24,y,2.8,C.orange);node('animateMotion',{path:d,dur:`${2+i*.13}s`,repeatCount:'indefinite'},e);e.setAttribute('cx',0);e.setAttribute('cy',0);}
      }
      path(g,'M24 157 L178 157 Q210 157 227 90 L240 48',C.purple,2);
      path(g,'M24 165 L178 165 Q195 165 170 192 L112 239',C.purple,2);
      txt(g,20,310,'보라색: 드문 큰 각 경로의 강조',{'font-size':12,fill:C.purple});
      const bins=rutherfordBins(),max=Math.log10(1e6);
      txt(h,18,26,'산란각 구간별 기대 입자 수',{'font-size':15,'font-weight':600});
      bins.forEach((b,i)=>{const y=56+i*36;txt(h,14,y+12,`${b.from}–${b.to}°`,{'font-size':12});
        node('rect',{x:82,y,width:190*Math.log10(Math.max(1,b.count))/max,height:17,fill:i<2?C.orange:C.purple},h);txt(h,342,y+13,Math.round(b.count).toLocaleString('ko-KR'),{'text-anchor':'end','font-size':12});});
      txt(h,18,289,'막대 길이: log₁₀(입자 수)',{'font-size':12});txt(h,18,309,'수용각 1–180° · 합계 10⁶개',{'font-size':12});
      ui.status.textContent=`dσ/dΩ ∝ 1/sin⁴(θ/2) · 90° 이상 ${(bins.at(-1).probability*100).toFixed(4)} %`;
      ui.note.textContent='각도 구간 수 = 미분 단면적 × 입체각의 적분. 1° 이상 산란 사건 내 조건부 분포. 금박의 전체 투과율은 미계산. 그림의 큰 각 경로는 확대 강조.';
    }else if(state.stage==='bohr'){
      selectControl(controlBox,'전이 상위 준위','upperN',[[2,'n = 2'],[3,'n = 3'],[4,'n = 4'],[5,'n = 5'],[6,'n = 6']].filter(([n])=>n>state.lowerN),state,o=>set({upperN:+o.upperN}));
      selectControl(controlBox,'광자','direction',[['emission','방출'],['absorption','흡수']],state,set);
      txt(g,18,28,'보어 · 수소 원자',{'font-size':16,'font-weight':600});atom(g,state.direction==='emission'?state.upperN:state.lowerN);
      const wave=Array.from({length:25},(_,i)=>[277+i*2.6,150+4*Math.sin(i*Math.PI/3)]);
      poly(g,wave,C.purple,2);txt(g,276,125,state.direction==='emission'?'방출 광자':'흡수 광자',{'font-size':12,fill:C.purple});
      path(g,state.direction==='emission'?'M333 143 L340 150 L333 157':'M284 143 L277 150 L284 157',C.purple,2);
      if(state.animate && allowsMotion()){const photon=circle(g,277,150,3,C.purple);motion(photon,2,{attributeName:'cx',from:state.direction==='emission'?277:340,to:state.direction==='emission'?340:277});}
      txt(g,180,266,'궤도 반지름: 도식적 축척',{'text-anchor':'middle','font-size':12});txt(g,180,297,'각운동량 L = nℏ = nh/2π',{'text-anchor':'middle','font-weight':600});
      const levels=[1,2,3,4,5,6],Y=n=>48+210*(-bohrEnergy(n))/ATOM_CONSTANTS.bindingEV;
      txt(h,18,25,'에너지 준위 (eV)',{'font-size':15,'font-weight':600});
      levels.forEach(n=>{const labelY=n===1?Y(n)+4:152-(n-2)*22;line(h,26,Y(n),200,Y(n),C.blue);path(h,`M200 ${Y(n)} L220 ${labelY-4}`,C.grid,1);txt(h,225,labelY,`n=${n}  ${bohrEnergy(n).toFixed(2)}`,{'font-size':12});});
      const [a,b]=state.direction==='emission'?[state.upperN,state.lowerN]:[state.lowerN,state.upperN];
      line(h,115,Y(a),115,Y(b),C.orange,{'stroke-width':3});const s=Y(b)>Y(a)?1:-1;path(h,`M109 ${Y(b)-s*9} L115 ${Y(b)} L121 ${Y(b)-s*9}`,C.orange,3);
      if(state.animate && allowsMotion()){const e=circle(h,115,Y(a),4,C.orange);motion(e,2,{attributeName:'cy',from:Y(a),to:Y(b)});}
      const p=photonTransition(state.upperN,state.lowerN);
      txt(h,18,295,`${a} → ${b} · 광자 ${p.energyEV.toFixed(3)} eV`,{'font-size':14});
      ui.status.textContent=`${state.direction==='emission'?'방출':'흡수'} 파장 ${p.wavelengthNm.toFixed(2)} nm (진공) · ${p.airWavelengthNm.toFixed(1)} nm (표준 공기 근사)`;
      ui.note.textContent='Eₙ = −13.5984/n² eV · 전이 에너지 ΔE = hc/λ. 궤도는 역사적 보어 모형이며 전자 확률분포가 아님. 상위 궤도는 세 원으로 압축 표시.';
    }else{
      rangeControl(controlBox,'입사 전자 에너지','incidentEV',0,20,.1,'eV',state,set);
      txt(g,18,28,'들뜸(여기)과 전리(이온화)',{'font-size':16,'font-weight':600});
      const result=collisionOutcome(state.incidentEV);atom(g,result.level||1);
      path(g,'M20 145 L130 145',C.orange,3);txt(g,20,109,'충돌 전자',{'font-size':12});
      if(result.kind==='ionization'){path(g,'M207 145 L337 84',C.blue,3);txt(g,254,62,'탈출 전자');}
      txt(g,180,294,result.kind==='ionization'?'결합 전자의 탈출':result.kind==='excitation'?`결합 유지 · n = ${result.level}`:'여기 문턱 미만',{'text-anchor':'middle','font-weight':600});
      txt(h,20,40,'바닥상태 수소의 에너지 문턱',{'font-size':15,'font-weight':600});
      const entries=[['첫 여기',ATOM_CONSTANTS.bindingEV*.75,C.teal],['전리',ATOM_CONSTANTS.bindingEV,C.purple],['입사 전자',state.incidentEV,C.orange]];
      entries.forEach(([label,e,c],i)=>{const y=90+i*65;txt(h,20,y,label);node('rect',{x:20,y:y+10,width:e/20*300,height:15,fill:c},h);txt(h,320,y,`${e.toFixed(3)} eV`,{'text-anchor':'end'});});
      const labels={elastic:'탄성 충돌 영역',excitation:'여기 가능',ionization:'전리 가능'};
      ui.status.textContent=`${labels[result.kind]} · ${result.kind==='ionization'?`전리 후 여분 에너지 ${result.ejectedEV.toFixed(3)} eV`:`선택된 여기 에너지 ${result.transferEV.toFixed(3)} eV`}`;
      ui.note.textContent='충돌 전자의 에너지 전달 가능성 비교. 가능한 결합 준위 중 가장 높은 준위를 예시. 실제 충돌 확률·산란·잔여 에너지 분배는 생략. 광자 흡수는 준위 차이와 일치할 때만 가능.';
    }
    syncControls(ui.controls,controlBox);
  }
  const handle={set,get state(){return {...state};},destroy(){if(dead)return;dead=true;ui.root.remove();}};render();return handle;
}
