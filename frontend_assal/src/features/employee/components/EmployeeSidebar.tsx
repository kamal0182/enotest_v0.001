import React from 'react';
import { Building2, ClipboardList, Filter, MessageSquareText, Table } from 'lucide-react';

interface EmployeeSidebarProps {
  activeView: 'courses' | 'feedback' | 'history';
  onViewChange: (view: 'courses' | 'feedback' | 'history') => void;
  totalCourses: number;
  departmentCount: number;
  cityCount: number;
  feedbackCount: number;
}

export const EmployeeSidebar: React.FC<EmployeeSidebarProps> = ({
  activeView,
  onViewChange,
  totalCourses,
  departmentCount,
  cityCount,
  feedbackCount,
}) => {
  return (
    <aside className="fixed bottom-0 left-0 top-[72px] hidden w-72 flex-col border-r border-slate-200/80 bg-white shadow-[10px_0_30px_rgba(15,23,42,0.05)] lg:flex">
      <div className="border-b border-slate-200 px-6 py-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1788ff]">Workspace</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">Course Records</p>
      </div>

      <nav className="px-4 py-5">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
          Navigation
        </p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => onViewChange('courses')}
            className={`mt-2 flex w-full items-center gap-3 rounded-r-xl border-l-4 px-4 py-3 text-left text-sm font-semibold transition ${
              activeView === 'courses'
                ? 'border-[#feac00] bg-[#f2f8ff] text-[#1788ff] shadow-sm'
                : 'border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Table className="h-5 w-5" />
            Courses Table
          </button>

          <button
            type="button"
            onClick={() => onViewChange('feedback')}
            className={`flex w-full items-center justify-between rounded-r-xl border-l-4 px-4 py-3 text-left text-sm font-semibold transition ${
              activeView === 'feedback'
                ? 'border-[#feac00] bg-[#f2f8ff] text-[#1788ff] shadow-sm'
                : 'border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-3">
              <MessageSquareText className="h-5 w-5" />
              Manager Feedback
            </span>
            {feedbackCount > 0 ? (
              <span className="rounded-full bg-[#feac00] px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                {feedbackCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => onViewChange('history')}
            className={`flex w-full items-center gap-3 rounded-r-xl border-l-4 px-4 py-3 text-left text-sm font-semibold transition ${
              activeView === 'history'
                ? 'border-[#feac00] bg-[#f2f8ff] text-[#1788ff] shadow-sm'
                : 'border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ClipboardList className="h-5 w-5" />
            Historique Courses
          </button>

          <div className="flex items-center gap-3 rounded-r-xl border-l-4 border-transparent px-4 py-3 text-sm font-medium text-slate-600">
            <Filter className="h-5 w-5" />
            Filter & Search
          </div>
          <div className="flex items-center gap-3 rounded-r-xl border-l-4 border-transparent px-4 py-3 text-sm font-medium text-slate-600">
            <ClipboardList className="h-5 w-5" />
            Create Courses
          </div>
        </div>
      </nav>

      <div className="mt-auto border-t border-slate-200 p-4">
        <div className="rounded-2xl bg-[#173559] p-4 text-slate-50 shadow-[0_16px_32px_rgba(15,23,42,0.16)]">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9bc7ff]">Summary</p>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Total courses</span>
              <span className="font-semibold">{totalCourses}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Departments
              </span>
              <span className="font-semibold">{departmentCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Cities</span>
              <span className="font-semibold">{cityCount}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
