# Frontend

Ứng dụng TanStack Start cho website `Photocopy Hoàng Dung`, ưu tiên nội dung tiếng Việt và SEO cho nhu cầu in ấn toàn quốc.

## Local Development

```bash
yarn install
yarn dev
```

The app runs from `frontend/` and defaults to port `3000`.

Admin login calls the backend through the dev proxy at `/api`, which forwards to `http://localhost:3001`.

## Build

```bash
yarn build
yarn preview
```

## SEO Baseline

- Route-level metadata lives in `src/lib/seo.ts`
- The homepage and `/san-pham/danh-thiep` are the current indexable pages
- `robots.txt` is served from `src/routes/robots[.]txt.ts`
- `sitemap.xml` is served from `src/routes/sitemap[.]xml.ts`
- Production canonical URLs are derived from `VITE_SITE_URL`

## Production Setup

Thiết lập domain thật trước khi deploy production. Đây là biến bắt buộc cho canonical URL, Open Graph URL và sitemap:

```bash
VITE_SITE_URL=https://your-domain.example
```

Nếu chưa cấu hình `VITE_SITE_URL`, ứng dụng sẽ dùng `https://example.com` làm giá trị mặc định. Fallback này chỉ dành cho local development và không được dùng khi deploy production.
