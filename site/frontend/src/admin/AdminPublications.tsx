import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json, TYPES, type Publication } from '../api'
import { Chargement, Erreur, ErreurChamp, useMessage } from '../components/Etat'
import Badge from '../components/Badge'
import Icone from '../components/Icone'
import { useApi } from '../useApi'

export default function AdminPublications() {
  const { t } = useTranslation()
  const message = useMessage()
  const { donnees, erreur, chargement, recharger } = useApi<Publication[]>('/admin/publications')
  const [edition, setEdition] = useState<Publication | 'nouvelle' | null>(null)
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)

  const agir = async (f: () => Promise<unknown>, ok: string) => {
    try { await f(); setRetour({ ok: true, texte: ok }); recharger() } catch (e) { setRetour({ ok: false, texte: message(e) }) }
  }

  if (edition) return <Formulaire initial={edition === 'nouvelle' ? null : edition} fermer={(ok) => { setEdition(null); if (ok) { setRetour({ ok: true, texte: t('admin.enregistre') }); recharger() } }} />

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t('admin.publications')}</h2>
        <button className="bouton" onClick={() => { setRetour(null); setEdition('nouvelle') }}><Icone nom="plus" className="h-4 w-4" />{t('admin.nouvelle')}</button>
      </div>
      {retour && <div role={retour.ok ? 'status' : 'alert'} className={`alerte mt-4 ${retour.ok ? 'alerte-ok' : 'alerte-erreur'}`}>{retour.texte}</div>}
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {donnees && donnees.length === 0 && <p className="mt-4 italic">{t('admin.vide')}</p>}
      {donnees && donnees.length > 0 && (
        <div className="tableau mt-4 rounded-xl border border-slate-200">
          <table className="min-w-[600px]">
            <thead><tr>
              <th scope="col">{t('admin.titreChamp')}</th><th scope="col" className="hidden xl:table-cell">{t('admin.type')}</th><th scope="col">{t('admin.etat')}</th><th scope="col" className="text-right">{t('admin.actions')}</th>
            </tr></thead>
            <tbody>
              {donnees.map((p) => (
                <tr key={p.id}>
                  <td className="max-w-xs font-medium">{p.titre}</td>
                  <td className="hidden xl:table-cell">{t(`types.${p.type}`)}</td>
                  <td><Badge ton={p.etat === 'PUBLIE' ? 'vert' : 'ambre'}>{t(`etats.${p.etat}`)}</Badge></td>
                  <td>
                    <div className="actions">
                      <button className="bouton-secondaire" onClick={() => { setRetour(null); setEdition(p) }}>{t('admin.modifier')}</button>
                      <button className="bouton-secondaire" onClick={() => agir(() => api(`/admin/publications/${p.id}/etat`, { method: 'PATCH', body: json({ etat: p.etat === 'PUBLIE' ? 'BROUILLON' : 'PUBLIE' }) }), t('admin.enregistre'))}>
                        {p.etat === 'PUBLIE' ? t('admin.depublier') : t('admin.publier')}
                      </button>
                      <button className="bouton-danger" onClick={() => window.confirm(t('admin.confirmer', { nom: p.titre })) && agir(() => api(`/admin/publications/${p.id}`, { method: 'DELETE' }), t('admin.supprime'))}>{t('admin.supprimer')}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

function Formulaire({ initial, fermer }: { initial: Publication | null; fermer: (ok: boolean) => void }) {
  const { t } = useTranslation()
  const message = useMessage()
  const [echec, setEchec] = useState<string | null>(null)
  const schema = z.object({
    titre: z.string().trim().min(1, t('erreurs.requis')).max(200, t('erreurs.long')),
    contenu: z.string().trim().min(1, t('erreurs.requis')),
    type: z.enum(TYPES as [string, ...string[]]),
    etat: z.enum(['BROUILLON', 'PUBLIE']),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: initial ?? { titre: '', contenu: '', type: 'ACTUALITE', etat: 'BROUILLON' },
  })
  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      await api(initial ? `/admin/publications/${initial.id}` : '/admin/publications', { method: initial ? 'PUT' : 'POST', body: json(v) })
      fermer(true)
    } catch (e) { setEchec(message(e)) }
  })
  return (
    <form onSubmit={envoyer} noValidate className="max-w-2xl space-y-4">
      {echec && <div role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <div>
        <label htmlFor="titre" className="font-medium">{t('admin.titreChamp')}</label>
        <input id="titre" className="champ" {...register('titre')} />
        <ErreurChamp id="e-titre" message={errors.titre?.message} />
      </div>
      <div>
        <label htmlFor="pub-contenu" className="font-medium">{t('admin.contenu')}</label>
        <textarea id="pub-contenu" rows={8} className="champ" {...register('contenu')} />
        <ErreurChamp id="e-contenu" message={errors.contenu?.message} />
      </div>
      <div className="flex gap-4">
        <div>
          <label htmlFor="type" className="font-medium">{t('admin.type')}</label>
          <select id="type" className="champ" {...register('type')}>{TYPES.map((x) => <option key={x} value={x}>{t(`types.${x}`)}</option>)}</select>
        </div>
        <div>
          <label htmlFor="etat" className="font-medium">{t('admin.etat')}</label>
          <select id="etat" className="champ" {...register('etat')}><option value="BROUILLON">{t('etats.BROUILLON')}</option><option value="PUBLIE">{t('etats.PUBLIE')}</option></select>
        </div>
      </div>
      <div className="flex gap-3">
        <button className="bouton" disabled={isSubmitting}>{t('admin.enregistrer')}</button>
        <button type="button" className="bouton-secondaire" onClick={() => fermer(false)}>{t('admin.annuler')}</button>
      </div>
    </form>
  )
}
