# Frontend

Ứng dụng TanStack Start cho website `Photocopy Hoàng Dung`, ưu tiên nội dung tiếng Việt và SEO cho nhu cầu in ấn toàn quốc.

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
- `robots.txt` is served from `src/routes/robots[.]txt.ts`
- `sitemap.xml` is served from `src/routes/sitemap[.]xml.ts`
- The social preview image is `public/og-default.svg`

## Production Setup

Thiết lập domain thật trước khi deploy:

```bash
VITE_SITE_URL=https://your-domain.example
```

Nếu chưa cấu hình `VITE_SITE_URL`, ứng dụng sẽ dùng `https://example.com` làm giá trị mặc định cho canonical và sitemap. Giá trị này chỉ phù hợp cho local development.
