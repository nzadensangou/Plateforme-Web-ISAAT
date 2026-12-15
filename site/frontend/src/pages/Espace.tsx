import { useTranslation } from 'react-i18next'
import type { Note } from '../api'
import { useAuth } from '../auth'
import { Chargement, Erreur } from '../components/Etat'
import { dateHeure } from '../format'
import EnTete from '../components/EnTete'
import { useApi } from '../useApi'

type Emploi = { formation: string; dateMiseAJour: string }

export default function Espace() {
  const { t, i18n } = useTranslation()
  const { utilisateur: u } = useAuth()
  const notes = useApi<Note[]>('/moi/notes')
  const emploi = useApi<Emploi>('/moi/emploi-du-temps')
  return (
    <>
      <EnTete titre={t('espace.bonjour', { nom: `${u?.prenom} ${u?.nom}` })}
        sous={`${t('espace.matricule')} ${u?.matricule} · ${u?.formation ?? '—'}`} />

      <section aria-labelledby="t-notes" className="carte">
        <h2 id="t-notes" className="text-2xl font-semibold text-marque">{t('espace.notes')}</h2>
        <p className="text-sm text-slate-700">{t('espace.notesInfo')}</p>
        {notes.chargement && <Chargement />}
        {notes.erreur && <Erreur erreur={notes.erreur} surReessayer={notes.erreur.status === 404 ? undefined : notes.recharger} />}
        {notes.donnees && notes.donnees.length === 0 && <p className="mt-3 italic">{t('espace.aucuneNote')}</p>}
        {notes.donnees && notes.donnees.length > 0 && (
          <table className="mt-3 w-full max-w-2xl border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-slate-400">
                <th scope="col" className="py-2">{t('espace.matiere')}</th>
                <th scope="col">{t('espace.type')}</th>
                <th scope="col" className="text-right">{t('espace.valeur')}</th>
              </tr>
            </thead>
            <tbody>
              {notes.donnees.map((n, i) => (
                <tr key={i} className="border-b border-slate-300">
                  <td className="py-2">{n.matiere}</td><td>{n.type}</td><td className="text-right">{n.valeur}/20</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section aria-labelledby="t-edt" className="carte mt-6">
        <h2 id="t-edt" className="text-2xl font-semibold text-marque">{t('espace.emploi')}</h2>
        {emploi.chargement && <Chargement />}
        {emploi.erreur && <Erreur erreur={emploi.erreur} surReessayer={emploi.erreur.status === 404 ? undefined : emploi.recharger} />}
        {emploi.donnees && (
          <>
            <p className="mt-2">{t('espace.majLe', { date: dateHeure(emploi.donnees.dateMiseAJour, i18n.language) })}</p>
            <a className="bouton mt-3" href="/api/moi/emploi-du-temps/pdf" target="_blank" rel="noopener">{t('espace.ouvrir')}</a>
          </>
        )}
      </section>
    </>
  )
}
