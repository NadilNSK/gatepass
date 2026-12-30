export interface ProgressBarItem {
  label: string;
  value: number;
  max: number;
  displayValue?: string;
  tone?: 'primary' | 'secondary' | 'sand' | 'danger';
}

const TONE_FILL: Record<NonNullable<ProgressBarItem['tone']>, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  sand: 'bg-sand',
  danger: 'bg-danger',
};

export function HorizontalProgressList({ items }: { items: ProgressBarItem[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const pct = item.max > 0 ? Math.min(100, Math.max(0, (item.value / item.max) * 100)) : 0;
        return (
          <div key={item.label} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-body-sm">
              <span className="font-label text-label-md text-on-surface truncate">
                {item.label}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                {item.displayValue ?? item.value}
              </span>
            </div>
            <div
              className="h-2 w-full rounded-full bg-surface-container-high overflow-hidden"
              role="progressbar"
              aria-label={item.label}
              aria-valuenow={item.value}
              aria-valuemin={0}
              aria-valuemax={item.max}
            >
              <div
                className={`h-full rounded-full transition-all duration-surface-enter ${
                  TONE_FILL[item.tone ?? 'primary']
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface StackedGateItem {
  gateLabel: string;
  incoming: number;
  outgoing: number;
}

export function DualStackedGateBars({ items }: { items: StackedGateItem[] }) {
  const maxTotal = Math.max(1, ...items.map((i) => i.incoming + i.outgoing));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 text-label-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-primary" aria-hidden="true" />
          Incoming
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-sand" aria-hidden="true" />
          Outgoing
        </span>
      </div>
      {items.map((item) => {
        const inPct = (item.incoming / maxTotal) * 100;
        const outPct = (item.outgoing / maxTotal) * 100;
        return (
          <div key={item.gateLabel} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-body-sm">
              <span className="font-label text-label-md text-on-surface">{item.gateLabel}</span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {item.incoming} in · {item.outgoing} out
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-surface-container-high overflow-hidden flex">
              <div className="h-full bg-primary" style={{ width: `${inPct}%` }} />
              <div className="h-full bg-sand" style={{ width: `${outPct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export function CategoryDonutChart({
  segments,
  centerLabel,
  centerSublabel,
}: {
  segments: DonutSegment[];
  centerLabel: string;
  centerSublabel?: string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  let accumulated = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-md">
      <svg
        viewBox="0 0 120 120"
        className="w-28 h-28 shrink-0"
        role="img"
        aria-label="Vehicle category split donut chart"
      >
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#E3E4DC"
          strokeWidth="14"
        />
        {segments.map((seg) => {
          const fraction = seg.value / total;
          const dash = fraction * circumference;
          const offset = -(accumulated * circumference);
          accumulated += fraction;
          return (
            <circle
              key={seg.label}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              strokeDasharray={`${dash} ${circumference}`}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
            />
          );
        })}
        <text
          x="60"
          y="58"
          textAnchor="middle"
          className="fill-on-surface font-headline text-[16px] font-bold"
        >
          {centerLabel}
        </text>
        {centerSublabel && (
          <text
            x="60"
            y="72"
            textAnchor="middle"
            className="fill-on-surface-variant font-label text-[9px]"
          >
            {centerSublabel}
          </text>
        )}
      </svg>

      <div className="flex-1 w-full flex flex-col gap-1.5">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center justify-between gap-2 text-body-sm">
            <span className="inline-flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: seg.color }}
                aria-hidden="true"
              />
              <span className="text-on-surface truncate">{seg.label}</span>
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {seg.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
