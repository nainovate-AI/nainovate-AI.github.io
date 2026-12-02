import type { Metadata } from "next";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Script from "next/script";
import { PageTracker } from "@/components/tracking/PageTracker";
import { ClickTracker } from "@/components/tracking/ClickTracker";
import { Suspense } from "react";
import { inter, display } from "../fonts";
import JsonLd from '@/components/seo/JsonLd';


export const metadata: Metadata = {
  metadataBase: new URL('https://www.nainovate.ai'),
  title: {
    default: 'Nainovate | The Enterprise AI Decision Platform',
    template: '%s | Nainovate'
  },
  description: 'Nainovate is the AI decision layer on top of the systems you already run: command center, dashboards, search, watchlists, recommendations, workflow and a full audit trail. Built with you by our engineers, or by yours in GenX. SaaS, a dedicated instance, or AI on your own GPUs.',
  keywords: 'enterprise AI decision platform, AI decision platform, decision intelligence, AI agents, command center, watchlists, audit trail, AI on your own GPUs, local models, GenX, Nia',
  authors: [{ name: 'Nainovate Technologies' }],
  openGraph: { siteName: 'Nainovate', type: 'website', images: ['/images/og-home.jpg'] },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: '1fBZJ2dFhVpdyOUx9sismAz9zZwW1G_Wa9hfZykfyDY',
    other: {
    'msvalidate.01': '78A3E50CB2FA531A8672EB9671277FE1'
  }
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nainovate Technologies",
    "alternateName": "Nainovate",
    "url": "https://www.nainovate.ai",
    "logo": "https://www.nainovate.ai/images/Nainovate_Wordmark.svg",
    "description": "The Enterprise AI Decision Platform. One intelligence platform, two experiences: GenX to build intelligence, Nia to apply intelligence.",
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "HITEC City, Cyberabad",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500081",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Sales",
      "email": "info@nainovate.ai",
      "availableLanguage": ["English", "Hindi"]
    },
    "sameAs": [
      "https://www.linkedin.com/company/nainovate",
      "https://twitter.com/nainovate"
    ],
    "areaServed": [
      {
        "@type": "Country",
        "name": "India"
      },
      {
        "@type": "Country", 
        "name": "Oman"
      }
    ]
  };
  
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            // Theme switching disabled — dark only for now.
            // Restore by uncommenting the original detection line and
            // deleting the forced setAttribute line.
            // __html: `(function(){try{var t=localStorage.getItem('nainovate-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else if(t==='system'||!t){document.documentElement.setAttribute('data-theme',window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
            __html: `document.documentElement.setAttribute('data-theme','dark');`,
          }}
        />
      </head>
      <body
        className={`${inter.className} bg-bg text-fg antialiased`}
        suppressHydrationWarning={true}
      >
        {/* Lens filters for .liquid-glass (Chromium applies them; others fall back to frosted glass). */}
        <svg aria-hidden width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="lg-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="9" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="lg-lens-soft" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.004 0.03" numOctaves="1" seed="4" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="3" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-Z1HV8SD1NH"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z1HV8SD1NH');
          `}
        </Script>

        {/* Cloudflare Turnstile is loaded by the two forms that use it (contact
            page, demo-gate modal), not on every page: it is ~85 KB plus a challenge. */}

        <JsonLd data={organizationSchema} />
        <Suspense fallback={<></>}>
          <PageTracker />
        </Suspense>
        <ClickTracker />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}