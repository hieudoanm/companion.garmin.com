import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('garmin-theme');if(!t){t='garmin-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/companion.garmin.com';
const BASE =
  process.env.NODE_ENV === 'production' ? '/companion.garmin.com' : '';
const LOGO =
  process.env.NODE_ENV === 'production'
    ? '/companion.garmin.com/logo.svg'
    : '/logo.svg';

const NAV_LINKS = [
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Downloads', href: '/downloads/' },
];

const DESCRIPTION =
  'Connect IQ watchfaces for the Garmin Forerunner 55 (fr55, 240×240 MIP): 16 buildable Monkey C watchfaces — hands, rings, dotmatrix, compass, and more.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/companion.garmin.com/'),
  title: {
    default: 'companion.garmin.com',
    template: '%s — companion.garmin.com',
  },
  description: DESCRIPTION,
  keywords: [
    'Garmin',
    'Forerunner 55',
    'companion.garmin.com',
    'Connect IQ',
    'Monkey C',
    'watchface',
    'watch faces',
    'MIP display',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'electronics',
  openGraph: {
    siteName: 'companion.garmin.com',
    type: 'website',
    title: 'companion.garmin.com',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/companion.garmin.com/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'companion.garmin.com',
      url: 'https://hieudoanm.github.io/companion.garmin.com/',
      description: DESCRIPTION,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'companion.garmin.com',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Garmin Connect IQ',
      description: DESCRIPTION,
      url: 'https://hieudoanm.github.io/companion.garmin.com/',
      codeRepository: GITHUB,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="garmin-dark"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="bg-base-100 text-base-content m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar
        name="companion.garmin.com"
        logoSrc={LOGO}
        links={NAV_LINKS}
        githubUrl={GITHUB}
      />
      {children}
      <Footer
        name="companion.garmin.com"
        tagline="Connect IQ watchfaces for Garmin Forerunner 55"
        githubUrl={GITHUB}
      />
    </body>
  </html>
);

export default RootLayout;
