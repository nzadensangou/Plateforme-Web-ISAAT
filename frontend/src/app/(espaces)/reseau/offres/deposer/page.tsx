import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageTitre } from '@/components/espaces/page-titre';
import { DepotOffre } from '@/components/features/depot-offre';

export const metadata = { title: 'Déposer une offre' };

export default function Page() {
  return (
    <>
      <Link href="/reseau/offres" className="lien mb-4 inline-flex min-h-11 items-center gap-2"><ArrowLeft aria-hidden className="size-4" /> Toutes les offres</Link>
      <PageTitre titre="Déposer une offre" intro="Stage, emploi ou projet de fin d’études : trois étapes courtes. Votre saisie est gardée si la connexion coupe." />
      <DepotOffre />
    </>
  );
}
