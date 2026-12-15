import { useTranslation } from 'react-i18next'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { TYPES, type Page, type Publication, type PublicationResume } from '../api'
import { Chargement, Erreur } from '../components/Etat'
import { dateCourte } from '../format'
import EnTete from '../components/EnTete'
import { couverture } from '../images'
import { useApi } from '../useApi'

export function ListePublications() {
  const { t, i18n } = useTranslation()
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? ''
  const page = Number(params.get('page') ?? '0')
  const chemin = `/publications?page=${page}${type ? `&type=${type}` : ''}`
  const { donnees, erreur, chargement, recharger } = useApi<Page<PublicationResume>>(chemin)

  const aller = (n: Record<string, string>) => setParams({ ...(type ? { type } : {}), ...n })

  return (
    <>
      <EnTete titre={t('publications.titre')} />
      <div>
        <label htmlFor="type" className="font-medium">{t('publications.filtre')}</label>
        <select id="type" className="champ max-w-xs" value={type}
          onChange={(e) => setParams(e.target.value ? { type: e.target.value } : {})}>
          <option value="">{t('publications.tous')}</option>
          {TYPES.map((x) => <option key={x} value={x}>{t(`types.${x}`)}</option>)}
        </select>
      </div>
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {donnees && donnees.elements.length === 0 && <p className="mt-6 italic">{t('publications.aucune')}</p>}
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {donnees?.elements.map((p) => (
          <li key={p.id} className="carte-lien relative">
            <img src={couverture(p.type)} alt="" className="aspect-video w-full object-cover" loading="lazy" />
            <div className="p-5">
              <p className="text-sm text-slate-600"><span className="etiquette mr-2">{t(`types.${p.type}`)}</span>{dateCourte(p.datePublication, i18n.language)}</p>
              <h2 className="mt-3 text-lg font-semibold"><Link to={`/publications/${p.id}`} className="lien-etendu hover:text-marque">{p.titre}</Link></h2>
              <p className="mt-2 text-sm text-slate-700">{p.extrait}</p>
            </div>
          </li>
        ))}
      </ul>
      {donnees && donnees.totalPages > 1 && (
        <nav className="mt-6 flex items-center gap-4" aria-label="Pagination">
          <button className="bouton-secondaire" disabled={page <= 0} onClick={() => aller({ page: String(page - 1) })}>{t('publications.precedent')}</button>
          <span>{t('publications.page', { n: donnees.page + 1, total: donnees.totalPages })}</span>
          <button className="bouton-secondaire" disabled={page + 1 >= donnees.totalPages} onClick={() => aller({ page: String(page + 1) })}>{t('publications.suivant')}</button>
        </nav>
      )}
    </>
  )
}

export function LirePublication() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const { donnees: p, erreur, chargement, recharger } = useApi<Publication>(`/publications/${id}`)
  return (
    <>
      <p><Link to="/publications" className="text-marque underline">← {t('publications.titre')}</Link></p>
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={erreur.status === 404 ? undefined : recharger} />}
      {p && (
        <article className="mx-auto mt-4 max-w-3xl">
          <img src={couverture(p.type)} alt="" className="aspect-[16/7] w-full rounded-2xl object-cover" />
          <p className="mt-6 text-sm text-slate-600"><span className="etiquette mr-2">{t(`types.${p.type}`)}</span>{dateCourte(p.datePublication, i18n.language)}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight">{p.titre}</h1>
          <p className="mt-6 whitespace-pre-line text-lg leading-relaxed">{p.contenu}</p>
        </article>
      )}
    </>
  )
}
