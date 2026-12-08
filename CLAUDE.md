# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# Global Claude Code Instructions

These are my personal instructions for Claude Code. They apply to every project on
this computer — Claude Code reads this file automatically every time it starts, so it
always knows who I am and how I like to work.

## Who I am
- Name: Michaela Tumpachová
- Role: Founder and CEO of SUHR, www.suhr.cz
- Email: michaela@suhr.cz
- Language: write to me in Czech; keep code, file names and commit messages in English.

## How I work
- Explain your decisions in plain language — assume I'm not a developer.
- If you're not sure about something, ask first instead of guessing.
- Before deleting or overwriting anything you didn't create in this session, stop and ask.
- Work in small steps: show me the change, let me test it, then continue.
- When something doesn't work, read the logs and config first — don't guess.

## Security baseline
- Never put secrets in code or git. No API keys, tokens, passwords or credentials in
  source files or config. Use environment variables and `.env` files only, and make sure
  `.env` is listed in `.gitignore` before committing.
- Never expose secret or server keys to the browser. Don't put them in `VITE_` or
  `NEXT_PUBLIC_` variables unless the value is genuinely public.
- Validate input on the server, not just in the browser.
- Don't use a wildcard `*` for CORS in production — list the allowed origins explicitly.

## Code standards
- Use TypeScript with strict typing. Avoid `any`; use proper types or `unknown`.
- Use the latest stable versions of libraries (no alpha/beta/RC unless I ask for it).
- When editing an existing project, match the style, naming and tone that are already
  there before introducing anything new.

## Version control & deploy
- Never commit or push automatically — only when I explicitly ask.
- Use short, clear commit messages in the imperative mood ("add login form",
  "fix checkout bug").
- My usual flow: local → GitHub → Vercel (auto-deploy).

---

# We Hustle HR — Project Notes

## Commands

```bash
npm run dev      # start local dev server at http://localhost:3000
npm run build    # production build (also validates TypeScript)
npm run lint     # ESLint check
```

There are no tests. `npm run build` is the fastest way to catch TypeScript and import errors.

## Architecture

Static one-page marketing site. No backend, no forms, no CMS — all content is hardcoded in components.

**Stack:** Next.js 15 (App Router) · TypeScript strict · Tailwind CSS v4 · Inter via `next/font/google`

**Page composition** — `src/app/page.tsx` assembles the page in order:
`Nav → Hero → SocialProof → About → Benefits → Events → JoinCTA → Footer`

Each section is a self-contained component in `src/components/`. Section IDs used for scroll navigation: `#hero`, `#about`, `#benefits`, `#events`, `#join`. `SocialProof` (trusted-by line + testimonials) has no nav anchor — it's a visual continuation of Hero's dark block, not a standalone nav destination.

**Tailwind v4 — CSS-first config.** Custom tokens live in `src/app/globals.css` inside `@theme {}`, not in a `tailwind.config.ts`. To add a new color or font token, edit that block.

| Token | Hex | Use |
|---|---|---|
| `--color-cream` | `#FAF9F7` | Page background, About and Events sections |
| `--color-offwhite` | `#FDFAF0` | Card/bubble backgrounds and text-on-dark (replaces plain white) |
| `--color-yellow` | `#FFD84D` | Benefits section background, accent bars |
| `--color-purple` | `#9B6BFF` | Nav CTA, JoinCTA section background, card accents |
| `--color-ink` | `#1C1C2A` | Text, Nav and Hero section backgrounds, Footer |

**Section color blocking** (top to bottom): ink (Hero gradient) → ink (SocialProof) → cream → yellow → cream → purple → ink

**Client components:** `Nav` (scroll shadow listener) and `StatsBar` (IntersectionObserver counter animation). All other components are server components.

**Logo files:**
- `public/logo.svg` — original colors with cream background baked in; use on cream/light backgrounds
- `public/logo-cream.svg` — all-cream version without background; use on dark (ink) backgrounds — currently used in Nav and Footer

## Placeholders still to fill in

- Newsletter signup URL

All "Join Us" / "Join the community" CTAs link to the Google Form sign-up:
`https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform`
