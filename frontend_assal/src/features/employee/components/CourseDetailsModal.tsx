import React, { useEffect } from 'react';
import { MapPin, Phone, X, Package } from 'lucide-react';
import { EmployeeCourseRecord } from '../types';

interface CourseDetailsModalProps {
  course: EmployeeCourseRecord | null;
  onClose: () => void;
}

const toDisplayDate = (value: string | null | undefined): string => {
  if (!value) {
    return '-';
  }
  return value.slice(0, 10);
};

const toDisplayValue = (value: unknown): string => {
  if (value === null || value === undefined) {
    return '-';
  }
  const normalized = String(value).trim();
  return normalized.length > 0 ? normalized : '-';
};

const inputClassName =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#1788ff]/20 bg-slate-100 text-slate-600 cursor-not-allowed';

const sectionClassName = 'space-y-4 rounded-xl bg-slate-50/50 p-4 border border-slate-200/50';

const ReadOnlyField: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-700">{label}</span>
      <input
        type="text"
        value={value}
        readOnly
        disabled
        className={inputClassName}
      />
    </label>
  );
};

export const CourseDetailsModal: React.FC<CourseDetailsModalProps> = ({ course, onClose }) => {
  useEffect(() => {
    if (!course) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onEscape);
    };
  }, [course, onClose]);

  if (!course) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-[#1788ff]/5 to-[#feac00]/5 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Course Details</h2>
              <p className="mt-1 text-sm text-slate-500">
                View complete information for {toDisplayValue(course.name)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* General Information */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Package className="h-4 w-4 text-[#1788ff]" />
              General Information
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-4 md:grid-cols-2">
                <ReadOnlyField label="Name" value={toDisplayValue(course.name)} />
                <ReadOnlyField label="Priority" value={toDisplayValue(course.Priority)} />
                <ReadOnlyField label="Status" value={course.status.charAt(0).toUpperCase() + course.status.slice(1).replace('_', ' ')} />
                <ReadOnlyField label="Race Type" value={toDisplayValue(course.race_type_id)} />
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
                <ReadOnlyField label="Start Address" value={toDisplayValue(course.start_address)} />
                <ReadOnlyField label="Destination Address" value={toDisplayValue(course.destination_address)} />
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div>
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Package className="h-4 w-4 text-[#1788ff]" />
              Package Details
            </label>
            <div className={sectionClassName}>
              <div className="grid gap-4 md:grid-cols-2">
                <ReadOnlyField label="Estimated Weight (kg)" value={toDisplayValue(course.Estimated_weight)} />
                <ReadOnlyField label="Dimensions (L×W×H cm)" value={toDisplayValue(course.dimensions)} />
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
                <ReadOnlyField label="Contact Name" value={toDisplayValue(course.contact_name)} />
                <ReadOnlyField label="Phone Number" value={toDisplayValue(course.contact_phone_number)} />
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className={sectionClassName}>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-700">Description</span>
              <textarea
                value={toDisplayValue(course.description)}
                readOnly
                disabled
                rows={3}
                className={`${inputClassName} resize-none`}
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <ReadOnlyField label="Attachment" value={toDisplayValue(course.attachment_name || 'No file')} />
              <ReadOnlyField label="Courier" value={toDisplayValue(course.courier_name || course.Courier_id || 'Not assigned')} />
              <ReadOnlyField label="Created Date" value={toDisplayDate(course.created_at)} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
