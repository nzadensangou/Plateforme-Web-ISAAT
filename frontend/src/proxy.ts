import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Ne gère la langue que pour la vitrine publique (/, /fr/..., /en/...).
// Les espaces connectés (/etudiant, /enseignant, ...) restent en français.
export default createMiddleware(routing);

export const config = { matcher: ['/', '/(fr|en)/:path*'] };
