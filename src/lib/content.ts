import type { CollectionEntry } from 'astro:content';
import { fmt, t, type Lang } from '../i18n';

/**
 * A guide, in any language (one collection per language:
 * src/content.config.ts; loading them: src/lib/guides.ts). This module only
 * reads entries, so the tests can import it.
 */
export type FormEntry = CollectionEntry<'forms_en' | 'forms_fr' | 'forms_de' | 'forms_es'>;
export type ChainKey = 'push' | 'pull' | 'squat' | 'kb_press_path';

/**
 * Chain registry — order (the names are in the dictionaries, `forms.chains`).
 *
 * The canonical registry is coach-content/<lang>/index.md (synced to
 * src/content/forms/<lang>/index.md). The display names and this ordering
 * mirror its section headings ("Push-up path", "Pull-up path", "Squat path",
 * "Kettlebell press"). Within a chain, fiches are ordered by their `level`
 * frontmatter (the same order index.md tabulates). The kettlebell press is one
 * exercise at a load the user chooses, with a single fiche (level: null).
 */
export const CHAIN_KEYS: ChainKey[] = ['push', 'pull', 'squat', 'kb_press_path'];

/** The chains with their names in a language (English by default). */
export function chains(lang: Lang = 'en'): { key: ChainKey; name: string }[] {
  return CHAIN_KEYS.map((key) => ({ key, name: t(lang).forms.chains[key] }));
}

/** English chains, kept for existing imports. */
export const CHAINS: { key: ChainKey; name: string }[] = chains('en');

export function chainName(key: ChainKey | null, lang: Lang = 'en'): string {
  return key ? t(lang).forms.chains[key] : t(lang).forms.otherChain;
}

/** The URL slug for a fiche = its exercise_id. */
export function ficheSlug(entry: FormEntry): string {
  return entry.data.exercise_id;
}

/** First `# H1` line of the markdown body — the exercise display name. */
export function exerciseName(entry: FormEntry): string {
  const m = entry.body?.match(/^#\s+(.+?)\s*$/m);
  return m ? m[1].trim() : entry.data.exercise_id;
}

/**
 * The italic "essence" line: a standalone single-asterisk italic paragraph
 * (e.g. `*The floor of the whole chain…*`). Excludes `**bold**` meta lines.
 * Returns null when a fiche has none (e.g. the KB press sheet).
 */
export function essenceLine(entry: FormEntry): string | null {
  const lines = entry.body?.split('\n') ?? [];
  for (const raw of lines) {
    const line = raw.trim();
    // single-asterisk italic, not bold (`**…**`)
    if (/^\*[^*].*\*$/.test(line) && !line.startsWith('**')) {
      return line.replace(/^\*/, '').replace(/\*$/, '').trim();
    }
  }
  return null;
}

/**
 * Meta description for a fiche.
 * V1 order: frontmatter `description` (not present yet) → italic essence line →
 * a generic constructed fallback (in the guide's language).
 */
export function ficheDescription(entry: FormEntry, lang: Lang = 'en'): string {
  return (
    entry.data.description?.trim() ||
    essenceLine(entry) ||
    fmt(t(lang).forms.guide.descriptionFallback, {
      name: exerciseName(entry),
      chain: chainName(entry.data.chain, lang),
    })
  );
}

/** Strip inline markdown emphasis/code markers from step text. */
function stripInlineMarkdown(s: string): string {
  return s
    .replace(/\*\*/g, '')
    .replace(/(?<!\w)\*(?!\s)/g, '')
    .replace(/(?<!\s)\*(?!\w)/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Steps for HowTo JSON-LD: the bullets of the section whose `## ` heading is
 * the frontmatter `steps_heading` (present on every guide with a rep section,
 * in every language: "The rep — rehearse it before you do it", "La
 * répétition — …"). Returns [] when the guide has no such field (holds, the
 * kettlebell press), in which case the page omits the HowTo schema.
 */
export function howToSteps(entry: FormEntry): string[] {
  const heading = entry.data.steps_heading?.trim();
  if (!heading) return [];
  const body = entry.body ?? '';
  const lines = body.split('\n');
  const steps: string[] = [];
  let inSection = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('## ')) {
      inSection = line.slice(3).trim() === heading;
      continue;
    }
    if (!inSection) continue;
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      const text = stripInlineMarkdown(bullet[1]);
      if (text) steps.push(text);
    }
  }
  return steps;
}

export type ChainGroup = {
  key: ChainKey;
  name: string;
  fiches: FormEntry[];
};

/** All fiches grouped by chain, in registry order, each chain ordered by level. */
export function groupByChain(entries: FormEntry[], lang: Lang = 'en'): ChainGroup[] {
  return chains(lang).map(({ key, name }) => {
    const fiches = entries
      .filter((e) => e.data.chain === key)
      .sort((a, b) => (a.data.level ?? 0) - (b.data.level ?? 0));
    return { key, name, fiches };
  }).filter((g) => g.fiches.length > 0);
}

/**
 * The paths in two families by the equipment they need (lot 5, qualireps-v2
 * `PATH_FAMILIES`, 2026-12-06): no equipment — push-ups, squats; with
 * equipment — pull-ups (a bar), the kettlebell press. Both shown alike.
 */
export const PATH_FAMILIES: readonly { family: 'noEquipment' | 'withEquipment'; chains: readonly ChainKey[] }[] = [
  { family: 'noEquipment', chains: ['push', 'squat'] },
  { family: 'withEquipment', chains: ['pull', 'kb_press_path'] },
];

/** The chain groups of the guide index, in their two families (empty ones left out). */
export function groupByFamily(
  entries: FormEntry[],
  lang: Lang = 'en'
): { family: 'noEquipment' | 'withEquipment'; chains: ChainGroup[] }[] {
  const groups = groupByChain(entries, lang);
  return PATH_FAMILIES.map(({ family, chains: keys }) => ({
    family,
    chains: keys.map((k) => groups.find((g) => g.key === k)).filter((g): g is ChainGroup => g !== undefined),
  })).filter((f) => f.chains.length > 0);
}

/** Guide counts, derived from the collection (never written by hand). */
export function guideCounts(entries: FormEntry[]): {
  total: number;
  bodyweight: number;
} {
  return {
    total: entries.length,
    bodyweight: entries.filter(
      (e) => e.data.chain !== null && e.data.chain !== 'kb_press_path'
    ).length,
  };
}

/** Previous / next fiche within the same chain (by level). */
export function neighbors(
  entry: FormEntry,
  all: FormEntry[]
): { prev: FormEntry | null; next: FormEntry | null } {
  if (entry.data.chain === null || entry.data.level === null) {
    return { prev: null, next: null };
  }
  const siblings = all
    .filter((e) => e.data.chain === entry.data.chain && e.data.level !== null)
    .sort((a, b) => (a.data.level ?? 0) - (b.data.level ?? 0));
  const i = siblings.findIndex((e) => e.id === entry.id);
  return {
    prev: i > 0 ? siblings[i - 1] : null,
    next: i >= 0 && i < siblings.length - 1 ? siblings[i + 1] : null,
  };
}
