import { PageTitre } from '@/components/espaces/page-titre';
import { EvenementsListe } from '@/components/features/evenements-liste';

export const metadata = { title: 'Événements' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Événements" intro="Rencontres, conférences et forums organisés avec les anciens de l’école." />
      <EvenementsListe />
    </>
  );
}
