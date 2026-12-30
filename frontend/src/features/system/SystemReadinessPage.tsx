import { useQuery } from '@tanstack/react-query';
import { checkServiceHealth } from '../../lib/apiClient';
import { env } from '../../lib/env';

interface SystemReadinessPageProps {
  moduleName: string;
}

export function SystemReadinessPage({ moduleName }: SystemReadinessPageProps) {
  const { data: statuses } = useQuery({
    queryKey: ['phase1-service-health'],
    queryFn: () =>
      Promise.all([
        checkServiceHealth('Laravel Backend API', `${env.apiBaseUrl}/health`),
        checkServiceHealth('Python AI & Hardware Service', `${env.aiServiceUrl}/health`),
      ]),
    retry: false,
  });

  return (
    <div className="max-w-5xl flex flex-col gap-lg">
      <div>
        <h1 className="font-headline text-headline-lg text-on-background">{moduleName}</h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          SFGPACS Phase 1 monorepo shell — Natural Industrial Enterprise design tokens active.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-md" aria-label="Service Connectivity">
        {(statuses ?? [
          {
            name: 'Laravel Backend API',
            url: `${env.apiBaseUrl}/health`,
            status: 'offline' as const,
            detail: 'checking',
          },
          {
            name: 'Python AI & Hardware Service',
            url: `${env.aiServiceUrl}/health`,
            status: 'offline' as const,
            detail: 'checking',
          },
        ]).map((service) => (
          <div
            key={service.name}
            className="bg-surface border border-outline rounded-lg p-md shadow-card flex flex-col gap-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-md text-on-surface">{service.name}</h2>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${
                  service.status === 'online'
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-warning-container text-on-warning-container'
                }`}
              >
                {service.status === 'online' ? 'Online' : 'Offline'}
              </span>
            </div>
            <div className="font-mono text-mono-sm text-on-surface-variant truncate">
              {service.url}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-surface border border-outline rounded-lg p-md shadow-card">
        <h2 className="font-headline text-headline-md text-on-surface">
          Security &amp; Authorization Principle
        </h2>
        <p className="font-body text-body-md text-on-surface-variant mt-sm">
          Automated ANPR and OCR services remain strictly advisory. Final factory gate access and
          barrier release require two-stage approval (Department Manager approval followed by Duty
          Security Officer 7-point verification).
        </p>
      </section>
    </div>
  );
}
