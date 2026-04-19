import { useState } from 'react'
import { ModalForm, FormGroup, FormRow, UserIdentityFields, Select } from '../../index.js'

export default function DemandePretForm({ user, onClose, onSuccess }) {
  const [fonction, setFonction] = useState('')
  const [montant, setMontant] = useState('')
  const [duree, setDuree] = useState(1)
  const [matricule, setMatricule] = useState(user?.matricule || '')
  const [site, setSite] = useState(user?.site || '')
  const [motif, setMotif] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit() {
    setError('')
    if (!fonction || !montant || !duree) {
      setError('Veuillez remplir la fonction, le montant et la durée.')
      return
    }
    
    if (montant <= 0) {
      setError('Le montant doit être supérieur à zéro.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        nom: user.last,
        prenom: user.first,
        matricule: matricule,
        site: site,
        fonction,
        montant: parseFloat(montant),
        duree: parseInt(duree, 10),
        motif,
      }
      const r = await fetch('/api/prets/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!r.ok) {
        const errData = await r.json().catch(() => null)
        setError(errData ? JSON.stringify(errData) : 'Erreur lors de la soumission.')
        setLoading(false)
        return
      }
      onSuccess()
    } catch (err) {
      setError('Erreur réseau.')
    }
    setLoading(false)
  }

  return (
    <ModalForm title="Demande de Prêt" onClose={onClose} onSubmit={submit} loading={loading} error={error}>
      <UserIdentityFields 
        nom={user.last} 
        prenom={user.first} 
        matricule={matricule} 
        site={site} 
        onMatriculeChange={setMatricule}
        onSiteChange={setSite}
      />

      <FormGroup label="Fonction" required>
        <input
          type="text"
          className="fm-control"
          value={fonction}
          onChange={e => setFonction(e.target.value)}
          placeholder="Ex: Développeur full-stack"
        />
      </FormGroup>

      <FormRow>
        <FormGroup label="Montant Demande (DH)" required>
          <input
            type="number"
            className="fm-control"
            value={montant}
            min="1"
            step="100"
            onChange={e => setMontant(e.target.value)}
            placeholder="Ex: 5000"
          />
        </FormGroup>

        <FormGroup label="Durée Souhaitée (mois)" required>
          <Select value={duree} onChange={e => setDuree(e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(m => (
              <option key={m} value={m}>{m} {m === 1 ? 'mois' : 'mois'}</option>
            ))}
          </Select>
        </FormGroup>
      </FormRow>

      <FormGroup label="Motif">
        <textarea
          className="fm-control"
          value={motif}
          onChange={e => setMotif(e.target.value)}
          placeholder="Saisissez un motif..."
          rows={3}
        />
      </FormGroup>
    </ModalForm>
  )
}
