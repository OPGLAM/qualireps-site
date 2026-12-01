# CLAUDE.md — qualireps-site

Context for Claude Code, read at every session start. The full description of the site is `README.md`; the app it presents is the repository `qualireps-v2` (its `CLAUDE.md` holds the product rules).

## Working rules

- **Branches**: work on the lot's branch (`site-i18n` for the languages). Never merge into `main` and never push `main` without Olivier's explicit go. Don't touch `android-launch` unless asked.
- **Checks before a commit**: `npm run build`, `npm test`, `npx astro check` — all clean. Pages stay readable at 360 px (no sideways scroll; `node ../qualireps-v2/scripts/i18n/site-check.mjs` when the layout changes).
- **Forbidden vocabulary**: `qualireps-v2/FORBIDDEN_TERMS.md`. Brand: **QualiReps**. Tone: sober, no exclamation marks, no compliments, no countdown urgency.
- **Legal pages** (`TERMS`, `PRIVACY`, `REFUND`, `REFUND-ANDROID`, `LEGAL`, each `.md` + `.fr.md` + `.de.md` + `.es.md` at the root) are the single source the app copies (`npm run sync-legal <sha>` in qualireps-v2). Formal register. Paragraphs about buying on this website sit between `<!-- web-only -->` markers: the Android app leaves them out and names no Paddle, no price.
- **Form guides** are copied from qualireps-v2 (`npm run sync-content <sha>`); fix them there, English first.

## Structure in brief

Astro static site. One layout per page in `src/views/`, routes in `src/pages/` (English at `/`, then `/fr`, `/de`, `/es` with the same slugs), the interface texts in `src/i18n/{en,fr,de,es}.ts` (a missing key is a type error), the guides in `src/content/forms/<lang>/`, the legal markdown at the root.

## Traductions

QualiReps vise des utilisateurs du monde entier, chacun dans sa langue. Chaque version doit être naturelle, fluide et soignée, avec le jargon des pratiquants et les manières des bonnes apps de sport, pour qu'on sente qu'un vrai effort a été fait dans sa langue. On ne traduit pas l'anglais : on recrée chaque écran à partir de son intention. Une traduction littérale, même exacte, est un défaut.
Une seule version par langue, internationale : pas de régionalismes. Espagnol : neutre, compris et naturel en Espagne comme en Amérique latine (« tú », « ustedes » jamais « vosotros », jamais « vos », vocabulaire commun aux deux continents, aucun mot à double sens selon le pays). Exception : le portugais sera celui du Brésil.
Cette méthode s'applique à toutes les langues présentes et futures. Pour chaque nouvelle langue, chercher d'abord le ton et le jargon du pays principal visé (STYLE.md), et prévoir un coup d'œil d'un locuteur natif sur les écrans principaux avant la première sortie.

- L'anglais est la source ; tout changement de texte se fait dans toutes les langues dans le même prompt, selon la méthode de `qualireps-v2/i18n/REWRITE-BRIEF.md` et les guides `qualireps-v2/i18n/<langue>/STYLE.md` (relectures A — la langue seule — et B — le sens face à l'anglais).
- Texte dont le sens change : nouvelle clé. Texte supprimé : clé retirée partout.
- Registres : site français au « tu », allemand « du », espagnol « tú » ; pages légales au registre formel (« vous », « Sie », « usted »), jamais réécrites sans décision.
- Aucune page publiée avec une langue incomplète.
