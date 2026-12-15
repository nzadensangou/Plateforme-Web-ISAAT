import localFont from 'next/font/local';

/**
 * Polices hébergées avec le site (pas de requête vers un serveur externe), préchargées,
 * avec une police de secours ajustée à leurs dimensions pour éviter que la page « saute » au chargement.
 */
export const serif = localFont({
  src: '../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2',
  variable: '--font-serif-src',
  weight: '200 900',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

export const sans = localFont({
  src: '../../node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2',
  variable: '--font-sans-src',
  weight: '200 900',
  display: 'swap',
  adjustFontFallback: 'Arial',
});
