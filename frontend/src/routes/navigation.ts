export interface NavItem {
  label: string;
  path: string;
  icon: string;
  badgeTone?: 'sand' | 'danger';
  badgeCount?: number;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const SIDEBAR_NAVIGATION: NavSection[] = [
  {
    title: 'Operations',
    items: [
      { label: 'Dashboard', path: '/', icon: 'dashboard' },
      { label: 'Gate Operations', path: '/gate-operations', icon: 'security' },
      { label: 'Live Monitoring', path: '/live-monitoring', icon: 'videocam' },
    ],
  },
  {
    title: 'Fleet & Passes',
    items: [
      { label: 'Vehicle Management', path: '/vehicles', icon: 'local_shipping' },
      { label: 'Driver Management', path: '/drivers', icon: 'badge' },
      { label: 'Gate Pass Management', path: '/gate-passes', icon: 'qr_code_2' },
      { label: 'Approvals', path: '/approvals', icon: 'task_alt', badgeTone: 'sand' },
      { label: 'Goods & Deliveries', path: '/goods-deliveries', icon: 'inventory_2' },
      { label: 'Weighbridge', path: '/weighbridge', icon: 'scale' },
      { label: 'Visitor Management', path: '/visitors', icon: 'group' },
      { label: 'Vehicle Inside Monitoring', path: '/vehicles-inside', icon: 'directions_car' },
    ],
  },
  {
    title: 'Security & Admin',
    items: [
      { label: 'Security Alerts', path: '/security-alerts', icon: 'warning', badgeTone: 'danger' },
      { label: 'Blacklist Management', path: '/blacklist', icon: 'block' },
      { label: 'Reports & Analytics', path: '/reports', icon: 'bar_chart' },
      { label: 'User Management', path: '/users', icon: 'manage_accounts' },
      { label: 'Audit Logs', path: '/audit-logs', icon: 'history' },
      { label: 'System Settings', path: '/settings', icon: 'settings' },
    ],
  },
];
