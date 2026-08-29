import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '../context/CartContext';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { FloatingAIChat } from '../components/shared/FloatingAIChat';
import { FloatingWhatsApp } from '../components/shared/FloatingWhatsApp';
import { CartDrawer } from '../components/shared/CartDrawer';
import { MobileBottomBar } from '../components/shared/MobileBottomBar';
import { BUSINESS_INFO } from '../lib/data';

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.name} | Premium Barbershop & AI Grooming Concierge`,
  description:
    'Experience timeless British & Italian master scissorcraft, hot steam towel rituals, and bespoke AI-assisted style consultations in an editorial atelier setting. Book online or chat via WhatsApp.',
  keywords: [
    'Barbershop',
    'Master Barber',
    'Haircut',
    'Beard Trim',
    'Hot Towel Shave',
    'AI Style Recommendation',
    'Men Grooming',
    'Atelier CutsGood',
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: `${BUSINESS_INFO.name} | Classic Cuts. Modern Confidence.`,
    description:
      'Precision grooming, master scissorcraft, and personalized style consultations in an editorial atelier setting.',
    url: '/',
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: `${BUSINESS_INFO.name} Editorial Grooming Atelier`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS_INFO.name} | Premium Barbershop`,
    description: 'Precision grooming and bespoke style consultations in an editorial atelier setting.',
    images: ['https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: BUSINESS_INFO.name,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '142 Heritage Boulevard, Suite 4B',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10013',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.7128,
      longitude: -74.0060,
    },
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '10:00',
        closes: '17:00',
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-brand-bg text-brand-dark flex flex-col selection:bg-brand-teal selection:text-white">
        <CartProvider>
          <Header />
          <main className="flex-1 pb-16 lg:pb-0">{children}</main>
          <Footer />
          <FloatingAIChat />
          <FloatingWhatsApp />
          <CartDrawer />
          <MobileBottomBar />
        </CartProvider>
      </body>
    </html>
  );
}
