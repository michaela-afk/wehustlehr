# Project Context: We Hustle HR

## 1. What's being built

A one-page marketing website for **We Hustle HR** – a global HR community. The goal of the
website is to convince HR professionals to join the community (primary CTA = join the
community / Slack, follow on LinkedIn). The site is a purely informational presentation,
**no forms, no backend, no database**.

- **Website content language:** English (international community) — applies only to the text
  on the website. Communication with Claude Code (chat, explanations, progress notes) follows
  the global `CLAUDE.md` setting and stays in Czech; code, file names and commit messages stay
  in English.
- **Site type:** one-page, static
- **Hosting/deploy:** GitHub → Vercel (auto-deploy), following the standard flow from
  `CLAUDE.md`. Netlify is not considered unless explicitly changed.

## 2. Recommended tech stack

For a one-page static site with no forms and no CMS, the fastest and simplest choice is:

- **Next.js (App Router) + TypeScript** – suitable even for a one-pager because:
  - one-click deployment on Vercel
  - good performance and SEO (static generation)
  - easy to extend later (if a blog, a form, or more pages get added down the line)
- **TypeScript in strict mode**, no `any` (see global `CLAUDE.md`) – applies to this project too
- **Tailwind CSS** – fast styling based on the design tokens defined below
- **No CMS, no database** – content is hardcoded in components/JSON, edited directly in code
- Optional: **Framer Motion** for subtle scroll animations (sections, fade-in), if we want the
  site to feel more alive
- All libraries on the latest stable version (no alpha/beta/RC), per the global rule in
  `CLAUDE.md`

Next.js was also chosen with the `CLAUDE.md` deploy flow in mind (GitHub → Vercel, auto-deploy) –
Next.js on Vercel fits that flow best.

## 3. Branding

### Logo
- Files: `logo.svg` and `logo-transparent.svg` (vector versions, transparent background
  available) — prefer these SVG versions over the original JPG, which is low-resolution and has
  a white background
- Style: bold, geometric sans-serif (see Typography below), playful but clean; "We hustle" in
  dark color, "H" in yellow, "R" in purple

### Colors

| Name           | Hex       | Usage                                          |
|----------------|-----------|--------------------------------------------------|
| Cream (bg)     | `#FAF9F7` | Main page background                              |
| Yellow (accent)| `#FFD84D` | Primary accent, CTA hover, "H" highlight           |
| Purple (accent)| `#9B6BFF` | Secondary accent, CTA buttons, "R" highlight       |
| Ink (text/dark)| `#1C1C2A` | Main text, headings, dark surfaces                 |

### Tone of voice
Energetic, informal, yet still professional – an HR community that doesn't "hustle" in a
stiff, corporate way, but with enthusiasm and mutual support. Short sentences, active verbs,
no corporate newspeak.

### Typography

The logo uses the **Inter** font (Bold/Extra Bold weight) — so Inter is chosen as the single
font for the entire site, to keep the typography consistent with the logo. Inter is
open-source, web-optimized, and covers the full weight range (100–900), so it handles the
whole hierarchy without needing a second font.

| Level                  | Weight              | Size (desktop) | Usage                              |
|-------------------------|----------------------|------------------|---------------------------------------|
| H1 (heading)            | Extra Bold (800)     | 48–64px          | Hero headline                          |
| H2 (subheading)         | Bold (700)           | 32–40px          | Section headings (About, Events...)    |
| H3 (minor heading)      | SemiBold (600)       | 20–24px          | Benefit block / card headings          |
| Body (text)             | Regular (400)        | 16–18px          | Regular paragraph text                 |
| Body emphasis           | Medium (500)         | 16–18px          | Inline emphasis, button labels         |

Implementation in Next.js: load the font via `next/font/google` (`Inter` is available on
Google Fonts including weights 400–900), so no external font file or self-hosting is needed.

## 4. Page structure (sections)

1. **Hero**
   - Logo + headline + subheadline + primary CTA ("Join the community" → link to Slack/LinkedIn)
   - Playful, energetic visual (can use color accents as background shapes/blobs)

2. **About / Mission**
   - Who We Hustle HR is, why the community was founded, who it's for

3. **What you get / Community benefits**
   - Short overview of what membership offers (ties into Slack, newsletter, events)

4. **Events**
   - Overview of the types of events the community runs (meetups, conferences, webinars)

5. **Community channels**
   - Slack (topic-based channels), LinkedIn, newsletter – where and how to get involved

6. **Final CTA / Footer**
   - Repeat the main CTA, contact info, links to LinkedIn and Slack, copyright

## 5. Section content (copy draft)

> These texts are a ready-to-use draft; can be further refined in Claude Code.

### Hero
- **Headline:** "We hustle HR — so you don't have to do it alone."
- **Subheadline:** "A global community for HR people who want to learn faster, connect deeper, and build better workplaces — together."
- **CTA button:** "Join the community"

### About / Mission
- **Heading:** "Why We Hustle HR exists"
- **Body:** "HR can feel like the loneliest job in the room. We Hustle HR is a global community built to change that — a place where HR professionals share real experiences, ask the hard questions, and support each other across borders, industries, and career stages. No corporate fluff. Just people who get it."

### What you get / Benefits
- **Heading:** "What's inside"
- 3 benefit blocks (icon/short text):
  1. **"A community that talks back"** — "Get real answers from real HR people in our Slack, organized into topic-based channels — from compensation to culture to compliance."
  2. **"HR insights, monthly"** — "One newsletter a month with practical tips, trends, and things actually worth reading — no inbox spam."
  3. **"Connection beyond the screen"** — "Live meetups, conferences, and online webinars to learn from peers and build real relationships."

### Events
- **Heading:** "Where we hustle together"
- **Body:** "From in-person meetups and conferences to online webinars, We Hustle HR brings people together — in the room and on the screen. Every event is a chance to learn something new and meet someone who's been exactly where you are."
- (Placeholder for a future list of specific events — currently a general description, can be expanded)

### Community channels
- **Heading:** "Pick your channel"
- **Slack block:** "Join topic-based conversations with HR people from around the world — anytime, async, no pressure."
- **LinkedIn block:** "Follow us for community highlights, event recaps, and HR conversations worth having."
- **Newsletter block:** "One email a month. Practical, no-nonsense HR insights — straight to your inbox."

### Final CTA / Footer
- **Heading:** "Ready to hustle with us?"
- **CTA button:** "Join the community"
- **Footer:** Logo, copyright, links (LinkedIn, Slack), contact email (to be filled in)

## 6. Still needs to be filled in (placeholders to resolve in Claude Code)

- [ ] Specific Slack workspace link (invite link)
- [ ] Specific LinkedIn page link for the community
- [ ] Contact email
- [ ] Newsletter signup link/form (if needed even without an on-site form — e.g. an external
      Mailchimp/Substack page)
- [ ] Any specific photos/illustrations for the hero section (color shapes work for now)

## 7. Implementation notes

- The site will likely be a responsive one-page scroll with smooth transitions between sections
- Since there's no CMS/forms, all content is static — editing text means editing code
- Recommended: smooth scroll + sticky nav with links to each section (About, Benefits, Events,
  Community, Join)
- SEO: meta title/description should include "HR community", "global HR network", etc. for
  better discoverability
- The security baseline from `CLAUDE.md` (no secrets in code, env variables, no wildcard CORS,
  server-side validation) doesn't really apply to the current version of the site, since it has
  no backend or forms. If a form, a newsletter signup with its own backend, or any server-side
  logic gets added in the future, these rules apply in full and can't be skipped just because
  "the site didn't need them before."
