import type { ReactNode } from 'react';

export type BadgeTone = 'success' | 'warning' | 'danger' | 'sand' | 'neutral' | 'primary';

export interface StatusBadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  icon?: string;
  shape?: 'pill' | 'chip';
  size?: 'sm' | 'md';
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  success: 'bg-success-container text-on-success-container border border-success/20',
  warning: 'bg-warning-container text-on-warning-container border border-warning/25',
  danger: 'bg-danger-container text-on-danger-container border border-danger/25',
  sand: 'bg-sand-container text-on-sand-container border border-sand/30',
  neutral: 'bg-surface-container text-on-surface-variant border border-outline',
  primary: 'bg-primary-container text-on-primary-container border border-primary/20',
};

const DOT_CLASSES: Record<BadgeTone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  sand: 'bg-sand',
  neutral: 'bg-muted-grey',
  primary: 'bg-primary',
};

export function StatusBadge({
  tone = 'neutral',
  dot = false,
  icon,
  shape = 'pill',
  size = 'md',
  children,
  className = '',
}: StatusBadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 font-label whitespace-nowrap',
        shape === 'pill' ? 'rounded-full' : 'rounded-[6px]',
        size === 'sm' ? 'px-2 py-0.5 text-label-sm' : 'px-2.5 py-0.5 text-label-md',
        TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_CLASSES[tone]}`} aria-hidden="true" />}
      {icon && (
        <span className="material-symbols-outlined text-[14px] shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
