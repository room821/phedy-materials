// SVG geographic material. Local ES modules only; no CDN or runtime dependencies.
import { geoPath, geoNaturalEarth1, geoConicConformal, geoGraticule10, geoArea } from './vendor/d3-geo.js';

const NS = 'http://www.w3.org/2000/svg';
const WIDTH = 960, HEIGHT = 560;
const number = new Intl.NumberFormat('ko-KR', {maximumFractionDigits: 2});
const name = r => r?.name_ko || r?.name_en || '이름 미상';
const clone = o => JSON.parse(JSON.stringify(o));

function element(tag, attrs = {}, text = '') {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) e.setAttribute(k, v);
  if (text !== '') e.textContent = text;
  return e;
}
function svgElement(tag, attrs = {}, text = '') {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) e.setAttribute(k, v);
  if (text !== '') e.textContent = text;
  return e;
}

/** D3 uses clockwise outer rings on the sphere. Normalize copies, never source data. */
export function forProjection(geometry) {
  if (!geometry || !['Polygon', 'MultiPolygon'].includes(geometry.type)) return geometry;
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const result = polys.map(coordinates => {
    if (geoArea({type:'Polygon', coordinates}) > 2 * Math.PI) return coordinates.map(r => [...r].reverse());
    return coordinates;
  });
  return {...geometry, coordinates: geometry.type === 'Polygon' ? result[0] : result};
}

export function projectionFor(mode = 'world') {
  return mode === 'korea'
    ? geoConicConformal().parallels([30, 38]).rotate([-127.5, 0]).center([0, 36]).precision(0.15)
    : geoNaturalEarth1().precision(0.2);
}

/** Join explicit keys, preserving 0 and excluding null/empty/NaN values. */
export function joinValues(rows, records, {key = 'id', value = 'value', keyType = 'id'} = {}) {
  const index = new Map();
  for (const r of records) {
    const k = keyType === 'ISO-alpha2' ? r.iso_alpha2
      : keyType === 'ISO-alpha3' ? r.iso_alpha3
      : keyType === 'ISO-numeric' ? r.iso_numeric
      : keyType === 'geoBoundaries-shapeID' ? r.shape_id || r.external_ids?.geoboundaries : r.id;
    if (k != null) index.set(String(k), r.id);
    if (keyType === 'geoBoundaries-shapeID' && r.external_ids?.geoboundaries_adm2_alias) index.set(r.external_ids.geoboundaries_adm2_alias, r.id);
  }
  const values = new Map(), unmatched = [], missing = [], seen = new Set(), canonicalSeen=new Set();
  for (const row of rows) {
    const k = String(row[key]);
    if (seen.has(k)) throw new Error(`값 표에 중복 키가 있습니다: ${k}`);
    seen.add(k);
    const id = index.get(k);
    if (!id) { unmatched.push(k); continue; }
    if(canonicalSeen.has(id))throw new Error(`값 표의 서로 다른 키가 같은 기준 ID에 중복 연결됩니다: ${id}`);
    canonicalSeen.add(id);
    const v = row[value];
    if (v === null || v === '' || typeof v !== 'number' || !Number.isFinite(v)) { missing.push(k); continue; }
    values.set(id, v);
  }
  return {values, unmatched, missing};
}

const STYLE = `
.geo-viewer{--ink:#182f39;--muted:#526875;--line:#d7e1e4;--accent:#126a6b;color:var(--ink);font-family:Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;font-size:14px;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.geo-viewer *{box-sizing:border-box}.geo-viewer button,.geo-viewer select,.geo-viewer input{font:inherit;color:inherit}.geo-viewer button{cursor:pointer;border:1px solid var(--line);border-radius:7px;background:white;padding:7px 11px;min-height:36px}.geo-viewer button:hover{background:#edf5f3}.geo-viewer button:focus-visible,.geo-viewer input:focus-visible,.geo-viewer select:focus-visible,.geo-viewer path:focus-visible,.geo-viewer circle:focus-visible{outline:3px solid #bf632b;outline-offset:3px}
.geo-viewer .geo-head{padding:20px 24px 12px}.geo-viewer .geo-breadcrumbs{display:flex;gap:5px;flex-wrap:wrap;align-items:center;font-size:12px;color:var(--muted);margin-bottom:12px}.geo-viewer .geo-breadcrumbs button{padding:3px 7px;min-height:28px;font-size:12px;border-color:transparent}.geo-viewer .geo-breadcrumbs [aria-current]{color:var(--accent);font-weight:700;background:#edf5f3}.geo-viewer .geo-heading{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.geo-viewer h2{font-size:25px;margin:0;font-weight:650;letter-spacing:-.7px}.geo-viewer .geo-level{font-size:12px;color:var(--muted)}.geo-viewer .geo-tools{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:10px 24px;border-bottom:1px solid var(--line);font-size:13px}.geo-viewer label{display:flex;gap:6px;align-items:center}.geo-viewer select{max-width:210px;border:1px solid var(--line);padding:6px;border-radius:6px;background:white}.geo-viewer input[type=checkbox]{accent-color:var(--accent)}
.geo-viewer .geo-layout{display:grid;grid-template-columns:minmax(0,1fr) 220px}.geo-viewer .geo-map-wrap{position:relative;min-width:0;background:#f0f6f7}.geo-viewer svg{display:block;width:100%;height:auto;aspect-ratio:12/7}.geo-viewer .geo-list-wrap{padding:14px;border-left:1px solid var(--line);background:#fcfdfd}.geo-viewer .geo-search{width:100%;border:1px solid var(--line);border-radius:7px;padding:9px;background:white;margin:7px 0 10px}.geo-viewer .geo-list{max-height:335px;overflow:auto;display:grid;gap:5px;align-content:start}.geo-viewer .geo-list button{display:flex;justify-content:space-between;gap:5px;text-align:left;width:100%;padding:7px 8px;font-size:12px;min-height:34px}.geo-viewer .geo-list small{color:var(--muted);font-size:10px;white-space:nowrap}.geo-viewer .geo-count{font-size:12px;color:var(--muted)}
.geo-viewer .geo-feature{cursor:pointer;transition:fill .12s}.geo-viewer .geo-feature:hover{fill:#e0ae79!important;stroke:#81491e!important;stroke-width:1.5!important}.geo-viewer .geo-label{fill:#254951;paint-order:stroke;stroke:#f9fcfc;stroke-width:3;stroke-linejoin:round;font-size:13px;pointer-events:none}.geo-viewer .geo-info{padding:14px 24px;border-top:1px solid var(--line);font-size:13px;line-height:1.7;min-height:69px}.geo-viewer .geo-info strong{font-weight:650}.geo-viewer .geo-credit{padding:10px 24px 15px;color:var(--muted);font-size:11px;line-height:1.7}.geo-viewer .geo-legend{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 24px;background:#f8fbfa;border-top:1px solid var(--line);font-size:12px}.geo-viewer .geo-gradient{width:100px;height:9px;border-radius:6px;background:linear-gradient(90deg,#dcece4,#11656a)}.geo-viewer .geo-status{padding:8px 24px;font-size:12px;min-height:32px;color:var(--muted)}.geo-viewer .geo-status[data-error=true]{color:#a33c24}.geo-viewer .geo-swatch{width:12px;height:12px;display:inline-block;border:1px solid #aaa;background:#dce3e4}.geo-viewer .geo-list-empty{font-size:12px;line-height:1.6;color:var(--muted)}.geo-viewer [hidden]{display:none!important}
@media(max-width:640px){.geo-viewer .geo-layout{grid-template-columns:1fr}.geo-viewer .geo-list-wrap{border-left:0;border-top:1px solid var(--line)}.geo-viewer .geo-list{max-height:170px;grid-template-columns:1fr 1fr}.geo-viewer .geo-head{padding:16px 15px 10px}.geo-viewer .geo-tools,.geo-viewer .geo-info,.geo-viewer .geo-credit,.geo-viewer .geo-status,.geo-viewer .geo-legend{padding-left:15px;padding-right:15px}.geo-viewer h2{font-size:22px}.geo-viewer .geo-label{font-size:16px}.geo-viewer select{max-width:170px}}
`;

/** mount(host, options) → {ready, navigate(id), setValues(map, opts), set(opts), state, destroy()} */
export function mount(host, options = {}) {
  if (!host?.append) throw new TypeError('지도를 붙일 DOM 요소가 필요합니다.');
  const config = {labels:true, physical:false, boundaryScale:'auto', selection:'world', valueLabel:'값', valueUnit:'', ...options};
  const root = element('section', {class:'geo-viewer', 'aria-label':'지구·지리 지도 탐색기'});
  root.append(element('style', {}, STYLE));
  const head = element('div', {class:'geo-head'}), breadcrumbs = element('nav', {class:'geo-breadcrumbs', 'aria-label':'지도 위치'});
  const heading = element('div', {class:'geo-heading'}), title = element('h2'), levelText = element('span', {class:'geo-level'});
  heading.append(title,levelText);head.append(breadcrumbs,heading);root.append(head);
  const tools = element('div', {class:'geo-tools'});
  const up = element('button', {type:'button'}, '↑ 위 단계');
  const labelCheck = element('input', {type:'checkbox'});labelCheck.checked=config.labels;
  const labelLabel = element('label', {}, '이름');labelLabel.append(labelCheck);
  const physicalCheck = element('input', {type:'checkbox'});physicalCheck.checked=config.physical;
  const physicalLabel = element('label', {}, '자연·도시');physicalLabel.append(physicalCheck);
  const scale = element('select', {'aria-label':'나라 경계 상세도'});
  for (const [v,t] of [['auto','자동 축척'],['110m','1:110,000,000'],['50m','1:50,000,000'],['10m','1:10,000,000']]) scale.append(element('option',{value:v},t));
  scale.value=config.boundaryScale;
  const scaleLabel=element('label',{},'나라 경계');scaleLabel.append(scale);
  tools.append(up,labelLabel,physicalLabel,scaleLabel);root.append(tools);
  const status = element('div', {class:'geo-status', role:'status', 'aria-live':'polite'});
  root.append(status);
  const layout = element('div', {class:'geo-layout'}), mapWrap = element('div',{class:'geo-map-wrap'});
  const svg = svgElement('svg',{viewBox:`0 0 ${WIDTH} ${HEIGHT}`,role:'group','aria-label':'세계 지도'});
  mapWrap.append(svg);
  const side = element('aside', {class:'geo-list-wrap'}), count = element('div', {class:'geo-count'});
  const search = element('input', {class:'geo-search', type:'search', placeholder:'이름 또는 ID 검색', 'aria-label':'현재 단계의 지역 검색'});
  const list = element('div',{class:'geo-list'});side.append(count,search,list);layout.append(mapWrap,side);root.append(layout);
  const legend = element('div', {class:'geo-legend'}), info = element('div', {class:'geo-info', 'aria-live':'polite'}), credit = element('div',{class:'geo-credit'});
  root.append(legend,info,credit);host.append(root);

  let destroyed=false, epoch=0, selected='world', pending=null, ready=false;
  let data={}, records=new Map(), geometries=new Map(), moduleBase;
  let values = new Map(), extent=null, currentChildren=[], currentLayer='', localMode='world';
  const cache=new Map();
  const load=async url => {
    if (!cache.has(url)) cache.set(url,import(/* @vite-ignore */ url).then(m=>m.default).catch(e=>{cache.delete(url);throw e;}));
    return cache.get(url);
  };
  const dataUrl = (id, file='data.js') => new URL(`${id}/v1/${file}`,moduleBase).href;
  const layer = async (id, descriptor) => {
    const url=dataUrl(id,descriptor.module);
    const fc = config.layers?.[url] || await load(url);
    return {type:'FeatureCollection', features:fc.features.map(f=>({...f,geometry:forProjection(f.geometry)}))};
  };
  function setStatus(text, error=false) {status.textContent=text;status.dataset.error=String(error);}
  function resolve(id) {
    if (records.has(id)) return id;
    if (data.world?.iso_index?.[id]) return data.world.iso_index[id];
    if (data.korea?.shape_id_index?.[id]) return data.korea.shape_id_index[id];
    if (records.has('iso:'+id)) return 'iso:'+id;
    return id;
  }
  function inKorea(id) {
    let r=records.get(id);
    const seen=new Set();
    while (r && !seen.has(r.id)) {
      if(r.id==='iso:KOR') return true;
      seen.add(r.id);r=records.get(r.parent_id);
    }
    return false;
  }
  function ancestors(r) {
    const result=[],seen=new Set();
    while(r && !seen.has(r.id)) {result.unshift(r);seen.add(r.id);r=records.get(r.parent_id);}
    return result;
  }
  async function geometryFor(id) {
    if (geometries.has(id)) return geometries.get(id);
    const r=records.get(id);if(!r)return null;
    let desc, dataset;
    if (r.level===1) {dataset='geo-world';desc=data.world.layers['countries-10m'];}
    else if (r.shape_id) {dataset='geo-korea';desc=data.korea.layers['ADM'+(r.level-1)];}
    else if (r.level===2) {dataset='geo-world';desc=data.world.layers['subdivisions-10m'];}
    if(!desc)return null;
    const fc=await layer(dataset,desc);for(const f of fc.features)geometries.set(f.id,f);
    return geometries.get(id)||null;
  }
  function showInfo(r, valueOverride) {
    info.replaceChildren();
    info.append(element('strong',{},name(r)),document.createTextNode(` · ${r.id}`));
    if(r.name_ko_status==='unresolved') info.append(document.createTextNode(' · 한국어 이름 미확인'));
    const v=valueOverride ?? values.get(r.id);
    if(v!=null)info.append(document.createTextNode(` · ${config.valueLabel} ${number.format(v)}${config.valueUnit}`));
    if(r.population!=null)info.append(document.createTextNode(` · 원자료 인구 ${number.format(r.population)}명${r.population_year?' ('+r.population_year+'년)':' (기준 연도 미상)'}`));
    if(r.capital_ids?.length) {
      const capitalNames=r.capital_ids.map(id=>data.physical?.features.find(p=>p.id===id)).filter(Boolean).map(name);
      if(capitalNames.length)info.append(document.createTextNode(' · 수도(원자료) '+capitalNames.join(', ')));
    }
    if(r.continent_ko)info.append(document.createTextNode(' · '+[r.continent_ko,r.subregion_ko].filter(Boolean).join(' / ')));
    if(r.boundary_derivation)info.append(document.createTextNode(` · 원 시군구 ${r.boundary_derivation.source_boundary_year}년 경계 · ${r.boundary_derivation.valid_from} 군위 편입 반영`));
    else if(r.boundary_year)info.append(document.createTextNode(` · 원 경계 ${r.boundary_year}년`));
    if(r.parent_assignment && ['estimated','review','reference-estimated'].includes(r.parent_assignment.status))info.append(document.createTextNode(` · 부모 관계 ${r.parent_assignment.status==='review'?'검토 필요':'공간 추정'}`));
    if(r.boundary_missing_reason)info.append(document.createTextNode(' · 별도 경계 없음'));
  }
  function fill(id) {
    const v=values.get(id);
    if(v==null)return values.size?'#dce3e4':'#c5dcd2';
    const [min,max]=extent||[0,1];const t=Math.max(0,Math.min(1,max===min?.5:(v-min)/(max-min)));
    const a=[220,236,228],b=[17,101,106];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
  }
  function drawLegend() {
    legend.replaceChildren();
    if(!values.size){legend.append(document.createTextNode('지역을 누르면 아래 단계로 이동합니다. 작은 지역은 목록에서도 고를 수 있습니다.'));return;}
    const vals=currentChildren.map(r=>values.get(r.id)).filter(Number.isFinite);
    legend.append(element('strong',{},config.valueLabel),element('span',{},number.format(extent[0])+config.valueUnit),element('span',{class:'geo-gradient'}),element('span',{},number.format(extent[1])+config.valueUnit),element('span',{class:'geo-swatch'}),document.createTextNode('값 없음'),document.createTextNode(` · 현재 ${vals.length}/${currentChildren.length}개 연결`));
  }
  function renderList() {
    const q=search.value.trim().toLocaleLowerCase('ko');
    const rows=currentChildren.filter(r=>[r.id,r.name_ko,r.name_en,r.iso_alpha2,r.iso_alpha3].filter(Boolean).join(' ').toLocaleLowerCase('ko').includes(q));
    count.textContent=`${currentChildren.length?'아래 지역':'현재 지역'} ${rows.length.toLocaleString('ko-KR')}개`;
    list.replaceChildren();
    if(!rows.length) {list.append(element('div',{class:'geo-list-empty'},currentChildren.length?'검색 결과가 없습니다.':'제공된 가장 작은 단계입니다. 위 단계로 돌아가 다른 지역을 고르세요.'));return;}
    for(const r of rows) {
      const button=element('button',{type:'button','data-id':r.id},name(r));
      const v=values.get(r.id);button.append(element('small',{},v!=null?number.format(v):`${r.child_ids?.length||0}개`));
      button.addEventListener('click',()=>safeNavigate(r.id));list.append(button);
    }
  }
  function renderBreadcrumbs(r) {
    breadcrumbs.replaceChildren();
    for(const item of ancestors(r)) {
      if(breadcrumbs.childElementCount)breadcrumbs.append(document.createTextNode('›'));
      const button=element('button',{type:'button',...(item.id===r.id?{'aria-current':'page'}:{})},name(item));
      button.addEventListener('click',()=>safeNavigate(item.id));breadcrumbs.append(button);
    }
  }
  function drawMap(r, fc, outline, physical) {
    svg.replaceChildren();svg.setAttribute('aria-label',`${name(r)} 지도`);
    const projection=projectionFor(localMode);
    const focus=selected==='world'?{type:'Sphere'}:outline?.geometry || (fc.features.length?fc:{type:'Sphere'});
    projection.fitExtent([[32,26],[WIDTH-32,HEIGHT-26]],focus);
    const path=geoPath(projection);
    svg.append(svgElement('rect',{width:WIDTH,height:HEIGHT,fill:'#edf4f6'}));
    if(selected==='world') {
      svg.append(svgElement('path',{d:path({type:'Sphere'}),fill:'#e8f0f2',stroke:'#cedde1'}));
      svg.append(svgElement('path',{d:path(geoGraticule10()),fill:'none',stroke:'#d7e4e7','stroke-width':.6}));
    }
    if(outline)svg.append(svgElement('path',{d:path(outline),fill:'#dae7e0',stroke:'#8ba9a7','stroke-width':1}));
    for(const f of fc.features) {
      const item=records.get(f.id);if(!item)continue;
      const d=path(f);if(!d)continue;
      const p=svgElement('path',{d,fill:fill(f.id),stroke:'#789b98','stroke-width':localMode==='korea'?.8:.5,'stroke-linejoin':'round',class:'geo-feature','data-id':f.id,tabindex:0,role:'button','aria-label':`${name(item)}${item.child_ids.length?' · 아래 단계로':' · 상세 보기'}`});
      p.append(svgElement('title',{},`${name(item)} · ${f.id}${values.has(f.id)?' · '+number.format(values.get(f.id)):''}`));
      p.addEventListener('click',()=>safeNavigate(f.id));
      p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();safeNavigate(f.id);}});
      p.addEventListener('pointerenter',()=>showInfo(item));p.addEventListener('focus',()=>showInfo(item));
      p.addEventListener('pointerleave',()=>showInfo(r));svg.append(p);
    }
    // Physical layers are clipped by projected viewport; nonselected foreign
    // cities are filtered. River/coast geometries are noninteractive overlays.
    const defs=svgElement('defs'),clipId=`geo-clip-${instanceId}`;
    const cp=svgElement('clipPath',{id:clipId});cp.append(svgElement('rect',{x:22,y:20,width:WIDTH-44,height:HEIGHT-40}));defs.append(cp);svg.append(defs);
    const overlays=svgElement('g',{'clip-path':`url(#${clipId})`,'pointer-events':'none'});
    for(const {kind,features} of physical) {
      for(const f of features) {
        if(kind==='city') {
          const p=projection(f.geometry.coordinates);if(!p || p.some(v=>!Number.isFinite(v)))continue;
          const item=data.physical.features.find(r=>r.id===f.id);
          overlays.append(svgElement('circle',{cx:p[0],cy:p[1],r:2.5,fill:'#a95c36',stroke:'#fff','stroke-width':.6}));
          if(config.labels && selected!=='world' && item) overlays.append(svgElement('text',{x:p[0]+5,y:p[1]-5,class:'geo-label','font-size':11},name(item)));
        } else {const d=path(f);if(d)overlays.append(svgElement('path',{d,fill:kind==='lake'?'#abcbd7':'none',stroke:kind==='coastline'?'#6c929e':'#78aabd','stroke-width':kind==='river'?.8:.7,opacity:.8}));}
      }
    }
    svg.append(overlays);
    if(config.labels) {
      const occupied=[];
      const candidates=fc.features.map(f=>({f,r:records.get(f.id)})).filter(o=>o.r?.label_point).sort((a,b)=>(b.r.population||0)-(a.r.population||0));
      for(const {f,r:item} of candidates) {
        if(selected==='world' && !['iso:KOR','iso:USA','iso:CAN','iso:BRA','iso:FRA','iso:RUS','iso:CHN','iso:IND','iso:AUS','iso:ZAF','iso:EGY','iso:ARG'].includes(f.id))continue;
        const [x,y]=projection(item.label_point);const label=name(item),w=Math.max(28,label.length*7);
        if(x<20||x>WIDTH-20||y<20||y>HEIGHT-20)continue;
        if(occupied.some(b=>Math.abs(x-b.x)<(w+b.w)/2 && Math.abs(y-b.y)<19))continue;
        occupied.push({x,y,w});svg.append(svgElement('text',{x,y,class:'geo-label','text-anchor':'middle'},label));
      }
    }
    if(!fc.features.length && !outline) {
      svg.append(svgElement('text',{x:WIDTH/2,y:HEIGHT/2,'text-anchor':'middle',fill:'#526875','font-size':20},'이 자료에는 별도 경계가 없습니다.'));
    }
  }
  async function physicalFor(r) {
    if(!config.physical || !data.physical)return [];
    const country=ancestors(r).find(r=>r.level===1)?.id;
    const result=[];
    for(const kind of ['coastline','river','lake','city']) {
      const fc=await layer('geo-physical',data.physical.layers[kind]);
      let features=fc.features;
      const b=r.bbox;
      if(kind==='city') {
        const allowed=new Set(data.physical.features.filter(x=>x.kind==='city' && (r.id==='world'?data.physical.major_city_ids.includes(x.id):x.parent_id===country) && (!b || (x.label_point[0]>=b[0]&&x.label_point[0]<=b[2]&&x.label_point[1]>=b[1]&&x.label_point[1]<=b[3]))).map(x=>x.id));
        features=features.filter(f=>allowed.has(f.id));
        // Explicit cap controls crowded labels, not the underlying dataset.
        features=features.slice(0, r.id==='world'?1000:80);
      } else if (b) {
        const allowed=new Set(data.physical.features.filter(x=>x.kind===kind && x.bbox && x.bbox[0]<=b[2]&&x.bbox[2]>=b[0]&&x.bbox[1]<=b[3]&&x.bbox[3]>=b[1]).map(x=>x.id));
        features=features.filter(f=>allowed.has(f.id));
      }
      result.push({kind,features});
    }
    return result;
  }
  async function navigate(rawId='world') {
    if(destroyed)throw new Error('이미 해제된 지도입니다.');
    const id=resolve(rawId),r=records.get(id);
    if(!r) {const e=new Error('알 수 없는 지역 ID: '+rawId);setStatus(e.message,true);throw e;}
    const ticket=++epoch;pending=id;root.setAttribute('aria-busy','true');setStatus(`${name(r)} 경계를 읽는 중…`);
    try {
      let fc,outline=null,desc,dataset;
      const childIds=new Set(r.child_ids||[]);
      if(id==='world') {
        const s=config.boundaryScale==='auto'?'110m':config.boundaryScale;
        dataset='geo-world';desc=data.world.layers['countries-'+s];
      } else if(id==='iso:KOR') {dataset='geo-korea';desc=data.korea.layers.ADM1;}
      else if(inKorea(id) && childIds.size) {
        dataset='geo-korea';
        const child=records.get([...childIds][0]);desc=data.korea.layers['ADM'+(child.level-1)];
      } else if(r.level===1 && childIds.size) {dataset='geo-world';desc=data.world.layers['subdivisions-10m'];}
      if(desc) {const all=await layer(dataset,desc);fc={...all,features:all.features.filter(f=>childIds.has(f.id))};}
      else fc={type:'FeatureCollection',features:[]};
      if(id!=='world') outline=await geometryFor(id);
      if(!childIds.size && outline)fc={type:'FeatureCollection',features:[outline]};
      const overlays=await physicalFor(r);
      if(destroyed||ticket!==epoch)return handle;
      selected=id;pending=null;localMode=inKorea(id)?'korea':'world';currentLayer=desc?.geojson || 'single-feature';
      currentChildren=[...childIds].map(id=>records.get(id)).filter(Boolean).sort((a,b)=>name(a).localeCompare(name(b),'ko'));
      search.value='';title.textContent=name(r);
      levelText.textContent=id==='world'?'지구 전체 · 나라·지역':(['세계','나라·지역','시도','시군구','읍면동'][r.level]||'지역')+(inKorea(id)?` · 기준일 ${data.korea.reference_date || '2026-12-10'}`:(r.boundary_year?` · ${r.boundary_year}년 경계`:''));
      up.disabled=id==='world';renderBreadcrumbs(r);renderList();drawLegend();drawMap(r,fc,outline,overlays);showInfo(r);
      credit.replaceChildren();
      if(inKorea(id)) {
        credit.append(document.createTextNode('기준일 2026-12-10 · 주요 변경 반영(전체 최신 명부 아님). 경계: Natural Earth / geoBoundaries. 원 시도 2021 · 대구·경북은 시군구 합집합(CC BY 3.0, 군위 편입 반영) · 시군구 2020(CC BY 3.0) · 읍면동 2018(공공누리 1유형, 통계청·Justin Meyers). 이름·행정 관계 대조: '));
        credit.append(element('a',{href:'https://www.citypopulation.de/en/southkorea/',target:'_blank',rel:'noopener noreferrer'},'Thomas Brinkhoff: City Population'));
        credit.append(document.createTextNode(' · 원통계 통계청. 이름 보강 CC BY 3.0. 일부 관계·이름은 추정입니다.'));
      } else credit.textContent='Made with Natural Earth (Public Domain). 사실상 경계를 따르는 학습용 자료입니다. ISO 나라·지역과 별도 지도 단위를 함께 표시합니다.';
      const omitted=id==='world'?childIds.size-fc.features.length:0;
      setStatus(omitted>0?`${fc.features.length}개 경계 표시 · ${omitted}개 지역은 이 축척에 별도 경계가 없습니다. 목록에서 선택할 수 있습니다.`:childIds.size?`${currentChildren.length}개 아래 지역 · ${localMode==='korea'?'한국 등각 원뿔 투영':'Natural Earth 투영'}`:'제공된 마지막 단계입니다.');
      root.removeAttribute('aria-busy');
      options.onNavigate?.({id,record:clone(r)});
      return handle;
    } catch(e) {
      if(!destroyed&&ticket===epoch) {pending=null;root.removeAttribute('aria-busy');setStatus('경계를 읽지 못했습니다. 위 단계 또는 지역을 다시 선택해 주세요. '+e.message,true);}
      throw e;
    }
  }
  function setValues(input={}, opts={}) {
    const map=input instanceof Map?new Map(input):new Map(Object.entries(input));
    for(const [id,v] of map)if(!Number.isFinite(v)||!records.has(id))throw new Error('잘못된 값 지도 항목: '+id);
    if(opts.domain && (opts.domain.length!==2 || !opts.domain.every(Number.isFinite) || opts.domain[0]>opts.domain[1]))throw new Error('범위는 작은 값, 큰 값 순서의 유한한 두 수입니다.');
    values=map;const vals=[...values.values()];extent=opts.domain||[Math.min(...vals),Math.max(...vals)];
    if(!vals.length)extent=null;
    config.valueLabel=opts.label??config.valueLabel;config.valueUnit=opts.unit??config.valueUnit;
    return ready?navigate(selected):Promise.resolve(handle);
  }
  const safeNavigate=id=>navigate(id).catch(()=>{});
  up.addEventListener('click',()=>safeNavigate(records.get(selected)?.parent_id||'world'));
  labelCheck.addEventListener('change',()=>{config.labels=labelCheck.checked;safeNavigate(selected);});
  physicalCheck.addEventListener('change',()=>{config.physical=physicalCheck.checked;safeNavigate(selected);});
  scale.addEventListener('change',()=>{config.boundaryScale=scale.value;safeNavigate(selected);});
  search.addEventListener('input',renderList);
  // Catch UI-triggered async failures without suppressing public API rejections.
  root.addEventListener('click',e=>{
    const target=e.target.closest('button[data-id]');
    if(target) target.blur();
  });
  const instanceId=++mount.instanceCounter;
  const handle={
    ready:null,svg,
    navigate,
    setValues,
    join(rows,opts={}) {const joined=joinValues(rows,[...records.values()],opts);return {...joined,applied:setValues(joined.values,opts)};},
    set(opts={}) {
      for(const key of ['labels','physical'])if(key in opts){config[key]=!!opts[key];(key==='labels'?labelCheck:physicalCheck).checked=config[key];}
      if(opts.boundaryScale){if(!['auto','110m','50m','10m'].includes(opts.boundaryScale))throw new Error('지원하지 않는 축척');config.boundaryScale=opts.boundaryScale;scale.value=opts.boundaryScale;}
      return navigate(opts.selection||selected);
    },
    get state(){return {selected,pending,ready,layer:currentLayer,projection:localMode==='korea'?'conic-conformal':'natural-earth-1',values:Object.fromEntries(values),children:currentChildren.map(r=>r.id),destroyed};},
    get records(){return [...records.values()].map(clone);},
    destroy(){destroyed=true;epoch++;root.remove();cache.clear();geometries.clear();},
  };
  handle.ready=(async()=>{
    try {
      const candidates=config.dataBase?[new URL(config.dataBase,document.baseURI).href]:[
        new URL('../../../data/',import.meta.url).href,new URL('../../../data/',import.meta.url).href];
      let failure;
      for(const base of candidates) {
        try {
          moduleBase=base.endsWith('/')?base:base+'/';
          const [world,korea,physical,ladder]=await Promise.all(['geo-world','geo-korea','geo-physical','geo-ladder'].map((id,i)=>config.data?.[['world','korea','physical','ladder'][i]]||load(dataUrl(id))));
          data={world,korea,physical,ladder};failure=null;break;
        }catch(e){failure=e;}
      }
      if(failure)throw failure;
      for(const r of [...data.world.countries,...data.world.subdivisions,...data.korea.units,data.ladder.root]) {
        if(records.has(r.id))throw new Error('중복 기준 ID: '+r.id);records.set(r.id,r);
      }
      ready=true;
      if(config.values)await setValues(config.values,{label:config.valueLabel,unit:config.valueUnit});
      await navigate(config.selection);return handle;
    }catch(e){if(!destroyed){root.removeAttribute('aria-busy');setStatus('지도 자료를 읽지 못했습니다. HTTP 서버에서 demo.html을 열고 데이터 경로를 확인해 주세요. '+e.message,true);}throw e;}
  })();
  return handle;
}
mount.instanceCounter=0;
