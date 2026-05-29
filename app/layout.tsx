import type { Metadata } from 'next';
import { DM_Sans, DM_Mono, Fraunces } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SITE_URL, SITE_NAME, OG_DEFAULT } from '@/lib/seo';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Manual Handling Training Ireland | HSA-Compliant Courses Nationwide',
    template: '%s | Manual Handling Training Ireland',
  },
  description:
    'Professional manual handling training across Ireland. HSA-compliant half-day courses with practical assessment. 3-year certificate. On-site nationwide or facility in Dunshaughlin, Co. Meath.',
  keywords: [
    'manual handling training ireland',
    'manual handling course ireland',
    'HSA manual handling',
    'on-site manual handling training',
    'manual handling refresher ireland',
  ],
  authors: [{ name: 'Collier Training Solutions', url: 'https://colliertraining.ie' }],
  creator: 'Collier Training Solutions',
  publisher: 'Manual Handling Training Ireland',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    siteName: SITE_NAME,
    images: [{ url: OG_DEFAULT, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [OG_DEFAULT],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE" className={`${dmSans.variable} ${dmMono.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#f7f6f3] text-stone-900 antialiased selection:bg-primary selection:text-white">
        <SiteHeader />
        <main className="flex-1 pt-[72px] lg:pt-[76px]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
