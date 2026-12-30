'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/components/feedback/Toast';
import { cn } from '@/lib/utils/cn';

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel: string;
  toastTitle: string;
  className?: string;
  compact?: boolean;
}

/** One-click copy-to-clipboard button wired to the site ToastProvider. */
export function CopyButton({
  value,
  label,
  copiedLabel,
  toastTitle,
  className,
  compact = false,
}: CopyButtonProps) {
  const { notify } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      notify({
        title: toastTitle,
        variant: 'success',
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      notify({
        title: value,
        variant: 'info',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      title={copied ? copiedLabel : label}
      className={cn(
        'alq-pressable inline-flex items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-canvas/80 text-ink-secondary hover:bg-stone hover:text-ink cursor-pointer transition-colors',
        compact ? 'h-9 w-9 p-0' : 'min-h-10 px-3.5 text-sm font-semibold',
        copied && 'border-success-border bg-success-bg text-success-fg',
        className,
      )}
    >
      {copied ? (
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {!compact && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}
