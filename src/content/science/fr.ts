/**
 * La page Science en français (/fr/science/training-to-failure). Recréée à
 * partir de l'anglais (./en.ts, qui fait autorité) et du brouillon
 * docs/drafts/science-training-to-failure.fr.md ; les écarts avec le brouillon
 * sont notés dans qualireps-v2/i18n/SITE-NOTES.md (partie B), le passage au
 * tutoiement dans qualireps-v2/i18n/fr/NOTES-site-tu.md. Mêmes affirmations,
 * chiffres, études et réserves qu'en anglais ; la citation de l'ACSM reste en
 * anglais, suivie d'une traduction signalée comme telle. Tutoiement (décision
 * du 01/12/2026), glossaire qualireps-v2/i18n/glossary.md, espaces insécables
 * (U+00A0) avant « : ; ? » et dans les guillemets.
 */
import type { ScienceContent } from './types';

export const fr: ScienceContent = {
  title: 'Faut-il s’entraîner jusqu’à l’échec ? Ce que dit la recherche · QualiReps',
  headline: 'Faut-il s’entraîner jusqu’à l’échec ? Ce que dit la recherche',
  description:
    'Pour la force, s’arrêter environ deux répétitions avant l’échec musculaire marche à peu près aussi bien que l’échec, et on récupère plus vite. Ce que disent les méta-analyses et l’ACSM.',
  eyebrow: 'Science',
  published: 'Publié en {date}',
  publishedDate: 'novembre 2026',
  intro: [
    '<strong>Réponse courte : pour la force, non.</strong> S’arrêter environ deux répétitions avant l’échec développe la force à peu près aussi bien qu’aller jusqu’au bout, et tu récupères plus vite. Pour le volume musculaire, s’approcher de l’échec compte davantage : s’en approcher, pas forcément y aller.',
    'S’entraîner jusqu’à l’échec, c’est poursuivre une série jusqu’à ne plus pouvoir faire une seule répétition de plus avec une technique correcte. L’entraînement sous-maximal, c’est s’arrêter avant ce point, en gardant des répétitions en réserve (RIR, de l’anglais <em lang="en">reps in reserve</em>).',
  ],
  sections: [
    {
      heading: 'Ce que disent les revues de la recherche',
      blocks: [
        {
          p: 'En 2026, l’American College of Sports Medicine (ACSM) a publié une prise de position fondée sur 137 revues systématiques et plus de 30 000 participants. Sur ce point, sa conclusion est nette : « <span lang="en">Completing sets to fatigue (momentary muscular failure) does not enhance gains in strength, hypertrophy, and power.</span> » (traduction : « Mener les séries jusqu’à la fatigue (l’échec musculaire momentané) n’améliore pas les gains de force, d’hypertrophie et de puissance. ») Elle range aussi les exercices au poids du corps et les bandes élastiques dans l’entraînement contre résistance, et note que les données ne sont pas assez précises pour fixer un nombre exact de répétitions en réserve ([[ACSM 2026]]).',
        },
        {
          p: 'Une méta-analyse de 2022 portant sur 15 études n’a trouvé aucune différence significative entre l’entraînement jusqu’à l’échec et l’entraînement sans échec, ni pour la force ni pour le volume musculaire. Quand la quantité totale de travail n’était pas égalisée, s’arrêter avant l’échec ressortait légèrement devant pour la force. Chez les pratiquants entraînés, l’analyse a trouvé un avantage à l’échec pour le volume musculaire ([[Grgic et al. 2022]]).',
        },
        {
          p: 'Une méta-analyse plus ancienne de huit études, corrigée par son erratum, trouvait elle aussi des gains de force semblables avec et sans échec ([[Davies et al. 2016]]).',
        },
        {
          p: 'Une analyse de 2024 s’est intéressée à la distance de l’échec à laquelle les séries s’arrêtaient, mesurée en répétitions en réserve. Les gains de force restaient semblables sur une large plage de répétitions en réserve. Le gain musculaire, lui, augmentait à mesure que les séries s’arrêtaient plus près de l’échec ([[Robinson et al. 2024]]).',
        },
        {
          p: 'Une méta-analyse de 2023 centrée sur le volume musculaire n’a trouvé qu’un avantage négligeable à l’échec dans l’ensemble, et rien qui montre qu’aller jusqu’à l’échec momentané fasse mieux que s’arrêter avant ([[Refalo et al. 2023]]).',
        },
      ],
    },
    {
      heading: 'Fatigue et récupération',
      blocks: [
        {
          p: 'L’échec a un coût que les tableaux de résultats ne montrent pas : la récupération. Dans une étude de 2017 sur des pratiquants entraînés, les séries menées jusqu’à l’échec ont allongé la récupération de 24 à 48 heures au plus, par rapport à un arrêt avant l’échec, même à travail total égal ([[Morán-Navarro et al. 2017]]). Dans une étude de 2016, trois séries de huit répétitions jusqu’à l’échec réduisaient encore la hauteur de saut 48 heures plus tard, alors qu’après trois séries de quatre avec la même charge, la récupération était complète en six heures ([[González-Badillo et al. 2016]]).',
        },
        { p: 'Récupérer plus vite, c’est ce qui compte si tu veux pratiquer un mouvement souvent.' },
      ],
    },
    {
      heading: 'Estimer tes répétitions en réserve',
      blocks: [
        {
          p: 'S’arrêter avant l’échec ne marche que si tu sais combien de répétitions il te reste. On y arrive assez bien, avec un biais : en moyenne, on sous-estime d’environ une répétition ce qu’il reste ([[Halperin et al. 2022]]). Les estimations sont plus justes près de l’échec et sur des séries courtes, moins justes loin de l’échec et sur des séries longues ([[Halperin et al. 2022]] ; [[Zourdos et al. 2021]]). L’échelle des répétitions en réserve a été proposée comme un moyen pratique de régler la charge d’entraînement au jour le jour ([[Zourdos et al. 2016]]).',
        },
        {
          p: 'Deux conséquences pratiques : garde une marge d’environ deux répétitions plutôt que de viser exactement une, et revérifie ton max de temps en temps, parce que ton estimation dérive.',
        },
      ],
    },
    {
      heading: 'Ce que la recherche ne dit pas',
      blocks: [
        {
          ul: [
            'Elle ne montre pas que s’arrêter avant l’échec évite les blessures. Aucune de ces études ne l’a mesuré.',
            'Elle ne montre pas que s’arrêter avant l’échec développe plus de muscle que l’échec. Pour le volume musculaire, s’approcher de l’échec semble aider.',
            'La plupart de ces études portaient sur de jeunes adultes qui soulevaient des charges. L’ACSM compte l’entraînement au poids du corps comme de l’entraînement contre résistance, mais peu d’études testent directement les exercices au poids du corps.',
          ],
        },
      ],
    },
    {
      heading: 'Comment QualiReps l’applique',
      cta: true,
      blocks: [
        {
          p: 'QualiReps est un carnet d’entraînement de force fondé sur l’entraînement sous-maximal : chaque série s’arrête avant l’échec, avec des répétitions en réserve, et le max se mesure sans aller à l’échec.',
        },
        {
          ul: [
            'Chaque série est calculée d’après ton max et reste au moins deux répétitions en dessous.',
            'Après chaque série, tu notes combien de répétitions il te restait : 0, 1, 2 ou 3+. Plus c’était dur, plus le repos est long : 2, 3 ou 5 minutes, et 15 sans plus rien en réserve.',
            'Pour mettre ton max à jour sans aller à l’échec, une série de calibrage s’arrête avec deux répétitions en réserve, et une tenue de calibrage s’arrête au premier signe que ta position lâche. Ni l’une ni l’autre n’est un effort maximal.',
            'Un test de max, ou toute série sans plus rien en réserve, est suivi d’au moins 15 minutes de repos pour cet exercice ; si tu te sens encore entamé, attends plus longtemps. Tes autres exercices ne sont pas concernés.',
            'Si le volume musculaire est ton objectif principal, vise le haut de chaque fourchette : il rapproche les séries de ton max, toujours avec une marge.',
          ],
        },
        { p: 'Pour la force, la recherche montre des progrès dès quelques séries par semaine, à condition de pratiquer régulièrement ([[ACSM 2026]]) ; QualiReps propose au moins 2 séries par jour, si possible tous les jours, pour en faire une habitude.' },
        { p: 'QualiReps applique ces résultats. L’application n’est approuvée ni par l’ACSM ni par les auteurs cités.' },
      ],
    },
  ],
  cta: { howItWorks: 'Voir comment ça marche →', install: 'Installer QualiReps — gratuit' },
  sourcesHeading: 'Sources',
  sourcesNote: 'Les références sont données dans leur langue d’origine.',
  freeFullText: 'Texte intégral gratuit',
};
