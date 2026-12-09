// phedy-materials / cherenkov-sim / v1 — 외부 의존성 없는 ES 모듈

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

// CODATA electron rest energy; IAEA Radiation Oncology Physics (2005), Cherenkov condition.
// Water n=1.333: representative visible-light refractive index, wavelength dispersion omitted.
export const CHERENKOV_CONSTANTS=Object.freeze({restMeV:0.51099895,c:299792458});
export function cherenkov(kineticMeV=1,n=1.333){
  numeric(kineticMeV,0,100,'kineticMeV');numeric(n,1,2,'n');
  const gamma=1+kineticMeV/CHERENKOV_CONSTANTS.restMeV,beta=Math.sqrt(1-1/gamma**2);
  const thresholdMeV=n===1?Infinity:CHERENKOV_CONSTANTS.restMeV*(1/Math.sqrt(1-1/n**2)-1);
  const emits=n*beta>1+1e-12,thetaRad=emits?Math.acos(1/(n*beta)):null;
  return {beta,thresholdMeV,emits,thetaDeg:emits?thetaRad*180/Math.PI:null,
    wavefrontHalfAngleDeg:emits?90-thetaRad*180/Math.PI:null,lightSpeedMS:CHERENKOV_CONSTANTS.c/n,
    relativeYield:emits?1-1/(n*beta)**2:0};
}
function normalize(s){cherenkov(s.kineticMeV,s.n);return flags(s);}
export function mount(host,options={}){
  let state=normalize({kineticMeV:1,n:1.333,controls:true,animate:true,...options}),dead=false;const ui=shell(host);
  function set(opts={}){if(dead)return handle;state=normalize({...state,...opts});render();return handle;}
  function render(){
    const p=cherenkov(state.kineticMeV,state.n);const controlBox=document.createElement('div');ui.panels.replaceChildren();ui.controls.hidden=!state.controls;
    rangeControl(controlBox,'전자 운동에너지','kineticMeV',0,5,.01,'MeV',state,set);rangeControl(controlBox,'굴절률','n',1,2,.001,'',state,set);
    const g=svgPanel(ui.panels,'체렌코프 원뿔 파면의 축 단면',360,340),h=svgPanel(ui.panels,'문턱 에너지와 체렌코프 각',360,340);
    txt(g,18,27,'체렌코프 복사 · 원뿔의 축 단면',{'font-size':15,'font-weight':600});
    const tip=310,cy=161,q=state.n*p.beta;
    line(g,20,cy,340,cy,C.muted,{'stroke-dasharray':'5 4'});txt(g,237,287,'진행 방향 →',{'font-size':12});
    if(p.emits){
      const sinTheta=Math.sqrt(1-1/q**2),cosTheta=1/q;
      for(let i=1;i<=6;i++){
        const d=100*i/6,cx=tip-d,r=d/q;circle(g,cx,cy,r,'none',{stroke:'#aad4d9','stroke-width':1.3});
      }
      // Envelope from present particle position tangent to all earlier spherical wavefronts.
      const d=100,px=tip-d+d/q**2,py=cy-d/q*sinTheta;
      const slope=cosTheta/sinTheta,span=Math.min(230,85/slope);
      path(g,`M${tip-span} ${cy-span*slope} L${tip} ${cy} L${tip-span} ${cy+span*slope}`,C.teal,2.5);
      // Photon direction is NORMAL to the cone surface, at θ to the particle direction.
      const rayLength=Math.min(54,(337-px)/cosTheta,(py-65)/sinTheta);
      line(g,px,py,px+rayLength*cosTheta,py-rayLength*sinTheta,C.purple,3);
      if(state.animate && allowsMotion()){const photon=circle(g,0,0,3,C.purple);node('animateMotion',{path:`M${px} ${py} L${px+rayLength*cosTheta} ${py-rayLength*sinTheta}`,dur:'1.6s',repeatCount:'indefinite'},photon);}
      txt(g,28,307,`광자 방출각 θ = ${p.thetaDeg.toFixed(1)}°`,{'font-size':14,fill:C.purple});
      txt(g,28,328,`파면 반각 μ = 90° − θ = ${p.wavefrontHalfAngleDeg.toFixed(1)}°`,{'font-size':12,fill:C.teal});
      txt(g,18,53,'원: 과거 위치의 구면파 단면',{'font-size':12});
    }else{
      txt(g,180,274,'문턱 미만 · 원뿔 파면 없음',{'text-anchor':'middle','font-size':14});
    }
    circle(g,tip,cy,6,C.orange);txt(g,320,cy+4,'전자',{'font-size':12});
    txt(h,18,27,'속도 조건과 에너지 문턱',{'font-size':16,'font-weight':600});
    const rows=[['전자 속도 v/c',p.beta,C.orange],['매질 속 빛 속도 1/n',1/state.n,C.teal]];
    rows.forEach(([label,v,c],i)=>{const y=67+i*66;txt(h,20,y,label);node('rect',{x:20,y:y+12,width:300*v,height:18,fill:c},h);txt(h,335,y,v.toFixed(3),{'text-anchor':'end'});});
    txt(h,20,216,'문턱 운동에너지',{'font-size':14});txt(h,335,216,Number.isFinite(p.thresholdMeV)?`${p.thresholdMeV.toFixed(3)} MeV`:'∞',{'text-anchor':'end','font-weight':600});
    txt(h,20,255,'cos θ = 1/(nβ)',{'font-size':19,fill:C.purple});txt(h,20,291,'β = v/c · 방출 조건 nβ > 1',{'font-size':14});
    txt(h,20,322,'물 n = 1.333 → 전자 약 0.26 MeV',{'font-size':13});
    ui.status.textContent=`${p.emits?'체렌코프 복사 발생':'체렌코프 복사 없음'} · nβ = ${q.toFixed(4)}${p.emits?` · θ = ${p.thetaDeg.toFixed(2)}°`:''}`;
    ui.note.textContent='파면 반각과 광자 방출각은 서로 여각. 원뿔과 구면파는 고정 시각의 단면, 보라색 점은 광자 진행 방향의 강조. 굴절률의 파장 의존성·광량의 절대값·전자 감속 미포함.';
    syncControls(ui.controls,controlBox);
  }
  const handle={set,get state(){return {...state};},destroy(){if(dead)return;dead=true;ui.root.remove();}};render();return handle;
}
