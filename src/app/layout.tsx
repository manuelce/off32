import type { Metadata } from 'next'
import CallDock from '@/components/CallDock'
import IubendaProvider from '@/components/IubendaProvider'
import Navbar from '@/components/Navbar'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s · OFF32',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [{ url: '/faviconoff.svg', type: 'image/svg+xml' }],
    shortcut: '/faviconoff.svg',
    apple: '/faviconoff.svg',
  },
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  email: 'connect@off32.it',
  telephone: '+393755639110',
  description: SITE_DESCRIPTION,
  sameAs: ['https://www.instagram.com/off32channel/'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        {/* iubenda cookie banner + autoblocking: must stay first, before GTM,
            so trackers are held until the visitor gives consent. */}
        {/* A plain synchronous script on purpose: next/script defers it and GTM would run first. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script type="text/javascript" src="https://embeds.iubenda.com/widgets/31ee7b3d-1ffc-4819-8396-f52ab426f3bd.js" />
        {/* Case-study videos are the page content. The cookie blocker was leaving the Vimeo players on about:blank even after consent. */}
        <script
          data-cmp-ab="1"
          dangerouslySetInnerHTML={{
            __html: `(function(){var list=window.cmp_block_ignoredomains||(window.cmp_block_ignoredomains=[]);["player.vimeo.com","i.vimeocdn.com","f.vimeocdn.com"].forEach(function(domain){if(list.indexOf(domain)===-1)list.push(domain);});})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NFPQJ3RF');`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NFPQJ3RF"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <Navbar />
        {children}
        <CallDock />
        <IubendaProvider />
      </body>
    </html>
  )
}