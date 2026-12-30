'use client';

import * as React from 'react';
import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

type ToastVariant = 'info' | 'success' | 'error';

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  notify: (toast: Omit<ToastItem, 'id'>) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({
  children,
  dismissLabel,
}: {
  children: React.ReactNode;
  dismissLabel: string;
}) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef<Map<string, number>>(new Map());

  const dismiss = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const notify = React.useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      setItems((prev) => {
        const next = [...prev, { ...toast, id }];
        if (next.length > 3) {
          const evicted = next.slice(0, next.length - 3);
          for (const old of evicted) {
            const oldTimer = timersRef.current.get(old.id);
            if (oldTimer !== undefined) {
              window.clearTimeout(oldTimer);
              timersRef.current.delete(old.id);
            }
          }
          return next.slice(-3);
        }
        return next;
      });
      const timer = window.setTimeout(() => dismiss(id), 4500);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-20 md:bottom-5 inset-x-4 sm:inset-x-auto sm:inset-inline-end-5 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none"
      >
        {items.map((item) => {
          const tone =
            item.variant === 'success'
              ? 'bg-success-bg border-success-border text-success-fg'
              : item.variant === 'error'
                ? 'bg-danger-bg border-danger-border text-danger-fg'
                : 'bg-navy border-navy-border text-ink-inverse';
          const Icon =
            item.variant === 'success'
              ? CheckCircle2
              : item.variant === 'error'
                ? AlertCircle
                : Info;
          const isError = item.variant === 'error';

          return (
            <div
              key={item.id}
              role={isError ? 'alert' : 'status'}
              aria-live={isError ? 'assertive' : 'polite'}
              className={cn(
                'alq-toast-in pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-md backdrop-blur-sm',
                tone,
              )}
            >
              <Icon className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 text-sm">
                <p className="font-semibold">{item.title}</p>
                {item.description && <p className="mt-0.5 opacity-90">{item.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label={dismissLabel}
                className="p-1 rounded hover:bg-black/10 cursor-pointer shrink-0 transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return ctx;
}
