import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:8000';

export default function CourierDashboard({ user, courses: initialCourses, onRefresh }) {
  const [activeTab, setActiveTab] = useState('my-courses');
  const [activeCourse, setActiveCourse] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [completedCourseRef, setCompletedCourseRef] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState(initialCourses);
  const [isTracking, setIsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [statsCollapsed, setStatsCollapsed] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [locationHistory, setLocationHistory] = useState([]);

  // Separate courses by status
  const myCourses = courses.filter(c => c.status === 'assigned' || c.status === 'in_progress');
  const availableCourses = courses.filter(c => c.status === 'not_assigned');
  const completedCourses = courses.filter(c => c.status === 'completed');

  const displayedCourses =
    activeTab === 'my-courses' ? myCourses :
    activeTab === 'available' ? availableCourses :
    completedCourses;

  const handleStartTracking = () => {
    if (!activeCourse) {
      setErrorMessage('Please select a course first');
      return;
    }
    setIsTracking(true);
    setErrorMessage('');

    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        position => {
          setCurrentLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: Date.now()
          });
        },
        error => {
          setErrorMessage('Unable to get location. Please enable GPS.');
          setIsTracking(false);
        }
      );
    } else {
      setErrorMessage('Geolocation not supported');
      setIsTracking(false);
    }
  };

  const handleCompleteDelivery = async () => {
    if (!activeCourse) {
      setErrorMessage('No course selected');
      return;
    }
    if (!currentLocation) {
      setErrorMessage('Location required to complete delivery');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/courses/${activeCourse.id}/complete-delivery/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          accuracy: currentLocation.accuracy,
        }),
      });

      if (!response.ok) throw new Error('Failed to complete delivery');

      setCompletedCourseRef(`${activeCourse.name.slice(0, 6).toUpperCase()}`);
      setShowSuccess(true);
      setIsTracking(false);
      setActiveCourse(null);
      setCurrentLocation(null);
      setErrorMessage('');
      setLocationHistory([]);

      // Refresh courses list
      onRefresh?.();
    } catch (error) {
      setErrorMessage('Error completing delivery');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const stats = {
    total: myCourses.length,
    delivered: completedCourses.length,
    distance: '45.50 km',
    duration: '1h 15m'
  };

  return (
    <div style={{ background: '#F5F7FA', minHeight: '100vh' }}>
      {/* Success Overlay */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            textAlign: 'center',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#2C3E50',
              marginBottom: '0.5rem'
            }}>
              Livraison Confirmée!
            </h2>
            <p style={{
              color: '#95a5a6',
              marginBottom: '1.5rem',
              fontSize: '0.95rem'
            }}>
              {completedCourseRef} a été livré avec succès.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              style={{
                background: '#27ae60',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '0.95rem',
                transition: 'all 0.2s',
                fontFamily: 'inherit'
              }}
              onMouseEnter={e => e.target.style.background = '#1e8449'}
              onMouseLeave={e => e.target.style.background = '#27ae60'}
            >
              Continuer
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,.08)',
        borderBottom: '1px solid #ecf0f1',
        padding: '2rem 1.5rem',
        marginBottom: '1.5rem'
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#2C3E50',
          marginBottom: '0.5rem'
        }}>
          📦 Tableau de Bord Courrier
        </h1>
        <p style={{
          fontSize: '0.9rem',
          color: '#95a5a6'
        }}>
          Gérez vos livraisons et suivez vos trajets en temps réel
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #ecf0f1',
        boxShadow: '0 2px 8px rgba(0,0,0,.08)',
        marginBottom: '1.5rem',
        padding: '0.5rem 1.5rem'
      }}>
        <div style={{ display: 'flex', gap: '3rem' }}>
          {[
            { id: 'my-courses', label: '📦 Mes Courses', count: myCourses.length },
            { id: 'available', label: '📋 Disponibles', count: availableCourses.length },
            { id: 'history', label: '✅ Livrées', count: completedCourses.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.75rem 0',
                border: 'none',
                background: 'none',
                fontSize: '0.95rem',
                fontWeight: activeTab === tab.id ? '600' : '400',
                color: activeTab === tab.id ? '#1788FF' : '#95a5a6',
                cursor: 'pointer',
                borderBottom: activeTab === tab.id ? '3px solid #1788FF' : 'none',
                transition: 'all 0.2s',
                fontFamily: 'inherit'
              }}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
        marginLeft: '1.5rem',
        marginRight: '1.5rem',
        boxShadow: '0 2px 8px rgba(0,0,0,.08)'
      }}>
        <button
          onClick={() => setStatsCollapsed(!statsCollapsed)}
          style={{
            background: 'none',
            border: 'none',
            width: '100%',
            textAlign: 'left',
            fontSize: '0.95rem',
            fontWeight: '600',
            color: '#2C3E50',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 0,
            fontFamily: 'inherit'
          }}
        >
          📊 Statistiques Résumées
          <span style={{ transform: statsCollapsed ? 'rotate(0)' : 'rotate(180deg)', transition: 'transform 0.3s' }}>
            ▼
          </span>
        </button>

        {!statsCollapsed && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #edf5ff 0%, #dcecff 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(23,136,255,.15)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#95a5a6', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Courses Assignées
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1788FF' }}>
                {stats.total}
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f0fff4 0%, #d4edda 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(39,174,96,.15)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#95a5a6', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Livrées
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#27ae60' }}>
                {stats.delivered}
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #fff7e8 0%, #fff0cf 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(243,156,18,.15)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#95a5a6', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Distance Totale
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#f39c12' }}>
                {stats.distance}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#f39c12', marginTop: '0.5rem' }}>
                Casablanca → Rabat
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #fff7e8 0%, #ffe5b4 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(243,156,18,.15)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#95a5a6', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Durée Estimée
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#f39c12' }}>
                {stats.duration}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#95a5a6', marginTop: '0.5rem' }}>
                ~55 km/h
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        marginLeft: '1.5rem',
        marginRight: '1.5rem',
        paddingBottom: '2rem'
      }}>
        {/* Active Tracking Section */}
        {activeCourse && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,.08)',
            borderLeft: '4px solid #1788FF'
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: '600', color: '#2C3E50', marginBottom: '0.5rem' }}>
                🚚 Suivi Actif de la Livraison
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#95a5a6' }}>
                {activeCourse.destination_address} • {activeCourse.contact_name} ({activeCourse.contact_phone_number})
              </p>
            </div>

            {currentLocation && (
              <div style={{
                fontSize: '0.85rem',
                color: '#6c757d',
                padding: '0.75rem',
                background: '#f8f9fa',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                📍 {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)} (±{currentLocation.accuracy.toFixed(0)}m)
              </div>
            )}

            {errorMessage && (
              <div style={{
                fontSize: '0.85rem',
                color: '#e74c3c',
                padding: '0.75rem',
                background: '#fff0f0',
                borderRadius: '8px',
                marginBottom: '1rem',
                borderLeft: '3px solid #e74c3c'
              }}>
                {errorMessage}
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {!isTracking ? (
                <button
                  onClick={handleStartTracking}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit'
                  }}
                  onMouseEnter={e => e.target.style.background = '#1e8449'}
                  onMouseLeave={e => e.target.style.background = '#27ae60'}
                >
                  ▶ Démarrer le Suivi GPS
                </button>
              ) : (
                <>
                  <button
                    onClick={handleCompleteDelivery}
                    disabled={isLoading}
                    style={{
                      padding: '0.75rem 1.5rem',
                      background: isLoading ? '#ccc' : '#1788FF',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                      opacity: isLoading ? 0.6 : 1,
                      fontFamily: 'inherit'
                    }}
                    onMouseEnter={e => !isLoading && (e.target.style.background = '#0d6edb')}
                    onMouseLeave={e => !isLoading && (e.target.style.background = '#1788FF')}
                  >
                    {isLoading ? '⏳ Traitement...' : '✓ Terminer la Livraison'}
                  </button>
                  <div style={{
                    padding: '0.75rem 1.5rem',
                    background: '#d4edda',
                    color: '#1e8449',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    ✓ Suivi Actif • {locationHistory.length} points
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Courses Grid */}
        {displayedCourses.length === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '3rem 2rem',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,.08)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#2C3E50', marginBottom: '0.5rem' }}>
              {activeTab === 'my-courses' && 'Aucune course assignée'}
              {activeTab === 'available' && 'Aucune course disponible'}
              {activeTab === 'history' && 'Aucune course livrée'}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#95a5a6' }}>
              {activeTab === 'my-courses' && 'Vous n\'avez pas de courses assignées pour le moment.'}
              {activeTab === 'available' && 'Aucune nouvelle course n\'est disponible.'}
              {activeTab === 'history' && 'Vous n\'avez pas encore livré de courses.'}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {displayedCourses.map(course => (
              <div
                key={course.id}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,.08)',
                  cursor: activeTab === 'my-courses' ? 'pointer' : 'default',
                  borderLeft: activeCourse?.id === course.id ? '4px solid #1788FF' : '4px solid transparent',
                  transition: 'all 0.2s',
                  background: activeCourse?.id === course.id ? '#f2f8ff' : 'white'
                }}
                onClick={() => activeTab === 'my-courses' && setActiveCourse(course)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', fontSize: '1.05rem', color: '#2C3E50', marginBottom: '0.3rem' }}>
                      {course.name}
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#95a5a6', marginBottom: '0.5rem' }}>
                      {course.start_address} → {course.destination_address}
                    </p>
                  </div>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    background: course.status === 'completed' ? '#d4edda' : '#fff3cd',
                    color: course.status === 'completed' ? '#1e8449' : '#b7770d'
                  }}>
                    {course.status === 'completed' && '✓ Livrée'}
                    {course.status === 'assigned' && '📍 Assignée'}
                    {course.status === 'in_progress' && '🚚 En cours'}
                    {course.status === 'not_assigned' && '⏳ En attente'}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #ecf0f1'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#95a5a6', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Contact
                    </div>
                    <div style={{ fontWeight: '600', color: '#2C3E50' }}>
                      {course.contact_name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>
                      {course.contact_phone_number}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#95a5a6', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Description
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                      {course.description || 'N/A'}
                    </div>
                  </div>

                  {course.Estimated_weight && (
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#95a5a6', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        Poids
                      </div>
                      <div style={{ fontWeight: '600', color: '#1788FF' }}>
                        {course.Estimated_weight} kg
                      </div>
                    </div>
                  )}
                </div>

                {activeTab === 'my-courses' && (
                  <button
                    onClick={() => setActiveCourse(course)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      marginTop: '1rem',
                      background: activeCourse?.id === course.id ? '#1788FF' : '#f8f9fa',
                      color: activeCourse?.id === course.id ? 'white' : '#2C3E50',
                      border: activeCourse?.id === course.id ? 'none' : '1px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'inherit'
                    }}
                    onMouseEnter={e => {
                      if (activeCourse?.id !== course.id) {
                        e.target.style.background = '#e9ecef';
                      }
                    }}
                    onMouseLeave={e => {
                      if (activeCourse?.id !== course.id) {
                        e.target.style.background = '#f8f9fa';
                      }
                    }}
                  >
                    {activeCourse?.id === course.id ? '✓ Sélectionnée' : 'Sélectionner pour Suivi'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
