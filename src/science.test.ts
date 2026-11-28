/**
 * The Science page (2026-11-28): one H1, a canonical address, valid Article
 * structured data, and every source link on doi.org, PubMed or PMC.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_ORIGIN } from './lib/site';
import { SCIENCE_PATH, SOURCES, scienceJsonLd, sourceLinks } from './lib/science';

const ROOT = path.resolve(__dirname, '..');
const PAGE = path.join(ROOT, 'src/pages/science/training-to-failure.astro');
const page = readFileSync(PAGE, 'utf8');
const ALLOWED_HOSTS = ['doi.org', 'pubmed.ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov'];

describe('Science page: training to failure', () => {
  it('exists at its address, with one H1', () => {
    expect(SCIENCE_PATH).toBe('/science/training-to-failure');
    expect(page.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(page).toMatch(/path=\{SCIENCE_PATH\}/);
    expect(page).toMatch(/Published <time datetime="2026-11">November 2026<\/time>/);
  });

  it('a canonical address (the layout builds it from the path)', () => {
    const base = readFileSync(path.join(ROOT, 'src/layouts/Base.astro'), 'utf8');
    expect(base).toMatch(/<link rel="canonical" href=\{canonical\} \/>/);
    expect(new URL(SCIENCE_PATH, SITE_ORIGIN).href).toBe('https://qualireps.app/science/training-to-failure');
  });

  it('valid Article JSON-LD: organization as author and publisher, every source cited, no FAQPage', () => {
    const ld = JSON.parse(JSON.stringify(scienceJsonLd()));
    expect(ld['@context']).toBe('https://schema.org');
    expect(ld['@type']).toBe('Article');
    for (const k of ['headline', 'description', 'datePublished', 'dateModified', 'inLanguage', 'author', 'publisher', 'mainEntityOfPage']) {
      expect(ld[k], k).toBeTruthy();
    }
    expect(ld.inLanguage).toBe('en');
    expect(ld.author['@type']).toBe('Organization');
    expect(ld.publisher['@type']).toBe('Organization');
    expect(ld.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(ld.mainEntityOfPage['@id']).toBe(`${SITE_ORIGIN}${SCIENCE_PATH}`);
    const erratums = SOURCES.filter((s) => s.erratum).length;
    expect(ld.citation).toHaveLength(SOURCES.length + erratums);
    for (const c of ld.citation) {
      expect(c['@type']).toBe('ScholarlyArticle');
      expect(c.name).toBeTruthy();
      expect(c.url).toMatch(/^https:\/\/doi\.org\/10\.\d{4,}\//);
    }
    expect(JSON.stringify(ld)).not.toMatch(/FAQPage/);
  });

  it('every source link points to doi.org, PubMed or PMC; each source is cited in the text', () => {
    for (const s of SOURCES) {
      for (const link of sourceLinks(s)) {
        expect(ALLOWED_HOSTS, link).toContain(new URL(link).host);
      }
      expect(page, s.cite).toContain(`ref('${s.cite}')`);
    }
  });

  it('the French draft creates no route', () => {
    expect(existsSync(path.join(ROOT, 'docs/drafts/science-training-to-failure.fr.md'))).toBe(true);
    expect(existsSync(path.join(ROOT, 'src/pages/fr/science'))).toBe(false);
  });
});
