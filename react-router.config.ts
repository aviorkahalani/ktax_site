import type { Config } from "@react-router/dev/config";

export default {
  // Static site: every page is rendered to HTML at build time.
  // The output in build/client can be hosted on any static host
  // (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
  ssr: false,
  prerender: true,
} satisfies Config;
