import { PageTitre } from '@/components/espaces/page-titre';
import { Annuaire } from '@/components/features/annuaire';

export const metadata = { title: 'Annuaire des anciens' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Annuaire des anciens" intro="Retrouvez des diplômés de l’école par filière, promotion ou entreprise." />
      <Annuaire />
    </>
  );
}
