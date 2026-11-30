/**
 * The page language's part in a purchase (lot i18n 2, part B): the Paddle
 * checkout opens in the page's language, it carries that language in its
 * custom data (the webhook reads it to write the license e-mail in it,
 * src/server/paddle.ts `licenseLangOf`), and after payment the buyer lands on
 * /thanks in that language.
 */
import { localizePath, type Lang } from '../i18n';

/** Paddle.js checkout locale of each page language (`settings.locale`; Paddle supports these four as such). */
export const PADDLE_LOCALES: Record<Lang, string> = { en: 'en', fr: 'fr', de: 'de', es: 'es' };

/** The key of the page language in the checkout's custom data (`transaction.custom_data`). */
export const CHECKOUT_LANG_KEY = 'lang';

/** The checkout's custom data: the page language. */
export function checkoutCustomData(lang: Lang): Record<string, string> {
  return { [CHECKOUT_LANG_KEY]: lang };
}

/** Where the buyer lands after payment: /thanks in the page language. */
export function thanksPath(lang: Lang): string {
  return localizePath('/thanks', lang);
}
