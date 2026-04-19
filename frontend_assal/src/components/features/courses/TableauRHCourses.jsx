import { Badge, DataTable } from '../../index.js';
import { useState } from 'react';
import CourseDetailsModal from './CourseDetailsModal.jsx';

export default function TableauRHCourses({ courses, loading, viewMode = 'rh' }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const columns = [
    {
      label: 'Nom',
      key: 'name',
      render: c => <strong>{c.name}</strong>,
    },
    {
      label: 'Description',
      key: 'description',
      render: c => c.description || '—',
    },
    {
      label: 'Route',
      key: 'route',
      render: c => (
        <span style={{ fontSize: '.85rem' }}>
          {c.start_address} → {c.destination_address}
        </span>
      ),
    },
    {
      label: 'Priorité',
      key: 'Priority',
      render: c => {
        const badgeMap = {
          low: 'en_attente',
          medium: 'valide',
          high: 'rejete',
        };
        return <Badge statut={badgeMap[c.Priority] || 'en_attente'} label={c.Priority} />;
      },
    },
    {
      label: 'Type',
      key: 'race_type_id',
      render: c => (
        <span style={{ fontSize: '.85rem' }}>{c.race_type_id || '—'}</span>
      ),
    },
    {
      label: 'Contact',
      key: 'contact_name',
      render: c => (
        <div style={{ fontSize: '.85rem' }}>
          <strong>{c.contact_name}</strong>
          <div style={{ color: '#6c757d', fontSize: '.8rem' }}>
            {c.contact_phone_number}
          </div>
        </div>
      ),
    },
    {
      label: 'Courrier',
      key: 'courier_name',
      render: c => (
        <span style={{ color: c.courier_name ? '#000' : '#bdc3c7' }}>
          {c.courier_name || 'Non assigné'}
        </span>
      ),
    },
    {
      label: 'Demandeur',
      key: 'creator_name',
      render: c => <span style={{ fontSize: '.85rem' }}>{c.creator_name || '—'}</span>,
    },
    {
      label: 'Statut',
      key: 'status',
      render: c => {
        const statusMap = {
          not_assigned: 'en_attente',
          assigned: 'valide',
          in_progress: 'valide',
          completed: 'valide',
        };
        return (
          <Badge statut={statusMap[c.status] || 'en_attente'} label={c.status} />
        );
      },
    },
    {
      label: 'Date',
      key: 'created_at',
      render: c => (
        <span style={{ color: '#6c757d', fontSize: '.82rem' }}>
          {c.created_at ? new Date(c.created_at).toLocaleDateString('fr-FR') : '—'}
        </span>
      ),
    },
    {
      label: 'Actions',
      key: 'actions',
      render: c => (
        <button
          onClick={() => setSelectedCourse(c)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.4rem 0.8rem',
            fontSize: '0.8rem',
            border: '1px solid #e0e0e0',
            borderRadius: '6px',
            background: 'white',
            cursor: 'pointer',
            transition: 'all 0.2s',
            color: '#2C3E50',
          }}
          onMouseEnter={e => {
            e.target.style.borderColor = '#1788FF';
            e.target.style.background = '#f2f8ff';
            e.target.style.color = '#1788FF';
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = '#e0e0e0';
            e.target.style.background = 'white';
            e.target.style.color = '#2C3E50';
          }}
        >
          👁️ Détails
        </button>
      ),
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#6c757d' }}>
        Chargement des courses...
      </div>
    );
  }

  const emptyText =
    viewMode === 'park_auto'
      ? 'Aucune course assignée pour le moment.'
      : 'Il n\'y a pas de course à afficher.';

  return (
    <>
      <DataTable
        columns={columns}
        data={courses}
        emptyIcon="📦"
        emptyTitle="Aucune course"
        emptyText={emptyText}
        rowClassName={c => (c.status === 'not_assigned' ? 'pending' : '')}
      />
      {selectedCourse && (
        <CourseDetailsModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </>
  );
}
