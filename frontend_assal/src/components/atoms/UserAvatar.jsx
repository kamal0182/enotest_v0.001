/**
 * UserAvatar — cercle avec initiales
 * Props:
 *   initials : string  (ex: 'AB')
 *   isRH     : bool    (change la couleur)
 *   size     : 'sm' | 'md'  (défaut: 'md')
 *   variant  : 'header' | 'sidebar' | 'chip'  (défaut: 'header')
 */
export default function UserAvatar({ initials = '?', isRH = false, variant = 'header' }) {
  if (variant === 'chip') {
    return (
      <div className={`user-av${isRH ? ' rh' : ''}`}>{initials}</div>
    )
  }
  if (variant === 'sidebar') {
    return (
      <div className={`sf-av${isRH ? ' rh' : ''}`}>{initials}</div>
    )
  }
  // default: header chip
  return (
    <div className={`user-av${isRH ? ' rh' : ''}`}>{initials}</div>
  )
}
