import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_NAME, SITE_URL } from "../lib/site";

const inter = Inter({ subsets: ["latin"] });

// Token de verificação do Google Search Console (opcional).
// Definir NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION na Vercel quando a
// propriedade for criada; sem a variável, nenhuma tag é emitida.
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Monte do Pinheirinho | Casa de Campo com Piscina em Santiago do Cacém, Alentejo",
  description: "Casa de férias exclusiva com 6 hectares, 5 quartos e piscina privada em Santiago do Cacém, para grupos até 12 hóspedes. A 1h30 de Lisboa e 20 minutos das praias de Porto Covo.",
  keywords: ["casa de campo Santiago do Cacém piscina", "turismo rural Santiago do Cacém", "casa inteira grupo 10 pessoas Alentejo", "alojamento Porto Covo piscina", "casa de férias Costa Vicentina", "casamento íntimo Alentejo", "reserva direta casa de campo Alentejo"],
  openGraph: {
    title: "Monte do Pinheirinho | Alojamento Exclusivo no Alentejo",
    description: "Privacidade absoluta, piscina exterior e conforto contemporâneo a minutos da Costa Vicentina.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'pt_PT',
    type: 'website',
    images: [
      {
        url: '/foto-espaco.jpeg',
        alt: 'Casa de campo do Monte do Pinheirinho no Alentejo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Monte do Pinheirinho | Alojamento Exclusivo no Alentejo",
    description: "Privacidade absoluta, piscina exterior e conforto contemporâneo a minutos da Costa Vicentina.",
    images: ['/foto-espaco.jpeg'],
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#084063',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org JSON-LD para SEO Local
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": SITE_NAME,
    "image": [
      `${SITE_URL}/foto-espaco.jpeg`,
      `${SITE_URL}/foto-piscina.jpeg`,
      `${SITE_URL}/sala-comum.jpg`,
    ],
    "@id": `${SITE_URL}/#lodging`,
    "url": SITE_URL,
    "telephone": "+351910907432",
    "email": "montedopinheirinho@gmail.com",
    "sameAs": [
      "https://www.instagram.com/montedopinheirinho/",
      "https://www.facebook.com/montedopinheirinho/",
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Foros do Malhão",
      "addressLocality": "Santiago do Cacém",
      "postalCode": "7540-401",
      "addressCountry": "PT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.9011002,
      "longitude": -8.5109246
    },
    "priceRange": "€€€",
    "numberOfRooms": 5,
    "occupancy": {
      "@type": "QuantitativeValue",
      "maxValue": 12
    },
    "checkinTime": "14:00",
    "checkoutTime": "13:00",
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Piscina exterior privada", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "6 hectares de terreno privado", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "5 quartos", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Cozinha totalmente equipada", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Sala de estar com lareira", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Alpendre e relvado para celebrações", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Comodidades para churrascos", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Wi-Fi em toda a propriedade", "value": true }
    ]
  };

  return (
    <html lang="pt">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col bg-stone-50 text-stone-900 antialiased`}>
        <Header />
        <main className="flex-grow pt-14 md:pt-20">
          {children}
        </main>
        <Footer />
        
        {/* Vercel Analytics e Speed Insights */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}