/**
 * The Science page "Do you need to train to failure?" (2026-11-28): its
 * sources and its structured data. Every source below was checked on PubMed
 * (title, authors, journal, volume, issue, pages, PMID, PMC) and its DOI
 * resolves on doi.org. The claims the page makes were checked against each
 * abstract, and against the full text on PMC for the ACSM position stand
 * (the quotation, bodyweight training, reps in reserve) and the published
 * erratum for Davies et al. 2016.
 */
import { SITE_NAME, SITE_ORIGIN } from './site';
import { localizePath, type Lang } from '../i18n';
import { scienceContent } from '../content/science';

export const SCIENCE_PATH = '/science/training-to-failure';
/** The English texts (each language's: src/content/science/<lang>.ts). */
export const SCIENCE_TITLE = scienceContent('en').title;
export const SCIENCE_HEADLINE = scienceContent('en').headline;
export const SCIENCE_DESCRIPTION = scienceContent('en').description;
/** ISO date of the first publication; the page shows "Published November 2026". */
export const SCIENCE_PUBLISHED = '2026-11-28';
export const SCIENCE_MODIFIED = '2026-11-28';

export type Source = {
  /** Anchor id on the page (`#source-…`). */
  id: string;
  /** How the text cites it, e.g. "Grgic et al. 2022". */
  cite: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  /** Volume(issue):pages, as PubMed gives them. */
  locator: string;
  doi: string;
  pmid: string;
  pmc?: string;
  /** A correction published for this article, cited with it. */
  erratum?: { title: string; locator: string; doi: string; pmid: string };
};

export const SOURCES: Source[] = [
  {
    id: 'source-acsm-2026',
    cite: 'ACSM 2026',
    authors:
      "Currier BS, D'Souza AC, Singh MAF, Lowisz CV, Rawson ES, Schoenfeld BJ, Smith-Ryan AE, Steen JP, Thomas GA, Triplett NT, Washington TA, Werner TJ, Phillips SM",
    year: 2026,
    title:
      'American College of Sports Medicine Position Stand. Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews',
    journal: 'Medicine & Science in Sports & Exercise',
    locator: '58(4), 851–872',
    doi: '10.1249/MSS.0000000000003897',
    pmid: '41843416',
    pmc: 'PMC12965823',
  },
  {
    id: 'source-grgic-2022',
    cite: 'Grgic et al. 2022',
    authors: 'Grgic J, Schoenfeld BJ, Orazem J, Sabol F',
    year: 2022,
    title:
      'Effects of resistance training performed to repetition failure or non-failure on muscular strength and hypertrophy: A systematic review and meta-analysis',
    journal: 'Journal of Sport and Health Science',
    locator: '11(2), 202–211',
    doi: '10.1016/j.jshs.2021.01.007',
    pmid: '33497853',
    pmc: 'PMC9068575',
  },
  {
    id: 'source-davies-2016',
    cite: 'Davies et al. 2016',
    authors: 'Davies T, Orr R, Halaki M, Hackett D',
    year: 2016,
    title: 'Effect of Training Leading to Repetition Failure on Muscular Strength: A Systematic Review and Meta-Analysis',
    journal: 'Sports Medicine',
    locator: '46(4), 487–502',
    doi: '10.1007/s40279-015-0451-3',
    pmid: '26666744',
    erratum: {
      title:
        'Erratum to: Effect of Training Leading to Repetition Failure on Muscular Strength: A Systematic Review and Meta-Analysis',
      locator: '46(4), 605–610',
      doi: '10.1007/s40279-016-0509-x',
      pmid: '26893097',
    },
  },
  {
    id: 'source-robinson-2024',
    cite: 'Robinson et al. 2024',
    authors: 'Robinson ZP, Pelland JC, Remmert JF, Refalo MC, Jukic I, Steele J, Zourdos MC',
    year: 2024,
    title:
      'Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy: A Series of Meta-Regressions',
    journal: 'Sports Medicine',
    locator: '54(9), 2209–2231',
    doi: '10.1007/s40279-024-02069-2',
    pmid: '38970765',
  },
  {
    id: 'source-refalo-2023',
    cite: 'Refalo et al. 2023',
    authors: 'Refalo MC, Helms ER, Trexler ET, Hamilton DL, Fyfe JJ',
    year: 2023,
    title:
      'Influence of Resistance Training Proximity-to-Failure on Skeletal Muscle Hypertrophy: A Systematic Review with Meta-analysis',
    journal: 'Sports Medicine',
    locator: '53(3), 649–665',
    doi: '10.1007/s40279-022-01784-y',
    pmid: '36334240',
    pmc: 'PMC9935748',
  },
  {
    id: 'source-moran-navarro-2017',
    cite: 'Morán-Navarro et al. 2017',
    authors:
      'Morán-Navarro R, Pérez CE, Mora-Rodríguez R, de la Cruz-Sánchez E, González-Badillo JJ, Sánchez-Medina L, Pallarés JG',
    year: 2017,
    title: 'Time course of recovery following resistance training leading or not to failure',
    journal: 'European Journal of Applied Physiology',
    locator: '117(12), 2387–2399',
    doi: '10.1007/s00421-017-3725-7',
    pmid: '28965198',
  },
  {
    id: 'source-gonzalez-badillo-2016',
    cite: 'González-Badillo et al. 2016',
    authors:
      'González-Badillo JJ, Rodríguez-Rosell D, Sánchez-Medina L, Ribas J, López-López C, Mora-Custodio R, Yañez-García JM, Pareja-Blanco F',
    year: 2016,
    title: 'Short-term Recovery Following Resistance Exercise Leading or not to Failure',
    journal: 'International Journal of Sports Medicine',
    locator: '37(4), 295–304',
    doi: '10.1055/s-0035-1564254',
    pmid: '26667923',
  },
  {
    id: 'source-halperin-2022',
    cite: 'Halperin et al. 2022',
    authors: 'Halperin I, Malleron T, Har-Nir I, Androulakis-Korakakis P, Wolf M, Fisher J, Steele J',
    year: 2022,
    title:
      'Accuracy in Predicting Repetitions to Task Failure in Resistance Exercise: A Scoping Review and Exploratory Meta-analysis',
    journal: 'Sports Medicine',
    locator: '52(2), 377–390',
    doi: '10.1007/s40279-021-01559-x',
    pmid: '34542869',
  },
  {
    id: 'source-zourdos-2016',
    cite: 'Zourdos et al. 2016',
    authors:
      'Zourdos MC, Klemp A, Dolan C, Quiles JM, Schau KA, Jo E, Helms E, Esgro B, Duncan S, Garcia Merino S, Blanco R',
    year: 2016,
    title: 'Novel Resistance Training-Specific Rating of Perceived Exertion Scale Measuring Repetitions in Reserve',
    journal: 'Journal of Strength and Conditioning Research',
    locator: '30(1), 267–275',
    doi: '10.1519/JSC.0000000000001049',
    pmid: '26049792',
  },
  {
    id: 'source-zourdos-2021',
    cite: 'Zourdos et al. 2021',
    authors:
      'Zourdos MC, Goldsmith JA, Helms ER, Trepeck C, Halle JL, Mendez KM, Cooke DM, Haischer MH, Sousa CA, Klemp A, Byrnes RK',
    year: 2021,
    title:
      'Proximity to Failure and Total Repetitions Performed in a Set Influences Accuracy of Intraset Repetitions in Reserve-Based Rating of Perceived Exertion',
    journal: 'Journal of Strength and Conditioning Research',
    locator: '35(Suppl 1), S158–S165',
    doi: '10.1519/JSC.0000000000002995',
    pmid: '30747900',
  },
];

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;
export const pubmedUrl = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
export const pmcUrl = (pmc: string) => `https://pmc.ncbi.nlm.nih.gov/articles/${pmc}/`;

/** Every external link the page shows for its sources. */
export function sourceLinks(s: Source): string[] {
  const links = [doiUrl(s.doi)];
  if (s.erratum) links.push(doiUrl(s.erratum.doi));
  if (s.pmc) links.push(pmcUrl(s.pmc));
  return links;
}

/** Look a source up by the way the text cites it. */
export function sourceByCite(cite: string): Source {
  const s = SOURCES.find((x) => x.cite === cite);
  if (!s) throw new Error(`Unknown source: ${cite}`);
  return s;
}

/**
 * The Article structured data of the page in a language (no FAQPage, no
 * person: QualiReps is author and publisher). The cited works keep their
 * original (English) titles.
 */
export function scienceJsonLd(lang: Lang = 'en'): Record<string, unknown> {
  const c = scienceContent(lang);
  const url = `${SITE_ORIGIN}${localizePath(SCIENCE_PATH, lang)}`;
  const org = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/icons/icon-512.png` },
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.headline,
    description: c.description,
    datePublished: SCIENCE_PUBLISHED,
    dateModified: SCIENCE_MODIFIED,
    inLanguage: lang,
    author: org,
    publisher: org,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    citation: SOURCES.flatMap((s) => [
      { '@type': 'ScholarlyArticle', name: s.title, url: doiUrl(s.doi) },
      ...(s.erratum ? [{ '@type': 'ScholarlyArticle', name: s.erratum.title, url: doiUrl(s.erratum.doi) }] : []),
    ]),
  };
}
