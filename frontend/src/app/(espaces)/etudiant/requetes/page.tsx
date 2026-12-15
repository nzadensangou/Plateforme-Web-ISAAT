import { PageTitre } from '@/components/espaces/page-titre';
import { RequetesEtudiant } from '@/components/features/requetes-etudiant';

export const metadata = { title: 'Mes requêtes' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Mes requêtes" intro="Attestations, relevés, contestations : déposez votre demande et suivez son traitement étape par étape." />
      <RequetesEtudiant />
    </>
  );
}
