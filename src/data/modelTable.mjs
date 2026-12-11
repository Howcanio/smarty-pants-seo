// The model table on /inference/ is built from src/data/catalog.json at build time, so prices, context
// and status can never differ from the catalog (and from /ai-models/ and /pricing/). Refresh the catalog with
// `npm run refresh-catalog`; never type a model price into page text.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Read from the project folder, not import.meta.url, because Astro bundles this file into dist/chunks.
const catalog = JSON.parse(readFileSync(join(process.cwd(), 'src/data/catalog.json'), 'utf8'));

/** One line per model on what to pick it for. Facts from each model's own documentation, no numbers typed here. */
const BEST_FOR = {
  'smartypants/qwen3.5-9b': 'Everyday chat and extraction; the smallest chat model that is Live today',
  'smartypants/qwen3.5-4b': 'Quick short answers on 16 GB Macs',
  'smartypants/qwen3.8-27b': 'Coding and long agent tasks when a 32 GB+ Mac is available',
  'smartypants/nanbeige4.3-33b': 'Agentic coding and multi-turn tool use, English and Chinese, text only',
  'smartypants/qwen3.6-35b-a3b': 'Repository-level coding; the longest context on SomeNodes',
  'smartypants/gpt-oss-20b': 'Lowest price per token for chat, tool calls and structured output',
  'smartypants/qwen3-embedding-0.6b': 'Search, retrieval and clustering vectors',
  'smartypants/qwen3-reranker-0.6b': 'Reordering search results before a chat model reads them',
  'smartypants/whisper-large-v3-turbo': 'Turning recordings into text',
  'smartypants/flux.1-schnell': 'Making pictures from a description',
  'smartypants/arete-27b': 'General assistance and agent work (a Qwen3.8 27B fine-tune)',
  'smartypants/axion-1.0-35b': 'Reasoning, research and tool-using agents',
  'smartypants/muse-glimmer-30b': 'Agent work in many languages, with adjustable reasoning strength',
  'smartypants/wan2.2-5b-video': 'Short 480p concept clips',
};
const ORDER = ['text', 'embedding', 'rerank', 'speech_to_text', 'image_generation', 'video_generation'];
const KIND = { text: 'chat', embedding: 'embeddings', rerank: 'reranking', speech_to_text: 'speech to text', image_generation: 'images', video_generation: 'video' };
const n = (x) => Number(x).toLocaleString('en-US');
const money = (x) => { const [w, f = ''] = String(Number(Number(x).toFixed(6))).split('.'); return `$${w}.${f.padEnd(2, '0')}`; };

export function status(m) {
  if (m.listed === false) return 'Switched off';
  return m.released ? 'Live' : 'In testing';
}

function price(m) {
  if (m.kind === 'text') return `${money(m.inputPricePerMillionUsd)} in / ${money(m.outputPricePerMillionUsd)} out per M tokens`;
  if (m.kind === 'embedding' || m.kind === 'rerank') return `${money(m.inputPricePerMillionUsd)} in per M tokens`;
  if (m.kind === 'speech_to_text') return 'about $0.011 an hour of audio';
  if (m.kind === 'image_generation') return '$0.003 a picture';
  if (m.kind === 'video_generation') return '$0.0125 a 480p clip';
  return '';
}

export function modelTable() {
  const rows = catalog.models
    .filter((m) => BEST_FOR[m.id])
    .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || a.inputPricePerMillionUsd - b.inputPricePerMillionUsd);
  const slug = (id) => id.replace('smartypants/', '').replaceAll('.', '-');
  const head = '| Model (API name) | Best for | Type | Context / max output | Listed price | Status |\n|---|---|---|---|---|---|';
  const body = rows.map((m) => {
    const ctx = m.kind === 'text' ? `${n(m.contextTokens)} / ${n(m.maxOutputTokens)}` : m.kind === 'embedding' || m.kind === 'rerank' ? n(m.contextTokens) : 'n/a';
    return `| [${m.id}](/ai-models/${slug(m.id)}/) | ${BEST_FOR[m.id]} | ${KIND[m.kind]} | ${ctx} | ${price(m)}${m.listed === false ? ' (when switched on)' : ''} | ${status(m)} |`;
  });
  return { markdown: [head, ...body].join('\n'), checked: catalog.checked };
}

export const CATALOG_DATE = catalog.checked;
export const longContextModels = () => catalog.models.filter((m) => m.kind === 'text' && m.contextTokens > 16384 && m.listed !== false);
