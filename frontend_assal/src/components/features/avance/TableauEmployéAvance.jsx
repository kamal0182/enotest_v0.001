import { Badge, DataTable } from '../../index.js'

const fmt = v => Number(v).toLocaleString('fr-MA', { minimumFractionDigits: 2 }) + ' DH'

export default function TableauEmployéAvance({ demandes }) {
  const columns = [
    { label: 'Nom', key: 'nom', render: d => <strong>{d.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: d => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{d.matricule}</span> },
    { label: 'Site de rattachement', key: 'site' },
    { label: 'Montant', key: 'montant', render: d => <span style={{ fontWeight: 600, color: '#1565c0' }}>{fmt(d.montant)}</span> },
    { label: 'Durée de remboursement', key: 'duree', render: d => `${d.duree} mois` },
    { label: 'Motif', key: 'motif' },
    { label: 'Statut', key: 'statut', render: d => <Badge statut={d.statut} /> },
    { label: 'Commentaire', key: 'commentaire', render: d => d.commentaire ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{d.commentaire}</span> : <span style={{ color: '#bdc3c7', fontSize: '.83rem' }}>—</span> },
    { label: 'Date', key: 'date', render: d => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{d.date ? new Date(d.date).toLocaleDateString('fr-FR') : ''}</span> }
  ];

  return (
    <DataTable 
      columns={columns} 
      data={demandes} 
      emptyIcon="📄" 
      emptyTitle="Aucune demande" 
      emptyText="Cliquez sur « Nouvelle demande » pour soumettre votre première demande." 
      rowClassName={d => d.statut === 'en_attente' ? 'pending' : ''} 
    />
  )
}
