/**
 * The legal pages, in English and French (lot L5, the same value) and in
 * German and Spanish (lot i18n 2: translations, with a language clause
 * validated by the owner on 2026-12-01, a lawyer's review may follow). Each English file has its twin in every
 * language with the same sections, and the same paragraphs marked as
 * web-only (`<!-- web-only -->` … `<!-- /web-only -->`: buying on this
 * website). The Android app (qualireps-v2 `npm run sync-legal`) leaves those
 * paragraphs out: what is left must not name Paddle nor a price.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LANGS } from './i18n';
import { LEGAL_DOCS, legalFileName, legalLangs, type LegalDoc } from './lib/legal';

const ROOT = path.resolve(__dirname, '..');
const DOCS = ['TERMS', 'PRIVACY', 'REFUND', 'REFUND-ANDROID', 'LEGAL'];
/** The documents the Android app shows (its refund page is the Google Play one). */
const ANDROID_DOCS = ['TERMS', 'PRIVACY', 'REFUND-ANDROID', 'LEGAL'];
/** The file suffix of each language. */
const SUFFIXES = ['.md', '.fr.md', '.de.md', '.es.md'];

/** The "last updated" line of each language. */
const LAST_UPDATED: Record<string, RegExp> = {
  '.md': /^Last updated: \d{1,2} [A-Z][a-z]+ \d{4}$/m,
  '.fr.md': /^Dernière mise à jour : \d{1,2} [a-zéû]+ \d{4}$/m,
  '.de.md': /^Zuletzt aktualisiert: \d{1,2}\. [A-ZÄÖÜ][a-zäöü]+ \d{4}$/m,
  '.es.md': /^Última actualización: \d{1,2} de [a-z]+ de \d{4}$/m,
};

const read = (name: string) => readFileSync(path.join(ROOT, name), 'utf8').replace(/\r\n/g, '\n');
const h2 = (md: string) => (md.match(/^## /gm) ?? []).length;
const blocks = (md: string) => (md.match(/<!-- web-only -->/g) ?? []).length;
const closes = (md: string) => (md.match(/<!-- \/web-only -->/g) ?? []).length;
/** The same cut as qualireps-v2 scripts/legal-content.mjs (androidVariant). */
const withoutWebOnly = (md: string) => md.replace(/<!-- web-only -->[\s\S]*?<!-- \/web-only -->\n?/g, '');

describe('legal pages', () => {
  for (const doc of DOCS) {
    for (const suffix of SUFFIXES.slice(1)) {
      it(`${doc}: ${doc}${suffix} has the English sections and web-only blocks`, () => {
        const en = read(`${doc}.md`);
        const other = read(`${doc}${suffix}`);
        expect(h2(other)).toBe(h2(en));
        expect(blocks(en)).toBe(closes(en));
        expect(blocks(other)).toBe(closes(other));
        expect(blocks(other)).toBe(blocks(en));
      });
    }
    it(`${doc}: a "last updated" line in each language`, () => {
      for (const suffix of SUFFIXES) {
        expect(read(`${doc}${suffix}`), `${doc}${suffix}`).toMatch(LAST_UPDATED[suffix]);
      }
    });
  }

  for (const doc of ANDROID_DOCS) {
    for (const suffix of SUFFIXES) {
      it(`${doc}${suffix} without its web-only paragraphs names neither Paddle nor a price`, () => {
        const android = withoutWebOnly(read(`${doc}${suffix}`));
        expect(android).not.toMatch(/paddle/i);
        expect(android).not.toMatch(/€|\b\d+[.,]\d\d\b/);
        expect(android).not.toMatch(/web-only/);
      });
    }
  }

  it('the English and French versions say both have the same value, the customer-friendly reading prevailing', () => {
    for (const doc of DOCS) {
      expect(read(`${doc}.md`)).toMatch(/Both versions have the same value\. If they differ, or if a passage is unclear, the interpretation most favourable to you/);
      expect(read(`${doc}.fr.md`)).toMatch(/Les deux versions ont la même valeur\. En cas de divergence entre elles, ou de doute sur un passage, l'interprétation la plus favorable à vous/);
    }
  });

  it('the German and Spanish versions carry their language clause right after its validation marker', () => {
    for (const doc of DOCS) {
      for (const suffix of ['.de.md', '.es.md']) {
        expect(read(`${doc}${suffix}`), `${doc}${suffix}`).toMatch(/<!-- Language clause validated by Olivier on 2026-12-01; lawyer review may follow -->\r?\n\S/);
      }
    }
  });
});

describe('legal page routes', () => {
  it('every legal page exists in the four languages (its files)', () => {
    for (const doc of Object.keys(LEGAL_DOCS) as LegalDoc[]) {
      expect(legalLangs(doc), doc).toEqual([...LANGS]);
    }
  });

  it('the file of a page in a language', () => {
    expect(legalFileName('terms', 'en')).toBe('TERMS.md');
    expect(legalFileName('androidRefund', 'de')).toBe('REFUND-ANDROID.de.md');
    expect(legalFileName('notice', 'es')).toBe('LEGAL.es.md');
    expect(LEGAL_DOCS.androidRefund.route).toBe('/android/refund');
    expect(LEGAL_DOCS.notice.route).toBe('/legal');
  });
});
