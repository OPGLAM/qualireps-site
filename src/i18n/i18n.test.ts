/**
 * The site's languages (lot i18n 2): the dictionaries, the addresses of a page
 * in each language, its hreflang set, and the dictionary texts' placeholders
 * and links.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  LANGS,
  LANG_NAMES,
  OG_LOCALES,
  PREFIXED_LANGS,
  fmt,
  hreflangLinks,
  langStaticPaths,
  linkTo,
  localizeLinks,
  localizePath,
  routeLangs,
  splitPath,
  switchPath,
  t,
} from '.';
import { en } from './en';

/** Every leaf of a dictionary, with its key path. */
function leaves(value: unknown, at = ''): [string, unknown][] {
  if (typeof value === 'string') return [[at, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${at}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, at ? `${at}.${k}` : k));
  }
  return [[at, value]];
}

/** The shape of a dictionary: every key path, and each list's length. */
function shape(value: unknown, at = ''): string[] {
  if (typeof value === 'string') return [at];
  if (Array.isArray(value)) return [`${at}#${value.length}`, ...value.flatMap((v, i) => shape(v, `${at}[${i}]`))];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => shape(v, at ? `${at}.${k}` : k));
  }
  return [`${at}:${typeof value}`];
}

/** Placeholders of a text: `{name}`. */
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('dictionaries', () => {
  it('four languages, English first, each with its own name and og:locale', () => {
    expect([...LANGS]).toEqual(['en', 'fr', 'de', 'es']);
    expect([...PREFIXED_LANGS]).toEqual(['fr', 'de', 'es']);
    expect(LANG_NAMES).toEqual({ en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español' });
    expect(OG_LOCALES).toEqual({ en: 'en_US', fr: 'fr_FR', de: 'de_DE', es: 'es_ES' });
  });

  for (const lang of LANGS) {
    it(`${lang}: the same keys and list lengths as English`, () => {
      expect(shape(t(lang))).toEqual(shape(en));
    });

    it(`${lang}: no empty value (except the blank lines of the e-mail)`, () => {
      for (const [key, value] of leaves(t(lang))) {
        expect(typeof value, key).toBe('string');
        if (key.startsWith('email.lines[')) continue;
        expect((value as string).trim(), key).not.toBe('');
      }
    });

    it(`${lang}: no text writes a price — it is the {price} placeholder (src/lib/site.ts)`, () => {
      for (const [key, value] of leaves(t(lang))) {
        if (key.endsWith('freeAmount')) continue; // "0 €", the free tier
        expect(value as string, key).not.toMatch(/\d+[.,]\d{2}\s?€|€\s?\d/);
      }
    });

    it(`${lang}: the same placeholders as English in every text`, () => {
      const ref = new Map(leaves(en));
      for (const [key, value] of leaves(t(lang))) {
        expect(placeholders(value as string), key).toEqual(placeholders(ref.get(key) as string));
      }
    });
  }

  it('the e-mail keeps its key and refund-page placeholders', () => {
    for (const lang of LANGS) {
      const body = t(lang).email.lines.join('\n');
      expect(body, lang).toContain('{key}');
      expect(body, lang).toContain('{refundUrl}');
    }
  });

  it('a language not yet translated says so at the top of its file', () => {
    for (const lang of PREFIXED_LANGS) {
      const file = readFileSync(path.join(__dirname, `${lang}.ts`), 'utf8');
      const english = JSON.stringify(t(lang).home) === JSON.stringify(en.home);
      if (english) expect(file.startsWith('// TO TRANSLATE'), lang).toBe(true);
    }
  });
});

describe('addresses', () => {
  it('English at the root, the other languages under their prefix, English slugs, no trailing slash', () => {
    expect(localizePath('/', 'en')).toBe('/');
    expect(localizePath('/pricing', 'en')).toBe('/pricing');
    expect(localizePath('/', 'fr')).toBe('/fr');
    expect(localizePath('/pricing', 'de')).toBe('/de/pricing');
    expect(localizePath('/forms/strict-standard-push-up', 'es')).toBe('/es/forms/strict-standard-push-up');
    expect(localizePath('/#install', 'fr')).toBe('/fr#install');
    expect(localizePath('/#install', 'en')).toBe('/#install');
  });

  it('the route and language of an address', () => {
    expect(splitPath('/')).toEqual({ lang: 'en', route: '/' });
    expect(splitPath('/pricing')).toEqual({ lang: 'en', route: '/pricing' });
    expect(splitPath('/fr')).toEqual({ lang: 'fr', route: '/' });
    expect(splitPath('/de/forms/x')).toEqual({ lang: 'de', route: '/forms/x' });
    expect(splitPath('/forms')).toEqual({ lang: 'en', route: '/forms' });
    for (const lang of LANGS) {
      for (const route of ['/', '/pricing', '/android/refund']) {
        expect(splitPath(localizePath(route, lang))).toEqual({ lang, route });
      }
    }
  });

  it('the Science page exists in the languages that have its text; every other page in every language', () => {
    expect(routeLangs('/science/training-to-failure')).toEqual(['en', 'fr', 'de', 'es']);
    expect(routeLangs('/pricing')).toEqual(LANGS);
    expect(routeLangs('/forms/dead-hang')).toEqual(LANGS);
    expect(routeLangs('/sciences')).toEqual(LANGS);
  });

  it('a link stays in the page language when the target exists there, else goes to English', () => {
    expect(linkTo('/pricing', 'fr')).toBe('/fr/pricing');
    expect(linkTo('/#install', 'de')).toBe('/de#install');
    expect(linkTo('/science/training-to-failure', 'es')).toBe('/es/science/training-to-failure');
    expect(linkTo('/pricing', 'en')).toBe('/pricing');
  });

  it('the language switcher: the same page, or that language’s home when the page does not exist there', () => {
    expect(switchPath('/pricing', 'fr', LANGS)).toBe('/fr/pricing');
    expect(switchPath('/pricing', 'en', LANGS)).toBe('/pricing');
    expect(switchPath('/science/training-to-failure', 'de', ['en'])).toBe('/de');
    expect(switchPath('/science/training-to-failure', 'en', ['en'])).toBe('/science/training-to-failure');
  });

  it('the pages under src/pages/[lang]/ are built for fr, de and es', () => {
    expect(langStaticPaths()).toEqual([
      { params: { lang: 'fr' }, props: { lang: 'fr' } },
      { params: { lang: 'de' }, props: { lang: 'de' } },
      { params: { lang: 'es' }, props: { lang: 'es' } },
    ]);
    expect(langStaticPaths(['en', 'fr'])).toEqual([{ params: { lang: 'fr' }, props: { lang: 'fr' } }]);
  });
});

describe('hreflang set of a page', () => {
  it('a page in four languages: one link per language, then x-default to English', () => {
    expect(hreflangLinks('/pricing', LANGS)).toEqual([
      { hreflang: 'en', path: '/pricing' },
      { hreflang: 'fr', path: '/fr/pricing' },
      { hreflang: 'de', path: '/de/pricing' },
      { hreflang: 'es', path: '/es/pricing' },
      { hreflang: 'x-default', path: '/pricing' },
    ]);
    expect(hreflangLinks('/', LANGS).map((l) => l.path)).toEqual(['/', '/fr', '/de', '/es', '/']);
  });

  it('a page in English only declares English and x-default only', () => {
    expect(hreflangLinks('/science/training-to-failure', ['en'])).toEqual([
      { hreflang: 'en', path: '/science/training-to-failure' },
      { hreflang: 'x-default', path: '/science/training-to-failure' },
    ]);
  });

  it('only the languages the page exists in, in the site order', () => {
    expect(hreflangLinks('/terms', ['es', 'en', 'fr']).map((l) => l.hreflang)).toEqual(['en', 'fr', 'es', 'x-default']);
  });

  it('the layout writes them, with og:locale and og:locale:alternate', () => {
    const base = readFileSync(path.join(__dirname, '..', 'layouts', 'Base.astro'), 'utf8');
    expect(base).toContain('const alternates = hreflangLinks(path, langs);');
    expect(base).toContain('<link rel="alternate" hreflang={a.hreflang}');
    expect(base).toContain('<meta property="og:locale" content={ogLocale} />');
    expect(base).toContain('og:locale:alternate');
    expect(base).toContain('<html lang={lang}>');
    expect(base).not.toMatch(/location\.(href|replace|assign)\s*=/);
  });
});

describe('dictionary texts', () => {
  it('fills placeholders and leaves unknown ones', () => {
    expect(fmt('L{n}', { n: 4 })).toBe('L4');
    expect(fmt('{a} and {b}', { a: 'x' })).toBe('x and {b}');
  });

  it('rewrites internal links to the page language, not external ones', () => {
    const html =
      'See <a href="/privacy">privacy</a>, <a href="/science/training-to-failure">science</a>, <a href="https://doi.org/x">doi</a> and <a href="//gc.zgo.at/x">x</a>.';
    expect(localizeLinks(html, 'en')).toBe(html);
    expect(localizeLinks(html, 'fr')).toBe(
      'See <a href="/fr/privacy">privacy</a>, <a href="/fr/science/training-to-failure">science</a>, <a href="https://doi.org/x">doi</a> and <a href="//gc.zgo.at/x">x</a>.',
    );
  });
});
