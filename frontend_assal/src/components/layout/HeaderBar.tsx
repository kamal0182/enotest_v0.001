import React, { useEffect, useRef, useState } from 'react';
import { Bell, LogOut, Menu, X } from 'lucide-react';

interface HeaderMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  destructive?: boolean;
}

interface HeaderBarProps {
  notificationCount: number;
  onNotificationClick?: () => void;
  notificationDropdown?: React.ReactNode;
  onNotificationDismiss?: () => void;
  mobileMenuItems?: HeaderMenuItem[];
  onLogout?: () => void;
  title?: string;
  subtitle?: string;
  userName?: string;
  roleLabel?: string;
  showMobileMenuBackdrop?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  notificationCount,
  onNotificationClick,
  notificationDropdown,
  onNotificationDismiss,
  mobileMenuItems = [],
  onLogout,
  title = 'Courier Dashboard',
  subtitle = 'Track and complete assigned courses.',
  userName = 'Workspace User',
  roleLabel = 'Courier',
  showMobileMenuBackdrop = false,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement | null>(null);
  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'U';

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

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

  return (
    <>
      {/* Modal Backdrop - Only shown when showMobileMenuBackdrop is true */}
      {showMobileMenuBackdrop && isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMobileMenu}
          role="presentation"
          aria-hidden="true"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white shadow-[0_10px_24px_rgba(20,58,102,0.06)]">
        <div className="relative mx-auto flex h-[70px] w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/image_enosis.png"
              alt="Enosis Group Logo"
              className="h-[47px] w-[47px] rounded-[15px] object-contain"
            />
            <div className="min-w-0">
              <p className="text-base font-bold text-[var(--enosis-blue)]">ENOSIS</p>
              <p className="truncate text-[11px] text-[var(--enosis-muted)]">{title}</p>
              <p className="hidden max-w-[280px] truncate text-[10px] text-[var(--enosis-muted)] lg:block">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div ref={notificationRef} className="relative">
              <button
                type="button"
                onClick={onNotificationClick}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-[var(--enosis-muted)] transition hover:bg-[var(--enosis-blue-soft)] hover:text-[var(--enosis-blue)]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {notificationCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--enosis-yellow)] px-1 text-[10px] font-semibold text-[#4a3200]">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </button>
              {notificationDropdown ? (
                <div className="absolute right-0 top-11 z-50 w-[360px] max-w-[85vw]">
                  {notificationDropdown}
                </div>
              ) : null}
            </div>

            <div className="hidden items-center gap-2 rounded-full bg-[#f5f8fd] px-3 py-1.5 text-[var(--enosis-navy)] sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--enosis-blue)] text-[11px] font-semibold text-white">
                {initials}
              </div>
              <div className="leading-tight">
                <p className="max-w-[140px] truncate text-xs font-semibold text-[var(--enosis-navy)]">{userName}</p>
                <p className="text-[11px] text-[var(--enosis-muted)]">{roleLabel}</p>
              </div>
            </div>

            {onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                className="hidden items-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 lg:inline-flex"
              >
                <LogOut className="h-3.5 w-3.5" />
                Deconnexion
              </button>
            ) : null}

            {mobileMenuItems.length > 0 ? (
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((current) => !current)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-[var(--enosis-navy)] transition hover:bg-[var(--enosis-blue-soft)] lg:hidden"
                aria-label="Open navigation menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            ) : null}
          </div>

          {isMobileMenuOpen && mobileMenuItems.length > 0 ? (
            <div className="absolute right-4 top-[4.7rem] z-50 w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-[0_16px_30px_rgba(20,58,102,0.12)] lg:hidden">
              {mobileMenuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.onClick();
                    closeMobileMenu();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                    item.destructive
                      ? 'text-rose-700 hover:bg-rose-50'
                      : 'text-[var(--enosis-navy)] hover:bg-[var(--enosis-blue-soft)]'
                  }`}
                >
                  <span className={item.destructive ? 'text-rose-600' : 'text-[var(--enosis-muted)]'}>
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </header>
    </>
  );
};
