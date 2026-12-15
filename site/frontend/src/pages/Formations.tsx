import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import type { Departement, Formation } from '../api'
import { Chargement, Erreur } from '../components/Etat'
import EnTete from '../components/EnTete'
import { imageDepartement } from '../images'
import { useApi } from '../useApi'

export function ListeFormations() {
  const { t } = useTranslation()
  const { donnees, erreur, chargement, recharger } = useApi<Departement[]>('/offre')
  return (
    <>
      <EnTete titre={t('formations.titre')} />
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={recharger} />}
      {donnees?.map((d) => (
        <section key={d.id} aria-labelledby={`dep-${d.id}`} className="mb-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img src={imageDepartement(d.nom)} alt="" className="aspect-video w-full rounded-xl object-cover sm:w-64" />
            <div>
              <h2 id={`dep-${d.id}`} className="text-2xl font-bold text-marque">{d.nom}</h2>
              <p className="mt-2 max-w-2xl text-slate-700">{d.description}</p>
            </div>
          </div>
          {d.formations.length === 0 ? (
            <p className="mt-3 italic">{t('formations.aucune')}</p>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {d.formations.map((f) => (
                <li key={f.id} className="carte-lien relative p-5">
                  <span className="etiquette">{f.niveau}</span>
                  <h3 className="mt-3 text-lg font-semibold"><Link to={`/formations/${f.id}`} className="lien-etendu hover:text-marque">{f.nom}</Link></h3>
                  <p className="mt-1 text-sm text-slate-700">{f.duree} · {f.langue}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}

export function FicheFormation() {
  const { t } = useTranslation()
  const { id } = useParams()
  const { donnees: f, erreur, chargement, recharger } = useApi<Formation>(`/formations/${id}`)
  return (
    <>
      <p><Link to="/formations" className="text-marque underline">← {t('formations.titre')}</Link></p>
      {chargement && <Chargement />}
      {erreur && <Erreur erreur={erreur} surReessayer={erreur.status === 404 ? undefined : recharger} />}
      {f && (
        <article className="mt-4 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div>
          <span className="etiquette">{f.niveau}</span>
          <h1 className="mt-3 text-4xl font-bold">{f.nom}</h1>
          <h2 className="mt-6 text-xl font-semibold text-marque">{t('formations.programme')}</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{f.programme}</p>
          <h2 className="mt-6 text-xl font-semibold text-marque">{t('formations.conditions')}</h2>
          <p className="mt-2 leading-relaxed">{f.conditionsAdmission}</p>
          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-amber-950 ring-1 ring-amber-300">{t('formations.inscription')}</p>
          </div>
          <aside className="carte h-fit">
          <img src={imageDepartement(f.departement)} alt="" className="mb-4 aspect-video w-full rounded-lg object-cover" />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="font-medium">{t('formations.departement')}</dt><dd>{f.departement}</dd>
            <dt className="font-medium">{t('formations.niveau')}</dt><dd>{f.niveau}</dd>
            <dt className="font-medium">{t('formations.duree')}</dt><dd>{f.duree}</dd>
            <dt className="font-medium">{t('formations.langue')}</dt><dd>{f.langue}</dd>
            <dt className="font-medium">{t('formations.frais')}</dt><dd>{f.fraisScolarite}</dd>
          </dl>
          </aside>
        </article>
      )}
    </>
  )
}
