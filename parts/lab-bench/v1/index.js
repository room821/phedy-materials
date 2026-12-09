// phedy-materials · 가상 실험대. 의존성·fetch 없음. 모든 물리량은 SI.
const NS = 'http://www.w3.org/2000/svg';
export const colors = { ink: '#1c302d', muted: '#5e716d', grid: '#dce6e2', blue: '#2464ae', green: '#087e68', orange: '#b75b28', red: '#b44747' };
export function svgEl(parent, tag, attrs = {}, content) {
  const e = parent.ownerDocument.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, String(v));
  if (content != null) e.textContent = content;
  parent.appendChild(e); return e;
}
export function line(svg, x1, y1, x2, y2, stroke = colors.ink, attrs = {}) { return svgEl(svg, 'line', { x1, y1, x2, y2, stroke, 'stroke-width': 2, ...attrs }); }
export function label(svg, x, y, content, attrs = {}) { return svgEl(svg, 'text', { x, y, fill: colors.ink, 'font-size': 15, ...attrs }, content); }
export const fmt = n => n == null || !Number.isFinite(n) ? '—' : (Math.abs(n) > 0 && (Math.abs(n) < 0.001 || Math.abs(n) >= 1e5) ? n.toExponential(3) : String(+n.toPrecision(5)));
export function rangeCheck(name, v, min, max) { if (typeof v !== 'number' || !Number.isFinite(v) || v < min || v > max) throw new RangeError(`${name}: ${min} 이상 ${max} 이하의 유한한 수 필요`); }
export function choiceCheck(name, v, choices) { if (!choices.includes(v)) throw new RangeError(`${name}: ${choices.join(', ')} 중 선택`); }
// Box–Muller: 독립 U(0,1) 난수 두 개로 표준 정규분포. 고정 난수 함수 주입 가능.
export function gaussian(random = Math.random) {
  const u = random(), v = random();
  if (!(u >= 0 && u < 1 && v >= 0 && v < 1)) throw new RangeError('난수는 0 이상 1 미만');
  return Math.sqrt(-2 * Math.log(1 - u)) * Math.cos(2 * Math.PI * v);
}
// 선형은 원래 좌표, 멱·지수는 로그 선형화 최소제곱. R²는 모두 원래 y 좌표.
export function fit(points, type = 'linear') {
  choiceCheck('맞춤', type, ['linear', 'power', 'exponential', 'none']);
  if (type === 'none' || points.length < 2) return null;
  if (points.some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y) || (type !== 'linear' && p.y <= 0) || (type === 'power' && p.x <= 0))) return null;
  const xs = points.map(p => type === 'power' ? Math.log(p.x) : p.x);
  const ys = points.map(p => type === 'linear' ? p.y : Math.log(p.y));
  const mx = xs.reduce((a,b) => a+b,0)/xs.length, my = ys.reduce((a,b) => a+b,0)/ys.length;
  const sxx = xs.reduce((a,x) => a+(x-mx)**2,0);
  if (sxx === 0) return null;
  const slope = xs.reduce((a,x,i) => a+(x-mx)*(ys[i]-my),0)/sxx, intercept = my-slope*mx;
  const a = type === 'linear' ? intercept : Math.exp(intercept), b = slope;
  const predict = x => type === 'linear' ? a+b*x : type === 'power' ? (x > 0 ? a*x**b : NaN) : a*Math.exp(b*x);
  const yMean = points.reduce((s,p) => s+p.y,0)/points.length;
  const ss = points.reduce((s,p) => s+(p.y-yMean)**2,0), residual = points.reduce((s,p) => s+(p.y-predict(p.x))**2,0);
  if (![a,b,residual].every(Number.isFinite)) return null;
  return { type, a, b, r2: ss === 0 ? (residual < 1e-24 ? 1 : 0) : 1-residual/ss, predict,
    derivative: x => type === 'linear' ? b : type === 'power' ? a*b*x**(b-1) : b*predict(x) };
}
export function toCSV(rows, columns = [{key:'x',label:'x'},{key:'y',label:'y'}]) {
  const escape = v => { const s = v == null ? '' : String(v); return /[",\r\n]/.test(s) ? '"'+s.replaceAll('"','""')+'"' : s; };
  return [columns.map(c => escape(c.label)).join(','), ...rows.map(r => columns.map(c => escape(r[c.key])).join(','))].join('\r\n');
}
const STYLE = `
.phedy-bench{container-type:inline-size;container-name:phedy-lab;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#1c302d;background:#fff;border:1px solid #dce6e2;border-radius:16px;overflow:hidden;line-height:1.5;max-width:1200px;box-sizing:border-box;text-align:left}
.phedy-bench *{box-sizing:border-box}.phedy-bench header{padding:22px 24px 15px;border-bottom:1px solid #e4ece8}.phedy-bench h2{font-size:23px;letter-spacing:-.7px;margin:2px 0 5px}.phedy-bench .eyebrow{font-size:11px;letter-spacing:2px;color:#087e68;font-weight:700}.phedy-bench .sub{color:#5e716d;font-size:14px;margin:0}.phedy-bench .workspace{display:grid;grid-template-columns:minmax(0,1fr) 250px}.phedy-bench .scene{padding:16px;min-width:0;background:#f4f8f5}.phedy-bench svg{display:block;width:100%;height:auto;font-family:inherit}.phedy-bench .scene svg{aspect-ratio:640/340}.phedy-bench .controls{padding:20px;border-left:1px solid #dce6e2;display:flex;flex-direction:column;gap:17px}.phedy-bench .control{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}.phedy-bench .control span{display:flex;justify-content:space-between;gap:8px}.phedy-bench output{font-weight:400;color:#087e68;font-variant-numeric:tabular-nums}.phedy-bench input[type=range]{width:100%;accent-color:#087e68;margin:5px 0}.phedy-bench select,.phedy-bench button,.phedy-bench textarea{font:inherit}.phedy-bench select{width:100%;min-width:0;background:white;border:1px solid #b7c9c2;border-radius:6px;padding:8px;color:#1c302d}.phedy-bench button{border:1px solid #b7c9c2;background:#fff;color:#1c302d;border-radius:7px;padding:8px 13px;cursor:pointer;min-height:40px;font-size:13px}.phedy-bench button.primary{background:#087e68;border-color:#087e68;color:white;font-size:15px;font-weight:600;margin-top:auto}.phedy-bench button:hover{filter:brightness(.96)}.phedy-bench :focus-visible{outline:3px solid #d18b36;outline-offset:3px}.phedy-bench .readout{padding:12px 24px;border-top:1px solid #dce6e2;border-bottom:1px solid #dce6e2;font-size:13px;display:flex;flex-wrap:wrap;gap:8px 25px}.phedy-bench .readout strong{color:#087e68;font-weight:600;font-variant-numeric:tabular-nums}.phedy-bench .results{padding:20px 24px}.phedy-bench .toolbar{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin-bottom:14px}.phedy-bench .toolbar label{font-size:12px}.phedy-bench .toolbar .fit-choice{width:145px}.phedy-bench .toolbar .noise{display:flex;align-items:center;gap:5px;min-height:40px}.phedy-bench input[type=checkbox]{accent-color:#087e68}.phedy-bench .record-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:24px}.phedy-bench .scroll{overflow:auto;max-height:310px;min-width:0;border:1px solid #e0e8e4;border-radius:6px}.phedy-bench table{border-collapse:collapse;width:100%;font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums}.phedy-bench th,.phedy-bench td{padding:9px 12px;text-align:right;border-bottom:1px solid #e6eeea}.phedy-bench th{background:#f4f8f5;position:sticky;top:0;font-weight:500}.phedy-bench .empty{text-align:center;padding:28px 12px;color:#5e716d;white-space:normal}.phedy-bench .fit-info,.phedy-bench .status,.phedy-bench .note{font-size:12px;color:#5e716d;margin:8px 0 0}.phedy-bench .fit-info{min-height:38px}.phedy-bench .status{min-height:18px;color:#805326}.phedy-bench .csv-box{width:100%;min-height:100px;margin-top:10px;border:1px solid #b7c9c2;border-radius:6px;padding:8px}.phedy-bench [hidden]{display:none!important}
@media(max-width:700px){.phedy-bench .workspace{grid-template-columns:minmax(0,1fr)}.phedy-bench .controls{border-left:0;border-top:1px solid #dce6e2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.phedy-bench .controls button{align-self:end}.phedy-bench .record-grid{grid-template-columns:minmax(0,1fr)}.phedy-bench header,.phedy-bench .results{padding:16px}.phedy-bench .readout{padding:12px 16px}.phedy-bench .scene{padding:4px}.phedy-bench h2{font-size:21px}.phedy-bench .toolbar{gap:8px}.phedy-bench .note{line-height:1.7}}
@container phedy-lab (max-width:700px){.phedy-bench .workspace{grid-template-columns:minmax(0,1fr)}.phedy-bench .controls{border-left:0;border-top:1px solid #dce6e2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.phedy-bench .controls button{align-self:end}.phedy-bench .record-grid{grid-template-columns:minmax(0,1fr)}.phedy-bench header,.phedy-bench .results{padding:16px}.phedy-bench .readout{padding:12px 16px}.phedy-bench .scene{padding:4px}.phedy-bench h2{font-size:21px}.phedy-bench .toolbar{gap:8px}.phedy-bench .note{line-height:1.7}}
`;
const DEFAULTS = {noise:true, noiseLevel:0.01, fit:'linear', controls:true};
function validateBench(s) {
  for (const k of ['noise','controls']) if (typeof s[k] !== 'boolean') throw new TypeError(`${k}: 참·거짓 필요`);
  if(s.random!==undefined&&typeof s.random!=='function')throw new TypeError('random: 함수 필요');
  rangeCheck('noiseLevel',s.noiseLevel,0,1);choiceCheck('fit',s.fit,['linear','power','exponential','none']);
}
export function mount(host, options = {}) {
  const experiment = options.experiment;
  if (!experiment || typeof experiment.draw !== 'function' || typeof experiment.measure !== 'function') throw new TypeError('experiment 설명 객체 필요');
  let state = { ...DEFAULTS, ...experiment.defaults, ...options }; delete state.experiment;
  const validate = s => { validateBench(s); experiment.validate?.(s); };
  validate(state);
  const doc = host.ownerDocument, root = doc.createElement('section'); root.className = 'phedy-bench';
  root.innerHTML = `<style>${STYLE}</style><header><div class="eyebrow">PHYSICS LAB / 가상 실험대</div><h2></h2><p class="sub"></p></header><div class="workspace"><div class="scene"><svg viewBox="0 0 640 340" role="img"></svg></div><div class="controls"></div></div><div class="readout" aria-live="polite"></div><div class="results"><div class="toolbar"><label class="fit-choice">추세선<select aria-label="추세선"><option value="linear">선형 맞춤</option><option value="power">멱 맞춤</option><option value="exponential">지수 맞춤</option><option value="none">표시 없음</option></select></label><label class="noise"><input type="checkbox">우연 오차</label><button type="button" class="copy">CSV 복사</button><button type="button" class="clear">기록 지우기</button></div><div class="record-grid"><div class="scroll"><table><thead></thead><tbody></tbody></table></div><div><svg class="graph" viewBox="0 0 500 330" role="img" aria-label="측정값과 추세선"></svg><p class="fit-info"></p></div></div><p class="status" role="status" aria-live="polite"></p><textarea class="csv-box" readonly aria-label="복사용 CSV" hidden></textarea><p class="note"></p></div>`;
  const q = s => root.querySelector(s), scene=q('.scene svg'), ctl=q('.controls'), output=q('.readout'), graph=q('.graph');
  q('h2').textContent=experiment.title; q('.sub').textContent=experiment.subtitle || ''; scene.setAttribute('aria-label',experiment.title+' 장치 모형');
  host.appendChild(root);
  let rows=[], destroyed=false, sequence=0;
  const handlers=[];
  function on(el,event,fn){el.addEventListener(event,fn);handlers.push(()=>el.removeEventListener(event,fn));}
  function axes(){ return typeof experiment.axes==='function' ? experiment.axes(state) : experiment.axes; }
  function controls(){return typeof experiment.controls==='function' ? experiment.controls(state) : experiment.controls;}
  function columns(){ const a=axes(); return [{key:'x',label:a.x},{key:'y',label:a.y},...(experiment.columns?.(state)||[])]; }
  function csvColumns(){return [...columns(),{key:'settings',label:'고정 조건 포함 설정 (JSON, SI)'},...(controls()||[]).map(c=>({key:'input_'+c.key,label:'설정: '+c.label}))];}
  function message(s){if(!destroyed)q('.status').textContent=s;}
  function renderControls(){
    ctl.textContent=''; ctl.hidden=!state.controls;
    for(const c of controls()||[]){
      const lab=doc.createElement('label'); lab.className='control';
      const head=doc.createElement('span'), name=doc.createElement('span'), value=doc.createElement('output');name.textContent=c.label;head.append(name,value);lab.append(head);
      let input;
      if(c.type==='select'){input=doc.createElement('select');for(const [v,t] of c.options){const o=doc.createElement('option');o.value=v;o.textContent=t;input.append(o);}if(!c.options.some(([v])=>String(v)===String(state[c.key]))){const custom=doc.createElement('option');custom.value=state[c.key];custom.textContent='직접 설정: '+state[c.key];input.append(custom);}input.value=state[c.key];}
      else {input=doc.createElement('input');input.type='range';for(const k of ['min','max','step'])input[k]=c[k];input.value=state[c.key];}
      input.setAttribute('aria-label',c.label);input.dataset.key=c.key;value.textContent=c.type==='select'?'':(c.format?.(state[c.key])||fmt(state[c.key]));
      input.addEventListener(c.type==='select'?'change':'input',()=>{ try{update({[c.key]:c.parse?c.parse(input.value):(c.numeric||c.type!=='select'?+input.value:input.value)},true);}catch(e){message(e.message);} });
      lab.append(input);ctl.append(lab);
    }
    const b=doc.createElement('button');b.type='button';b.className='primary';b.textContent='측정';b.addEventListener('click',take);ctl.append(b);
  }
  function preview(){
    scene.replaceChildren();experiment.draw(scene,{...state});
    output.textContent='';for(const [k,v] of experiment.readout?.(state)||[]){const span=doc.createElement('span');span.append(k+' ');const strong=doc.createElement('strong');strong.textContent=v;span.append(strong);output.append(span);}
    q('.note').textContent=(experiment.note||'')+' 우연 오차: y에 독립 정규 오차, 표준편차 = |이론값| × '+fmt(100*state.noiseLevel)+' %. 설정 변경 시 모형 갱신, 측정 시 기록 추가.';
    q('.fit-choice select').value=state.fit;q('.noise input').checked=state.noise;
  }
  function renderRecords(){
    const cols=columns(), thead=q('thead'), tbody=q('tbody');thead.textContent='';tbody.textContent='';
    const tr=doc.createElement('tr');for(const c of [{label:'회차'},...cols]){const th=doc.createElement('th');th.scope='col';th.textContent=c.label;tr.append(th);}thead.append(tr);
    for(const [i,r] of rows.entries()){const row=doc.createElement('tr');for(const c of [i+1,...cols.map(c=>typeof r[c.key]==='number'?fmt(r[c.key]):r[c.key]??'—')]){const td=doc.createElement('td');td.textContent=c;row.append(td);}tbody.append(row);}
    if(!rows.length){const tr=doc.createElement('tr'),td=doc.createElement('td');td.colSpan=cols.length+1;td.className='empty';td.textContent='설정 선택 → 측정 → 기록과 그래프';tr.append(td);tbody.append(tr);}
    drawGraph();
  }
  function drawGraph(){
    graph.replaceChildren();const a=axes(), f=fit(rows,state.fit);
    let xmin=Math.min(0,...rows.map(p=>p.x)),xmax=Math.max(0,...rows.map(p=>p.x)),ymin=Math.min(0,...rows.map(p=>p.y)),ymax=Math.max(0,...rows.map(p=>p.y));
    if(xmin===xmax)xmax=xmin+1;if(ymin===ymax)ymax=ymin+1;
    const xp=(xmax-xmin)*.08,yp=(ymax-ymin)*.12;xmin-=xp;xmax+=xp;ymin-=yp;ymax+=yp;
    const X=x=>72+(x-xmin)/(xmax-xmin)*402,Y=y=>260-(y-ymin)/(ymax-ymin)*232;
    label(graph,72,16,a.y,{'font-size':14});label(graph,273,314,a.x,{'font-size':14,'text-anchor':'middle'});
    for(let i=0;i<=4;i++){const x=xmin+(xmax-xmin)*i/4,y=ymin+(ymax-ymin)*i/4;line(graph,X(x),28,X(x),260,colors.grid,{'stroke-width':1});line(graph,72,Y(y),474,Y(y),colors.grid,{'stroke-width':1});label(graph,X(x),282,fmt(x),{'font-size':12,'text-anchor':'middle'});label(graph,65,Y(y)+4,fmt(y),{'font-size':12,'text-anchor':'end'});}
    line(graph,72,260,474,260,colors.muted);line(graph,72,28,72,260,colors.muted);
    if(f){let d='';let open=false;for(let i=0;i<=180;i++){const x=xmin+(xmax-xmin)*i/180,y=f.predict(x);if(Number.isFinite(y)&&y>=ymin&&y<=ymax){d+=(open?'L':'M')+X(x)+','+Y(y);open=true;}else open=false;}svgEl(graph,'path',{d,fill:'none',stroke:colors.orange,'stroke-width':2});}
    for(const p of rows){const c=svgEl(graph,'circle',{cx:X(p.x),cy:Y(p.y),r:4.2,fill:colors.green,stroke:'white','stroke-width':1});svgEl(c,'title',{},`x = ${fmt(p.x)}, y = ${fmt(p.y)}`);}
    const x=rows.at(-1)?.x;
    q('.fit-info').textContent=f ? `${f.type==='linear'?`y = ${fmt(f.b)}x + (${fmt(f.a)})`:f.type==='power'?`y = ${fmt(f.a)}x^(${fmt(f.b)})`:`y = ${fmt(f.a)} exp(${fmt(f.b)}x)`} · R² = ${fmt(f.r2)} · ${f.type==='linear'?'기울기':'마지막 x에서 기울기'} = ${fmt(f.derivative(x))}${f.type==='linear'?'':' · 로그 선형화 맞춤'}` : state.fit==='none'?'추세선 표시 없음':'맞춤 조건: 서로 다른 x 두 개 이상. 멱 맞춤 x, y > 0; 지수 맞춤 y > 0.';
  }
  function update(patch, fromControl=false){
    if(destroyed)return handle;
    const next={...state,...patch};validate(next);
    const changed=experiment.seriesKey&&experiment.seriesKey(next)!==experiment.seriesKey(state);
    state=next;sequence++;
    if(changed){rows=[];message('고정 조건 변경: 기록 초기화');}
    q('.csv-box').hidden=true;
    // range 조작 중 DOM 교체 시 키보드·포인터 드래그를 잃지 않도록 값만 동기화.
    if(fromControl && Object.keys(patch).every(k=>(controls()||[]).some(c=>c.key===k && c.type!=='select'))){
      for(const c of controls()||[]){const el=ctl.querySelector(`[data-key="${c.key}"]`);if(el){for(const k of ['min','max','step'])if(c[k]!=null)el[k]=c[k];el.value=state[c.key];el.parentElement.querySelector('output').textContent=c.format?.(state[c.key])||fmt(state[c.key]);}}
    }else renderControls();
    preview();renderRecords();return handle;
  }
  function take(){
    if(destroyed)return null;
    const result=experiment.measure({...state});
    if(!Number.isFinite(result?.x)||!Number.isFinite(result?.y)){message(result?.reason||'유한한 측정값 없음');return null;}
    const y=result.y+(state.noise?Math.abs(result.y)*state.noiseLevel*gaussian(state.random||Math.random):0);
    if(!Number.isFinite(y)){message('측정값 범위 초과');return null;}
    const row={...result,y,settings:JSON.stringify(Object.fromEntries(Object.keys(experiment.defaults||{}).map(k=>[k,state[k]])))};for(const c of controls()||[])row['input_'+c.key]=state[c.key];rows.push(row);
    sequence++;q('.csv-box').hidden=true;message(`측정 ${rows.length}회 · ${state.noise?'우연 오차 적용':'우연 오차 없음'}`);renderRecords();return {...row};
  }
  const handle={set:update,destroy(){if(destroyed)return;destroyed=true;sequence++;handlers.forEach(f=>f());root.remove();rows=[];},measure:take,clear(){if(!destroyed){rows=[];sequence++;renderRecords();q('.csv-box').hidden=true;message('기록 초기화');}return handle;},csv(){return toCSV(rows,csvColumns());},get state(){return {...state};},get rows(){return rows.map(r=>({...r}));},get element(){return root;}};
  on(q('.fit-choice select'),'change',e=>update({fit:e.target.value}));on(q('.noise input'),'change',e=>update({noise:e.target.checked}));on(q('.clear'),'click',()=>handle.clear());
  on(q('.copy'),'click',async()=>{const csv=handle.csv(),ticket=++sequence;try{if(!doc.defaultView?.navigator.clipboard?.writeText)throw Error();await doc.defaultView.navigator.clipboard.writeText(csv);if(ticket===sequence)message('CSV 복사 완료');}catch{if(destroyed||ticket!==sequence)return;const box=q('.csv-box');box.value=csv;box.hidden=false;box.focus();box.select();message('클립보드 접근 불가: 선택된 CSV를 직접 복사');}});
  renderControls();preview();renderRecords();return handle;
}
