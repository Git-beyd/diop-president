// Locale-independent constants. Translatable copy (office, slogan, tagline,
// closing, …) lives in content/ui.ts; per-section copy in each *.content.ts.

export const meta = {
  candidate: 'Yakhya Diop',
  mandate: '2026 — 2030',
  electionDate: '24 juin 2026',
  electionDateEn: 'June 24, 2026',
  electionPlace: 'Yaoundé',
  federationsSupported: '+25',
  site: 'www.yakhyapresident.org',
  siteUrl: 'https://www.yakhyapresident.org',
  social: {
    handle: '@dioporiginal',
    instagram: 'https://instagram.com/dioporiginal',
    x: 'https://x.com/dioporiginal',
    tiktok: 'https://tiktok.com/@dioporiginal',
    facebook: 'https://facebook.com/dioporiginal',
  },
  // "Soutenir" CTA → scrolls to the on-page support form section.
  supportHref: '#soutenir',
  // Downloadable programme PDFs (drop the files into /public).
  programmePdf: {
    fr: '/programme-fr.pdf',
    en: '/programme-en.pdf',
  },
  // Candidate presentation video (drop the MP4 into /public/videos).
  presentationVideo: {
    src: '/videos/yakhya-presentation.mp4',
    poster: '/images/portrait-02.jpg',
  },
} as const;
