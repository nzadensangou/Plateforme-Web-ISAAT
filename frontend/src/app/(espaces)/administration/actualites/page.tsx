import { PageTitre } from '@/components/espaces/page-titre';
import { GestionActualites } from '@/components/features/gestion-actualites';

export const metadata = { title: 'Actualités et avis' };

export default function Page() {
  return (
    <>
      <PageTitre titre="Actualités et avis" intro="Créez, publiez et archivez les annonces du site. Chaque action peut être annulée tout de suite après." />
      <GestionActualites />
    </>
  );
}
