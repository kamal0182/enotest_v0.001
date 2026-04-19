import React from 'react';
import { CalendarRange, History, Package } from 'lucide-react';
import { TabType } from '../../types/navigation';

interface MobileTabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const MobileTabBar: React.FC<MobileTabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-100 bg-white/95 px-2 py-2 shadow-[0_-8px_22px_rgba(20,58,102,0.08)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onTabChange('available')}
          className={`flex min-w-0 flex-col items-center justify-center rounded-xl px-2 py-2 text-[11px] font-medium transition ${
            activeTab === 'available' ? 'bg-[var(--enosis-blue-soft)] text-[var(--enosis-blue)]' : 'text-[var(--enosis-muted)]'
          }`}
        >
          <CalendarRange className="mb-1 h-5 w-5" />
          Available
        </button>

        <button
          type="button"
          onClick={() => onTabChange('my-courses')}
          className={`flex min-w-0 flex-col items-center justify-center rounded-xl px-2 py-2 text-[11px] font-medium transition ${
            activeTab === 'my-courses' ? 'bg-[var(--enosis-blue-soft)] text-[var(--enosis-blue)]' : 'text-[var(--enosis-muted)]'
          }`}
        >
          <Package className="mb-1 h-5 w-5" />
          My Courses
        </button>

        <button
          type="button"
          onClick={() => onTabChange('history')}
          className={`flex min-w-0 flex-col items-center justify-center rounded-xl px-2 py-2 text-[11px] font-medium transition ${
            activeTab === 'history' ? 'bg-[var(--enosis-blue-soft)] text-[var(--enosis-blue)]' : 'text-[var(--enosis-muted)]'
          }`}
        >
          <History className="mb-1 h-5 w-5" />
          History
        </button>
      </div>
    </nav>
  );
};
