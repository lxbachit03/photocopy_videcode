# Vietnamese Nationwide Homepage For `Photocopy Hoàng Dung`

## Summary

Rewrite the app into a Vietnamese-first nationwide print-service homepage for `Photocopy Hoàng Dung`. Keep the app frontend-only, place all commercial content on `/`, remove `/demo`, and prioritize real quote/contact channels over placeholder product messaging.

## Key Changes

- Brand updated to `Photocopy Hoàng Dung`.
- All public-facing copy is rewritten in Vietnamese.
- `/` is the only public landing page in scope.
- Homepage content is structured around:
  - photocopy tài liệu
  - in name card
  - in tờ rơi, menu, catalogue
  - in decal tem nhãn
  - gia công sau in
  - báo giá và giao hàng toàn quốc
- Contact channels shown directly on the page:
  - phone `0983959195`
  - email `photocopyhoangdung1974@gmail.com`
  - Zalo `0983959195`
  - working hours `7:00 - 18:00`
- SEO baseline remains:
  - Vietnamese titles and descriptions
  - canonical URL
  - Open Graph metadata
  - `robots.txt`
  - `sitemap.xml`

## Acceptance Checks

- `frontend/` installs and runs with Yarn
- production build succeeds from `frontend/`
- homepage metadata appears in Vietnamese in rendered output
- `robots.txt` and `sitemap.xml` resolve correctly
- homepage has one H1 and clean semantic section structure
- `/demo` is removed from the public experience
- root instructions point users to `frontend/`

## Deferred

- backend quote submission
- dedicated service detail pages
- analytics
- automated tests
- schema-heavy SEO
