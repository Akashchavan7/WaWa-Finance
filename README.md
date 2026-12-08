# WaWa Finance

Landing page for WaWa Finance, an Indian funding platform: personal and business funding through Wawa Direct, investors, and partner banks and NBFCs.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Embla Carousel · React Hook Form + Zod.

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
| Form schemas (shared by client and API) | `src/lib/enquiry-schema.ts`, `src/lib/subscribe-schema.ts` |
| API routes | `src/app/api/enquiry/route.ts`, `src/app/api/subscribe/route.ts` |
| Page sections | `src/components/sections/` |
| Header (mobile menu, active-section nav), footer, scroll progress | `src/components/layout/` |
| Carousel, logo, pill buttons, spotlight card, reveal | `src/components/ui/` |
| Parallax and scroll-scene helpers | `src/lib/motion.ts` |
| Colours, fonts, keyframes | `src/app/globals.css` |

## Page, top to bottom

1. **Parallax intro**: pinned stage with four layers (Sea Link photo, ivory wash, copy, two arches) drifting at different rates; the next section rises over it.
2. **Fundraisers / Investors cards**: pointer-following gold spotlight; the investor card draws a gold chart.
3. **Statement**: lights up word by word on scroll.
4. **Three routes**: sticky stacking cards.
5. **Opportunities carousel**: Embla, built like the shadcn/21st.dev Gallery carousels (drag, arrows, keyboard, progress bar).
6. **Sector marquee**: two rows that speed up and change direction with scroll velocity.
7. **About**: pinned zoom-through scene; an arch window opens to the full Gateway of India.
8. **CTA band**, **enquiry form** (seeker / investor toggle), **curtain-reveal footer** with newsletter.

## Before launch

- **Storage and email**: both API routes validate and return success but do not store or send anything yet. See the `TODO(storage)`, `TODO(email)` and `TODO(abuse)` notes.
- **Legal details**: replace the bracketed placeholders in `site.footer.legal` (legal entity, CIN, RBI registration, grievance officer).
- **Privacy and Terms**: `/privacy` and `/terms` are placeholders until reviewed text is ready.
- **Compliance copy**: never promise funding approval or returns, no donations or charity, no invented statistics, testimonials or partner logos.

## Motion and accessibility

- Scrolling is always native: pinned scenes use CSS `position: sticky`, nothing intercepts the wheel or the Back button. CTAs are plain `#enquire` anchors.
- Parallax is cut to about a third below 1024px. With `prefers-reduced-motion`, parallax and marquees stop, and the pinned About scene becomes a static section.
- The curtain footer only applies on screens at least 1024px wide and 800px tall; focusing anything inside it scrolls it fully into view.
- Hero, card, carousel and CTA buttons preselect the form's seeker / investor toggle.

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
| `hero-sealink.jpg` | [tsXADt9ldio](https://unsplash.com/photos/tsXADt9ldio) |
| `hero-portrait-2.jpg` | [dmXQ81J_yI8](https://unsplash.com/photos/dmXQ81J_yI8) |
| `sector-edtech.jpg` | [lKxSeXSrKlM](https://unsplash.com/photos/lKxSeXSrKlM) |
| `sector-energy.jpg` | [0GbrjL3vZF4](https://unsplash.com/photos/0GbrjL3vZF4) |
| `sector-consumer.jpg` | [93niCN_dqJM](https://unsplash.com/photos/93niCN_dqJM) |
| `cta-sealink.jpg` | [Ixe28uslG2M](https://unsplash.com/photos/Ixe28uslG2M) |
