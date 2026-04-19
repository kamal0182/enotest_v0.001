import { useState } from 'react'
import { ModalForm, FormGroup, FormRow, UserIdentityFields } from '../../index.js'

export default function DemandeAvanceForm({ user, onClose, onSuccess }) {
  const [form, setForm] = useState({
    nom: user.last, prenom: user.first,
    matricule: user.matricule || '', site: user.site || '',
    montant: '', duree: '1', motif: '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  async function submit() {
    setError('')
    if (!form.montant || isNaN(form.montant) || Number(form.montant) <= 0) {
      setError('Veuillez saisir un montant valide.'); return
    }
    setLoading(true)
    try {
      const r = await fetch('/api/demandes/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ ...form, montant: Number(form.montant), duree: Number(form.duree) }),
      })
      if (!r.ok) { setError('Erreur lors de la soumission.'); setLoading(false); return }
      onSuccess()
    } catch { setError('Erreur réseau.') }
    setLoading(false)
  }

  return (
    <ModalForm title="Demande d'Avance sur Salaire" onClose={onClose} onSubmit={submit} loading={loading} error={error}>
      <UserIdentityFields 
        nom={form.nom} 
        prenom={form.prenom} 
        matricule={form.matricule} 
        site={form.site} 
        onMatriculeChange={val => set('matricule', val)}
        onSiteChange={val => set('site', val)}
      />

      <FormRow>
        <FormGroup label="Montant demandé (DH)" required>
          <input type="number" className="fm-control" min="0" value={form.montant} onChange={e => set('montant', e.target.value)} />
        </FormGroup>
        <FormGroup label="Durée de remboursement" required>
          <select className="fm-control" value={form.duree} onChange={e => set('duree', e.target.value)}>
            <option value="1">1 mois</option>
            <option value="2">2 mois</option>
          </select>
        </FormGroup>
      </FormRow>

      <FormGroup label="Motif">
        <textarea className="fm-control" value={form.motif} onChange={e => set('motif', e.target.value)} />
      </FormGroup>
    </ModalForm>
  )
}
