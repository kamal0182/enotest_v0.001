import { useState, useEffect, useMemo } from 'react'
import { ModalForm, FormGroup, FormRow, UserIdentityFields, Select } from '../../index.js'

// ─── Jours fériés nationaux marocains (fixes) ─────────────────────────────
// Format: 'MM-DD'
const FERIES_FIXES = [
  '01-01', // Nouvel An
  '01-11', // Manifeste de l'Indépendance
  '05-01', // Fête du Travail
  '07-30', // Fête du Trône
  '08-14', // Oued Ed-Dahab
  '08-20', // Révolution du Roi et du Peuple
  '08-21', // Fête de la Jeunesse
  '11-06', // Marche Verte
  '11-18', // Fête de l'Indépendance
]

function isFerie(date) {
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return FERIES_FIXES.includes(`${mm}-${dd}`)
}

function isWeekend(date) {
  const day = date.getDay()
  return day === 0 || day === 6 // Dimanche ou Samedi
}

function calcJoursOuvrables(debut, fin) {
  if (!debut || !fin) return 0
  const d = new Date(debut + 'T00:00:00')
  const f = new Date(fin + 'T00:00:00')
  if (isNaN(d.getTime()) || isNaN(f.getTime())) return 0
  if (f < d) return 0
  let count = 0
  const cur = new Date(d)
  while (cur <= f) {
    if (!isWeekend(cur) && !isFerie(cur)) count++
    cur.setDate(cur.getDate() + 1)
  }
  return count
}

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

const TYPE_CHOICES = ['Normale', 'Maladie']

export default function DemandeCongeForm({ user, onClose, onSuccess }) {
  const [typeAbsence, setTypeAbsence] = useState('Normale')
  const [dateDebut, setDateDebut] = useState('')
  const [dateFin, setDateFin] = useState('')
  const [matricule, setMatricule] = useState(user?.matricule || '')
  const [site, setSite] = useState(user?.site || '')
  const [motif, setMotif] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const today = useMemo(() => todayStr(), [])

  // Calcul réactif du nombre de jours ouvrables
  const nombreJours = useMemo(
    () => calcJoursOuvrables(dateDebut, dateFin),
    [dateDebut, dateFin]
  )

  // Reset date_fin si elle devient antérieure à date_debut
  useEffect(() => {
    if (dateFin && dateDebut && dateFin < dateDebut) {
      setDateFin('')
    }
  }, [dateDebut, dateFin])

  async function submit() {
    setError('')
    if (!dateDebut || !dateFin) {
      setError('Veuillez sélectionner les dates.')
      return
    }
    if (nombreJours <= 0) {
      setError('La période sélectionnée ne contient aucun jour ouvrable.')
      return
    }
    setLoading(true)
    try {
      const payload = {
        nom: user.last,
        prenom: user.first,
        matricule: matricule,
        site: site,
        type_absence: typeAbsence,
        date_debut: dateDebut,
        date_fin: dateFin,
        nombre_jours: nombreJours,
        motif,
      }
      const r = await fetch('/api/conges/', {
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

  // Date min pour date_fin = date_debut (au moins même jour)
  const minFin = dateDebut || today

  return (
    <ModalForm title="Demande de Congé" onClose={onClose} onSubmit={submit} loading={loading} error={error}>
      <UserIdentityFields 
        nom={user.last} 
        prenom={user.first} 
        matricule={matricule} 
        site={site} 
        onMatriculeChange={setMatricule}
        onSiteChange={setSite}
      />

      <FormGroup label="Type d'absence" required>
        <Select value={typeAbsence} onChange={e => setTypeAbsence(e.target.value)}>
          {TYPE_CHOICES.map(t => <option key={t} value={t}>{t}</option>)}
        </Select>
      </FormGroup>

      <FormRow>
        {/* Date de début */}
        <FormGroup label="Date de début" required>
          <input
            type="date"
            className="fm-control"
            value={dateDebut}
            min={today}
            onChange={e => setDateDebut(e.target.value)}
          />
          {dateDebut && (
            <span style={{ fontSize: '.75rem', color: '#6c757d', marginTop: 4, display: 'block' }}>
              📅 Début sélectionné : <strong>{new Date(dateDebut + 'T00:00:00').toLocaleDateString('fr-FR')}</strong>
            </span>
          )}
        </FormGroup>

        {/* Date de fin */}
        <FormGroup label="Date de fin" required>
          <input
            type="date"
            className="fm-control"
            value={dateFin}
            min={minFin}
            disabled={!dateDebut}
            onChange={e => setDateFin(e.target.value)}
          />
          {dateFin && (
            <span style={{ fontSize: '.75rem', color: '#6c757d', marginTop: 4, display: 'block' }}>
              📅 Fin sélectionnée : <strong>{new Date(dateFin + 'T00:00:00').toLocaleDateString('fr-FR')}</strong>
            </span>
          )}
        </FormGroup>
      </FormRow>

      {/* Affichage du nombre de jours ouvrables en bleu uniquement */}
      {(dateDebut && dateFin) && (
        <div style={{
          marginTop: 4, marginBottom: 8,
          padding: '10px 16px',
          borderRadius: 10,
          background: '#e3f2fd',
          border: '1.5px solid #90caf9',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1565c0' }}>
            {nombreJours} jour{nombreJours > 1 ? 's' : ''}
          </span>
        </div>
      )}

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
