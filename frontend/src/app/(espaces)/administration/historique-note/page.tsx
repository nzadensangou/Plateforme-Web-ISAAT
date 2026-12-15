import { PageTitre } from '@/components/espaces/page-titre';
import { HistoriqueNote } from '@/components/features/historique-note';

export const metadata = { title: 'Historique d’une note' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Historique d’une note" intro="Qui a fait quoi, quand, avec quelle valeur avant et après." />
      <HistoriqueNote />
    </>
  );
}
