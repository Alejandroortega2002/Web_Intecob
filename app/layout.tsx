import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://intecob.com'),
  title: {
    default: 'INTECOB · Instalaciones Técnicas Ortega Bombín',
    template: '%s · INTECOB',
  },
  description:
    'Telecomunicaciones, instalaciones eléctricas y gestión energética con más de 60 años de experiencia. Madrid, Toledo y Guadalajara. Presupuesto gratuito en 24h.',
  applicationName: 'INTECOB',
  keywords: [
    'instalaciones eléctricas Madrid',
    'telecomunicaciones Madrid',
    'fibra óptica Madrid',
    'gestión energética',
    'instalador electricista Alcorcón',
    'Ortega Bombín',
    'boletines eléctricos',
    'autoconsumo solar Madrid',
    'cableado estructurado',
    'INTECOB',
  ],
  authors: [{ name: 'Instalaciones Técnicas Ortega Bombín S.L.' }],
  openGraph: {
    title: 'INTECOB · Instalaciones Técnicas Ortega Bombín',
    description:
      'Cuando la instalación importa, la confianza no se negocia. 60 años de precisión técnica en Madrid, Toledo y Guadalajara.',
    locale: 'es_ES',
    type: 'website',
    siteName: 'INTECOB',
    url: 'https://intecob.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INTECOB · Instalaciones Técnicas Ortega Bombín',
    description: 'Telecomunicaciones, instalaciones eléctricas y gestión energética. Madrid · Toledo · Guadalajara.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  formatDetection: { telephone: true, email: true, address: true },
  alternates: {
    canonical: 'https://intecob.com',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// Schema.org LocalBusiness JSON-LD
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://intecob.com/#business',
  name: 'INTECOB — Instalaciones Técnicas Ortega Bombín',
  alternateName: 'INTECOB',
  url: 'https://intecob.com',
  telephone: ['+34629922886', '+34636956728'],
  email: 'intecob@gmail.com',
  description:
    'Empresa de instalaciones técnicas especializada en telecomunicaciones, instalaciones eléctricas y gestión energética con más de 60 años de experiencia en Madrid, Toledo y Guadalajara.',
  foundingDate: '1965',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tablas de Daimiel 2',
    postalCode: '28924',
    addressLocality: 'Alcorcón',
    addressRegion: 'Madrid',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 40.3459,
    longitude: -3.8428,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Madrid' },
    { '@type': 'AdministrativeArea', name: 'Toledo' },
    { '@type': 'AdministrativeArea', name: 'Guadalajara' },
  ],
  serviceType: ['Instalaciones Eléctricas', 'Telecomunicaciones', 'Gestión Energética', 'Fibra Óptica', 'Autoconsumo Solar'],
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preload" href="/hero.mp4" as="video" type="video/mp4" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="relative bg-ink font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
