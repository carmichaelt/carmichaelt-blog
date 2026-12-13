---
title: Tech Stack
description: What I use to build Trip Timelines, What To Get Me and the other projects on this site.
---

When someone votes on a trip idea from their phone, the organiser should see the vote on their laptop. When someone claims a gift, the rest of the family needs to know before they buy it too. Those two problems have a lot in common, so the apps share much of the same stack.

## Web, mobile and the bits they share

I build the web apps with [Next.js](https://nextjs.org) App Router, React, TypeScript and Tailwind CSS. On mobile I use [Expo](https://expo.dev) and React Native.

In both [Trip Timelines](/projects#trip-timelines) and [What To Get Me](/projects#what-to-get-me), the web and mobile apps talk to the same [Convex](https://convex.dev) backend. Convex keeps the screens in sync. [Clerk](https://clerk.com) handles sign-in and [Polar](https://polar.sh) handles billing. Trip guests can join with just a link and a display name.

Each project lives in a monorepo. I use [Bun](https://bun.sh) for workspaces and dependencies, [Turborepo](https://turborepo.com) to run and cache tasks, and [Vercel](https://vercel.com) to deploy the web app.

## AI and integrations

I use the [AI SDK](https://ai-sdk.dev) with [Vercel AI Gateway](https://vercel.com/ai-gateway) for the trip planner and gift assistant. I can pick a model for a whole conversation and a different one for a small job like tagging a trip idea.

Both apps also expose tools through the [Model Context Protocol](https://modelcontextprotocol.io) (MCP). That's how the What To Get Me plugin lets you work with your wishlists from ChatGPT or Codex.

## Elsewhere

- **Local Community Hub** uses PostgreSQL and Prisma for community data, with Stripe for setup fees and AI credits.
- **ExplainBack** uses WorkOS for learner, guardian and organisation accounts, and Polar for billing.
- **ScratchLists** was another outing for Expo, Clerk and Convex.
- **This site** keeps the writing in Markdown in Git. Convex stores post reactions. I use WebGPU via vgpu for the T on the homepage and for the dunes on the SkyDunes site.
