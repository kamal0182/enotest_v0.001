import { StatutSelect, CommentCell, Badge, DataTable } from '../../index.js'
import { useApiPatch } from '../../../hooks/useApiPatch.js'

export default function TableauManagerConges({ user, conges, onRefresh }) {
  const { loadingId, makeStatutChanger, makeCommentSaver } =
    useApiPatch('/api/conges', user.token, onRefresh)

  const changeStatut = makeStatutChanger('statut_manager')
  const saveComment  = makeCommentSaver('commentaire_manager')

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
    { label: 'Motif', key: 'motif' },
    { label: 'Statut Manager', key: 'statut_manager', render: c => (
      <StatutSelect
        statut={c.statut_manager}
        disabled={loadingId === c.id}
        onChange={v => changeStatut(c.id, v)}
      />
    )},
    { label: 'Commentaire Manager', key: 'commentaire_manager', className: 'minWidth180', render: c => (
      <div style={{ minWidth: 180 }}>
        <CommentCell itemId={c.id} commentaire={c.commentaire_manager} onSave={saveComment} />
      </div>
    )},
    { label: 'Solde Avant', key: 'solde_avant', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.solde_avant ?? '—') },
    { label: 'Solde Accordé', key: 'solde_accorde', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <span style={{ color: '#e65100', fontWeight: 600 }}>{c.solde_accorde ?? '—'}</span> },
    { label: 'Solde Après', key: 'solde_apres', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <span style={{ color: '#2e7d32', fontWeight: 600 }}>{c.solde_apres ?? '—'}</span> },
    { label: 'Statut RH', key: 'statut_rh', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <Badge statut={c.statut_rh} /> },
    { label: 'Commentaire RH', key: 'commentaire_rh', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.commentaire_rh ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{c.commentaire_rh}</span> : <span style={{ color: '#bdc3c7', fontSize: '.83rem' }}>—</span>) },
    { label: 'Date', key: 'date', render: c => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{c.date ? new Date(c.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={conges}
      emptyIcon="🌴"
      emptyTitle="Aucune demande"
      emptyText="Aucune demande de congé à valider."
      rowClassName={c => c.statut_manager === 'en_attente' ? 'pending' : ''}
    />
  )
}
