import { useState } from 'react';
import { ModalForm, FormGroup, FormRow } from '../../index.js';

const API_BASE = 'http://localhost:8000';

export default function DemandeCoursesForm({ user, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    creator_first_name: user?.first_name || '',
    creator_last_name: user?.last_name || '',
    name: '',
    description: '',
    start_address: '',
    destination_address: '',
    Priority: 'medium',
    dimensions: '',
    race_type_id: 'material',
    contact_name: '',
    contact_phone_number: '',
    Estimated_weight: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});

  const validateForm = () => {
    const errors = {};

    if (!formData.name?.trim()) errors.name = 'Le nom est requis';
    if (!formData.start_address?.trim()) errors.start_address = 'L\'adresse de départ est requise';
    if (!formData.destination_address?.trim()) errors.destination_address = 'L\'adresse de destination est requise';
    if (!formData.contact_name?.trim()) errors.contact_name = 'Le nom du contact est requis';
    if (!formData.contact_phone_number?.trim()) {
      errors.contact_phone_number = 'Le numéro de contact est requis';
    } else if (!/^[\d\s\+\-\(\)]+$/.test(formData.contact_phone_number)) {
      errors.contact_phone_number = 'Format de numéro invalide';
    }

    if (formData.Estimated_weight && isNaN(parseFloat(formData.Estimated_weight))) {
      errors.Estimated_weight = 'Le poids doit être un nombre';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!validateForm()) {
      setError('Veuillez corriger les erreurs du formulaire');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        start_address: formData.start_address,
        destination_address: formData.destination_address,
        Priority: formData.Priority,
        race_type_id: formData.race_type_id,
        dimensions: formData.dimensions || undefined,
        contact_name: formData.contact_name,
        contact_phone_number: formData.contact_phone_number,
        Estimated_weight: formData.Estimated_weight ? parseFloat(formData.Estimated_weight) : null,
      };

      console.log('[COURSE CREATE] Submitting form data:', payload);
      console.log('[COURSE CREATE] User token available:', !!user.token);

      const response = await fetch(`${API_BASE}/api/courses/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      console.log('[COURSE CREATE] Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('[COURSE CREATE] Error response:', errorData);
        const errorMsg = errorData.detail || errorData.message || 'Erreur lors de la création de la course';
        throw new Error(errorMsg);
      }

      const createdCourse = await response.json();
      console.log('[COURSE CREATE] Course created successfully:', createdCourse);

      onSuccess?.();
      onClose?.();
    } catch (err) {
      console.error('[COURSE CREATE] Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalForm
      title="Nouvelle Demande de Course"
      onClose={onClose}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    >
      <FormRow>
        <FormGroup label="Prénom">
          <input
            type="text"
            name="creator_first_name"
            value={formData.creator_first_name}
            onChange={handleChange}
            className="fm-control"
            placeholder="Votre prénom"
            readOnly
            style={{ backgroundColor: '#f8f9fa', color: '#6c757d' }}
          />
        </FormGroup>

        <FormGroup label="Nom">
          <input
            type="text"
            name="creator_last_name"
            value={formData.creator_last_name}
            onChange={handleChange}
            className="fm-control"
            placeholder="Votre nom"
            readOnly
            style={{ backgroundColor: '#f8f9fa', color: '#6c757d' }}
          />
        </FormGroup>
      </FormRow>

      <FormGroup label="Département">
        <input
          type="text"
          value={user?.departmentName || 'Non assigné'}
          className="fm-control"
          placeholder="Département"
          readOnly
        />
      </FormGroup>

      <FormGroup label="Nom de la Course" required>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ex: Livraison client ABC"
          className={`fm-control ${fieldErrors.name ? 'fm-error' : ''}`}
          required
        />
        {fieldErrors.name && <span className="error-text">{fieldErrors.name}</span>}
      </FormGroup>

      <FormGroup label="Description">
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Détails supplémentaires..."
          className="fm-control"
          rows="3"
        />
      </FormGroup>

      <FormRow>
        <FormGroup label="Adresse de Départ" required>
          <input
            type="text"
            name="start_address"
            value={formData.start_address}
            onChange={handleChange}
            placeholder="Ex: Casablanca, Boulevard Muhammad V"
            className={`fm-control ${fieldErrors.start_address ? 'fm-error' : ''}`}
            required
          />
          {fieldErrors.start_address && <span className="error-text">{fieldErrors.start_address}</span>}
        </FormGroup>

        <FormGroup label="Adresse de Destination" required>
          <input
            type="text"
            name="destination_address"
            value={formData.destination_address}
            onChange={handleChange}
            placeholder="Ex: Rabat, Avenue Hassan II"
            className={`fm-control ${fieldErrors.destination_address ? 'fm-error' : ''}`}
            required
          />
          {fieldErrors.destination_address && <span className="error-text">{fieldErrors.destination_address}</span>}
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup label="Priorité">
          <select
            name="Priority"
            value={formData.Priority}
            onChange={handleChange}
            className="fm-control"
          >
            <option value="low">Basse</option>
            <option value="medium">Moyenne</option>
            <option value="high">Haute</option>
          </select>
        </FormGroup>

        <FormGroup label="Type de Course">
          <select
            name="race_type_id"
            value={formData.race_type_id}
            onChange={handleChange}
            className="fm-control"
          >
            <option value="material">Matériel</option>
            <option value="administrative">Administratif</option>
          </select>
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup label="Dimensions">
          <input
            type="text"
            name="dimensions"
            value={formData.dimensions}
            onChange={handleChange}
            placeholder="Ex: 10x20x30"
            className="fm-control"
          />
        </FormGroup>

        <FormGroup label="Poids Estimé (kg)">
          <input
            type="number"
            name="Estimated_weight"
            value={formData.Estimated_weight}
            onChange={handleChange}
            placeholder="Ex: 5.5"
            step="0.1"
            min="0"
            className={`fm-control ${fieldErrors.Estimated_weight ? 'fm-error' : ''}`}
          />
          {fieldErrors.Estimated_weight && <span className="error-text">{fieldErrors.Estimated_weight}</span>}
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup label="Nom du Contact" required>
          <input
            type="text"
            name="contact_name"
            value={formData.contact_name}
            onChange={handleChange}
            placeholder="Ex: Mohamed Alaoui"
            className={`fm-control ${fieldErrors.contact_name ? 'fm-error' : ''}`}
            required
          />
          {fieldErrors.contact_name && <span className="error-text">{fieldErrors.contact_name}</span>}
        </FormGroup>

        <FormGroup label="Téléphone du Contact" required>
          <input
            type="tel"
            name="contact_phone_number"
            value={formData.contact_phone_number}
            onChange={handleChange}
            placeholder="Ex: +212612345678"
            className={`fm-control ${fieldErrors.contact_phone_number ? 'fm-error' : ''}`}
            required
          />
          {fieldErrors.contact_phone_number && <span className="error-text">{fieldErrors.contact_phone_number}</span>}
        </FormGroup>
      </FormRow>

      <style>{`
        .fm-error {
          border-color: #e74c3c !important;
          background-color: #fdeaea !important;
        }
        .error-text {
          display: block;
          color: #e74c3c;
          font-size: 0.8rem;
          margin-top: 0.3rem;
        }
      `}</style>
    </ModalForm>
  );
}
