import type { Metadata } from "next";
import { HomeHero, DecisionDemo } from '@/components/home/HomeHero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { PlatformTour } from '@/components/home/PlatformTour';
import { Sectors } from '@/components/home/Sectors';
import { DeployYourWay } from '@/components/home/DeployAndInvest';
import { HowToStart } from '@/components/home/StartAndFaq';
import JsonLd from '@/components/seo/JsonLd';

const TITLE = 'Nainovate | The Enterprise AI Decision Platform';
const DESCRIPTION =
  'Nainovate is the AI decision layer on top of the systems you already run: command center, dashboards, search, watchlists, recommendations, workflow, coordination and a full audit trail. SaaS, dedicated, on-premises or local models.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://www.nainovate.ai/',
    siteName: 'Nainovate',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/images/og-home.jpg', width: 1200, height: 630, alt: 'The Nainovate Command Center' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function Home() {
  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://www.nainovate.ai",
    "name": "Nainovate",
    "description": DESCRIPTION,
    "publisher": {
      "@type": "Organization",
      "name": "Nainovate Technologies",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.nainovate.ai/images/Nainovate_Dark_Mode.svg"
      }
    }
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Nainovate",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, on-premises",
    "description": DESCRIPTION,
    "brand": { "@type": "Brand", "name": "Nainovate" }
  };

  return (
    <main className="relative bg-bg overflow-hidden">
      <JsonLd data={homepageSchema} />
      <JsonLd data={productSchema} />
      <div className="relative">
        <HomeHero />
        <DecisionDemo />
        <HowItWorks />
        <PlatformTour />
        <Sectors />
        <DeployYourWay />
        <HowToStart />
      </div>
    </main>
  );
}
