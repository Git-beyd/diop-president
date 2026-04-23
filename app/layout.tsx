import type { Metadata, Viewport } from 'next';
import { Oswald, Raleway, Bebas_Neue, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#070707',
  width: 'device-width',
  initialScale: 1,
};

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});
const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-raleway',
  display: 'swap',
});
const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DIOP — Candidat WAKO Africa',
  description:
    'Yakhya DIOP, Président de la Fédération Sénégalaise de Kickboxing & Muay Thaï. Candidat à la présidence de WAKO Africa — mandat 2026-2030.',
  openGraph: {
    title: 'DIOP — Candidat WAKO Africa',
    description: 'Pour une Afrique du Kickboxing unie & conquérante.',
    images: ['/images/photo-01.JPG'],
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
      className={`${oswald.variable} ${raleway.variable} ${bebas.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
