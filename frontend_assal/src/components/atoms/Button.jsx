/**
 * Button — bouton générique réutilisable
 * Props:
 *   variant   : 'primary' | 'secondary' | 'success' | 'danger'  (défaut: 'primary')
 *   size      : 'sm' | 'md'  (défaut: 'md')
 *   disabled  : bool
 *   onClick   : fn
 *   type      : 'button' | 'submit'
 *   icon      : node JSX (SVG optionnel avant le texte)
 *   children  : texte / contenu
 */
export default function Button({
  variant  = 'primary',
  size     = 'md',
  disabled = false,
  onClick,
  type     = 'button',
  icon,
  children,
  style,
  className = '',
}) {
  const cls = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={cls}
      disabled={disabled}
      onClick={onClick}
      style={style}
    >
      {icon && icon}
      {children}
    </button>
  )
}
