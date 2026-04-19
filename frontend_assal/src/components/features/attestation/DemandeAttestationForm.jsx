import { useState } from 'react'
import { ModalForm, FormGroup, FormRow, UserIdentityFields, Select } from '../../index.js'

const SOCIETE_CHOICES = ['AMA Papillon', 'AMA Detergent', 'Sulfonation', 'FMCG Maroc']
const TYPE_CHOICES    = ['Attestation de Travail', 'Attestation de Salaire', 'Attestation domiciliation de salaire']

export default function DemandeAttestationForm({ user, onClose, onSuccess }) {
  const [form, setForm] = useState({
    nom: user.last, prenom: user.first,
    matricule: user.matricule || '', site: user.site || '',
    societe: SOCIETE_CHOICES[0], type_demande: TYPE_CHOICES[0], motif: '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  async function submit() {
    setError('')
    setLoading(true)
    try {
      const r = await fetch('/api/attestations/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify(form),
      })
      if (!r.ok) { setError('Erreur lors de la soumission.'); setLoading(false); return }
      onSuccess()
    } catch { setError('Erreur réseau.') }
    setLoading(false)
  }

  return (
    <ModalForm title="Demande d'Attestation" onClose={onClose} onSubmit={submit} loading={loading} error={error}>
      <UserIdentityFields 
        nom={form.nom} 
        prenom={form.prenom} 
        matricule={form.matricule} 
        site={form.site} 
        onMatriculeChange={val => set('matricule', val)}
        onSiteChange={val => set('site', val)}
      />

      <FormRow>
        <FormGroup label="Société" required>
          <Select value={form.societe} onChange={e => set('societe', e.target.value)}>
            {SOCIETE_CHOICES.map(s => <option key={s} value={s}>{s}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Type de demande" required>
          <Select value={form.type_demande} onChange={e => set('type_demande', e.target.value)}>
            {TYPE_CHOICES.map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
        </FormGroup>
      </FormRow>

      <FormGroup label="Motif">
        <textarea className="fm-control" value={form.motif} onChange={e => set('motif', e.target.value)} />
      </FormGroup>
    </ModalForm>
  )
}
