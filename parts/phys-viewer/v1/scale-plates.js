/* Original UI: CC BY 4.0. Individual asset rights are in phys-scales metadata. */
const make=(tag,attrs={},...children)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);for(const c of children.flat())if(c!=null)n.append(c instanceof Node?c:String(c));return n;};
const kinds={'observation':'관측 영상','panorama-observation':'안에서 본 광학 관측','CMB-observation':'가장 먼 빛 · CMB 관측','measured-density-fit':'전자 산란 적합 밀도','coordinate-surface-and-TEM':'실제 캡시드 좌표 · TEM','calculated-distance':'실제 크기 비율 계산','calculated-probability':'확률 밀도 계산','coordinate-render':'기존 3D 좌표','segmentation-render':'FIB-SEM 분할','anatomy-model-render':'기존 해부 모형','calculated-orbits':'JPL 값으로 계산'};
const cellModels=new Set(['cell-animal-diagram-3d','cell-jurkat-real-3d']);
// Shared npm models: never resolve these against the dataset's assets directory.
export async function loadCellModel(id){
 if(!cellModels.has(id))throw new Error('지원하지 않는 세포 모델입니다.');
 const base=new URL('../../../models/'+id.replace(/-3d$/,'')+'/v1/',import.meta.url);
 const [{default:encoded},{default:meta}]=await Promise.all([import(new URL(id+'.glb.js',base).href),import(new URL('meta.js',base).href)]);
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
 if(meta.id!==id||new DataView(bytes.buffer).getUint32(0,true)!==0x46546c67)throw new Error('세포 모델 형식 오류');
 return {buffer:bytes.buffer,meta};
}
export function scalePair(row,base){
 const m=row.model,pair=make('div',{class:'pair scale-pair','data-entity-id':row.entity_id});
 const url=p=>new URL('phys-scales/v1/'+p,base).href;
 function plate(asset,label){
  const f=make('figure',{class:'scale-plate','data-entity-id':row.entity_id});
  f.append(make('figcaption',{class:'eyebrow'},label));
  if(asset){
   const alt=label+' · '+row.name_ko+' · '+(asset.caption_ko||asset.processing_ko||'');
   f.append(make('a',{href:url(asset.path),target:'_blank',rel:'noopener','aria-label':label+' 그림 크게 보기'},make('img',{src:url(asset.path),alt,width:'480',height:'360',decoding:'async'})));
   f.append(make('p',{class:'plate-caption'},asset.caption_ko||asset.processing_ko));
   if(asset.credit)f.append(make('p',{class:'source'},asset.credit));
   if(asset.source_url)f.append(make('a',{class:'source',href:asset.source_url,target:'_blank',rel:'noopener'},'자료 출처'));
   if(asset.license)f.append(make('p',{class:'source'},asset.license_url?make('a',{href:asset.license_url,target:'_blank',rel:'noopener'},asset.license):asset.license));
  }else{
   f.append(make('div',{class:'missing-art'},make('strong',{},'사실 그림 없음'),make('p',{},row.id.endsWith(':planck')?'볼 수 있는 물체가 아닌 이론적 길이입니다.':row.id.endsWith(':observable')?'관측 가능한 우주 전체의 바깥 모습은 촬영할 수 없습니다.':'이 단계에 사용할 사실 그림을 수록하지 않았습니다.')));
  }
  return f;
 }
 pair.append(plate(m.schematic_asset,'도식 · 구조와 크기'),plate(m.fact_asset,'사실 · '+(kinds[m.fact_asset?.kind]||'자료 없음')));
 if(m.replacement_slot){const slot=m.replacement_slot;pair.append(make('p',{class:'source bio-reference replacement-slot'},slot.label_ko+' · 현재 HeLa FIB-SEM 유지'));}
 if(m.related_material_ids?.some(id=>cellModels.has(id))){
  const details=make('details',{class:'source bio-reference'},make('summary',{},'세포 3D 원자료'));
  for(const [i,id] of m.related_material_ids.entries()){
   if(!cellModels.has(id))continue;
   const button=make('button',{type:'button'},(i?'사실':'도식')+' GLB 내려받기'),status=make('span',{'aria-live':'polite'});
   button.addEventListener('click',async()=>{button.disabled=true;status.textContent=' 불러오는 중…';try{const {buffer}=await loadCellModel(id),href=URL.createObjectURL(new Blob([buffer],{type:'model/gltf-binary'})),a=make('a',{href,download:id+'.glb'});a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);status.textContent=' 준비 완료';}catch(e){status.textContent=' '+e.message;}finally{button.disabled=false;}});
   details.append(button,status);
  }
  pair.append(details);
 }
 for(const ref of m.review3_material_links||[])if(ref.status==='available-in-sibling-review3-in-progress')pair.append(make('a',{class:'source bio-reference',href:ref.url,target:'_blank',rel:'noopener'},ref.label_ko+' · 별도 기준판 검수 진행 중'));
 return pair;
}

export function neighboringComparison(rows,row){
 const index=rows.indexOf(row),neighbor=rows[index?index-1:1];
 const [small,large]=[row,neighbor].sort((a,b)=>a.value_si-b.value_si),ratio=large.value_si/small.value_si;
 const d=300/ratio,tiny=d<1,box=make('section',{class:'neighbor-comparison','aria-label':'이웃 두 단계의 길이 비교'});
 box.append(make('h3',{},'이웃 두 단을 같은 눈금에 겹치기'),make('p',{class:'muted'},`${large.name_ko}의 기준 길이는 ${small.name_ko}의 약 ${ratio.toLocaleString('ko-KR',{maximumSignificantDigits:4})}배입니다.`));
 const art=make('div',{class:'comparison-art'});
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 art.innerHTML=`<svg viewBox="0 0 500 390" role="img" aria-label="${esc(small.name_ko)}와 ${esc(large.name_ko)} 길이의 같은 눈금 비교"><circle cx="190" cy="170" r="150" fill="#dfeae3" stroke="#8bb3a6"/><circle cx="190" cy="170" r="${d/2}" fill="#db9846"/><path d="M40 335H340" stroke="#285e55" stroke-width="2"/><path d="M40 327v16M340 327v16" stroke="#285e55"/><path d="M${190-d/2} 170h${d}" stroke="#db9846" stroke-width="2"/>${tiny?'<circle cx="190" cy="170" r="9" fill="none" stroke="#db9846" stroke-dasharray="2 3"/>':''}<path d="M200 170H365" stroke="#db9846"/><text x="368" y="166" font-size="12" fill="#243e3c">작은 단계</text><text x="368" y="186" font-size="11" fill="#637971">${d.toPrecision(3)} px</text><text x="190" y="366" text-anchor="middle" font-size="12" fill="#243e3c">큰 단계의 기준 길이 = 300 px</text><text x="190" y="65" text-anchor="middle" font-size="11" fill="#637971">지름으로 환산한 길이 비교</text></svg>`;
 box.append(art,make('p',{class:'source'},`${small.name_ko} → ${large.name_ko} · 원의 지름과 막대 길이는 기준 길이에 비례합니다. 원은 실물 형태가 아닌 길이의 표현입니다.${tiny?' 작은 길이는 1픽셀 미만입니다. 점선 원은 위치 안내이며 실제 크기가 아닙니다.':''}`));
 return box;
}
