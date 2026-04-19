/**
 * LoginInput — champ de saisie de la page de connexion
 * Props:
 *   label      : string
 *   type       : 'email' | 'text' | 'password'
 *   value, onChange, placeholder, onKeyDown
 *   icon       : node JSX (SVG)
 *   rightSlot  : node JSX optionnel (bouton toggle)
 */
export default function LoginInput({ label, type = 'text', value, onChange, placeholder, onKeyDown, icon, rightSlot }) {
  return (
    <div className="l-form-group">
      <label className="l-form-label">{label}</label>
      <div className="input-wrap">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          type={type}
          className="l-form-control"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onKeyDown={onKeyDown}
        />
        {rightSlot}
      </div>
    </div>
  )
}
