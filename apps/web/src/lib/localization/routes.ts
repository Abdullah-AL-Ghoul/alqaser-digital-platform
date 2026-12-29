import type { Locale } from '@alqaser/contracts';

export const ROUTE_KEYS = [
  'home',
  'about',
  'programs',
  'news',
  'partners',
  'gallery',
  'join',
  'contact',
  'privacy',
] as const;

export type RouteKey = (typeof ROUTE_KEYS)[number];

const PATH_MAP: Record<RouteKey, string> = {
  home: '',
  about: '/about',
  programs: '/programs',
  news: '/news',
  partners: '/partners',
  gallery: '/gallery',
  join: '/join',
  contact: '/contact',
  privacy: '/privacy',
};

export function localePath(locale: Locale, key: RouteKey, slug?: string): string {
  const base = `/${locale}${PATH_MAP[key]}`;
  if (!slug) return base;
  return `${base}/${encodeURIComponent(slug)}`;
}

/**
 * Swap the leading locale segment while preserving the current sub-path and query string.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/');
  if (segments[1] === 'ar' || segments[1] === 'en') {
    segments[1] = targetLocale;
    const result = segments.join('/');
    return result === '' ? `/${targetLocale}` : result;
  }
  return `/${targetLocale}${clean === '/' ? '' : clean}`;
}

export const STATIC_SITEMAP_ROUTES: readonly RouteKey[] = [
  'home',
  'about',
  'programs',
  'news',
  'partners',
  'gallery',
  'join',
  'contact',
] as const;
