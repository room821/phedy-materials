// phedy-materials / xray-tube-sim / v1 — 외부 의존성 없는 ES 모듈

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

// CODATA: electron rest energy 510.99895 keV; e=1.602176634e-19 C; c=299792458 m/s.
// Diagnostic tube efficiency approximation η ≈ 9e-10 Z V (V in volts).
// Sources: IAEA Diagnostic Radiology Physics (2014), ch. 5; NIST X-Ray Transition Energies, W.
export const TUBE_CONSTANTS=Object.freeze({Z:74,e:1.602176634e-19,c:299792458,restKeV:510.99895,kEdgeKeV:69.525,kAlphaKeV:59.318});
export function tubePhysics(kV=100,mA=100){
  numeric(kV,40,150,'kV');numeric(mA,1,500,'mA');
  const gamma=1+kV/TUBE_CONSTANTS.restKeV,beta=Math.sqrt(1-1/gamma**2),efficiency=9e-10*TUBE_CONSTANTS.Z*kV*1000;
  // K-line fraction is a teaching assumption, NOT a measured spectrum or cross section.
  const characteristicShare=kV>TUBE_CONSTANTS.kEdgeKeV?.15*(1-TUBE_CONSTANTS.kEdgeKeV/kV):0;
  const inputPowerW=kV*mA;
  return {beta,speedMS:beta*TUBE_CONSTANTS.c,electronsPerSecond:mA/1000/TUBE_CONSTANTS.e,maxPhotonKeV:kV,
    minWavelengthNm:1.239841984/kV,inputPowerW,efficiency,heatFraction:1-efficiency,
    bremsFraction:efficiency*(1-characteristicShare),characteristicFraction:efficiency*characteristicShare,
    heatPowerW:inputPowerW*(1-efficiency),xrayPowerW:inputPowerW*efficiency,characteristicShare};
}
function normalize(s){tubePhysics(s.kV,s.mA);return flags(s);}
export function mount(host,options={}){
  let state=normalize({kV:100,mA:100,controls:true,animate:true,...options}),dead=false;const ui=shell(host);
  function set(opts={}){if(dead)return handle;state=normalize({...state,...opts});render();return handle;}
  function render(){
    const p=tubePhysics(state.kV,state.mA);const controlBox=document.createElement('div');ui.panels.replaceChildren();ui.controls.hidden=!state.controls;
    rangeControl(controlBox,'관전압','kV',40,150,1,'kV',state,set);rangeControl(controlBox,'관전류','mA',1,500,1,'mA',state,set);
    const g=svgPanel(ui.panels,'X선관 단면과 전자 가속',360,340),h=svgPanel(ui.panels,'입력 에너지의 열과 X선 분배',360,340);
    txt(g,18,27,'X선관 단면 · 텅스텐 표적',{'font-size':16,'font-weight':600});
    node('rect',{x:17,y:57,width:326,height:222,rx:55,fill:'#eff7fa',stroke:'#8aadb9','stroke-width':2},g);
    txt(g,43,77,'유리관 · 진공',{'font-size':12});
    path(g,'M96 111 L58 111 L58 205 L96 205',C.muted,8);txt(g,22,232,'집속컵',{'font-size':12});line(g,61,218,61,202,C.muted);
    path(g,'M69 143 L77 137 L85 149 L93 137 L101 149 L109 143',C.orange,3);txt(g,22,106,'음극 필라멘트',{'font-size':12});line(g,80,113,80,132,C.muted);
    node('ellipse',{cx:270,cy:155,rx:30,ry:70,fill:'#ccd3dd',stroke:C.muted,'stroke-width':2},g);
    line(g,270,85,249,225,C.orange,7);txt(g,218,76,'양극 표적',{'font-size':12});
    node('rect',{x:281,y:143,width:43,height:25,fill:'#9cabb9'},g);txt(g,261,252,'회전 양극',{'font-size':12});
    const rotor=node('g',{},g);line(rotor,263,112,277,198,'#7a899c',2);line(rotor,250,155,289,155,'#7a899c',2);
    if(state.animate && allowsMotion())node('animateTransform',{attributeName:'transform',type:'rotate',from:'0 270 155',to:'360 270 155',dur:'3s',repeatCount:'indefinite'},rotor);
    path(g,'M110 143 Q175 125 259 155',C.blue,1.5,{'stroke-dasharray':'4 4'});
    for(let i=0;i<Math.max(1,Math.round(state.mA/20));i++){
      const y=141+(i%3)*3,e=circle(g,110+(i*29)%143,y,2.5,C.blue);
      if(state.animate && allowsMotion()){e.setAttribute('cx',0);e.setAttribute('cy',0);node('animateMotion',{path:`M95 ${y} Q115 130 140 140 L259 155`,dur:`${(1.35/p.beta).toFixed(3)}s`,begin:`${-i*.17}s`,keyTimes:'0;0.35;1',keyPoints:'0;0.15;1',calcMode:'linear',repeatCount:'indefinite'},e);}
    }
    txt(g,119,192,'열전자 방출 → 가속',{'font-size':13});
    for(let i=0;i<3;i++){
      const d=`M259 155 L${192+i*20} 310`,color=i===1&&p.characteristicFraction>0?C.purple:C.teal;path(g,d,color,2);
      if(state.animate && allowsMotion()){const e=circle(g,0,0,3,color);node('animateMotion',{path:d,dur:'1.2s',begin:`${-i*.4}s`,repeatCount:'indefinite'},e);}
    }
    node('rect',{x:200,y:273,width:43,height:8,fill:'#88c2cd'},g);txt(g,165,270,'창',{'font-size':12});
    txt(g,18,324,'표적 충돌 → X선 · 열',{'font-size':13});
    txt(h,18,27,'입력 전자 에너지의 분배',{'font-size':16,'font-weight':600});
    const parts=[['열',p.heatFraction,C.orange],['제동 X선',p.bremsFraction,C.teal],['K 특성 X선',p.characteristicFraction,C.purple]];
    node('rect',{x:20,y:52,width:320*p.heatFraction,height:22,fill:C.orange},h);
    node('rect',{x:20+320*p.heatFraction,y:52,width:320*p.efficiency,height:22,fill:C.teal},h);
    parts.forEach(([label,f,col],i)=>{const y=111+i*36;circle(h,26,y-4,4,col);txt(h,38,y,label);txt(h,337,y,`${(f*100).toFixed(3)} %`,{'text-anchor':'end','font-weight':600});});
    txt(h,20,233,`입력 전력 ${(p.inputPowerW/1000).toFixed(2)} kW`);
    txt(h,20,263,`최대 광자 에너지 ${state.kV} keV`);
    txt(h,20,293,`Kα ${TUBE_CONSTANTS.kAlphaKeV} keV · K 문턱 69.525 keV`,{'font-size':12});
    txt(h,20,322,state.kV>TUBE_CONSTANTS.kEdgeKeV?'K 특성 X선 생성 가능':'K껍질 전리 문턱 미만',{'font-size':13,fill:C.purple});
    ui.status.textContent=`전자 속도 ${(p.beta).toFixed(3)} c · 초당 ${p.electronsPerSecond.toExponential(2)}개 · X선 효율 ${(p.efficiency*100).toFixed(3)} % · 약 99 % 열`;
    ui.note.textContent='전자 수는 관전류, 속도는 관전압에 대응. 입자 표시 밀도·시간·구조 비율은 도식적 축척. K 특성 X선과 제동 X선의 분배는 교육용 가정(에너지 비율). L 계열·여과·자기흡수 미포함.';
    syncControls(ui.controls,controlBox);
  }
  const handle={set,get state(){return {...state};},destroy(){if(dead)return;dead=true;ui.root.remove();}};render();return handle;
}
