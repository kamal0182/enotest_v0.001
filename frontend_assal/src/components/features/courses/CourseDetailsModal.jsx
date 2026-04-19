export default function CourseDetailsModal({ course, onClose }) {
  return (
    <div className="overlay open">
      <div className="modal" style={{ maxWidth: '700px' }}>
        <div className="modal-hdr">
          <h2>📦 Détails de la Course</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Basic Info */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Nom
              </label>
              <div style={{ fontSize: '.95rem', fontWeight: 600, marginTop: '.3rem' }}>
                {course.name}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Statut
              </label>
              <div style={{ fontSize: '.95rem', marginTop: '.3rem' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '.3rem .75rem',
                  borderRadius: '20px',
                  fontSize: '.75rem',
                  fontWeight: 600,
                  background: course.status === 'not_assigned' ? '#fff3cd' : course.status === 'completed' ? '#d4edda' : '#f8d7da',
                  color: course.status === 'not_assigned' ? '#b7770d' : course.status === 'completed' ? '#1e8449' : '#c0392b'
                }}>
                  {course.status}
                </span>
              </div>
            </div>

            {/* Description */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Description
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.description || '—'}
              </div>
            </div>

            {/* Addresses */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Adresse de Départ
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.start_address}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Adresse de Destination
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.destination_address}
              </div>
            </div>

            {/* Priority & Type */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Priorité
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.Priority}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Type
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.race_type_id}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Nom du Contact
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.contact_name}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Téléphone
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.contact_phone_number}
              </div>
            </div>

            {/* Dimensions & Weight */}
            {course.dimensions && (
              <div>
                <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  Dimensions
                </label>
                <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                  {course.dimensions}
                </div>
              </div>
            )}

            {course.Estimated_weight && (
              <div>
                <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  Poids (kg)
                </label>
                <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50', fontWeight: 700 }}>
                  {course.Estimated_weight}
                </div>
              </div>
            )}

            {/* Creator Info */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Créé par
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.creator_first_name} {course.creator_last_name}
              </div>
            </div>

            {course.department_name && (
              <div>
                <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  Département
                </label>
                <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                  {course.department_name}
                </div>
              </div>
            )}

            {/* Courier */}
            {course.courier_name && (
              <div>
                <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  Courrier Assigné
                </label>
                <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                  {course.courier_name}
                </div>
              </div>
            )}

            {/* Date */}
            <div>
              <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                Date Créée
              </label>
              <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                {course.created_at ? new Date(course.created_at).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                }) : '—'}
              </div>
            </div>

            {/* GPS Info */}
            {course.delivery_latitude && (
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '.8rem', color: '#95a5a6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  Position GPS Livrée
                </label>
                <div style={{ fontSize: '.9rem', marginTop: '.3rem', color: '#2C3E50' }}>
                  {course.delivery_latitude.toFixed(6)}, {course.delivery_longitude.toFixed(6)}
                  {course.delivery_accuracy && <span> (Précision: ±{course.delivery_accuracy.toFixed(0)}m)</span>}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button
            onClick={onClose}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '.85rem',
              fontFamily: 'inherit',
              background: '#f8f9fa',
              color: '#2C3E50',
              border: '1px solid #e0e0e0',
              transition: 'all .2s'
            }}
            onMouseEnter={e => {
              e.target.style.background = '#e9ecef';
            }}
            onMouseLeave={e => {
              e.target.style.background = '#f8f9fa';
            }}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
