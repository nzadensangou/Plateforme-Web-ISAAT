import { PageTitre } from '@/components/espaces/page-titre';
import { OffresListe } from '@/components/features/offres-liste';

export const metadata = { title: 'Stages et emplois' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Stages et emplois" intro="Consultez les offres de l’école et déposez les vôtres : stages, emplois ou projets de fin d’études." />
      <OffresListe deposer />
    </>
  );
}
