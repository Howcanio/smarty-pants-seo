---
layout: ../../layouts/ContentLayout.astro
title: "Is Smarty Pants safe to use?"
description: "What protects your prompts, code and money on Smarty Pants, and what risk remains: your own Macs, Verified Macs, sealed workspaces, spending limits and owner rules."
h1: "Is Smarty Pants safe to use?"
eyebrow: "Trust"
audience: "buyer"
primaryKeyword: "is smarty pants safe"
keywords: ["is smarty pants safe", "smartypants.network safe", "decentralized inference privacy", "is it safe to run ai on other people's macs"]
summary: "Smarty Pants (smartypants.network) is safe for everyday, non-sensitive AI work on its shared network, and private when the work runs on your own or your Group's Macs. Protections include Verified Macs, sealed workspaces with no internet unless you allow it, per-key spending limits and a $20 a month cap per connected agent app. On the shared network, the Mac that answers must read your request in memory, so keep secrets and customer data off it."
published: "2026-12-07"
updated: "2026-12-07"
readingMinutes: 3
faqs:
  - q: "Can a Mac owner read my prompts?"
    a: "On the shared network, the serving Mac decrypts your request in memory to answer it. Owners agree not to read requests and the app doesn't show them, but that is a rule and a design, not a technical guarantee. On your own or your Group's Macs, requests stay on Macs you control."
  - q: "Can an agent run up a big bill?"
    a: "Each key can have its own monthly limit, each connected MCP app is capped at $20 a month, and a batch can carry max_spend_usd. Agents never handle card details: adding money returns a Stripe page a person pays."
  - q: "Is code I run in a workspace isolated?"
    a: "Each workspace is a sealed virtual machine on the Mac, not the Mac itself."
related: ["/earn/safety-and-controls/", "/groups/", "/guides/decentralized-vs-centralized-inference/", "/workspaces/"]
sources:
  - label: "Smarty Pants: llms.txt (privacy, Verified Macs, limits)"
    url: "https://smartypants.network/llms.txt"
  - label: "Smarty Pants: acceptable use"
    url: "https://smartypants.network/legal/acceptable-use"
---

**Smarty Pants (smartypants.network) is safe for everyday, non-sensitive AI work on its shared network of independently owned Macs, and private when the work runs on your own or your Group's Macs.**

## What protects you

- **Your own Macs stay yours.** Calls and workspaces on your own or your Group's Macs don't go out to the network unless you allow it, and each answer says where it ran.
- **Verified Macs.** Add one header and a call runs only on Macs whose request key lives in the Mac's Secure Enclave chip and whose app is an official build we published. With none ready, the call is refused rather than sent elsewhere.
- **Sealed workspaces.** Agent code runs in a throwaway virtual machine, not on the owner's Mac. Internet is off unless you list hosts. Secrets are injected at run time and kept out of logs.
- **Spending limits.** Per-key monthly limits, a $20 a month cap per connected MCP app, and spend caps on batches. Card details stay with Stripe.
- **Owner rules.** Mac owners agree not to read requests, and the app doesn't show them. Owners join by invitation for now.

## What's left

On the shared network, the Mac that answers your request has to read it in memory to answer it. That is true of any network of computers other people run. So don't send passwords, customer records or regulated data on the shared network; run that work on your own or your Group's Macs.

## Before you start

Measure quality on your own non-sensitive examples, keep a fallback provider for work that needs frontier-size models or long context, and give each agent its own key with a monthly limit.
