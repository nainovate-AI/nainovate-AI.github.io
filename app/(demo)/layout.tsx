import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { inter } from '../fonts';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { DemoGuard } from '@/components/ui/DemoGuard';

export const metadata: Metadata = {
  metadataBase: new URL('https://nainovate.ai'),
  title: 'Nainovate interactive demo',
  description: 'See Nia at work: ask questions, read dashboards and follow every decision in the trace. Demo with fictional data.',
  openGraph: {
    siteName: 'Nainovate',
    title: 'Nainovate interactive demo',
    description: 'See Nia at work: ask questions, read dashboards and follow every decision in the trace. Demo with fictional data.',
    images: ['/images/og-home.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            // The visitor's own choice (the header switch) wins; otherwise the
            // system or browser setting. Runs before paint, so no flash.
            __html: `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem('nainovate-theme');}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}d.setAttribute('data-theme',t);d.style.colorScheme=t;})();`,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-bg text-fg`} suppressHydrationWarning>
        <CustomCursor />
        <DemoGuard>{children}</DemoGuard>
      </body>
    </html>
  );
}