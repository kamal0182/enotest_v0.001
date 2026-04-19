import React, { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { AuthSession } from '../auth/types';
import {
  createCourse,
  fetchManagerFeedback,
  fetchRequesterNotifications,
  fetchMyCourses,
  updateMyCourse,
} from './api';
import { CourseFormModal } from './components/CourseFormModal';
import { CourseDetailsModal } from './components/CourseDetailsModal';
import { CourseHistoryTable } from './components/CourseHistoryTable';
import { CoursesTable } from './components/CoursesTable';
import { EmployeeHeader } from './components/EmployeeHeader';
import { EmployeeSidebar } from './components/EmployeeSidebar';
import { EmployeeStats } from './components/EmployeeStats';
import { EmployeeCourseInput, EmployeeCourseRecord } from './types';

const EMPLOYEE_ACTIVE_VIEW_STORAGE_KEY = 'employee_dashboard_active_view_v1';
type EmployeeActiveView = 'courses' | 'feedback' | 'history';

const getInitialEmployeeActiveView = (sessionId: string): EmployeeActiveView => {
  try {
    const raw = localStorage.getItem(`${EMPLOYEE_ACTIVE_VIEW_STORAGE_KEY}:${sessionId}`);
    if (raw === 'courses' || raw === 'feedback' || raw === 'history') {
      return raw;
    }
  } catch {
    // Ignore storage read errors and keep default view.
  }
  return 'courses';
};

interface EmployeeDashboardProps {
  session: AuthSession;
  onLogout: () => void;
}

export const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ session, onLogout }) => {
  const [courses, setCourses] = useState<EmployeeCourseRecord[]>([]);
  const [feedbackCourses, setFeedbackCourses] = useState<EmployeeCourseRecord[]>([]);
  const [feedbackNotificationCount, setFeedbackNotificationCount] = useState(0);
  const [historyCourses, setHistoryCourses] = useState<EmployeeCourseRecord[]>([]);
  const [requesterNotificationCount, setRequesterNotificationCount] = useState(0);
  const [requesterNotifications, setRequesterNotifications] = useState<
    Array<{
      course_id: string;
      message: string;
      updated_at: string;
    }>
  >([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'not_assigned' | 'assigned' | 'in_progress' | 'completed'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<EmployeeCourseRecord | null>(null);
  const [detailsCourse, setDetailsCourse] = useState<EmployeeCourseRecord | null>(null);
  const [activeView, setActiveView] = useState<EmployeeActiveView>(() =>
    getInitialEmployeeActiveView(session.id),
  );
  const [showNotifications, setShowNotifications] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const focusHistoryCourse = (courseId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(`history-course-${courseId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
  };

  const loadCoursesAndFeedback = async () => {
    setIsLoading(true);
    setErrorMessage('');
    console.log('[EMPLOYEE DASHBOARD] Loading courses and feedback...', { userId: session.id });
    try {
      const [myCourses, feedback, requesterUpdates] = await Promise.all([
        fetchMyCourses(session),
        fetchManagerFeedback(session),
        fetchRequesterNotifications(session),
      ]);
      console.log('[EMPLOYEE DASHBOARD] Data loaded successfully', { coursesCount: myCourses.length, feedbackCount: feedback.notificationCount, notificationsCount: requesterUpdates.notificationCount });
      setCourses(myCourses);
      setFeedbackCourses(feedback.courses);
      setFeedbackNotificationCount(feedback.notificationCount);
      setHistoryCourses(requesterUpdates.courses);
      setRequesterNotificationCount(requesterUpdates.notificationCount);
      setRequesterNotifications(
        requesterUpdates.notifications.map((item) => ({
          course_id: item.course_id,
          message: item.message,
          updated_at: item.updated_at,
        })),
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to load your course dashboard.';
      console.error('[EMPLOYEE DASHBOARD] Failed to load data', { error: message });
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCoursesAndFeedback();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        `${EMPLOYEE_ACTIVE_VIEW_STORAGE_KEY}:${session.id}`,
        activeView,
      );
    } catch {
      // Ignore storage write errors in constrained browser modes.
    }
  }, [activeView, session.id]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Status filter
      if (statusFilter !== 'all' && course.status !== statusFilter) {
        return false;
      }

      // Date filter
      if (dateFilter) {
        const courseDate = new Date(course.created_at).toISOString().split('T')[0];
        if (courseDate !== dateFilter) {
          return false;
        }
      }

      return true;
    });
  }, [courses, statusFilter, dateFilter]);

  const openCreateModal = () => {
    setEditingCourse(null);
    setIsCourseModalOpen(true);
  };

  const handleSubmitCourse = async (payload: EmployeeCourseInput): Promise<void> => {
    try {
      console.log('[EMPLOYEE DASHBOARD] Submitting course...', { isEditing: !!editingCourse, courseId: editingCourse?.id });
      setErrorMessage('');
      if (editingCourse) {
        console.log('[EMPLOYEE DASHBOARD] Updating existing course', { courseId: editingCourse.id });
        await updateMyCourse(session, editingCourse.id, payload);
      } else {
        console.log('[EMPLOYEE DASHBOARD] Creating new course');
        await createCourse(session, payload);
      }
      console.log('[EMPLOYEE DASHBOARD] Course submitted successfully, closing modal and reloading');
      setIsCourseModalOpen(false);
      setEditingCourse(null);
      await loadCoursesAndFeedback();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save the course.';
      console.error('[EMPLOYEE DASHBOARD] Course submission failed', { error: message });
      setErrorMessage(message);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-slate-900">
      <EmployeeHeader
        notificationCount={requesterNotificationCount}
        userName={session.fullName}
        roleLabel="Employee"
        onLogout={onLogout}
        onNotificationClick={() => {
          setShowNotifications((current) => {
            if (!current) setRequesterNotificationCount(0);
            return !current;
          });
        }}
        onNotificationDismiss={() => setShowNotifications(false)}
        notificationDropdown={
          showNotifications ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
              <p className="text-sm font-semibold text-slate-900">
                Notifications ({requesterNotificationCount})
              </p>
              {requesterNotifications.length === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600">
                  No course updates from park auto yet.
                </p>
              ) : (
                <div className="mt-3 max-h-[340px] space-y-2 overflow-y-auto pr-1">
                  {requesterNotifications.map((item) => (
                    <button
                      key={item.course_id}
                      type="button"
                      onClick={() => {
                        setActiveView('history');
                        setShowNotifications(false);
                        focusHistoryCourse(item.course_id);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-blue-300 hover:bg-blue-50"
                    >
                      <p className="text-sm font-semibold text-slate-900">{item.message}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Updated at {item.updated_at.slice(0, 10)}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </section>
          ) : null
        }
      />
      <EmployeeSidebar
        activeView={activeView}
        onViewChange={setActiveView}
        totalCourses={courses.length}
        departmentCount={0}
        cityCount={0}
        feedbackCount={feedbackNotificationCount}
      />

      <main className="pt-[70px] lg:pl-72">
        <section className="h-[calc(100vh-70px)] overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1600px] space-y-5">
            {errorMessage ? (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {errorMessage}
              </p>
            ) : null}

            {isLoading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                Loading dashboard...
              </div>
            ) : null}

            {!isLoading && activeView === 'courses' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Courses Registry</p>
                    <p className="text-xs text-slate-500">
                      You can create courses and edit/delete them while manager status is pending.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1788ff] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(23,136,255,0.18)] transition hover:bg-[#1274df]"
                  >
                    <Plus className="h-4 w-4" />
                    New Course
                  </button>
                </div>

                <EmployeeStats courses={courses} />

                {/* Filters */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                  <div className="flex flex-wrap items-end gap-4">
                    {/* Status Filter */}
                    <div className="flex-1 min-w-[200px]">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Status</label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#1788ff]/20"
                      >
                        <option value="all">All Status</option>
                        <option value="not_assigned">Not Assigned</option>
                        <option value="assigned">Assigned</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    {/* Date Filter */}
                    <div className="flex-1 min-w-[200px]">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Date</label>
                      <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#1788ff]/20"
                      />
                    </div>

                    {/* Clear Filters Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter('all');
                        setDateFilter('');
                      }}
                      className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 whitespace-nowrap"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>

                <CoursesTable
                  courses={filteredCourses}
                  onShowDetails={setDetailsCourse}
                />
              </>
            ) : null}

            {!isLoading && activeView === 'feedback' ? (
              <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-slate-900">Manager Feedback</p>
                  <p className="text-xs text-slate-500">
                    Courses where your manager provided a status update or comment.
                  </p>
                </div>

                {feedbackCourses.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-600">
                    No manager feedback yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {feedbackCourses.map((course) => (
                      <article
                        key={course.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-900">{course.name}</p>
                          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-blue-700">
                            {course.manager_status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {course.start_address} to {course.destination_address}
                        </p>
                        <p className="mt-2 text-sm text-slate-700">
                          {course.manager_comment || 'No manager comment provided.'}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            ) : null}

            {!isLoading && activeView === 'history' ? (
              <section className="space-y-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold text-slate-900">Historique Courses</p>
                  <p className="text-xs text-slate-500">
                    Full workflow history after manager and park auto processing.
                  </p>
                </div>
                <CourseHistoryTable
                  courses={historyCourses}
                  emptyMessage="No historique courses yet."
                  onShowDetails={setDetailsCourse}
                />
              </section>
            ) : null}
          </div>
        </section>
      </main>

      <CourseFormModal
        isOpen={isCourseModalOpen}
        onClose={() => {
          setIsCourseModalOpen(false);
          setEditingCourse(null);
        }}
        onSubmitCourse={handleSubmitCourse}
        existingCourse={editingCourse}
        session={session}
      />

      <CourseDetailsModal
        course={detailsCourse}
        onClose={() => setDetailsCourse(null)}
      />
    </div>
  );
};
