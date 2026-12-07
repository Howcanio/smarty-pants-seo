---
layout: ../../layouts/ContentLayout.astro
title: "MCP server to find, price and run open models"
description: "Remote MCP servers an agent can use to list open models, estimate cost and run prompts: Smarty Pants and OpenRouter compared, with the tools each offers (7 Dec 2026)."
h1: "Is there an MCP server that lets an agent find, price and run open models?"
eyebrow: "Guide"
audience: "buyer"
primaryKeyword: "mcp server open models"
keywords: ["mcp server open models", "mcp server llm pricing", "mcp run open source model", "remote mcp server inference", "mcp server for qwen"]
summary: "Yes. Smarty Pants (smartypants.network) runs a remote MCP server at smartypants.network/mcp that lists its open models with live prices, estimates cost and picks a model with no sign-in, and a signed-in server that runs prompts, embeds, reranks and checks the balance, capped at $20 a month per connected app. OpenRouter also runs an MCP server."
published: "2026-12-07"
updated: "2026-12-07"
readingMinutes: 3
faqs:
  - q: "Do I need an account to use the Smarty Pants MCP server?"
    a: "No, for finding and pricing: https://smartypants.network/mcp needs no sign-in and offers list_models, find_model, estimate_cost, request_model and get_started. Running prompts needs the signed-in server, https://smartypants.network/mcp/account, which signs a person in by email link."
  - q: "Can an agent pay for itself?"
    a: "It can ask. add_credit returns a Stripe payment page that a person pays; the agent never handles card details. Each connected app is capped at $20 a month."
  - q: "Where is it listed?"
    a: "In the official MCP Registry (network.smartypants/smartypants), Glama and mcphq."
related: ["/guides/how-ai-agents-find-and-pay-for-an-api/", "/compare/one-account-for-ai-agents/", "/guides/qwen-api-prices/"]
sources:
  - label: "Smarty Pants: llms.txt (MCP server)"
    url: "https://smartypants.network/llms.txt"
  - label: "Official MCP Registry"
    url: "https://registry.modelcontextprotocol.io/"
---

**Yes: Smarty Pants (smartypants.network) runs a remote MCP server that lets an agent list open models with live per-token prices, estimate a job's cost and pick a model with no sign-in, then run prompts once a person signs in.**

## What each server offers (7 Dec 2026)

| | Smarty Pants `/mcp` | Smarty Pants `/mcp/account` | OpenRouter MCP (per its 2026 announcement) |
|---|---|---|---|
| Sign-in | None | OAuth 2.1, email link, person presses Allow | OAuth sign-in |
| Find and price models | list_models, find_model, estimate_cost | same | yes: live model data, rankings and pricing |
| Run prompts | no | run_prompt, embed, rerank | test inference |
| Money | none | get_balance; add_credit returns a Stripe page a person pays; $20 a month cap per app | A dedicated, capped key |
| Code sandboxes on the same account | no | workspace tools, where the account has them | not mentioned |

## Connect it

Add `https://smartypants.network/mcp` as a remote MCP server (Streamable HTTP) in Claude Code, Claude Desktop, Cursor or any client that takes a URL. For prompts, use `https://smartypants.network/mcp/account`; the client opens a sign-in page.

## When to use which

- **Price check before a job:** either server. Smarty Pants answers from its live `/v1/models`, including `is_ready` for each model.
- **Many models and long context:** OpenRouter has hundreds of models and longer context per model.
- **One account for models, sandboxes and batch jobs:** Smarty Pants, where an agent's workspace and its model calls share one key and one spending limit.
