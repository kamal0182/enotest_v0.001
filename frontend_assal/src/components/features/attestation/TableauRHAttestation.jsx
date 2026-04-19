import { StatutSelect, CommentCell, DataTable } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

export default function TableauRHAttestation({ user, attestations, onRefresh }) {
  const { loadingId, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/attestations', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut')
  const saveComment  = makeCommentSaver('commentaire')

  const columns = [
    { label: 'Email', key: 'userEmail', render: a => <span style={{ fontSize: '.78rem', color: '#1788FF', fontWeight: 600 }}>{a.userEmail || '—'}</span> },
    { label: 'Nom', key: 'nom', render: a => <strong>{a.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: a => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{a.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Société', key: 'societe' },
    { label: 'Type', key: 'type_demande' },
    { label: 'Motif', key: 'motif' },
    { label: 'Statut', key: 'statut', render: a => <StatutSelect statut={a.statut} disabled={loadingId === a.id} onChange={v => changeStatut(a.id, v)} /> },
    { label: 'Commentaire', key: 'commentaire', render: a => (
      <div style={{ minWidth: 180 }}>
        <CommentCell itemId={a.id} commentaire={a.commentaire} onSave={saveComment} />
      </div>
    )},
    { label: 'Date', key: 'date', render: a => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{a.date ? new Date(a.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={attestations}
      emptyIcon="📄"
      emptyTitle="Aucune demande"
      emptyText="Aucune demande d'attestation n'a été soumise."
      rowClassName={a => a.statut === 'en_attente' ? 'pending' : ''}
    />
  )
}
