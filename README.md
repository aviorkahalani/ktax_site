# קהלני חשבונאות ומיסים – אתר תדמית

One-page marketing site built with **React Router v8** (framework mode), pre-rendered to static HTML.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in build/client
npm run preview    # serve the build locally
npm run typecheck
```

## Where things live

- `app/data/business.ts` – all business details (contact info, hours, stats, services). Edit here first.
- `app/components/` – one component per section (Header, Hero, Services, About, WhyUs, Contact, Footer).
- `app/routes/home.tsx` – the page, SEO meta tags and schema.org (AccountingService) data.
- `app/app.css` – design tokens (colors, fonts) at the top, light and dark themes.

## Contact form

There is no server. The form builds a ready message and opens it in WhatsApp
(`wa.me`) to the office number, so the visitor only needs to press Send.

## Deploying

`ssr: false` + `prerender: true`, so `build/client` is a plain static site.
Upload it to Netlify, Vercel, Cloudflare Pages or GitHub Pages.
