function buildRobotsTxt(siteUrl: string | undefined): string {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /200.html']
  if (siteUrl) lines.push('', `Sitemap: ${new URL('/sitemap.xml', siteUrl).href}`)
  return `${lines.join('\n')}\n`
}

export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return buildRobotsTxt(getSiteConfig(event).url || undefined)
})
