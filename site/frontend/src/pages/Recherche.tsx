import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router-dom'
import type { FormationResume, PublicationResume } from '../api'
import { Chargement, Erreur } from '../components/Etat'
import EnTete from '../components/EnTete'
import { useApi } from '../useApi'

type Resultats = { formations: FormationResume[]; publications: PublicationResume[] }

export default function Recherche() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const { donnees, erreur, chargement, recharger } = useApi<Resultats>(q ? `/recherche?q=${encodeURIComponent(q)}` : null)
  const vide = donnees && donnees.formations.length === 0 && donnees.publications.length === 0
  return (
    <>
      <EnTete titre={`${t('recherche.titre')}${q ? ` : « ${q} »` : ''}`} />
      {!q && <p className="mt-4">{t('recherche.saisir')}</p>}
      {q && chargement && <Chargement />}
      {q && erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {q && vide && (
        <p className="mt-4">
          {t('recherche.vide')} <Link to="/formations" className="text-marque underline">{t('nav.formations')}</Link>{' · '}
          <Link to="/publications" className="text-marque underline">{t('nav.publications')}</Link>
        </p>
      )}
      {q && donnees && donnees.formations.length > 0 && (
        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-marque">{t('recherche.formations')}</h2>
          <ul className="mt-2 list-disc pl-6">
            {donnees.formations.map((f) => <li key={f.id}><Link className="text-marque underline" to={`/formations/${f.id}`}>{f.nom}</Link></li>)}
          </ul>
        </section>
      )}
      {q && donnees && donnees.publications.length > 0 && (
        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-marque">{t('recherche.publications')}</h2>
          <ul className="mt-2 list-disc pl-6">
            {donnees.publications.map((p) => <li key={p.id}><Link className="text-marque underline" to={`/publications/${p.id}`}>{p.titre}</Link></li>)}
          </ul>
        </section>
      )}
    </>
  )
}
