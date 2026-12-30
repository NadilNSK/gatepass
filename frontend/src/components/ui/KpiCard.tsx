import { Card } from './Card';
import { StatusBadge, type BadgeTone } from './StatusBadge';

export interface KpiCardProps {
  label: string;
  value: string | number;
  caption?: string;
  icon?: string;
  badgeText?: string;
  badgeTone?: BadgeTone;
  critical?: boolean;
}

export function KpiCard({
  label,
  value,
  caption,
  icon,
  badgeText,
  badgeTone = 'neutral',
  critical = false,
}: KpiCardProps) {
  return (
    <Card variant={critical ? 'critical' : 'default'} padding="md" className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="font-label text-label-md text-on-surface-variant">{label}</span>
        {icon && (
          <span
            className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${
              critical
                ? 'bg-danger-container text-danger'
                : 'bg-surface-container-low text-primary border border-outline'
            }`}
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
          </span>
        )}
      </div>

      <div className="font-display text-display-lg text-on-surface tabular-nums leading-none">
        {value}
      </div>

      {(caption || badgeText) && (
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-outline/60">
          <span className="font-body text-body-sm text-on-surface-variant truncate">
            {caption ?? ''}
          </span>
          {badgeText && (
            <StatusBadge tone={badgeTone} size="sm">
              {badgeText}
            </StatusBadge>
          )}
        </div>
      )}
    </Card>
  );
}
