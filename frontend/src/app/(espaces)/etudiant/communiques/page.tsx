import { PageTitre } from '@/components/espaces/page-titre';
import { ListeCommuniques } from '@/components/features/liste-communiques';

export const metadata = { title: 'Communiqués' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Communiqués" intro="Les avis officiels de la scolarité et des enseignants. Ouvrez un communiqué pour le lire : il sera marqué comme lu." />
      <ListeCommuniques />
    </>
  );
}
