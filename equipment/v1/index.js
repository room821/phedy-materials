// Asset access and shape constraints only. No renderer, lesson state or network fetch.
import items from './catalog.js';
export const equipment=items;
function get(id){
 if(!Object.hasOwn(items,id))throw new RangeError('Unknown equipment');
 return items[id];
}
export async function load(id){
 const {model}=get(id);
 const {default:encoded}=await import(new URL(model,import.meta.url).href);
 return Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
}
// Coordinates returned here are mm measured from the model origin. No meniscus.
export function level(id,mL){
 if(!Number.isFinite(mL)||mL<0)throw new RangeError('mL');
 const {inner_profile_mm:p,capacity_mL,inner_width_mm,bottom_mm,depth_mm}=get(id).parameters;
 if(id==='cuvette'){
  const h=mL*1000/(inner_width_mm**2);
  if(h>depth_mm)throw new RangeError('overflow');
  return bottom_mm+h;
 }
 if(!p||mL>capacity_mL)throw new RangeError('unsupported or overflow');
 if(mL===capacity_mL)return p.at(-1)[1];
 let left=mL;
 for(let i=1;i<p.length;i++){
  const [a,h]=p[i-1],[b,k]=p[i];
  const volume=t=>{
   const r=a+t*(b-a);
   return 32*Math.sin(Math.PI/32)*(k-h)*t*(a*a+a*r+r*r)/3000;
  };
  if(left>volume(1)){left-=volume(1);continue;}
  let lo=0,hi=1;
  for(let j=0;j<48;j++){
   const mid=(lo+hi)/2;
   if(volume(mid)<left)lo=mid;else hi=mid;
  }
  return h+(k-h)*lo;
 }
 return p.at(-1)[1];
}
const fixed={pipette:['aliquot','capacity_mL'],flask:['final','capacity_mL'],
 cuvette:['path','path_cm'],objective:['objective','objective'],resistor:['resistance','resistance_ohm'],
 bob:['length','length_m'],slab:['thickness','thickness_cm']};
export function checkFit(id,inputs){
 const p=get(id).parameters;
 if(Object.hasOwn(fixed,id)){
  const [key,param]=fixed[id];
  if(Object.hasOwn(inputs,key)&&inputs[key]!==p[param])throw new RangeError(id+' requires '+key+'='+p[param]);
 }
 return true;
}
// Translation in glTF metres, no scale change. Only this mating pair has been checked.
export function seat(host,insert){
 if(host!=='photometer'||insert!=='cuvette')throw new RangeError('unverified joint');
 const a=get(host),b=get(insert);
 const [x,y,z]=a.ports.find(p=>p.id==='seat').xyz_mm;
 if(b.bounds_mm[1][0]-b.bounds_mm[0][0]>a.parameters.slot_mm||
    b.ports.find(p=>p.id==='in').xyz_mm[1]+y!==a.ports.find(p=>p.role==='light').xyz_mm[1])throw new RangeError('geometry mismatch');
 return [x/1000,y/1000,z/1000];
}
