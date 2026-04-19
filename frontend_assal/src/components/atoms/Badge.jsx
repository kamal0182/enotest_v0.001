/**
 * Badge — affiche un statut coloré
 * Props: statut ('en_attente' | 'valide' | 'rejete')
 */
export default function Badge({ statut = 'en_attente' }) {
  if (statut === 'valide')  return <span className="badge badge-success">Validée</span>
  if (statut === 'rejete')  return <span className="badge badge-danger">Rejetée</span>
  return <span className="badge badge-warning">En attente</span>
}
