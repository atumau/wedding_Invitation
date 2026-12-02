import type { Metadata, Viewport } from 'next';
import '../styles/tokens.css';
import '../styles/animations.css';
import '../styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  ),
  title: 'Ashutosh & Khushi | Shubh Vivah Invitation',
  description:
    'Join Ashutosh Gupta and Khushi Gupta in celebrating their wedding, December 4–6, 2026 in Prayagraj.',
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'Ashutosh & Khushi — A Royal Celebration of Love',
    description: 'December 4–6, 2026 · Prem Vatika, Prayagraj',
    images: [
      {
        url: '/images/couple-embrace.jpg',
        width: 900,
        height: 1200,
        alt: 'Ashutosh and Khushi wedding invitation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashutosh & Khushi — Shubh Vivah Invitation',
    images: ['/images/couple-embrace.jpg'],
  },
  icons: {
    icon: '/icons/icon.svg',
    apple: '/icons/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#09060c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
