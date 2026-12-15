import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json } from '../api'
import { ErreurChamp, useMessage } from '../components/Etat'

export function DemanderReinitialisation() {
  const { t } = useTranslation()
  const message = useMessage()
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)
  const schema = z.object({
    email: z.string().trim().email(t('erreurs.email')).max(200, t('erreurs.long')),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  })
  const envoyer = handleSubmit(async (v) => {
    setRetour(null)
    try {
      await api('/auth/reinitialisation', { method: 'POST', body: json(v) })
      setRetour({ ok: true, texte: t('reinitialisation.reponse') })
    } catch (e) {
      setRetour({ ok: false, texte: message(e) })
    }
  })
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold">{t('reinitialisation.demanderTitre')}</h1>
      {retour && <p role={retour.ok ? 'status' : 'alert'} className={`mt-4 ${retour.ok ? 'text-green-800' : 'text-red-800'}`}>{retour.texte}</p>}
      {!retour?.ok && (
        <form onSubmit={envoyer} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="email-reinitialisation" className="font-medium">{t('reinitialisation.email')}</label>
            <input id="email-reinitialisation" type="email" autoComplete="email" className="champ" {...register('email')} />
            <ErreurChamp id="e-email-reinitialisation" message={errors.email?.message} />
          </div>
          <button className="bouton" disabled={isSubmitting}>{t('reinitialisation.envoyer')}</button>
        </form>
      )}
      <p className="mt-6"><Link className="text-marque underline" to="/connexion">{t('reinitialisation.connexion')}</Link></p>
    </div>
  )
}

export function ReinitialiserMotDePasse() {
  const { t } = useTranslation()
  const message = useMessage()
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)
  const schema = z.object({
    nouveau: z.string().min(8, t('erreurs.court')).max(100, t('erreurs.long')),
    confirmation: z.string(),
  }).refine((v) => v.nouveau === v.confirmation, {
    path: ['confirmation'],
    message: t('reinitialisation.differents'),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  })
  const envoyer = handleSubmit(async ({ nouveau }) => {
    setRetour(null)
    try {
      await api('/auth/reinitialisation/consommer', { method: 'POST', body: json({ token, nouveau }) })
      setRetour({ ok: true, texte: t('reinitialisation.termine') })
    } catch (e) {
      setRetour({ ok: false, texte: message(e) })
    }
  })
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold">{t('reinitialisation.nouveauTitre')}</h1>
      {!token && <p role="alert" className="mt-4 text-red-800">{t('reinitialisation.lienAbsent')}</p>}
      {retour && <p role={retour.ok ? 'status' : 'alert'} className={`mt-4 ${retour.ok ? 'text-green-800' : 'text-red-800'}`}>{retour.texte}</p>}
      {token && !retour?.ok && (
        <form onSubmit={envoyer} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="nouveau-mot-de-passe" className="font-medium">{t('reinitialisation.nouveau')}</label>
            <input id="nouveau-mot-de-passe" type="password" autoComplete="new-password" className="champ" {...register('nouveau')} />
            <ErreurChamp id="e-nouveau-mot-de-passe" message={errors.nouveau?.message} />
          </div>
          <div>
            <label htmlFor="confirmation-mot-de-passe" className="font-medium">{t('reinitialisation.confirmer')}</label>
            <input id="confirmation-mot-de-passe" type="password" autoComplete="new-password" className="champ" {...register('confirmation')} />
            <ErreurChamp id="e-confirmation-mot-de-passe" message={errors.confirmation?.message} />
          </div>
          <button className="bouton" disabled={isSubmitting}>{t('reinitialisation.enregistrer')}</button>
        </form>
      )}
      <p className="mt-6"><Link className="text-marque underline" to="/connexion">{t('reinitialisation.connexion')}</Link></p>
    </div>
  )
}
