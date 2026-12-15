import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json, type EtudiantGestion, type FormationGestion } from '../api'
import { Chargement, Erreur, ErreurChamp, useMessage } from '../components/Etat'
import Badge from '../components/Badge'
import { useApi } from '../useApi'

export default function AdminEtudiants() {
  const { t } = useTranslation()
  const message = useMessage()
  const etudiants = useApi<EtudiantGestion[]>('/admin/etudiants')
  const formations = useApi<FormationGestion[]>('/admin/offre/formations')
  const [ajout, setAjout] = useState(false)
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)

  const actualiser = () => {
    etudiants.recharger()
    formations.recharger()
  }
  const changerEtat = async (e: EtudiantGestion) => {
    if (e.actif && !window.confirm(t('etudiantsAdmin.confirmer', { nom: `${e.prenom} ${e.nom}` }))) return
    try {
      await api(`/admin/etudiants/${e.id}/actif`, {
        method: 'PATCH',
        body: json({ actif: !e.actif }),
      })
      setRetour({ ok: true, texte: t('admin.enregistre') })
      etudiants.recharger()
    } catch (erreur) {
      setRetour({ ok: false, texte: message(erreur) })
    }
  }
  const terminer = (ok: boolean) => {
    setAjout(false)
    if (ok) {
      setRetour({ ok: true, texte: t('etudiantsAdmin.invitation') })
      actualiser()
    }
  }

  if (ajout) return <FormulaireEtudiant formations={formations.donnees ?? []} fermer={terminer} />

  return (
    <div>
      {retour && <div role={retour.ok ? 'status' : 'alert'} className={`alerte ${retour.ok ? 'alerte-ok' : 'alerte-erreur'}`}>{retour.texte}</div>}
      {(etudiants.chargement || formations.chargement) && <Chargement />}
      {etudiants.erreur && <Erreur erreur={etudiants.erreur} surReessayer={etudiants.recharger} />}
      {formations.erreur && <Erreur erreur={formations.erreur} surReessayer={formations.recharger} />}
      <button className="bouton" disabled={!formations.donnees?.length}
        onClick={() => { setRetour(null); setAjout(true) }}>
        {t('etudiantsAdmin.creer')}
      </button>
      {!formations.chargement && formations.donnees?.length === 0 &&
        <p role="alert" className="mt-3 text-red-800">{t('offreAdmin.aucuneFormation')}</p>}
      {!etudiants.chargement && etudiants.donnees?.length === 0 &&
        <p className="mt-4 italic">{t('etudiantsAdmin.aucun')}</p>}
      {Boolean(etudiants.donnees?.length) && (
        <div className="tableau mt-4">
          <table className="min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">{t('etudiantsAdmin.nom')}</th>
                <th scope="col">{t('etudiantsAdmin.email')}</th>
                <th scope="col">{t('etudiantsAdmin.matricule')}</th>
                <th scope="col">{t('etudiantsAdmin.formation')}</th>
                <th scope="col">{t('admin.etat')}</th>
                <th scope="col" className="text-right">{t('admin.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.donnees?.map((e) => (
                <tr key={e.id}>
                  <td>{e.prenom} {e.nom}</td>
                  <td>{e.email}</td>
                  <td>{e.matricule}</td>
                  <td>{e.formation ?? '—'}</td>
                  <td><Badge ton={e.actif ? 'vert' : 'gris'}>{e.actif ? t('etudiantsAdmin.actif') : t('etudiantsAdmin.inactif')}</Badge></td>
                  <td className="actions">
                    <button className="bouton-secondaire" onClick={() => changerEtat(e)}>
                      {e.actif ? t('etudiantsAdmin.desactiver') : t('etudiantsAdmin.activer')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function FormulaireEtudiant({ formations, fermer }: { formations: FormationGestion[]; fermer: (ok: boolean) => void }) {
  const { t } = useTranslation()
  const message = useMessage()
  const [echec, setEchec] = useState<string | null>(null)
  const schema = z.object({
    nom: z.string().trim().min(1, t('erreurs.requis')).max(100, t('erreurs.long')),
    prenom: z.string().trim().min(1, t('erreurs.requis')).max(100, t('erreurs.long')),
    email: z.string().trim().email(t('erreurs.email')).max(200, t('erreurs.long')),
    matricule: z.string().trim().min(1, t('erreurs.requis')).max(30, t('erreurs.long')),
    formationId: z.number().int().positive(t('erreurs.requis')),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { nom: '', prenom: '', email: '', matricule: '', formationId: formations[0]?.id },
  })
  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      await api('/admin/etudiants', { method: 'POST', body: json(v) })
      fermer(true)
    } catch (e) {
      setEchec(message(e))
    }
  })
  return (
    <form onSubmit={envoyer} noValidate className="max-w-2xl space-y-4">
      <h2 className="text-2xl font-semibold">{t('etudiantsAdmin.creer')}</h2>
      {echec && <div role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="etudiant-prenom" className="font-medium">{t('etudiantsAdmin.prenom')}</label>
          <input id="etudiant-prenom" className="champ" {...register('prenom')} />
          <ErreurChamp id="e-etudiant-prenom" message={errors.prenom?.message} />
        </div>
        <div>
          <label htmlFor="etudiant-nom" className="font-medium">{t('etudiantsAdmin.nom')}</label>
          <input id="etudiant-nom" className="champ" {...register('nom')} />
          <ErreurChamp id="e-etudiant-nom" message={errors.nom?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="etudiant-email" className="font-medium">{t('etudiantsAdmin.email')}</label>
        <input id="etudiant-email" type="email" autoComplete="email" className="champ" {...register('email')} />
        <ErreurChamp id="e-etudiant-email" message={errors.email?.message} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="etudiant-matricule" className="font-medium">{t('etudiantsAdmin.matricule')}</label>
          <input id="etudiant-matricule" className="champ" {...register('matricule')} />
          <ErreurChamp id="e-etudiant-matricule" message={errors.matricule?.message} />
        </div>
        <div>
          <label htmlFor="etudiant-formation" className="font-medium">{t('etudiantsAdmin.formation')}</label>
          <select id="etudiant-formation" className="champ" {...register('formationId', { valueAsNumber: true })}>
            {formations.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <ErreurChamp id="e-etudiant-formation" message={errors.formationId?.message} />
        </div>
      </div>
      <p className="text-sm text-slate-700">{t('etudiantsAdmin.aide')}</p>
      <div className="flex gap-3">
        <button className="bouton" disabled={isSubmitting || !formations.length}>{t('etudiantsAdmin.creation')}</button>
        <button type="button" className="bouton-secondaire" onClick={() => fermer(false)}>{t('admin.annuler')}</button>
      </div>
    </form>
  )
}
