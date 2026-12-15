import type { Metadata } from 'next';
import '@/styles/globals.css';
import { sans, serif } from '@/lib/fonts';

export const metadata: Metadata = {
  title: { default: 'Espace connecté — ISAAT', template: '%s — ISAAT' },
  robots: { index: false },
};

export default function EspacesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
