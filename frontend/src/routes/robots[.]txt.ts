import { createFileRoute } from '@tanstack/react-router'
import { toAbsoluteUrl } from '../lib/seo'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: async () => {
        const body = [
          'User-agent: *',
          'Allow: /',
          'Disallow: /search',
          `Sitemap: ${toAbsoluteUrl('/sitemap.xml')}`,
        ].join('\n')

        return new Response(body, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
