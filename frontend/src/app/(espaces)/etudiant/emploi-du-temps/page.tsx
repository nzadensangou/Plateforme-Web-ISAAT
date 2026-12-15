import { PageTitre } from '@/components/espaces/page-titre';
import { EmploiDuTemps } from '@/components/features/emploi-du-temps';

export const metadata = { title: 'Emploi du temps' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Emploi du temps" intro="Vos cours de la semaine, les examens et les rattrapages. Les changements de salle et les reports sont signalés." />
      <EmploiDuTemps />
    </>
  );
}
