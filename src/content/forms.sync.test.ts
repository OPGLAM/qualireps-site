/**
 * Drift check: src/content/forms/ must match the language folders of
 * qualireps-v2's coach-content/ (en, fr, de, es) at the commit recorded in
 * src/content/forms/.source-sha. Plus the structure the pages rely on: the
 * same guides in every language, and the rep steps found through the
 * frontmatter `steps_heading` in every language.
 *
 * The drift part needs the qualireps-v2 checkout (sibling folder or
 * $QUALIREPS_V2_DIR) with that commit; it skips otherwise, e.g. on Vercel.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  LANG_DIRS,
  SHA_FILE,
  isGitRepo,
  normalize,
  readDest,
  readSourceAt,
  resolveCommit,
  v2Dir,
} from '../../scripts/coach-content.mjs';
import { howToSteps, type FormEntry } from '../lib/content';

const sha = existsSync(SHA_FILE) ? readFileSync(SHA_FILE, 'utf8').trim() : '';
const repo = v2Dir();

function sourceAvailable(): boolean {
  if (!sha || !isGitRepo(repo)) return false;
  try {
    return resolveCommit(repo, sha) === sha;
  } catch {
    return false;
  }
}

/** A guide file read as the pages see it: frontmatter fields + body. */
function asEntry(text: string): FormEntry {
  const m = normalize(text).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('no frontmatter');
  const data: Record<string, unknown> = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return { data, body: m[2] } as unknown as FormEntry;
}

describe('form guides source', () => {
  it('records the qualireps-v2 commit they were copied from', () => {
    expect(sha).toMatch(/^[0-9a-f]{40}$/);
  });
});

describe('form guides in every language', async () => {
  const dest = await readDest();
  const byLang = new Map<string, string[]>();
  for (const rel of dest.keys()) {
    const [lang, ...rest] = rel.split('/');
    byLang.set(lang, [...(byLang.get(lang) ?? []), rest.join('/')]);
  }

  it('one folder per language: en, fr, de, es', () => {
    expect([...byLang.keys()].sort()).toEqual([...LANG_DIRS].sort());
  });

  it('the same guide files in every language', () => {
    const en = (byLang.get('en') ?? []).sort();
    expect(en.length).toBeGreaterThan(30);
    for (const lang of LANG_DIRS) {
      expect((byLang.get(lang) ?? []).sort(), lang).toEqual(en);
    }
  });

  it('the rep steps come from steps_heading, in every language, the same number as in English', () => {
    let withSteps = 0;
    for (const rel of byLang.get('en') ?? []) {
      if (rel === 'index.md') continue;
      const en = asEntry(dest.get(`en/${rel}`)!);
      const enSteps = howToSteps(en);
      if (en.data.steps_heading) {
        withSteps++;
        expect(enSteps.length, `en/${rel}`).toBeGreaterThan(0);
      } else {
        expect(enSteps, `en/${rel}`).toEqual([]);
      }
      for (const lang of LANG_DIRS) {
        const entry = asEntry(dest.get(`${lang}/${rel}`)!);
        expect(Boolean(entry.data.steps_heading), `${lang}/${rel}`).toBe(Boolean(en.data.steps_heading));
        expect(howToSteps(entry).length, `${lang}/${rel}`).toBe(enSteps.length);
      }
    }
    expect(withSteps).toBeGreaterThan(30);
  });

  it('a translated guide names its English title (name_en)', () => {
    for (const lang of LANG_DIRS.filter((l) => l !== 'en')) {
      for (const rel of byLang.get(lang) ?? []) {
        if (rel === 'index.md') continue;
        const entry = asEntry(dest.get(`${lang}/${rel}`)!);
        const enName = dest.get(`en/${rel}`)!.match(/^#\s+(.+?)\s*$/m)?.[1];
        expect(entry.data.name_en, `${lang}/${rel}`).toBe(enName);
      }
    }
  });
});

describe.skipIf(!sourceAvailable())('form guides match qualireps-v2', () => {
  it(`equal coach-content/{en,fr,de,es}/ at the recorded commit`, async () => {
    const source = readSourceAt(repo, sha);
    const dest = await readDest();

    expect([...dest.keys()].sort()).toEqual([...source.keys()].sort());
    for (const [rel, text] of source) {
      expect(normalize(dest.get(rel) ?? ''), rel).toBe(normalize(text));
    }
  });
});
