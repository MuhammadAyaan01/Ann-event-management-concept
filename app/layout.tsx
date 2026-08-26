import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'AAN Event Planner, Consultant & Rental | Karachi Event Management',
  description: 'AAN Event Management plans weddings, corporate events, birthdays, university and school functions, launches and conferences in Karachi, with décor, catering support, party props and rentals.',
  applicationName: 'AAN Event Management',
  authors: [{ name: 'AAN Event Management' }],
  creator: 'AAN Event Management',
  publisher: 'AAN Event Management',
  icons: { icon: '/aan-logo.jpg', apple: '/aan-logo.jpg' },
  category: 'Event Planning',
  keywords: ['event planner Karachi', 'wedding planner Karachi', 'corporate event management Karachi', 'event rentals Karachi', 'birthday event planner Karachi', 'product launch event Karachi', 'university event management Karachi', 'AAN Event Management'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    title: 'AAN Event Management | Your Celebration, Our Responsibility',
    description: 'Karachi event planning for weddings, corporate events, birthdays, university and school functions, launches, décor, catering support and rentals.',
    type: 'website',
    locale: 'en_PK',
    siteName: 'AAN Event Management',
    images: [{ url: '/aan-real-stage.jpg', width: 960, height: 720, alt: 'White floral event stage completed by AAN Event Management' }],
  },
  twitter: { card: 'summary_large_image', title: 'AAN Event Management | Event Planner Karachi', description: 'Your celebration, AAN’s responsibility—planning, décor and rentals for events across Karachi.', images: ['/aan-real-stage.jpg'] },
};

export const viewport: Viewport = { themeColor: '#8c3337' };

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'AAN Event Management',
  description: 'Event planning, consulting, décor, catering support and rentals for weddings, corporate events, birthdays, university and school functions, product launches, media conferences and sports events in Karachi.',
  telephone: '+923110429199',
  email: 'jshahzeb24@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
  areaServed: { '@type': 'City', name: 'Karachi' },
  serviceType: ['Wedding Planning', 'Corporate Event Management', 'Birthday Events', 'University and School Functions', 'Product Launches', 'Media Conferences', 'Sports Events', 'Event Décor and Planning', 'Catering Support', 'Party Props and Event Rentals'],
  sameAs: ['https://www.facebook.com/aanrentals/'],
  image: '/aan-real-stage.jpg',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-PK"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}</body></html>;
}
