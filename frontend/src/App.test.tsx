import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';
import { SIDEBAR_NAVIGATION } from './routes/navigation';

vi.mock('./lib/apiClient', async () => {
  const actual = await vi.importActual<typeof import('./lib/apiClient')>('./lib/apiClient');
  return {
    ...actual,
    checkServiceHealth: vi.fn(async (name: string, url: string) => ({
      name,
      url,
      status: 'online' as const,
      detail: 'ok',
    })),
  };
});

function renderAt(path = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[path]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('SFGPACS Phase 1 Frontend Shell', () => {
  it('renders all 17 authenticated navigation modules across 3 sections', async () => {
    renderAt('/');
    expect(screen.getByText('Operations')).toBeInTheDocument();
    expect(screen.getByText('Fleet & Passes')).toBeInTheDocument();
    expect(screen.getByText('Security & Admin')).toBeInTheDocument();

    const totalItems = SIDEBAR_NAVIGATION.reduce((sum, sec) => sum + sec.items.length, 0);
    expect(totalItems).toBe(17);

    expect(screen.getByRole('link', { name: /Gate Operations/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Audit Logs/i })).toBeInTheDocument();

    const onlineBadges = await screen.findAllByText('Online');
    expect(onlineBadges).toHaveLength(2);
  });

  it('collapses and expands the persistent left sidebar', () => {
    renderAt('/gate-operations');
    expect(screen.getByRole('heading', { name: 'Gate Operations' })).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: 'Toggle sidebar' });
    fireEvent.click(toggleButton);
    expect(screen.queryByText('Operations')).not.toBeInTheDocument();

    fireEvent.click(toggleButton);
    expect(screen.getByText('Operations')).toBeInTheDocument();
  });
});
