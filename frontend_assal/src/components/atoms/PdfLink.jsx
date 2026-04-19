/**
 * PdfLink — télécharge le PDF depuis l'API avec le token JWT
 * et l'ouvre dans un nouvel onglet via une URL Blob.
 * Props:
 *   url   : string (ex: "/api/files/<objectId>/")
 *   token : string (JWT access token)
 */
import { useState } from 'react'

const PdfIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
)

export default function PdfLink({ url, token }) {
  const [loading, setLoading] = useState(false)

  if (!url) return <span style={{ color: '#bdc3c7' }}>Non fourni</span>

  const handleOpen = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const fullUrl = url.startsWith('http')
        ? url
        : `http://localhost:8000${url.startsWith('/') ? '' : '/'}${url}`

      const response = await fetch(fullUrl, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        alert(`Erreur ${response.status} : impossible d'ouvrir le fichier.`)
        return
      }

      const blob = await response.blob()
      const blobUrl = URL.createObjectURL(blob)
      window.open(blobUrl, '_blank')

      // Libérer la mémoire après 60s
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000)
    } catch (err) {
      alert('Erreur réseau lors de l\'ouverture du PDF.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <a
      href={url}
      onClick={handleOpen}
      style={{
        color: loading ? '#95a5a6' : '#1788FF',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        textDecoration: 'none',
        fontWeight: 600,
        cursor: loading ? 'wait' : 'pointer',
      }}
    >
      <PdfIcon />
      {loading ? 'Chargement…' : 'PDF'}
    </a>
  )
}
