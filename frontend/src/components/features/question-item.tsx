import { ChevronRight } from 'lucide-react';

/** Une question qui se déplie. Natif (<details>) : fonctionne au clavier et sans JavaScript. */
export function QuestionItem({ q, r, id }: { q: string; r: string; id?: string }) {
  return (
    <details id={id} className="group border-b border-ligne last:border-b-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-1 py-3 text-lg font-semibold hover:bg-bleu-pale/50 [&::-webkit-details-marker]:hidden">
        <ChevronRight aria-hidden className="size-5 shrink-0 text-bleu transition-transform group-open:rotate-90" />
        <span>{q}</span>
      </summary>
      <p className="pb-4 pl-9 pr-2 text-discret text-[1.0125rem] text-[#3d3a35]">{r}</p>
    </details>
  );
}
