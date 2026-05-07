const fallbackSiteUrl = 'https://example.com'

export const siteConfig = {
  name: 'Photocopy Hoàng Dung',
  title: 'Photocopy Hoàng Dung | In ấn, photocopy và giao hàng toàn quốc',
  description:
    'Photocopy Hoàng Dung nhận in ấn, photocopy tài liệu, in name card, tờ rơi, menu, catalogue và decal tem nhãn với hỗ trợ báo giá nhanh và giao hàng toàn quốc.',
  siteUrl: import.meta.env.VITE_SITE_URL || fallbackSiteUrl,
  ogImagePath: '/og-default.svg',
  socialHandle: '',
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
    meta: [
      { title },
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
      ...(siteConfig.socialHandle
        ? [{ name: 'twitter:site', content: siteConfig.socialHandle }]
        : []),
    ],
    links: [{ rel: 'canonical', href: canonical }],
  }
}

function ensureTrailingSlash(url: string) {
  return url.endsWith('/') ? url : `${url}/`
}
