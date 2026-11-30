/**
 * The site's languages and the helpers every page uses.
 *
 * English lives at the root (`/pricing`); every other language under its own
 * prefix (`/fr/pricing`), with the English slugs. A page is identified by its
 * English path (its "route"): `localizePath(route, lang)` gives its address in
 * a language.
 */
import { en, type Dict } from './en';
import { fr } from './fr';
import { de } from './de';
import { es } from './es';
import { SCIENCE_LANGS } from '../content/science';

export type { Dict };

/** The languages, English (the default, at the root) first. */
export const LANGS = ['en', 'fr', 'de', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

/** The languages with a prefix (every language but English). */
export const PREFIXED_LANGS = LANGS.filter((l) => l !== DEFAULT_LANG) as Exclude<Lang, 'en'>[];

/** Each language written in its own language (the footer switcher). */
export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
};

/** Open Graph locale of each language. */
export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
};

const DICTS: Record<Lang, Dict> = { en, fr, de, es };

/** The interface texts of a language. */
export function t(lang: Lang): Dict {
  return DICTS[lang];
}

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/**
 * The pages that do not exist in every language, by route prefix. Every other
 * page exists in the four languages. The Science page exists in the languages
 * whose text file exists (src/content/science/<lang>.ts, listed in
 * src/content/science/index.ts).
 */
export const PAGE_LANGS: { prefix: string; langs: readonly Lang[] }[] = [
  { prefix: '/science', langs: SCIENCE_LANGS },
];

/** The languages a route exists in (by PAGE_LANGS; every language otherwise). */
export function routeLangs(route: string): readonly Lang[] {
  const entry = PAGE_LANGS.find((p) => route === p.prefix || route.startsWith(`${p.prefix}/`));
  return entry ? entry.langs : LANGS;
}

/**
 * The address of a route in a language: `/pricing` → `/fr/pricing`, `/` → `/fr`
 * (no trailing slash). English keeps the route as it is. A hash stays at the
 * end (`/#install` → `/fr#install`).
 */
export function localizePath(route: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return route;
  const hashAt = route.indexOf('#');
  const path = hashAt >= 0 ? route.slice(0, hashAt) : route;
  const hash = hashAt >= 0 ? route.slice(hashAt) : '';
  const localized = path === '/' || path === '' ? `/${lang}` : `/${lang}${path}`;
  return localized + hash;
}

/**
 * The route (English path) of an address: `/fr/pricing` → `/pricing`,
 * `/fr` → `/`. Returns the language too.
 */
export function splitPath(pathname: string): { lang: Lang; route: string } {
  const m = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
  if (m && isLang(m[1]) && m[1] !== DEFAULT_LANG) {
    return { lang: m[1], route: m[2] || '/' };
  }
  return { lang: DEFAULT_LANG, route: pathname };
}

/**
 * A link from a page in `lang` to `route`: the route in `lang` when it exists
 * there, else the English page (a page not yet translated).
 */
export function linkTo(route: string, lang: Lang): string {
  const path = route.split('#')[0] || '/';
  return routeLangs(path).includes(lang) ? localizePath(route, lang) : route;
}

/**
 * The page's address in another language, for the language switcher: the same
 * page when it exists in `target` (`langs`), else that language's home page.
 */
export function switchPath(route: string, target: Lang, langs: readonly Lang[]): string {
  return langs.includes(target) ? localizePath(route, target) : localizePath('/', target);
}

/** The hreflang alternates of a page: one per language it exists in, then x-default (English). */
export function hreflangLinks(
  route: string,
  langs: readonly Lang[],
): { hreflang: string; path: string }[] {
  const links = LANGS.filter((l) => langs.includes(l)).map((l) => ({
    hreflang: l as string,
    path: localizePath(route, l),
  }));
  if (langs.includes(DEFAULT_LANG)) {
    links.push({ hreflang: 'x-default', path: localizePath(route, DEFAULT_LANG) });
  }
  return links;
}

/** Fills `{name}` placeholders. An unknown placeholder is left as it is. */
export function fmt(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in vars ? String(vars[key]) : whole,
  );
}

/**
 * Rewrites the internal links of a dictionary HTML text (written with English
 * addresses) to the page's language: `href="/pricing"` → `href="/fr/pricing"`.
 * External links, anchors and pages that do not exist in `lang` are left alone.
 */
export function localizeLinks(html: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return html;
  return html.replace(/href="(\/(?!\/)[^"]*)"/g, (_whole, href: string) => `href="${linkTo(href, lang)}"`);
}

/**
 * getStaticPaths of a page under `src/pages/[lang]/`: one page per prefixed
 * language (fr, de, es), English being the route at the root.
 */
export function langStaticPaths(langs: readonly Lang[] = PREFIXED_LANGS) {
  return langs
    .filter((lang) => lang !== DEFAULT_LANG)
    .map((lang) => ({ params: { lang }, props: { lang } }));
}
