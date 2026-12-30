import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { SIDEBAR_NAVIGATION } from '../../routes/navigation';

interface AppShellProps {
  pageTitle: string;
  children: ReactNode;
}

export function AppShell({ pageTitle, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-background text-on-background">
      {/* Persistent Left Sidebar (Forest Green) */}
      <aside
        aria-label="Primary Sidebar"
        className={`${
          collapsed ? 'w-[72px]' : 'w-64'
        } shrink-0 bg-primary text-on-primary flex flex-col border-r border-primary-hover transition-all duration-surface-enter`}
      >
        <div className="h-16 px-md flex items-center justify-between border-b border-on-primary/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded bg-on-primary/15 flex items-center justify-center shrink-0 border border-on-primary/20">
              <span className="material-symbols-outlined text-[20px] text-sand" aria-hidden="true">
                verified_user
              </span>
            </div>
            {!collapsed && (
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
        </div>

        <nav aria-label="Main Navigation" className="flex-1 overflow-y-auto px-3 py-md flex flex-col gap-xs">
          {SIDEBAR_NAVIGATION.map((section, idx) => (
            <div key={section.title} className={idx > 0 ? 'mt-2 pt-3 border-t border-on-primary/10' : ''}>
              {!collapsed && (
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
                    className={({ isActive }) =>
                      `flex items-center justify-between gap-2 px-3 py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                        isActive
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'text-on-primary/85 hover:bg-primary-hover hover:text-on-primary'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="material-symbols-outlined text-[19px] shrink-0" aria-hidden="true">
                        {item.icon}
                      </span>
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!collapsed && typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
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
            SO
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="font-label text-label-md text-on-primary truncate">Phase 1 Shell</div>
              <div className="font-body text-body-sm text-on-primary/70 truncate">
                Local Factory LAN
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-surface border-b border-outline px-lg flex items-center justify-between gap-md sticky top-0 z-20">
          <div className="flex items-center gap-2 text-body-sm">
            <span className="text-on-surface-variant font-label">SFGPACS</span>
            <span className="text-muted-grey" aria-hidden="true">
              /
            </span>
            <span className="text-on-surface font-label text-label-lg">{pageTitle}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              Factory LAN · Phase 1 Setup
            </span>
          </div>
        </header>

        <main className="flex-1 p-lg">{children}</main>
      </div>
    </div>
  );
}
