import React from 'react';
import { Eye } from 'lucide-react';
import { EmployeeCourseRecord } from '../types';
import { EmptyState } from './EmptyState';

interface CourseHistoryTableProps {
  courses: EmployeeCourseRecord[];
  emptyMessage: string;
  onShowDetails?: (course: EmployeeCourseRecord) => void;
  variant?: 'default' | 'park-auto';
}

export const CourseHistoryTable: React.FC<CourseHistoryTableProps> = ({
  courses,
  emptyMessage,
  onShowDetails,
  variant = 'default',
}) => {
  return (
    <>
      {courses.length > 0 ? (
      <div className="table-card md:hidden">
        <div className="space-y-3 p-4">
        {courses.map((course) => (
          <article key={course.id} id={`history-course-${course.id}`} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">{course.name}</p>
                <p className="text-xs text-slate-500">{course.start_address} to {course.destination_address}</p>
              </div>
              <span className="rounded-full bg-[#f2f8ff] px-2 py-0.5 text-[11px] font-semibold text-[#1788ff]">
                {course.created_at.slice(0, 10)}
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-700">{course.description || 'No description'}</p>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-700">
              <p><span className="font-semibold">Priority:</span> {course.Priority}</p>
              <p><span className="font-semibold">Race Type:</span> {course.race_type_id}</p>
              <p className="col-span-2"><span className="font-semibold">Contact:</span> {course.contact_name || '-'} ({course.contact_phone_number || '-'})</p>
              <p className="col-span-2"><span className="font-semibold">Courier:</span> {course.courier_name || course.Courier_id || 'Not assigned'}</p>
            </div>

            {onShowDetails && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => onShowDetails(course)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:border-[#bfdcff] hover:bg-[#f2f8ff] hover:text-[#1788ff]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details
                </button>
              </div>
            )}
          </article>
        ))}
        </div>
      </div>
      ) : null}

      <section className="table-card hidden md:block">
        <div className="overflow-x-auto">
          <table className={variant === 'park-auto' ? 'min-w-[1100px]' : 'min-w-[1100px]'}>
          <thead>
            <tr>
              <th>Course</th>
              <th>Description</th>
              <th>Route</th>
              <th>Priority</th>
              <th>Race Type</th>
              <th>Dimensions</th>
              <th>Weight</th>
              <th>Contact Name</th>
              <th>Contact Number</th>
              <th>Courier</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <EmptyState title={emptyMessage} colSpan={12} />
            ) : (
              courses.map((course) => (
                <tr id={`history-course-${course.id}`} key={course.id} className="align-top">
                <td>
                  <p className="font-semibold text-slate-900">{course.name}</p>
                </td>
                <td>{course.description || 'No description'}</td>
                <td>
                  {course.start_address} to {course.destination_address}
                </td>
                <td>{course.Priority}</td>
                <td>{course.race_type_id}</td>
                <td>{course.dimensions}</td>
                <td>{course.Estimated_weight} kg</td>
                <td>{course.contact_name || '-'}</td>
                <td>{course.contact_phone_number || '-'}</td>
                <td>
                  {course.courier_name || course.Courier_id || 'Not assigned'}
                </td>
                <td>{course.created_at.slice(0, 10)}</td>
                <td>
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
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
        </div>
      </section>
    </>
  );
};
