import { StatutSelect, CommentCell, Badge, DataTable } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

export default function TableauRHPret({ user, prets, onRefresh }) {
  const { loadingId, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/prets', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut_rh')
  const saveComment = makeCommentSaver('commentaire_rh')

  const columns = [
    { label: 'Email', key: 'userEmail', render: p => <span style={{ fontSize: '.78rem', color: '#1788FF', fontWeight: 600 }}>{p.userEmail || '—'}</span> },
    { label: 'Nom', key: 'nom', render: p => <strong>{p.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: p => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{p.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Fonction', key: 'fonction' },
    { label: 'Montant', key: 'montant', render: p => <span style={{ fontWeight: 600, color: '#1565c0' }}>{p.montant} DH</span> },
    { label: 'Durée', key: 'duree', render: p => `${p.duree} mois` },
    { label: 'Motif', key: 'motif', render: p => p.motif || <span style={{ color: '#bbb' }}>—</span> },
    { label: 'Statut Manager', key: 'statut_manager', render: p => <Badge statut={p.statut_manager} /> },
    { label: 'Commentaire Manager', key: 'commentaire_manager', render: p => p.commentaire_manager ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{p.commentaire_manager}</span> : <span style={{ color: '#bbb', fontSize: '.83rem' }}>—</span> },
    { label: 'Statut RH', key: 'statut_rh', render: p => {
      const rhDisabled = p.statut_manager !== 'valide'
      return p.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (
        <StatutSelect statut={p.statut_rh} disabled={rhDisabled || loadingId === p.id} onChange={v => changeStatut(p.id, v)} />
      )
    }},
    { label: 'Commentaire RH', key: 'commentaire_rh', render: p => {
      const rhDisabled = p.statut_manager !== 'valide'
      return p.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (
        <div style={{ minWidth: 180 }}>
          <CommentCell itemId={p.id} commentaire={p.commentaire_rh} onSave={saveComment} disabled={rhDisabled} />
        </div>
      )
    }},
    { label: 'Date Demande', key: 'date', render: p => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{p.date ? new Date(p.date).toLocaleDateString('fr-FR') : '—'}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={prets}
      emptyIcon="💰"
      emptyTitle="Aucune demande"
      emptyText="Aucune demande de prêt à traiter."
      rowClassName={p => p.statut_rh === 'en_attente' ? 'pending' : ''}
    />
  )
}
