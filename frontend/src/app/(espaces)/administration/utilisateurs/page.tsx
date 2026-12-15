import { PageTitre } from '@/components/espaces/page-titre';
import { UtilisateursAdmin } from '@/components/features/utilisateurs-admin';

export const metadata = { title: 'Utilisateurs et rôles' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Utilisateurs et rôles" intro="Le rôle décide de ce que chacun voit et peut faire. Changez-le uniquement sur demande." />
      <UtilisateursAdmin />
    </>
  );
}
