import { useTranslation } from 'react-i18next'
import type { ApiError } from '../api'

/** Message d'erreur traduit à partir du code renvoyé par l'API. */
export function useMessage() {
  const { t } = useTranslation()
  return (e: unknown, repli?: string) => {
    const err = e as Partial<ApiError>
    if (err?.code) return t(`erreurs.${err.code}`, { defaultValue: err.message ?? repli ?? t('erreurs.defaut') })
    return repli ?? t('erreurs.defaut')
  }
}

export function Chargement() {
  const { t } = useTranslation()
  return (
    <p role="status" className="py-8 text-slate-600">
      {t('etat.chargement')}
    </p>
  )
}

export function Erreur({ erreur, surReessayer }: { erreur: unknown; surReessayer?: () => void }) {
  const { t } = useTranslation()
  const message = useMessage()
  return (
    <div role="alert" className="my-6 rounded-md border border-red-700 bg-red-50 p-4 text-red-900">
      <p>{message(erreur)}</p>
      {surReessayer && (
        <button type="button" onClick={surReessayer} className="bouton-secondaire mt-3">
          {t('etat.reessayer')}
        </button>
      )}
    </div>
  )
}

export function ErreurChamp({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-800">
      {message}
    </p>
  )
}
