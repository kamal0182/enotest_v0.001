import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  MapPin,
  Phone,
  Clock,
  CheckCircle,
  Circle,
  AlertCircle,
  Briefcase,
  Weight,
  Ruler,
} from 'lucide-react';
import { Course } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { useDeliveryStore } from '../../store/useDeliveryStore';
import { useCamera } from '../../hooks/useCamera';

interface CourseCardProps {
  course: Course;
  isExpanded: boolean;
  onToggle: (courseId: string) => void;
  detailMap?: React.ReactNode;
  onComplete?: (courseId: string) => void;
  onClaim?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isExpanded,
  onToggle,
  detailMap,
  onComplete,
  onClaim,
}) => {
  const { updateCourseStatus, setActiveCourse } = useDeliveryStore();
  const { photo, capturePhoto, handleFileUpload, fileInputRef, isCapturing } = useCamera();
  const phoneHref = `tel:${course.phone.replace(/[^\d+]/g, '')}`;
  const isUnassigned = !course.courier_id;

  const handleStatusChange = (newStatus: Course['status']) => {
    updateCourseStatus(course.id, newStatus);
    if (newStatus === 'active') {
      setActiveCourse(course);
    }
  };

  const getStatusIcon = (status: Course['status']) => {
    switch (status) {
      case 'done':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'active':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: Course['status']) => {
    if (isUnassigned) {
      return <Badge statut="en_attente">Pas affecté</Badge>;
    }
    switch (status) {
      case 'done':
        return <Badge statut="valide">Delivered</Badge>;
      case 'active':
        return <Badge statut="en_attente">En cours</Badge>;
      default:
        return <Badge statut="en_attente">En cours</Badge>;
    }
  };

  return (
    <motion.div
      className="overflow-hidden rounded-2xl bg-white shadow-[var(--card-shadow-soft)]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="p-4 cursor-pointer"
        onClick={() => onToggle(course.id)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {getStatusIcon(course.status)}
            <div>
              <h3 className="font-semibold text-[var(--enosis-navy)]">{course.ref}</h3>
              <p className="text-sm text-[var(--enosis-muted)]">{course.destination}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(course.status)}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200"
          >
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Route</p>
                  <div className="mt-1 flex items-start space-x-2">
                    <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-700">{course.routeLabel || course.destination}</span>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Contact</p>
                  <div className="mt-1 flex items-start space-x-2">
                    <Phone className="mt-0.5 h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{course.contactName}</p>
                      <p className="text-sm text-slate-600">{course.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {detailMap ? (
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Route Map
                  </p>
                  {detailMap}
                </div>
              ) : null}

              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {course.eta ? `ETA: ${course.eta}` : course.deliveredTime ? `Delivered: ${course.deliveredTime}` : 'In progress'}
                </span>
              </div>

              <p className="text-sm text-gray-700">{course.description}</p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                  <p className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <Briefcase className="h-3.5 w-3.5" />
                    Department
                  </p>
                  <p className="mt-1">{course.department || '-'}</p>
                </div>
                <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                  <p className="font-semibold text-slate-800">Weight & Dimensions</p>
                  <p className="mt-1 inline-flex items-center gap-1">
                    <Weight className="h-3.5 w-3.5" />
                    {(course.estimatedWeight ?? 0) > 0 ? `${course.estimatedWeight} kg` : '-'}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1">
                    <Ruler className="h-3.5 w-3.5" />
                    {course.dimensions || '-'}
                  </p>
                </div>
              </div>

              <a
                href={phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--enosis-blue-soft)] px-4 py-2 text-sm font-semibold text-[var(--enosis-blue)] transition hover:bg-[#d9ecff]"
              >
                <Phone className="h-4 w-4" />
                Call {course.contactName}
              </a>

              {isUnassigned && onClaim && (
                <button
                  onClick={() => onClaim(course.id)}
                  className="w-full rounded-lg bg-[var(--enosis-blue)] px-4 py-3 font-medium text-white hover:bg-[var(--primary-hover)]"
                >
                  Affecter
                </button>
              )}

              {course.status === 'active' && course.courier_id && (
                <div className="space-y-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Photo Proof</h4>
                    {photo ? (
                      <img src={photo} alt="Delivery proof" className="w-full h-32 object-cover rounded" />
                    ) : (
                      <div className="space-y-2">
                        <button
                          onClick={capturePhoto}
                          disabled={isCapturing}
                          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                          {isCapturing ? 'Capturing...' : 'Take Photo'}
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700"
                        >
                          Upload Photo
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      if (onComplete) {
                        onComplete(course.id);
                        return;
                      }
                      handleStatusChange('done');
                    }}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 font-medium"
                  >
                    Confirm Delivery
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
