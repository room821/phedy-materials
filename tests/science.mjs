import test from 'node:test';
import assert from 'node:assert/strict';
import {kit,run,find} from '../data/science-kit/v1/index.js';
import fs from 'node:fs';
const list=JSON.parse(fs.readFileSync('index.json')).materials;
test('catalog integrity',()=>{
 const ids=new Set(kit.tools.map(t=>t.id));
 for(const item of kit.models){
  for(const id of item.tools) assert(ids.has(id),id);
  for(const input of item.inputs) assert(input.unit && input.min<=input.value && input.value<=input.max);
  assert(Number.isFinite(run(item.id).value));
  assert.throws(()=>run(item.id,{unknown:1}));
  for(const input of item.inputs){
   for(const value of [input.min,input.max]) assert(Number.isFinite(run(item.id,{...(input.key==='final'?{aliquot:1}:{}),...(input.key==='vp'?{vs:1}:{}),[input.key]:value}).value));
   for(const value of [NaN,Infinity,'3',input.max+1,input.min-1]) assert.throws(()=>run(item.id,{[input.key]:value}));
  }
 }
 assert(find('큐벳').some(x=>x.id==='absorbance'));
 assert.equal(find('아동문학교육').length,0);
});
test('independent anchors',()=>{
 for(const [id,values,ref] of [
 ['spring',{extension:0.1,k:20},2],['pendulum',{length:1,g:9.81},2.00606668],
 ['current',{voltage:6,resistance:300},20],['dilution',{stock:1,aliquot:5,final:50},0.1],
 ['absorbance',{epsilon:100,path:1,concentration:0.01},1],['transmission',{absorbance:1},10],
 ['microscope',{ocular:10,objective:40},400],['field',{fieldNumber:20,objective:40},0.5],
 ['travel',{distance:120,speed:6},20],['arrivalGap',{distance:120,vp:6,vs:3},20],
 ['attenuation',{mu:0.2059,thickness:Math.log(2)/0.2059},50],['decay',{elapsed:12,halfLife:6},25]
 ])assert(Math.abs(run(id,values).value-ref)<1e-6,id);
 assert.throws(()=>run('dilution',{aliquot:10,final:5}));
 assert.throws(()=>run('arrivalGap',{vp:3,vs:5}));
});
test('catalog safety',()=>{
 assert(list.some(x=>x.id==='science-kit'));
 const blocked=list.flatMap(x=>x.unsupported_parts_ko||[]);
 assert.equal(blocked.length,147);
 for(const x of list)for(const name of x.unsupported_parts_ko||[])assert(!x.parts_ko.includes(name));
 assert(!JSON.stringify(list).includes('heart-conduction-real-3d'));
});
import {coefficient} from '../data/science-kit/v1/index.js';
test('material selection rejects unsupported energies and ambiguous edges',()=>{
 const data=JSON.parse(fs.readFileSync('data/photon-attenuation/v1/data.json'));
 for(const id of Object.keys(data.materials))for(const e of [30,60,100,150]){
  const {mu}=coefficient(data,id,e);
  assert(Math.abs(run('attenuation',{mu,thickness:Math.log(2)/mu}).value-50)<1e-8);
 }
 assert.equal(coefficient(data,'water',60).mu,0.2059);
 assert.throws(()=>coefficient(data,'water',61));
 assert.throws(()=>coefficient(data,'unknown',60));
 const rows=data.materials.lead.rows;
 const dup=rows.find((r,i)=>i&&r[0]===rows[i-1][0]);
 assert.throws(()=>coefficient(data,'lead',dup[0]*1000));
});
test('declared selections have existing GLB nodes or aliases',()=>{
 let checked=0;
 for(const x of list.filter(x=>x.kind==='model3d')){
  const bytes=fs.readFileSync(x.files.model.slice(0,-3));
  const gltf=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
  const names=new Set(gltf.nodes.map(n=>n.name));
  const parts=JSON.parse(fs.readFileSync(x.files.meta.slice(0,-2)+'json')).parts;
  for(const q of x.parts_ko){
   const keys=p=>[p.name_ko,p.name_en,...(p.aliases_ko||[])].filter(Boolean).map(k=>k.toLowerCase());
   const exact=parts.filter(p=>keys(p).includes(q.toLowerCase()));
   const matched=exact.length?exact:parts.filter(p=>keys(p).some(k=>k.includes(q.toLowerCase())));
   assert(matched.some(p=>p.nodes?.some(n=>names.has(n))),x.id+' / '+q);
   checked++;
  }
 }
 assert(checked>=4788);
});
test('HVL is a length and halves the incident beam',async()=>{
 const {halfValueLayer}=await import('../data/science-kit/v1/index.js');
 const data=JSON.parse(fs.readFileSync('data/photon-attenuation/v1/data.json'));
 for(const key of ['water','cortical-bone']){
  const h=halfValueLayer(data,key,60);
  assert.equal(h.unit,'cm');
  assert(Math.abs(run('attenuation',{mu:h.basis.mu,thickness:h.value}).value-50)<1e-9);
 }
 assert.throws(()=>halfValueLayer(data,'water',61));
});
