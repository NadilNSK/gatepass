import { useState, type FormEvent } from 'react';
import { Button, FormField, SelectInput, StatusBadge, TextInput } from '../../components/ui';

export interface SignInFormPayload {
  login: string;
  password: string;
  gateCode: string;
  rememberTerminal: boolean;
}

export interface SignInPageProps {
  onSubmit?: (payload: SignInFormPayload) => Promise<void> | void;
  lanStatusLabel?: string;
  lanOnline?: boolean;
  errorMessage?: string | null;
}

const DEFAULT_TERMINALS = [
  { code: 'G-01', label: 'Main Gate (G-01) — Security Console' },
  { code: 'G-02', label: 'Goods Entrance (G-02) — Receiving' },
  { code: 'G-03', label: 'Staff Vehicle Gate (G-03)' },
  { code: 'G-04', label: 'Dispatch Gate (G-04) — Weighbridge' },
  { code: 'OFFICE', label: 'Administration / Manager Office' },
];

export function SignInPage({
  onSubmit,
  lanStatusLabel = 'Factory LAN · Local Server Online',
  lanOnline = true,
  errorMessage = null,
}: SignInPageProps) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [gateCode, setGateCode] = useState('G-01');
  const [rememberTerminal, setRememberTerminal] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!login.trim() || !password) {
      setValidationError('Enter both your employee ID or email and your password.');
      return;
    }
    setValidationError(null);
    if (!onSubmit) return;

    try {
      setSubmitting(true);
      await onSubmit({
        login: login.trim(),
        password,
        gateCode,
        rememberTerminal,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const displayError = errorMessage ?? validationError;

  return (
    <div className="min-h-screen flex flex-col justify-between p-md md:p-lg bg-background text-on-background">
      {/* Top LAN Status Strip */}
      <header className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center shadow-card">
            <span className="material-symbols-outlined text-[22px] text-sand" aria-hidden="true">
              verified_user
            </span>
          </div>
          <div>
            <div className="font-headline text-title-md text-on-surface leading-tight">SFGPACS</div>
            <div className="font-body text-body-sm text-on-surface-variant leading-tight">
              Smart Factory Vehicle Gate Pass &amp; Access Control
            </div>
          </div>
        </div>
        <StatusBadge tone={lanOnline ? 'success' : 'warning'} dot size="sm">
          {lanStatusLabel}
        </StatusBadge>
      </header>

      {/* Centered Login Card */}
      <main className="max-w-md w-full mx-auto my-lg">
        <div className="bg-surface border border-outline rounded-xl shadow-card p-lg md:p-xl flex flex-col gap-lg">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Operator &amp; Manager Sign In
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Sign in with your factory employee credentials and select your assigned gate terminal.
            </p>
          </div>

          {displayError && (
            <div
              role="alert"
              className="p-3 rounded bg-danger-container border border-danger/30 text-on-danger-container font-body text-body-sm flex items-start gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-danger shrink-0" aria-hidden="true">
                error
              </span>
              <span>{displayError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
            <FormField id="sfgpacs-login" label="Employee ID or Email" required>
              <TextInput
                id="sfgpacs-login"
                type="text"
                autoComplete="username"
                placeholder="e.g. EMP-1042 or officer@factory.local"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
              />
            </FormField>

            <FormField id="sfgpacs-password" label="Password" required>
              <TextInput
                id="sfgpacs-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormField>

            <FormField id="sfgpacs-gate-terminal" label="Assigned Gate Terminal">
              <SelectInput
                id="sfgpacs-gate-terminal"
                value={gateCode}
                onChange={(e) => setGateCode(e.target.value)}
              >
                {DEFAULT_TERMINALS.map((terminal) => (
                  <option key={terminal.code} value={terminal.code}>
                    {terminal.label}
                  </option>
                ))}
              </SelectInput>
            </FormField>

            <div className="flex flex-wrap items-center justify-between gap-2 text-body-sm">
              <label className="inline-flex items-center gap-2 text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberTerminal}
                  onChange={(e) => setRememberTerminal(e.target.checked)}
                  className="rounded border-outline-variant text-primary focus:ring-primary"
                />
                <span>Remember terminal assignment</span>
              </label>
              <span className="text-on-surface-variant font-mono text-mono-sm">
                Shift: Day (06:00–18:00)
              </span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon="login"
              fullWidth
              loading={submitting}
            >
              Sign In to SFGPACS
            </Button>
          </form>

          <div className="p-3 rounded bg-surface-container-low border border-outline flex items-start gap-2.5 text-body-sm text-on-surface-variant">
            <span
              className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              lock
            </span>
            <span>
              All authentication events and barrier overrides are recorded in the factory security
              audit log.
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-sm text-body-sm text-on-surface-variant border-t border-outline pt-md">
        <span>SFGPACS v1.0 · Local Factory Network Deployment</span>
        <span>For credential resets, contact Plant IT Security (Ext. 4100)</span>
      </footer>
    </div>
  );
}
