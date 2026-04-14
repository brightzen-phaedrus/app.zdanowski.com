# CLAUDE.md — app.zdanowski.com

Members-only gated content app for John Zdanowski.

## Stack

- **Next.js 16** App Router + TypeScript + Tailwind CSS v4
- **Clerk** for auth (Google OAuth) — installed via Vercel Marketplace
- **MDX** content in `content/` directory, rendered with next-mdx-remote
- **Vercel** auto-deploys on push to `main`

## Architecture

- `middleware.ts` — Clerk protects `/content(.*)` routes server-side
- `lib/mdx.ts` — reads MDX files from `content/`, parses frontmatter
- `components/header.tsx` — nav with Clerk sign-in/user button
- `content/*.mdx` — gated articles with YAML frontmatter

## Env vars (from Clerk via Vercel Marketplace)

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
- `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`

## Adding content

Create `content/<slug>.mdx`:

```yaml
---
title: "Post Title"
date: "YYYY-MM-DD"
summary: "One-line summary"
tags: ["tag1", "tag2"]
---
```

## Related

- Public blog: zdanowski.com (Hugo + PaperMod, separate repo)
- GitHub: brightzen-phaedrus/app.zdanowski.com
