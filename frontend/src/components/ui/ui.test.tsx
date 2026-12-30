import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  AdvisoryNotice,
  Button,
  DataTable,
  FilterToolbar,
  FormField,
  KpiCard,
  Modal,
  StatusBadge,
  TextInput,
  ToggleSwitch,
} from './index';

describe('SFGPACS Natural Industrial UI Library', () => {
  it('renders KPI card with tabular metric, caption, and semantic badge', () => {
    render(
      <KpiCard
        label="Vehicles Currently Inside"
        value={14}
        caption="Bay utilization 58%"
        badgeText="+4 vs avg"
        badgeTone="success"
        icon="directions_car"
      />,
    );

    expect(screen.getByText('Vehicles Currently Inside')).toBeInTheDocument();
    expect(screen.getByText('14')).toBeInTheDocument();
    expect(screen.getByText('+4 vs avg')).toBeInTheDocument();
  });

  it('renders explicit verb-object Button states and handles clicks', () => {
    const onApprove = vi.fn();
    render(
      <>
        <Button onClick={onApprove} icon="check_circle">
          Approve Entry &amp; Open Barrier
        </Button>
        <Button disabled>Locked</Button>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Approve Entry & Open Barrier/i }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Locked' })).toBeDisabled();
  });

  it('renders DataTable with rows and empty state cleanly', () => {
    const columns = [
      { key: 'plate', header: 'Plate Number', render: (r: { id: number; plate: string }) => r.plate },
      {
        key: 'status',
        header: 'Status',
        render: () => <StatusBadge tone="success">Compliant</StatusBadge>,
      },
    ];

    const { rerender } = render(
      <DataTable
        columns={columns}
        data={[{ id: 1, plate: 'WP KX-4567' }]}
        rowKey={(r) => r.id}
        caption="Registered vehicles"
      />,
    );

    expect(screen.getByText('WP KX-4567')).toBeInTheDocument();
    expect(screen.getByText('Compliant')).toBeInTheDocument();

    rerender(
      <DataTable
        columns={columns}
        data={[]}
        rowKey={(r) => r.id}
        emptyTitle="No matching vehicles"
      />,
    );
    expect(screen.getByText('No matching vehicles')).toBeInTheDocument();
  });

  it('supports FilterToolbar search and dropdown selection', () => {
    const onSearch = vi.fn();
    const onStatus = vi.fn();
    render(
      <FilterToolbar
        searchValue=""
        onSearchChange={onSearch}
        resultSummary="Showing 6 of 184 vehicles"
        filters={[
          {
            id: 'status',
            label: 'Compliance status',
            value: 'all',
            onChange: onStatus,
            options: [
              { value: 'all', label: 'All Statuses' },
              { value: 'compliant', label: 'Compliant' },
            ],
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'KX-4567' } });
    expect(onSearch).toHaveBeenCalledWith('KX-4567');

    fireEvent.change(screen.getByLabelText('Compliance status'), { target: { value: 'compliant' } });
    expect(onStatus).toHaveBeenCalledWith('compliant');
  });

  it('renders accessible FormField error, ToggleSwitch, AdvisoryNotice, and Modal', () => {
    const onToggle = vi.fn();
    const onClose = vi.fn();
    render(
      <>
        <FormField id="plate" label="Plate Number" required error="Plate number is required">
          <TextInput id="plate" hasError />
        </FormField>
        <ToggleSwitch
          id="two-stage"
          label="Enforce Two-Stage Approval"
          checked={true}
          onChange={onToggle}
        />
        <AdvisoryNotice tone="privacy" title="Privacy Notice">
          NIC numbers are masked (81245****V) in general listings.
        </AdvisoryNotice>
        <Modal open={true} title="Confirm Override" onClose={onClose}>
          Supervisor reason required.
        </Modal>
      </>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Plate number is required');
    fireEvent.click(screen.getByRole('switch'));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
