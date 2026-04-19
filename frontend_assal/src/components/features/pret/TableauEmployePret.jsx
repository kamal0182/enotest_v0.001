import { Badge, DataTable } from '../../index.js'

export default function TableauEmployePret({ prets }) {
  const columns = [
    { label: 'Nom', key: 'nom', render: p => <strong>{p.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: p => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{p.matricule}</span> },
    { label: 'Site', key: 'site' },
    { label: 'Fonction', key: 'fonction' },
    { label: 'Montant', key: 'montant', render: p => <span style={{ fontWeight: 600, color: '#1565c0' }}>{p.montant} DH</span> },
    { label: 'Durée', key: 'duree', render: p => `${p.duree} mois` },
    { label: 'Motif', key: 'motif', render: p => p.motif || <span style={{ color: '#bbb' }}>—</span> },
    { label: 'Statut Mgr', key: 'statut_manager', render: p => <Badge statut={p.statut_manager} /> },
    { label: 'Comm. Mgr', key: 'commentaire_manager', render: p => p.commentaire_manager ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{p.commentaire_manager}</span> : <span style={{ color: '#bbb', fontSize: '.83rem' }}>—</span> },
    { label: 'Statut RH', key: 'statut_rh', render: p => <Badge statut={p.statut_rh} /> },
    { label: 'Comm. RH', key: 'commentaire_rh', render: p => p.commentaire_rh ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{p.commentaire_rh}</span> : <span style={{ color: '#bbb', fontSize: '.83rem' }}>—</span> },
    { label: 'Date Demande', key: 'date', render: p => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{p.date ? new Date(p.date).toLocaleDateString('fr-FR') : '—'}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={prets}
      emptyIcon="💰"
      emptyTitle="Aucune demande de prêt"
      emptyText="Cliquez sur « Nouvelle demande » pour soumettre un dossier."
      rowClassName={p => p.statut_rh === 'en_attente' ? 'pending' : ''}
    />
  )
}
