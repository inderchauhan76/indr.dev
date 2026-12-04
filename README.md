# indr.dev

A static technical blog built with Astro, ready for Cloudflare Workers. No database or server rendering required.

## Local development

Use Node.js 24 LTS (or a version supported by Astro 7).

```sh
npm ci
npm run dev
```

## Publish an article

1. Copy `src/content/articles/your-first-article.md` to a new `.md` file. Its filename becomes the URL: `docker-networking.md` becomes `/articles/docker-networking/`.
2. Set the title, description, date, and tags. Write your article in Markdown.
3. Set `draft: false`. Drafts and articles dated in the future are excluded from the build, RSS, and sitemap.
4. Commit and push to GitHub. With Workers Builds connected, Cloudflare rebuilds automatically.

Date-based articles require a new build after their publication date; there is no automatic scheduled publishing. Drafts are excluded from the built site, but are still readable by anyone with access to the source repository. Use a private GitHub repository if drafts should be private.

Code fences support syntax highlighting. Markdown headings receive linkable IDs. Articles with multiple second-level headings show a table of contents. Search and topic filters appear after the first article is published. RSS is available at `/rss.xml`.

## Connect GitHub and Cloudflare

Push this folder's contents into your new repository. Do not commit `node_modules`, `dist`, `.astro`, `.wrangler`, or credentials.

In Cloudflare, create a Worker by importing the Git repository using Workers Builds:

- Project root: repository root (if this folder's contents are at the root)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Worker name: `indr-dev` (must match `wrangler.jsonc`)
- Node.js version: 24

First verify the generated `workers.dev` address. Then in the Worker's Settings → Domains & Routes, add `indr.dev` as a Custom Domain. Cloudflare handles DNS and HTTPS for the domain in your account. Check for existing DNS records before connecting; don't replace unrelated email records. Optionally add `www.indr.dev` and configure a Cloudflare redirect rule from `www` to `https://indr.dev`.

For manual deployment from this machine instead:

```sh
npx wrangler login
npm run deploy
```

`wrangler.jsonc` targets your verified Cloudflare account and attaches `indr.dev` as the custom domain. If reusing this project elsewhere, update the account ID, domain route, and site metadata first.

## Personalise

- Homepage: `src/pages/index.astro`
- About page: `src/pages/about.astro`
- Colours and typography: `src/styles/global.css`
- Site metadata and navigation: `src/layouts/Base.astro`
- Domain and sitemap: `astro.config.mjs`

The initial public site has an honest empty notebook, with a draft template in the source. The short About text is starter copy for you to personalise. Google Fonts provides DM Sans and IBM Plex Mono; system font fallbacks work if it is unavailable.

## Verification

```sh
npm run build
npx wrangler deploy --dry-run
```

See Cloudflare's current guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
