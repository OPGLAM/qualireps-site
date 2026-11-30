/**
 * The Science page (2026-11-28; in four languages since lot i18n 2, part B):
 * one H1, a canonical address per language, valid Article structured data
 * with its language, every source link on doi.org, PubMed or PMC, and every
 * language citing the same sources as the English page.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_ORIGIN } from './lib/site';
import { SCIENCE_PATH, SOURCES, scienceJsonLd, sourceByCite, sourceLinks } from './lib/science';
import { SCIENCE_CONTENT, SCIENCE_LANGS, scienceContent, type ScienceContent } from './content/science';
import { LANGS, localizePath, routeLangs } from './i18n';

const ROOT = path.resolve(__dirname, '..');
const VIEW = readFileSync(path.join(ROOT, 'src/views/SciencePage.astro'), 'utf8');
const ALLOWED_HOSTS = ['doi.org', 'pubmed.ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov'];

/** Every text of a language's page, joined. */
function allText(c: ScienceContent): string {
  const blocks = c.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => ('p' in b ? [b.p] : b.ul))]);
  return [c.title, c.headline, c.description, c.eyebrow, c.published, c.publishedDate, ...c.intro, ...blocks].join('\n');
}
/** The citations of a text, in order. */
const cites = (c: ScienceContent) => [...allText(c).matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]);

describe('Science page: training to failure', () => {
  it('exists at its address, with one H1', () => {
    expect(SCIENCE_PATH).toBe('/science/training-to-failure');
    expect(VIEW.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(VIEW).toMatch(/path=\{SCIENCE_PATH\}/);
    expect(VIEW).toContain('<time datetime="2026-11">{c.publishedDate}</time>');
    expect(SCIENCE_CONTENT.en.published).toBe('Published {date}');
    expect(SCIENCE_CONTENT.en.publishedDate).toBe('November 2026');
  });

  it('the English title and description are unchanged', () => {
    const en = SCIENCE_CONTENT.en;
    expect(en.title).toBe('Do you need to train to failure? What the research says · QualiReps');
    expect(en.headline).toBe('Do you need to train to failure? What the research says');
    expect(en.description).toBe(
      'For strength, stopping a couple of reps short of failure works as well as failure, with faster recovery. What the meta-analyses and the ACSM say.',
    );
  });

  it('a canonical address per language (the layout builds it from the path)', () => {
    const base = readFileSync(path.join(ROOT, 'src/layouts/Base.astro'), 'utf8');
    expect(base).toMatch(/<link rel="canonical" href=\{canonical\} \/>/);
    expect(new URL(SCIENCE_PATH, SITE_ORIGIN).href).toBe('https://qualireps.app/science/training-to-failure');
    expect(new URL(localizePath(SCIENCE_PATH, 'fr'), SITE_ORIGIN).href).toBe(
      'https://qualireps.app/fr/science/training-to-failure',
    );
  });

  it('exists in the languages that have a text, and only those (PAGE_LANGS, hreflang, routes)', () => {
    expect(SCIENCE_LANGS).toEqual(['en', 'fr', 'de', 'es']);
    expect(routeLangs(SCIENCE_PATH)).toEqual(SCIENCE_LANGS);
    for (const lang of LANGS) {
      expect(existsSync(path.join(ROOT, `src/content/science/${lang}.ts`)), lang).toBe(SCIENCE_LANGS.includes(lang));
    }
    const route = readFileSync(path.join(ROOT, 'src/pages/[lang]/science/training-to-failure.astro'), 'utf8');
    expect(route).toContain('langStaticPaths(SCIENCE_LANGS)');
  });

  it('valid Article JSON-LD in each language: organization as author and publisher, every source cited, no FAQPage', () => {
    for (const lang of SCIENCE_LANGS) {
      const ld = JSON.parse(JSON.stringify(scienceJsonLd(lang)));
      expect(ld['@context']).toBe('https://schema.org');
      expect(ld['@type']).toBe('Article');
      for (const k of ['headline', 'description', 'datePublished', 'dateModified', 'inLanguage', 'author', 'publisher', 'mainEntityOfPage']) {
        expect(ld[k], `${lang} ${k}`).toBeTruthy();
      }
      expect(ld.inLanguage).toBe(lang);
      expect(ld.headline).toBe(scienceContent(lang).headline);
      expect(ld.description).toBe(scienceContent(lang).description);
      expect(ld.author['@type']).toBe('Organization');
      expect(ld.publisher['@type']).toBe('Organization');
      expect(ld.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(ld.mainEntityOfPage['@id']).toBe(`${SITE_ORIGIN}${localizePath(SCIENCE_PATH, lang)}`);
      expect(ld.url).toBe(ld.mainEntityOfPage['@id']);
      const erratums = SOURCES.filter((s) => s.erratum).length;
      expect(ld.citation).toHaveLength(SOURCES.length + erratums);
      for (const c of ld.citation) {
        expect(c['@type']).toBe('ScholarlyArticle');
        expect(c.name).toBeTruthy();
        expect(c.url).toMatch(/^https:\/\/doi\.org\/10\.\d{4,}\//);
      }
      expect(JSON.stringify(ld)).not.toMatch(/FAQPage/);
    }
    expect(scienceJsonLd().inLanguage).toBe('en');
  });

  it('every source link points to doi.org, PubMed or PMC; each source is cited in the English text', () => {
    const used = new Set(cites(SCIENCE_CONTENT.en));
    for (const s of SOURCES) {
      for (const link of sourceLinks(s)) {
        expect(ALLOWED_HOSTS, link).toContain(new URL(link).host);
      }
      expect(used.has(s.cite), s.cite).toBe(true);
    }
  });

  it('every language cites the same sources, in the same order, as the English page', () => {
    const en = cites(SCIENCE_CONTENT.en);
    for (const lang of SCIENCE_LANGS) {
      const c = scienceContent(lang);
      expect(cites(c), lang).toEqual(en);
      for (const cite of cites(c)) expect(() => sourceByCite(cite)).not.toThrow();
    }
  });

  it('every language has the same shape: sections, paragraphs and list items', () => {
    const shape = (c: ScienceContent) => [
      c.intro.length,
      ...c.sections.map((s) => [!!s.cta, ...s.blocks.map((b) => ('p' in b ? 'p' : b.ul.length))].join(',')),
    ];
    for (const lang of SCIENCE_LANGS) {
      expect(shape(scienceContent(lang)), lang).toEqual(shape(SCIENCE_CONTENT.en));
      expect(scienceContent(lang).published, lang).toContain('{date}');
    }
  });

  it('the ACSM quotation stays in English in every language; a translation follows it, marked as such', () => {
    const quote =
      'Completing sets to fatigue (momentary muscular failure) does not enhance gains in strength, hypertrophy, and power.';
    const marker: Record<string, string> = { fr: '(traduction', de: '(Übersetzung', es: '(traducción' };
    for (const lang of SCIENCE_LANGS) {
      const text = allText(scienceContent(lang));
      expect(text, lang).toContain(quote);
      if (lang === 'en') continue;
      expect(text, lang).toContain(`<span lang="en">${quote}</span>`);
      expect(text.indexOf(marker[lang]), lang).toBeGreaterThan(text.indexOf(quote));
    }
  });

  it('every figure of the English page is in each translation', () => {
    // 2026, 137 reviews, 30,000 participants, 15 studies, 24 to 48 hours, 0, 1, 2 or 3+, 2, 3 or 5 minutes…
    const figures = (c: ScienceContent) =>
      [...allText(c).replace(/\[\[[^\]]+\]\]/g, '').matchAll(/\d+(?:[., ]\d{3})*/g)].map((m) =>
        m[0].replace(/[., ]/g, ''),
      );
    const en = figures(SCIENCE_CONTENT.en);
    expect(en).toEqual(expect.arrayContaining(['137', '30000', '15', '24', '48', '2016', '2017']));
    for (const lang of SCIENCE_LANGS) {
      expect(figures(scienceContent(lang)), lang).toEqual(expect.arrayContaining(en));
    }
  });
});
