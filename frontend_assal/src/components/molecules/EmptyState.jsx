/**
 * EmptyState — état vide d'un tableau
 * Props:
 *   icon     : emoji  (défaut: '📄')
 *   title    : string (défaut: 'Aucune demande')
 *   text     : string description
 *   colSpan  : number (défaut: 10)
 */
export default function EmptyState({
  icon    = '📄',
  title   = 'Aucune demande',
  text    = '',
  colSpan = 10,
}) {
  return (
    <tr>
      <td colSpan={colSpan}>
        <div className="empty">
          <div className="empty-icon">{icon}</div>
          <div className="empty-title">{title}</div>
          {text && <div className="empty-text">{text}</div>}
        </div>
      </td>
    </tr>
  )
}
