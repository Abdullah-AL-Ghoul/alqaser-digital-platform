'use client';

import { DirectionProvider } from '@radix-ui/react-direction';

export function DirectionShell({
  dir,
  children,
}: {
  dir: 'rtl' | 'ltr';
  children: React.ReactNode;
}) {
  return <DirectionProvider dir={dir}>{children}</DirectionProvider>;
}
