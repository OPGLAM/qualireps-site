/**
 * The guide pages of every language: which guide exists in which language
 * (same `exercise_id` = same guide), for the routes and the hreflang links.
 */
import { getCollection } from 'astro:content';
import { LANGS, type Lang } from '../i18n';
import { ficheSlug, type FormEntry } from './content';

/** The guides of a language. */
export async function getGuides(lang: Lang): Promise<FormEntry[]> {
  switch (lang) {
    case 'fr':
      return getCollection('forms_fr');
    case 'de':
      return getCollection('forms_de');
    case 'es':
      return getCollection('forms_es');
    default:
      return getCollection('forms_en');
  }
}

export type GuidePageProps = {
  entry: FormEntry;
  all: FormEntry[];
  lang: Lang;
  /** The languages this guide exists in. */
  langs: Lang[];
};

/** For each slug, the languages it exists in. */
export async function guideLanguages(): Promise<Map<string, Lang[]>> {
  const bySlug = new Map<string, Lang[]>();
  for (const lang of LANGS) {
    for (const entry of await getGuides(lang)) {
      const slug = ficheSlug(entry);
      bySlug.set(slug, [...(bySlug.get(slug) ?? []), lang]);
    }
  }
  return bySlug;
}

/** getStaticPaths of the guide pages of one language. */
export async function guideStaticPaths(lang: Lang) {
  const entries = await getGuides(lang);
  const langsBySlug = await guideLanguages();
  return entries.map((entry) => {
    const props: GuidePageProps = {
      entry,
      all: entries,
      lang,
      langs: langsBySlug.get(ficheSlug(entry)) ?? [lang],
    };
    return lang === 'en'
      ? { params: { slug: ficheSlug(entry) }, props }
      : { params: { lang, slug: ficheSlug(entry) }, props };
  });
}
