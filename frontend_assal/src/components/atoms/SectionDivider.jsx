/**
 * SectionDivider — séparateur horizontal avec titre optionnel
 * Props:
 *   title : string (optionnel)
 *   color : string CSS (défaut: '#1788FF')
 */
export default function SectionDivider({ title, color = '#1788FF' }) {
  return (
    <>
      <hr style={{ margin: '1rem 0', borderColor: '#eee' }} />
      {title && (
        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color }}>
          {title}
        </h3>
      )}
    </>
  )
}
