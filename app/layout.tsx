import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Manrope } from 'next/font/google';
import LanguageProvider from '@/components/LanguageProvider';
import SupportModalProvider from '@/components/SupportModal';
import VideoModalProvider from '@/components/VideoModal';
import CookieConsent from '@/components/CookieConsent';
import ClarityAnalytics from '@/components/ClarityAnalytics';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#1f1f1f',
  width: 'device-width',
  initialScale: 1,
};

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yakhyapresident.org'),
  title:
    'Yakhya Diop — Candidat à la présidence de la Confédération Africaine de Kickboxing · WAKO Africa · 2026-2030',
  description:
    'Yakhya Diop, candidat à la présidence de WAKO Africa (Confédération Africaine de Kickboxing). Construire la confiance, révéler les champions. Développer les 54 fédérations, des indicateurs publics et une reddition de comptes trimestrielle. Élection le 24 juin 2026 à Yaoundé.',
  openGraph: {
    title: 'Yakhya Diop — Candidat à la présidence de WAKO Africa',
    description:
      'Construire la confiance, révéler les champions. Une présidence qui sert. Rien d’autre. Mandat 2026-2030.',
    images: ['/images/portrait-01.jpg'],
    locale: 'fr_FR',
    type: 'website',
    url: 'https://www.yakhyapresident.org',
    siteName: 'Yakhya Diop · WAKO Africa',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${bebas.variable} ${manrope.variable}`}>
      <body>
        <LanguageProvider>
          <SupportModalProvider>
            <VideoModalProvider>
              {children}
              <CookieConsent />
            </VideoModalProvider>
          </SupportModalProvider>
        </LanguageProvider>
        <ClarityAnalytics />
      </body>
    </html>
  );
}
