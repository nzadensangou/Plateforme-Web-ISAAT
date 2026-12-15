import { useTranslation } from 'react-i18next'
import type { Faq as FaqType } from '../api'
import { Chargement, Erreur } from '../components/Etat'
import EnTete from '../components/EnTete'
import { useApi } from '../useApi'

export default function Faq() {
  const { t } = useTranslation()
  const { donnees, erreur, chargement, recharger } = useApi<FaqType[]>('/faq')
  const themes = new Map<string, FaqType[]>()
  donnees?.forEach((q) => {
    const k = q.theme ?? t('faq.general')
    themes.set(k, [...(themes.get(k) ?? []), q])
  })
  return (
    <>
      <EnTete titre={t('faq.titre')} />
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {donnees && donnees.length === 0 && <p className="mt-6 italic">{t('faq.aucune')}</p>}
      {[...themes].map(([theme, questions]) => (
        <section key={theme} className="mt-8">
          <h2 className="text-2xl font-semibold text-marque">{theme}</h2>
          <div className="mt-3 space-y-2">
            {questions.map((q) => (
              <details key={q.id} className="carte">
                <summary className="cursor-pointer font-medium">{q.question}</summary>
                <p className="mt-3">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
