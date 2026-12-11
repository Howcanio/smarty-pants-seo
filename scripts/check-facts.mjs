// Fails the build when a page contradicts the catalog or uses retired wording.
// 1. A table row or line naming `smartypants/<id>` may only show prices that the catalog lists for that model.
// 2. Retired status words and known-wrong numbers must not come back.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const catalog = JSON.parse(readFileSync(new URL('../src/data/catalog.json', import.meta.url), 'utf8'));
const fmt = (n) => { const [w, f = ''] = String(Number(Number(n).toFixed(6))).split('.'); return [`$${w}.${f.padEnd(2, '0')}`, `$${Number(n)}`]; };
const prices = Object.fromEntries(catalog.models.filter((m) => m.listed !== false && m.kind === 'text' || m.kind === 'embedding' || m.kind === 'rerank')
  .map((m) => [m.id, new Set([m.inputPricePerMillionUsd, m.outputPricePerMillionUsd].filter((n) => n > 0).flatMap(fmt))]));

const BANNED = [
  [/opens soon|opening soon/i, 'retired status wording: use Live, Invite only, In testing, Planned or Switched off'],
  [/our own account first|opens after our own account/i, 'internal rollout wording: say Invite only'],
  [/\$0\.00955/, 'reranker price is $0.0095'],
  [/\$0\.00007\b/, 'wrong CPU example: a 20 second job is about $0.0004'],
  [/16,384 tokens or less for every chat model/i, 'Qwen3.6 35B-A3B lists 98,304'],
  [/Smarty Pants/, 'old name (allowed only in the footer, JSON-LD alternateName and the rename note)'],
];
const ALLOW_OLD = [/formerly Smarty Pants/, /earlier names/, /Smarty Pants was/, /apple-harbor-vs-smarty-pants/, /smarty-pants-vs-/];

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(md|astro|ts)$/.test(f) && files.push(p); });
walk(new URL('../src/pages', import.meta.url).pathname);
walk(new URL('../src/components', import.meta.url).pathname);

let bad = 0;
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const [re, why] of BANNED) if (re.test(line) && !(re.source === 'Smarty Pants' && ALLOW_OLD.some((a) => a.test(line)))) { console.error(`${f}:${i + 1}: ${why}`); bad++; }
    const id = (line.match(/smartypants\/[a-z0-9.\-]+/) || [])[0];
    if (id && prices[id] && /^\|/.test(line) && !line.includes('×')) {
      for (const m of line.match(/\$\d+(?:\.\d+)?/g) || []) if (!prices[id].has(m)) { console.error(`${f}:${i + 1}: ${m} is not a listed price for ${id}`); bad++; }
    }
  });
}
if (bad) { console.error(`check-facts: ${bad} problem(s)`); process.exit(1); }
console.log('check-facts: ok');
