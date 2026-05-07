import { createFileRoute } from '@tanstack/react-router'
import { toAbsoluteUrl } from '../lib/seo'

const pages = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/san-pham/danh-thiep', changefreq: 'weekly', priority: '0.8' },
]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const now = new Date().toISOString()
        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages.map(
            (page) => `
  <url>
    <loc>${toAbsoluteUrl(page.path)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
          ),
          '</urlset>',
        ].join('\n')

        return new Response(body, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
            'X-Robots-Tag': 'noindex',
          },
        })
      },
    },
  },
})
