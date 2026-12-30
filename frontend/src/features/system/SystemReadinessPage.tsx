import { useQuery } from '@tanstack/react-query';
import { AdvisoryNotice, Card, CardHeader, KpiCard, StatusBadge } from '../../components/ui';
import { checkServiceHealth } from '../../lib/apiClient';
import { env } from '../../lib/env';

interface SystemReadinessPageProps {
  moduleName: string;
}

export function SystemReadinessPage({ moduleName }: SystemReadinessPageProps) {
  const { data: statuses } = useQuery({
    queryKey: ['system-service-health'],
    queryFn: () =>
      Promise.all([
        checkServiceHealth('Laravel Backend API', `${env.apiBaseUrl}/health`),
        checkServiceHealth('Python AI & Hardware Service', `${env.aiServiceUrl}/health`),
      ]),
    retry: false,
  });

  const serviceList = statuses ?? [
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
  ];

  const onlineCount = serviceList.filter((s) => s.status === 'online').length;

  return (
    <div className="max-w-6xl flex flex-col gap-lg">
      <div>
        <h1 className="font-headline text-headline-lg text-on-background">{moduleName}</h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          SFGPACS Natural Industrial Enterprise Platform — Local Factory LAN Deployment.
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md" aria-label="Platform Readiness">
        <KpiCard
          label="Core LAN Services"
          value={`${onlineCount} / ${serviceList.length}`}
          caption="Backend & AI Hardware Bridge"
          badgeText={onlineCount === serviceList.length ? 'All Online' : 'Check Services'}
          badgeTone={onlineCount === serviceList.length ? 'success' : 'warning'}
          icon="dns"
        />
        <KpiCard
          label="Factory Gates Configured"
          value={4}
          caption="G-01 Main · G-02 Goods · G-03 · G-04"
          badgeText="LAN Ready"
          badgeTone="primary"
          icon="fence"
        />
        <KpiCard
          label="Database Schema"
          value="31 Tables"
          caption="MySQL 8.0 InnoDB Architecture"
          badgeText="Normalized"
          badgeTone="success"
          icon="database"
        />
        <KpiCard
          label="Security Governance"
          value="2-Stage"
          caption="Manager Approval + Officer Verify"
          badgeText="Enforced"
          badgeTone="sand"
          icon="verified_user"
        />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-md" aria-label="Service Connectivity">
        {serviceList.map((service) => (
          <Card key={service.name} padding="md" className="flex flex-col gap-sm">
            <CardHeader
              title={service.name}
              actions={
                <StatusBadge tone={service.status === 'online' ? 'success' : 'warning'} dot>
                  {service.status === 'online' ? 'Online' : 'Offline'}
                </StatusBadge>
              }
            />
            <div className="font-mono text-mono-sm text-on-surface-variant truncate">
              {service.url}
            </div>
          </Card>
        ))}
      </section>

      <AdvisoryNotice tone="privacy" title="Security & Authorization Principle">
        Automated ANPR and OCR services remain strictly advisory. Final factory gate access and
        barrier release require two-stage approval (Department Manager approval followed by Duty
        Security Officer 7-point verification). National ID numbers are masked in general screens.
      </AdvisoryNotice>
    </div>
  );
}
