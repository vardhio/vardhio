# Vardhio marketing website

React, TypeScript, Vite and Tailwind CSS. Every route is pre-rendered to static HTML at build time.

    npm install
    npm run dev           # local development
    npm run build         # type check, build and pre-render into dist/
    npm run preview       # serve dist/
    npm run check:launch  # list unfilled placeholders

Copy `.env.example` to `.env` to set the domain and form endpoints.

## Structure
    src/config/site.ts     company details and placeholders
    src/data/content.ts    navigation, FAQs, plans
    src/content/legal.ts   the six policy pages
    src/components/        header, footer, sections, forms, product mockups
    src/pages/             home, policy layout, 404
    src/seo.ts             titles, descriptions, social tags, JSON-LD
    scripts/               pre-render and launch check
    public/brand/          logo files from the brand pack

## Forms
Each form POSTs JSON (`form`, field values, `consent`, `submittedAt`) to its endpoint and expects a 2xx reply.
Without an endpoint it tells the visitor nothing was sent.

## Deploying
Upload the pre-rendered HTML. Vercel uses `vercel.json`; Netlify and Cloudflare Pages serve clean URLs and `_headers`;
Apache uses the included `.htaccess`. For nginx:

    location / { try_files $uri $uri.html $uri/index.html =404; }
    error_page 404 /404.html;

Cloudflare Workers uses the committed `wrangler.jsonc` and `@cloudflare/vite-plugin`.
`npm run build` writes the static pages, then `npx wrangler deploy` publishes them.
Keep `wrangler.jsonc` in the repo so Cloudflare does not auto-configure and rewrite the build.
