# 314 Creative website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. Strategy and design documents are in the folder above this one.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

`npm run build`, `npm run lint` and `npx tsc --noEmit` should all pass before anything ships.

## How it's organised

```
src/
  app/
    layout.tsx                 root: fonts, metadata, tokens (globals.css)
    globals.css                design tokens: main (Painted Daylight) + campaign (Founding Partners)
    (main)/                    the 314 Creative site, with header and footer
      page.tsx                 homepage (built from the approved canvas design)
      services/                Services and the Daylight Audit
      contact/                 enquiry form, server action and the "Received" confirmation
      work/                    Work index and the case study template (work/[slug])
      studio/                  founders, beliefs, where we work
      collective/              roles, terms and the collaborator application form
      privacy/                 privacy notice (DRAFT: needs founders' facts and a legal review)
    (campaign)/                no site header/footer, so campaign pages can be shared alone
      founding-partners/
        page.tsx               the programme page (ported from the standalone HTML)
        founding-partners.css  campaign styles, scoped under .fp
        ApplicationForm.tsx    client form (validation messages, fallback to WhatsApp)
        actions.ts             server action: validates, then forwards to the Google Apps Script
  components/
    paint/Paint.tsx            the painted layer (STAND-IN until the sign painter's originals exist)
    site/                      header, footer, mobile menu
    home/                      hero signboard, drift diagram
    ui/PictureSlot.tsx         placeholder for real photography
  config/site.ts               studio facts: WhatsApp, dates, reply time, nav. Empty values are hidden, never invented
  config/offer.ts              audit, packages, prices, working terms, budget ranges
  content/team.ts              the three founders: names, roles, bios, portraits (empty → [NAME])
  content/collective.ts        collective roles and terms, each marked confirmed or not
  content/privacy.ts           facts behind the privacy notice: legal name, address, host, retention
  content/work/                case studies as typed data, one file each (see "Adding a case study")
  lib/forms.ts                 sends forms to the Google Apps Script; contact and date helpers
```

`/partners` redirects to `/founding-partners`, for Instagram bios and WhatsApp.

## Rules for this codebase

- **Honest content.** No invented clients, testimonials, numbers or dates. Unknown values stay `[PLACEHOLDER]` or come from `config/site.ts`/env, and the page hides them while they're empty.
- **The painted layer** goes only through `components/paint/Paint.tsx`, at most once per screen. When the hand-painted originals arrive, swap them in there.
- **Campaign vs main.** The campaign keeps its own look (hibiscus, teal, Big Shoulders). Don't restyle it to match the main site.
- **Photos.** `PictureSlot` marks where real photos go. Never use stock or generated images of "our team" or "our work".
- **Motion.** Durations and easing live in `globals.css`. Respect `prefers-reduced-motion`. GSAP and 3D come in only where the approved design needs them.

## Adding a case study

1. Copy `src/content/work/painting-our-own-name.ts`, fill it in, and add it to the list in `src/content/work/index.ts`.
2. Put photos in `public/work/<slug>/` and set each picture's `src` and `alt`.
3. Keep `status: "draft"` while writing. Drafts show while developing (`npm run dev`), never on the live site, with a yellow bar listing what's still missing.
4. Set `status: "published"` when it's done. The build fails if a published entry still has [PLACEHOLDERS], photos to take, results on self-initiated work, or results the client hasn't approved.

## Forms: applications and enquiries

All three forms (Founding Partners, Contact and Collective) post to server actions, which validate and forward to one Google Apps Script. It stores each in its own tab. The script saves each application to a private Google Sheet and sends emails to the team and the applicant. Set it up with `../founding-partners/apps-script/SETUP.md`, then put the web app URL in `APPLICATIONS_ENDPOINT`. If the endpoint is missing or down, applicants are offered WhatsApp instead, so nothing is lost silently.

## Motion

Three ideas, used consistently (CSS in `app/globals.css`; review in `../SITE_REVIEW.md`):

- **Shutter:** `app/(main)/template.tsx` lifts a cobalt roller shutter on every page load.
- **Daylight:** the hero headline rises word by word and sunlight falls on "daylight." On large screens with WebGL, `components/home/HeroVisual.tsx` loads a 3D signboard (`HeroSign3D.tsx`, React Three Fiber) over the SVG poster, and pauses it when scrolled away.
- **Brush:** add `data-reveal` (rise), `data-reveal="mask"` (headings) or `data-reveal="brush"` (painted marks) to an element, or `data-stagger` to a list, and `components/motion/RevealObserver.tsx` reveals it on scroll.

The homepage's "One system" section (`components/home/OneSystem.tsx`) is the only pinned, scroll-scrubbed sequence (GSAP ScrollTrigger, desktop only). Under `prefers-reduced-motion` there is no shutter, no pinning and no 3D, and content is never hidden without JavaScript.

## Missing content and the launch check

Missing prices, names, bios and photos show as `[PLACEHOLDERS]` while developing and are left out of production builds (`lib/draft.ts`). Unconfirmed terms keep their draft bars in production until resolved. Open `/launch-check` in development for the full list of what's still open; it returns 404 in production.

## Spam protection

All three forms use a hidden honeypot field and Cloudflare Turnstile. Turnstile is free and doesn't need the site to be on Cloudflare.

1. Sign in to the Cloudflare dashboard with the studio account, open Turnstile and add a widget. Add the live domain (and `localhost` if you want to test with real keys). Choose "Managed" mode.
2. Put the site key in `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the secret key in `TURNSTILE_SECRET_KEY`, in `.env.local` and in the host's environment settings. Never commit the secret.
3. The widget is invisible unless Cloudflare needs the visitor to tick a box. The server verifies every token, and tokens are single-use, so the widget refreshes after each send.
4. If Cloudflare can't be reached, the form offers WhatsApp instead, as it does when the Google script is down.

For testing, Cloudflare publishes dummy keys: site key `1x00000000000000000000AA` with secret `1x0000000000000000000000000000000AA` always passes, and secret `2x0000000000000000000000000000000AA` always fails.

If a Content-Security-Policy header is added later, allow `https://challenges.cloudflare.com` in `script-src` and `frame-src`.

## Social previews

`app/opengraph-image.tsx` makes the preview image for the main site; `app/(campaign)/founding-partners/opengraph-image.tsx` makes the campaign's own. Both are 1200×630 PNGs built at deploy time, using the font files in `src/assets/og` (static TTFs from Google Fonts, under the SIL Open Font License). Set `NEXT_PUBLIC_SITE_URL` to the live address so the image links are absolute. After launch, check a link with WhatsApp or a preview debugger; WhatsApp caches previews, so changes can take a while to show.

## Still to build (in order)

1. Founders' names, bios and portraits in `content/team.ts`; confirm the collective terms in `content/collective.ts`.
2. Budget ranges on the enquiry form, once prices are set (`budgetRanges` in config/offer.ts).
3. Motion: brush draw-on and the shutter page transition (GSAP, after the motion study is approved).
4. Privacy notice: fill in `content/privacy.ts`, then have it reviewed against the NDPA 2023 and GAID 2025. Update it before adding analytics.
5. Cookieless analytics (update the privacy notice first). Create the real Turnstile keys before launch.
6. Hosting: Vercel's Hobby plan is non-commercial only, so use Pro or another host. Check current terms.
