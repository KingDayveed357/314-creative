<div align="center">

# 314 Creative

**Work that holds up in daylight.**

The website of 314 Creative, a studio in Port Harcourt, Nigeria, that designs and builds
brands, websites and content as one system.

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · React Three Fiber

</div>

---

## Contents

- [The idea in one minute](#the-idea-in-one-minute)
- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [Project map](#project-map)
- [The two sites in one app](#the-two-sites-in-one-app)
- [Design system](#design-system)
- [Motion and 3D](#motion-and-3d)
- [Content: where to change what](#content-where-to-change-what)
- [Forms and the Google Apps Script backend](#forms-and-the-google-apps-script-backend)
- [Honest-content rules](#honest-content-rules)
- [Before launch](#before-launch)
- [Deploying](#deploying)
- [Contributing](#contributing)

---

## The idea in one minute

The visual identity is called **Painted Daylight**. It takes the hand-painted shop signs of
Port Harcourt (bold lettering, flat colour, painted shadows, roller shutters, awnings) and sets them
in a strict, contemporary grid. Every decision follows one test: does it still work in daylight,
on a cheap phone, on a weak connection, for a busy business owner?

That gives the codebase three habits:

1. **Fast and readable first.** Server Components by default; motion and 3D are added on top and
   never hold back the content.
2. **One painted moment per screen.** The hand-painted layer is a signature, not wallpaper.
3. **Honest by construction.** No invented clients, numbers or testimonials. Missing facts are
   hidden from the live site, and the build refuses to publish incomplete case studies.

---

## Quick start

Requires **Node.js 20.9 or newer** and npm.

```bash
git clone https://github.com/KingDayveed357/314-creative.git
cd 314-creative
npm install
cp .env.example .env.local      # every value is optional while developing
npm run dev                     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with placeholders and draft content visible |
| `npm run build` / `npm start` | Production build and server (placeholders hidden) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |
| `npm run check` | Lint, type check and build: **run before every pull request** |

> **Next.js 16 is newer than most tutorials.** Some APIs and conventions differ (for example
> `cacheComponents`). The installed docs at `node_modules/next/dist/docs/` are the reference;
> see `AGENTS.md`.

---

## Environment variables

Copy `.env.example` to `.env.local`. Nothing is required to run the site locally: empty values
are simply hidden or skipped. **Never commit `.env.local`.**

| Variable | Where it's used | If empty |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute links for social preview images | Falls back to localhost |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp links and form fallbacks (international format, no `+`) | WhatsApp links hidden |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact page | Email link hidden |
| `NEXT_PUBLIC_FP_CLOSING_DATE` / `NEXT_PUBLIC_FP_DECISION_DATE` | Founding Partners page | Draft bar asks for them |
| `APPLICATIONS_ENDPOINT` | **Server only.** Google Apps Script URL for all three forms | Forms offer WhatsApp instead |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile spam check | Check skipped |

For local Turnstile testing, Cloudflare publishes dummy keys: site key
`1x00000000000000000000AA` with secret `1x0000000000000000000000000000000AA` (always passes)
or `2x0000000000000000000000000000000AA` (always fails).

---

## Project map

```
apps-script/                  Google Apps Script form backend + setup guide
public/fonts/                 fonts loaded by the 3D sign
src/
  app/
    layout.tsx                root: fonts, metadata, social cards
    globals.css               design tokens, type scale, motion system
    opengraph-image.tsx       main site's social preview (1200×630, built at deploy)
    (main)/                   the 314 Creative site (header, footer, page shutter)
      page.tsx                homepage
      services/               practices, the Daylight Audit, packages
      work/                   Work index and case study template (work/[slug])
      studio/                 founders, beliefs, where we work
      collective/             roles, terms, collaborator application
      contact/                enquiry form and "Received" confirmation
      privacy/                privacy notice
      launch-check/           development-only list of everything still missing
      template.tsx            roller-shutter page transition
    (campaign)/
      founding-partners/      the standalone campaign page, its form, CSS and preview image
  components/
    home/                     HeroVisual (2D/3D switch), HeroSign3D, OneSystem (scroll story)
    motion/RevealObserver.tsx scroll reveals
    paint/Paint.tsx           the painted layer (filters, PaintedText)
    site/                     header, menus, footer, footer signature, founder cards
    forms/HumanCheck.tsx      Turnstile widget
    work/, ui/                work grid, labels, photo slots
  config/
    site.ts                   studio facts and navigation
    offer.ts                  audit, packages, prices, terms
  content/
    team.ts                   founders
    collective.ts             collective roles and terms
    privacy.ts                facts behind the privacy notice
    work/                     case studies, one typed file each
  lib/
    draft.ts                  placeholder rules (dev vs production)
    forms.ts                  validation helpers and the Apps Script client
    human.ts                  server-side Turnstile verification
```

`/partners` redirects to `/founding-partners`, a short link for bios and WhatsApp.

---

## The two sites in one app

Route groups split the app into two experiences that share one codebase, one domain and one
form backend:

| | `(main)` | `(campaign)/founding-partners` |
|---|---|---|
| Purpose | The studio's site | A campaign page shared on its own via WhatsApp and Instagram |
| Chrome | Header, footer, shutter transition | None: standalone |
| Look | Painted Daylight: white, ink, cobalt, sun | Its own: hibiscus, teal, Big Shoulders type |
| Styles | Tailwind + `globals.css` tokens | `founding-partners.css`, scoped under `.fp` |

**Keep them distinct.** Don't restyle the campaign to match the main site, or the other way round.

---

## Design system

All tokens live in `src/app/globals.css` (`@theme`), so Tailwind classes such as `bg-cobalt` or
`text-sun` map to them.

- **Colour:** `daylight` (white), `ink`, `concrete`, `cobalt`, `sun` and `sign-red`, with `-deep` shades and `muted` for secondary text.
  Cobalt and sun carry the brand; red is used sparingly for painted shadows.
- **Type:** Archivo, set wide (`font-stretch:125%`) for display, via the `type-display` class.
  Body text uses Archivo at normal width. Campaign headlines use Big Shoulders.
- **Layout:** the `.wrap` container and a 12-column grid at `md` and above. Mobile layouts are
  designed separately, not just squeezed.
- **Painted layer:** only through `components/paint/Paint.tsx` (SVG filters and `PaintedText`).
  The lettering is a **stand-in** until the commissioned sign painter's originals are digitised;
  swap them in there.

---

## Motion and 3D

Motion follows three ideas from the brand, and nothing is animated just because it can be.

| Idea | Where | How |
|---|---|---|
| **Shutter** | Every main-site page load | `(main)/template.tsx` + `.shutter` CSS |
| **Daylight** | Hero headline; 3D signboard; footer shade | CSS keyframes; `HeroSign3D.tsx` (React Three Fiber); `FooterSignature.tsx` |
| **Brush** | Headings, painted marks, lists | Add `data-reveal`, `data-reveal="mask"`, `data-reveal="brush"` or `data-stagger`; `RevealObserver` does the rest |

- **One pinned scroll story:** `components/home/OneSystem.tsx` (GSAP ScrollTrigger), desktop only.
  Add no others without a strong reason.
- **3D loads only when it should:** at least 900px wide, motion allowed, WebGL2 available and
  Data Saver off. It is loaded with `next/dynamic`, fades in over an SVG poster, and stops
  rendering when scrolled out of view. Everyone else gets the poster.
- **Accessibility:** under `prefers-reduced-motion` there's no shutter, pinning, 3D or cursor
  effects. Reveals only hide content when scripting is on, and a 4-second failsafe shows anything
  missed.
- **Timing:** easing and durations are CSS variables in `globals.css`
  (`--ease-out`, `--ease-shutter`). Reuse them.

---

## Content: where to change what

Almost every piece of copy that the founders still need to decide lives in typed files, not in page markup.

| To change… | Edit |
|---|---|
| WhatsApp, email, dates | `.env.local` (and the host's settings) |
| Reply time, navigation, location | `src/config/site.ts` |
| Audit and package prices, durations, terms | `src/config/offer.ts` |
| Founders' names, bios, portraits | `src/content/team.ts` (portraits in `public/`) |
| Collective roles and terms | `src/content/collective.ts` |
| Privacy facts and retention periods | `src/content/privacy.ts` |
| Case studies | `src/content/work/` |

### How missing content behaves

- **In development**, a missing value shows as a highlighted `[PLACEHOLDER]` so it's easy to spot.
- **In production**, it's left out: no brackets and no grey boxes. Package cards without a price say
  "Priced on request".
- **Unconfirmed terms** (anything flagged `confirmed: false`) keep a yellow draft bar even in
  production. They need deciding, not hiding.
- Open **`/launch-check`** while running `npm run dev` for the full list. It returns 404 in
  production.

### Adding a case study

1. Copy `src/content/work/painting-our-own-name.ts`, fill it in, and register it in
   `src/content/work/index.ts`.
2. Put images in `public/work/<slug>/` and set each picture's `src` and `alt`.
3. Keep `status: "draft"` while writing. Drafts appear only in development.
4. Set `status: "published"` when it's done. **The build fails** if a published case study still
   has placeholders or untaken photos, claims results on self-initiated work, or shows client
   results the client hasn't approved.

---

## Forms and the Google Apps Script backend

The Founding Partners, Contact and Collective forms are client components that post to
**server actions** (`actions.ts` beside each form). Each action:

1. drops bots that fill the hidden honeypot field,
2. validates every field and returns friendly errors, keeping what the visitor typed,
3. verifies the Turnstile token with Cloudflare,
4. forwards the submission to one Google Apps Script, which writes it to a private Google Sheet
   and emails the team and the sender,
5. returns a reference number (`FP-`, `EN-` or `CO-0001`).

If the script or Cloudflare can't be reached, the form offers to send the same details on
WhatsApp, so no enquiry is lost. Set-up takes about 15 minutes: see
[`apps-script/SETUP.md`](apps-script/SETUP.md).

---

## Honest-content rules

These are not style preferences. Pull requests that break them won't be merged.

- **No invented proof:** no fabricated clients, testimonials, logos, statistics, awards or results.
- **Samples are labelled.** Illustrated businesses such as *Ada's Bakery* and *Ibi's Kitchen* are
  made up and must never read as clients.
- **Real photography only** for people and work. No stock or AI-generated "team" or "project" images.
- **Case studies carry one of three labels:** client work, founding partner, or self-initiated.
  Self-initiated work never shows business results.
- **Unknown facts stay unknown.** Use a placeholder; never guess a price, date or name.

---

## Before launch

- [ ] Studio facts in `.env.local` / host settings: WhatsApp, email, dates, site URL
- [ ] Google Apps Script deployed and `APPLICATIONS_ENDPOINT` set; one test through each form
- [ ] Real Turnstile keys
- [ ] Prices, or a decision to keep "Priced on request"
- [ ] Founders' names and bios; collective terms confirmed
- [ ] Privacy notice facts filled in and reviewed against Nigeria's NDPA 2023
- [ ] `/launch-check` shows nothing outstanding
- [ ] `npm run check` passes
- [ ] Tested on a real low-end Android phone, in Safari, and with reduced motion turned on

---

## Deploying

The site is a standard Next.js app and needs a Node runtime, because the forms use server actions.

- **Vercel** runs it with no changes. Commercial sites need a paid plan; check current terms.
- **Other hosts** work if they support Next.js 16 server features. Test the forms after deploying.

Set the same environment variables in the host's settings, then confirm that a shared link shows
the social preview image.

---

## Contributing

1. Branch from `main`: `feature/…`, `fix/…` or `content/…`.
2. Keep Server Components as the default; add `"use client"` only for interaction.
3. Reuse the tokens, `data-reveal` and `Paint` components instead of adding one-off styles or
   animation libraries.
4. Run `npm run check`, test at phone width (375px) and with reduced motion, then open a pull
   request describing what changed and how you checked it.

The founders keep the strategy, brand and programme documents (positioning, offers and the sign
painter brief) privately. Code comments that mention them, such as `SIGN_PAINTER_BRIEF.md`, refer
to those documents.

---

<div align="center">

**314 Creative** · Port Harcourt · Brand, website and content, as one system.

</div>
