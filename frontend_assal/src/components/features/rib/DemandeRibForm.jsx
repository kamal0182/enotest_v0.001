import { useState } from 'react'
import { ModalForm, FormGroup, FormRow, UserIdentityFields, SectionDivider, AlertMessage } from '../../index.js'

export default function DemandeRibForm({ user, onClose, onSuccess }) {
  const [form, setForm] = useState({
    nom: user.last, prenom: user.first,
    matricule: user.matricule || '', site: user.site || '',
    nom_banque: '', nouvel_iban: '', code_bic: '', motif: '',
  })
  const [attestationRibFiles, setAttestationRibFiles] = useState(null)
  const [mainLeveeFiles, setMainLeveeFiles] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  async function submit() {
    setError('')
    if (!form.nom_banque || !form.nouvel_iban || !form.code_bic) {
      setError('Veuillez remplir toutes les informations bancaires.'); return
    }
    if (!attestationRibFiles?.length) {
      setError("Veuillez sélectionner l'attestation de RIB."); return
    }
    if (!mainLeveeFiles?.length) {
      setError('Veuillez sélectionner le fichier Main levée.'); return
    }

    const maxFileSize = 10 * 1024 * 1024; // 10 Mo
    if (attestationRibFiles[0].size > maxFileSize || mainLeveeFiles[0].size > maxFileSize) {
      setError("La taille d'un fichier ne doit pas dépasser 10 Mo."); return
    }

    setLoading(true)
    try {
      const fd = new FormData()
      Object.keys(form).forEach(k => fd.append(k, form[k]))
      fd.append('attestation_rib', attestationRibFiles[0])
      fd.append('main_levee', mainLeveeFiles[0])
      const r = await fetch('/api/changement-rib/', {
        method: 'POST',
        headers: { Authorization: `Bearer ${user.token}` },
        body: fd,
      })
      if (!r.ok) { setError('Erreur lors de la soumission.'); setLoading(false); return }
      onSuccess()
    } catch { setError('Erreur réseau.') }
    setLoading(false)
  }

  return (
    <ModalForm title="Demande Changement de RIB" onClose={onClose} onSubmit={submit} loading={loading}>
      <UserIdentityFields 
        nom={form.nom} 
        prenom={form.prenom} 
        matricule={form.matricule} 
        site={form.site} 
        onMatriculeChange={val => set('matricule', val)}
        onSiteChange={val => set('site', val)}
      />

      <SectionDivider title="Nouvelles coordonnées bancaires" color="#1788FF" />

      <FormRow>
        <FormGroup label="Nom Banque" required>
          <input className="fm-control" value={form.nom_banque} onChange={e => set('nom_banque', e.target.value)} />
        </FormGroup>
        <FormGroup label="Code BIC" required>
          <input className="fm-control" value={form.code_bic} onChange={e => set('code_bic', e.target.value)} />
        </FormGroup>
      </FormRow>

      <FormGroup label="Nouvel IBAN" required>
        <input className="fm-control" value={form.nouvel_iban} onChange={e => set('nouvel_iban', e.target.value)} />
      </FormGroup>

      <FormGroup label="Motif">
        <textarea className="fm-control" value={form.motif} onChange={e => set('motif', e.target.value)} />
      </FormGroup>

      <SectionDivider title="Pièces jointes (PDF,Max 10 Mo)" color="#27ae60" />

      <FormRow>
        <FormGroup label="Attestation de RIB" required>
          <input type="file" accept="application/pdf" className="fm-control" onChange={e => setAttestationRibFiles(e.target.files)} />
        </FormGroup>
        <FormGroup label="Main levée" required>
          <input type="file" accept="application/pdf" className="fm-control" onChange={e => setMainLeveeFiles(e.target.files)} />
        </FormGroup>
      </FormRow>
      <AlertMessage message={error} style={{ marginTop: '1.2rem' }} />
    </ModalForm>
  )
}
