# zyanalthaf.com

Personal site of Muhammed Althaf, digital marketer in Bahrain: portfolio, blog, now page and bookmarks.

Built on the MIT-licensed [anx-portfolio](https://github.com/AnxForever/anx-portfolio), itself a fork of [chanhdai.com](https://github.com/ncdai/chanhdai.com).

## Edit the content

- Profile, about, socials: `src/features/portfolio/data/user.ts`, `social-links.ts`
- Stack, experience, education, selected work: `src/features/portfolio/data/`
- Blog posts: `src/features/doc/content/blog/*.mdx`
- Now page: `src/app/(app)/(pages)/now/page.tsx`
- Bookmarks: `src/features/bookmark/data.tsx`
- GitHub graph and star button: set `GITHUB_USERNAME` and `SOURCE_CODE_GITHUB_REPO` in `src/config/site.ts`

## Run

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Deploy

Pushing to `main` on GitHub deploys to https://zyanalthaf.com through Cloudflare Workers Builds (deploy command `pnpm run deploy:vinext`, build variables `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL`).

To deploy from this machine instead:

```bash
NEXT_PUBLIC_APP_URL=https://zyanalthaf.com npx pnpm deploy:vinext
```
