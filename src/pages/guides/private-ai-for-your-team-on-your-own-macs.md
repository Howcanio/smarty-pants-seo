---
layout: ../../layouts/ContentLayout.astro
title: "Private AI for your team on your own Macs"
description: "How a team can run AI on Macs it already owns with a Smarty Pants Group: what stays on your Macs, what we store, and what is still coming. Dec 2026."
h1: "Private AI for your team, on the Macs you already own"
eyebrow: "Guide"
audience: "buyer"
status: "invite"
primaryKeyword: "private ai for team"
keywords: ["private ai for team", "run ai on company macs", "keep ai data on our own computers", "team llm on own hardware"]
summary: "A Smarty Pants Group lets a team run AI on Macs it already owns. With Group only, requests run only on the Group's Macs. Ordinary API calls store no prompts or answers, only content-free records such as model, tokens, timing and cost. The Mac that answers still decrypts the request in memory, so this protects data by where it runs, not by cryptography. Groups are invite only for now."
published: "2026-12-09"
updated: "2026-12-09"
readingMinutes: 4
faqs:
  - q: "Can our AI work stay on our own Macs?"
    a: "Yes. Choose Group only and requests run only on the Group's Macs; if none is free they wait or fail rather than leave."
  - q: "Does Smarty Pants store our prompts?"
    a: "Ordinary API calls store no prompts or answers, only content-free records. An account can also turn on zero retention, or send the header X-SmartyPants-Zero-Retention: 1."
  - q: "Is it encrypted so nobody can read it?"
    a: "Not in the sense of end to end. A serving Mac decrypts each request in memory to answer it. On your own Macs that is your hardware. We do not make stronger guarantees today."
  - q: "What is coming for private Groups?"
    a: "Stronger controls for companies are being designed. We will describe them here only once they are built and tested."
  - q: "Can anyone join a Group today?"
    a: "Groups are invite only for now. Leave your email on smartypants.network/for-teams."
related: ["/groups/", "/groups/pro/", "/guides/is-smarty-pants-safe/", "/compare/team-ai-free-plans-and-pro-compared/", "/compare/smarty-pants-vs-open-webui/"]
sources:
  - label: "Smarty Pants: llms.txt (data protection)"
    url: "https://smartypants.network/llms.txt"
  - label: "Smarty Pants: For teams"
    url: "https://smartypants.network/for-teams"
---

Many teams want AI on their own computers, without sending work to a stranger's. Here is what a Group can do today, in plain terms, and where it stops.

## How does a team keep AI work on its own Macs?

Put the team's Macs in a Group and choose Group only. Requests then run only on those Macs. Members use them free for models, workspaces and batches. Group first uses your Macs first and the wider network when they are busy, so choose Group only for sensitive work.

## What does Smarty Pants store?

For ordinary API calls, no prompts or answers: only records of model, tokens, timing and cost. Zero retention can be turned on for an account, or per request with `X-SmartyPants-Zero-Retention: 1`. With `X-SmartyPants-Verified-Macs: required`, a call runs only on Macs whose request key lives in the Secure Enclave and whose app is an official Smarty Pants build.

## What does this not promise?

A Mac that answers a request decrypts it in memory. On the general network that Mac belongs to someone else, and owners agree not to read requests but that is a rule and a design, not a technical guarantee. Do not send sensitive data on the general network. Smarty Pants has no SOC 2 report yet.

## What is coming?

Stronger controls for company Groups are in design, such as locked-down app versions and admin-held keys. We will describe them only when they are built and tested. Read [Is Smarty Pants safe?](/guides/is-smarty-pants-safe/) and the [Groups page](/groups/).
