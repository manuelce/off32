import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/lib/seo'
import { SEMINARIO_GAIA_PATH } from '@/lib/events'

const title = 'Seminario con Gaia Zuccaro · OFF32'
const description =
  'Seminario OFF32 con Gaia Zuccaro, interaction designer. Lunedì 18 gennaio 2027, dalle 20:00 alle 22:00 (ora di Roma).'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: SEMINARIO_GAIA_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}${SEMINARIO_GAIA_PATH}`,
    siteName: SITE_NAME,
    locale: 'it_IT',
    type: 'website',
    images: [{ url: '/officina32/gaia-zuccaro.webp', alt: 'Gaia Zuccaro sul palco' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/officina32/gaia-zuccaro.webp'],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
