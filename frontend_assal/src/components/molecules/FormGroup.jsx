/**
 * FormGroup — groupe label + champ de formulaire
 * Props:
 *   label    : string
 *   required : bool    (défaut: false)
 *   children : input / select / textarea
 */
export default function FormGroup({ label, required = false, children }) {
  return (
    <div className="fm-group">
      {label && (
        <label className="fm-label">
          {label}
          {required && <span className="req"> *</span>}
        </label>
      )}
      {children}
    </div>
  )
}
