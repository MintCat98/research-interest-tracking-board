// data/의 주제별 데이터와 업데이트 기록을 검증하고 papers/와 README의 목록을 다시 만듭니다. 실행: node scripts/check.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const ctx = {}; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(new URL(f, root), 'utf8'), ctx);
const files = [...fs.readFileSync(new URL('index.html', root), 'utf8').matchAll(/<script src="(data\/[\w-]+\.js)">/g)].map(m => m[1]);
files.forEach(load);
const all = [], titles = new Map();
for (const f of fs.readdirSync(new URL('data/', root))) if (!files.includes('data/' + f)) all.push(`index.html에서 불러오지 않는 파일: data/${f}`);
const WHY = ['foundation', 'method', 'comparison', 'benchmark', 'open', 'survey'];
for (const D of ctx.TOPICS) {
const err = [], ids = new Set(), codes = new Set(), keys = new Set(D.stages.map(s => s.key));
for (const k of ['key', 'name', 'heading', 'pathNote', 'codeNote', 'source', 'noCore', 'tags']) if (!D[k]) err.push(`필드 누락: ${k}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(D.updated)) err.push('updated 형식 오류');
for (const p of D.papers) {
  if (p.url ? !/^\d{4}-[a-z0-9]+$/.test(p.id) || !/^https:\/\/doi\.org\//.test(p.url) : !/^\d{4}\.\d{5}$/.test(p.id)) err.push(`ID나 url 형식 오류: ${p.id}`);
  if (ids.has(p.id)) err.push(`ID 중복: ${p.id}`); ids.add(p.id);
  if (codes.has(p.code)) err.push(`번호 중복: ${p.code}`); codes.add(p.code);
  if (!keys.has(p.code.split('-')[0])) err.push(`없는 단계: ${p.code}`);
  if (!(p.lane >= -1 && p.lane < D.lanes.length)) err.push(`없는 lane: ${p.id}`);
  if (p.lane >= 0 && !p.name) err.push(`카드 이름 없음: ${p.id}`);
  const tg = D.tags[p.code.split('-')[0]];
  if (tg && p.lane >= 0 && !(p.tag === undefined && p.lane === 0) && !tg.includes(p.tag)) err.push(`tag 확인: ${p.id}`);
  if (titles.has(p.id) && titles.get(p.id) !== p.title + p.note) err.push(`주제마다 제목이나 설명이 다름: ${p.id}`); titles.set(p.id, p.title + p.note);
  if (!p.title || !p.note || !/^\d{4}-\d{2}$/.test(p.added)) err.push(`필드 누락: ${p.id}`);
  if (/[<>]/.test(p.title + p.name + p.note)) err.push(`HTML 문자 포함: ${p.id}`);
}
for (const p of D.papers) if (!/요\.$/.test(p.note)) err.push(`해요체 확인: ${p.id}`);
for (const e of D.edges) if (!/요$/.test(e.rel)) err.push(`해요체 확인: ${e.from} -> ${e.to}`);
for (const p of D.papers) {
  if (!Array.isArray(p.why) || !p.why.some(w => w !== 'open') || p.why.some(w => !WHY.includes(w))) err.push(`선정 이유 확인(CRITERIA.md): ${p.id}`);
  const a = p.authors;
  if ((a || p.added !== D.baseline) && !(a?.lead && a?.affil && /^https:\/\//.test(a?.source) && !/^https:\/\/([\w-]+\.)?arxiv\.org\//.test(a.source))) err.push(`저자 검증 확인(CRITERIA.md): ${p.id}`);
  const age = (+p.added.slice(0, 4) - 2000 - +p.id.slice(0, 2)) * 12 + (+p.added.slice(5) - +p.id.slice(2, 4));
  const classic = age > 36 && p.why.includes('foundation');
  if (p.core && D.noCore.includes(p.code.split('-')[0])) err.push(`관심 트랙은 핵심으로 올릴 수 없음: ${p.id}`);
  if (p.core && !classic && p.added === D.updated.slice(0, 7) && p.added !== D.baseline) err.push(`추가한 달에는 핵심으로 올릴 수 없음: ${p.id}`);
}
if (!(D.coreLanes > 0 && D.coreLanes <= D.lanes.length)) err.push('coreLanes 확인');
const core = D.papers.filter(p => p.core).map(p => p.core).sort((a, b) => a - b);
core.forEach((c, i) => { if (c !== i + 1) err.push(`핵심 순서가 연속이 아님: ${c}`); });
const on = new Set(D.papers.filter(p => p.lane >= 0).map(p => p.id));
for (const e of D.edges) if (!on.has(e.from) || !on.has(e.to) || !e.rel) err.push(`edge 오류: ${e.from} -> ${e.to}`);
const logged = ctx.UPDATES.filter(u => u.topic === D.key).flatMap(u => u.papers);
for (const i of logged) if (!ids.has(i)) err.push(`업데이트에 없는 논문: ${i}`);
for (const i of ids) if (logged.filter(x => x === i).length !== 1) err.push(`updates.js에 한 번만 있어야 함: ${i}`);
all.push(...err.map(e => `[${D.key}] ${e}`));
}
for (const u of ctx.UPDATES) if (!/^\d{4}-\d{2}-\d{2}$/.test(u.date) || !ctx.TOPICS.some(t => t.key === u.topic) || !/요\.$/.test(u.text) || /[<>]/.test(u.text)) all.push(`업데이트 형식 확인: ${u.date} ${u.topic}`);
if (all.length) { console.error(all.join('\n')); process.exit(1); }
fs.mkdirSync(new URL('papers/', root), { recursive: true });
for (const D of ctx.TOPICS) {
  const list = D.stages.map(s => `## ${/\d/.test(s.key) ? s.key + '단계. ' : ''}${s.title}\n\n${s.note}${s.q ? ` ${s.q}` : ''}\n\n` +
    D.papers.filter(p => p.code.split('-')[0] === s.key).map(p =>
      `- ${p.core ? '⭐ ' : ''}\`${p.code}\` [${p.title}](${p.url || `https://arxiv.org/abs/${p.id}`}) (20${p.id.slice(0, 2)}.${p.id.slice(2, 4)}): ${p.note}`).join('\n')).join('\n\n');
  fs.writeFileSync(new URL(`papers/${D.key}.md`, root), `# ${D.heading}\n\n마지막 업데이트: ${D.updated}, 논문 ${D.papers.length}편 (⭐는 핵심 학습 경로)\n\n${list}\n`);
}
const f = new URL('README.md', root), md = fs.readFileSync(f, 'utf8');
const rows = ctx.TOPICS.map(D => `| [${D.name}](papers/${D.key}.md) | ${D.papers.length}편 | ${D.updated} |`).join('\n');
fs.writeFileSync(f, md.replace(/<!-- LIST -->[\s\S]*<!-- \/LIST -->/, () => `<!-- LIST -->\n| 주제 | 논문 | 업데이트 |\n|---|---|---|\n${rows}\n<!-- /LIST -->`));
for (const D of ctx.TOPICS) console.log(`OK ${D.key}: 논문 ${D.papers.length}편, 관계 ${D.edges.length}개, 저자 미확인 ${D.papers.filter(p => !p.authors).length}편`);
