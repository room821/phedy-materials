import {mount} from './index.js';
const $=id=>document.getElementById(id),base='../../../data/';
let E,G,M,C,L,byId,viewer,stage='molecule',selected={},rep='ballstick';
const defaults={element:'element:8',functional_group:'CHEBI:30879',molecule:'pubchem:962',unit_cell:'crystal:NaCl-rocksalt',lattice:'lattice:NaCl-rocksalt'};
const levels=['element','functional_group','molecule','unit_cell','lattice'];
const stageLabels={element:'01 / ELEMENT',functional_group:'02 / GROUP',molecule:'03 / MOLECULE',unit_cell:'04 / UNIT CELL',lattice:'05 / LATTICE'};
const texts={element:'원소 기호는 원자의 종류를 나타냅니다. 보이는 공은 원소의 상징이며 전자구름의 실제 경계가 아닙니다.',functional_group:'분류 자체에는 고정된 크기나 좌표가 없습니다. 예시 분자를 보여 주며, 주황색은 찾은 작용기 부분입니다.',molecule:'계산된 단일 배좌입니다. 실제 분자는 회전·진동하며, 용액에서는 여러 형태가 공존할 수 있습니다.',unit_cell:'분율좌표 [0,1)의 기저 원자만 표시합니다. 경계의 주기적 복제는 생략하므로 구가 모든 모서리에 나타나지는 않습니다. 선은 세포의 경계입니다.',lattice:'단위세포의 기저를 각 격자 벡터로 반복합니다. 선은 세포의 경계이며, 원자 사이의 화학 결합을 뜻하지 않습니다.'};
function rows(){return stage==='element'?E.elements:stage==='functional_group'?G.groups:stage==='molecule'?M.molecules:stage==='unit_cell'?C.crystals:L.nodes.filter(n=>n.level==='lattice');}
function optionText(r){return r.name_ko+' · '+(r.formula||r.symbol||r.name_en||r.id);}
function filterOptions(){const q=$('search').value.trim().toLocaleLowerCase(),list=rows().filter(r=>[r.name_ko,r.name_en,r.formula,r.id,r.symbol,r.pubchem_title,r.atomic_number,...(r.aliases_ko||[])].some(v=>String(v??'').toLocaleLowerCase().includes(q)));
 $('entity').replaceChildren();for(const r of list){const o=document.createElement('option');o.value=r.id;o.textContent=optionText(r);$('entity').append(o);}if(!list.length){const o=document.createElement('option');o.textContent='검색 결과 없음';o.value='';$('entity').append(o);$('entity').disabled=true;}else{$('entity').disabled=false;$('entity').value=list.some(r=>r.id===selected[stage])?selected[stage]:list[0].id;}$('matches').textContent=`${list.length} / ${rows().length}개 항목`;}
function fact(k,v){const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v??'자료 없음';div.append(dt,dd);$('facts').append(div);}
function link(text,url){const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function sourceLine(text,url){const p=document.createElement('div');p.append(url?link(text,url):document.createTextNode(text));$('source').append(p);}
function jumpButton(id,prefix=''){const target=byId.get(id);if(!target)return null;const b=document.createElement('button');b.className='link';b.textContent=prefix+target.name_ko;b.dataset.targetId=id;b.addEventListener('click',()=>go(target.ladder_level||target.level,id));return b;}
function moleculeLinks(r){for(const [host,ids,prefix] of [['primary-groups',r.primary_group_ids,''],['composition-links',r.element_ids,'← '],['crystal-links',r.child_ids,'→ ']]){const box=$(host);box.replaceChildren();for(const id of ids||[]){const b=jumpButton(id,prefix);if(b)box.append(b);}if(!box.children.length)box.textContent=host==='crystal-links'?'이 기준판에 연결된 결정이 없습니다.':'확인된 항목이 없습니다.';}}
function go(s,id){if(!levels.includes(s)||!byId.has(id))return;stage=s;selected[s]=id;$('search').value='';filterOptions();render();}
function stateFromHash(){try{const [s,id]=location.hash.slice(1).split('/').map(decodeURIComponent);if(levels.includes(s)&&byId.get(id)?.ladder_level===s){go(s,id);return true;}if(s==='lattice'&&byId.get(id)?.level===s){go(s,id);return true;}}catch{}return false;}
function render(){const r=byId.get(selected[stage]);if(!r)return;
 $('app').hidden=false;document.querySelectorAll('[data-stage]').forEach(b=>{const active=b.dataset.stage===stage;b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;});$('structure-panel').setAttribute('aria-labelledby','tab-'+stage);
 $('step-label').textContent=stageLabels[stage];$('title').textContent=r.name_ko;$('subtitle').textContent=r.name_en||r.id;$('picked').textContent='';$('facts').replaceChildren();$('source').replaceChildren();$('legend').replaceChildren();$('repeat-control').hidden=stage!=='lattice';
 $('molecule-relations').hidden=stage!=='molecule';
 if(stage==='molecule')moleculeLinks(r);
 let actual=r,highlight=[],note=texts[stage];
 if(stage==='functional_group'){actual=byId.get(r.exemplar_molecule_id);highlight=actual?.functional_group_matches.find(x=>x.group_id===r.id)?.atom_ids.flat()||[];fact('분류 번호',r.id);fact('연결 분자',r.member_count+'종');fact('상위 분류',r.parent_ids.length+'개');fact('예시',actual?.name_ko||'예시 분자 없음');sourceLine('ChEBI · '+r.id,'https://www.ebi.ac.uk/chebi/'+r.id);if(!highlight.length&&actual)note+=' 이 분류에는 부분구조 강조식이 없어 예시 전체를 표시합니다.';}
 else if(stage==='element'){fact('원자번호',r.atomic_number);fact('족 / 주기',`${r.group??'분리 행'} / ${r.period}`);fact('블록',r.block);fact('표준 원자량',r.atomic_weight??'표준값 없음');fact('전자배치',r.electron_configuration);fact('전기음성도',r.electronegativity_pauling);fact('상온 상태',({solid:'고체',liquid:'액체',gas:'기체'})[r.standard_state]||'예측·미확인');sourceLine('대한화학회 · 원소 이름','https://kchem.org/iupacname');sourceLine('CIAAW · 표준 원자량','https://ciaaw.org/abridged-atomic-weights.htm');sourceLine('PubChem · 원소 성질','https://pubchem.ncbi.nlm.nih.gov/periodic-table/');}
 else if(stage==='molecule'){fact('가장 가까운 분류',r.primary_group_ids.map(id=>byId.get(id)?.name_ko||id).join(' · ')||'확인된 분류 없음');fact('분자식',r.formula);fact('몰질량',r.molecular_weight+' g/mol');fact('총 형식전하',r.formal_charge);fact('PubChem CID',r.pubchem_cid);fact('ChEBI',r.chebi_id||'미확인');if(r.entity_kind==='disconnected_formula_unit')note='분리 이온·염의 조성 단위입니다. 독립된 기체 분자나 결정의 이온 배열을 뜻하지 않습니다. '+note;if(r.legacy_mol_links?.length)sourceLine('기존 분자 재료: '+[...new Set(r.legacy_mol_links.map(x=>x.mol_id))].join(', '));sourceLine('PubChem · 화학종 상세',r.source_url);if(r.chebi_id)sourceLine('ChEBI · 분류','https://www.ebi.ac.uk/chebi/'+r.chebi_id);}
 else{actual=stage==='lattice'?byId.get(r.id.replace('lattice:','crystal:')):r;const c=actual;fact('조성',c.formula);fact('공간군',`${c.space_group.symbol} · ${c.space_group.number}`);fact('a · b · c',`${c.cell.a} · ${c.cell.b} · ${c.cell.c} Å`);fact('α · β · γ',`${c.cell.alpha}° · ${c.cell.beta}° · ${c.cell.gamma}°`);fact('세포당 원자 수',c.effective_atom_count);sourceLine('격자상수의 출처',c.field_sources.cell);if(c.prototype_source_url)sourceLine('AFLOW · 대칭 프로토타입',c.prototype_source_url);if(c.notes_ko)note+=' '+c.notes_ko;}
 const n=stage==='lattice'?Number($('repeat').value):1;
 viewer.setData(actual||null,{repeat:n,highlightAtomIds:highlight});viewer.setRepresentation(rep);viewer.setHydrogens($('hydrogens').checked);
 if(actual?.coordinate_status==='rdkit_3d')note+=' '+actual.coordinate_note_ko;
 const state=viewer.getState();if(stage==='lattice')fact('전체 실효 원자 수',state.effectiveAtomCount);
 $('status').classList.toggle('flat',state.dimension===2||state.kind==='unavailable');$('status').textContent=state.kind==='element_symbol'?'원소 개념도':state.dimension===2?'2D · 3D 미제공':state.kind==='unavailable'?'좌표 없음':actual?.sites_model?'무질서 평균구조':actual?.coordinate_status==='rdkit_3d'?'3D · SMILES 생성':'3D 좌표';
 if(state.dimension===2)note+=' PubChem 3D가 제공되지 않아 2D 평면 도식을 표시합니다.';
 $('note').textContent=note;
 const atoms=actual?.sites||actual?.structure_3d?.atoms||actual?.structure_2d?.atoms||(actual?.symbol?[{element:actual.symbol}]:[]);const els=[...new Set(atoms.map(a=>a.element))];
 for(const symbol of els){const e=E.elements.find(x=>x.symbol===symbol),sp=document.createElement('span'),dot=document.createElement('i');dot.className='dot';dot.style.background=e?.display_color||'#8da2b8';sp.append(dot,document.createTextNode(symbol+' '+(e?.name_ko||'')));$('legend').append(sp);}
 const con=L.edges.filter(e=>e.zoom&&(e.source===r.id||e.target===r.id));const seen=new Set();$('connections').replaceChildren();
 for(const e of con){const id=e.source===r.id?e.target:e.source;if(seen.has(id))continue;seen.add(id);if(stage!=='molecule'&&seen.size>10)continue;const target=byId.get(id);if(!target)continue;const b=document.createElement('button');b.className='link';b.textContent=(e.target===id?'→ ':'← ')+target.name_ko;b.addEventListener('click',()=>go(target.ladder_level||target.level,id));$('connections').append(b);}
 $('connection-note').textContent=con.length?`연결된 항목 ${seen.size}개${stage!=='molecule'&&seen.size>10?' 중 10개 표시':''}. 작용기·분류 연결은 물리적 크기 순서를 뜻하지 않습니다.`:'이 기준판에 연결된 다른 단계의 항목이 없습니다.';
 history.replaceState(null,'','#'+stage+'/'+encodeURIComponent(r.id));
 document.title=r.name_ko+' · 화학 기준판';
}
async function init(){try{
 $('error').hidden=true;$('loading').hidden=false;
 [E,G,M,C,L]=await Promise.all(['chem-elements','chem-groups','chem-molecules','chem-crystals','chem-ladder'].map(async name=>(await import(base+name+'/v1/data.js')).default));
 byId=new Map([...E.elements,...G.groups,...M.molecules,...C.crystals,...L.nodes.filter(n=>n.level==='lattice')].map(x=>[x.id,x]));
 $('pdb-materials').replaceChildren();for(const m of M.legacy_pdb_materials||[]){const p=document.createElement('div');p.append(link(m.name_ko+' · '+m.pdb_id,m.source_url));const small=document.createElement('span');small.textContent=' — '+m.id+' · '+m.path+m.file;small.className='tiny';p.append(small);$('pdb-materials').append(p);}
 selected={...defaults,functional_group:G.groups.find(x=>x.name_en==='alcohol').id};
 viewer=mount($('viewport'),{onPickAtom:a=>{$('picked').textContent=` · ${a.element} #${a.id}${a.occupancy<1?' · 점유율 '+a.occupancy:''}`;}});
 if(!stateFromHash()){filterOptions();render();}$('loading').hidden=true;
 }catch(e){$('loading').hidden=true;$('app').hidden=true;$('error').hidden=false;$('error-detail').textContent='로컬 HTTP 서버에서 demo.html을 열고 out-data 폴더를 함께 제공해 주세요. '+e.message;}}
$('retry').addEventListener('click',()=>location.reload());
document.querySelectorAll('[data-stage]').forEach(b=>{b.addEventListener('click',()=>go(b.dataset.stage,selected[b.dataset.stage]));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const i=levels.indexOf(stage),next=e.key==='Home'?0:e.key==='End'?4:(i+(e.key==='ArrowRight'?1:4))%5;go(levels[next],selected[levels[next]]);$('tab-'+levels[next]).focus();}});});
$('search').addEventListener('input',filterOptions);$('entity').addEventListener('change',()=>{if($('entity').value){selected[stage]=$('entity').value;render();}});
$('reset').addEventListener('click',()=>viewer?.reset());
for(const r of ['ballstick','spacefill'])$(r).addEventListener('click',()=>{rep=r;viewer?.setRepresentation(r);for(const b of ['ballstick','spacefill'])$(b).setAttribute('aria-pressed',b===r);});
$('hydrogens').addEventListener('change',()=>viewer?.setHydrogens($('hydrogens').checked));
$('repeat').addEventListener('input',()=>{const n=$('repeat').value;$('repeat-value').textContent=`${n} × ${n} × ${n}`;if(stage==='lattice')render();});
window.addEventListener('hashchange',()=>{if(byId)stateFromHash();});
init();
