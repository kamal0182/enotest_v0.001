/**
 * FormRow — grille 2 colonnes pour les groupes de champs
 * Props:
 *   children : 2 FormGroup (ou autre)
 *   cols     : nombre de colonnes (défaut: 2)
 */
export default function FormRow({ children, cols = 2 }) {
  return (
    <div
      className="form-row"
      style={cols !== 2 ? { gridTemplateColumns: `repeat(${cols}, 1fr)` } : undefined}
    >
      {children}
    </div>
  )
}
