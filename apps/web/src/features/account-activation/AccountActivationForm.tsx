'use client';

import { useState } from 'react';
import type { UiDictionary } from '@/content/ar/ui';
import { FormField, TextInput } from '@/components/forms/FormFields';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';

export function AccountActivationForm({ dict }: { dict: UiDictionary }) {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [passwordError, setPasswordError] = useState<string>();
  const [confirmationError, setConfirmationError] = useState<string>();
  const [complete, setComplete] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError(undefined);
    setConfirmationError(undefined);

    if (!password) {
      setPasswordError(dict.platform.activationPasswordRequired);
      return;
    }
    if (password.length < 10) {
      setPasswordError(dict.platform.activationPasswordShort);
      return;
    }
    if (password !== confirmation) {
      setConfirmationError(dict.platform.activationPasswordMismatch);
      return;
    }

    // Deliberately no fetch, cookie, persistence, token validation, or account creation.
    setPassword('');
    setConfirmation('');
    setComplete(true);
  };

  return (
    <section className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <form noValidate onSubmit={submit} className="space-y-5">
        <FormField id="activation-password" label={dict.platform.activationPasswordLabel} required hint={dict.platform.activationPasswordHint} error={passwordError}>
          {(props) => (
            <TextInput
              {...props}
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          )}
        </FormField>
        <FormField id="activation-confirmation" label={dict.platform.activationConfirmLabel} required error={confirmationError}>
          {(props) => (
            <TextInput
              {...props}
              type="password"
              autoComplete="new-password"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
            />
          )}
        </FormField>
        <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-ink-inverse transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto">
          {dict.platform.activationSubmit}
        </button>
      </form>

      {complete && (
        <div role="status" className="space-y-2 rounded-xl border border-success-border bg-success-bg p-4">
          <h2 className="font-display font-bold text-success-fg">{dict.platform.activationCompleteTitle}</h2>
          <p className="text-sm leading-7 text-success-fg">{dict.platform.activationCompleteBody}</p>
        </div>
      )}
    </section>
  );
}
