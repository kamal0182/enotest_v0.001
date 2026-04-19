import React, { useEffect, useRef } from 'react';
import { Bell, LogOut } from 'lucide-react';

interface EmployeeHeaderProps {
  notificationCount: number;
  title?: string;
  subtitle?: string;
  userName?: string;
  roleLabel?: string;
  onLogout?: () => void;
  onNotificationClick?: () => void;
  notificationDropdown?: React.ReactNode;
  onNotificationDismiss?: () => void;
}

export const EmployeeHeader: React.FC<EmployeeHeaderProps> = ({
  notificationCount,
  title = 'Employee Dashboard',
  subtitle = 'Manage and track all requested courses in one place.',
  userName = 'Workspace User',
  roleLabel = 'Employee',
  onLogout,
  onNotificationClick,
  notificationDropdown,
  onNotificationDismiss,
}) => {
  const notificationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!notificationDropdown || !onNotificationDismiss) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!notificationRef.current) {
        return;
      }
      const target = event.target as Node;
      if (!notificationRef.current.contains(target)) {
        onNotificationDismiss();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [notificationDropdown, onNotificationDismiss]);

  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'U';

  return (
    <header className="dashboard-top-header">
      <div className="dashboard-top-accent" />
      <div className="dashboard-top-inner">
        <div className="dashboard-brand">
          <img src="/image_enosis.png" alt="Enosis Group Logo" className="dashboard-brand-logo" />
          <div className="dashboard-brand-copy">
            <p className="dashboard-brand-name">ENOSIS</p>
            <p className="dashboard-brand-title">{title}</p>
            <p className="dashboard-brand-subtitle">{subtitle}</p>
          </div>
        </div>

        <div className="dashboard-top-actions">
          <div ref={notificationRef} className="relative">
            <button
              type="button"
              onClick={onNotificationClick}
              className="dashboard-bell-btn"
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              {notificationCount > 0 ? (
                <span className="dashboard-bell-badge">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              ) : null}
            </button>
            {notificationDropdown ? (
              <div className="absolute right-0 top-12 z-50 w-[380px] max-w-[88vw]">{notificationDropdown}</div>
            ) : null}
          </div>

          <div className="dashboard-user-chip">
            <div className="dashboard-user-avatar">{initials}</div>
            <div className="dashboard-user-copy">
              <p className="dashboard-user-name">{userName}</p>
              <p className="dashboard-user-role">{roleLabel}</p>
            </div>
          </div>

          {onLogout ? (
            <button type="button" onClick={onLogout} className="dashboard-logout-btn">
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Deconnexion</span>
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
};
