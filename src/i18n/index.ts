import { en } from './en';
import { hi } from './hi';

export type Lang = 'en' | 'hi';
export type Translations = typeof en;

export const translations: Record<Lang, Translations> = { en, hi };

export function getTranslations(lang: Lang): Translations {
  return translations[lang] ?? en;
}
