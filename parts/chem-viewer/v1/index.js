/** Chemistry material viewer v1 — dependency-free SVG, ES module.
 * All coordinates are Å. Crystal sites are expanded from the source basis,
 * half-open fractional cells prevent duplicated boundary atoms.
 * SVG is a depth-sorted projection, not a WebGL surface or quantum orbital.
 */
const NS = 'http://www.w3.org/2000/svg';
const COLORS = {H:'#e5e9ef',C:'#556175',N:'#426bdd',O:'#df5654',F:'#8ebf5a',Cl:'#60b574',Br:'#ad6044',I:'#956db1',P:'#e59a49',S:'#d7b944',Na:'#a084d1',K:'#a084d1',Cs:'#b698d6',Ca:'#8bba76',Mg:'#6fb99b',Cu:'#c48557',Fe:'#b98566',Zn:'#9baac9',Si:'#bda58f',Ge:'#9a9daa',Al:'#a9b6c2',Ag:'#b7c6d4',Au:'#d4b45a',Ni:'#8cb39a',Pb:'#8e99b3',W:'#7c9eac',Ti:'#8c9cb0',Co:'#ab83bc'};
const RADII = {H:.23,C:.37,N:.35,O:.34,F:.32,Cl:.45,Br:.48,I:.52,Na:.5,K:.57,Cs:.65,Ca:.52,Cu:.46,Fe:.45,Si:.46,S:.44,P:.44};
function node(name, attrs = {}, text) {const n=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;}
function finite(x) {return typeof x==='number'&&Number.isFinite(x);}
function repeatCount(n) {if(!Number.isInteger(n)||n<1||n>5)throw new RangeError('격자 반복은 1~5 정수입니다.');return n;}
export function fractionalToCartesian(f,vectors) {return [0,1,2].map(j=>f.reduce((a,x,i)=>a+x*vectors[i][j],0));}
export function buildCrystalScene(crystal, repeat=1) {
 const n=repeatCount(repeat),v=crystal.lattice_vectors_angstrom;
 if(!v||v.length!==3||v.some(a=>a.length!==3||a.some(x=>!finite(x))))throw new TypeError('격자 벡터가 올바르지 않습니다.');
 const atoms=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(const [si,s] of crystal.sites.entries()){
  if(s.fractional.length!==3||s.fractional.some(x=>!finite(x)||x<0||x>=1))throw new TypeError('분율좌표는 [0,1)입니다.');
  const p=fractionalToCartesian(s.fractional.map((x,a)=>x+[i,j,k][a]),v);
  atoms.push({id:atoms.length+1,element:s.element,x:p[0],y:p[1],z:p[2],occupancy:s.occupancy??1,site_index:si,cell:[i,j,k]});
 }
 const edges=[];
 // Outline every cell, deduplicating shared line segments.
 const keys=new Set();
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let mask=0;mask<8;mask++){
  const a=[i+(mask&1),j+((mask>>1)&1),k+((mask>>2)&1)];
  for(let d=0;d<3;d++)if(!(mask&(1<<d))){const b=[...a];b[d]++;const key=a.join(',')+'|'+b.join(',');if(!keys.has(key)){keys.add(key);edges.push([fractionalToCartesian(a,v),fractionalToCartesian(b,v)]);}}
 }
 return {atoms,bonds:[],cellEdges:edges,dimension:3,units:'angstrom',kind:'crystal',repeat:n,effectiveAtomCount:crystal.sites.reduce((a,s)=>a+(s.occupancy??1),0)*n**3};
}
export function buildMoleculeScene(record) {
 const structure=record.structure_3d||record.structure_2d;
 if(!structure)return {atoms:[],bonds:[],cellEdges:[],dimension:null,units:'angstrom',kind:'unavailable'};
 const ids=new Set(structure.atoms.map(a=>a.id));
 if(ids.size!==structure.atoms.length||structure.atoms.some(a=>![a.x,a.y,a.z].every(finite)))throw new TypeError('원자 좌표·ID가 올바르지 않습니다.');
 if(structure.bonds.some(b=>!ids.has(b.atom1)||!ids.has(b.atom2)))throw new TypeError('결합이 존재하지 않는 원자를 참조합니다.');
 return {...structure,cellEdges:[],kind:'molecule'};
}
// Principal axes give planar molecules a readable initial view without changing data.
function principalBasis(points) {
 const center=[0,1,2].map(i=>points.reduce((sum,p)=>sum+p[i],0)/points.length);
 const a=Array.from({length:3},()=>[0,0,0]),v=[[1,0,0],[0,1,0],[0,0,1]];
 for(const p of points){const q=p.map((x,i)=>x-center[i]);for(let i=0;i<3;i++)for(let j=0;j<3;j++)a[i][j]+=q[i]*q[j];}
 for(let iteration=0;iteration<24;iteration++){
  let p=0,q=1;for(const [i,j] of [[0,2],[1,2]])if(Math.abs(a[i][j])>Math.abs(a[p][q])){p=i;q=j;}
  if(Math.abs(a[p][q])<1e-10)break;
  const tau=(a[q][q]-a[p][p])/(2*a[p][q]),t=(tau>=0?1:-1)/(Math.abs(tau)+Math.sqrt(1+tau*tau)),c=1/Math.sqrt(1+t*t),sn=t*c,apq=a[p][q];
  a[p][p]-=t*apq;a[q][q]+=t*apq;a[p][q]=a[q][p]=0;
  for(let k=0;k<3;k++)if(k!==p&&k!==q){const kp=a[k][p],kq=a[k][q];a[k][p]=a[p][k]=c*kp-sn*kq;a[k][q]=a[q][k]=sn*kp+c*kq;}
  for(let k=0;k<3;k++){const kp=v[k][p],kq=v[k][q];v[k][p]=c*kp-sn*kq;v[k][q]=sn*kp+c*kq;}
 }
 const order=[0,1,2].sort((i,j)=>a[j][j]-a[i][i]),axes=order.map(i=>v.map(row=>row[i]));
 axes[2]=[axes[0][1]*axes[1][2]-axes[0][2]*axes[1][1],axes[0][2]*axes[1][0]-axes[0][0]*axes[1][2],axes[0][0]*axes[1][1]-axes[0][1]*axes[1][0]];
 return axes;
}
let serial=0;
export function mount(el, {data=null,repeat=1,representation='ballstick',hydrogens=true,highlightAtomIds=[],onPickAtom=null,onChange=null}={}) {
 if(!(el instanceof Element))throw new TypeError('mount의 첫 인자는 DOM 요소입니다.');
 const uid='chem-'+(++serial),svg=node('svg',{viewBox:'0 0 900 640',role:'img',tabindex:0,'aria-label':'화학 구조. 드래그 또는 방향키로 회전, 더하기·빼기로 확대·축소.','data-chem-viewer':uid});
 svg.style.cssText='display:block;width:100%;height:100%;min-height:260px;touch-action:none;user-select:none;outline-offset:-3px;';
 el.replaceChildren(svg);
 let record=null,scene={atoms:[],bonds:[],cellEdges:[]},rx=-.23,ry=.48,zoom=1,n=repeatCount(repeat),rep=representation,showH=hydrogens,high=new Set(highlightAtomIds),disposed=false,raf=0;
 const validateRep=r=>{if(!['ballstick','spacefill'].includes(r))throw new RangeError('보기는 ballstick 또는 spacefill입니다.');return r;};validateRep(rep);
 function setData(d,{repeat:rn=n,highlightAtomIds:hs=[]}={}){
  if(disposed)throw new Error('해제된 뷰어입니다.');
  const nn=repeatCount(rn);let next;
  if(d?.sites)next=buildCrystalScene(d,nn);
  else if(d?.symbol&&d?.atomic_number)next={atoms:[{id:1,element:d.symbol,x:0,y:0,z:0}],bonds:[],cellEdges:[],dimension:3,kind:'element_symbol'};
  else if(d)next=buildMoleculeScene(d);else next={atoms:[],bonds:[],cellEdges:[],kind:'unavailable'};
  record=d;scene=next;n=nn;high=new Set(hs);rx=scene.dimension===2?0:-.23;ry=scene.dimension===2?0:.48;zoom=1;schedule();onChange?.(getState());return api;
 }
 function getState(){return {id:record?.id??null,repeat:n,representation:rep,hydrogens:showH,atomCount:scene.atoms.length,dimension:scene.dimension??null,kind:scene.kind,effectiveAtomCount:scene.effectiveAtomCount??scene.atoms.length,rotation:[rx,ry],zoom};}
 function schedule(){if(!disposed&&!raf)raf=requestAnimationFrame(()=>{raf=0;draw();});}
 function draw(){
  if(disposed)return;
  svg.replaceChildren();const defs=node('defs');svg.append(defs);
  const shown=scene.atoms.filter(a=>showH||a.element!=='H');
  const points=[...shown.map(a=>[a.x,a.y,a.z]),...scene.cellEdges.flat()];
  if(!points.length){svg.append(node('text',{x:450,y:320,'text-anchor':'middle',fill:'#596674','font-size':20},'표시할 좌표가 없습니다'));return;}
  const mins=[0,1,2].map(j=>Math.min(...points.map(a=>a[j]))),maxs=[0,1,2].map(j=>Math.max(...points.map(a=>a[j]))),center=mins.map((a,j)=>(a+maxs[j])/2);
  const extent=Math.max(Math.hypot(...maxs.map((x,j)=>x-mins[j])),2.6),scale=475/extent*zoom;
  const basis=scene.kind==='molecule'&&scene.dimension===3?principalBasis(scene.atoms.map(a=>[a.x,a.y,a.z])):null;
  const rotate=p=>{let xyz=p.map((x,j)=>x-center[j]);if(basis)xyz=basis.map(axis=>axis.reduce((sum,x,j)=>sum+x*xyz[j],0));const [x,y,z]=xyz,a=x*Math.cos(ry)+z*Math.sin(ry),b=-x*Math.sin(ry)+z*Math.cos(ry);return [a,y*Math.cos(rx)-b*Math.sin(rx),y*Math.sin(rx)+b*Math.cos(rx)];};
  const project=p=>{const [x,y,z]=rotate(p);return [450+x*scale,320-y*scale,z];};
  for(const [a,b] of scene.cellEdges){const p=project(a),q=project(b);svg.append(node('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:'#adb9bb','stroke-width':1.15,opacity:.53}));}
  const atomMap=new Map(shown.map(a=>[a.id,a])),projected=new Map(shown.map(a=>[a.id,project([a.x,a.y,a.z])])),items=[];
  if(rep==='ballstick')for(const b of scene.bonds){const a=atomMap.get(b.atom1),c=atomMap.get(b.atom2);if(!a||!c)continue;
   const p=projected.get(a.id),q=projected.get(c.id),len=Math.hypot(q[0]-p[0],q[1]-p[1])||1,dir=[(q[0]-p[0])/len,(q[1]-p[1])/len],perp=[-dir[1],dir[0]],count=b.order>=3?3:b.order>=2?2:1;
   const ra=Math.max(2,(RADII[a.element]||.43)*scale),rb=Math.max(2,(RADII[c.element]||.43)*scale);if(len<=ra+rb)continue;
   for(let j=0;j<count;j++){const off=(j-(count-1)/2)*Math.max(3,scale*.10),mid=[(p[0]+q[0])/2+off*perp[0],(p[1]+q[1])/2+off*perp[1]],pa=[p[0]+off*perp[0]+dir[0]*ra*.98,p[1]+off*perp[1]+dir[1]*ra*.98],pb=[q[0]+off*perp[0]-dir[0]*rb*.98,q[1]+off*perp[1]-dir[1]*rb*.98];
    for(const [u,v,color] of [[pa,mid,COLORS[a.element]||'#8da2b8'],[mid,pb,COLORS[c.element]||'#8da2b8']])items.push({z:(p[2]+q[2])/2-.025,el:node('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:color,'stroke-width':Math.max(2,scale*.12),'stroke-linecap':'round',...(b.aromatic?{'stroke-dasharray':'4 3'}:{})})});
   }
  }
  for(const a of shown){const p=projected.get(a.id),base=RADII[a.element]||.43,r=Math.max(2,base*scale*(rep==='spacefill'?2.05:1)),col=record?.display_color&&scene.kind==='element_symbol'?record.display_color:COLORS[a.element]||'#8da2b8';
   const grad=node('radialGradient',{id:`${uid}-a${a.id}`,cx:'30%',cy:'25%',r:'78%'});grad.append(node('stop',{offset:'0%','stop-color':'#ffffff','stop-opacity':.86}),node('stop',{offset:'42%','stop-color':col}),node('stop',{offset:'100%','stop-color':col,'stop-opacity':.8}));defs.append(grad);
   const g=node('g',{'data-atom-id':a.id,'data-element':a.element,role:'button',tabindex:shown.length<=120?0:-1,'aria-label':`${a.element} 원자 ${a.id}${(a.occupancy??1)<1?', 점유율 '+a.occupancy:''}`,opacity:high.size&&!high.has(a.id)?.28:((a.occupancy??1)<1?.58:1)});
   const circle=node('circle',{cx:p[0],cy:p[1],r,fill:`url(#${uid}-a${a.id})`,stroke:high.has(a.id)?'#de7c3a':col,'stroke-width':high.has(a.id)?3:1});g.append(circle,node('title',{},`${a.element} #${a.id} · ${[a.x,a.y,a.z].map(x=>x.toFixed(3)).join(', ')} Å${a.cell?' · cell '+a.cell.join(','):''}${a.occupancy<1?' · 점유율 '+a.occupancy:''}`));
   if(r>11&&shown.length<160)g.append(node('text',{x:p[0],y:p[1]+Math.min(5,r*.19),'text-anchor':'middle',fill:['C','N','O','Br','I','Fe'].includes(a.element)?'#fff':'#273449','font-family':'system-ui,sans-serif','font-size':Math.min(18,r*.66),'font-weight':600,'pointer-events':'none'},a.element));
   const pick=()=>onPickAtom?.({...a,recordId:record?.id});g.addEventListener('click',pick);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}});items.push({z:p[2],el:g});
  }
  items.sort((a,b)=>a.z-b.z).forEach(x=>svg.append(x.el));
  // A physical scale bar shares the current projection scale; symbolic elements have no Å ruler.
  if(scene.kind!=='element_symbol'&&scene.dimension===3){
   const target=125/scale,power=10**Math.floor(Math.log10(target)),length=[1,2,5,10].map(x=>x*power).reduce((best,x)=>Math.abs(x-target)<Math.abs(best-target)?x:best,power),pixels=length*scale;
   svg.append(node('line',{x1:40,y1:594,x2:40+pixels,y2:594,stroke:'#54656f','stroke-width':2}),node('text',{x:40,y:620,fill:'#54656f','font-size':14},`${length.toPrecision(2).replace(/\.0$/,'')} Å`));
  }
  const label=scene.dimension===2?'2D 평면 도식 · 3D 좌표 없음':scene.kind==='element_symbol'?'원소의 상징 · 원자 경계는 개념도':scene.kind==='crystal'?`${n} × ${n} × ${n} · 반열린 세포 [0, 1)`:record?.coordinate_status==='rdkit_3d'?'RDKit 3D · SMILES에서 생성한 배좌':'PubChem 3D · 계산된 단일 배좌';
  svg.append(node('text',{x:860,y:620,'text-anchor':'end',fill:'#667777','font-size':13},label));
 }
 let pointer=null;
 const down=e=>{if(e.button!==0)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};svg.setPointerCapture(e.pointerId);};
 const move=e=>{if(!pointer||pointer.id!==e.pointerId)return;ry+=(e.clientX-pointer.x)*.009;rx+=(e.clientY-pointer.y)*.009;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};schedule();};
 const up=()=>{pointer=null;};
 const wheel=e=>{e.preventDefault();zoom=Math.max(.3,Math.min(3,zoom*Math.exp(-e.deltaY*.001)));schedule();};
 const key=e=>{if(e.target!==svg)return;const k=e.key;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0','Home'].includes(k)){e.preventDefault();if(k==='ArrowLeft')ry-=.1;if(k==='ArrowRight')ry+=.1;if(k==='ArrowUp')rx-=.1;if(k==='ArrowDown')rx+=.1;if(k==='+'||k==='=')zoom=Math.min(3,zoom*1.15);if(k==='-')zoom=Math.max(.3,zoom/1.15);if(k==='0'||k==='Home'){rx=-.23;ry=.48;zoom=1;}schedule();}};
 svg.addEventListener('pointerdown',down);svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);svg.addEventListener('wheel',wheel,{passive:false});svg.addEventListener('keydown',key);
 const api={svg,setData,getState,setRepeat(value){const rn=repeatCount(value);if(record?.sites)return setData(record,{repeat:rn});n=rn;return api;},setRepresentation(value){rep=validateRep(value);schedule();return api;},setHydrogens(value){showH=Boolean(value);schedule();return api;},setHighlightAtomIds(ids){high=new Set(ids);schedule();return api;},reset(){rx=scene.dimension===2?0:-.23;ry=scene.dimension===2?0:.48;zoom=1;schedule();return api;},exportSVG(){draw();return new XMLSerializer().serializeToString(svg);},dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);svg.removeEventListener('pointerdown',down);svg.removeEventListener('pointermove',move);svg.removeEventListener('pointerup',up);svg.removeEventListener('pointercancel',up);svg.removeEventListener('wheel',wheel);svg.removeEventListener('keydown',key);svg.remove();}};
 if(data)setData(data);else schedule();return api;
}
