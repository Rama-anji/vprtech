import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vprtech.com'
  
  const routes = [
    '',
    '/about',
    '/services',
    '/services/ai-automation',
    '/services/cloud',
    '/services/devops',
    '/services/data',
    '/industries',
    '/contact',
    '/careers',
    '/job-seekers',
    '/client-services',
  ]

  const sitemap: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : route === '/services' || route === '/industries' ? 0.9 : 0.8,
  }))

  return sitemap
}
