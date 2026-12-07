/** Site-wide constants. Texts that change with the language live in src/i18n/. */
import { en } from '../i18n/en';

export const SITE_NAME = 'QualiReps';
/** English tagline (the dictionaries' `site.tagline`). */
export const SITE_TAGLINE: string = en.site.tagline;
export const SITE_ORIGIN = 'https://qualireps.app';

/** The installable web-app origin users open to install the PWA. */
export const APP_URL = 'https://app.qualireps.app';

/** Bare host of APP_URL — the visible label for install links. */
export const APP_HOST = 'app.qualireps.app';

/** Public contact for legal matters (footer + legal pages). */
export const LEGAL_EMAIL = 'legal@qualireps.app';

/** Public contact for support: license keys, payments, the app (footer + buy/thanks). */
export const SUPPORT_EMAIL = 'support@qualireps.app';

/**
 * The price: the one place it is written. One purchase, lifetime access, the
 * same in every language. `PRICE_AMOUNT` feeds the JSON-LD offer; every price
 * shown on the site is `PRICE_LABEL`, derived from it (decimal comma,
 * non-breaking space before the euro sign).
 */
export const PRICE_AMOUNT = '14.99';
export const PRICE_CURRENCY = 'EUR';
export const PRICE_LABEL = `${PRICE_AMOUNT.replace('.', ',')} €`;

/**
 * The price element: the static price, which Paddle replaces with the local
 * one (src/components/PaddlePrice.astro). Fills the `{price}` placeholder of
 * the dictionaries' HTML texts.
 */
export function priceHtml(): string {
  return `<span data-paddle-price>${PRICE_LABEL}</span>`;
}

/**
 * Default Open Graph image (single brand image for V1 — see README): a PNG,
 * because most networks do not show SVG. Rendered from og-default.svg (kept).
 * The English one; each language has its own (`OG_IMAGES`).
 */
export const OG_IMAGE = '/og-default.png';
/**
 * The share image of each language: og-default.svg with its two texts
 * translated (og-default.<lang>.svg), rendered the same way. Base.astro picks
 * it by the page's language.
 */
export const OG_IMAGES = {
  en: OG_IMAGE,
  fr: '/og-default.fr.png',
  de: '/og-default.de.png',
  es: '/og-default.es.png',
} as const satisfies Record<'en' | 'fr' | 'de' | 'es', string>;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
/** English alt text of the share image (the dictionaries' `site.ogImageAlt`, per language). */
export const OG_IMAGE_ALT: string = en.site.ogImageAlt;

/** Primary navigation (English labels; Base.astro builds it per language from `layout.nav`). */
export const NAV = [
  { href: '/', label: en.layout.nav.home },
  { href: '/how-it-works', label: en.layout.nav.howItWorks },
  { href: '/forms', label: en.layout.nav.forms },
  { href: '/science/training-to-failure', label: en.layout.nav.science },
  { href: '/pricing', label: en.layout.nav.pricing },
];
