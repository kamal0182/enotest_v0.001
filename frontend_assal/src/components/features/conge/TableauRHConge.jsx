import { useState } from 'react'
import { StatutSelect, CommentCell, Badge, DataTable } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

function EditableNumber({ value, onSave, disabled }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal]         = useState(value ?? '')

  function save() {
    setEditing(false)
    if (val !== (value ?? '')) onSave(val === '' ? null : parseFloat(val))
  }

  if (editing) {
    return (
      <input
        type="number"
        step="0.5"
        min="0"
        value={val}
        style={{ width: 70, padding: '2px 4px', borderRadius: 6, border: '1.5px solid #1788FF', fontSize: '.85rem' }}
        autoFocus
        onChange={e => setVal(e.target.value)}
        onBlur={save}
        onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false) }}
      />
    );
  }
  return (
    <span
      style={{ cursor: disabled ? 'not-allowed' : 'pointer', color: value == null ? '#bbb' : '#222', minWidth: 50, display: 'inline-block', opacity: disabled ? 0.6 : 1 }}
      onClick={() => { if (!disabled) setEditing(true) }}
      title={disabled ? "Non modifiable" : "Cliquer pour éditer"}
    >
      {value == null ? '—' : value}
    </span>
  );
}

export default function TableauRHConge({ user, conges, onRefresh }) {
  const { loadingId, patch, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/conges', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut_rh')
  const saveComment  = makeCommentSaver('commentaire_rh')
  const saveSolde = async (id, field, val) => { await patch(id, { [field]: val }) }

  const columns = [
    { label: 'Email', key: 'userEmail', render: c => <span style={{ fontSize: '.78rem', color: '#1788FF', fontWeight: 600 }}>{c.userEmail || '—'}</span> },
    { label: 'Nom', key: 'nom', render: c => <strong>{c.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: c => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{c.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Type', key: 'type_absence' },
    { label: 'Début', key: 'date_debut', render: c => <span style={{ fontSize: '.82rem' }}>{c.date_debut ? new Date(c.date_debut).toLocaleDateString('fr-FR') : '—'}</span> },
    { label: 'Fin', key: 'date_fin', render: c => <span style={{ fontSize: '.82rem' }}>{c.date_fin ? new Date(c.date_fin).toLocaleDateString('fr-FR') : '—'}</span> },
    { label: 'Jours', key: 'nombre_jours', render: c => <span style={{ textAlign: 'center', fontWeight: 700, color: '#1565c0', display: 'block' }}>{c.nombre_jours}</span> },
    { label: 'Motif', key: 'motif', render: c => <div style={{ fontSize: '.85rem', color: '#616161', maxWidth: 180, whiteSpace: 'pre-line', overflowWrap: 'break-word' }}>{c.motif || '—'}</div> },
    { label: 'Statut Manager', key: 'statut_manager', render: c => <Badge statut={c.statut_manager} /> },
    { label: 'Commentaire Manager', key: 'commentaire_manager', render: c => <div style={{ minWidth: 150 }}>{c.commentaire_manager || <span style={{ color: '#bbb' }}>—</span>}</div> },
    { label: 'Solde Avant', key: 'solde_avant', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <EditableNumber value={c.solde_avant} onSave={val => saveSolde(c.id, 'solde_avant', val)} /> },
    { label: 'Solde Accordé', key: 'solde_accorde', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <EditableNumber value={c.solde_accorde} onSave={val => saveSolde(c.id, 'solde_accorde', val)} /> },
    { label: 'Solde Après', key: 'solde_apres', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <EditableNumber value={c.solde_apres} onSave={val => saveSolde(c.id, 'solde_apres', val)} /> },
    { label: 'Statut RH', key: 'statut_rh', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (
      <StatutSelect
        statut={c.statut_rh}
        disabled={loadingId === c.id}
        onChange={v => changeStatut(c.id, v)}
      />
    )},
    { label: 'Commentaire RH', key: 'commentaire_rh', className: 'minWidth180', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (
      <div style={{ minWidth: 180 }}>
        <CommentCell itemId={c.id} commentaire={c.commentaire_rh} onSave={saveComment} />
      </div>
    )},
    { label: 'Date', key: 'date', render: c => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{c.date ? new Date(c.date).toLocaleDateString('fr-FR') : ''}</span> }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={conges} 
      emptyIcon="🌴" 
      emptyTitle="Aucune demande" 
      emptyText="Aucune demande de congé n'a été soumise." 
      rowClassName={c => c.statut_rh === 'en_attente' ? 'pending' : ''} 
    />
  )
}
