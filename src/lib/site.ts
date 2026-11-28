/** Site-wide constants. */

export const SITE_NAME = 'QualiReps';
export const SITE_TAGLINE = 'The strength ledger.';
export const SITE_ORIGIN = 'https://qualireps.app';

/** The installable web-app origin users open to install the PWA. */
export const APP_URL = 'https://app.qualireps.app';

/** Bare host of APP_URL — the visible label for install links. */
export const APP_HOST = 'app.qualireps.app';

/** Public contact for legal matters (footer + legal pages). */
export const LEGAL_EMAIL = 'legal@qualireps.app';

/** Public contact for support: license keys, payments, the app (footer + buy/thanks). */
export const SUPPORT_EMAIL = 'support@qualireps.app';

/** Price shown across the site. One purchase, lifetime access. */
export const PRICE_LABEL = '9,99 €';

/**
 * Default Open Graph image (single brand image for V1 — see README): a PNG,
 * because most networks do not show SVG. Rendered from og-default.svg (kept).
 */
export const OG_IMAGE = '/og-default.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'QualiReps — The strength ledger. Bodyweight, kettlebell, your own exercises.';

/** Primary navigation (EN). */
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/forms', label: 'Forms' },
  { href: '/science/training-to-failure', label: 'Science' },
  { href: '/pricing', label: 'Pricing' },
];
