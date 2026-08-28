import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';

// TODO: replace with your real production domain once you have one
const SITE_URL = 'https://www.frozenmountainschool.co.tz';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D0D0D',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Frozen Mountain Nursery, Primary & Secondary School | Dar es Salaam',
    template: '%s | Frozen Mountain School',
  },
  description:
    "Frozen Mountain Nursery, Primary & Secondary School in King'anzi A, Kwembe, Ubungo, Dar es Salaam. Day & boarding admissions open for 2025/2026 — nurturing curious minds and building strong character. \"Where there is a Will, There is a Way.\"",
  keywords: [
    'Frozen Mountain School',
    'nursery school Dar es Salaam',
    'primary school Ubungo',
    'boarding school Tanzania',
    'best schools Dar es Salaam',
    "King'anzi Kwembe school",
    'school admissions Tanzania 2025',
    'day and boarding school Dar es Salaam',
  ],
  authors: [{ name: 'Frozen Mountain Nursery, Primary & Secondary School' }],
  category: 'Education',
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      'sw': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    apple: [{ url: '/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_TZ',
    alternateLocale: 'sw_TZ',
    url: SITE_URL,
    siteName: 'Frozen Mountain Nursery, Primary & Secondary School',
    title: 'Frozen Mountain Nursery, Primary & Secondary School | Dar es Salaam',
    description:
      "Day & boarding admissions open for 2025/2026. Nurturing curious minds, building strong character, in King'anzi A, Kwembe, Ubungo, Dar es Salaam.",
    images: [
      {
        url: '/assets/images/3CDD2C6D-876F-4FEB-B1CD-D5DDE5B1923B-1787748170845.jpg',
        width: 1200,
        height: 630,
        alt: 'Teacher with students in a bright classroom at Frozen Mountain School',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frozen Mountain Nursery, Primary & Secondary School',
    description:
      "Day & boarding admissions open for 2025/2026 in King'anzi A, Kwembe, Ubungo, Dar es Salaam.",
    images: ['/assets/images/3CDD2C6D-876F-4FEB-B1CD-D5DDE5B1923B-1787748170845.jpg'],
  },
  verification: {
    // Add your Google Search Console verification token here once you register the site:
    // google: 'your-verification-token',
  },
};

// Structured data so Google can show a rich result: address, phone, ratings, etc.
const schoolJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: 'Frozen Mountain Nursery, Primary & Secondary School',
  alternateName: 'Frozen Mountain School',
  description:
    "A growing nursery, primary and secondary school in King'anzi A, Kwembe Ward, Ubungo District, Dar es Salaam, offering day and boarding education.",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg`,
  image: `${SITE_URL}/assets/images/3CDD2C6D-876F-4FEB-B1CD-D5DDE5B1923B-1787748170845.jpg`,
  telephone: ['+255717437788', '+255767539963'],
  email: 'frozenschools.mountain24@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: "King'anzi A, Kwembe Ward, Ubungo District",
    addressLocality: 'Dar es Salaam',
    addressCountry: 'TZ',
  },
  areaServed: 'Dar es Salaam',
  sameAs: [
    'https://www.instagram.com/frozen_mountainschooltz',
    'https://wa.me/255717437788',
  ],
  openingHours: 'Mo-Fr 07:00-16:00',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}