/**
 * Select — menu déroulant générique stylisé
 * Props: toutes les props standard d'un <select> HTML
 *   Plus:
 *   options  : [{ value, label }]  (optionnel — sinon utiliser children)
 *   children : <option> elements
 */
export default function Select({ options, children, className = '', ...props }) {
  return (
    <select className={`fm-control ${className}`.trim()} {...props}>
      {options
        ? options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)
        : children
      }
    </select>
  )
}
