/** The share image (2026-11-28): a 1200 × 630 PNG, with its size and alt tags, on every page. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { OG_IMAGE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from './lib/site';

const ROOT = path.resolve(__dirname, '..');

describe('share image', () => {
  it('is a 1200 × 630 PNG in public/', () => {
    expect(OG_IMAGE).toBe('/og-default.png');
    const png = readFileSync(path.join(ROOT, 'public', OG_IMAGE));
    expect(png.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT]);
    expect([OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT]).toEqual([1200, 630]);
  });

  it('the layout gives og:image with its width, height and alt, and the large Twitter card', () => {
    const base = readFileSync(path.join(ROOT, 'src/layouts/Base.astro'), 'utf8');
    for (const tag of ['og:image"', 'og:image:width', 'og:image:height', 'og:image:alt', 'twitter:image"']) {
      expect(base, tag).toContain(tag);
    }
    expect(base).toContain('<meta name="twitter:card" content="summary_large_image" />');
    expect(base).toContain('const ogImageUrl = new URL(ogImage, Astro.site).href;');
  });
});
