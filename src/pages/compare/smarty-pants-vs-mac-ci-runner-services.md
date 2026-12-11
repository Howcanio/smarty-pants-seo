---
layout: ../../layouts/ContentLayout.astro
title: "Mac CI runners compared: Blacksmith, WarpBuild, Namespace"
description: "Hosted macOS CI runner prices from GitHub, Blacksmith, WarpBuild and Namespace next to running CI on Macs you own with SomeNodes (Planned). Checked 9 Dec 2026."
h1: "Mac CI runners compared with SomeNodes (Planned)"
eyebrow: "Compare"
audience: "buyer"
status: "planned"
primaryKeyword: "macos ci runners compared"
keywords: ["macos ci runners", "blacksmith macos runner price", "warpbuild macos price", "namespace macos runner", "cheapest mac ci"]
summary: "Hosted macOS CI runners charge per minute. On 9 Dec 2026, Blacksmith listed $0.08 a minute for macOS M4 with 3,000 free minutes a month, WarpBuild listed $0.08 to $0.16, and GitHub listed $0.062 for a standard runner. SomeNodes plans to run your CI on Macs you or your company own, free of per-minute charges. That is Planned, not available today."
published: "2026-12-09"
updated: "2026-12-11"
readingMinutes: 4
faqs:
  - q: "What do hosted macOS runners cost?"
    a: "On 9 Dec 2026: Blacksmith $0.08 a minute (M4), WarpBuild $0.08 for 6 vCPU and $0.16 for 12 vCPU, GitHub $0.062 a minute for a standard runner and $0.102 for its arm64 M2 Pro runner. Namespace bills macOS in unit minutes with a multiplier of 10."
  - q: "Can I use SomeNodes for Mac CI today?"
    a: "Not yet. Mac builds are Planned, on Macs you or your company own."
  - q: "Why not run macOS builds on other people's Macs?"
    a: "Apple's macOS license does not allow selling per-minute macOS builds on strangers' Macs, so SomeNodes plans macOS CI only on your own or your company's Macs."
  - q: "What other options run on my own Macs?"
    a: "MacStadium's Orka page says it runs on MacStadium, AWS EC2 Macs or your own Mac hardware, with up to two macOS VMs per node."
related: ["/compare/", "/groups/#roadmap", "/guides/run-github-actions-on-your-own-macs/", "/compare/smarty-pants-vs-cirrus-runners/", "/compare/smarty-pants-vs-github-actions-macos-runners/"]
sources:
  - label: "Blacksmith: pricing (9 Dec 2026)"
    url: "https://www.blacksmith.sh/pricing"
  - label: "WarpBuild: pricing (9 Dec 2026)"
    url: "https://www.warpbuild.com/pricing"
  - label: "Namespace: pricing (9 Dec 2026)"
    url: "https://namespace.so/pricing"
  - label: "GitHub Docs: Actions runner pricing"
    url: "https://docs.github.com/en/billing/reference/actions-runner-pricing"
  - label: "MacStadium: Orka"
    url: "https://macstadium.com/orka"
---

Mac CI is the most expensive kind of CI minute. Here is what the hosted services list today, and where SomeNodes plans to be different.

## What do hosted macOS runners list?

| Service | macOS price | Free usage | Where it runs |
|---|---|---|---|
| GitHub | $0.062 a minute (standard), $0.102 (arm64 M2 Pro) | Plan minutes | GitHub's hosted Macs |
| Blacksmith | $0.08 a minute (M4) | 3,000 free minutes a month | Not stated on the pricing page |
| WarpBuild | $0.08 (6 vCPU), $0.16 (12 vCPU) a minute | Free tier, amount not stated | WarpBuild-hosted Macs |
| Namespace | Unit minutes with a Mac multiplier of 10 | 30-day trial | Its own hardware, mostly M5 Max and some M4 Pro |
| MacStadium Orka | Not listed per minute | No free trials on hosted Macs | MacStadium, AWS EC2 Macs, or your own hardware |

Sources: each provider's pricing page on 9 Dec 2026, linked below. GitHub's price was checked on its docs page.

**Why pick SomeNodes anyway?** Planned Mac CI would run on Macs you or your company own, so there is no per-minute charge for the compute. Hosted runners are available today.

## What is SomeNodes planning?

Running your GitHub Actions on Macs you or your company own, so there is no per-minute charge for the compute. It comes with a free report that shows what you could move to your own Macs. See [Run GitHub Actions on your own Macs](/guides/run-github-actions-on-your-own-macs/) and [Pro](/groups/#roadmap). All of it is Planned.

## What are the limits?

- macOS builds only on your own or your company's Macs, because of Apple's license.
- iPhone app builds are a follow-up, not a promise.
- You supply the Macs, the electricity and their upkeep.

We will mark this page live when it works end to end.
