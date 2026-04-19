import { Badge, DataTable } from '../../index.js';
import { useState } from 'react';
import CourseDetailsModal from './CourseDetailsModal.jsx';

const API_BASE = 'http://localhost:8000';

export default function TableauManagerCourses({ user, courses, onRefresh, loading }) {
  const [assigningId, setAssigningId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleAssign = async (courseId) => {
    setAssigningId(courseId);
    try {
      const response = await fetch(`${API_BASE}/api/courses/${courseId}/assign/`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to assign');
      onRefresh();
    } catch (error) {
      console.error('Error:', error);
      alert('Erreur lors de l\'assignation');
    } finally {
      setAssigningId(null);
    }
  };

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
      label: 'Actions',
      key: 'actions',
      render: c => (
        <div style={{ display: 'flex', gap: '0.4rem' }}>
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
          <button
            onClick={() => handleAssign(c.id)}
            disabled={assigningId === c.id || c.status !== 'not_assigned'}
            style={{
              padding: '0.4rem 0.8rem',
              fontSize: '.85rem',
              backgroundColor: c.status !== 'not_assigned' ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: c.status !== 'not_assigned' ? 'not-allowed' : 'pointer',
              opacity: assigningId === c.id ? 0.6 : 1,
            }}
          >
            {assigningId === c.id ? 'Assignation...' : 'Assigner'}
          </button>
        </div>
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

  return (
    <>
      <DataTable
        columns={columns}
        data={courses}
        emptyIcon="📦"
        emptyTitle="Aucune demande à valider"
        emptyText="Toutes les demandes de course ont été traitées."
        rowClassName={c => (c.status === 'not_assigned' ? 'pending' : '')}
      />
      {selectedCourse && (
        <CourseDetailsModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </>
  );
}
