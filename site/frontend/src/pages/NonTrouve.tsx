import { Link } from 'react-router-dom'
export default function NonTrouve() {
  return (
    <>
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-3">Page introuvable / Page not found. <Link to="/" className="text-marque underline">Accueil</Link></p>
    </>
  )
}
