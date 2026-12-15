import type { ReactNode } from 'react'

const TONS = {
  vert: 'bg-emerald-50 text-emerald-800 ring-emerald-600/25',
  ambre: 'bg-amber-50 text-amber-900 ring-amber-600/30',
  gris: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  rouge: 'bg-red-50 text-red-800 ring-red-600/25',
}

export default function Badge({ ton, children }: { ton: keyof typeof TONS; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${TONS[ton]}`}>{children}</span>
}
