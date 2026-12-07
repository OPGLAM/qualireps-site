/**
 * English interface texts — the reference dictionary.
 *
 * One key per text. Every other language (`fr.ts`, `de.ts`, `es.ts`) must have
 * exactly this shape (`satisfies Dict`): a missing key, or a list with one item
 * more or less, is a type error.
 *
 * Conventions:
 *  - A key whose name ends in `Html` (or a list declared as HTML in its
 *    comment) is rendered with `set:html`: it may carry markup. Internal links
 *    in it are written with the English address (`href="/pricing"`); the page
 *    rewrites them to the page's language (`localizeLinks`).
 *  - `{name}` placeholders are filled by the page (`fmt`). `{price}` becomes
 *    the price element (`<span data-paddle-price>…</span>`), which Paddle
 *    replaces with the local price; in a plain text (a meta description) it
 *    becomes the bare price label.
 *  - The price itself is not a text: it stays the same in every language and
 *    is written once, in src/lib/site.ts (`PRICE_AMOUNT`).
 *
 * Copy sources: qualireps-v2/qualireps-audit/Landing page textes.md and the
 * comments of each page (src/views/).
 */
export const en = {
  site: {
    /** src/lib/site.ts SITE_TAGLINE. */
    tagline: 'The strength ledger.',
    /** Alt text of the share image (og:image:alt, twitter:image:alt). */
    ogImageAlt: 'QualiReps — The strength ledger. Bodyweight, kettlebell, your own exercises.',
  },

  /** Header, footer and navigation (src/layouts/Base.astro). */
  layout: {
    logoLabel: 'QualiReps home',
    navPrimaryLabel: 'Primary',
    navFooterLabel: 'Footer',
    nav: {
      home: 'Home',
      howItWorks: 'How it works',
      forms: 'Forms',
      science: 'Science',
      pricing: 'Pricing',
    },
    footer: {
      meta: 'A strength ledger · v1.0',
      howItWorks: 'How it works',
      forms: 'Forms',
      science: 'Science',
      pricing: 'Pricing',
      privacy: 'Privacy',
      terms: 'Terms',
      refund: 'Refund',
      legal: 'Legal',
      contact: 'Contact',
      copyright: '© 2026 {site}',
      built: 'No tracking in the app · No ads · No subscription',
      /** Label of the language switcher (a nav landmark). */
      languagesLabel: 'Language',
    },
    /**
     * The browser-language suggestion, written in the language it suggests:
     * an English visitor on a French page reads the English line.
     */
    suggest: {
      text: 'This page exists in English.',
      link: 'Read it in English',
      dismiss: 'Close',
    },
  },

  /** Shared bits used by several pages. */
  common: {
    installFree: 'Install QualiReps — free',
    breadcrumbHome: 'Home',
  },

  /** The Free / Paid lists (src/lib/offer.ts), shared by home, /pricing and /buy. */
  offer: {
    free: [
      'One active exercise, on any path, with every level of that path',
      'Archive it and start another at any time',
      'Check sets, set sizes, rest, history, export and backup',
      'All form guides',
    ],
    paid: [
      'As many exercises as you want on the paths, at the same time',
      'Unlimited exercises of your own',
      'Loads in kg or lb on your own exercises',
      'One license key for your other devices',
    ],
    lockup: 'One purchase, lifetime license. No subscription, no ads.',
  },

  /** The install block (src/components/PlatformInstall.astro). `{host}` = app.qualireps.app. */
  install: {
    android: {
      label: 'Android',
      badge: 'Android',
      platform: 'Chrome · install from browser',
      title: 'Android',
      steps: [
        'Open {host} in Chrome.',
        'Tap the menu (⋮), then "Install app" (or "Add to Home Screen").',
        'It installs like a native app and runs fully offline.',
      ],
      qrLabel: 'Scan with your phone:',
      qrAlt: 'QR code linking to QualiReps on Google Play',
    },
    desktop: {
      label: 'Desktop',
      badge: 'Desktop',
      platform: 'Chrome · Edge',
      title: 'Desktop',
      steps: [
        'Open {host} in Chrome or Edge.',
        'Click the install icon in the address bar.',
        'It runs offline as a standalone app.',
      ],
    },
    ios: {
      label: 'iOS',
      badge: 'iOS',
      platform: 'Safari',
      title: 'iOS',
      steps: [
        'Open {host} in Safari. (If the page opened inside another app — Reddit, Instagram, email — tap ⋯ or the Safari icon, then "Open in Safari".)',
        'Tap the Share button — the square with an upward arrow. (At the bottom of the screen on iPhone, at the top on iPad.)',
        'Scroll down and tap "Add to Home Screen".',
        'Tap "Add" in the top-right corner.',
      ],
      note: 'QualiReps now lives on your home screen — opens full-screen, no browser bar.',
    },
    open: 'Open {host}',
  },

  /** src/components/PlayBadge.astro (gated out while PLAY_TWA_ENABLED is false). */
  playBadge: {
    label: 'Get it on Google Play',
    small: 'GET IT ON',
    strong: 'Google Play',
  },

  /** Home page (src/views/HomePage.astro). */
  home: {
    title: 'QualiReps — the strength ledger',
    description:
      'A strength ledger that never asks you to fail — not even to measure your max. Every set sized from your max, counted in reps left.',
    hero: {
      eyebrow: 'A strength ledger · v1.0',
      h1: 'Get stronger without guessing.',
      sub: 'Every set, every max, every level, every load — kept on your phone. QualiReps sizes each set from your max and counts everything in reps left: it never asks you to train to failure, not even to measure your max. A tool, not a coach.',
      note: "No program to follow, no sessions to plan. Open it, see what's ready, do your set.",
      howItWorks: 'How it works',
      priceLeadIn: 'Lifetime license —',
      priceTerms: '· pay once, like a book. No account, no ads, no subscription.',
      metaTrainK: 'Train',
      metaTrainV: 'Bodyweight paths · Kettlebell · Your own exercises',
      metaPlatformK: 'Platform',
      metaPlatformV: 'Web app · Android, iOS, desktop',
      metaPricingK: 'Pricing',
      /** HTML: `{price}` is the price element. */
      metaPricingVHtml: 'One exercise free · {price} once',
      shotAlt:
        'QualiReps home screen: six exercises listed by availability, each with its max and its sets today. Ready first, with their next set as a range: a custom Dumbbell Row at 22 kg (max 12, 6–9 reps per side), the One-Arm Kettlebell Strict Press at 16 kg (max 7, 3–4 reps per side), a Split Squat at level 1 (max 8, 4–5 reps per side) and a Strict Standard Push-Up at level 4 (max 10, 5–7 reps). Then a Hollow Body Hold resting (Wait 2 min) and a Standard Pull-Up resting after a max test.',
    },
    ledger: {
      eyebrow: '01 / The ledger',
      h2: 'What it keeps.',
      paras: [
        'Your max for each exercise, and the date you set it. Every set you log, with its reps or seconds, its load and its time — including the sets you forgot to log and add later. Every max you set, at each level and each load. History by exercise and by day, a curve of your maxes, CSV export and a full backup file.',
        'It is a notebook that does the arithmetic. QualiReps receives none of your training data. For a web purchase, Paddle, which handles the payment, receives your email.',
        'The scale and the mirror move slowly, and not always in the right direction. When everything seems stuck, your ledger shows what has moved: a higher max, a harder level, a heavier load.',
      ],
    },
    method: {
      eyebrow: '02 / The arithmetic',
      h2: 'What it works out.',
      principles: [
        {
          t: 'The next set.',
          d: 'Given as a range, sized from your max: from half your max for strength to your max minus 3 for muscle. Always at least two reps short of your max. You choose where to land.',
        },
        {
          t: 'The rest.',
          d: 'After each set, tap how many reps you had left: 0, 1, 2 or 3+. The minimum rest follows: 2 minutes with 3+ left, 3 with 2, 5 with 1, 15 with 0. A set with nothing left marks your limit: your max becomes the reps you did, higher or lower.',
        },
        {
          t: 'Your max.',
          d: 'Set it with a check set: as many clean reps as you can while keeping 2 in reserve. For a hold, a check hold: stop at the first sign your position slips. No maximal effort. A full test is there if you want it; that exercise then rests at least 15 minutes.',
        },
      ],
      /** HTML: the link to the Science page. */
      researchLineHtml:
        'Why stop short of failure? See <a href="/science/training-to-failure" class="inline-link">what the research says</a>.',
      /** HTML: the link to How it works. */
      afterGridHtml:
        'The next set button stays off until the rest is over. The rules are written down, the same every day: <a href="/how-it-works" class="inline-link">How it works →</a>',
      closing: 'QualiReps is a tool, not a coach. It tells you when the next set is safe.',
    },
    research: {
      eyebrow: '03 / Research',
      h2: 'Built on research.',
      intro: 'The rules come from published studies, not from habit. Four of them:',
      /** `textHtml` is HTML; the links (href) stay in the page. */
      studies: [
        {
          textHtml:
            '<strong>Early strength comes mostly from your nervous system</strong>: after four weeks of training, motor units fired faster, by about 3 impulses per second.',
          label: 'Del Vecchio et al., 2019 →',
        },
        {
          textHtml:
            '<strong>Stopping short of failure builds strength about as well as going all the way</strong>.',
          label: 'Robinson et al., 2024 →',
        },
        {
          textHtml:
            '<strong>Sets kept well short of failure are recovered from within hours; sets taken to failure take one to two days.</strong> That is why QualiReps measures your max with 2 reps in reserve, and never asks you to go to failure.',
          label: 'Morán-Navarro et al., 2017 →',
        },
        {
          textHtml:
            '<strong>Adding reps or adding load: both make you stronger.</strong> You choose when to move up.',
          label: 'Plotkin et al., 2022 →',
        },
      ],
      /** The second link of the third study. */
      moreLabel: 'González-Badillo et al., 2016 →',
    },
    train: {
      eyebrow: '04 / Exercises',
      h2: 'What you train.',
      /** The two families of paths, by equipment (lot 5, 2026-12-06). */
      noEquipH: 'No equipment',
      noEquipP:
        'Push-ups and squats, each a ladder of harder variations — from a push-up against the wall to the one-arm push-up, from an assisted squat to the free pistol. A chair or a bench is all you need. Each level has a passage criterion; you decide when to move.',
      withEquipH: 'With equipment',
      withEquipP:
        'Pull-ups on a bar, from a supported hang to the one-arm pull-up, each level with its passage criterion. And the kettlebell press: one movement, your bell. Set the weight you own; change it when you choose.',
      ownH: 'Your own exercises',
      ownP: 'Anything outside the paths, with a load if it has one — dumbbells, a barbell, a machine. Kilograms or pounds.',
      lockup: 'With a license, as many exercises as you like, on the paths and of your own.',
    },
    practice: {
      eyebrow: '05 / Practice',
      h2: 'No sessions to plan.',
      p1: 'QualiReps works like a training log, without workouts to build or programs to follow. Every exercise keeps its own dose and its own rest, so the app always knows what is ready. Do a set between two meetings, a full evening of training, or both: you decide when, the app makes sure each set is the right size and comes after enough rest.',
      /** HTML: <em> around the practice's name. */
      p2Html:
        'Strength and muscle come from the same exercise: each set is a range, and you choose where to land. Short sets spread through the day, a practice known as <em>Greasing the Groove</em>, or a full session: both work.',
    },
    calm: {
      eyebrow: '06 / Principles',
      h2: 'Calm by design.',
      intro:
        'QualiReps follows the principles of calm technology: ask for as little attention as possible, inform without pushing.',
      items: [
        'No account, no email, no password.',
        'QualiReps receives none of your training data, and the app works offline. For a web purchase, Paddle, which handles the payment, receives your email.',
        'No ads, no tracking in the app.',
        'No badges, no streaks, no messages telling you to do more.',
        'Never asks you to train to failure.',
        'Pay once, like a book. No subscription.',
      ],
    },
    why: {
      eyebrow: '07 / Origin',
      h2: 'Why I built it.',
      paras: [
        'I built QualiReps to track my own progress and manage my recovery properly. I like to train as often as I want, and the soreness from sets taken to failure kept costing me days. So I stopped going to failure, even to test my max, and wanted a tool that made it simple: every set sized, every rest timed, an honest record.',
        'QualiReps has a few bodyweight paths, built on what calisthenics practitioners have long done, and a notebook for everything else — so anyone can log what they practice and progress at their own pace.',
      ],
      signature: '— Olivier, independent developer near Paris',
    },
    pricing: {
      eyebrow: '08 / Pricing',
      h2: 'Free and paid.',
      freeH: 'Free',
      /** HTML: `{price}` is the price element. */
      paidHHtml: 'Paid · {price} once',
    },
    screenshots: {
      eyebrow: '09 / Screenshots',
      h2: 'See it.',
      /** In the order of the gallery (screens 03, 08, 09, 06). */
      shots: [
        {
          caption: 'Rest set by what you had left',
          alt: 'Split Squat, Squat path Level 1 of 10, max 9 left and 8 right: one set logged today (4 left, 4 right). Next set 4–5 reps per side, with a counter for each side; Resting · 02:50, the reserve buttons 0, 1, 2 and 3+ greyed out, Log a past set still available',
        },
        {
          caption: 'Your load, your call',
          alt: 'Set max screen, moving to 62.5 kg: “How will you set your max?” with four choices — Check set, marked Recommended (as many clean reps as you can, keeping 2 in reserve), Use estimated max (suggested start: 8 reps), Already performed, and Full test',
        },
        {
          caption: 'Every set, kept',
          alt: 'History screen: a Max evolution curve with a 16 kg and a 12 kg tab, three measured maxes rising from 29 September to 26 October 2026, then sessions by day — Today, Yesterday, 4 days ago, 5 days ago — with their sets and reps',
        },
        {
          caption: 'Your own exercises, with loads',
          alt: 'Custom exercise form: reps or seconds, bilateral or unilateral, With load set to 10 kg (kg or lb) — “Pick a load you can lift 5 to 10 times in clean form. Your max is tied to it.” — and a criterion of 10 reps: “When your max reaches it, the app suggests a heavier load.”',
        },
      ],
    },
    install: {
      eyebrow: '10 / Get QualiReps',
      h2: 'Install.',
      lead: 'Install free from your browser. Android, desktop and iOS run the same web app; after the first load it works offline, except for purchasing.',
    },
    forms: {
      eyebrow: '11 / Form guides',
      h2: 'Form guides.',
      lead: 'One guide for every level of the bodyweight paths, and one for the kettlebell press: set-up, the rep, what to watch for. Free to read, here and in the app.',
      /** The count on each path card: " guide" after 1, " guides" otherwise. */
      guideOne: ' guide',
      guideMany: ' guides',
      browseAll: 'Browse all form guides →',
    },
    faq: {
      eyebrow: '12 / Frequently asked',
      h2: 'Questions.',
      /** `a` is HTML; `{price}` is the price element. */
      items: [
        {
          q: 'Can I try it before paying?',
          a: 'Yes. The free version runs on one active exercise, on any path, with every level of that path. Everything works on it: check sets, set sizes, rest, history, export and backup. To practice something else, archive it and start another.',
        },
        {
          q: 'What does the purchase add?',
          a: 'As many exercises as you want at the same time, on the paths and of your own, with loads. {price} once: a lifetime license, no subscription, no ads.',
        },
        {
          q: 'How do I pay, and use my other devices?',
          a: 'You pay once through Paddle, either from inside the app or <a href="/buy">on the web</a>. The license key is emailed to you, and in the app it is shown under Settings → License. On another device, tap “I have a license” or “Enter key →” and type the key. It is checked on the device; there is no account.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes, after the first load. The app’s files are cached on your device, and your data is stored there too. Purchasing is the exception: it needs a connection.',
        },
        {
          q: 'What data leaves my device?',
          a: 'QualiReps receives none of your training data. Your exercises, sets and maxes stay in your browser’s storage on the device. The app has no account, no ads, no analytics, no trackers and no third-party fonts. Buying is the one exception: the app loads Paddle’s checkout, where you type your email; our server then receives the Paddle transaction id, fetches your email from Paddle and sends you the license key through an email provider, Resend. This website is different from the app: it counts visits with GoatCounter, and some pages load Paddle’s script to show the price in your currency. See the <a href="/privacy">privacy policy</a>.',
        },
        {
          q: 'What if I lose or replace my phone?',
          a: 'Your data lives only on the device, so keep a backup. Settings → Data → “Export backup” writes a JSON file with everything, including your license key; the file is not encrypted, so keep it somewhere safe. “Import backup” on another device replaces that device’s data with the file’s. The app reminds you after 30 days without a backup.',
        },
        {
          q: 'Strength or muscle?',
          a: 'Both, from the same exercise. Each set is given as a range: the low end, half your max, builds strength with short, crisp sets; the high end, your max minus 3, brings you closer to your max, where muscle grows. After each set you tap how many reps you had left, and the rest follows from it. Every set leaves a margin.',
        },
        {
          q: 'Is this Greasing the Groove?',
          a: 'It can be. Greasing the Groove means short sets spread through the day, well short of failure. QualiReps keeps the ledger for that: stay at the low end of the range, or below. It works just as well for sets done back to back in a session.',
        },
      ],
    },
  },

  /** How it works (src/views/HowItWorksPage.astro). */
  howItWorks: {
    title: 'How it works — QualiReps',
    description:
      'How strength grows — nervous system first, then muscle — and the exact rules QualiReps uses: set size, reps left and rest, check sets and check holds, max tests, breaks.',
    breadcrumb: 'How it works',
    eyebrow: 'How it works',
    h1: 'The rules, written down.',
    lead: 'QualiReps follows the same rules every day, for every exercise. Here they are, in plain words.',
    pricing: 'Pricing',
    /**
     * Each rule: a heading and either explanatory prose (`paras`) or a list
     * (`items`). The texts are HTML, limited to <em> for the app's on-screen
     * labels (and one link).
     */
    rules: [
      {
        h: 'How you get stronger',
        paras: [
          'Strength grows first in your nervous system. To move, your brain recruits motor units — groups of muscle fibers that fire together. Training teaches it to recruit them faster and better: more fibers at once, firing at a higher rate, working together. That speed and quality of recruitment is where most of your early progress comes from, and it is why strength belongs to the movement you practice. It builds through clean, repeated sets.',
          'Then the muscle follows. Asked again and again to work close to its limit, its fibers grow thicker — their number barely changes. This is hypertrophy, and it serves strength: bigger fibers give your nervous system more force to recruit. It comes more slowly, over months.',
          'QualiReps trains both from the same exercise. The low end of each range keeps sets short and crisp, far from failure; the high end brings each set closer to your max, where muscle grows.',
        ],
        items: [],
      },
      {
        h: 'Your max',
        paras: [],
        items: [
          'Every exercise starts from a max: your best clean reps, or your best clean seconds for a hold.',
          'You set your max in one of four ways. A check set, the recommended one: as many clean reps as you can while keeping 2 in reserve; your max becomes those reps plus 2, higher or lower than before, with no maximal effort. A full test, to your last clean rep, followed by at least 15 minutes of rest. A test you have already done. Or an estimate, marked as such, which the app suggests confirming with a check set. When you start an exercise, pick a level or load where you can do 5 to 10 clean reps: that is where sets size best. A hold has its own check, the check hold, also recommended: hold until the first sign your position is slipping (hips sag, grip slips, or shaking changes your position), then stop; the time held becomes your max, marked estimated, with no maximal effort. Maxes under 3 reps, or under 10 seconds for a hold, use a full test: a check set needs room for at least one rep with 2 left.',
          'Your max also rises when a set shows you can do more: the reps you did plus the reps you had left, marked estimated. Only a check set, a check hold, a test or a set with 0 left can lower it.',
        ],
      },
      {
        h: 'The size of each set',
        paras: [],
        items: [
          'Each next set is given as a range. Low end: half your max, rounded down. High end: your max minus 3, never below the low end. Every set leaves at least 2 reps in reserve.',
          'With a max of 1 or 2, no full set is proposed: the app suggests an easier variation (or a lighter load), slow negatives, or holding the hardest position. Single reps, well spaced, remain possible.',
          'Holds: half your max time, 30 seconds at most.',
          'One-sided exercises are sized from your weaker side.',
        ],
      },
      {
        h: 'Rest',
        paras: [],
        items: [
          'After each set, tap how many reps you had left: 0, 1, 2 or 3+. The exercise then rests at least 2 minutes with 3+ left, 3 minutes with 2, 5 minutes with 1 and 15 minutes with 0. The app keeps the more cautious of what you tapped and how far the set was below your max.',
          '0 marks your limit: the exercise rests at least 15 minutes, and your max becomes the reps you did, higher or lower than before. It is not a test. The app then shows: <em>Rest at least 15 min. If you still feel drained, wait longer.</em>',
          'A hold taken to your max or beyond marks your limit too: the time held becomes your max, and the exercise rests at least 15 minutes.',
          'Rest is counted for each exercise on its own. The reserve buttons (or <em>Log set</em> for a hold) stay off until the exercise is <em>Fresh</em> again.',
        ],
      },
      {
        h: 'Checks and tests',
        paras: [],
        items: [
          'Before a full test, warm up: a few minutes of light movement, then 2 or 3 short sets building up, a short rest, then test.',
          'After a full test, the exercise rests at least 15 minutes, with the same line: <em>Rest at least 15 min. If you still feel drained, wait longer.</em> A check set and a check hold need no maximal effort: after a check set the exercise rests 3 minutes, like a set with 2 left; after a check hold, 5 minutes, like a set with 1 left. Your other exercises are not affected.',
          'A new full test at the same level waits 48 hours.',
          'A check set, a check hold or an estimated max is never a maximal effort: no rest beyond the usual.',
          'About every three weeks, or after a solid volume of work, the app suggests a check set to keep your max current, never sooner than a week after the last one (a check hold for a hold; a full test for small maxes).',
        ],
      },
      {
        h: 'After a break',
        paras: [],
        items: [
          'After 2 weeks without a set on an exercise, the sets proposed on the day you return to it are a little lighter: sized from 90% of your max, or 80% after 4 weeks. From the next day they are sized from your max again; your max itself never changes.',
          'After 4 weeks, a check set is recommended (a check hold for a hold; a full test for small maxes). Nothing is blocked.',
        ],
      },
      {
        h: 'Levels and loads',
        paras: [],
        items: [
          'Each level of a bodyweight path has a passage criterion. When your max reaches it, the app says so and offers <em>Change level</em>.',
          'Your own exercises with a load, like the kettlebell press, have a criterion you set: 10 reps by default. When your max reaches the criterion, the app suggests a heavier load.',
          'Changing level or load means setting a new max, with a check set if you like (a check hold when the new level is a hold). If a heavier load would bring your max below 5, the app says so and suggests a smaller step, except for kettlebells, which go up in large steps.',
        ],
      },
      {
        h: 'Sets logged later',
        paras: [],
        items: [
          '<em>Log a past set</em> records a set you forgot. It counts in your volume and is never refused: not during rest, not on a rest day.',
          'A past set cannot be dated in the future, or before your last check set, check hold or max test.',
        ],
      },
      {
        h: 'Rest days',
        paras: [],
        items: [
          'Under Settings → <em>Active days</em>, you choose the days you train. All seven days are active by default.',
          'On a rest day, no set can be logged live. Past sets can still be added.',
        ],
      },
      {
        h: 'What the app does not do',
        paras: [],
        items: [
          'No program. No imposed goal. No automatic move to the next level or the next load.',
          'It never asks you to go to failure. Why stop short of failure? See <a href="/science/training-to-failure">what the research says</a>.',
          'The app shows when the next set is safe. What you train stays your decision.',
        ],
      },
    ],
  },

  /** Pricing (src/views/PricingPage.astro). */
  pricing: {
    title: 'Pricing — QualiReps',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'One exercise free, with every level of its path. {price} once adds unlimited exercises, on the paths and of your own, and loads in kg or lb. Paid through Paddle; no subscription, no ads.',
    eyebrow: 'Pricing',
    /** HTML: `{price}` is the price element. */
    h1OfferHtml: 'One exercise free. As many as you want for {price}.',
    lead: 'Install free from your browser and use the whole ledger on one exercise, for as long as you like. Pay once for as many exercises as you want, on the paths and of your own, with loads. No subscription.',
    freeLabel: 'Free',
    freeH: 'Free',
    freeAmount: '0 €',
    freeSub: 'The ledger, on one exercise.',
    /** HTML: `{app}` is the link to the web app. */
    freeFootHtml: 'Install from {app} on any platform.',
    paidLabel: 'Lifetime',
    paidH: 'Lifetime',
    paidPeriod: 'one-time',
    paidSubOffer: 'Unlimited exercises, on the paths and your own.',
    ctaInstall: 'Install free — unlock in the app',
    reassure:
      "Install free, then buy from inside the app when you're ready. That device activates on its own; there is no key to copy there.",
    /** HTML: the link to /buy. */
    buyNowHtml: 'Buying before you install? <a href="/buy">Buy now</a> — we\'ll email your license key.',
    checkoutAtLaunch: 'Checkout opens at launch',
    faqLabel: 'Pricing questions',
    faqTitle: 'Questions',
    /** `a` is HTML. */
    faq: [
      {
        q: 'How does the purchase work?',
        a: 'Open QualiReps, tap “Get QualiReps” and pay once through Paddle. The app then fetches your license key and activates on that device. The key is also emailed to you, and in the app it is shown under Settings → License. You can also <a href="/buy">buy on the web</a> first; the key arrives by email.',
      },
      {
        q: 'Is there a limit on the number of exercises?',
        a: 'With a license, no: as many exercises as you want, on the paths and of your own, with loads in kg or lb. The free version keeps one active exercise; archive it to start another.',
      },
      {
        q: 'Does one license cover all my devices?',
        a: 'Yes. The same key works on Android, iOS and desktop: enter it wherever you install QualiReps. It is checked on the device.',
      },
      {
        q: 'Do I need an account?',
        a: 'No. No sign-up, no email, no password. The license key is the only credential: keep it, and enter it again if you reinstall.',
      },
      {
        q: "What's your refund policy?",
        a: 'It is set out in the <a href="/refund">Refund Policy</a>.',
      },
    ],
  },

  /** Buy (src/views/BuyPage.astro). */
  buy: {
    title: 'Buy QualiReps — lifetime license',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'One-time {price} purchase: a lifetime license, no subscription, no ads. Delivered as a license key by email and on the success page.',
    eyebrow: 'Checkout',
    h1: 'QualiReps — lifetime license',
    /** HTML: `{price}` is the price element. */
    leadHtml:
      'One purchase, {price}. Lifetime access, no subscription, no ads. After payment you receive a license key — by email and on the next screen. Enter it in the app to unlock the paid version.',
    /** HTML: `{price}` is the price element. */
    buttonHtml: 'Buy QualiReps — {price}',
    error: 'Checkout could not start. Reload the page, or contact support@qualireps.app.',
    /** HTML: links to the legal pages. */
    fineHtml:
      'Payment is processed by Paddle, our merchant of record. By purchasing you agree to the <a href="/terms">Terms</a>. See also <a href="/privacy">Privacy</a> and <a href="/refund">Refund Policy</a>.',
  },

  /** Thanks (src/views/ThanksPage.astro). */
  thanks: {
    title: 'Thank you — QualiReps',
    description: 'Your QualiReps purchase is complete. Your license key.',
    eyebrow: 'Purchase complete',
    h1: 'Thank you.',
    lead: 'Your license key is below. It has also been sent to your email.',
    loading: 'Retrieving your license key…',
    keyLabel: 'License key',
    copy: 'Copy',
    copied: 'Copied',
    /** HTML: `{app}` is the link to the web app. */
    keyNoteHtml: 'Open {app} and enter it: Settings → License. One license covers Android, iOS, and desktop.',
    error:
      "We couldn't retrieve your key automatically. It has been emailed to you. If it doesn't arrive within a few minutes, contact support@qualireps.app.",
    /** HTML: the link to the refund policy. */
    fineHtml: 'Payment processed by Paddle. See the <a href="/refund">Refund Policy</a>.',
  },

  /** The form guides: index, guide pages, cards (src/lib/content.ts names). */
  forms: {
    /** Path names, in the order of coach-content/index.md. */
    chains: {
      push: 'Push-up path',
      pull: 'Pull-up path',
      squat: 'Squat path',
      kb_press_path: 'Kettlebell press',
    },
    /** The two families of paths, by equipment (lot 5): headings of the guide index. */
    families: {
      noEquipment: 'No equipment',
      withEquipment: 'With equipment',
    },
    /** Name of the group of a guide with no path (none today). */
    otherChain: 'Other',
    breadcrumb: 'Forms',
    index: {
      title: 'Perfect form guides — QualiReps',
      /** `{bodyweight}` = number of bodyweight levels. */
      description:
        'Free perfect form guides for QualiReps: one for each of the {bodyweight} levels of the bodyweight paths, and one for the kettlebell press, at the load you choose.',
      h1: 'Perfect form guides',
      /** `{total}` = number of guides, `{bodyweight}` = number of bodyweight levels. */
      intro:
        '{total} perfect form guides: one for each of the {bodyweight} levels of the bodyweight paths, and one for the kettlebell press, at the load you choose. They are free to read, here and in the app.',
      safety:
        'Practice safely. Consult a qualified professional if you have any doubt about whether a movement is appropriate for you.',
    },
    /** The level badge on a guide card: `{n}` = level number. */
    levelBadge: 'L{n}',
    guide: {
      /** `{name}` = the exercise name. */
      title: '{name} — perfect form guide | QualiReps',
      /** Fallback meta description: `{name}`, `{chain}`. */
      descriptionFallback:
        '{name} — a perfect form guide from the QualiReps {chain}: the movement, the setup, the sensations, the common errors.',
      breadcrumbLabel: 'Breadcrumb',
      levelNavLabel: 'Level navigation',
      previous: '← Previous level',
      next: 'Next level →',
      ctaLead: 'Get QualiReps and put this guide to work.',
      /** HTML: `{price}` is the price element; the link goes to /pricing. */
      ctaAltHtml:
        'Installs from your browser on Android, iOS, and desktop. One exercise free; <a href="/pricing">{price} once</a> adds unlimited exercises, on the paths and of your own, with loads.',
      /** Label before the English name of a translated guide (screen readers). */
      nameEnLabel: 'English name:',
    },
  },

  /** Legal pages: titles and descriptions (the texts are the repo-root .md files). */
  legal: {
    terms: {
      title: 'Terms of Service — QualiReps',
      description:
        'The terms governing use of QualiReps: a strength training ledger. It is a tool, not coaching, medical advice, or a prescription. Purchases on this website and on Google Play.',
    },
    privacy: {
      title: 'Privacy Policy — QualiReps',
      description:
        'QualiReps has no account and receives none of your training data. For a web purchase, Paddle, which handles the payment, receives your email. In the Android app, Android may back up your practice data to your Google account; you can turn this off in your phone’s settings. Purchases on this website and on Google Play, reminders.',
    },
    refund: {
      title: 'Refund Policy — QualiReps',
      description:
        'Purchases on this website are processed by Paddle as merchant of record. You can withdraw within 14 days of purchase, without giving a reason, for a full refund.',
    },
    androidRefund: {
      title: 'Refund Policy for Google Play — QualiReps',
      description:
        'Purchases in the Android app go through Google Play: ask Google Play within 48 hours, then write to us. The EU right of withdrawal for digital content, explained.',
    },
    notice: {
      title: 'Legal Notice — QualiReps',
      description:
        'Publisher, publication director and hosting provider of qualireps.app and the QualiReps application.',
    },
    /** Label of the list of the other language versions. */
    otherVersionsLabel: 'Other languages',
  },

  /** The license e-mail (src/server/email.ts). Plain text. */
  email: {
    subject: 'Your QualiReps license key',
    /** The lines of the body; `{key}` is the license key, `{refundUrl}` the refund page. */
    lines: [
      'Thank you for purchasing QualiReps.',
      '',
      'Your license key:',
      '',
      '{key}',
      '',
      'Enter it in the app: Settings → License.',
      '',
      'One license covers every platform — Android, iOS, and desktop. Keep this',
      'email; re-enter the key if you reinstall.',
      '',
      'Refund policy: {refundUrl}',
    ],
  },
} as const;

/** Turns the literal types of `en` into plain strings, keeping every key and each list's length. */
type Widen<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Widen<T[K]> }
    : { readonly [K in keyof T]: Widen<T[K]> };

/** The shape every language must have. */
export type Dict = Widen<typeof en>;
