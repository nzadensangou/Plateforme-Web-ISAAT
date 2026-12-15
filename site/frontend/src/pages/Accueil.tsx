import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { Departement, Ecole, Page, PublicationResume } from '../api'
import { Chargement, Erreur } from '../components/Etat'
import { dateCourte } from '../format'
import { couverture, imageDepartement } from '../images'
import { useApi } from '../useApi'

export default function Accueil() {
  const { t, i18n } = useTranslation()
  const ecole = useApi<Ecole>('/ecole')
  const offre = useApi<Departement[]>('/offre')
  const pubs = useApi<Page<PublicationResume>>('/publications?size=3')

  return (
    <>
      <section aria-labelledby="titre-ecole" className="relative -mx-4 -mt-8 overflow-hidden bg-marque text-white sm:rounded-b-3xl">
        <img src="/images/hero.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-950/55 md:hidden" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          {ecole.chargement && <Chargement />}
          {ecole.erreur && <Erreur erreur={ecole.erreur} surReessayer={ecole.recharger} />}
          {ecole.donnees && (
            <div className="max-w-xl">
              <p className="etiquette !bg-amber-400 !text-slate-900">{t('accueil.sousTitre')}</p>
              <h1 id="titre-ecole" className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">{ecole.donnees.nom}</h1>
              <p className="mt-5 text-lg leading-relaxed text-blue-50">{ecole.donnees.presentation}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/formations" className="bouton !bg-amber-400 !text-slate-900 hover:!bg-amber-300">{t('accueil.decouvrir')}</Link>
                <Link to="/publications" className="inline-flex min-h-11 items-center rounded-md border border-white/70 px-4 py-2 font-medium hover:bg-white/15">{t('accueil.voirTout')}</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="titre-deps" className="mt-14">
        <h2 id="titre-deps" className="text-3xl font-bold">{t('accueil.departements')}</h2>
        {offre.chargement && <Chargement />}
        {offre.erreur && <Erreur erreur={offre.erreur} surReessayer={offre.recharger} />}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {offre.donnees?.map((d) => (
            <li key={d.id} className="carte-lien relative">
              <img src={imageDepartement(d.nom)} alt="" className="aspect-[16/7] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold"><Link to="/formations" className="lien-etendu text-marque">{d.nom}</Link></h3>
                <p className="mt-2 text-slate-700">{d.description}</p>
                <p className="mt-3 text-sm font-medium text-marque">{d.formations.length} {t('nav.formations').toLowerCase()} →</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titre-pubs" className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 id="titre-pubs" className="text-3xl font-bold">{t('accueil.derniers')}</h2>
          <Link to="/publications" className="text-marque underline">{t('accueil.voirTout')}</Link>
        </div>
        {pubs.chargement && <Chargement />}
        {pubs.erreur && <Erreur erreur={pubs.erreur} surReessayer={pubs.recharger} />}
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {pubs.donnees?.elements.map((p) => (
            <li key={p.id} className="carte-lien relative">
              <img src={couverture(p.type)} alt="" className="aspect-video w-full object-cover" loading="lazy" />
              <div className="p-5">
                <p className="text-sm text-slate-600"><span className="etiquette mr-2">{t(`types.${p.type}`)}</span>{dateCourte(p.datePublication, i18n.language)}</p>
                <h3 className="mt-3 text-lg font-semibold"><Link to={`/publications/${p.id}`} className="lien-etendu hover:text-marque">{p.titre}</Link></h3>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
