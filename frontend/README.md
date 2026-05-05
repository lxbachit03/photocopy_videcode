# Frontend

SEO-first TanStack Start app for the Photocopy marketing site.

## Local Development

```bash
yarn install
yarn dev
```

The app runs from `frontend/` and defaults to port `3000`.

## Build

```bash
yarn build
yarn preview
```

## SEO Baseline

- Route-level metadata lives in `src/lib/seo.ts`
- The homepage is the main indexable page
- `/demo` is marked `noindex`
- `robots.txt` is served from `src/routes/robots[.]txt.ts`
- `sitemap.xml` is served from `src/routes/sitemap[.]xml.ts`
- The social preview image is `public/og-default.svg`

## Production Setup

Set a real canonical origin before deployment:

```bash
VITE_SITE_URL=https://your-domain.example
```

If `VITE_SITE_URL` is omitted, the app falls back to `https://example.com`, which is only suitable for local development.
