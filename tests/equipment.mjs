import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {kit} from '../data/science-kit/v1/index.js';
import {equipment,load,level,checkFit,seat} from '../equipment/v1/index.js';
test('one independently importable geometry for each tool',async()=>{
 assert.deepEqual(Object.keys(equipment).sort(),kit.tools.map(t=>t.id).sort());
 for(const [id,m] of Object.entries(equipment)){
  const d=await load(id);
  assert.equal(createHash('sha256').update(d).digest('hex'),m.sha256);
  assert.equal(Buffer.from(d).toString('ascii',0,4),'glTF');
  const b=Buffer.from(d),doc=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
  const nodes=new Set(doc.nodes.filter(n=>n.mesh!=null).map(n=>n.name));
  assert.equal(m.parts.length,nodes.size);
  for(const p of m.parts)assert(nodes.has(p.key),id+'/'+p.key);
  for(const p of m.ports)assert.equal(Math.hypot(...p.direction),1);
 }
 await assert.rejects(load('../invalid'));
});
test('volume, level and overfill',()=>{
 for(const id of ['pipette','flask']){
  const {inner_profile_mm:p,capacity_mL:v,mark_mm:y}=equipment[id].parameters;
  let sum=0;for(let i=1;i<p.length;i++){
   const [a,h]=p[i-1],[b,k]=p[i];sum+=32*Math.sin(Math.PI/32)*(k-h)*(a*a+a*b+b*b)/3000;
  }
  assert(Math.abs(sum-v)<1e-7);
  assert.equal(level(id,v),y);
  assert(level(id,v/2)<y);
  assert.throws(()=>level(id,v+.01));
 }
 assert.equal(level('cuvette',2),22.5);
 assert.throws(()=>level('cuvette',4.3));
});
test('alignment and incompatible use',()=>{
 assert.deepEqual(seat('photometer','cuvette'),[.071,.051,.01]);
 assert.throws(()=>seat('photometer','flask'));
 assert.throws(()=>checkFit('pipette',{aliquot:3}));
 assert.throws(()=>checkFit('objective',{objective:20}));
 assert.throws(()=>checkFit('resistor',{resistance:100}));
 assert.throws(()=>checkFit('cuvette',{path:2}));
 assert(checkFit('flask',{final:50}));
});
