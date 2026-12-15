import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageTitre } from '@/components/espaces/page-titre';
import { ValidationDetail } from '@/components/features/validation-detail';
import { soumissions } from '@/lib/data/gestion';

export function generateStaticParams() {
  return soumissions.map((s) => ({ id: s.id }));
}

export const metadata = { title: 'Contrôle des notes' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!soumissions.some((s) => s.id === id)) notFound();
  return (
    <>
      <Link href="/administration/validation-notes" className="lien mb-4 inline-flex min-h-11 items-center gap-2"><ArrowLeft aria-hidden className="size-4" /> Toutes les soumissions</Link>
      <PageTitre titre="Contrôle des notes" />
      <ValidationDetail id={id} />
    </>
  );
}
