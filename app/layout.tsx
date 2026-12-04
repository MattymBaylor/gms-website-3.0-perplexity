import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = 'https://growthmindset.ai';

// Google Analytics 4: growthmindset.ai's own property
// (GA account "Google Ads Account", property 524815516, stream 13614123740).
const GA_ID = 'G-K90LREJCJF';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'growthmindset.ai · AI Voice Agents for Home Service Contractors',
    template: '%s · growthmindset.ai',
  },
  description:
    'AI that answers your phone, qualifies the lead, and books the job — before they hang up. 24/7 voice agents built for HVAC, roofing, plumbing, and home services.',
  keywords: [
    'AI voice agent',
    'home service AI',
    'HVAC answering service',
    'roofing lead capture',
    'AI receptionist',
    'missed call recovery',
  ],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'growthmindset.ai',
    title: 'Every Missed Call Is a Job You\'ll Never Know You Lost',
    description:
      'AI that answers your phone, qualifies the lead, and books the job — before they hang up.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'growthmindset.ai — AI Voice Agents for Home Service Contractors' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'growthmindset.ai',
    description: 'AI voice agents for home service contractors.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'growthmindset.ai',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    sameAs: [
      'https://www.linkedin.com/in/mattmartelli',
      'https://www.youtube.com/@matt_martelli',
    ],
    description: 'AI voice agents for home service contractors.',
    founder: {
      '@type': 'Person',
      name: 'Matt Martelli',
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/about/matt.webp`,
      sameAs: ['https://www.linkedin.com/in/mattmartelli'],
    },
  };

  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Skip nav for keyboard users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-btn focus:bg-accent focus:px-4 focus:py-2 focus:text-bg focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
