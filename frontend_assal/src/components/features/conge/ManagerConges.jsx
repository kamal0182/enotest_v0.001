import { useEffect, useState } from 'react'
import TableauManagerConges from './TableauManagerConges'

export default function ManagerConges({ user }) {
  const [conges, setConges] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchConges() {
    setLoading(true)
    setError('')
    try {
      const r = await fetch('/api/conges/', {
        headers: { 'Authorization': `Bearer ${user.token}` }
      })
      if (!r.ok) throw new Error('Erreur lors du chargement')
      const data = await r.json()
      setConges(data)
    } catch (e) {
      setError('Erreur réseau ou API')
    }
    setLoading(false)
  }

  useEffect(() => { fetchConges() }, [])

  if (loading) return <div>Chargement...</div>
  if (error) return <div style={{ color: 'red' }}>{error}</div>

  async function handleAction(id, payload) {
    setError('')
    try {
      const r = await fetch(`/api/conges/${id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!r.ok) throw new Error('Erreur lors de la mise à jour')
      fetchConges()
    } catch (e) {
      setError('Erreur lors de la mise à jour')
    }
  }

  return (
    <div>
      <h2>Demandes de Congé (Manager)</h2>
      <TableauManagerConges conges={conges} onAction={handleAction} />
    </div>
  )
}
