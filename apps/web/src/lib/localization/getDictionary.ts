import type { Locale } from '@alqaser/contracts';
import { arDictionary, type UiDictionary } from '@/content/ar/ui';
import { enDictionary } from '@/content/en/ui';

export function getDictionary(locale: Locale): UiDictionary {
  return locale === 'en' ? enDictionary : arDictionary;
}
