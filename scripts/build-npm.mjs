// npm 으로 낼 때만 만드는 파일: models/*/v*/<이름>.glb.js(모형 base64) 와 meta.js.
// Claude 게시형 아티팩트는 fetch 와 jsDelivr gh 를 막고 jsDelivr npm 스크립트만 열어서, 모형도 스크립트 모듈로 낸다(12-04).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

let n = 0;
for (const [root, model] of [...readdirSync('models').map((m) => ['models', m]), ...(statSync('mol', { throwIfNoEntry: false }) ? readdirSync('mol').map((m) => ['mol', m]) : [])]) {   // 분자(mol/)도 같은 방식(12-09)
  for (const ver of readdirSync(join(root, model))) {
    const dir = join(root, model, ver);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (f.endsWith('.glb')) {
        writeFileSync(`${p}.js`, `// ${f} (base64). 출처는 같은 폴더 meta.js 의 credit.\nexport default ${JSON.stringify(readFileSync(p).toString('base64'))};\n`);
        n++;
      } else if (f === 'meta.json') {
        writeFileSync(join(dir, 'meta.js'), `export default ${JSON.stringify(JSON.parse(readFileSync(p, 'utf8')), null, 1)};\n`);
        n++;
      }
    }
  }
}
// 데이터 표: data/<id>/v*/data.json 옆에 data.js(아티팩트는 fetch 가 막혀 import 로만 읽는다, 12-09)
import { existsSync } from 'node:fs';
if (existsSync('data')) {
  for (const id of readdirSync('data')) {
    for (const ver of readdirSync(join('data', id))) {
      const p = join('data', id, ver, 'data.json');
      if (existsSync(p)) { writeFileSync(join('data', id, ver, 'data.js'), `export default ${JSON.stringify(JSON.parse(readFileSync(p, 'utf8')))};\n`); n++; }
    }
  }
}
console.log(`built ${n} module files`);
