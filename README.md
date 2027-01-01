# Always in Beta · indr.dev

An independent technical publication built with Astro 7, TypeScript, Tailwind 4, MDX, React islands, custom SVG motion, Mermaid, KaTeX, Shiki and Pagefind. Static output deploys to Cloudflare Workers. No database, authentication or AI API is required.

## Local workflow

Use Node 24 (pinned in `.node-version`).

```sh
npm ci
npm run check
npm run build
npm run preview
```

`npm run dev` provides live source editing. Search uses the production Pagefind index, so use build + preview to test search. Social images are rendered at build time. The fonts are self-hosted through Fontsource.

## Publishing

Add `.md` or `.mdx` files under `src/content/articles/`. The relative filename becomes the short article slug. Copy the existing draft template as a starting point.

```yaml
---
title: A clear article title
description: A concise SEO description
summary: A short executive summary
date: 2026-12-04
category: AI Engineering
tags: [Architecture, RAG]
draft: true
demo: false
featured: false
---
```

Set `draft: false` and push to `main` to publish. Future-dated articles stay excluded until a build runs after their date; scheduled publishing is not configured. Drafts are not served, indexed, or included in RSS. This repository is public, so draft source remains publicly readable on GitHub.

The three starter articles are explicitly labelled editorial demos. They are noindexed and excluded from RSS. Set them to `draft: true` or replace them when your original writing is ready. Don't change `demo` to false until the content is yours to publish as an original article.

The homepage automatically lists the latest published articles. Featured links follow the `featured` field. Category filters support all six focus areas; empty categories have a clear message.

## Article components

Import components using the relative paths shown in the sample MDX files:

| Component | Purpose |
| --- | --- |
| `ArchitectureDiagram.tsx` | Toggle guardrails, retrieval and cache; trace a deterministic local request. Use `client:visible`. |
| `AnimatedFlow.astro` | Labelled request stages with light SVG/CSS motion. |
| `ComparisonTable.astro` | Accessible, horizontally scrollable comparison tables. |
| `BenchmarkChart.tsx` | Sortable chart accepting labelled values and units. Use `client:visible`; synthetic data is labelled by default. |
| `CodeComparison.astro` | Side-by-side Shiki code blocks. |
| `TechnicalCallout.astro` | Labelled technical notes and boundaries. |
| `RobotComment.astro` | Optional author-placed Beta commentary. |
| `KeyTakeaways.astro` | A concise article takeaway section. |
| `InteractiveSimulation.tsx` | An explicitly illustrative latency model. Use `client:visible`. |
| `ReferenceList.astro` | Numbered source links with stable citation anchors. |

Fenced `mermaid` blocks render lazily on the client with strict security settings. If rendering fails or JavaScript is disabled, the diagram source remains readable. Math uses `$...$` and `$$...$$`, rendered to static HTML by KaTeX. Tables can be wrapped in `ComparisonTable` for wide technical content.

## Beta and accessibility

The mascot's original SVG separates eyes, head, antenna, arms, and body. `src/scripts/beta.ts` manages state priorities and timed transitions. States: welcome, idle, reading, confused, sleeping, celebration, search, error and theme. Return visits receive a different greeting.

Motion preference is persistent (`beta-motion`). Reduced motion overrides animation, including eye tracking. Mascot commentary is only placed deliberately by the author. Local storage is used solely for appearance, motion and return-visitor preferences; there is no analytics or tracking backend.

Soft grey day mode is the default. Dark mode is optional and an explicit choice is stored in `aib-theme`. This new key avoids carrying over the old design's theme setting. LinkedIn profile and contact links are intentionally omitted until supplied; per-article LinkedIn share links are available.

## SEO and feeds

Canonical URLs, Article JSON-LD, per-article Open Graph PNGs (1200 × 630), RSS at `/rss.xml`, and a sitemap are generated. Demo articles remain available in the on-site search for previewing the publishing experience.

Social images use a consistent dark brand template and original Beta artwork. Their generation happens during the build, never at request time.

## Deployment

GitHub repository: https://github.com/inderchauhan76/indr.dev

Cloudflare Workers Builds watches `main`:

- Build: `npm run build`
- Deploy: `npx wrangler deploy`
- Root: `/`
- Node: 24

`wrangler.jsonc` retains the verified Cloudflare account, `indr.dev` custom domain and `workers.dev` fallback. Cloudflare Pages can also serve `dist/` with the same build command. Other static hosts need their normal 404 configuration; GitHub Pages project subpaths additionally require Astro's `base` setting and consistent URL prefixes.

For manual deployment, run `npm run deploy` with your existing Cloudflare login. Do not commit credentials, `node_modules`, build outputs or runtime state.

## Verification

```sh
npm run check
npm run build
node scripts/verify-build.mjs
npx wrangler deploy --dry-run
```

The interactive lab is educational: it does not run a real LLM, connect to a bank, measure a vendor or send submitted questions to a service. The latency chart and calculation disclose their assumptions.

## Blog design

The homepage and writing archive share an image-led card layout with square corners, a left sidebar for recent posts and topic filters, and a search banner. Mobile navigation collapses into Browse the blog. The typography uses Arial/Helvetica for a clean sans-serif appearance similar to the supplied Cisco reference; Cisco proprietary fonts are not bundled. Dark mode, article content, Pagefind search, and the interactive lab remain available.

Optional article frontmatter `cover: /images/example.webp` chooses a dedicated image. Category defaults and generated artwork details are documented in `docs/editorial-artwork.md`.

### Reader review before publishing

Read the draft in order as someone encountering the topic for the first time. For each paragraph, identify the question it answers and the next question it raises. Define unfamiliar terms where they first matter, preserve supplied examples in their original sections, and distinguish documented product behaviour from the proposed design. Check the diagram against the prose with motion enabled and disabled. Rework any passage that asks the reader to infer who acts, why, or what happens next. Keep details that answer those questions and cut repetition. Article length follows the explanation.
