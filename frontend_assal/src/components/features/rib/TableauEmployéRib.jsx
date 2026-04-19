import { Badge, DataTable, PdfLink } from '../../index.js'

export default function TableauEmployéRib({ demandes, user }) {
  const columns = [
    { label: 'Nom', key: 'nom', render: d => <strong>{d.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule', render: d => <span style={{ fontSize: '.8rem', color: '#6c757d' }}>{d.matricule}</span> },
    { label: 'Site de rattachement', key: 'site' },
    { label: 'Banque', key: 'nom_banque' },
    { label: 'IBAN', key: 'nouvel_iban' },
    { label: 'BIC', key: 'code_bic' },
    { label: 'Motif', key: 'motif' },
    { label: 'Attestation RIB', key: 'attestation_rib', render: d => <PdfLink url={d.attestation_rib} token={user?.token} /> },
    { label: 'Main levée', key: 'main_levee', render: d => <PdfLink url={d.main_levee} token={user?.token} /> },
    { label: 'Statut', key: 'statut', render: d => <Badge statut={d.statut} /> },
    { label: 'Commentaire RH', key: 'commentaire', render: d => d.commentaire ? <span style={{ fontStyle: 'italic', fontSize: '.85rem' }}>{d.commentaire}</span> : <span style={{ color: '#bdc3c7', fontSize: '.83rem' }}>—</span> },
    { label: 'Date', key: 'date', render: d => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{d.date ? new Date(d.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={demandes}
      emptyIcon="💳"
      emptyTitle="Aucune demande"
      emptyText="Cliquez sur « Nouvelle demande » pour soumettre votre première demande."
      rowClassName={d => d.statut === 'en_attente' ? 'pending' : ''}
    />
  )
}
