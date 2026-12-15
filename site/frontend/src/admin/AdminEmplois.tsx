import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '../api'
import { Chargement, Erreur, useMessage } from '../components/Etat'
import { dateHeure } from '../format'
import { useApi } from '../useApi'

type FormationAdmin = { id: number; nom: string; emploiMisAJour: string | null }

export default function AdminEmplois() {
  const { t, i18n } = useTranslation()
  const message = useMessage()
  const { donnees, erreur, chargement, recharger } = useApi<FormationAdmin[]>('/admin/formations')
  const [retour, setRetour] = useState<{ id: number; ok: boolean; texte: string } | null>(null)

  const deposer = async (f: FormationAdmin, fichier: File | undefined) => {
    if (!fichier) return
    const corps = new FormData()
    corps.append('fichier', fichier)
    try {
      await api(`/admin/formations/${f.id}/emploi-du-temps`, { method: 'PUT', body: corps })
      setRetour({ id: f.id, ok: true, texte: t('admin.depose') })
      recharger()
    } catch (e) {
      setRetour({ id: f.id, ok: false, texte: message(e) })
    }
  }
  return (
    <>
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      <ul className="space-y-3">
        {donnees?.map((f) => (
          <li key={f.id} className="carte">
            <h2 className="font-semibold">{f.nom}</h2>
            <p className="text-sm text-slate-700">{f.emploiMisAJour ? `${t('admin.derniere')} : ${dateHeure(f.emploiMisAJour, i18n.language)}` : t('admin.jamais')}</p>
            <label htmlFor={`pdf-${f.id}`} className="mt-3 block font-medium">{t('admin.fichier')} — {f.nom}</label>
            <input id={`pdf-${f.id}`} type="file" accept="application/pdf" className="mt-1"
              onChange={(e) => { deposer(f, e.target.files?.[0]); e.target.value = '' }} />
            {retour?.id === f.id && <div role={retour.ok ? 'status' : 'alert'} className={`mt-3 !mb-0 alerte ${retour.ok ? 'alerte-ok' : 'alerte-erreur'}`}>{retour.texte}</div>}
          </li>
        ))}
      </ul>
    </>
  )
}
