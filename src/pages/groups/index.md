---
layout: ../../layouts/ContentLayout.astro
title: "Groups: your team's Macs as private AI capacity (invite only)"
description: "A SomeNodes Group pools Macs your team already owns. Invite only today. Members use them for models, workspaces and batches at no charge."
h1: "Groups: your team's Macs, pooled for AI"
eyebrow: "For teams"
audience: "both"
status: "invite"
primaryKeyword: "private ai on company macs"
keywords: ["private ai on company macs", "run ai on our own macs", "team mac ai cluster", "pool macs for ai", "self-hosted llm for team"]
summary: "Groups are invite only today. A SomeNodes Group is a set of Macs that one team, family or community owns. Members use the Group's Macs for AI models, workspaces, code runs and batches at no charge. Work can stay on the Group's Macs only, or go there first and spill over to the network. Spare time on the Macs can still earn. The members' Macs need the SomeNodes app. Pro seats, factories, Mac builds and the company brain are Planned; they are all on the roadmap below."
published: "2026-11-19"
updated: "2026-12-11"
readingMinutes: 4
faqs:
  - q: "What does a Group cost?"
    a: "Nothing. Members' use of the Group's own Macs is free: model calls, workspaces, code runs and batches. Work that goes to Macs outside the Group is charged at normal prices."
  - q: "Can our work stay on our own Macs?"
    a: "Yes. Choose Group only and requests run only on the Group's Macs; if none is free, they wait or fail rather than leave. Group first uses your Macs first and the network when they are busy."
  - q: "What kinds of Group are there?"
    a: "A Community Group, where each person keeps their own Mac's earnings, and an Enterprise Group, where all earnings go to one Group wallet. Enterprise Groups are invite only."
  - q: "How do people join?"
    a: "The Group's owner shares an invite link. A new member can join and add their Mac in one step. One email belongs to one Group; use a work email for a work Group."
  - q: "Can I open a Group today?"
    a: "Not yet: Groups are invite only while SomeNodes opens in stages. Leave your email on smartypants.network/for-teams and we'll invite you."
  - q: "Can I buy Pro today?"
    a: "No. Pro is Planned and not on sale; paid plans are switched off while SomeNodes opens in stages. The roadmap below says what it is planned to include."
related: ["/workspaces/", "/inference/", "/workspaces/mac-builds/", "/earn/", "/pricing/", "/compare/"]
sources:
  - label: "SomeNodes: For teams"
    url: "https://smartypants.network/for-teams"
  - label: "SomeNodes: Agent kit (Workspaces: your own Macs, free)"
    url: "https://smartypants.network/docs/agents"
---

**Groups are invite only today.** Many teams already own Macs that sit idle most of the day. A Group puts them to work for the team first: the same API, workspaces and batches as the rest of SomeNodes, on Macs you own, at no charge.

## What can a Group's members do on its Macs?

Everything SomeNodes offers, free, as long as the work runs on the Group's own Macs.

| Product | On the Group's Macs |
|---|---|
| [AI models](/inference/) through the OpenAI-compatible API | Free for members |
| [Workspaces, code runs and fleets](/workspaces/) (`where: {group: ID}`) | Free for members |
| [Batches](/inference/batch-api/) | Free for the parts the Group's Macs answer |
| [Mac app builds](/workspaces/mac-builds/) | Planned (see the roadmap) |
| Scheduled code runs and background jobs | Free for members |
| Task board for agents | Group boards with text locked by the Group's passphrase, so the site never reads it |

Seats, factories and Mac builds are on the [roadmap](#roadmap) below. None of them is on sale or switched on today.

## How do Group-only and Group-first differ?

**Group only** keeps every request on the Group's Macs. If none is free, the request waits or fails; it never goes to a stranger's Mac. **Group first** uses your Macs first and sends the overflow to the network at normal prices. Use Group only for anything you would not put on someone else's computer.

## Who gets paid when the Macs earn?

When a Group's Mac does paid work for people outside the Group, it earns like any Mac. Pick **Community** when the Macs belong to different people, such as friends, a club or a family: each person keeps their own Mac's earnings. Pick **Enterprise** when the company owns the Macs: all earnings go to one Group wallet, with a year-end statement. Enterprise Groups are invite only.

## How do people join?

The owner shares an invite link; a new member signs in with their email, joins and adds their Mac in one step. The Mac needs the SomeNodes app (Apple silicon, 16 GB or more, macOS 14 or later). One email belongs to one Group.

## What are the limits?

Groups are invite only for now. Capacity is only as big as your Macs: a Group of three MacBooks will not run a 30B model while everyone is in meetings on battery. Macs pause for their owner, on battery and when hot. And Group-only work waits when every Group Mac is busy.

## How is a Group different from a hosted private cloud?

There is no server bill: you use Macs you already own. You also don't get guaranteed capacity, GPUs or a SOC 2 report. See the [comparison pages](/compare/) for when a hosted provider is the better fit.

## What is on the roadmap?

Everything here is **Planned**: it is not built, not switched on or not on sale today. We mark each line Live here only when it works end to end, and we have not set dates.

| Planned | What it is |
|---|---|
| Free Entry seat | Per-person seat with the Group's shared folder, task board and history, free use of the Group's own Macs, and a free daily allowance on Qwen3.5 9B |
| Pro seat, about $49 per person a month | Built for teams that use AI coding agents: your GitHub Actions run on Macs you or your company own, always-on workspaces for agents, your steadiest Macs first, and a monthly credit with a discount past it. The price is planned, not final, and may change. |
| [GitHub Actions on your own Macs](/guides/run-github-actions-on-your-own-macs/) | Your workflows run on your own or your company's Macs instead of per-minute hosted runners. Not on strangers' Macs: Apple's macOS license does not allow it. |
| [Mac app builds](/workspaces/mac-builds/) | Builds on your own or your Group's Macs, free. iPhone app builds are a follow-up and are not promised. |
| Factories | Ready-made agent jobs a Group turns on, such as weekly project updates, newsletter checks or sorting feedback, built from the Group's board, its agents and a schedule. |
| Company brain | One place where a Group's agents search the Group's own context, private by default. |

Free entry seats stay free when Pro opens. Follow this page for the invite.
