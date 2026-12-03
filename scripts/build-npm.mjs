// npm 으로 낼 때만 만드는 파일: models/*/v*/<이름>.glb.js(모형 base64) 와 meta.js.
// Claude 게시형 아티팩트는 fetch 와 jsDelivr gh 를 막고 jsDelivr npm 스크립트만 열어서, 모형도 스크립트 모듈로 낸다(12-04).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

let n = 0;
for (const model of readdirSync('models')) {
  for (const ver of readdirSync(join('models', model))) {
    const dir = join('models', model, ver);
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
console.log(`built ${n} module files`);
