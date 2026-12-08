# Wawa Finance

Landing page for Wawa Finance, an Indian funding platform: personal and business funding through Wawa Direct, investors, and partner banks and NBFCs.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · React Hook Form + Zod.

## Run

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL for production
npm run dev                  # http://localhost:6900
npm run build && npm start   # production
```

## Where things live

| What | Where |
| --- | --- |
| All copy, image paths, form options | `src/content/site.ts` |
| Form schema (shared by client and API) | `src/lib/enquiry-schema.ts` |
| Enquiry API route | `src/app/api/enquiry/route.ts` |
| Page sections | `src/components/sections/` |
| Header, footer, scroll progress | `src/components/layout/` |
| Arch image, pill buttons, reveal | `src/components/ui/` |
| Parallax and motion helpers | `src/lib/motion.ts` |
| Colours and fonts | `src/app/globals.css` (`@theme`) |

## Before launch

- **Storage and email**: `src/app/api/enquiry/route.ts` validates and returns success but does not store or send anything yet. See the `TODO(storage)`, `TODO(email)` and `TODO(abuse)` notes.
- **Legal details**: replace the bracketed placeholders in `site.footer.legal` (legal entity, CIN, RBI registration, grievance officer).
- **Privacy and Terms**: `/privacy` and `/terms` are placeholders until reviewed text is ready.
- **Compliance copy**: never promise funding approval or returns, no donations or charity, no invented statistics, testimonials or partner logos.

## Motion and accessibility

- Parallax is reduced on screens under 768px and off for `prefers-reduced-motion`; reveals then fade without movement.
- Scrolling is never intercepted. CTAs are plain `#enquire` anchors, so Back works as normal.
- Hero and section CTAs preselect the form's seeker / investor toggle.

## Photo credits

All photos are from [Unsplash](https://unsplash.com) under the Unsplash License (free for commercial use, attribution not required). Swap any file in `public/images/` keeping the same name, or change the path in `site.ts`.

| File | Unsplash photo |
| --- | --- |
| `hero-portrait.jpg` | [zXR0fNWHDDQ](https://unsplash.com/photos/zXR0fNWHDDQ) |
| `fund-seekers.jpg` | [dz2ApK93Idc](https://unsplash.com/photos/dz2ApK93Idc) |
| `investors-bull.jpg` | [wn57cSQ7VzI](https://unsplash.com/photos/wn57cSQ7VzI) |
| `sector-mobility.jpg` | [PoxO2O9mSW0](https://unsplash.com/photos/PoxO2O9mSW0) |
| `sector-housing.jpg` | [uNC7v_WerqM](https://unsplash.com/photos/uNC7v_WerqM) |
| `sector-health.jpg` | [XvxX8QIJv4w](https://unsplash.com/photos/XvxX8QIJv4w) |
| `sector-payments.jpg` | [z300lDNWM_M](https://unsplash.com/photos/z300lDNWM_M) |
| `gateway-of-india.jpg` | [Ub8Z0UsaWIw](https://unsplash.com/photos/Ub8Z0UsaWIw) |
