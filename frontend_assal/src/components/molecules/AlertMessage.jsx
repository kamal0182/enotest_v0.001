/**
 * AlertMessage — message d'alerte coloré
 * Props:
 *   message : string  (si vide, rien n'est rendu)
 *   type    : 'error' | 'success'  (défaut: 'error')
 *   style   : objet style inline optionnel
 */
export default function AlertMessage({ message, type = 'error', style }) {
  if (!message) return null
  return (
    <div className={`l-alert show ${type}`} style={style}>
      {type === 'error' ? '⚠️' : '✅'} {message}
    </div>
  )
}
