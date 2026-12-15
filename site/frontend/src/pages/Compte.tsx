import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { api, json } from '../api'
import { useAuth } from '../auth'
import { ErreurChamp, useMessage } from '../components/Etat'

export default function Compte() {
  const { t, i18n } = useTranslation()
  const { utilisateur } = useAuth()
  const message = useMessage()
  const [retour, setRetour] = useState<{ ok: boolean; texte: string } | null>(null)
  const schema = z.object({
    ancien: z.string().min(1, t('erreurs.requis')),
    nouveau: z.string().min(8, t('erreurs.court')).max(100, t('erreurs.long')),
  })
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })

  const envoyer = handleSubmit(async (v) => {
    setRetour(null)
    try {
      await api<void>('/moi/mot-de-passe', { method: 'PUT', body: json(v) })
      setRetour({ ok: true, texte: t('compte.ok') })
      reset()
    } catch (e) {
      setRetour({ ok: false, texte: message(e) })
    }
  })

  const changerLangue = async (l: string) => {
    await i18n.changeLanguage(l)
    api('/moi/langue', { method: 'PUT', body: json({ langue: l }) }).catch(() => undefined)
  }

  return (
    <div className="carte mx-auto mt-6 max-w-md p-8">
      <h1 className="text-3xl font-bold">{t('compte.titre')}</h1>
      <p className="mt-2">{utilisateur?.prenom} {utilisateur?.nom} — {utilisateur?.email}</p>

      <div className="mt-6">
        <label htmlFor="langue" className="font-medium">{t('compte.langue')}</label>
        <select id="langue" className="champ" value={i18n.language} onChange={(e) => changerLangue(e.target.value)}>
          <option value="fr">Français</option>
          <option value="en">English</option>
        </select>
      </div>

      <form onSubmit={envoyer} noValidate className="mt-8 space-y-4">
        {retour && <div role={retour.ok ? 'status' : 'alert'} className={`rounded-md border p-3 ${retour.ok ? 'border-green-700 bg-green-50 text-green-900' : 'border-red-700 bg-red-50 text-red-900'}`}>{retour.texte}</div>}
        <div>
          <label htmlFor="ancien" className="font-medium">{t('compte.ancien')}</label>
          <input id="ancien" type="password" autoComplete="current-password" className="champ" {...register('ancien')} />
          <ErreurChamp id="e-ancien" message={errors.ancien?.message} />
        </div>
        <div>
          <label htmlFor="nouveau" className="font-medium">{t('compte.nouveau')}</label>
          <input id="nouveau" type="password" autoComplete="new-password" aria-describedby="aide-mdp" className="champ" {...register('nouveau')} />
          <p id="aide-mdp" className="text-sm text-slate-700">{t('compte.aide')}</p>
          <ErreurChamp id="e-nouveau" message={errors.nouveau?.message} />
        </div>
        <button className="bouton" disabled={isSubmitting}>{t('compte.bouton')}</button>
      </form>
    </div>
  )
}
