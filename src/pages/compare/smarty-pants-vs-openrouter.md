---
layout: ../../layouts/ContentLayout.astro
title: "SomeNodes vs. OpenRouter: open model prices"
description: "SomeNodes and OpenRouter side by side for open models like Qwen3.5 9B, Qwen3.6 35B-A3B and gpt-oss-20b: listed prices, builds, context and when to use each."
h1: "SomeNodes vs. OpenRouter"
eyebrow: "Compare"
audience: "buyer"
primaryKeyword: "openrouter alternative"
keywords: ["openrouter alternative", "smarty pants vs openrouter", "cheapest qwen api", "cheapest gpt-oss-20b api"]
summary: "OpenRouter is one API in front of many sellers, with hundreds of models and long context. SomeNodes serves a smaller set of open models on Apple silicon Macs and set each paid price at the median of the OpenRouter sellers of the same model when it priced the model (23 Nov 2026); OpenRouter's medians were rechecked 8–10 Dec 2026 and have moved a little, so on some models SomeNodes is now slightly above or below the median. Pick OpenRouter for breadth, long context and many fallbacks; pick SomeNodes for models nobody else hosts, named pinned builds, and free use of your own Macs."
published: "2026-11-19"
updated: "2026-12-11"
readingMinutes: 4
faqs:
  - q: "Is SomeNodes cheaper than OpenRouter?"
    a: "Not on price per token. For the five models both list, SomeNodes set its prices at the median OpenRouter seller's price on 23 Nov 2026. On 8–10 Dec 2026 OpenRouter's median was a little lower than ours on Qwen3.8 27B and Qwen3.6 35B-A3B, and a little higher on gpt-oss-20b; on every model the cheapest seller is cheaper. What SomeNodes adds is free use of your own and your Group's Macs, a free daily small-model allowance, and workspaces on the same account."
  - q: "Can I use both?"
    a: "Yes. Both speak the OpenAI API format. Many teams send everyday work to one and keep the other as a fallback when is_ready is false or a request fails."
  - q: "Why is the context shorter on SomeNodes?"
    a: "Models run on Macs with limited memory, so most are served with a 16,384-token context (Qwen3.6 35B-A3B allows 98,304). OpenRouter sellers often list 128K tokens or more."
  - q: "Does SomeNodes sell through OpenRouter?"
    a: "Not today."
related: ["/compare/", "/pricing/", "/inference/openai-compatible-api/", "/compare/smarty-pants-vs-together-ai/"]
sources:
  - label: "OpenRouter: sellers and prices per model (8–10 Dec 2026)"
    url: "https://openrouter.ai/models"
  - label: "SomeNodes: GET /v1/models"
    url: "https://smartypants.network/v1/models"
---

OpenRouter and SomeNodes both give you open models through an OpenAI-compatible API. They are built differently: OpenRouter routes your request to one of many data-center sellers; SomeNodes runs each model itself, on idle Apple silicon Macs.

## How do listed prices compare?

SomeNodes set each of these prices at the median of OpenRouter's sellers on 23 Nov 2026. The table shows our listed price (11 Dec 2026) next to OpenRouter's sellers as listed on 8–10 Dec 2026, per million tokens. Counts are listings, including OpenRouter's Flex, Fast and Priority tiers where shown, so a provider can appear more than once; the median is of those listings (for gpt-oss-20b, standard-tier listings only).

| Model | SomeNodes (in / out) | Median OpenRouter seller | Cheapest OpenRouter seller | Sellers |
|---|---|---|---|---|
| Qwen3.5 9B | $0.10 / $0.15 | $0.10 / $0.15 | $0.0425 / $0.0625 (Prime Intellect, Flex tier) | 10 |
| Qwen3.8 27B | $0.21 / $2.10 | $0.20 / $1.98 | $0.034 in (Chutes), $1.05 out (StreamLake) | 23 |
| Qwen3.6 35B-A3B | $0.10 / $0.925 | $0.10 / $0.90 | $0.05 in (Darkbloom), $0.45 out (Prime Intellect, Flex tier) | 11 |
| gpt-oss-20b | $0.03 / $0.15 | $0.035 / $0.165 | $0.017 / $0.085 (Darkbloom) | 10 |
| Muse Glimmer 30B | $0.325 / $1.35 | $0.325 / $1.35 | $0.25 / $1.10 (ModelRun) | 4 |

Sources: [OpenRouter](https://openrouter.ai/models) seller lists and [SomeNodes /v1/models](https://smartypants.network/v1/models), OpenRouter on 8–10 Dec 2026 and SomeNodes on 11 Dec 2026. The builds differ: SomeNodes serves 4-bit MLX builds (named in `build_id`); OpenRouter sellers use bf16, fp8 or fp4.

**Why pick SomeNodes anyway?** On price per token alone the cheapest OpenRouter seller wins. We add free use of your own and your Group's Macs, named pinned builds and half-price batches.

## What does OpenRouter do better?

- **Breadth:** hundreds of models, including closed frontier models.
- **Context:** sellers often list 128K tokens or more; most SomeNodes models list 16,384.
- **Capacity and fallbacks:** many data-center sellers per model, so a request rarely finds nobody free.
- **Speed:** data-center GPUs answer faster than a single Mac for big models.

## What does SomeNodes do better?

- **The bundle around the price:** free use of your own and your Group's Macs, a free daily small-model allowance, and workspaces and Mac builds on the same account. Pro members pay 85% of the listed price.
- **Exact builds:** each model is one pinned build, so the same request runs on the same weights every time.
- **Models first:** some open models, like Arete 27B and Nanbeige4.3 33B, had no other seller when we added them.
- **Your own Macs:** with a [Group](/groups/), your team's Macs serve your requests for free, and private work can stay on them.
- **Half-price batches** within 24 hours ([Batch API](/inference/batch-api/)).

## What should I watch out for?

Requests run on Macs other people own, so keep sensitive data off the general network. Capacity depends on how many Macs are idle and online: check `is_ready` on `/v1/models` and keep a fallback. There is no SOC 2 report yet.

## How do I try it?

Change the base URL to `https://smartypants.network/v1` and the key; keep the OpenAI SDK. [Get a key](https://smartypants.network/api) (new accounts get $10 of credit for 90 days) or see [all prices](/pricing/).
