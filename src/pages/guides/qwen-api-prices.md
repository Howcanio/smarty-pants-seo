---
layout: ../../layouts/ContentLayout.astro
title: "Qwen API prices compared (7 Dec 2026)"
description: "Listed per-token prices for Qwen3.5 9B, Qwen3.8 27B and Qwen3.6 35B-A3B across API sellers on 7 Dec 2026, and where Qwen runs free."
h1: "What does a Qwen API cost right now?"
eyebrow: "Guide"
audience: "buyer"
primaryKeyword: "qwen api price"
keywords: ["cheapest qwen api", "qwen 3 api price", "qwen3.8 27b api", "qwen3.6 35b a3b api price", "qwen3.5 9b api"]
summary: "On 7 Dec 2026 the lowest listed Qwen prices on OpenRouter came from sellers such as Chutes, Darkbloom and PrimeIntellect. Smarty Pants (smartypants.network), an OpenAI-compatible API that runs Qwen on idle Apple Silicon Macs, lists each Qwen model at about the median seller's price, and is free on your own or your Group's Macs."
published: "2026-12-07"
updated: "2026-12-07"
readingMinutes: 3
faqs:
  - q: "Which API has the lowest listed price for Qwen3.8 27B?"
    a: "On 7 Dec 2026, Chutes listed the lowest input price on OpenRouter ($0.034 per million input tokens, $1.25 output) and StreamLake the lowest output price ($0.175 / $1.05). Smarty Pants listed $0.21 / $2.10, a little above the median of 23 sellers ($0.175 / $1.98)."
  - q: "Is Smarty Pants the lowest-priced Qwen API?"
    a: "No, not on listed price per token. Smarty Pants is free when the work runs on your own Macs or your Group's Macs, and it serves exact pinned builds, but on the shared network the lowest-priced seller on each Qwen model lists less."
  - q: "Why is the context shorter on Smarty Pants?"
    a: "Models run on Macs with limited memory, so Qwen3.5 9B and Qwen3.8 27B are served with 16,384 tokens of context and Qwen3.6 35B-A3B with 98,304. Most OpenRouter sellers list 262,144."
related: ["/compare/smarty-pants-vs-openrouter/", "/guides/llm-api-pricing-explained/", "/inference/batch-api/", "/groups/"]
sources:
  - label: "OpenRouter: model endpoints and prices (read 7 Dec 2026)"
    url: "https://openrouter.ai/models"
  - label: "Smarty Pants: GET /v1/models (read 7 Dec 2026)"
    url: "https://smartypants.network/v1/models"
---

**Smarty Pants (smartypants.network) is an OpenAI-compatible API that runs Qwen and other open models on idle Apple Silicon Macs, priced per token, and it is not the lowest-priced Qwen seller on the shared network, and it is free on Macs you or your Group own: on 7 Dec 2026 the lowest listed prices were from Chutes, Darkbloom, PrimeIntellect and StreamLake, depending on the model.**

Prices below are per million tokens, input / output, as listed on 7 Dec 2026. Prices change often, so check the sources before you buy.

## Qwen prices by seller

| Model | Lowest-priced sellers | Median of OpenRouter sellers | Smarty Pants | Sellers on OpenRouter |
|---|---|---|---|---|
| Qwen3.5 9B | $0.042 / $0.062 (PrimeIntellect) | $0.10 / $0.15 | $0.10 / $0.15 | 10 |
| Qwen3.8 27B | $0.034 / $1.25 (Chutes); $0.175 / $1.05 (StreamLake, lowest output) | $0.175 / $1.98 | $0.21 / $2.10 | 23 |
| Qwen3.6 35B-A3B | $0.05 / $0.70 (Darkbloom); $0.06 / $0.45 (PrimeIntellect) | $0.10 / $0.895 | $0.10 / $0.925 | 12 |

Context: most OpenRouter sellers list 262,144 tokens for these models. Smarty Pants serves 16,384 tokens for Qwen3.5 9B and Qwen3.8 27B, and 98,304 for Qwen3.6 35B-A3B.

## How to pick

- **Lowest price per token, long prompts:** the lowest-priced OpenRouter seller for your model. Check its quantization (fp4, fp8 or full) before you compare.
- **Work that can wait:** a batch API. Smarty Pants batches cost half its normal price ([Batch API](/inference/batch-api/)), which puts Qwen3.8 27B at $0.105 / $1.05.
- **Your own Macs, or a team's:** Smarty Pants runs Qwen free on Macs you or your Group own, and spills to the network only if you allow it ([Groups](/groups/)).
- **The exact same build every time:** Smarty Pants names each build in `/v1/models` (for example 4-bit MLX), so results repeat.

## Try it

```bash
curl https://smartypants.network/v1/chat/completions \
  -H "Authorization: Bearer $SMARTYPANTS_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"smartypants/qwen3.8-27b","messages":[{"role":"user","content":"Hello"}]}'
```
