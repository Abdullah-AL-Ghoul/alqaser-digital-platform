'use client';

import * as React from 'react';
import Link from 'next/link';
import { z } from 'zod';
import { AlertTriangle, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import {
  APPLICATION_VALIDATION,
  type ApplicationRequestType,
  type Locale,
} from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { localePath } from '@/lib/localization/routes';
import {
  getApplicationSubmissionMode,
  submitApplicationRequest,
} from '@/lib/api/applicationsApi';
import { isApiClientError } from '@/lib/api/errors';
import { Button } from '@/components/buttons/Button';
import { StatusBadge } from '@/components/brand/StatusBadge';
import {
  CheckboxField,
  FormField,
  TextArea,
  TextInput,
} from '@/components/forms/FormFields';
import { cn } from '@/lib/utils/cn';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  details?: string;
  privacyAcknowledged?: string;
}

interface ApplicationFormClientProps {
  locale: Locale;
  dict: UiDictionary;
  initialType?: ApplicationRequestType;
  initialProgramSlug?: string;
  availablePrograms?: Array<{ slug: string; title: string }>;
}

export function ApplicationFormClient({
  locale,
  dict,
  initialType = 'student',
  initialProgramSlug,
  availablePrograms = [],
}: ApplicationFormClientProps) {
  const mode = getApplicationSubmissionMode();
  const [type, setType] = React.useState<ApplicationRequestType>(initialType);
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [details, setDetails] = React.useState('');
  const [programSlug, setProgramSlug] = React.useState(initialProgramSlug ?? '');
  const [privacyAcknowledged, setPrivacyAcknowledged] = React.useState(false);

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [receipt, setReceipt] = React.useState<{
    referenceCode: string;
    mode: 'live' | 'dev_mock';
  } | null>(null);

  const schema = React.useMemo(
    () =>
      z.object({
        fullName: z
          .string()
          .trim()
          .min(1, dict.join.errors.fullNameRequired)
          .min(APPLICATION_VALIDATION.fullNameMin, dict.join.errors.fullNameShort)
          .max(APPLICATION_VALIDATION.fullNameMax, dict.join.errors.fullNameLong),
        email: z
          .string()
          .trim()
          .min(1, dict.join.errors.emailRequired)
          .email(dict.join.errors.emailInvalid),
        phone: z
          .string()
          .trim()
          .min(1, dict.join.errors.phoneRequired)
          .regex(APPLICATION_VALIDATION.phonePattern, dict.join.errors.phoneInvalid),
        details: z
          .string()
          .trim()
          .max(APPLICATION_VALIDATION.detailsMax, dict.join.errors.detailsTooLong),
        privacyAcknowledged: z
          .boolean()
          .refine((val) => val === true, { message: dict.join.errors.privacyRequired }),
      }),
    [dict.join.errors],
  );

  const validate = (): boolean => {
    const parsed = schema.safeParse({
      fullName,
      email,
      phone,
      details,
      privacyAcknowledged,
    });
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const next: FormErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof FormErrors | undefined;
      if (key && !next[key]) {
        next[key] = issue.message;
      }
    }
    setErrors(next);
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    // No API configured yet: hand the request to WhatsApp with a prefilled message.
    if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
      const ar = locale === 'ar';
      const program = availablePrograms.find((p) => p.slug === programSlug);
      const title = program ? (program as { title?: unknown }).title : undefined;
      const lines = [
        type === 'student' ? (ar ? 'طلب التحاق طالب' : 'Student application') : (ar ? 'طلب شراكة' : 'Partnership request'),
        `${ar ? 'الاسم' : 'Name'}: ${fullName.trim()}`,
        `${ar ? 'الجوال' : 'Phone'}: ${phone.trim()}`,
        type === 'student' && programSlug
          ? `${ar ? 'البرنامج' : 'Programme'}: ${typeof title === 'string' ? title : programSlug}`
          : '',
        details.trim() ? `${ar ? 'التفاصيل' : 'Details'}: ${details.trim()}` : '',
      ].filter(Boolean);
      window.location.href = `https://wa.me/972567793668?text=${encodeURIComponent(lines.join('\n'))}`;
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitApplicationRequest({
        type,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        details: details.trim(),
        ...(type === 'student' && programSlug ? { programSlug } : {}),
        privacyAcknowledged,
      });
      setReceipt({
        referenceCode: res.data.referenceCode,
        mode: res.data.mode,
      });
    } catch (err) {
      if (isApiClientError(err)) {
        switch (err.code) {
          case 'ENDPOINT_UNAVAILABLE':
            setSubmitError(dict.join.errors.endpointUnavailable);
            break;
          case 'NETWORK_ERROR':
            setSubmitError(dict.join.errors.networkError);
            break;
          case 'TIMEOUT':
            setSubmitError(dict.join.errors.timeout);
            break;
          case 'RATE_LIMITED':
            setSubmitError(dict.join.errors.rateLimited);
            break;
          default:
            setSubmitError(err.message || dict.join.errors.generic);
        }
      } else {
        setSubmitError(dict.join.errors.generic);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setDetails('');
    setPrivacyAcknowledged(false);
    setErrors({});
    setSubmitError(null);
  };

  if (receipt) {
    const isMock = receipt.mode === 'dev_mock';
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-success-border bg-surface p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success-fg border border-success-border">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              {isMock ? dict.join.successDevMockTitle : dict.join.successTitle}
            </h2>
            {isMock && (
              <StatusBadge variant="warning" icon="warning">
                DEV MOCK
              </StatusBadge>
            )}
          </div>
        </div>
        <p className="text-base text-ink-secondary leading-relaxed">
          {dict.join.successBody.replace('{ref}', receipt.referenceCode)}
        </p>
        {isMock && (
          <div className="rounded-xl border border-warning-border bg-warning-bg p-4 text-sm text-warning-fg leading-relaxed">
            {dict.join.successMockWarning}
          </div>
        )}
        <Button variant="outline" onClick={handleReset}>
          {dict.join.submitAnother}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Integration honesty banner (never pretends backend exists when unconfigured) */}
      {mode === 'unconfigured' && (
        <div
          role="note"
          className="rounded-xl border border-info-border bg-info-bg p-4 sm:p-5 flex items-start gap-3 text-info-fg"
        >
          <Info className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-sm leading-relaxed">
            <p className="font-semibold">{dict.join.apiUnconfiguredTitle}</p>
            <p>{dict.join.apiUnconfiguredBody}</p>
          </div>
        </div>
      )}

      {mode === 'dev_mock' && (
        <div
          role="note"
          className="rounded-xl border border-warning-border bg-warning-bg p-4 sm:p-5 flex items-start gap-3 text-warning-fg"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-sm leading-relaxed">
            <p className="font-semibold">{dict.join.apiDevMockTitle}</p>
            <p>{dict.join.apiDevMockBody}</p>
          </div>
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-sm space-y-6"
      >
        {/* Request type selector */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink">{dict.join.typeLabel}</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              [
                {
                  value: 'student' as const,
                  title: dict.join.typeStudent,
                  hint: dict.join.typeStudentHint,
                },
                {
                  value: 'partner' as const,
                  title: dict.join.typePartner,
                  hint: dict.join.typePartnerHint,
                },
              ] as const
            ).map((option) => {
              const selected = type === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    'flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors duration-150',
                    selected
                      ? 'border-brand bg-brand-soft/60 text-ink'
                      : 'border-line-strong bg-canvas/60 text-ink-secondary hover:bg-stone/70',
                  )}
                >
                  <input
                    type="radio"
                    name="requestType"
                    value={option.value}
                    checked={selected}
                    onChange={() => setType(option.value)}
                    className="mt-1 h-4 w-4 accent-brand shrink-0 cursor-pointer"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-ink">{option.title}</span>
                    <span className="text-xs text-ink-muted leading-relaxed">{option.hint}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {type === 'student' && availablePrograms.length > 0 && (
          <FormField id="programSlug" label={dict.join.programLabel}>
            {(props) => (
              <select
                {...props}
                value={programSlug}
                onChange={(e) => setProgramSlug(e.target.value)}
                className="w-full min-h-11 rounded-lg border border-line-strong bg-surface px-3.5 text-[15px] text-ink"
              >
                <option value="">{dict.programs.filterAll}</option>
                {availablePrograms.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
            )}
          </FormField>
        )}

        <FormField
          id="fullName"
          label={dict.join.fullNameLabel}
          required
          hint={dict.join.fullNameHint}
          error={errors.fullName}
        >
          {(props) => (
            <TextInput
              {...props}
              type="text"
              autoComplete="name"
              value={fullName}
              maxLength={APPLICATION_VALIDATION.fullNameMax}
              placeholder={dict.join.fullNamePlaceholder}
              hasError={Boolean(errors.fullName)}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
            />
          )}
        </FormField>

        <FormField
          id="email"
          label={dict.join.emailLabel}
          required
          hint={dict.join.emailHint}
          error={errors.email}
        >
          {(props) => (
            <TextInput
              {...props}
              type="email"
              inputMode="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              placeholder={dict.join.emailPlaceholder}
              hasError={Boolean(errors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
          )}
        </FormField>

        <FormField
          id="phone"
          label={dict.join.phoneLabel}
          required
          hint={dict.join.phoneHint}
          error={errors.phone}
        >
          {(props) => (
            <TextInput
              {...props}
              type="tel"
              dir="ltr"
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              maxLength={16}
              placeholder={dict.join.phonePlaceholder}
              hasError={Boolean(errors.phone)}
              className="alq-tabular text-start"
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
            />
          )}
        </FormField>

        <FormField
          id="details"
          label={dict.join.detailsLabel}
          hint={dict.join.detailsHint}
          error={errors.details}
          meta={dict.join.charCount.replace('{count}', String(details.length))}
        >
          {(props) => (
            <TextArea
              {...props}
              rows={4}
              value={details}
              maxLength={APPLICATION_VALIDATION.detailsMax}
              placeholder={
                type === 'student'
                  ? dict.join.detailsStudentPlaceholder
                  : dict.join.detailsPartnerPlaceholder
              }
              hasError={Boolean(errors.details)}
              onChange={(e) => {
                setDetails(e.target.value);
                if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
              }}
            />
          )}
        </FormField>

        <CheckboxField
          id="privacyAcknowledged"
          checked={privacyAcknowledged}
          onChange={(checked) => {
            setPrivacyAcknowledged(checked);
            if (errors.privacyAcknowledged) {
              setErrors((prev) => ({ ...prev, privacyAcknowledged: undefined }));
            }
          }}
          error={errors.privacyAcknowledged}
          label={
            <>
              {dict.join.privacyLabel}{' '}
              <Link
                href={localePath(locale, 'privacy')}
                className="text-brand font-medium underline underline-offset-4 hover:text-brand-hover"
              >
                {dict.join.privacyLinkText}
              </Link>
            </>
          }
        />

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-danger-border bg-danger-bg p-4 flex items-start gap-3 text-sm text-danger-fg"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{submitError}</p>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line">
          <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-ink" aria-hidden="true" />
            <span>{dict.join.ruleTitle}</span>
          </p>
          <Button type="submit" size="lg" loading={submitting} className="sm:min-w-48">
            {submitting
              ? dict.join.submittingButton
              : process.env.NEXT_PUBLIC_API_BASE_URL
                ? dict.join.submitButton
                : locale === 'ar' ? 'أرسل عبر واتساب' : 'Send via WhatsApp'}
          </Button>
        </div>
      </form>
    </div>
  );
}
