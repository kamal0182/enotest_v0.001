import { PageHeader, KpiGrid, TableCard } from '../index.js'

/**
 * Template pour les pages de demandes (Congés, Avances, etc.)
 */
export default function RequestPageTemplate({
  title,
  breadcrumb,
  kpiData,     // { total, pending, validated, rejected } - null pour masquer
  tableTitle,
  tableIcon = '📋',
  actions,     // Généralement le bouton 'Nouvelle demande'
  children,    // Tableau (DataTable) passé en enfant,
  modal        // Composant de modale affiché si besoin
}) {
  return (
    <>
      {/* ── Titre de page ── */}
      <PageHeader title={title} breadcrumb={breadcrumb} />

      {/* ── KPI ── */}
      {kpiData && (
        <KpiGrid
          total={kpiData.total}
          pending={kpiData.pending}
          validated={kpiData.validated}
          rejected={kpiData.rejected}
        />
      )}

      {/* ── Tableau ── */}
      <TableCard
        icon={tableIcon}
        title={tableTitle}
        actions={actions}
      >
        {children}
      </TableCard>

      {/* ── Modale dynamique ── */}
      {modal}
    </>
  )
}
