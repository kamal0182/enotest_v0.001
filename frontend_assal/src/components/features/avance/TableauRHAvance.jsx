import { StatutSelect, CommentCell, DataTable } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

const fmt = v => Number(v).toLocaleString('fr-MA', { minimumFractionDigits: 2 }) + ' DH'

export default function TableauRHAvance({ user, demandes, onRefresh }) {
  const { loadingId, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/demandes', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut')
  const saveComment  = makeCommentSaver('commentaire')

  const columns = [
    { label: 'Email', key: 'userEmail', render: d => <span style={{ fontSize: '.78rem', color: '#1788FF', fontWeight: 600 }}>{d.userEmail || '—'}</span> },
    { label: 'Nom', key: 'nom', render: d => <strong>{d.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: d => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{d.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Montant', key: 'montant', render: d => <span style={{ fontWeight: 600, color: '#1565c0' }}>{fmt(d.montant)}</span> },
    { label: 'Durée', key: 'duree', render: d => `${d.duree} mois` },
    { label: 'Motif', key: 'motif' },
    { label: 'Statut', key: 'statut', render: d => <StatutSelect statut={d.statut} disabled={loadingId === d.id} onChange={v => changeStatut(d.id, v)} /> },
    { label: 'Commentaire', key: 'commentaire', className: 'minWidth180', render: d => (
      <div style={{ minWidth: 180 }}>
        <CommentCell itemId={d.id} commentaire={d.commentaire} onSave={saveComment} />
      </div>
    )},
    { label: 'Date', key: 'date', render: d => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{d.date ? new Date(d.date).toLocaleDateString('fr-FR') : ''}</span> }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={demandes} 
      emptyIcon="📄" 
      emptyTitle="Aucune demande" 
      emptyText="Aucune demande d'avance sur salaire n'a été soumise." 
      rowClassName={d => d.statut === 'en_attente' ? 'pending' : ''} 
    />
  )
}
