/**
 * The legal pages (lot L5, extended to German and Spanish): Terms, Privacy,
 * Refund (website and Google Play) and the Legal notice. The text of each is
 * a repo-root markdown file — `TERMS.md` (English), `TERMS.fr.md`,
 * `TERMS.de.md`, `TERMS.es.md`… — the single source the app also copies
 * (qualireps-v2 `npm run sync-legal`). A page exists in a language when its
 * file does.
 */
import type { MarkdownInstance } from 'astro';
import { LANGS, type Lang } from '../i18n';

export type LegalDoc = 'terms' | 'privacy' | 'refund' | 'androidRefund' | 'notice';

/** Each legal page: its file name (without language and extension) and its route. */
export const LEGAL_DOCS: Record<LegalDoc, { file: string; route: string }> = {
  terms: { file: 'TERMS', route: '/terms' },
  privacy: { file: 'PRIVACY', route: '/privacy' },
  refund: { file: 'REFUND', route: '/refund' },
  androidRefund: { file: 'REFUND-ANDROID', route: '/android/refund' },
  notice: { file: 'LEGAL', route: '/legal' },
};

// Lazy: the keys tell which files exist without loading them (so the tests
// can read them too); a page loads its own file.
const modules = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  '../../{TERMS,PRIVACY,REFUND,REFUND-ANDROID,LEGAL}*.md',
);

/** The file name of a legal page in a language: `TERMS.md`, `TERMS.fr.md`… */
export function legalFileName(doc: LegalDoc, lang: Lang): string {
  const { file } = LEGAL_DOCS[doc];
  return lang === 'en' ? `${file}.md` : `${file}.${lang}.md`;
}

/** True when the legal page has its file in that language. */
export function hasLegalPage(doc: LegalDoc, lang: Lang): boolean {
  return `../../${legalFileName(doc, lang)}` in modules;
}

/** The rendered markdown of a legal page in a language, or null when its file does not exist. */
export async function legalModule(
  doc: LegalDoc,
  lang: Lang,
): Promise<MarkdownInstance<Record<string, unknown>> | null> {
  const load = modules[`../../${legalFileName(doc, lang)}`];
  return load ? load() : null;
}

/** The languages a legal page exists in (its files), English first. */
export function legalLangs(doc: LegalDoc): Lang[] {
  return LANGS.filter((lang) => hasLegalPage(doc, lang));
}

/** getStaticPaths of a legal page under /[lang]/: every language but English that has the file. */
export function legalStaticPaths(doc: LegalDoc) {
  return legalLangs(doc)
    .filter((lang) => lang !== 'en')
    .map((lang) => ({ params: { lang }, props: { lang } }));
}
