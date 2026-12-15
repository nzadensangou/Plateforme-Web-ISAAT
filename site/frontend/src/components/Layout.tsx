import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import type { Ecole } from '../api'
import { useAuth } from '../auth'
import { useApi } from '../useApi'
import Icone from './Icone'

const lien = ({ isActive }: { isActive: boolean }) =>
  'rounded-lg px-3 py-2 text-sm font-medium transition ' +
  (isActive ? 'bg-marque-clair text-marque' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900')

export default function Layout() {
  const { t, i18n } = useTranslation()
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()
  const lieu = useLocation()
  const [q, setQ] = useState('')
  const [ouvert, setOuvert] = useState(false)
  const ecole = useApi<Ecole>('/ecole').donnees

  useEffect(() => setOuvert(false), [lieu.pathname])

  const chercher = (e: FormEvent) => {
    e.preventDefault()
    if (q.trim()) navigate(`/recherche?q=${encodeURIComponent(q.trim())}`)
  }

  const liens = (
    <>
      <NavLink to="/" end className={lien}>{t('nav.accueil')}</NavLink>
      <NavLink to="/formations" className={lien}>{t('nav.formations')}</NavLink>
      <NavLink to="/publications" className={lien}>{t('nav.publications')}</NavLink>
      <NavLink to="/faq" className={lien}>{t('nav.faq')}</NavLink>
      {utilisateur?.role === 'ETUDIANT' && <NavLink to="/espace" className={lien}>{t('nav.espace')}</NavLink>}
      {utilisateur?.role === 'ADMIN' && <NavLink to="/admin" className={lien}>{t('nav.admin')}</NavLink>}
    </>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenu" className="absolute -top-20 left-2 z-50 rounded bg-white px-3 py-2 text-marque focus:top-2">
        {t('app.aller')}
      </a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-marque">
            <img src="/images/logo-mark.svg" alt="" width="36" height="36" />
            {t('app.nom')}
          </Link>
          <nav aria-label={t('nav.principale')} className="ml-4 hidden items-center gap-1 xl:flex">{liens}</nav>

          <div className="ml-auto flex items-center gap-2">
            <form onSubmit={chercher} role="search" className="relative hidden lg:block">
              <label htmlFor="recherche" className="sr-only">{t('recherche.label')}</label>
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500"><Icone nom="recherche" className="h-4 w-4" /></span>
              <input id="recherche" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('recherche.bouton')}
                className="h-10 w-48 rounded-full border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm focus:w-64 focus:bg-white" style={{ transition: 'width .2s' }} />
            </form>
            <div role="group" aria-label={t('app.langue')} className="flex rounded-lg bg-slate-100 p-0.5 text-sm">
              {(['fr', 'en'] as const).map((l) => (
                <button key={l} type="button" lang={l} aria-pressed={i18n.language === l} onClick={() => i18n.changeLanguage(l)}
                  className={'min-h-9 min-w-10 rounded-md px-2 font-semibold uppercase transition ' + (i18n.language === l ? 'bg-white text-marque shadow-sm' : 'text-slate-600 hover:text-slate-900')}>
                  {l}
                </button>
              ))}
            </div>
            {utilisateur ? (
              <>
                <Link to="/compte" className="hidden min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 md:inline-flex">
                  <Icone nom="utilisateur" className="h-4 w-4" />{utilisateur.prenom}
                </Link>
                <button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  onClick={async () => { await deconnecter(); navigate('/') }}>
                  <Icone nom="sortie" className="h-4 w-4" /><span className="hidden xl:inline">{t('nav.deconnexion')}</span>
                  <span className="sr-only xl:hidden">{t('nav.deconnexion')}</span>
                </button>
              </>
            ) : (
              <Link to="/connexion" className="bouton !min-h-10 !px-4 text-sm">{t('nav.connexion')}</Link>
            )}
            <button type="button" aria-expanded={ouvert} aria-controls="menu-mobile" onClick={() => setOuvert((o) => !o)}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-300 xl:hidden">
              <Icone nom={ouvert ? 'fermer' : 'menu'} /><span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
        {ouvert && (
          <div id="menu-mobile" className="border-t border-slate-200 bg-white px-4 pb-4 xl:hidden">
            <nav aria-label={t('nav.principale')} className="flex flex-col gap-1 py-3 [&>a]:py-3">{liens}</nav>
            <form onSubmit={chercher} role="search" className="flex gap-2">
              <label htmlFor="recherche-mobile" className="sr-only">{t('recherche.label')}</label>
              <input id="recherche-mobile" type="search" value={q} onChange={(e) => setQ(e.target.value)} className="champ !mt-0 flex-1" />
              <button className="bouton">{t('recherche.bouton')}</button>
            </form>
          </div>
        )}
      </header>
      <main id="contenu" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-slate-900 text-slate-200">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-xl font-bold text-white"><img src="/images/logo.svg" alt="" width="32" height="32" className="rounded-md" />{t('app.nom')}</p>
            <p className="mt-3 text-sm">{ecole?.presentation}</p>
          </div>
          <nav aria-label={t('pied.liens')}>
            <h2 className="font-semibold text-white">{t('pied.liens')}</h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li><Link className="underline" to="/formations">{t('nav.formations')}</Link></li>
              <li><Link className="underline" to="/publications">{t('nav.publications')}</Link></li>
              <li><Link className="underline" to="/faq">{t('nav.faq')}</Link></li>
              <li><Link className="underline" to="/connexion">{t('nav.connexion')}</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-white">{t('accueil.coordonnees')}</h2>
            <address className="mt-3 space-y-1 text-sm not-italic">
              <p>{ecole?.adresse}</p>
              <p><a className="underline" href={`mailto:${ecole?.email}`}>{ecole?.email}</a></p>
              <p>{ecole?.telephone}</p>
            </address>
          </div>
        </div>
        <p className="border-t border-slate-700 py-4 text-center text-xs text-slate-300">{t('pied.demo')}</p>
      </footer>
    </div>
  )
}
