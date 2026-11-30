/**
 * The shape of the Science page's text in one language
 * (src/content/science/<lang>.ts). The markup is src/views/SciencePage.astro;
 * the sources (authors, titles, DOIs) are src/lib/science.ts and stay in their
 * original language on every version of the page.
 *
 * Conventions:
 * - Texts are HTML (`<strong>`, `<em>`, `<span lang="en">`…).
 * - `[[Grgic et al. 2022]]` is a citation: the page turns it into a link to the
 *   source of that name (`SOURCES[].cite`); an unknown name breaks the build.
 * - Internal links are written with their English address (`/how-it-works`);
 *   the page rewrites them to its language.
 */
export type ScienceBlock = { p: string } | { ul: string[] };

export interface ScienceSection {
  heading: string;
  blocks: ScienceBlock[];
  /** The section ends with the two buttons (How it works, Install). */
  cta?: boolean;
}

export interface ScienceContent {
  /** The `<title>`. */
  title: string;
  /** The H1 (and the JSON-LD headline). */
  headline: string;
  /** Meta description (and the JSON-LD description). */
  description: string;
  eyebrow: string;
  /** "Published {date}": `{date}` becomes `<time datetime="2026-11">…</time>`. */
  published: string;
  /** The month of publication, as the page shows it. */
  publishedDate: string;
  /** The paragraphs under the H1; the first one is the lead. */
  intro: string[];
  sections: ScienceSection[];
  cta: { howItWorks: string; install: string };
  sourcesHeading: string;
  /** A line under the Sources heading (other languages: the references stay in English). */
  sourcesNote?: string;
  /** The label of a PMC link: "Free full text". */
  freeFullText: string;
}
