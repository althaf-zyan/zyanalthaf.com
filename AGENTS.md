# AI agent guidelines for zyanalthaf.com

Personal site of Muhammed Althaf, freelance digital marketer in Bahrain: home page (profile, stack, experience, projects), blog, now page and bookmarks. Live at https://zyanalthaf.com.

**Stack**: Next.js 16 App Router built with vinext (Vite) and deployed to Cloudflare Workers, TypeScript, React 19, Tailwind CSS v4, shadcn/ui, MDX, Motion, Vitest, pnpm (run through `npx pnpm`, not installed globally).

**Before changing anything, show the owner a plan and wait for approval.**

## Where things live

| What | File |
| --- | --- |
| Name, bio, job title, location, keywords | `src/features/portfolio/data/user.ts` |
| Social links | `src/features/portfolio/data/social-links.ts` |
| Projects, experience, education, stack | `src/features/portfolio/data/` |
| Blog posts | `src/features/doc/content/blog/*.mdx` |
| Now page | `src/app/(app)/(pages)/now/page.tsx` |
| Bookmarks | `src/features/bookmark/data.tsx` |
| Domain, nav, site settings | `src/config/site.ts`, `src/config/navigation.ts` |
| Structured data (JSON-LD) | `src/config/json-ld.ts` |
| Photo | `public/images/avatar.webp` |
| Cloudflare Worker and domains | `cloudflare.config.ts` |

`src/registry/` is a local component library the site imports; it is not a published registry.

## Blog posts

One `.mdx` file per post in `src/features/doc/content/blog/`. The file name is the URL slug. Frontmatter:

```yaml
---
title: "Post title"
description: One or two sentences for search results and link previews.
createdAt: 2026-12-10
updatedAt: 2026-12-10
---
```

Optional: `pinned: true`. `scripts/gen-docs.mjs` bundles the MDX into `src/features/doc/content/docs.generated.ts` before every dev, build and deploy (the Worker has no file system), so never edit that generated file. The blog list, sitemap, RSS and OG image update on their own.

Never invent a date, client, result or URL to make a section look fuller; every list renders nothing when empty.

## Commands

```bash
npx pnpm install          # first time in a fresh checkout
npx pnpm dev              # dev server at http://localhost:3000
npx pnpm test:run         # Vitest
npx pnpm exec eslint src  # lint the source (plain `pnpm lint` also scans build output)
NEXT_PUBLIC_APP_URL=https://zyanalthaf.com npx pnpm deploy:vinext   # build and deploy
npx cf auth login         # when the deploy says the Cloudflare login expired
```

Always deploy with `NEXT_PUBLIC_APP_URL=https://zyanalthaf.com`; without it the sitemap, canonicals and OG images point at localhost.

Pushing to `main` on GitHub (althaf-zyan/zyanalthaf.com) deploys automatically through Cloudflare Workers Builds, which sets both `NEXT_PUBLIC_*` build variables. Manual deploys are only needed when Builds is down.

## Cloudflare notes

- Pages are pre-rendered and served from the static-assets cache. Route handlers (sitemap, rss, llms.txt, `*.md`, `/og/simple`, `/vcard`) run on the Worker, which has no file system: read bundled files with `fs.readFileSync(fileURLToPath(new URL("./rel", import.meta.url)))`, which vinext inlines at build time.
- `cloudflare.config.ts` attaches zyanalthaf.com and www.zyanalthaf.com; the workers.dev URL is off.
- Zone settings: Always Use HTTPS on, minimum TLS 1.2.

## Coding guidelines

- TypeScript strict; kebab-case file names; comments only for "why".
- Tailwind CSS v4; support dark and light modes.
- Headings in sentence case.
- No emojis in code or commit messages.

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
