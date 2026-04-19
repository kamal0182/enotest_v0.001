import { StatutSelect, CommentCell, DataTable, PdfLink } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

export default function TableauRHRib({ user, demandes, onRefresh }) {
  const { loadingId, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/changement-rib', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut')
  const saveComment  = makeCommentSaver('commentaire')

  const columns = [
    { label: 'Email', key: 'userEmail', render: d => <span style={{ fontSize: '.78rem', color: '#1788FF', fontWeight: 600 }}>{d.userEmail || '—'}</span> },
    { label: 'Nom', key: 'nom', render: d => <strong>{d.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: d => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{d.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Banque', key: 'nom_banque' },
    { label: 'IBAN', key: 'nouvel_iban' },
    { label: 'BIC', key: 'code_bic' },
    { label: 'Motif', key: 'motif' },
    { label: 'Attestation', key: 'attestation_rib', render: d => <PdfLink url={d.attestation_rib} token={user.token} /> },
    { label: 'Main levée', key: 'main_levee', render: d => <PdfLink url={d.main_levee} token={user.token} /> },
    { label: 'Statut', key: 'statut', render: d => <StatutSelect statut={d.statut} disabled={loadingId === d.id} onChange={v => changeStatut(d.id, v)} /> },
    { label: 'Commentaire', key: 'commentaire', render: d => (
      <div style={{ minWidth: 180 }}>
        <CommentCell itemId={d.id} commentaire={d.commentaire} onSave={saveComment} />
      </div>
    )},
    { label: 'Date', key: 'date', render: d => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{d.date ? new Date(d.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={demandes}
      emptyIcon="💳"
      emptyTitle="Aucune demande"
      emptyText="Aucune demande de changement de RIB."
      rowClassName={d => d.statut === 'en_attente' ? 'pending' : ''}
    />
  )
}
