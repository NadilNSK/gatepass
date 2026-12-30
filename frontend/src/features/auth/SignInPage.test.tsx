import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SignInPage } from './SignInPage';

describe('SignInPage', () => {
  it('validates required credentials and submits terminal selection payload', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<SignInPage onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole('button', { name: /Sign In to SFGPACS/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Enter both your employee ID or email/i);
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/Employee ID or Email/i), {
      target: { value: 'EMP-0001' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'SecurePass!2026' },
    });
    fireEvent.change(screen.getByLabelText(/Assigned Gate Terminal/i), {
      target: { value: 'G-02' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In to SFGPACS/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        login: 'EMP-0001',
        password: 'SecurePass!2026',
        gateCode: 'G-02',
        rememberTerminal: true,
      });
    });
  });
});
