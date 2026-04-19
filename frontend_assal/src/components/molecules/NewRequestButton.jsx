/**
 * NewRequestButton — bouton « + Nouvelle demande »
 * Props:
 *   onClick : fn
 *   label   : string  (défaut: 'Nouvelle demande')
 */
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)

export default function NewRequestButton({ onClick, label = 'Nouvelle demande' }) {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      <PlusIcon />
      {label}
    </button>
  )
}
