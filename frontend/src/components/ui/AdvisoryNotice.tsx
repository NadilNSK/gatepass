import type { ReactNode } from 'react';

export type NoticeTone = 'advisory' | 'privacy' | 'warning' | 'danger' | 'success';

const TONE_MAP: Record<NoticeTone, { wrapper: string; icon: string; iconColor: string }> = {
  advisory: {
    wrapper: 'bg-surface-container-low border-outline text-on-surface',
    icon: 'info',
    iconColor: 'text-primary',
  },
  privacy: {
    wrapper: 'bg-primary-container/50 border-primary/20 text-on-primary-container',
    icon: 'shield_lock',
    iconColor: 'text-primary',
  },
  warning: {
    wrapper: 'bg-warning-container border-warning/30 text-on-warning-container',
    icon: 'warning',
    iconColor: 'text-warning',
  },
  danger: {
    wrapper: 'bg-danger-container border-danger/35 text-on-danger-container',
    icon: 'gpp_bad',
    iconColor: 'text-danger',
  },
  success: {
    wrapper: 'bg-success-container border-success/30 text-on-success-container',
    icon: 'verified',
    iconColor: 'text-success',
  },
};

export function AdvisoryNotice({
  tone = 'advisory',
  title,
  children,
  className = '',
}: {
  tone?: NoticeTone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const styles = TONE_MAP[tone];
  return (
    <div
      className={`rounded border px-3 py-2.5 flex items-start gap-2.5 ${styles.wrapper} ${className}`.trim()}
    >
      <span
        className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${styles.iconColor}`}
        aria-hidden="true"
      >
        {styles.icon}
      </span>
      <div className="min-w-0 font-body text-body-sm">
        {title && <div className="font-label text-label-md mb-0.5">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}
