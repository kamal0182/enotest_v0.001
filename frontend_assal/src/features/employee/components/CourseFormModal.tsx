import React, { useEffect, useMemo, useState } from 'react';
import { X, Package, MapPin, FileText, Phone, Building2 } from 'lucide-react';
import { CourseValidationErrors, EmployeeCourseInput, EmployeeCourseRecord } from '../types';
import { validateEmployeeCourseForm } from '../validation';
import { AuthSession } from '../../auth/types';
import { AddressSelector } from './AddressSelector';

interface CourseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitCourse: (payload: EmployeeCourseInput) => Promise<void>;
  existingCourse?: EmployeeCourseRecord | null;
  session: AuthSession;
}

const initialFormState: EmployeeCourseInput = {
  name: '',
  description: '',
  start_address: '',
  destination_address: '',
  Priority: 'medium',
  dimensions: '',
  attachment_url: null,
  contact_phone_number: '',
  contact_name: '',
  Estimated_weight: 1,
  race_type_id: 'administrative',
};

const inputClassName =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#1788ff]/20';

const errorClassName = 'mt-1 text-xs font-medium text-rose-600';

const sectionClassName = 'space-y-4 rounded-xl bg-slate-50/50 p-4 border border-slate-200/50';

export const CourseFormModal: React.FC<CourseFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitCourse,
  existingCourse,
  session,
}) => {
  const [form, setForm] = useState<EmployeeCourseInput>(initialFormState);
  const [errors, setErrors] = useState<CourseValidationErrors>({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (existingCourse) {
      setForm({
        name: existingCourse.name,
        description: existingCourse.description,
        start_address: existingCourse.start_address,
        destination_address: existingCourse.destination_address,
        Priority: existingCourse.Priority,
        dimensions: existingCourse.dimensions,
        attachment_url: null,
        contact_phone_number: existingCourse.contact_phone_number,
        contact_name: existingCourse.contact_name,
        Estimated_weight: existingCourse.Estimated_weight,
        race_type_id: existingCourse.race_type_id,
      });
    } else {
      setForm(initialFormState);
    }
    setErrors({});
  }, [isOpen, existingCourse]);

  const attachmentLabel = useMemo(() => {
    if (!form.attachment_url) {
      if (existingCourse?.attachment_name) {
        return `${existingCourse.attachment_name} (current file)`;
      }
      return 'No file selected';
    }
    return form.attachment_url.name;
  }, [form.attachment_url, existingCourse?.attachment_name]);

  if (!isOpen) {
    return null;
  }

  const updateField = <K extends keyof EmployeeCourseInput>(
    field: K,
    value: EmployeeCourseInput[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEmployeeCourseForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await onSubmitCourse(form);
      onClose();
    } catch {
      // Error message is managed by dashboard-level state.
    }
  };

  const handleClose = () => {
    setForm(initialFormState);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-[#1788ff]/5 to-[#feac00]/5 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {existingCourse ? 'Edit Course' : 'Create New Course'}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {existingCourse
                  ? 'Update course details and information'
                  : 'Create and configure a new course'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 px-6 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Type Selection */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Package className="h-4 w-4 text-[#1788ff]" />
              Course Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'administrative', label: 'Administrative', icon: '📋' },
                { value: 'material', label: 'Material / Object', icon: '📦' }
              ].map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => updateField('race_type_id', type.value as EmployeeCourseInput['race_type_id'])}
                  className={`rounded-xl border-2 p-4 text-center transition ${
                    form.race_type_id === type.value
                      ? 'border-[#feac00] bg-[#feac00]/5'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{type.icon}</div>
                  <p className={`font-semibold text-sm ${form.race_type_id === type.value ? 'text-[#1788ff]' : 'text-slate-900'}`}>
                    {type.label}
                  </p>
                </button>
              ))}
            </div>
            {errors.race_type_id && <p className={errorClassName}>{errors.race_type_id}</p>}
          </div>

          {/* User Information */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Building2 className="h-4 w-4 text-[#1788ff]" />
              User Information
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">First Name</span>
                  <input
                    type="text"
                    value={session.firstName || 'N/A'}
                    readOnly
                    disabled
                    className={`${inputClassName} bg-slate-100 text-slate-600 cursor-not-allowed`}
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Last Name</span>
                  <input
                    type="text"
                    value={session.lastName || 'N/A'}
                    readOnly
                    disabled
                    className={`${inputClassName} bg-slate-100 text-slate-600 cursor-not-allowed`}
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Department</span>
                  <input
                    type="text"
                    value={session.departmentName || 'Not assigned'}
                    readOnly
                    disabled
                    className={`${inputClassName} bg-slate-100 text-slate-600 cursor-not-allowed`}
                  />
                  <p className="mt-2 text-xs text-slate-500">Your information is automatically assigned from your profile and cannot be changed.</p>
                </label>
              </div>
            </div>
          </div>

          {/* General Information */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileText className="h-4 w-4 text-[#1788ff]" />
              General Information
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Name *</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className={inputClassName}
                    maxLength={255}
                    placeholder="Course name"
                  />
                  {errors.name && <p className={errorClassName}>{errors.name}</p>}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Priority *</span>
                  <select
                    value={form.Priority}
                    onChange={(event) =>
                      updateField('Priority', event.target.value as EmployeeCourseInput['Priority'])
                    }
                    className={inputClassName}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  {errors.Priority && <p className={errorClassName}>{errors.Priority}</p>}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Estimated weight (kg)</span>
                  <input
                    type="number"
                    min={1}
                    value={form.Estimated_weight}
                    onChange={(event) =>
                      updateField('Estimated_weight', Number.parseInt(event.target.value || '0', 10))
                    }
                    className={inputClassName}
                    placeholder="1"
                  />
                  {errors.Estimated_weight && (
                    <p className={errorClassName}>{errors.Estimated_weight}</p>
                  )}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Dimensions (L×W×H cm)</span>
                  <input
                    type="text"
                    value={form.dimensions}
                    onChange={(event) => updateField('dimensions', event.target.value)}
                    className={inputClassName}
                    maxLength={30}
                    placeholder="40×30×20"
                  />
                  {errors.dimensions && <p className={errorClassName}>{errors.dimensions}</p>}
                </label>
              </div>
            </div>
          </div>

          {/* Route */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <MapPin className="h-4 w-4 text-[#1788ff]" />
              Route
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-6">
                <AddressSelector
                  value={form.start_address}
                  onChange={(address) => updateField('start_address', address)}
                  label="Start Address"
                  placeholder="Search by city and neighborhood"
                  error={errors.start_address}
                />

                <AddressSelector
                  value={form.destination_address}
                  onChange={(address) => updateField('destination_address', address)}
                  label="Destination Address"
                  placeholder="Search by city and neighborhood"
                  error={errors.destination_address}
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Phone className="h-4 w-4 text-[#1788ff]" />
              Contact Information
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Contact name *</span>
                  <input
                    type="text"
                    value={form.contact_name}
                    onChange={(event) => updateField('contact_name', event.target.value)}
                    className={inputClassName}
                    maxLength={255}
                    placeholder="Full name"
                  />
                  {errors.contact_name && <p className={errorClassName}>{errors.contact_name}</p>}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-700">Phone number *</span>
                  <input
                    type="text"
                    value={form.contact_phone_number}
                    onChange={(event) => updateField('contact_phone_number', event.target.value)}
                    className={inputClassName}
                    maxLength={20}
                    placeholder="+212 600 000 000"
                  />
                  {errors.contact_phone_number && (
                    <p className={errorClassName}>{errors.contact_phone_number}</p>
                  )}
                </label>
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className={sectionClassName}>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-700">Description</span>
              <textarea
                value={form.description}
                onChange={(event) => updateField('description', event.target.value)}
                rows={3}
                placeholder="Describe the contents of the course: what documents/objects, who to hand over to, special instructions..."
                className={inputClassName}
              />
              {errors.description && <p className={errorClassName}>{errors.description}</p>}
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-700">Attachment</span>
              <div className="rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 transition hover:border-[#1788ff]">
                <input
                  type="file"
                  onChange={(event) => updateField('attachment_url', event.target.files?.[0] ?? null)}
                  className="w-full text-sm text-slate-700 file:mr-2 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:bg-[#1788ff]/10 file:text-sm file:font-medium file:text-[#1788ff] hover:file:bg-[#1788ff]/20"
                />
                <p className="mt-2 text-xs text-slate-500">{attachmentLabel}</p>
              </div>
              {errors.attachment_url && <p className={errorClassName}>{errors.attachment_url}</p>}
            </label>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#1788ff] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1788ff]/90 active:scale-95"
            >
              {existingCourse ? 'Save Changes' : 'Create Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
