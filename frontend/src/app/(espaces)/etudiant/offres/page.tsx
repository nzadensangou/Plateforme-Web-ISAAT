import { PageTitre } from '@/components/espaces/page-titre';
import { OffresListe } from '@/components/features/offres-liste';

export const metadata = { title: 'Stages et emplois' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Stages et emplois" intro="Les offres déposées par les entreprises partenaires et les anciens de l’école. Ouvrez une offre pour la lire et contacter l’entreprise." />
      <OffresListe />
    </>
  );
}
