import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AAN Event Management | Where Everything Begins',
  description: 'Thoughtfully planned weddings, corporate events, private celebrations, and event production by AAN Event Management.',
  openGraph: { title: 'AAN Event Management', description: 'Where every meaningful moment begins.', type: 'website', images: [{ url: '/aan-event-hero.png', width: 1792, height: 1024, alt: 'AAN Event Management signature crimson celebration' }] },
  twitter: { card: 'summary_large_image', title: 'AAN Event Management', description: 'Where every meaningful moment begins.', images: ['/aan-event-hero.png'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
