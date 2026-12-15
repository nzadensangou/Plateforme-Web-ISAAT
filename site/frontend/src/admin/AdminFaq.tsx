import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json, type Faq } from '../api'
import { Chargement, Erreur, ErreurChamp, useMessage } from '../components/Etat'
import Icone from '../components/Icone'
import { useApi } from '../useApi'

export default function AdminFaq() {
  const { t } = useTranslation()
  const message = useMessage()
  const { donnees, erreur, chargement, recharger } = useApi<Faq[]>('/faq')
  const [edition, setEdition] = useState<Faq | 'nouvelle' | null>(null)
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)

  if (edition) return <Formulaire initial={edition === 'nouvelle' ? null : edition} fermer={(ok) => { setEdition(null); if (ok) { setRetour({ ok: true, texte: t('admin.enregistre') }); recharger() } }} />

  const supprimer = async (q: Faq) => {
    if (!window.confirm(t('admin.confirmer', { nom: q.question }))) return
    try { await api(`/admin/faq/${q.id}`, { method: 'DELETE' }); setRetour({ ok: true, texte: t('admin.supprime') }); recharger() }
    catch (e) { setRetour({ ok: false, texte: message(e) }) }
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t('admin.faq')}</h2>
        <button className="bouton" onClick={() => { setRetour(null); setEdition('nouvelle') }}><Icone nom="plus" className="h-4 w-4" />{t('admin.nouvelle')}</button>
      </div>
      {retour && <div role={retour.ok ? 'status' : 'alert'} className={`mt-4 alerte ${retour.ok ? 'alerte-ok' : 'alerte-erreur'}`}>{retour.texte}</div>}
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {donnees && donnees.length === 0 && <p className="mt-4 italic">{t('admin.vide')}</p>}
      <ul className="mt-4 space-y-3">
        {donnees?.map((q) => (
          <li key={q.id} className="carte">
            <p className="font-medium">{q.question}</p>
            <p className="mt-1 text-sm text-slate-700">{q.theme ?? t('faq.general')}</p>
            <div className="mt-3 flex gap-2">
              <button className="bouton-secondaire" onClick={() => { setRetour(null); setEdition(q) }}>{t('admin.modifier')}</button>
              <button className="bouton-danger" onClick={() => supprimer(q)}>{t('admin.supprimer')}</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function Formulaire({ initial, fermer }: { initial: Faq | null; fermer: (ok: boolean) => void }) {
  const { t } = useTranslation()
  const message = useMessage()
  const [echec, setEchec] = useState<string | null>(null)
  const schema = z.object({
    question: z.string().trim().min(1, t('erreurs.requis')).max(300, t('erreurs.long')),
    reponse: z.string().trim().min(1, t('erreurs.requis')),
    theme: z.string().trim().max(100, t('erreurs.long')),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { question: initial?.question ?? '', reponse: initial?.reponse ?? '', theme: initial?.theme ?? '' },
  })
  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      await api(initial ? `/admin/faq/${initial.id}` : '/admin/faq', { method: initial ? 'PUT' : 'POST', body: json({ ...v, theme: v.theme || null }) })
      fermer(true)
    } catch (e) { setEchec(message(e)) }
  })
  return (
    <form onSubmit={envoyer} noValidate className="max-w-2xl space-y-4">
      {echec && <div role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <div>
        <label htmlFor="question" className="font-medium">{t('admin.question')}</label>
        <input id="question" className="champ" {...register('question')} />
        <ErreurChamp id="e-q" message={errors.question?.message} />
      </div>
      <div>
        <label htmlFor="reponse" className="font-medium">{t('admin.reponse')}</label>
        <textarea id="reponse" rows={5} className="champ" {...register('reponse')} />
        <ErreurChamp id="e-r" message={errors.reponse?.message} />
      </div>
      <div>
        <label htmlFor="theme" className="font-medium">{t('admin.theme')}</label>
        <input id="theme" className="champ" {...register('theme')} />
        <ErreurChamp id="e-t" message={errors.theme?.message} />
      </div>
      <div className="flex gap-3">
        <button className="bouton" disabled={isSubmitting}>{t('admin.enregistrer')}</button>
        <button type="button" className="bouton-secondaire" onClick={() => fermer(false)}>{t('admin.annuler')}</button>
      </div>
    </form>
  )
}
