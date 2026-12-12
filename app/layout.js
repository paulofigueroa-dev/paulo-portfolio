import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { profile } from '@/lib/data';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const description =
  'Paulo Figueroa is a Shopify Developer specializing in custom Liquid development, high-converting landing pages, and e-commerce optimization for brands worldwide.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Shopify Developer & E-commerce Specialist`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    'Shopify Developer',
    'Liquid developer',
    'Shopify theme development',
    'Shopify landing pages',
    'Conversion rate optimization',
    'E-commerce developer Philippines',
  ],
  authors: [{ name: profile.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: `${profile.name} | Shopify Developer`,
    description,
    siteName: profile.name,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: `${profile.name} | Shopify Developer`,
    description,
  },
};

export const viewport = {
  themeColor: '#0c0d0f',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  address: { '@type': 'PostalAddress', addressCountry: 'PH' },
  knowsAbout: ['Shopify', 'Liquid', 'E-commerce', 'Conversion Rate Optimization', 'Web Development'],
  ...(profile.linkedin ? { sameAs: [profile.linkedin] } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
