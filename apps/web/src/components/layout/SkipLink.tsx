export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:rounded-lg focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-inverse focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-cyan-luminous"
    >
      {label}
    </a>
  );
}
