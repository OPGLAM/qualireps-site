/**
 * The share image (2026-11-28; one per language since lot i18n 2, part B): a
 * 1200 × 630 PNG per language, with its size and alt tags, on every page.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { OG_IMAGE, OG_IMAGES, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from './lib/site';
import { LANGS } from './i18n';

const ROOT = path.resolve(__dirname, '..');

/** The two translated texts of each language's image (its SVG source). */
const TEXTS = {
  en: ['The strength ledger.', 'BODYWEIGHT · KETTLEBELL · YOUR OWN EXERCISES'],
  fr: ['Le carnet de force.', 'POIDS DU CORPS · KETTLEBELL · VOS PROPRES EXERCICES'],
  de: ['Das Trainingstagebuch fürs Krafttraining.', 'KÖRPERGEWICHT · KETTLEBELL · EIGENE ÜBUNGEN'],
  es: ['El diario de fuerza.', 'PESO CORPORAL · KETTLEBELL · TUS PROPIOS EJERCICIOS'],
} as const;

describe('share image', () => {
  it('is a 1200 × 630 PNG in public/, one per language', () => {
    expect(OG_IMAGE).toBe('/og-default.png');
    expect(OG_IMAGES.en).toBe(OG_IMAGE);
    expect(Object.keys(OG_IMAGES).sort()).toEqual([...LANGS].sort());
    expect(new Set(Object.values(OG_IMAGES)).size).toBe(LANGS.length);
    for (const lang of LANGS) {
      const png = readFileSync(path.join(ROOT, 'public', OG_IMAGES[lang]));
      expect(png.subarray(1, 4).toString('ascii'), lang).toBe('PNG');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)], lang).toEqual([OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT]);
    }
    expect([OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT]).toEqual([1200, 630]);
  });

  it('each PNG has its SVG source beside it, with the texts of its language', () => {
    for (const lang of LANGS) {
      const svgPath = path.join(ROOT, 'public', OG_IMAGES[lang].replace(/\.png$/, '.svg'));
      expect(existsSync(svgPath), lang).toBe(true);
      const svg = readFileSync(svgPath, 'utf8');
      for (const text of TEXTS[lang]) expect(svg, lang).toContain(`>${text}</text>`);
    }
  });

  it('the layout gives og:image (the page language’s) with its width, height and alt, and the large Twitter card', () => {
    const base = readFileSync(path.join(ROOT, 'src/layouts/Base.astro'), 'utf8');
    for (const tag of ['og:image"', 'og:image:width', 'og:image:height', 'og:image:alt', 'twitter:image"']) {
      expect(base, tag).toContain(tag);
    }
    expect(base).toContain('<meta name="twitter:card" content="summary_large_image" />');
    expect(base).toContain('const ogImage = ogImageProp ?? OG_IMAGES[lang];');
    expect(base).toContain('const ogImageUrl = new URL(ogImage, Astro.site).href;');
  });
});
