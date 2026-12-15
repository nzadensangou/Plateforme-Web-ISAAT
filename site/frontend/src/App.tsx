import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Chargement } from './components/Etat'
import Protege from './components/Protege'
import Accueil from './pages/Accueil'
import Compte from './pages/Compte'
import Connexion from './pages/Connexion'
import Espace from './pages/Espace'
import Faq from './pages/Faq'
import { FicheFormation, ListeFormations } from './pages/Formations'
import NonTrouve from './pages/NonTrouve'
import { DemanderReinitialisation, ReinitialiserMotDePasse } from './pages/ReinitialisationMotDePasse'
import { LirePublication, ListePublications } from './pages/Publications'
import Recherche from './pages/Recherche'

const Admin = lazy(() => import('./admin/Admin'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="formations" element={<ListeFormations />} />
        <Route path="formations/:id" element={<FicheFormation />} />
        <Route path="publications" element={<ListePublications />} />
        <Route path="publications/:id" element={<LirePublication />} />
        <Route path="faq" element={<Faq />} />
        <Route path="recherche" element={<Recherche />} />
        <Route path="connexion" element={<Connexion />} />
        <Route path="mot-de-passe-oublie" element={<DemanderReinitialisation />} />
        <Route path="reinitialiser-mot-de-passe" element={<ReinitialiserMotDePasse />} />
        <Route path="espace" element={<Protege role="ETUDIANT"><Espace /></Protege>} />
        <Route path="compte" element={<Protege role="ETUDIANT"><Compte /></Protege>} />
        <Route path="admin" element={<Protege role="ADMIN"><Suspense fallback={<Chargement />}><Admin /></Suspense></Protege>} />
        <Route path="*" element={<NonTrouve />} />
      </Route>
    </Routes>
  )
}
