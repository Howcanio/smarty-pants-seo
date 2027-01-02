// Pages from the earlier SomeNodes offers (borrowed Macs, earning with a Mac, Groups, workspaces, comparisons).
// Jan 2027: the company is AI optimization (better results, lower bill). These pages are ARCHIVED, not deleted: they stay at their
// addresses for people who already use them, carry a notice, are noindex, and are left out of the sitemap,
// menus, footer and llms.txt. To bring one back, add its path to KEEP.
export const ARCHIVED_PREFIXES = ['/earn/', '/macs/', '/groups/', '/cpu/', '/workspaces/', '/compare/', '/guides/', '/inference/',
  '/ai-models/speed-tests/', '/ai-models/flux-1-schnell/', '/ai-models/wan2-2-5b-video/', '/ai-models/whisper-large-v3-turbo/'];
// Still part of the current story: the API that existing customers use, and its plain explainers.
export const KEEP = ['/inference/openai-compatible-api/', '/inference/batch-api/', '/guides/openai-compatible-api-explained/', '/guides/llm-api-pricing-explained/'];
// Archived pages with a clear successor get a redirect instead (see astro.config.mjs).
export const REDIRECTS = { '/inference/pricing/': '/pricing/' };
export function isArchived(path) {
  const p = path.endsWith('/') ? path : path + '/';
  if (KEEP.includes(p)) return false;
  return ARCHIVED_PREFIXES.some((x) => p.startsWith(x));
}
