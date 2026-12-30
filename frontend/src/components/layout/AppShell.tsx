import { useEffect, useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { SIDEBAR_NAVIGATION } from '../../routes/navigation';
import { StatusBadge } from '../ui';

interface AppShellProps {
  pageTitle: string;
  children: ReactNode;
  activeGateLabel?: string;
  unreadNotifications?: number;
  userName?: string;
  userRole?: string;
  userInitials?: string;
}

function formatFactoryClock(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-GB', { month: 'short' });
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} · ${hours}:${minutes}`;
}

export function AppShell({
  pageTitle,
  children,
  activeGateLabel = 'Main Gate (G-01) · Online',
  unreadNotifications = 0,
  userName = 'System Operator',
  userRole = 'Local Factory LAN',
  userInitials = 'SO',
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clockText, setClockText] = useState(() => formatFactoryClock(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(formatFactoryClock(new Date()));
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const renderNavContent = (isCompact: boolean, onItemClick?: () => void) => (
    <>
      <div className="h-16 px-md flex items-center justify-between border-b border-on-primary/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded bg-on-primary/15 flex items-center justify-center shrink-0 border border-on-primary/20">
            <span className="material-symbols-outlined text-[20px] text-sand" aria-hidden="true">
              verified_user
            </span>
          </div>
          {!isCompact && (
            <div className="min-w-0">
              <div className="font-headline text-title-md text-on-primary tracking-tight leading-tight">
                SFGPACS
              </div>
              <div className="font-label text-label-sm text-on-primary/70 leading-tight truncate">
                Gate &amp; Access Control
              </div>
            </div>
          )}
        </div>
        {onItemClick ? (
          <button
            type="button"
            aria-label="Close navigation drawer"
            onClick={onItemClick}
            className="inline-flex items-center justify-center w-7 h-7 rounded text-on-primary/75 hover:text-on-primary hover:bg-on-primary/10 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        ) : (
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex items-center justify-center w-7 h-7 rounded text-on-primary/75 hover:text-on-primary hover:bg-on-primary/10 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              dock_to_right
            </span>
          </button>
        )}
      </div>

      <nav
        aria-label={onItemClick ? 'Mobile Navigation' : 'Main Navigation'}
        className="flex-1 overflow-y-auto px-3 py-md flex flex-col gap-xs"
      >
        {SIDEBAR_NAVIGATION.map((section, idx) => (
          <div
            key={section.title}
            className={idx > 0 ? 'mt-2 pt-3 border-t border-on-primary/10' : ''}
          >
            {!isCompact && (
              <div className="px-2 pb-1 font-label text-label-sm text-on-primary/60 uppercase tracking-wider">
                {section.title}
              </div>
            )}
            <div className="flex flex-col gap-xs">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onItemClick}
                  title={isCompact ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center justify-between gap-2 px-3 py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                      isActive
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'text-on-primary/85 hover:bg-primary-hover hover:text-on-primary'
                    }`
                  }
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className="material-symbols-outlined text-[19px] shrink-0"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    {!isCompact && <span className="truncate">{item.label}</span>}
                  </span>
                  {!isCompact && typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                        item.badgeTone === 'danger'
                          ? 'bg-danger text-on-danger'
                          : 'bg-sand text-on-sand-container'
                      }`}
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-on-primary/15 bg-primary-hover/50 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-on-primary/15 border border-on-primary/25 flex items-center justify-center shrink-0 font-label text-label-md text-on-primary">
          {userInitials}
        </div>
        {!isCompact && (
          <div className="min-w-0">
            <div className="font-label text-label-md text-on-primary truncate">{userName}</div>
            <div className="font-body text-body-sm text-on-primary/70 truncate">{userRole}</div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-background text-on-background">
      {/* Desktop Persistent Left Sidebar (Forest Green) */}
      <aside
        aria-label="Primary Sidebar"
        className={`hidden md:flex ${
          collapsed ? 'w-[72px]' : 'w-64'
        } shrink-0 bg-primary text-on-primary flex-col border-r border-primary-hover transition-all duration-surface-enter`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex md:hidden bg-charcoal/45"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <aside
            aria-label="Mobile Sidebar"
            className="w-64 max-w-[85vw] bg-primary text-on-primary flex flex-col border-r border-primary-hover"
          >
            {renderNavContent(false, () => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-surface border-b border-outline px-md md:px-lg flex items-center justify-between gap-md sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant text-on-surface hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>

            <div className="flex items-center gap-2 text-body-sm min-w-0">
              <span className="text-on-surface-variant font-label shrink-0">SFGPACS</span>
              <span className="text-muted-grey" aria-hidden="true">
                /
              </span>
              <span className="text-on-surface font-label text-label-lg truncate">{pageTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block relative w-64">
              <span
                className="material-symbols-outlined text-[17px] text-muted-grey absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                aria-label="Global quick search"
                placeholder="Search plate, pass ID, driver..."
                className="w-full h-8 pl-8 pr-3 rounded border border-outline-variant bg-surface-container-low font-body text-body-sm text-on-surface placeholder:text-muted-grey focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <StatusBadge tone="success" dot className="hidden sm:inline-flex">
              {activeGateLabel}
            </StatusBadge>

            <span
              className="hidden xl:inline-block font-mono text-mono-sm text-on-surface-variant tabular-nums"
              aria-label="Factory local clock"
            >
              {clockText}
            </span>

            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded border border-outline text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                notifications
              </span>
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-danger text-on-danger font-label text-[11px] flex items-center justify-center tabular-nums">
                  {unreadNotifications}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-md md:p-lg">{children}</main>
      </div>
    </div>
  );
}
