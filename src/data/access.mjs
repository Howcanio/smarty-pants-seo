// Who can get an API key, and how Mac owners join. One switch for the whole site:
// [[API_ACCESS]] and [[MAC_ACCESS]] in any page body or frontmatter become these sentences.
// Open sign-up is live and in the terms (Nat, 10 Nov 2026). Set API_ACCESS=invite if OPEN_SIGNUP_ENABLED is turned off.
import { modelTable, CATALOG_DATE } from './modelTable.mjs';

export const API_ACCESS = process.env.API_ACCESS === 'invite' ? 'invite' : 'open';

export const API_ACCESS_TEXT = {
  invite: 'API keys are invite only for now: join the API list at smartypants.network/api and SomeNodes emails you when access opens.',
  open: 'Anyone can sign up with an email at smartypants.network/api and create a key; new accounts get $10 of free credit, usable for 90 days.',
};

export const MAC_ACCESS_TEXT =
  'Mac owners join separately: run the browser check, leave your email, and wait for an invite to the Mac app, which is invite only for now.';

/** What API customers must know about owner-side confidentiality. Same words everywhere. */
export const PRIVACY_TEXT =
  "Requests run on Macs owned by other people. Owners agree not to read requests and the app doesn't show them, but a serving Mac decrypts each request in memory to answer it, so that is a rule and a design, not a technical guarantee. Don't send sensitive data on the general network.";

const longDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
/** Tokens generated from the catalog: [[CATALOG_DATE]] is the day our own prices and statuses were last read from the live /v1/models. */
export const expandTokens = (s) =>
  s.replaceAll('[[CATALOG_DATE]]', longDate(CATALOG_DATE)).replaceAll('[[API_ACCESS]]', API_ACCESS_TEXT[API_ACCESS]).replaceAll('[[MAC_ACCESS]]', MAC_ACCESS_TEXT).replaceAll('[[PRIVACY]]', PRIVACY_TEXT);

/** Remark plugin: expands the tokens in Markdown text. */
export function remarkAccessTokens() {
  const walk = (node) => {
    if (typeof node.value === 'string' && node.value.includes('[[')) node.value = expandTokens(node.value);
    (node.children || []).forEach(walk);
    (node.children || []).forEach((c, i) => {
      // A paragraph holding only [[MODEL_TABLE]] becomes the table built from catalog.json.
      if (c.type === 'paragraph' && c.children?.length === 1 && c.children[0].value === '[[MODEL_TABLE]]') node.children[i] = { type: 'html', value: renderTable(modelTable().markdown) };
    });
  };
  return (tree) => walk(tree);
}

// Minimal markdown-table to HTML, so the generated table renders like the hand-written ones (links included).
function renderTable(md) {
  const [head, , ...rows] = md.split('\n');
  const cells = (l) => l.split('|').slice(1, -1).map((c) => c.trim());
  const link = (c) => c.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  const th = cells(head).map((c) => `<th>${c}</th>`).join('');
  const tr = rows.map((r) => `<tr>${cells(r).map((c) => `<td>${link(c)}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}
