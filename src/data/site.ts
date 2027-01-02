const env = process.env;

/** Facts about SomeNodes used across the site. Keep in step with somenodes.com and docs/allowed-claims.md. */
export const SITE = {
  name: 'SomeNodes',
  domain: 'somenodes.com',
  operator: 'Howcan, Inc.',
  mailingAddress: { street: '50 6th Avenue', city: 'Brooklyn', region: 'NY', postalCode: '11217', country: 'US' },
  coreSite: 'https://somenodes.com',
  apiBase: 'https://api.somenodes.com/v1',
  supportEmail: 'info@howcan.io',
  /** Where developer CTAs go. Add UTM parameters to attribute sign-ups. */
  buyerCtaUrl: env.BUYER_CTA_URL || 'https://somenodes.com/api',
  /** Where Mac-owner CTAs go: the 3-second browser check on the home page. */
  ownerCtaUrl: env.OWNER_CTA_URL || 'https://somenodes.com/#smart-check',
  /** Pages stay noindexed unless INDEXABLE=true, so a staging copy never competes with somenodes.com. */
  indexable: env.INDEXABLE === 'true',
  /** Date the facts on this site were last checked against the live product. */
  checked: '2026-12-11',
  checkedLabel: 'December 11, 2026',
};

/** The current Mac owner offer, word for word from the live home page and FAQ (checked 9 Nov 2026). */
export const OWNER_OFFER = {
  perDay: 1,
  until: 'until 50 computers join',
  monthIfReadyAllDay: 30,
  payoutFeePercent: 3,
  payoutFeeMinimum: 3,
  requirements: 'Apple silicon Mac with 16 GB of memory or more, macOS 14 or later',
  region: 'US only for now',
  /** The one approved earnings line (Nat, 10 Nov 2026). */
  line: 'Earn up to $1/day per eligible Mac during the one-month intro offer. After the first month, what you earn may change.',
  /** The conditions that go with it. */
  conditions: 'The intro offer is invite only, for the first 50 supported Macs, US only, and lasts one month for each Mac. It pays only for hours the Mac is on, plugged in, online and ready.',
};

export { API_ACCESS, API_ACCESS_TEXT, MAC_ACCESS_TEXT, PRIVACY_TEXT, expandTokens } from './access.mjs';

export const NAV = [
  { href: '/pricing/', label: 'Pricing' },
  { href: '/ai-models/', label: 'Models' },
  { href: '/inference/openai-compatible-api/', label: 'API' },
  { href: 'https://somenodes.com/docs/agents', label: 'Docs' },
  { href: 'https://somenodes.com/status', label: 'Status' },
];

export const BUYER_LINKS = [
  { href: '/pricing/', label: 'Pricing' },
  { href: '/ai-models/', label: 'Models we host' },
  { href: '/inference/openai-compatible-api/', label: 'OpenAI-compatible API' },
  { href: '/inference/batch-api/', label: 'Batch API (half price)' },
];

export const GUIDE_LINKS = [
  { href: '/guides/openai-compatible-api-explained/', label: 'OpenAI-compatible APIs explained' },
  { href: '/guides/llm-api-pricing-explained/', label: 'LLM API pricing explained' },
];

export const PRODUCT_LINKS = [
  { href: 'https://somenodes.com/api', label: 'Get an API key' },
  { href: 'https://somenodes.com/docs/agents', label: 'Agent kit and docs' },
  { href: 'https://api.somenodes.com/v1/models', label: 'Live model list (JSON)' },
  { href: 'https://somenodes.com/status', label: 'Status' },
  { href: 'https://somenodes.com/legal', label: 'Legal and trust' },
];

// Archived pages keep their link labels (breadcrumbs read them); they are not in any menu.
const ARCHIVED_LABELS = [
  { href: '/inference/', label: 'LLM inference API' }, { href: '/inference/pricing/', label: 'Model price calculator' },
  { href: '/workspaces/', label: 'Agent workspaces' }, { href: '/groups/', label: "Groups: your team's own Macs" },
  { href: '/earn/', label: 'Earn with your Mac' }, { href: '/macs/', label: 'Macs that can serve models' },
  { href: '/compare/', label: 'All comparisons' }, { href: '/guides/', label: 'All guides' }, { href: '/cpu/', label: 'Short code jobs' },
];

export const LINK_LABELS: Record<string, string> = Object.fromEntries(
  [...ARCHIVED_LABELS, ...BUYER_LINKS, ...GUIDE_LINKS, { href: '/ai-models/', label: 'All models' }].map((l) => [l.href, l.label])
);
