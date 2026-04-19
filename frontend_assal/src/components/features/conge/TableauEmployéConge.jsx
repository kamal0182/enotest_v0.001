import { Badge, DataTable } from '../../index.js'

export default function TableauEmployéConge({ conges }) {
  const columns = [
    { label: 'Nom', key: 'nom', render: c => <strong>{c.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: c => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{c.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Type', key: 'type_absence' },
    { label: 'Début', key: 'date_debut', render: c => <span style={{ fontSize: '.82rem' }}>{c.date_debut ? new Date(c.date_debut).toLocaleDateString('fr-FR') : '—'}</span> },
    { label: 'Fin', key: 'date_fin', render: c => <span style={{ fontSize: '.82rem' }}>{c.date_fin ? new Date(c.date_fin).toLocaleDateString('fr-FR') : '—'}</span> },
    { label: 'Jours', key: 'nombre_jours', render: c => <span style={{ textAlign: 'center', fontWeight: 700, color: '#1565c0', display: 'block' }}>{c.nombre_jours}</span> },
    { label: 'Motif', key: 'motif' },
    { label: 'Statut Mgr', key: 'statut_manager', render: c => <Badge statut={c.statut_manager} /> },
    { label: 'Comm. Mgr', key: 'commentaire_manager', render: c => c.commentaire_manager ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{c.commentaire_manager}</span> : <span style={{ color: '#bdc3c7', fontSize: '.83rem' }}>—</span> },
    { label: 'Solde Initial', key: 'solde_avant', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.solde_avant ?? '—') },
    { label: 'Solde Accordé', key: 'solde_accorde', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.solde_accorde ?? '—') },
    { label: 'Solde Restant', key: 'solde_apres', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.solde_apres ?? '—') },
    { label: 'Statut RH', key: 'statut_rh', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : <Badge statut={c.statut_rh} /> },
    { label: 'Comm. RH', key: 'commentaire_rh', render: c => c.statut_manager === 'rejete' ? <span style={{ color: '#bbb' }}>—</span> : (c.commentaire_rh ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{c.commentaire_rh}</span> : <span style={{ color: '#bdc3c7', fontSize: '.83rem' }}>—</span>) },
    { label: 'Date', key: 'date', render: c => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{c.date ? new Date(c.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={conges}
      emptyIcon="🌴"
      emptyTitle="Aucune demande"
      emptyText="Cliquez sur « Nouvelle demande » pour soumettre votre première demande de congé."
      rowClassName={c => c.statut_rh === 'en_attente' ? 'pending' : ''}
    />
  )
}
