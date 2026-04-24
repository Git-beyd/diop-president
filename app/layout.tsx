import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#0a1f44',
  width: 'device-width',
  initialScale: 1,
};

const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-plex-serif',
  display: 'swap',
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-plex-sans',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title:
    'Yakhya Diop — Candidat à la présidence de WAKO Africa · Mandat 2026-2030',
  description:
    'Yakhya Diop, candidat à la présidence de la Confédération Africaine du Kickboxing et du Muay Thaï. Dix engagements chiffrés, une charte éthique, une redevabilité publique trimestrielle.',
  openGraph: {
    title: 'Yakhya Diop — Candidat à la présidence de WAKO Africa',
    description:
      'Dix engagements pour le changement du kickboxing africain. Mandat 2026-2030.',
    images: ['/images/photo-02.JPG'],
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${plexSerif.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
