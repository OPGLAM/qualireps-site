/**
 * The Science page in English (/science/training-to-failure) — the authority
 * for every other language: each translation says the same claims, figures,
 * studies and caveats, no more, no less.
 *
 * Copy validated by Olivier (English, 2026-11-28), with the changes listed in
 * the science-page report: the 2016 Int J Sports Med study cited by its
 * authors, the RIR scale's stated purpose (Zourdos et al. 2016, abstract), and
 * the muscle bullet (the app has no Focus setting since lot B: the range's high
 * end). App rules checked against qualireps-v2 @ c52ff14 and /how-it-works.
 * Sources, their checks and the JSON-LD: src/lib/science.ts. Conventions:
 * ./types.ts.
 */
import type { ScienceContent } from './types';

export const en: ScienceContent = {
  title: 'Do you need to train to failure? What the research says · QualiReps',
  headline: 'Do you need to train to failure? What the research says',
  description:
    'For strength, stopping a couple of reps short of failure works as well as failure, with faster recovery. What the meta-analyses and the ACSM say.',
  eyebrow: 'Science',
  published: 'Published {date}',
  publishedDate: 'November 2026',
  intro: [
    '<strong>Short answer: for strength, no.</strong> Stopping a couple of reps short of failure builds strength about as well as going all the way, and you recover faster. For muscle size, getting close to failure matters more — close, not necessarily all the way.',
    'Training to failure means continuing a set until you cannot complete another rep in good form. Submaximal training means stopping before that point, with reps left in reserve (RIR).',
  ],
  sections: [
    {
      heading: 'What the research reviews say',
      blocks: [
        {
          p: 'In 2026, the American College of Sports Medicine published a position stand built on 137 systematic reviews and more than 30,000 participants. Its conclusion on this point is direct: "Completing sets to fatigue (momentary muscular failure) does not enhance gains in strength, hypertrophy, and power." It counts bodyweight exercises and resistance bands as resistance training too, and notes that the evidence is not precise enough to set an exact number of reps in reserve ([[ACSM 2026]]).',
        },
        {
          p: 'A 2022 meta-analysis of 15 studies found no significant difference between failure and non-failure training, for strength or for muscle size. When the total amount of work was not matched, stopping short of failure came out slightly ahead for strength. In trained lifters, the analysis found an advantage for failure on muscle size ([[Grgic et al. 2022]]).',
        },
        {
          p: 'An earlier meta-analysis of eight studies, as corrected by its erratum, also found similar strength gains with and without failure ([[Davies et al. 2016]]).',
        },
        {
          p: 'A 2024 analysis looked at how close to failure sets were stopped, measured in reps in reserve. Strength gains stayed similar across a wide range of reps in reserve. Muscle growth improved as sets ended closer to failure ([[Robinson et al. 2024]]).',
        },
        {
          p: 'A 2023 meta-analysis focused on muscle size found only a trivial advantage for failure overall, and no evidence that going to momentary failure beats stopping short ([[Refalo et al. 2023]]).',
        },
      ],
    },
    {
      heading: 'Fatigue and recovery',
      blocks: [
        {
          p: "Failure has a cost that results tables don't show: recovery. In a 2017 study of trained lifters, sets taken to failure slowed recovery by up to 24 to 48 hours compared with stopping short, even when the total work was the same ([[Morán-Navarro et al. 2017]]). In a 2016 study, three sets of eight to failure still reduced jump height 48 hours later, while three sets of four with the same load had recovered within six hours ([[González-Badillo et al. 2016]]).",
        },
        { p: 'Faster recovery matters if you want to practise a movement often.' },
      ],
    },
    {
      heading: 'Estimating your reps in reserve',
      blocks: [
        {
          p: 'Stopping short only works if you can tell how many reps you have left. People are reasonably good at it, with a bias: on average, they underestimate the reps they have left by about one ([[Halperin et al. 2022]]). Estimates are more accurate close to failure and on shorter sets, and less accurate far from failure and on long sets ([[Halperin et al. 2022]]; [[Zourdos et al. 2021]]). The reps-in-reserve scale was introduced as a practical way to regulate the daily training load ([[Zourdos et al. 2016]]).',
        },
        {
          p: 'Two practical consequences: keep a margin of a couple of reps rather than aiming for exactly one, and re-check your max from time to time, because your estimate drifts.',
        },
      ],
    },
    {
      heading: 'What the research does not say',
      blocks: [
        {
          ul: [
            'It does not show that stopping short prevents injuries. None of these studies measured that.',
            'It does not show that stopping short builds more muscle than failure. For muscle size, getting closer to failure seems to help.',
            'Most of these studies involved young adults lifting weights. The ACSM counts bodyweight training as resistance training, but few studies test bodyweight exercises directly.',
          ],
        },
      ],
    },
    {
      heading: 'How QualiReps applies it',
      cta: true,
      blocks: [
        {
          p: 'QualiReps is a strength log built on submaximal training: every set stops short of failure, with reps left in reserve — and you can measure your max without going to failure.',
        },
        {
          ul: [
            'Every set is sized from your max and stays at least two reps short of it.',
            'After each set, you note how many reps were left: 0, 1, 2 or 3+. The harder it was, the longer the rest: 2, 3 or 5 minutes, and 15 with nothing left.',
            'To update your max without going to failure, a check set stops with two reps left, and a check hold stops at the first sign your position slips. Neither is a maximal effort.',
            'A max test, or any set with nothing left, is followed by at least 15 minutes of rest for that exercise; if you still feel drained, wait longer. Your other exercises are not affected.',
            'If muscle size is your main goal, aim for the high end of each range: it brings sets closer to your max, still with a margin.',
          ],
        },
        { p: 'For strength, research shows progress from just a few sets a week, as long as you practice regularly ([[ACSM 2026]]); QualiReps suggests at least 2 sets a day, every day if you can, to make it a habit.' },
        { p: 'QualiReps applies these findings. It is not endorsed by the ACSM or by any of the authors cited.' },
      ],
    },
  ],
  cta: { howItWorks: 'See how it works →', install: 'Install QualiReps — free' },
  sourcesHeading: 'Sources',
  freeFullText: 'Free full text',
};
