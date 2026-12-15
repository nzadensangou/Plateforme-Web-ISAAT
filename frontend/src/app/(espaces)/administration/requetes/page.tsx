import { PageTitre } from '@/components/espaces/page-titre';
import { BoiteReception } from '@/components/features/boite-reception';

export const metadata = { title: 'Requêtes étudiantes' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Requêtes étudiantes" intro="Attestations, relevés, contestations. Chaque changement de statut est visible par l’étudiant." />
      <BoiteReception mode="requetes" />
    </>
  );
}
