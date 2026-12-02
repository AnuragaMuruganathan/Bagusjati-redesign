import localFont from 'next/font/local';
import assets from '../lib/generated-assets.json';
import './globals.css';

const cinzel = localFont({
  src: '../public/fonts/cinzel-latin.woff2',
  variable: '--font-cinzel',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
  preload: true,
});

export const metadata = {
  metadataBase: new URL('https://bagusjati.com'),
  title: 'Bagus Jati | Health & Wellbeing Retreat in Ubud, Bali',
  description: 'A five-hectare wellness retreat in the highlands of Tegallalang, Northern Ubud, with private villas, yoga, spa rituals and organic dining.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Bagus Jati | Escape. Breathe. Heal.',
    description: 'A health and wellbeing retreat surrounded by the tropical forests of Northern Ubud.',
    url: '/',
    siteName: 'Bagus Jati',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${assets.hero.base}-1280.webp`,
        width: 1280,
        height: 854,
        alt: 'Bagus Jati villa surrounded by tropical forest',
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cinzel.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
