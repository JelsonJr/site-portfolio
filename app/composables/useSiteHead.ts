import { seo, techStack } from '~~/data/content'

const shareImageSize = { width: 1200, height: 630 }

export function useSiteHead() {
  const { site, social } = useAppConfig()
  const siteUrl = useSiteConfig().url || undefined
  const route = useRoute()
  const error = useError()

  function absoluteUrl(path: string): string | undefined {
    return siteUrl ? new URL(path, siteUrl).href : undefined
  }

  const canonicalUrl = computed(() => (error.value ? undefined : absoluteUrl(route.path)))
  const shareImageUrl = site.shareImage ? absoluteUrl(site.shareImage) : undefined
  const photoUrl = site.photo ? absoluteUrl(site.photo) : undefined
  const personId = `${absoluteUrl('/') ?? ''}#person`

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${absoluteUrl('/') ?? ''}#website`,
        url: absoluteUrl('/'),
        name: site.name,
        description: seo.description,
        inLanguage: 'pt-BR',
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        jobTitle: site.role,
        description: seo.description,
        url: absoluteUrl('/'),
        image: photoUrl,
        email: site.email ? `mailto:${site.email}` : undefined,
        address: {
          '@type': 'PostalAddress',
          addressLocality: seo.address.locality,
          addressRegion: seo.address.region,
          addressCountry: seo.address.country,
        },
        alumniOf: { '@type': 'CollegeOrUniversity', name: seo.alumniOf },
        knowsAbout: [...techStack.primary.items, ...techStack.secondary.items],
        sameAs: [social.linkedin, social.github],
      },
    ],
  }

  useHead({
    titleTemplate: (title) => (title ? `${title} · ${site.name}` : seo.title),
    link: computed(() => (canonicalUrl.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : [])),
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(structuredData) }],
  })

  useSeoMeta({
    robots: computed(() => (error.value ? 'noindex, follow' : 'index, follow, max-image-preview:large')),
    description: seo.description,
    ogTitle: seo.title,
    ogDescription: seo.description,
    ogType: 'website',
    ogLocale: 'pt_BR',
    ogSiteName: site.name,
    ogUrl: canonicalUrl,
    ogImage: shareImageUrl
      ? { url: shareImageUrl, type: 'image/jpeg', alt: seo.shareImageAlt, ...shareImageSize }
      : undefined,
    twitterCard: 'summary_large_image',
  })
}
