import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth'
import { ErreurChamp, useMessage } from '../components/Etat'

export default function Connexion() {
  const { t, i18n } = useTranslation()
  const { utilisateur, connecter } = useAuth()
  const message = useMessage()
  const lieu = useLocation()
  const [echec, setEchec] = useState<string | null>(null)

  const schema = z.object({
    email: z.string().min(1, t('erreurs.requis')).email(t('erreurs.email')),
    motDePasse: z.string().min(1, t('erreurs.requis')),
  })
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })

  const de = (lieu.state as { de?: string } | null)?.de
  const accessible = de && (de.startsWith('/admin') ? utilisateur?.role === 'ADMIN' : utilisateur?.role === 'ETUDIANT')
  const destination = accessible ? de : utilisateur?.role === 'ADMIN' ? '/admin' : '/espace'
  if (utilisateur) return <Navigate to={destination} replace />

  const envoyer = handleSubmit(async (v) => {
    setEchec(null)
    try {
      const p = await connecter(v.email, v.motDePasse)
      if (p.langue && p.langue !== i18n.language) i18n.changeLanguage(p.langue)
    } catch (e) {
      setEchec(message(e))
    }
  })

  return (
    <div className="carte mx-auto mt-6 max-w-md p-8">
      <h1 className="text-3xl font-bold">{t('connexion.titre')}</h1>
      <p className="mt-2 text-slate-700">{t('connexion.aide')}</p>
      {echec && <div role="alert" className="my-4 rounded-md border border-red-700 bg-red-50 p-3 text-red-900">{echec}</div>}
      <form onSubmit={envoyer} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor="email" className="font-medium">{t('connexion.email')}</label>
          <input id="email" type="email" autoComplete="username" className="champ" aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'e-email' : undefined} {...register('email')} />
          <ErreurChamp id="e-email" message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="mdp" className="font-medium">{t('connexion.motDePasse')}</label>
          <input id="mdp" type="password" autoComplete="current-password" className="champ" aria-invalid={!!errors.motDePasse}
            aria-describedby={errors.motDePasse ? 'e-mdp' : undefined} {...register('motDePasse')} />
          <ErreurChamp id="e-mdp" message={errors.motDePasse?.message} />
        </div>
        <button className="bouton" disabled={isSubmitting}>{t('connexion.bouton')}</button>
      </form>
      <p className="mt-4"><Link className="text-marque underline" to="/mot-de-passe-oublie">{t('reinitialisation.demanderLien')}</Link></p>
    </div>
  )
}
