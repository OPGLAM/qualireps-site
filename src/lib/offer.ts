/**
 * The Free / Paid lists, shared by the home page, /pricing and /buy so they
 * never drift apart. Copy source: qualireps-v2/qualireps-audit/Landing page
 * textes.md, section 6.
 *
 * The texts live in the dictionaries (`offer` in src/i18n/<lang>.ts); these
 * are the English ones, kept for existing imports.
 */
import { en } from '../i18n/en';

export const FREE_FEATURES: readonly string[] = en.offer.free;

export const PAID_FEATURES: readonly string[] = en.offer.paid;

export const OFFER_LOCKUP: string = en.offer.lockup;
