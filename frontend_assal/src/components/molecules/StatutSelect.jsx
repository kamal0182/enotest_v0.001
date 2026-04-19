/**
 * StatutSelect — menu déroulant de statut (côté RH)
 * Props:
 *   statut   : 'en_attente' | 'valide' | 'rejete'
 *   disabled : bool
 *   onChange : fn(newStatut)
 */
export default function StatutSelect({ statut = 'en_attente', disabled = false, onChange }) {
  return (
    <select
      className={`statut-select ${statut}`}
      value={statut}
      disabled={disabled}
      onChange={e => onChange(e.target.value)}
    >
      <option value="en_attente">En attente</option>
      <option value="valide">Validée</option>
      <option value="rejete">Rejetée</option>
    </select>
  )
}
