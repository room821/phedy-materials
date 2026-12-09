import {mount as mountBench,svgEl,line,label,fmt,colors,rangeCheck} from '../../lab-bench/v1/index.js';
export const defaults={slitDistance:.00025,wavelength:550e-9,screenDistance:1,slitWidth:.00005};
function validate(s){rangeCheck('slitDistance',s.slitDistance,1e-6,.01);rangeCheck('wavelength',s.wavelength,100e-9,3000e-9);rangeCheck('screenDistance',s.screenDistance,.01,100);rangeCheck('slitWidth',s.slitWidth,0,s.slitDistance);}
export function spacing(options={}){const s={...defaults,...options};validate(s);return s.wavelength*s.screenDistance/s.slitDistance;}
// OpenStax University Physics Vol.3 §3.1–3.2, §4.3. 원거리, sinθ≈y/L。
export function intensity(y,options={}){const s={...defaults,...options};validate(s);if(!Number.isFinite(y))throw RangeError('스크린 위치: 유한한 수 필요');const theta=y/s.screenDistance,beta=Math.PI*s.slitWidth*theta/s.wavelength,alpha=Math.PI*s.slitDistance*theta/s.wavelength;return (Math.abs(beta)<1e-8?1:(Math.sin(beta)/beta)**2)*Math.cos(alpha)**2;}
export const experiment={title:'이중 슬릿 간섭',subtitle:'무늬 간격과 단일 슬릿 회절 포락선',defaults,validate,
 controls:[{key:'slitDistance',label:'슬릿 간격 (m)',min:.0001,max:.001,step:.00001},{key:'wavelength',label:'파장 (m)',min:380e-9,max:750e-9,step:10e-9,format:v=>`${fmt(v)} m`},{key:'screenDistance',label:'스크린 거리 (m)',min:.2,max:3,step:.1}],
 axes:{x:'스크린 거리 (m)',y:'무늬 간격 (m)'},seriesKey:s=>JSON.stringify([s.slitDistance,s.wavelength,s.slitWidth]),measure:s=>({x:s.screenDistance,y:spacing(s)}),
 readout:s=>[['이론 무늬 간격 Δy',fmt(spacing(s))+' m'],['슬릿 폭',fmt(s.slitWidth)+' m'],['첫 회절 최소 위치',s.slitWidth===0?'포락선 없음':fmt(s.wavelength*s.screenDistance/s.slitWidth)+' m']],
 note:'동일 세기·동일 위상 단색광. 원거리·작은 각도 근사 Δy = λL/d. 포락선은 단일 슬릿 sinc². 그림의 장치 길이는 도식적 배치, 스크린 위치 눈금은 m.',
 draw(svg,s){const dy=spacing(s),half=Math.min(8*dy,.15*s.screenDistance),X=y=>320+y/half*260;label(svg,35,30,'이중 슬릿 → 스크린',{'font-size':18});line(svg,80,58,80,90);line(svg,80,100,80,115);line(svg,80,125,80,157);line(svg,570,55,570,158,colors.blue,{'stroke-width':4});for(const y of [95,120]){line(svg,85,y,565,100,colors.green,{'stroke-width':1});line(svg,85,y,565,135,colors.orange,{'stroke-width':1});}label(svg,105,78,'d = '+fmt(s.slitDistance)+' m');label(svg,280,151,'L = '+fmt(s.screenDistance)+' m');
  for(let i=0;i<400;i++){const y=-half+2*half*i/399,I=intensity(y,s);svgEl(svg,'rect',{x:X(y),y:175,width:1.5,height:30,fill:colors.green,opacity:.03+.97*I});}
  let path='',env='';for(let i=0;i<=500;i++){const y=-half+2*half*i/500,b=Math.PI*s.slitWidth*y/(s.wavelength*s.screenDistance),E=Math.abs(b)<1e-8?1:(Math.sin(b)/b)**2;path+=(i?'L':'M')+X(y)+','+(285-65*intensity(y,s));env+=(i?'L':'M')+X(y)+','+(285-65*E);}
  line(svg,60,285,580,285,colors.muted,{'stroke-width':1});svgEl(svg,'path',{d:env,fill:'none',stroke:colors.orange,'stroke-width':2,'stroke-dasharray':'5 4'});svgEl(svg,'path',{d:path,fill:'none',stroke:colors.green,'stroke-width':2});label(svg,35,242,'I/I₀');for(const y of [-half,0,half])label(svg,X(y),309,fmt(y),{'text-anchor':'middle','font-size':13});label(svg,320,332,'스크린 위치 (m) · 점선: 회절 포락선',{'text-anchor':'middle','font-size':14});
 }};
export function mount(el,options={}){return mountBench(el,{...options,experiment});}
