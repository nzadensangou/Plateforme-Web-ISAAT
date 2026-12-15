import { PageTitre } from '@/components/espaces/page-titre';
import { PlanningAdmin } from '@/components/features/planning-admin';

export const metadata = { title: 'Emplois du temps' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Emplois du temps" intro="Semaine du 14 au 19 décembre 2026. Le système repère les salles occupées deux fois et bloque la publication tant qu’il en reste." />
      <PlanningAdmin />
    </>
  );
}
