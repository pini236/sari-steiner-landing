import type { Metadata } from 'next';
import { cormorant, dmSans } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sari Steiner | Architecture and Design',
  description: 'Timeless interiors and thoughtful architecture for discerning clients in Tel Aviv and beyond.',
  keywords: ['interior design', 'architecture', 'Tel Aviv', 'luxury interiors', 'residential design', 'Sari Steiner'],
  authors: [{ name: 'Sari Steiner' }],
  openGraph: {
    title: 'Sari Steiner | Architecture and Design',
    description: 'Crafting timeless interiors and thoughtful spaces for those who believe every room should tell a story.',
    url: 'https://saristeiner.com',
    siteName: 'Sari Steiner',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sari Steiner Architecture and Design',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sari Steiner | Architecture and Design',
    description: 'Crafting timeless interiors and thoughtful architecture.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-cream text-charcoal antialiased grain-overlay">
        {children}
      </body>
    </html>
  );
}
