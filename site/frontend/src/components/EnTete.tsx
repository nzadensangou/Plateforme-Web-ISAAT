import type { ReactNode } from 'react'

/** Bandeau de titre des pages intérieures. */
export default function EnTete({ titre, sous }: { titre: string; sous?: ReactNode }) {
  return (
    <div className="-mx-4 -mt-8 mb-8 bg-gradient-to-r from-marque to-teal-700 px-4 py-10 text-white sm:rounded-b-2xl">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold sm:text-4xl">{titre}</h1>
        {sous && <p className="mt-2 max-w-3xl text-lg text-blue-100">{sous}</p>}
      </div>
    </div>
  )
}
