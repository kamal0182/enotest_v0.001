import { Badge, DataTable } from '../../index.js';
import { useState } from 'react';
import CourseDetailsModal from './CourseDetailsModal.jsx';

const API_BASE = 'http://localhost:8000';

export default function TableauCourierCourses({ user, courses, loading }) {
  const [trackingId, setTrackingId] = useState(null);
  const [completingId, setCompletingId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleStartTracking = async courseId => {
    setTrackingId(courseId);
    try {
      const response = await fetch(`${API_BASE}/api/courses/${courseId}/start-delivery/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to start tracking');
      // Refresh courses
      window.location.reload();
    } catch (error) {
      console.error('Error:', error);
      alert('Erreur lors du démarrage du suivi');
    } finally {
      setTrackingId(null);
    }
  };

  const handleCompleteDelivery = async courseId => {
    setCompletingId(courseId);
    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async position => {
          const response = await fetch(`${API_BASE}/api/courses/${courseId}/complete-delivery/`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${user.token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy,
            }),
          });

          if (!response.ok) throw new Error('Failed to complete');
          window.location.reload();
        });
      } else {
        alert('La géolocalisation n\'est pas disponible');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Erreur lors de la finalisation');
    } finally {
      setCompletingId(null);
    }
  };

  const columns = [
    {
      label: 'Nom',
      key: 'name',
      render: c => <strong>{c.name}</strong>,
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
          {c.status === 'assigned' && (
            <button
              onClick={() => handleStartTracking(c.id)}
              disabled={trackingId === c.id}
              style={{
                padding: '0.4rem 0.8rem',
                fontSize: '.75rem',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                opacity: trackingId === c.id ? 0.6 : 1,
              }}
            >
              {trackingId === c.id ? '...' : 'Démarrer'}
            </button>
          )}
          {c.status === 'in_progress' && (
            <button
              onClick={() => handleCompleteDelivery(c.id)}
              disabled={completingId === c.id}
              style={{
                padding: '0.4rem 0.8rem',
                fontSize: '.75rem',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                opacity: completingId === c.id ? 0.6 : 1,
              }}
            >
              {completingId === c.id ? '...' : 'Terminer'}
            </button>
          )}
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
        emptyTitle="Aucune course assignée"
        emptyText="Vous n\'avez pas de course assignée pour le moment."
        rowClassName={c => (c.status === 'in_progress' ? 'pending' : '')}
      />
      {selectedCourse && (
        <CourseDetailsModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </>
  );
}
