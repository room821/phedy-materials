// 모형마다 붙은 쓰는 법 문서(models/<이름>/v1/guide.md)를 목록(index.json)에 싣는다.
// 정본은 guide.md 와 meta.json 이다. index.json 의 아래 칸은 이 스크립트가 덮어쓴다(손으로 고치지 않는다).
//   notes_ko  = guide.md 전문(연결(MCP)이 get_material 로 그대로 돌려줘서, 만드는 쪽이 읽고 움직임을 짠다)
//   files.guide = guide.md 주소
//   parts_ko  = meta.json 부위의 한국어 이름(찾기에 쓰임)
// 이름 붙이기: node scripts/build-guides.mjs --names <모형> <names.json>  → meta.json 의 parts 에 name_ko·aliases_ko·group·desc_ko 를 더한다.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const args = process.argv.slice(2);
if (args[0] === '--names') {
  const [, model, file] = args;
  const metaPath = `models/${model}/v1/meta.json`;
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const names = JSON.parse(readFileSync(file, 'utf8'));
  if (names.length !== meta.parts.length) throw new Error(`개수가 달라요: meta ${meta.parts.length}, names ${names.length}`);
  meta.parts.forEach((p, i) => {
    const n = names[i];
    if ((n.fma ?? null) !== (p.fma ?? null) || n.name_en !== p.name_en) throw new Error(`${i}번 부위가 달라요: ${p.name_en} / ${n.name_en}`);
    if (!n.name_ko || !n.group) throw new Error(`${i}번 ${p.name_en}: name_ko·group 이 비었어요`);
    p.name_ko = n.name_ko;
    p.aliases_ko = Array.isArray(n.aliases_ko) ? n.aliases_ko : [];
    p.group = n.group;
    if (n.desc_ko) p.desc_ko = n.desc_ko;
  });
  const dup = meta.parts.map((p) => p.name_ko).filter((x, i, a) => a.indexOf(x) !== i);
  if (dup.length) console.warn(`같은 한국어 이름: ${[...new Set(dup)].join(', ')}`);
  writeFileSync(metaPath, JSON.stringify(meta, null, 1) + '\n');
  console.log(`${model}: ${meta.parts.length}개 이름 붙임`);
  process.exit(0);
}

const index = JSON.parse(readFileSync('index.json', 'utf8'));
let n = 0;
for (const m of index.materials) {
  if (m.kind !== 'model3d' || !m.files?.meta) continue;
  const dir = m.files.meta.replace(/\/meta\.js$/, '');
  const guide = `${dir}/guide.md`;
  if (!existsSync(guide)) { console.warn(`${m.id}: 쓰는 법 문서 없음(${guide})`); continue; }
  m.notes_ko = readFileSync(guide, 'utf8').trim();
  m.files.guide = guide;
  const meta = JSON.parse(readFileSync(`${dir}/meta.json`, 'utf8'));
  const ko = [...new Set(meta.parts.map((p) => p.name_ko).filter(Boolean))];
  if (ko.length) m.parts_ko = ko;
  n++;
}
writeFileSync('index.json', JSON.stringify(index, null, 2) + '\n');
console.log(`쓰는 법 ${n}개를 목록에 실음`);
