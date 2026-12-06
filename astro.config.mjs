// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// Canonical production origin. Update if the domain changes.
const SITE = 'https://qualireps.app';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Static by default: every existing page is prerendered. The Vercel adapter
  // is present only so the handful of API/checkout routes that opt out with
  // `export const prerender = false` (src/pages/api/**) run as serverless
  // functions. Adding the adapter does not change the static pages.
  output: 'static',
  adapter: vercel(),
  // One address per page: no trailing slash. The canonical tags (Base.astro),
  // the sitemap and internal links all use this form, and the Vercel adapter
  // turns this setting into a permanent redirect from the slash form.
  trailingSlash: 'never',

  // Four languages (lot i18n 2): English at the root, unprefixed; French,
  // German and Spanish under /fr, /de, /es with the English slugs. The pages
  // of the prefixed languages are src/pages/[lang]/…; the language helpers
  // (addresses, hreflang, dictionaries) are src/i18n/. Never an automatic
  // redirect by browser language.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'de', 'es'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },

  // Retired form guides → their closest remaining level, permanently. The push
  // path ends at level 17 (qualireps-v2 @ bd5bfda): the shoulder-width and
  // narrow stances (L18–L19) were removed.
  //
  // Lot 5 (qualireps-v2, 2026-12-06): the pull-up path became purely
  // vertical; the three Australian pull-ups left it (their guides are parked
  // for a future Rowing path). Their pages lead, in every language, to the
  // level their exercises were moved to: the foot-assisted pull-up.
  redirects: {
    '/forms/australian-pull-up-high-angle': {
      status: 301,
      destination: '/forms/foot-assisted-pull-up',
    },
    '/forms/australian-pull-up-mid-angle': {
      status: 301,
      destination: '/forms/foot-assisted-pull-up',
    },
    '/forms/australian-pull-up-low-angle': {
      status: 301,
      destination: '/forms/foot-assisted-pull-up',
    },
    '/fr/forms/australian-pull-up-high-angle': {
      status: 301,
      destination: '/fr/forms/foot-assisted-pull-up',
    },
    '/fr/forms/australian-pull-up-mid-angle': {
      status: 301,
      destination: '/fr/forms/foot-assisted-pull-up',
    },
    '/fr/forms/australian-pull-up-low-angle': {
      status: 301,
      destination: '/fr/forms/foot-assisted-pull-up',
    },
    '/de/forms/australian-pull-up-high-angle': {
      status: 301,
      destination: '/de/forms/foot-assisted-pull-up',
    },
    '/de/forms/australian-pull-up-mid-angle': {
      status: 301,
      destination: '/de/forms/foot-assisted-pull-up',
    },
    '/de/forms/australian-pull-up-low-angle': {
      status: 301,
      destination: '/de/forms/foot-assisted-pull-up',
    },
    '/es/forms/australian-pull-up-high-angle': {
      status: 301,
      destination: '/es/forms/foot-assisted-pull-up',
    },
    '/es/forms/australian-pull-up-mid-angle': {
      status: 301,
      destination: '/es/forms/foot-assisted-pull-up',
    },
    '/es/forms/australian-pull-up-low-angle': {
      status: 301,
      destination: '/es/forms/foot-assisted-pull-up',
    },
    '/forms/one-arm-push-up-shoulder-stance': {
      status: 301,
      destination: '/forms/one-arm-push-up-wide-stance',
    },
    '/forms/one-arm-push-up-narrow-stance': {
      status: 301,
      destination: '/forms/one-arm-push-up-wide-stance',
    },
  },

  integrations: [
    sitemap({
      // Checkout and post-purchase pages stay out of the index in every
      // language (/buy, /fr/buy…; they also carry a robots noindex meta tag).
      filter: (page) => !/\/(buy|thanks)\/?$/.test(new URL(page).pathname),
      // Each URL gets its hreflang alternates in the sitemap: the same page
      // at the root (English) and under /fr, /de, /es.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fr: 'fr', de: 'de', es: 'es' },
      },
    }),
  ],

  vite: {
    // Cast: @tailwindcss/vite ships its own Vite types which skew slightly from
    // Astro's bundled Vite types (PluginOption vs Plugin<any>[]). Runtime is fine.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
