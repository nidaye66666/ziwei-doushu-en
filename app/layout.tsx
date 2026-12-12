import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Zi Wei Chart · Authentic Zi Wei Dou Shu by Ni Haixia',
  description: 'Based on Ni Haixia’s authentic Zi Wei Dou Shu system, AI gives you an in-depth reading of your chart patterns, decade and annual fortunes, and every area of love, career, wealth and health.',
  keywords: 'Zi Wei Dou Shu, Ni Haixia, Complete Works of Zi Wei Dou Shu, Gu Sui Fu, chart, divination, 14 major stars, 12 palaces',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Zi Wei Chart · Authentic Zi Wei Dou Shu by Ni Haixia',
    description: 'Based on Ni Haixia’s authentic Zi Wei Dou Shu system, AI gives you an in-depth reading of your chart patterns, decade and annual fortunes, and every area of love, career, wealth and health.',
    url: SITE_URL,
    siteName: 'Zi Wei Research',
    locale: 'en_US',
    type: 'website',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION || '808FFC6023A2C359B375DD860FEDA856',
      'baidu-site-verification': process.env.NEXT_PUBLIC_BAIDU_VERIFICATION || '',
      '360-site-verification': process.env.NEXT_PUBLIC_360_VERIFICATION || '',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('ziwei-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);else document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();` }} />
      </head>
      <body className="min-h-screen">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
