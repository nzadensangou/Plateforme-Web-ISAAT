import { PageTitre } from '@/components/espaces/page-titre';
import { ConcoursAdmin } from '@/components/features/concours-admin';

export const metadata = { title: 'Informations du concours' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Informations du concours" intro="Mettez à jour les dates et les frais. Les visiteurs voient le changement dès la publication." />
      <ConcoursAdmin />
    </>
  );
}
