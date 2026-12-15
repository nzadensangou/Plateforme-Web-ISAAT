import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import EnTete from '../components/EnTete'
import Icone from '../components/Icone'
import AdminEmplois from './AdminEmplois'
import AdminEtudiants from './AdminEtudiants'
import AdminFaq from './AdminFaq'
import AdminOffre from './AdminOffre'
import AdminPublications from './AdminPublications'

type Onglet = 'pub' | 'faq' | 'edt' | 'offre' | 'etudiants'

export default function Admin() {
  const { t } = useTranslation()
  const [onglet, setOnglet] = useState<Onglet>('pub')
  const onglets: [Onglet, string, string][] = [
    ['pub', 'publications', t('admin.publications')],
    ['faq', 'faq', t('admin.faq')],
    ['edt', 'emploi', t('admin.emploi')],
    ['offre', 'offre', t('offreAdmin.titre')],
    ['etudiants', 'etudiants', t('etudiantsAdmin.titre')],
  ]
  return (
    <>
      <EnTete titre={t('admin.titre')} />
      <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
        <div role="tablist" aria-orientation="vertical" className="flex min-w-0 gap-1 overflow-x-auto lg:sticky lg:top-24 lg:h-fit lg:flex-col lg:overflow-visible">
          {onglets.map(([k, icone, nom]) => (
            <button key={k} role="tab" id={`tab-${k}`} aria-selected={onglet === k} aria-controls="panneau" onClick={() => setOnglet(k)}
              className={`flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-semibold transition ${
                onglet === k ? 'bg-marque text-white shadow-sm' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 lg:bg-transparent lg:ring-0'}`}>
              <Icone nom={icone} />{nom}
            </button>
          ))}
        </div>
        <div id="panneau" role="tabpanel" aria-labelledby={`tab-${onglet}`} className="carte min-w-0 !p-4 sm:!p-6">
          {onglet === 'pub' && <AdminPublications />}
          {onglet === 'faq' && <AdminFaq />}
          {onglet === 'edt' && <AdminEmplois />}
          {onglet === 'offre' && <AdminOffre />}
          {onglet === 'etudiants' && <AdminEtudiants />}
        </div>
      </div>
    </>
  )
}
