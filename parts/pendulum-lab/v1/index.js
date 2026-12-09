import {mount as mountBench,svgEl,line,label,fmt,colors,rangeCheck,choiceCheck} from '../../lab-bench/v1/index.js';
export const defaults={length:1,amplitude:.17453292519943295,correction:'on',g:9.80665};
function validate(s){rangeCheck('length',s.length,.01,10);rangeCheck('amplitude',s.amplitude,0,Math.PI*.95);rangeCheck('g',s.g,.01,100);choiceCheck('correction',s.correction,['on','off']);}
// OpenStax University Physics Vol.1 §15.4; 정확한 이상 단진자 주기 4√(L/g)K(sin(θ0/2)).
// K(k)=π/[2 AGM(1,√(1-k²))]. 마찰 없는 고정 길이의 점질량.
export function period(options={}){const s={...defaults,...options};validate(s);if(s.correction==='off')return 2*Math.PI*Math.sqrt(s.length/s.g);let a=1,b=Math.cos(s.amplitude/2);for(let i=0;i<30;i++){const next=(a+b)/2;b=Math.sqrt(a*b);a=next;if(Math.abs(a-b)<1e-15)break;}return 2*Math.PI*Math.sqrt(s.length/s.g)/a;}
export const experiment={title:'단진자',subtitle:'줄 길이와 주기 · 작은 진폭 근사와 큰 진폭 보정',defaults,validate,
 controls:[{key:'length',label:'줄 길이 (m)',min:.1,max:3,step:.05},{key:'amplitude',label:'진폭 (rad)',min:0,max:1.3962634015954636,step:Math.PI/180,format:v=>`${fmt(v)} (${fmt(v*180/Math.PI)}°)`},{key:'correction',label:'큰 진폭 보정',type:'select',options:[['on','적용'],['off','작은 진폭 근사']]}],
 axes:{x:'줄 길이 (m)',y:'주기 (s)'},seriesKey:s=>JSON.stringify([s.amplitude,s.correction,s.g]),measure:s=>({x:s.length,y:period(s)}),
 readout:s=>[['이론 주기',fmt(period(s))+' s'],['작은 진폭 주기',fmt(2*Math.PI*Math.sqrt(s.length/s.g))+' s'],['보정 비',fmt(period({...s,correction:'on'})/period({...s,correction:'off'}))]],
 note:'줄의 질량·마찰 무시. θ₀는 평형 위치에서의 최대 각도. 멱 맞춤의 지수 0.5 확인.',
 draw(svg,s){const L=210*Math.sqrt(s.length/3),cx=320,cy=60,x=cx+L*Math.sin(s.amplitude),y=cy+L*Math.cos(s.amplitude);line(svg,240,55,400,55,colors.ink,{'stroke-width':5});line(svg,cx,cy,cx,cy+L,colors.muted,{'stroke-dasharray':'5 5'});const left=[cx-L*Math.sin(s.amplitude),y];svgEl(svg,'path',{d:`M${left[0]},${left[1]} A${L},${L} 0 0 0 ${x},${y}`,fill:'none',stroke:colors.grid,'stroke-width':3});line(svg,cx,cy,x,y,colors.ink,{'stroke-width':3});svgEl(svg,'circle',{cx:x,cy:y,r:17,fill:colors.green});svgEl(svg,'circle',{cx,cy,r:5,fill:colors.ink});label(svg,40,105,'L = '+fmt(s.length)+' m',{'font-size':19});label(svg,40,140,'θ₀ = '+fmt(s.amplitude)+' rad');label(svg,40,305,'T = '+fmt(period(s))+' s',{'font-size':20});label(svg,370,305,s.correction==='on'?'큰 진폭 보정 적용':'작은 진폭 근사');}
};
export function mount(el,options={}){return mountBench(el,{fit:'power',...options,experiment});}
