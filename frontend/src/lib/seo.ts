const fallbackSiteUrl = 'https://example.com'

export const siteConfig = {
  name: 'Photocopy Hoàng Dung',
  title: 'Photocopy Hoàng Dung | Photocopy tài liệu, in màu và giao hàng toàn quốc',
  description:
    'Photocopy Hoàng Dung nhận photocopy tài liệu, in màu, in menu, bao thư, danh thiếp và decal tem nhãn với hỗ trợ báo giá nhanh, giao hàng toàn quốc.',
  siteUrl: import.meta.env.VITE_SITE_URL || fallbackSiteUrl,
  ogImagePath: '/images/logo.svg',
  socialHandle: '',
}

export const businessInfo = {
  name: 'Photocopy Hoàng Dung',
  phone: '+84983959195',
  displayPhone: '0983 959 195',
  email: 'photohoangdung1974@gmail.com',
  zaloUrl: 'https://zalo.me/0983959195',
  openingHours: '7:00 - 18:00',
  openingHoursIso: ['Mo-Su 07:00-18:00'],
  serviceArea: 'Toàn quốc',
  countryCode: 'VN',
  logoPath: '/images/logo.svg',
}

type SchemaNode = Record<string, unknown>

export function toAbsoluteUrl(path: string) {
  return new URL(path, ensureTrailingSlash(siteConfig.siteUrl)).toString()
}

export function buildTitle(pageTitle?: string) {
  if (!pageTitle) {
    return siteConfig.title
  }

  return pageTitle.includes(siteConfig.name) ? pageTitle : `${pageTitle} | ${siteConfig.name}`
}

export function buildMeta(options?: {
  title?: string
  description?: string
  path?: string
  noIndex?: boolean
  ogType?: 'website' | 'article' | 'product'
  keywords?: string[]
  structuredData?: SchemaNode[]
}) {
  const title = buildTitle(options?.title)
  const description = options?.description || siteConfig.description
  const canonical = toAbsoluteUrl(options?.path || '/')
  const ogImage = toAbsoluteUrl(siteConfig.ogImagePath)

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(options?.keywords?.length
        ? [{ name: 'keywords', content: options.keywords.join(', ') }]
        : []),
      { name: 'robots', content: options?.noIndex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: options?.ogType || 'website' },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: ogImage },
      { property: 'og:locale', content: 'vi_VN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
      ...(siteConfig.socialHandle
        ? [{ name: 'twitter:site', content: siteConfig.socialHandle }]
        : []),
    ],
    links: [{ rel: 'canonical', href: canonical }],
    scripts: buildStructuredDataScripts(options?.structuredData),
  }
}

export function buildStructuredDataScripts(items?: SchemaNode[]) {
  if (!items?.length) {
    return undefined
  }

  return items.map((item) => ({
    type: 'application/ld+json',
    children: JSON.stringify(item),
  }))
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: businessInfo.name,
    url: siteConfig.siteUrl,
    logo: toAbsoluteUrl(businessInfo.logoPath),
    image: toAbsoluteUrl(siteConfig.ogImagePath),
    email: businessInfo.email,
    telephone: businessInfo.phone,
    areaServed: businessInfo.countryCode,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: businessInfo.phone,
        email: businessInfo.email,
        areaServed: businessInfo.countryCode,
        availableLanguage: ['vi'],
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '07:00',
        closes: '18:00',
      },
    ],
  }
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    inLanguage: 'vi-VN',
  }
}

export function buildServiceSchema(options: {
  name: string
  description: string
  path: string
  serviceType: string
  areaServed?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: options.name,
    description: options.description,
    serviceType: options.serviceType,
    provider: {
      '@type': 'Organization',
      name: businessInfo.name,
      telephone: businessInfo.phone,
      email: businessInfo.email,
    },
    areaServed: options.areaServed || businessInfo.countryCode,
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: toAbsoluteUrl(options.path),
      availableLanguage: ['vi'],
    },
    url: toAbsoluteUrl(options.path),
  }
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  }
}

function ensureTrailingSlash(url: string) {
  return url.endsWith('/') ? url : `${url}/`
}
