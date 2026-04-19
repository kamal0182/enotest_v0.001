import { Badge, DataTable } from '../../index.js'

export default function TableauEmployéAttestation({ attestations }) {
  const columns = [
    { label: 'Nom', key: 'nom', render: a => <strong>{a.nom}</strong> },
    { label: 'Prénom', key: 'prenom' },
    { label: 'Matricule', key: 'matricule' },
    { label: 'Site', key: 'site' },
    { label: 'Société', key: 'societe' },
    { label: 'Type', key: 'type_demande' },
    { label: 'Motif', key: 'motif' },
    { label: 'Statut', key: 'statut', render: a => <Badge statut={a.statut} /> },
    { label: 'Commentaire RH', key: 'commentaire', render: a => a.commentaire || <span style={{ color: '#aaa' }}>—</span> },
    { label: 'Date', key: 'date', render: a => <span style={{ color: '#6c757d', fontSize: '.82rem' }}>{a.date ? new Date(a.date).toLocaleDateString('fr-FR') : ''}</span> }
  ]

  return (
    <DataTable
      columns={columns}
      data={attestations}
      emptyIcon="📄"
      emptyTitle="Aucune demande"
      emptyText="Cliquez sur « Nouvelle demande » pour soumettre votre première demande d'attestation."
    />
  )
}
