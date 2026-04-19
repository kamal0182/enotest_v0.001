import React from 'react';
import { Eye } from 'lucide-react';
import { EmployeeCourseRecord } from '../types';
import { EmptyState } from './EmptyState';

interface CoursesTableProps {
  courses: EmployeeCourseRecord[];
  onEditCourse?: (course: EmployeeCourseRecord) => void;
  onDeleteCourse?: (course: EmployeeCourseRecord) => void;
  onShowDetails?: (course: EmployeeCourseRecord) => void;
}

const priorityBadgeClass: Record<EmployeeCourseRecord['Priority'], string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-800',
  high: 'bg-rose-100 text-rose-700',
};

const statusBadgeClass: Record<EmployeeCourseRecord['status'], string> = {
  'not_assigned': 'bg-slate-100 text-slate-700',
  'assigned': 'bg-blue-100 text-blue-700',
  'in_progress': 'bg-amber-100 text-amber-800',
  'completed': 'bg-emerald-100 text-emerald-700',
};

export const CoursesTable: React.FC<CoursesTableProps> = ({
  courses,
  onShowDetails,
}) => {
  return (
    <>
      {courses.length > 0 ? (
      <div className="table-card md:hidden">
        <div className="space-y-3 p-4">
        {courses.map((course) => {
          return (
            <article key={course.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{course.name}</p>
                  <p className="text-xs text-slate-500">
                    {course.start_address} to {course.destination_address}
                  </p>
                </div>
                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusBadgeClass[course.status]}`}>
                  {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-700">
                <p><span className="font-semibold">Priority:</span> {course.Priority}</p>
                <p><span className="font-semibold">Race Type:</span> {course.race_type_id}</p>
                <p><span className="font-semibold">Courier:</span> {course.courier_name || 'Not assigned'}</p>
                <p><span className="font-semibold">Weight:</span> {course.Estimated_weight} kg</p>
                <p className="col-span-2"><span className="font-semibold">Contact:</span> {course.contact_name} ({course.contact_phone_number})</p>
              </div>

              {onShowDetails && (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onShowDetails?.(course)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:border-[#bfdcff] hover:bg-[#f2f8ff] hover:text-[#1788ff]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details
                  </button>
                </div>
              )}
            </article>
          );
        })}
        </div>
      </div>
      ) : null}

      <div className="table-card hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px]">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Route</th>
              <th>Priority</th>
              <th>Race Type</th>
              <th>Estimated Weight</th>
              <th>Created Date</th>
              <th>Dimensions</th>
              <th>Contact Name</th>
              <th>Phone</th>
              <th>Attachment</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <EmptyState title="No courses found" text="Add a new course or adjust your search and filter criteria." colSpan={14} />
            ) : (
              courses.map((course) => {
                return (
                  <tr key={course.id}>
                <td>
                  <p className="font-semibold text-slate-900">{course.name}</p>
                </td>
                <td>{course.description || 'No description'}</td>
                <td>{course.start_address} to {course.destination_address}</td>
                <td>
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${priorityBadgeClass[course.Priority]}`}>
                    {course.Priority}
                  </span>
                </td>
                <td>{course.race_type_id}</td>
                <td>{course.Estimated_weight} kg</td>
                <td>{course.created_at.slice(0, 10)}</td>
                <td>{course.dimensions}</td>
                <td>{course.contact_name}</td>
                <td>{course.contact_phone_number}</td>
                <td>{course.attachment_name || 'No file'}</td>
                <td>
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusBadgeClass[course.status]}`}>
                    {course.status.charAt(0).toUpperCase() + course.status.slice(1).replace('_', ' ')}
                  </span>
                </td>
                <td>
                  {course.courier_name ||  'Not assigned'}
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    {onShowDetails && (
                      <button
                        type="button"
                        onClick={() => onShowDetails?.(course)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:border-[#bfdcff] hover:bg-[#f2f8ff] hover:text-[#1788ff]"
                        title="View course details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </button>
                    )}
                  </div>
                </td>
                </tr>
              );
            })
            )}
          </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
