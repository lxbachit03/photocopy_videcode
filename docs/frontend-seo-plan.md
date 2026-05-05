# SEO-First TanStack Start Setup In `frontend/`

## Summary

Create the TanStack Start app inside a new `frontend/` folder instead of the repo root, and record the agreed implementation plan under `docs/`. The first setup is SEO-first: frontend-only, static-content-driven, self-hosted Node-friendly, Tailwind CSS, strict TypeScript, and Yarn.

## Key Changes

- `frontend/` contains the TanStack Start application.
- `docs/` stores planning and implementation notes for the frontend setup.
- The app uses:
  - TanStack Start
  - Yarn
  - strict TypeScript
  - Tailwind CSS
  - SSR-friendly defaults for indexable marketing pages
- V1 route structure:
  - `/` as the primary SEO landing page
  - `/demo` as a secondary noindex UI showcase
- SEO baseline included from setup:
  - per-route title and description
  - canonical URLs
  - Open Graph and Twitter metadata
  - `robots.txt`
  - `sitemap.xml`
  - semantic heading hierarchy
  - crawlable internal links
- Content strategy:
  - static in-repo content
  - homepage targets photocopy and print-service intent
  - no CMS, auth, API, or backend data layer in V1

## Acceptance Checks

- `frontend/` installs and runs with Yarn
- production build succeeds from `frontend/`
- homepage metadata appears in rendered output
- `robots.txt` and `sitemap.xml` resolve correctly
- homepage has one H1 and clean semantic section structure
- `docs/` contains this plan document
- root instructions point users to `frontend/`

## Deferred

- schema-heavy SEO
- service-page expansion
- blog or content hub
- analytics
- backend integration
- automated tests
- containerization details
