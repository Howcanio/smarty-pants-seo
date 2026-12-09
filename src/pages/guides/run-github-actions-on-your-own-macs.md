---
layout: ../../layouts/ContentLayout.astro
title: "Run GitHub Actions on your own Macs (coming)"
description: "How a team can cut a GitHub Actions bill by running CI on Macs it already owns, with GitHub's own list prices, and what Smarty Pants plans to add. Coming soon."
h1: "Run GitHub Actions on your own Macs, and stop paying per minute"
eyebrow: "Guide"
audience: "buyer"
status: "planned"
primaryKeyword: "run github actions on my own mac"
keywords: ["run github actions on my own mac", "self-hosted macos runner", "reduce github actions cost", "mac ci cost"]
summary: "A GitHub Actions job can run on a Mac you own instead of a hosted runner billed per minute. GitHub lists $0.062 a minute for a standard macOS runner. Smarty Pants plans to set this up for you on your own or your company's Macs, with a free savings report first. That is coming soon, not available today."
published: "2026-12-09"
updated: "2026-12-09"
readingMinutes: 4
faqs:
  - q: "Can I do this with Smarty Pants today?"
    a: "Not yet. Mac builds and the savings report are coming soon. This guide explains the idea and the numbers."
  - q: "How much does a hosted macOS runner cost?"
    a: "GitHub lists $0.062 per minute for a standard macOS runner, as checked on 21 November 2026 on docs.github.com. Check GitHub's page for the current price."
  - q: "Is it safe to run CI on my own Mac?"
    a: "For private repositories you control, it is a common setup. For public repositories, outside pull requests can run code on your Mac, so public repos need extra guards."
  - q: "Do you run my macOS builds on other people's Macs?"
    a: "No. Apple's macOS license does not allow selling per-minute macOS builds on strangers' Macs, so Smarty Pants plans macOS CI only on your own or your company's Macs."
related: ["/groups/pro/", "/workspaces/mac-builds/", "/compare/smarty-pants-vs-github-actions-macos-runners/", "/compare/one-account-for-ai-agents/"]
sources:
  - label: "GitHub Docs: Actions runner pricing"
    url: "https://docs.github.com/en/billing/reference/actions-runner-pricing"
  - label: "GitHub Docs: Self-hosted runners"
    url: "https://docs.github.com/en/actions/hosting-your-own-runners"
  - label: "Apple: software license agreements (macOS)"
    url: "https://www.apple.com/legal/sla/"
---

Our own CI bill was the nudge. Howcan's GitHub bill for November 2026 was $636.97, and we are the people who build this. So the first customer for CI on Macs you own is us.

## Why does CI get expensive when agents write the code?

Agents open more pull requests, and each one triggers tests. GitHub bills hosted runners by the minute and rounds each job up to a whole minute, so lots of short jobs cost more than their run time suggests. macOS runners cost the most: GitHub lists $0.062 a minute for a standard one, against $0.006 for a 2-core Linux runner.

## What does running CI on your own Mac look like?

You register a Mac you own as a [self-hosted runner](https://docs.github.com/en/actions/hosting-your-own-runners), and point a workflow at it. GitHub does not bill hosted-runner minutes for that job, and your idle Mac does the work. The cost is your own electricity and the care of the machine.

## What will Smarty Pants add?

Two things, both coming soon:

- **A free savings report.** It reads your GitHub usage and answers one question: what could I move to Macs I already own?
- **Mac builds on your Macs.** Smarty Pants sets up and runs the runners on your own or your company's Macs. See [Pro](/groups/pro/) and [Mac app builds](/workspaces/mac-builds/).

We will mark each one live here once it works end to end.

## What are the limits?

- Macs only on your own or your company's hardware, because of [Apple's license](https://www.apple.com/legal/sla/).
- iPhone app builds are a follow-up, not a promise.
- Public repositories need guards, since outside pull requests can run code on your Mac.
