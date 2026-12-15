import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json, type Departement, type FormationGestion } from '../api'
import { Chargement, Erreur, ErreurChamp, useMessage } from '../components/Etat'
import { useApi } from '../useApi'

export default function AdminOffre() {
  const { t } = useTranslation()
  const message = useMessage()
  const departements = useApi<Departement[]>('/admin/offre/departements')
  const formations = useApi<FormationGestion[]>('/admin/offre/formations')
  const [departementEdition, setDepartementEdition] = useState<Departement | 'nouveau' | null>(null)
  const [formationEdition, setFormationEdition] = useState<FormationGestion | 'nouvelle' | null>(null)
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)

  const recharger = () => {
    departements.recharger()
    formations.recharger()
  }
  const terminer = (ok: boolean) => {
    setDepartementEdition(null)
    setFormationEdition(null)
    if (ok) {
      setRetour({ ok: true, texte: t('offreAdmin.sauvegarde') })
      recharger()
    }
  }
  const supprimerDepartement = async (d: Departement) => {
    if (!window.confirm(t('offreAdmin.confirmerDepartement', { nom: d.nom }))) return
    try {
      await api(`/admin/offre/departements/${d.id}`, { method: 'DELETE' })
      setRetour({ ok: true, texte: t('offreAdmin.suppression') })
      recharger()
    } catch (e) {
      setRetour({ ok: false, texte: message(e) })
    }
  }
  const supprimerFormation = async (f: FormationGestion) => {
    if (!window.confirm(t('offreAdmin.confirmerFormation', { nom: f.nom }))) return
    try {
      await api(`/admin/offre/formations/${f.id}`, { method: 'DELETE' })
      setRetour({ ok: true, texte: t('offreAdmin.suppression') })
      recharger()
    } catch (e) {
      setRetour({ ok: false, texte: message(e) })
    }
  }

  if (departementEdition !== null) {
    return <FormulaireDepartement initial={departementEdition === 'nouveau' ? null : departementEdition} fermer={terminer} />
  }
  if (formationEdition !== null) {
    return <FormulaireFormation
      initial={formationEdition === 'nouvelle' ? null : formationEdition}
      departements={departements.donnees ?? []}
      fermer={terminer}
    />
  }

  return (
    <div className="space-y-8">
      {retour && <div role={retour.ok ? 'status' : 'alert'} className={`alerte ${retour.ok ? 'alerte-ok' : 'alerte-erreur'}`}>{retour.texte}</div>}
      {(departements.chargement || formations.chargement) && <Chargement />}
      {departements.erreur && <Erreur erreur={departements.erreur} surReessayer={departements.recharger} />}
      {formations.erreur && <Erreur erreur={formations.erreur} surReessayer={formations.recharger} />}

      <section aria-labelledby="gestion-departements">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="gestion-departements" className="text-xl font-bold">{t('offreAdmin.departements')}</h2>
          <button className="bouton" onClick={() => { setRetour(null); setDepartementEdition('nouveau') }}>
            {t('offreAdmin.nouveauDepartement')}
          </button>
        </div>
        {!departements.chargement && departements.donnees?.length === 0 &&
          <p className="mt-4 italic">{t('offreAdmin.aucunDepartement')}</p>}
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {departements.donnees?.map((d) => (
            <li key={d.id} className="carte">
              <h3 className="font-semibold">{d.nom}</h3>
              <p className="mt-1 text-slate-700">{d.description}</p>
              <p className="mt-2 text-sm text-slate-700">
                {d.formations.length} — {d.formations.map((f) => f.nom).join(', ')}
              </p>
              <div className="mt-3 flex gap-2">
                <button className="bouton-secondaire" onClick={() => { setRetour(null); setDepartementEdition(d) }}>{t('admin.modifier')}</button>
                <button className="bouton-danger" onClick={() => supprimerDepartement(d)}>{t('admin.supprimer')}</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="gestion-formations">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="gestion-formations" className="text-xl font-bold">{t('offreAdmin.formations')}</h2>
          <button className="bouton" disabled={!departements.donnees?.length}
            onClick={() => { setRetour(null); setFormationEdition('nouvelle') }}>
            {t('offreAdmin.nouvelleFormation')}
          </button>
        </div>
        {!formations.chargement && formations.donnees?.length === 0 &&
          <p className="mt-4 italic">{t('offreAdmin.aucuneFormation')}</p>}
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {formations.donnees?.map((f) => (
            <li key={f.id} className="carte">
              <h3 className="font-semibold">{f.nom}</h3>
              <p className="mt-1 text-sm text-slate-700">{f.departement} · {f.niveau} · {f.duree}</p>
              <div className="mt-3 flex gap-2">
                <button className="bouton-secondaire" onClick={() => { setRetour(null); setFormationEdition(f) }}>{t('admin.modifier')}</button>
                <button className="bouton-danger" onClick={() => supprimerFormation(f)}>{t('admin.supprimer')}</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function FormulaireDepartement({ initial, fermer }: { initial: Departement | null; fermer: (ok: boolean) => void }) {
  const { t } = useTranslation()
  const message = useMessage()
  const [echec, setEchec] = useState<string | null>(null)
  const schema = z.object({
    nom: z.string().trim().min(1, t('erreurs.requis')).max(150, t('erreurs.long')),
    description: z.string().trim(),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { nom: initial?.nom ?? '', description: initial?.description ?? '' },
  })
  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      await api(initial ? `/admin/offre/departements/${initial.id}` : '/admin/offre/departements', {
        method: initial ? 'PUT' : 'POST',
        body: json(v),
      })
      fermer(true)
    } catch (e) {
      setEchec(message(e))
    }
  })
  return (
    <form onSubmit={envoyer} noValidate className="max-w-2xl space-y-4">
      <h2 className="text-xl font-bold">{t('offreAdmin.departements')}</h2>
      {echec && <div role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <div>
        <label htmlFor="departement-nom" className="font-medium">{t('offreAdmin.nom')}</label>
        <input id="departement-nom" className="champ" {...register('nom')} />
        <ErreurChamp id="e-departement-nom" message={errors.nom?.message} />
      </div>
      <div>
        <label htmlFor="departement-description" className="font-medium">{t('offreAdmin.description')}</label>
        <textarea id="departement-description" rows={4} className="champ" {...register('description')} />
        <ErreurChamp id="e-departement-description" message={errors.description?.message} />
      </div>
      <div className="flex gap-3">
        <button className="bouton" disabled={isSubmitting}>{t('admin.enregistrer')}</button>
        <button type="button" className="bouton-secondaire" onClick={() => fermer(false)}>{t('admin.annuler')}</button>
      </div>
    </form>
  )
}

function FormulaireFormation({
  initial,
  departements,
  fermer,
}: {
  initial: FormationGestion | null
  departements: Departement[]
  fermer: (ok: boolean) => void
}) {
  const { t } = useTranslation()
  const message = useMessage()
  const [echec, setEchec] = useState<string | null>(null)
  const schema = z.object({
    nom: z.string().trim().min(1, t('erreurs.requis')).max(200, t('erreurs.long')),
    niveau: z.string().trim().min(1, t('erreurs.requis')).max(50, t('erreurs.long')),
    duree: z.string().trim().min(1, t('erreurs.requis')).max(50, t('erreurs.long')),
    langue: z.string().trim().min(1, t('erreurs.requis')).max(30, t('erreurs.long')),
    programme: z.string().trim().min(1, t('erreurs.requis')),
    conditionsAdmission: z.string().trim().min(1, t('erreurs.requis')),
    fraisScolarite: z.string().trim().min(1, t('erreurs.requis')).max(100, t('erreurs.long')),
    departementId: z.number().int().positive(t('erreurs.requis')),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      nom: initial?.nom ?? '',
      niveau: initial?.niveau ?? '',
      duree: initial?.duree ?? '',
      langue: initial?.langue ?? '',
      programme: initial?.programme ?? '',
      conditionsAdmission: initial?.conditionsAdmission ?? '',
      fraisScolarite: initial?.fraisScolarite ?? '',
      departementId: initial?.departementId ?? departements[0]?.id,
    },
  })
  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      await api(initial ? `/admin/offre/formations/${initial.id}` : '/admin/offre/formations', {
        method: initial ? 'PUT' : 'POST',
        body: json(v),
      })
      fermer(true)
    } catch (e) {
      setEchec(message(e))
    }
  })
  return (
    <form onSubmit={envoyer} noValidate className="max-w-2xl space-y-4">
      <h2 className="text-xl font-bold">{t('offreAdmin.formations')}</h2>
      {echec && <div role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <div>
        <label htmlFor="formation-nom" className="font-medium">{t('offreAdmin.nom')}</label>
        <input id="formation-nom" className="champ" {...register('nom')} />
        <ErreurChamp id="e-formation-nom" message={errors.nom?.message} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="formation-niveau" className="font-medium">{t('offreAdmin.niveau')}</label>
          <input id="formation-niveau" className="champ" {...register('niveau')} />
          <ErreurChamp id="e-formation-niveau" message={errors.niveau?.message} />
        </div>
        <div>
          <label htmlFor="formation-duree" className="font-medium">{t('offreAdmin.duree')}</label>
          <input id="formation-duree" className="champ" {...register('duree')} />
          <ErreurChamp id="e-formation-duree" message={errors.duree?.message} />
        </div>
        <div>
          <label htmlFor="formation-langue" className="font-medium">{t('offreAdmin.langue')}</label>
          <input id="formation-langue" className="champ" {...register('langue')} />
          <ErreurChamp id="e-formation-langue" message={errors.langue?.message} />
        </div>
        <div>
          <label htmlFor="formation-frais" className="font-medium">{t('offreAdmin.frais')}</label>
          <input id="formation-frais" className="champ" {...register('fraisScolarite')} />
          <ErreurChamp id="e-formation-frais" message={errors.fraisScolarite?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="formation-programme" className="font-medium">{t('offreAdmin.programme')}</label>
        <textarea id="formation-programme" rows={4} className="champ" {...register('programme')} />
        <ErreurChamp id="e-formation-programme" message={errors.programme?.message} />
      </div>
      <div>
        <label htmlFor="formation-conditions" className="font-medium">{t('offreAdmin.conditions')}</label>
        <textarea id="formation-conditions" rows={4} className="champ" {...register('conditionsAdmission')} />
        <ErreurChamp id="e-formation-conditions" message={errors.conditionsAdmission?.message} />
      </div>
      <div>
        <label htmlFor="formation-departement" className="font-medium">{t('offreAdmin.departement')}</label>
        <select id="formation-departement" className="champ" {...register('departementId', { valueAsNumber: true })}>
          {departements.map((d) => <option key={d.id} value={d.id}>{d.nom}</option>)}
        </select>
        <ErreurChamp id="e-formation-departement" message={errors.departementId?.message} />
      </div>
      <div className="flex gap-3">
        <button className="bouton" disabled={isSubmitting}>{t('admin.enregistrer')}</button>
        <button type="button" className="bouton-secondaire" onClick={() => fermer(false)}>{t('admin.annuler')}</button>
      </div>
    </form>
  )
}
