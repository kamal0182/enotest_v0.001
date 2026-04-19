import React from 'react';
import { CalendarRange, History, Package, LayoutDashboard } from 'lucide-react';
import { TabType } from '../../types/navigation';

interface SidebarProps {
  activeTab: TabType;
  availableCount: number;
  myCoursesCount: number;
  historyCount: number;
  onTabChange: (tab: TabType) => void;
}

interface SidebarLink {
  id: TabType;
  label: string;
  icon: React.ReactNode;
}

const links: SidebarLink[] = [
  { id: 'available', label: 'Available', icon: <CalendarRange className="h-5 w-5" /> },
  { id: 'my-courses', label: 'My Courses', icon: <Package className="h-5 w-5" /> },
  { id: 'history', label: 'History', icon: <History className="h-5 w-5" /> },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  availableCount,
  myCoursesCount,
  historyCount,
  onTabChange,
}) => {
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-slate-100 lg:bg-white lg:shadow-[0_12px_30px_rgba(20,58,102,0.08)]">
      <div className="border-b border-slate-100 px-6 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--enosis-muted)]">Courier Space</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--enosis-blue)] text-white">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--enosis-navy)]">Delivery Workspace</p>
            <p className="text-xs text-[var(--enosis-muted)]">Track and manage rounds</p>
          </div>
        </div>
      </div>

      <nav className="px-4 py-6">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--enosis-muted)]">
          Navigation
        </p>
        <div className="space-y-2">
          {links.map((link) => {
            const isActive = link.id === activeTab;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onTabChange(link.id)}
                className={`mt-2 flex w-full items-center justify-between rounded-r-xl border-l-4 px-4 py-3 text-left text-sm font-semibold transition ${
                  isActive
                    ? 'border-[var(--enosis-yellow)] bg-[var(--enosis-blue-soft)] text-[var(--enosis-blue)]'
                    : 'border-transparent text-[var(--enosis-muted)] hover:bg-slate-50 hover:text-[var(--enosis-navy)]'
                }`}
              >
                <span className="flex items-center gap-3">
                  {link.icon}
                  {link.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="rounded-2xl bg-[var(--enosis-navy)] p-4 text-slate-50">
          <p className="text-xs uppercase tracking-wide text-slate-300">Overview</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-slate-300">Available</p>
              <p className="text-lg font-semibold">{availableCount}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-slate-300">My Courses</p>
              <p className="text-lg font-semibold">{myCoursesCount}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-slate-300">Delivered</p>
              <p className="text-lg font-semibold">{historyCount}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
