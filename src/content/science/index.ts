/**
 * The Science page's text, by language. A language has a Science page as soon
 * as its file is listed here: `SCIENCE_LANGS` feeds `PAGE_LANGS`
 * (src/i18n/index.ts), the `[lang]` route's getStaticPaths and the hreflang
 * links. English is the authority (./en.ts).
 */
import type { Lang } from '../../i18n';
import type { ScienceContent } from './types';
import { en } from './en';
import { fr } from './fr';
import { de } from './de';
import { es } from './es';

export type { ScienceBlock, ScienceContent, ScienceSection } from './types';

export const SCIENCE_CONTENT: Partial<Record<Lang, ScienceContent>> & { en: ScienceContent } = { en, fr, de, es };

/** The languages the Science page exists in, in the site's order. */
export const SCIENCE_LANGS: readonly Lang[] = (['en', 'fr', 'de', 'es'] as const).filter(
  (l) => SCIENCE_CONTENT[l] !== undefined,
);

/** The Science page's text in a language (it must exist there). */
export function scienceContent(lang: Lang): ScienceContent {
  const c = SCIENCE_CONTENT[lang];
  if (!c) throw new Error(`No Science page in ${lang}`);
  return c;
}
