import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * The perfect form guides, one collection per language (`forms_en`,
 * `forms_fr`, `forms_de`, `forms_es`), synced from qualireps-v2
 * (`coach-content/<lang>/`) by `npm run sync-content <sha>` into
 * `src/content/forms/<lang>/`. The same file name (and `exercise_id`) is the
 * same guide in every language.
 *
 * `index.md` is the human-readable registry (the chain order tables), NOT a
 * fiche, so it is excluded from the collections.
 *
 * Frontmatter schema mirrors the convention documented in
 * coach-content/<lang>/index.md. `description` is optional: the app fiches
 * don't carry one yet, so the site falls back to the body's italic essence
 * line — see `src/lib/content.ts`. `name_en` (the English name, on translated
 * guides) and `steps_heading` (the heading of the rep section, on every guide
 * that has one) come with the translated guides.
 */
const schema = z.object({
  exercise_id: z.string(),
  chain: z.enum(['push', 'pull', 'squat', 'kb_press_path']).nullable(),
  level: z.number().int().nullable(),
  kind: z.enum(['bilateral', 'unilateral']),
  unit: z.enum(['reps', 'seconds']),
  // Optional — not yet present in the app fiches. Parsed from body for V1.
  description: z.string().optional(),
  // The English name of a translated guide (shown small under its title).
  name_en: z.string().optional(),
  // The exact text of the "## …" heading whose bullets are the steps of the
  // rep (HowTo structured data). Absent on guides without such a section.
  steps_heading: z.string().optional(),
});

function formsIn(lang: 'en' | 'fr' | 'de' | 'es') {
  return defineCollection({
    loader: glob({
      pattern: ['**/*.md', '!**/index.md'],
      base: `./src/content/forms/${lang}`,
    }),
    schema,
  });
}

export const collections = {
  forms_en: formsIn('en'),
  forms_fr: formsIn('fr'),
  forms_de: formsIn('de'),
  forms_es: formsIn('es'),
};
