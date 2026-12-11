const env = process.env;

/** Facts about SomeNodes used across the site. Keep in step with smartypants.network and docs/allowed-claims.md. */
export const SITE = {
  name: 'SomeNodes',
  domain: 'smartypants.network',
  operator: 'Howcan, Inc.',
  mailingAddress: { street: '50 6th Avenue', city: 'Brooklyn', region: 'NY', postalCode: '11217', country: 'US' },
  coreSite: 'https://smartypants.network',
  apiBase: 'https://smartypants.network/v1',
  supportEmail: 'info@howcan.io',
  /** Where developer CTAs go. Add UTM parameters to attribute sign-ups. */
  buyerCtaUrl: env.BUYER_CTA_URL || 'https://smartypants.network/api',
  /** Where Mac-owner CTAs go: the 3-second browser check on the home page. */
  ownerCtaUrl: env.OWNER_CTA_URL || 'https://smartypants.network/#smart-check',
  /** Pages stay noindexed unless INDEXABLE=true, so a staging copy never competes with smartypants.network. */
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
  { href: '/inference/', label: 'Models API' },
  { href: '/workspaces/', label: 'Workspaces' },
  { href: '/groups/', label: 'Groups' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/compare/', label: 'Compare' },
  { href: '/earn/', label: 'Earn with a Mac' },
];

export const BUYER_LINKS = [
  { href: '/inference/', label: 'LLM inference API' },
  { href: '/inference/openai-compatible-api/', label: 'OpenAI-compatible API' },
  { href: '/pricing/', label: 'Pricing for every product' },
  { href: '/inference/pricing/', label: 'Model price calculator' },
  { href: '/inference/batch-api/', label: 'Batch API (half price)' },
  { href: '/inference/vs-centralized-providers/', label: 'Vs. centralized providers' },
  { href: '/inference/embeddings-api/', label: 'Embeddings API' },
  { href: '/inference/speech-to-text-api/', label: 'Speech to text API' },
  { href: '/inference/image-generation-api/', label: 'Image generation API' },
  { href: '/inference/video-generation/', label: 'Video generation API' },
];

export const COMPUTE_LINKS = [
  { href: '/workspaces/', label: 'Agent workspaces' },
  { href: '/workspaces/sessions/', label: 'Workspace sessions' },
  { href: '/workspaces/snapshots-and-recovery/', label: 'Save, copy and failover' },
  { href: '/workspaces/model-calls/', label: 'Model calls from workspaces' },
  { href: '/workspaces/fleets/', label: 'Fleets' },
  { href: '/cpu/', label: 'Short code jobs' },
  { href: '/workspaces/mac-builds/', label: 'Mac app builds (Planned)' },
  { href: '/workspaces/always-on-agents/', label: 'Always-on agents (planned)' },
  { href: '/groups/', label: 'Groups: your team\'s own Macs' },
];

export const OWNER_LINKS = [
  { href: '/earn/', label: 'Earn with your Mac' },
  { href: '/earn/how-it-works/', label: 'How it works' },
  { href: '/earn/safety-and-controls/', label: 'Safety and controls' },
  { href: '/earn/earnings/', label: 'How earnings work' },
  { href: '/macs/', label: 'Which Macs qualify' },
];

export const GUIDE_LINKS = [
  { href: '/guides/how-to-run-an-llm-on-a-mac/', label: 'How to run an LLM on a Mac' },
  { href: '/guides/how-much-ram-to-run-an-llm/', label: 'How much RAM to run an LLM' },
  { href: '/guides/what-is-mlx/', label: 'What is MLX?' },
  { href: '/guides/mac-mini-for-ai/', label: 'Mac mini for AI' },
  { href: '/guides/make-money-with-an-idle-mac/', label: 'Make money with an idle Mac' },
  { href: '/guides/openai-compatible-api-explained/', label: 'OpenAI-compatible APIs explained' },
  { href: '/guides/decentralized-vs-centralized-inference/', label: 'Decentralized vs. centralized inference' },
  { href: '/guides/apple-harbor-vs-smarty-pants/', label: 'Harbor vs. SomeNodes' },
  { href: '/guides/llm-api-pricing-explained/', label: 'LLM API pricing explained' },
  { href: '/guides/ai-agent-sandboxes-explained/', label: 'AI agent sandboxes explained' },
];

export const COMPARE_LINKS = [
  { href: '/compare/', label: 'All comparisons' },
  { href: '/compare/smarty-pants-vs-openrouter/', label: 'Vs. OpenRouter' },
  { href: '/compare/smarty-pants-vs-together-ai/', label: 'Vs. Together AI' },
  { href: '/compare/smarty-pants-vs-e2b/', label: 'Vs. E2B' },
  { href: '/compare/smarty-pants-vs-daytona/', label: 'Vs. Daytona' },
  { href: '/compare/smarty-pants-vs-modal/', label: 'Vs. Modal' },
  { href: '/compare/smarty-pants-vs-github-actions-macos-runners/', label: 'Vs. GitHub macOS runners' },
];

export const PRODUCT_LINKS = [
  { href: 'https://smartypants.network/api', label: 'Get an API key' },
  { href: 'https://smartypants.network/docs/agents', label: 'Agent kit and docs' },
  { href: 'https://smartypants.network/v1/models', label: 'Live model list (JSON)' },
  { href: 'https://smartypants.network/status', label: 'Status' },
  { href: 'https://smartypants.network/legal', label: 'Legal and trust' },
];

export const LINK_LABELS: Record<string, string> = Object.fromEntries(
  [...BUYER_LINKS, ...COMPUTE_LINKS, ...OWNER_LINKS, ...GUIDE_LINKS, ...COMPARE_LINKS, { href: '/guides/', label: 'All guides' }, { href: '/ai-models/', label: 'All models' }, { href: '/macs/', label: 'Macs that can serve models' }].map((l) => [l.href, l.label])
);
