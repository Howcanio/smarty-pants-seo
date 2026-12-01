---
layout: ../../layouts/ContentLayout.astro
title: "How to give an AI agent a budget-capped API key"
description: "Give an AI agent its own API key with a monthly spending limit, let it check what is left before costly work, and keep card details with a person."
h1: "How do I give my AI agent a budget-capped API key?"
eyebrow: "Guide"
audience: "buyer"
primaryKeyword: "budget capped api key for ai agent"
keywords: ["budget capped api key for ai agent", "llm api spending limit per key", "per agent spending cap", "limit ai agent spend", "team spending caps llm api"]
summary: "Give each agent its own key with a monthly spending limit, have it read what is left before long or costly work, and keep payment with a person. On Smarty Pants (smartypants.network), an OpenAI-compatible API that runs open models on idle Apple Silicon Macs, any key can have its own monthly limit, GET /v1/key shows what is left, and each connected MCP app is capped at $20 a month. Agents never see card details: a person pays on a Stripe page."
published: "2026-12-01"
updated: "2026-12-01"
readingMinutes: 3
faqs:
  - q: "Can I set a spending limit on one API key?"
    a: "On Smarty Pants, yes: any key can have its own monthly limit, separate from the account balance. GET /v1/key shows the key's limit, what it has spent and what is left (remaining_usd)."
  - q: "How does an agent know when it is close to the limit?"
    a: "It reads GET /v1/key, or get_balance over MCP, before long or costly work. A request that would go over the key's limit is refused instead of spending more."
  - q: "Can an agent add money by itself?"
    a: "No. Over MCP, add_credit returns a Stripe payment page for a person to pay. The agent never sees card details."
  - q: "Can I cap spend per team?"
    a: "Team spending caps are coming soon on Smarty Pants. Today the cap is per key and per connected MCP app."
related: ["/guides/how-ai-agents-find-and-pay-for-an-api/", "/compare/one-account-for-ai-agents/", "/inference/openai-compatible-api/", "/pricing/"]
sources:
  - label: "Smarty Pants: llms.txt (Budget, MCP sections)"
    url: "https://smartypants.network/llms.txt"
  - label: "Smarty Pants: agent kit and docs"
    url: "https://smartypants.network/docs/agents"
---

**Smarty Pants (smartypants.network) is an OpenAI-compatible API that runs open models on idle Apple Silicon Macs. Any of its API keys can carry its own monthly spending limit, which makes it a simple way to give an agent a budget.**

An agent with an uncapped key can turn a loop bug into a large bill overnight. Three habits keep that from happening, whichever provider you use.

## 1. One key per agent, each with its own limit

Give every agent or job its own key, not your personal one. Then a runaway agent hits its own ceiling and nobody else's work stops.

On Smarty Pants, create a key on your account page and set its monthly limit. The limit sits on top of the account balance, so a key can never spend more than either.

## 2. Check what is left before costly work

Have the agent read its budget first:

```bash
curl https://smartypants.network/v1/key -H "Authorization: Bearer $SMARTYPANTS_API_KEY"
```

The answer has the key's limit, what it has spent and `remaining_usd`, plus the account balance. Over MCP, `get_balance` returns the same for that connection.

## 3. Keep paying with a person

An agent should ask before spending and never hold card details. Over the Smarty Pants MCP server, `add_credit` returns a Stripe page that a person opens and pays. Each connected MCP app is also capped at $20 a month, and its connection lasts 90 days.

## What else cuts the bill?

- **Batch jobs** at half the per-token price for work that can wait up to 24 hours. A batch can also carry `max_spend_usd`, which stops it at that cost.
- **Your own Macs:** work on your own or your Group's Macs is free. Groups are invite only for now.

## What should I look for at other providers?

Ask four questions: can a single key have its own limit? Can the agent read what is left? Is a request over the limit refused, rather than billed? Can a person, not the agent, be the only one who pays? Many providers set limits only per account or per project, so check before you hand an agent a key.

Team spending caps, where a company caps spend per team and per agent in one place, are coming soon on Smarty Pants.
