---
layout: ../../layouts/ContentLayout.astro
title: "SomeNodes vs. Cirrus Runners for macOS CI"
description: "Cirrus Runners rents Apple silicon GitHub Actions runners for a flat monthly fee. SomeNodes runners on your own or your company's Macs are Planned, and free."
h1: "SomeNodes vs. Cirrus Runners"
eyebrow: "Compare"
audience: "buyer"
status: "planned"
primaryKeyword: "cirrus runners alternative"
keywords: ["cirrus runners alternative", "macos github actions runner", "free macos ci", "self-hosted mac runner", "apple silicon ci"]
summary: "Cirrus Runners rents macOS M4 Pro runners for GitHub Actions at a fixed $150 a month per concurrent runner with unlimited minutes (listed 10 Dec 2026). SomeNodes GitHub Actions runners, Planned and not on sale today, will run jobs on Macs you or your company already own, free, in a fresh VM per job. Cirrus is the choice if you don't own spare Macs or need runners today."
published: "2026-11-21"
updated: "2026-12-11"
readingMinutes: 3
faqs:
  - q: "Can I use SomeNodes runners today?"
    a: "Not yet. They are built and switched off while the last safety checks ship. This page will say when they are live."
  - q: "Why only my own or my company's Macs?"
    a: "Apple's macOS license does not allow renting macOS to strangers by the minute, so SomeNodes runs Mac CI only on Macs you or your company own."
  - q: "What happens to my GitHub token and signing keys?"
    a: "The plan is that your GitHub token stays encrypted on SomeNodes, each runner gets a one-job pass that expires, the VM is thrown away after the job, and signing keys are never sent to a Mac."
related: ["/compare/", "/compare/smarty-pants-vs-github-actions-macos-runners/", "/compare/one-account-for-ai-agents/", "/groups/"]
sources:
  - label: "Cirrus Runners (checked 10 Dec 2026)"
    url: "https://cirrus-runners.app/"
---

Cirrus Runners and GitHub's own macOS runners solve the same problem: you need macOS for CI and you'd rather not rack Macs. If your team already has Macs, they spend most nights asleep on desks, which is an expensive way to store a runner.

## How do they compare?

| | SomeNodes runners | Cirrus Runners |
|---|---|---|
| Where jobs run | Macs you or your company own | Cirrus's Macs (macOS M4 Pro) |
| Price | Free | $150 a month per concurrent runner, unlimited minutes |
| A fresh VM per job | Yes | See Cirrus's docs |
| Same account as models and workspaces | Yes | No |
| Status on 21 Nov 2026 | Planned | Available |

Source: [Cirrus Runners](https://cirrus-runners.app/), checked 10 Dec 2026.

**Why pick SomeNodes anyway?** CI would run on Macs you already own at no per-minute charge, under the same account as your models. Cirrus is the one to pick today: it is available and SomeNodes runners are Planned.

## When should I pick Cirrus?

When you don't own spare Macs, need many jobs at once around the clock, or need runners today. A flat fee with no owner's laptop in the loop is a fair trade for a lot of teams.

## When will SomeNodes fit better?

When you or your company already own Macs. Put your company's Macs in a [Group](/groups/) and CI on them will cost nothing, under the same key and balance as your [models and workspaces](/compare/one-account-for-ai-agents/). The Mac's owner comes first: a Mac takes jobs only when its owner allows it.
