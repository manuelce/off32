import type { MetadataRoute } from 'next'
import { areaPath, SERVICE_AREAS, SERVICE_PAGES, servicePath } from '@/lib/services'
import { BLOG_POSTS, SITE_URL } from '@/lib/seo'

const paths = [
  '',
  '/work',
  '/work/healing-earth',
  '/work/scuppoz',
  '/work/conil-food-tour',
  '/work/duel',
  '/work/monochrome',
  '/work/momento',
  '/work/vecere',
  '/about',
  '/about/manuel-cerasuolo',
  '/about/sara-zeppieri',
  '/about/lorenzo-salvatori',
  '/about/sara-villani',
  '/about/elisabetta-caria',
  '/workshop',
  '/full-stack',
  '/officina32',
  '/seminari/gaia-zuccaro',
  '/blog',
  '/contatti',
  '/servizi',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = paths.map(path => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : path.startsWith('/work/') || path.startsWith('/privacy') || path.startsWith('/cookie') || path.startsWith('/terms') ? 0.4 : 0.8,
  }))

  const hubs = SERVICE_AREAS.map(area => ({
    url: `${SITE_URL}${areaPath(area)}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const services = SERVICE_PAGES.map(service => ({
    url: `${SITE_URL}${servicePath(service)}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const posts = BLOG_POSTS.map(post => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...pages, ...hubs, ...services, ...posts]
}
