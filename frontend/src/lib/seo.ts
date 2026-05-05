const fallbackSiteUrl = 'https://example.com'

export const siteConfig = {
  name: 'Photocopy',
  title: 'Photocopy | Fast Print and Document Finishing',
  description:
    'Photocopy helps teams turn files into sharp, ready-to-use print materials with clear pricing, reliable turnaround, and modern document finishing.',
  siteUrl: import.meta.env.VITE_SITE_URL || fallbackSiteUrl,
  ogImagePath: '/og-default.svg',
  socialHandle: '@photocopy',
}

export function toAbsoluteUrl(path: string) {
  return new URL(path, ensureTrailingSlash(siteConfig.siteUrl)).toString()
}

export function buildTitle(pageTitle?: string) {
  return pageTitle ? `${pageTitle} | ${siteConfig.name}` : siteConfig.title
}

export function buildMeta(options?: {
  title?: string
  description?: string
  path?: string
  noIndex?: boolean
}) {
  const title = buildTitle(options?.title)
  const description = options?.description || siteConfig.description
  const canonical = toAbsoluteUrl(options?.path || '/')
  const ogImage = toAbsoluteUrl(siteConfig.ogImagePath)

  return {
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: options?.noIndex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: ogImage },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
      { name: 'twitter:site', content: siteConfig.socialHandle },
    ],
    links: [{ rel: 'canonical', href: canonical }],
  }
}

function ensureTrailingSlash(url: string) {
  return url.endsWith('/') ? url : `${url}/`
}
