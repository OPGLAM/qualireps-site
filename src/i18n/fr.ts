/**
 * French interface texts. Same keys as en.ts (`satisfies Dict`: a missing
 * key or a list of another length is a type error). Conventions: see en.ts.
 *
 * Tutoiement (decision of 2026-12-01; the legal pages themselves stay formal);
 * the app's own words (qualireps-v2/messages/fr.json), its style guide
 * (qualireps-v2/i18n/fr/STYLE.md) and the glossary (qualireps-v2/i18n/glossary.md);
 * non-breaking spaces (U+00A0) before « : ; ? ! », inside « », between a
 * number and its unit. Notes on the choices: qualireps-v2/i18n/fr/NOTES-site.md
 * and NOTES-site-tu.md.
 */
import type { Dict } from './en';

export const fr = {
  site: {
    /** src/lib/site.ts SITE_TAGLINE. */
    tagline: 'Le carnet de force.',
    /** Alt text of the share image (og:image:alt, twitter:image:alt). */
    ogImageAlt: 'QualiReps — Le carnet de force. Poids du corps, kettlebell, tes propres exercices.',
  },

  /** Header, footer and navigation (src/layouts/Base.astro). */
  layout: {
    logoLabel: 'Accueil QualiReps',
    navPrimaryLabel: 'Navigation principale',
    navFooterLabel: 'Pied de page',
    nav: {
      home: 'Accueil',
      howItWorks: 'Comment ça marche',
      forms: 'Fiches',
      science: 'Science',
      pricing: 'Tarifs',
    },
    footer: {
      meta: 'Un carnet de force · v1.0',
      howItWorks: 'Comment ça marche',
      forms: 'Fiches techniques',
      science: 'Science',
      pricing: 'Tarifs',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      refund: 'Remboursement',
      legal: 'Mentions légales',
      contact: 'Contact',
      copyright: '© 2026 {site}',
      built: 'Aucun traceur dans l’app · Pas de publicité · Pas d’abonnement',
      /** Label of the language switcher (a nav landmark). */
      languagesLabel: 'Langue',
    },
    /**
     * The browser-language suggestion, written in the language it suggests:
     * an English visitor on a French page reads the English line.
     */
    suggest: {
      text: 'Cette page existe en français.',
      link: 'La lire en français',
      dismiss: 'Fermer',
    },
  },

  /** Shared bits used by several pages. */
  common: {
    installFree: 'Installer QualiReps — gratuit',
    breadcrumbHome: 'Accueil',
  },

  /** The Free / Paid lists (src/lib/offer.ts), shared by home, /pricing and /buy. */
  offer: {
    free: [
      'Un exercice actif, sur le parcours de ton choix, avec tous ses niveaux',
      'Archive-le et passe à un autre quand tu veux',
      'Séries de calibrage, calcul des séries, repos, historique, export et sauvegarde',
      'Toutes les fiches techniques',
    ],
    paid: [
      'Autant d’exercices que tu veux sur les parcours, en même temps',
      'Autant d’exercices personnalisés que tu veux',
      'Des charges en kg ou en lb sur tes exercices personnalisés',
      'La même clé de licence sur tous tes appareils',
    ],
    lockup: 'Un seul achat, une licence à vie. Pas d’abonnement, pas de publicité.',
  },

  /** The install block (src/components/PlatformInstall.astro). `{host}` = app.qualireps.app. */
  install: {
    android: {
      label: 'Android',
      badge: 'Android',
      platform: 'Chrome · installation depuis le navigateur',
      title: 'Android',
      steps: [
        'Ouvre {host} dans Chrome.',
        'Touche le menu (⋮), puis « Installer l’application » (ou « Ajouter à l’écran d’accueil »).',
        'L’app s’installe comme une application native et marche entièrement hors connexion.',
      ],
      qrLabel: 'Scanne-le avec ton téléphone :',
      qrAlt: 'QR code menant à QualiReps sur Google Play',
    },
    desktop: {
      label: 'Ordinateur',
      badge: 'Ordinateur',
      platform: 'Chrome · Edge',
      title: 'Ordinateur',
      steps: [
        'Ouvre {host} dans Chrome ou Edge.',
        'Clique sur l’icône d’installation dans la barre d’adresse.',
        'L’app marche hors connexion, comme une application à part entière.',
      ],
    },
    ios: {
      label: 'iOS',
      badge: 'iOS',
      platform: 'Safari',
      title: 'iOS',
      steps: [
        'Ouvre {host} dans Safari. (Si la page s’est ouverte dans une autre app, comme Reddit, Instagram ou ta messagerie, touche ⋯ ou l’icône Safari, puis « Ouvrir dans Safari ».)',
        'Touche le bouton Partager, le carré avec une flèche vers le haut (en bas de l’écran sur iPhone, en haut sur iPad).',
        'Fais défiler et touche « Sur l’écran d’accueil ».',
        'Touche « Ajouter » en haut à droite.',
      ],
      note: 'QualiReps est maintenant sur ton écran d’accueil : il s’ouvre en plein écran, sans barre de navigateur.',
    },
    open: 'Ouvrir {host}',
  },

  /** src/components/PlayBadge.astro (gated out while PLAY_TWA_ENABLED is false). */
  playBadge: {
    label: 'Disponible sur Google Play',
    small: 'DISPONIBLE SUR',
    strong: 'Google Play',
  },

  /** Home page (src/views/HomePage.astro). */
  home: {
    title: 'QualiReps — le carnet de force et de musculation',
    description:
      'Un carnet de musculation qui ne te demande jamais d’aller à l’échec, pas même pour mesurer ton max. Chaque série est calculée d’après ton max, et après chacune tu notes les répétitions qu’il te restait.',
    hero: {
      eyebrow: 'Un carnet de force · v1.0',
      h1: 'Gagne en force sans tâtonner.',
      sub: 'Tes séries, tes max, tes niveaux et tes charges restent sur ton téléphone. QualiReps calcule chaque série d’après ton max ; après chacune, tu notes les répétitions qu’il te restait. Il ne te demande jamais d’aller à l’échec, pas même pour mesurer ton max. Un outil, pas un coach.',
      note: 'Pas de programme à suivre, pas de séance à planifier. Tu ouvres l’app, tu vois ce qui est prêt, tu fais ta série.',
      howItWorks: 'Comment ça marche',
      priceLeadIn: 'Licence à vie :',
      priceTerms: '· payée une fois. Pas de compte, pas de publicité, pas d’abonnement.',
      metaTrainK: 'Exercices',
      metaTrainV: 'Parcours au poids du corps · Kettlebell · Tes propres exercices',
      metaPlatformK: 'Plateforme',
      metaPlatformV: 'Application web · Android, iOS, ordinateur',
      metaPricingK: 'Tarif',
      /** HTML: `{price}` is the price element. */
      metaPricingVHtml: 'Un exercice gratuit · {price} une fois',
      shotAlt:
        'Écran d’accueil de QualiReps : six exercices classés selon leur disponibilité, chacun avec son max et ses séries du jour. D’abord les exercices prêts, avec leur prochaine série sous forme de fourchette : un rowing haltère personnalisé à 22 kg (max 12, 6–9 reps par côté), le développé kettlebell à un bras, à 16 kg (max 7, 3–4 reps par côté), un split squat au niveau 1 (max 8, 4–5 reps par côté) et une pompe stricte au niveau 4 (max 10, 5–7 reps). Puis une tenue en position creuse au repos (« Repos 2 min ») et une traction stricte au repos après un test de max.',
    },
    ledger: {
      eyebrow: '01 / Le carnet',
      h2: 'Ce qu’il garde.',
      paras: [
        'Ton max pour chaque exercice, et la date où tu l’as fixé. Chaque série notée, avec ses répétitions ou ses secondes, sa charge et son heure, y compris celles que tu avais oublié de noter et que tu ajoutes après coup. Chaque max fixé, à chaque niveau et à chaque charge. L’historique par exercice et par jour, une courbe de tes max, l’export CSV et un fichier de sauvegarde complet.',
        'Un carnet qui fait les calculs à ta place. QualiReps ne reçoit aucune de tes données d’entraînement. Pour un achat sur le web, Paddle, qui gère le paiement, reçoit ton e-mail.',
        'La balance et le miroir bougent lentement, et pas toujours dans le bon sens. Quand tout semble bloqué, ton carnet montre ce qui a avancé : un max plus haut, un niveau plus dur, une charge plus lourde.',
      ],
    },
    method: {
      eyebrow: '02 / Les calculs',
      h2: 'Ce qu’il calcule.',
      principles: [
        {
          t: 'La prochaine série.',
          d: 'Une fourchette calculée d’après ton max : de sa moitié pour la force à ton max moins 3 pour le muscle. Toujours au moins 2 répétitions en réserve. Tu choisis où t’arrêter.',
        },
        {
          t: 'Le repos.',
          d: 'Après chaque série, touche le nombre de répétitions qu’il te restait : 0, 1, 2 ou 3+. Le repos minimum en découle : 2 minutes avec 3+ en réserve, 3 avec 2, 5 avec 1, 15 avec 0. Une série à 0 marque ta limite : ton max devient le nombre de répétitions faites, qu’il monte ou qu’il baisse.',
        },
        {
          t: 'Ton max.',
          d: 'Fixe-le avec une série de calibrage : le plus de répétitions propres possible, en gardant 2 en réserve. Pour une tenue, c’est la tenue de calibrage : tu t’arrêtes au premier signe que ta position commence à lâcher. Aucun effort maximal. Le test complet reste possible si tu le veux ; l’exercice récupère ensuite au moins 15 minutes.',
        },
      ],
      /** HTML: the link to the Science page. */
      researchLineHtml:
        'Pourquoi s’arrêter avant l’échec ? <a href="/science/training-to-failure" class="inline-link">Voici ce que dit la recherche</a>.',
      /** HTML: the link to How it works. */
      afterGridHtml:
        'Les boutons de la prochaine série restent inactifs jusqu’à la fin du repos. Les règles sont publiées, et ce sont les mêmes chaque jour : <a href="/how-it-works" class="inline-link">Comment ça marche →</a>',
      closing: 'QualiReps est un outil, pas un coach. Il te dit quand ta prochaine série est prête.',
    },
    research: {
      eyebrow: '03 / Recherche',
      h2: 'Fondé sur la recherche.',
      intro: 'Les règles viennent d’études publiées, pas de l’habitude. Quatre exemples :',
      /** `textHtml` is HTML; the links (href) stay in the page. */
      studies: [
        {
          textHtml:
            '<strong>Les premiers gains de force viennent surtout du système nerveux</strong> : après quatre semaines d’entraînement, les unités motrices déchargeaient plus vite, d’environ 3 impulsions par seconde.',
          label: 'Del Vecchio et al., 2019 →',
        },
        {
          textHtml:
            '<strong>S’arrêter avant l’échec développe la force à peu près aussi bien qu’aller jusqu’au bout</strong>.',
          label: 'Robinson et al., 2024 →',
        },
        {
          textHtml:
            '<strong>Après des séries arrêtées bien avant l’échec, on récupère en quelques heures ; après des séries menées jusqu’à l’échec, il faut un à deux jours.</strong> C’est pourquoi QualiReps mesure ton max avec 2 répétitions en réserve, et ne te demande jamais d’aller à l’échec.',
          label: 'Morán-Navarro et al., 2017 →',
        },
        {
          textHtml:
            '<strong>Ajouter des répétitions ou ajouter de la charge : dans les deux cas, ta force progresse.</strong> C’est toi qui choisis quand monter.',
          label: 'Plotkin et al., 2022 →',
        },
      ],
      /** The second link of the third study. */
      moreLabel: 'González-Badillo et al., 2016 →',
    },
    train: {
      eyebrow: '04 / Exercices',
      h2: 'Ce que tu travailles.',
      /** The two families of paths, by equipment (lot 5, 2026-12-06). */
      noEquipH: 'Sans matériel',
      noEquipP:
        'Pompes et squat : pour chacun, une échelle de variantes de plus en plus dures. De la pompe au mur à la pompe à un bras, du squat assisté au pistol squat libre. Une chaise ou un banc suffisent. Chaque niveau a un critère de passage ; c’est toi qui décides quand changer.',
      withEquipH: 'Avec matériel',
      withEquipP:
        'Les tractions, sur une barre : de la suspension avec appui à la traction à un bras, chaque niveau avec son critère de passage. Et le développé à la kettlebell : un seul mouvement, ta kettlebell. Indique son poids, et change-le quand tu veux.',
      ownH: 'Tes propres exercices',
      ownP: 'Tout ce qui sort des parcours, avec une charge s’il y en a une : haltères, barre, machine. En kilos ou en livres.',
      lockup: 'Avec une licence, autant d’exercices que tu veux, sur les parcours comme personnalisés.',
    },
    practice: {
      eyebrow: '05 / Pratique',
      h2: 'Aucune séance à planifier.',
      p1: 'QualiReps fonctionne comme un carnet d’entraînement, sans séance à construire ni programme à suivre. Chaque exercice a sa propre dose et son propre repos : l’app sait toujours ce qui est prêt. Une série entre deux réunions, une vraie séance le soir, ou les deux : tu choisis quand, et l’app veille à ce que chaque série soit bien dosée et arrive après assez de repos.',
      /** HTML: <em> around the practice's name. */
      p2Html:
        'Tu travailles la force et le muscle avec le même exercice : chaque série est une fourchette, et tu choisis où t’arrêter. Des séries courtes réparties dans la journée (une pratique connue sous le nom de <em>Greasing the Groove</em>) ou une séance complète : les deux marchent.',
    },
    calm: {
      eyebrow: '06 / Principes',
      h2: 'Discret par principe.',
      intro:
        'QualiReps suit les principes de la technologie calme : te demander le moins d’attention possible, t’informer sans te pousser.',
      items: [
        'Pas de compte, pas d’e-mail, pas de mot de passe.',
        'QualiReps ne reçoit aucune de tes données d’entraînement, et l’app marche hors connexion. Pour un achat sur le web, Paddle, qui gère le paiement, reçoit ton e-mail.',
        'Pas de publicité, aucun traceur dans l’app.',
        'Pas de badges, pas de jours d’affilée à tenir, pas de messages pour te pousser à en faire plus.',
        'Jamais d’échec demandé, pas même pour mesurer ton max.',
        'Un seul paiement, comme un livre. Pas d’abonnement.',
      ],
    },
    why: {
      eyebrow: '07 / Origine',
      h2: 'Pourquoi je l’ai créé.',
      paras: [
        'J’ai créé QualiReps pour suivre mes propres progrès et bien gérer ma récupération. J’aime m’entraîner aussi souvent que j’en ai envie, et les courbatures des séries menées jusqu’à l’échec me coûtaient des jours. Alors j’ai arrêté d’aller à l’échec, même pour tester mon max, et j’ai voulu un outil qui rende ça simple : chaque série calculée, chaque repos chronométré, un historique fidèle.',
        'QualiReps propose quelques parcours au poids du corps, fondés sur ce que font depuis longtemps les pratiquants de calisthenics, et un carnet pour tout le reste : chacun y note ce qu’il pratique et progresse à son rythme.',
      ],
      signature: '— Olivier, développeur indépendant près de Paris',
    },
    pricing: {
      eyebrow: '08 / Tarifs',
      h2: 'Gratuit et payant.',
      freeH: 'Gratuit',
      /** HTML: `{price}` is the price element. */
      paidHHtml: 'Payant · {price} une fois',
    },
    screenshots: {
      eyebrow: '09 / Captures d’écran',
      h2: 'En images.',
      /** In the order of the gallery (screens 03, 08, 09, 06). */
      shots: [
        {
          caption: 'Le repos suit ce qu’il te restait',
          alt: 'Split squat, parcours squat, niveau 1 sur 10, max 9 à gauche et 8 à droite : une série notée aujourd’hui (4 à gauche, 4 à droite). Prochaine série 4–5 reps par côté, avec un compteur pour chaque côté ; « Au repos · 02:50 », les boutons de réserve 0, 1, 2 et 3+ grisés, « Noter une série passée » toujours disponible',
        },
        {
          caption: 'Ta charge, ton choix',
          alt: 'Écran « Ton max », passage à 62,5 kg : « Comment veux-tu fixer ton max ? », avec quatre choix : Série de calibrage, marquée Conseillée (le plus de répétitions propres possible, en gardant 2 en réserve), Utiliser le max estimé (départ suggéré : 8 reps), Test déjà fait, et Test complet',
        },
        {
          caption: 'Toutes tes séries, conservées',
          alt: 'Écran Historique : une courbe « Évolution du max » avec un onglet 16 kg et un onglet 12 kg, trois max mesurés en hausse du 29 septembre au 26 octobre 2026, puis les séances par jour (aujourd’hui, hier, il y a 4 jours, il y a 5 jours) avec leurs séries et leurs répétitions',
        },
        {
          caption: 'Tes propres exercices, avec charge',
          alt: 'Formulaire d’exercice personnalisé : répétitions ou secondes, bilatéral ou unilatéral, avec une charge de 10 kg (kg ou lb) — « Choisis une charge que tu peux soulever 5 à 10 fois avec une technique propre. Ton max est lié à cette charge. » — et un critère de 10 reps : « Quand ton max l’atteint, c’est le signal pour passer à une charge plus lourde. »',
        },
      ],
    },
    install: {
      eyebrow: '10 / Obtenir QualiReps',
      h2: 'Installer.',
      lead: 'Installation gratuite depuis ton navigateur. Android, ordinateur et iOS utilisent la même application web ; après le premier chargement, elle marche hors connexion, sauf pour l’achat.',
    },
    forms: {
      eyebrow: '11 / Fiches techniques',
      h2: 'Fiches techniques.',
      lead: 'Une fiche pour chaque niveau des parcours au poids du corps, et une pour le développé à la kettlebell : la mise en place, la répétition, les points à surveiller. Gratuites, ici et dans l’app.',
      /** The count on each path card: " guide" after 1, " guides" otherwise. */
      guideOne: ' fiche',
      guideMany: ' fiches',
      browseAll: 'Voir toutes les fiches techniques →',
    },
    faq: {
      eyebrow: '12 / Questions fréquentes',
      h2: 'Questions.',
      /** `a` is HTML; `{price}` is the price element. */
      items: [
        {
          q: 'Je peux l’essayer avant de payer ?',
          a: 'Oui. La version gratuite fonctionne avec un exercice actif, sur le parcours de ton choix, avec tous ses niveaux. Tout y marche : séries de calibrage, calcul des séries, repos, historique, export et sauvegarde. Pour travailler autre chose, archive-le et lance un autre exercice.',
        },
        {
          q: 'Qu’est-ce que l’achat ajoute ?',
          a: 'Autant d’exercices que tu veux en même temps, sur les parcours comme personnalisés, avec charge. {price} une fois : une licence à vie, sans abonnement ni publicité.',
        },
        {
          q: 'Comment payer, et utiliser mes autres appareils ?',
          a: 'Tu paies une fois via Paddle, depuis l’app ou <a href="/buy">sur le web</a>. Tu reçois la clé de licence par e-mail, et dans l’app elle s’affiche dans Réglages → Licence. Sur un autre appareil, touche « J’ai une clé de licence » ou « Saisir la clé », puis tape la clé. Elle est vérifiée sur l’appareil : il n’y a pas de compte.',
        },
        {
          q: 'L’app marche hors connexion ?',
          a: 'Oui, après le premier chargement. Les fichiers de l’app sont mis en cache sur ton appareil, et tes données y sont stockées aussi. Seul l’achat demande une connexion.',
        },
        {
          q: 'Quelles données quittent mon appareil ?',
          a: 'QualiReps ne reçoit aucune de tes données d’entraînement. Tes exercices, tes séries et tes max restent dans le stockage du navigateur, sur l’appareil. L’app n’a ni compte, ni publicité, ni mesure d’audience, ni traceur, ni police de caractères externe. Seule exception, l’achat : l’app charge le paiement de Paddle, où tu saisis ton e-mail ; notre serveur reçoit alors l’identifiant de la transaction Paddle, récupère ton e-mail auprès de Paddle et t’envoie la clé de licence par un service d’envoi d’e-mails, Resend. Ce site, lui, n’est pas l’app : il compte les visites avec GoatCounter, et certaines pages chargent le script de Paddle pour afficher le prix dans ta devise. Détails dans la <a href="/privacy">politique de confidentialité</a>.',
        },
        {
          q: 'Et si je perds mon téléphone, ou que j’en change ?',
          a: 'Tes données n’existent que sur l’appareil : fais des sauvegardes. Réglages → Données → « Exporter la sauvegarde » crée un fichier JSON avec tout, y compris ta clé de licence. Ce fichier n’est pas chiffré : garde-le en lieu sûr. « Importer une sauvegarde » sur un autre appareil remplace ses données par celles du fichier. L’app te le rappelle après 30 jours sans sauvegarde.',
        },
        {
          q: 'Force ou muscle ?',
          a: 'Les deux, avec le même exercice. Chaque série t’est donnée sous forme de fourchette : le bas, la moitié de ton max, développe la force par des séries courtes et nettes ; le haut, ton max moins 3, rapproche la série de ton max, ce qui fait grossir les fibres. Après chaque série, tu touches le nombre de répétitions qu’il te restait, et le repos en découle. Chaque série laisse de la marge.',
        },
        {
          q: 'C’est du Greasing the Groove ?',
          a: 'Ça peut l’être. Le Greasing the Groove, ce sont des séries courtes réparties dans la journée, bien avant l’échec. QualiReps en tient le carnet : reste dans le bas de la fourchette, ou en dessous. Il marche tout aussi bien pour des séries enchaînées pendant une séance.',
        },
      ],
    },
  },

  /** How it works (src/views/HowItWorksPage.astro). */
  howItWorks: {
    title: 'Comment ça marche — QualiReps',
    description:
      'Comment on gagne en force (le système nerveux d’abord, le muscle ensuite) et les règles exactes de QualiReps : taille des séries, répétitions en réserve et repos, séries et tenues de calibrage, tests de max, pauses.',
    breadcrumb: 'Comment ça marche',
    eyebrow: 'Comment ça marche',
    h1: 'Les règles, noir sur blanc.',
    lead: 'QualiReps suit les mêmes règles tous les jours, pour chaque exercice. Les voici, dites simplement.',
    pricing: 'Tarifs',
    /**
     * Each rule: a heading and either explanatory prose (`paras`) or a list
     * (`items`). The texts are HTML, limited to <em> for the app's on-screen
     * labels (and one link).
     */
    rules: [
      {
        h: 'Comment on gagne en force',
        paras: [
          'La force se développe d’abord dans ton système nerveux. Pour bouger, ton cerveau recrute des unités motrices, des groupes de fibres musculaires qui se contractent ensemble. L’entraînement lui apprend à les recruter plus vite et mieux : plus d’unités motrices à la fois, qui déchargent plus vite et travaillent ensemble. C’est de cette vitesse et de cette qualité de recrutement que vient l’essentiel de tes premiers progrès, et c’est pourquoi la force est propre au mouvement que tu pratiques. Elle se construit par des séries propres, répétées.',
          'Puis le muscle suit. Sollicitées encore et encore près de leur limite, ses fibres s’épaississent (leur nombre, lui, change à peine). C’est l’hypertrophie, et elle sert la force : des fibres plus grosses donnent à ton système nerveux plus de force à recruter. Elle vient plus lentement, sur des mois.',
          'QualiReps entraîne les deux avec le même exercice. Le bas de chaque fourchette donne des séries courtes et nettes, loin de l’échec ; le haut rapproche chaque série de ton max, ce qui fait grossir les fibres.',
        ],
        items: [],
      },
      {
        h: 'Ton max',
        paras: [],
        items: [
          'Chaque exercice part d’un max : tes meilleures répétitions propres, ou tes meilleures secondes propres pour une tenue.',
          'Il y a quatre façons de fixer ton max. La série de calibrage, celle que l’app conseille : le plus de répétitions propres possible, en gardant 2 en réserve. Ton max devient ces répétitions plus 2, qu’il monte ou qu’il baisse, sans effort maximal. Le test complet, jusqu’à ta dernière répétition propre, suivi d’au moins 15 minutes de repos. Un test que tu as déjà fait. Ou une estimation, signalée comme telle, que l’app te propose de confirmer par une série de calibrage. Pour commencer un exercice, choisis un niveau ou une charge où tu fais 5 à 10 répétitions propres : c’est là que les séries se calculent le mieux. Pour une tenue, c’est la tenue de calibrage, elle aussi conseillée. Tiens jusqu’au premier signe que ta position commence à lâcher (le bassin s’affaisse, la prise glisse, ou des tremblements te font bouger), puis arrête-toi. Le temps tenu devient ton max, marqué estimé, sans effort maximal. Sous 3 répétitions, ou sous 10 secondes pour une tenue, le max se fixe par un test complet : pour une série de calibrage, il faut pouvoir faire au moins une répétition et en garder encore 2.',
          'Ton max monte aussi quand une série montre que tu peux faire plus : il devient les répétitions faites plus celles qu’il te restait, et il est marqué estimé. Seuls une série de calibrage, une tenue de calibrage, un test ou une série notée 0 peuvent le faire baisser.',
        ],
      },
      {
        h: 'La taille de chaque série',
        paras: [],
        items: [
          'Chaque prochaine série t’est donnée sous forme de fourchette. Le bas : la moitié de ton max, arrondie à l’inférieur. Le haut : ton max moins 3, jamais sous le bas. Chaque série laisse au moins 2 répétitions en réserve.',
          'Avec un max de 1 ou 2, aucune série complète n’est proposée : l’app suggère une variante plus facile (ou une charge plus légère), des négatives lentes, ou une tenue dans la position la plus dure. Des répétitions isolées, bien espacées, restent possibles.',
          'Tenues : la moitié de ton temps max, 30 secondes au plus.',
          'Les exercices unilatéraux sont calculés d’après ton côté le plus faible.',
        ],
      },
      {
        h: 'Repos',
        paras: [],
        items: [
          'Après chaque série, touche le nombre de répétitions qu’il te restait : 0, 1, 2 ou 3+. Le repos est alors d’au moins 2 minutes avec 3+ en réserve, 3 minutes avec 2, 5 minutes avec 1 et 15 minutes avec 0. L’app retient la lecture la plus prudente : ce que tu as touché, ou l’écart entre la série et ton max.',
          '0 marque ta limite : l’exercice récupère au moins 15 minutes, et ton max devient le nombre de répétitions faites, qu’il monte ou qu’il baisse. Ce n’est pas un test. L’app affiche alors : <em>Repos minimum 15 min. Si tu te sens encore entamé, attends plus longtemps.</em>',
          'Une tenue menée jusqu’à ton max ou au-delà marque aussi ta limite : le temps tenu devient ton max, et l’exercice récupère au moins 15 minutes.',
          'Le repos se compte pour chaque exercice séparément. Les boutons de réserve (ou <em>Noter une série</em> pour une tenue) restent inactifs jusqu’à ce que l’exercice soit de nouveau <em>Prêt</em>.',
        ],
      },
      {
        h: 'Calibrages et tests',
        paras: [],
        items: [
          'Avant un test complet, échauffe-toi : quelques minutes de mouvements légers, puis 2 ou 3 séries courtes de plus en plus dures, un court repos, puis le test.',
          'Après un test complet, l’exercice récupère au moins 15 minutes, avec la même ligne : <em>Repos minimum 15 min. Si tu te sens encore entamé, attends plus longtemps.</em> Une série de calibrage ou une tenue de calibrage ne demande aucun effort maximal : après une série de calibrage, 3 minutes de repos, comme après une série avec 2 en réserve ; après une tenue de calibrage, 5 minutes, comme avec 1 en réserve. Tes autres exercices ne sont pas concernés.',
          'Pour refaire un test complet au même niveau, il faut attendre 48 heures.',
          'Une série de calibrage, une tenue de calibrage ou un max estimé n’est jamais un effort maximal : pas de repos en plus de l’habituel.',
          'Environ toutes les trois semaines, ou après un bon volume de travail, l’app te propose une série de calibrage pour garder ton max à jour, jamais moins d’une semaine après la précédente (une tenue de calibrage pour une tenue ; un test complet pour les petits max).',
        ],
      },
      {
        h: 'Après une pause',
        paras: [],
        items: [
          'Après 2 semaines sans série sur un exercice, les séries proposées le jour où tu le reprends sont un peu allégées : calculées sur 90 % de ton max, ou sur 80 % après 4 semaines. Dès le lendemain, elles repartent de ton max ; ton max lui-même ne change jamais.',
          'Après 4 semaines, une série de calibrage est conseillée (une tenue de calibrage pour une tenue ; un test complet pour les petits max). Rien n’est bloqué.',
        ],
      },
      {
        h: 'Niveaux et charges',
        paras: [],
        items: [
          'Chaque niveau d’un parcours au poids du corps a un critère de passage. Quand ton max l’atteint, l’app te le signale et propose <em>Changer de niveau</em>.',
          'Tes exercices personnalisés avec charge, comme le développé à la kettlebell, ont un critère que tu fixes : 10 répétitions par défaut. Quand ton max atteint le critère, l’app te propose une charge plus lourde.',
          'Changer de niveau ou de charge, c’est fixer un nouveau max, par une série de calibrage si tu veux (une tenue de calibrage quand le nouveau niveau est une tenue). Si une charge plus lourde faisait tomber ton max sous 5, l’app te le dit et propose un palier plus petit, sauf pour les kettlebells, qui augmentent par gros paliers.',
        ],
      },
      {
        h: 'Séries notées après coup',
        paras: [],
        items: [
          '<em>Noter une série passée</em> enregistre une série oubliée. Elle compte dans ton volume et n’est jamais refusée : ni pendant le repos, ni un jour de repos.',
          'Une série passée ne peut pas être datée dans le futur, ni avant ta dernière série de calibrage, ta dernière tenue de calibrage ou ton dernier test de max.',
        ],
      },
      {
        h: 'Jours de repos',
        paras: [],
        items: [
          'Dans Réglages → <em>Jours actifs</em>, tu choisis les jours où tu t’entraînes. Par défaut, les sept jours sont actifs.',
          'Un jour de repos, impossible de noter une série en direct. Tu peux toujours ajouter des séries passées.',
        ],
      },
      {
        h: 'Ce que l’app ne fait pas',
        paras: [],
        items: [
          'Pas de programme. Pas d’objectif imposé. Pas de passage automatique au niveau ou à la charge suivante.',
          'Elle ne te demande jamais d’aller à l’échec. Pourquoi s’arrêter avant ? <a href="/science/training-to-failure">Voici ce que dit la recherche</a>.',
          'L’app te montre quand un exercice est prêt pour la prochaine série. Ce que tu travailles reste ta décision.',
        ],
      },
    ],
  },

  /** Pricing (src/views/PricingPage.astro). */
  pricing: {
    title: 'Tarifs — QualiReps',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Un exercice gratuit, avec tous les niveaux de son parcours. Pour {price} une fois : des exercices illimités, sur les parcours comme personnalisés, et des charges en kg ou en lb. Paiement via Paddle ; pas d’abonnement, pas de publicité.',
    eyebrow: 'Tarifs',
    /** HTML: `{price}` is the price element. */
    h1OfferHtml: 'Un exercice gratuit. Autant que tu veux pour {price}.',
    lead: 'Installe l’app gratuitement depuis ton navigateur et utilise tout le carnet sur un exercice, aussi longtemps que tu veux. Paie une fois pour avoir autant d’exercices que tu veux, sur les parcours comme personnalisés, avec charge. Pas d’abonnement.',
    freeLabel: 'Gratuit',
    freeH: 'Gratuit',
    freeAmount: '0 €',
    freeSub: 'Le carnet, sur un exercice.',
    /** HTML: `{app}` is the link to the web app. */
    freeFootHtml: 'À installer depuis {app}, sur toutes les plateformes.',
    paidLabel: 'À vie',
    paidH: 'À vie',
    paidPeriod: 'une fois',
    paidSubOffer: 'Exercices illimités, ceux des parcours comme les tiens.',
    ctaInstall: 'Installer gratuitement',
    reassure:
      'Installe gratuitement, puis achète depuis l’app quand tu veux. Sur cet appareil, l’app se débloque toute seule : aucune clé à recopier.',
    /** HTML: the link to /buy. */
    buyNowHtml: 'Tu préfères acheter avant d’installer ? <a href="/buy">Acheter maintenant</a> : on t’envoie ta clé de licence par e-mail.',
    checkoutAtLaunch: 'Paiement disponible au lancement',
    faqLabel: 'Questions sur les tarifs',
    faqTitle: 'Questions',
    /** `a` is HTML. */
    faq: [
      {
        q: 'Comment se passe l’achat ?',
        a: 'Ouvre QualiReps, touche « Acheter QualiReps » et paie une fois via Paddle. L’app récupère alors ta clé de licence et s’active sur cet appareil. Tu reçois aussi la clé par e-mail, et dans l’app elle s’affiche dans Réglages → Licence. Tu peux aussi <a href="/buy">acheter sur le web</a> d’abord : la clé arrive par e-mail.',
      },
      {
        q: 'Il y a une limite au nombre d’exercices ?',
        a: 'Pas avec une licence : autant d’exercices que tu veux, sur les parcours comme personnalisés, avec des charges en kg ou en lb. La version gratuite garde un exercice actif ; archive-le pour en lancer un autre.',
      },
      {
        q: 'Une licence suffit pour tous mes appareils ?',
        a: 'Oui. La même clé marche sur Android, iOS et ordinateur : saisis-la partout où tu installes QualiReps. Elle est vérifiée sur l’appareil.',
      },
      {
        q: 'Faut-il un compte ?',
        a: 'Non. Pas d’inscription, pas d’e-mail, pas de mot de passe. La clé de licence est ton seul identifiant : garde-la, et saisis-la de nouveau si tu réinstalles l’app.',
      },
      {
        q: 'Quelle est la politique de remboursement ?',
        a: 'Tout est expliqué dans la <a href="/refund">politique de remboursement</a>.',
      },
    ],
  },

  /** Buy (src/views/BuyPage.astro). */
  buy: {
    title: 'Acheter QualiReps — licence à vie',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Un seul achat de {price} : une licence à vie, sans abonnement, sans publicité. Livrée sous forme de clé de licence, par e-mail et sur la page de confirmation.',
    eyebrow: 'Paiement',
    h1: 'QualiReps — licence à vie',
    /** HTML: `{price}` is the price element. */
    leadHtml:
      'Un seul achat, {price}. Un accès à vie, sans abonnement ni publicité. Après le paiement, tu reçois une clé de licence, par e-mail et sur l’écran suivant. Saisis-la dans l’app pour débloquer la version complète.',
    /** HTML: `{price}` is the price element. */
    buttonHtml: 'Acheter QualiReps — {price}',
    error: 'Le paiement n’a pas pu s’ouvrir. Recharge la page, ou écris à support@qualireps.app.',
    /** HTML: links to the legal pages. */
    fineHtml:
      'Le paiement est traité par Paddle, notre vendeur officiel (« merchant of record »). En achetant, tu acceptes les <a href="/terms">conditions d’utilisation</a>. Voir aussi la <a href="/privacy">politique de confidentialité</a> et la <a href="/refund">politique de remboursement</a>.',
  },

  /** Thanks (src/views/ThanksPage.astro). */
  thanks: {
    title: 'Merci — QualiReps',
    description: 'Ton achat de QualiReps est terminé. Voici ta clé de licence.',
    eyebrow: 'Achat terminé',
    h1: 'Merci.',
    lead: 'Ta clé de licence est ci-dessous. Elle t’a aussi été envoyée par e-mail.',
    loading: 'Récupération de ta clé de licence…',
    keyLabel: 'Clé de licence',
    copy: 'Copier',
    copied: 'Copiée',
    /** HTML: `{app}` is the link to the web app. */
    keyNoteHtml: 'Ouvre {app} et saisis-la dans Réglages → Licence. Une licence couvre Android, iOS et ordinateur.',
    error:
      'Impossible de récupérer ta clé automatiquement. Elle t’a été envoyée par e-mail. Si elle n’arrive pas d’ici quelques minutes, écris à support@qualireps.app.',
    /** HTML: the link to the refund policy. */
    fineHtml: 'Paiement traité par Paddle. Voir la <a href="/refund">politique de remboursement</a>.',
  },

  /** The form guides: index, guide pages, cards (src/lib/content.ts names). */
  forms: {
    /** Path names, in the order of coach-content/index.md. */
    chains: {
      push: 'Parcours pompes',
      pull: 'Parcours tractions',
      squat: 'Parcours squat',
      kb_press_path: 'Développé à la kettlebell',
    },
    /** The two families of paths, by equipment (lot 5): headings of the guide index. */
    families: {
      noEquipment: 'Sans matériel',
      withEquipment: 'Avec matériel',
    },
    /** Name of the group of a guide with no path (none today). */
    otherChain: 'Autres',
    breadcrumb: 'Fiches techniques',
    index: {
      title: 'Fiches techniques : poids du corps et kettlebell — QualiReps',
      /** `{bodyweight}` = number of bodyweight levels. */
      description:
        'Fiches techniques gratuites de QualiReps : une pour chacun des {bodyweight} niveaux des parcours au poids du corps (pompes, tractions, squat), et une pour le développé à la kettlebell, à la charge de ton choix.',
      h1: 'Fiches techniques',
      /** `{total}` = number of guides, `{bodyweight}` = number of bodyweight levels. */
      intro:
        '{total} fiches techniques : une pour chacun des {bodyweight} niveaux des parcours au poids du corps, et une pour le développé à la kettlebell, à la charge de ton choix. Elles sont gratuites, ici et dans l’app.',
      safety:
        'Entraîne-toi en sécurité. En cas de doute sur un mouvement ou sur ta situation, demande l’avis d’un professionnel qualifié.',
    },
    /** The level badge on a guide card: `{n}` = level number. */
    levelBadge: 'Niv. {n}',
    guide: {
      /** `{name}` = the exercise name. */
      title: '{name} — fiche technique | QualiReps',
      /** Fallback meta description: `{name}`, `{chain}`. */
      descriptionFallback:
        '{name} — une fiche technique QualiReps ({chain}) : le mouvement, la mise en place, les sensations, les erreurs fréquentes.',
      breadcrumbLabel: 'Fil d’Ariane',
      levelNavLabel: 'Navigation entre les niveaux',
      previous: '← Niveau précédent',
      next: 'Niveau suivant →',
      ctaLead: 'Installe QualiReps et mets cette fiche en pratique.',
      /** HTML: `{price}` is the price element; the link goes to /pricing. */
      ctaAltHtml:
        'S’installe depuis ton navigateur sur Android, iOS et ordinateur. Un exercice gratuit ; <a href="/pricing">{price} une fois</a> pour des exercices illimités, sur les parcours comme personnalisés, avec charge.',
      /** Label before the English name of a translated guide (screen readers). */
      nameEnLabel: 'Nom anglais :',
    },
  },

  /** Legal pages: titles and descriptions (the texts are the repo-root .md files). */
  legal: {
    terms: {
      title: 'Conditions d’utilisation — QualiReps',
      description:
        'Les conditions d’utilisation de QualiReps, un carnet d’entraînement de force : un outil, et non un coaching, un avis médical ou une prescription. Achats sur ce site et sur Google Play.',
    },
    privacy: {
      title: 'Politique de confidentialité — QualiReps',
      description:
        'QualiReps n’a pas de compte et ne reçoit aucune de vos données d’entraînement. Pour un achat sur le web, Paddle, qui gère le paiement, reçoit votre e-mail. Dans l’app Android, Android peut sauvegarder vos données d’entraînement dans votre compte Google ; vous pouvez le désactiver dans les réglages du téléphone. Achats sur ce site et sur Google Play, rappels.',
    },
    refund: {
      title: 'Politique de remboursement — QualiReps',
      description:
        'Les achats sur ce site sont traités par Paddle, vendeur officiel. Vous pouvez vous rétracter dans les 14 jours qui suivent l’achat, sans motif, et obtenir un remboursement intégral.',
    },
    androidRefund: {
      title: 'Politique de remboursement pour Google Play — QualiReps',
      description:
        'Les achats dans l’application Android passent par Google Play : adressez votre demande à Google Play dans les 48 heures, puis écrivez-nous. Le droit de rétractation de l’UE pour un contenu numérique, expliqué.',
    },
    notice: {
      title: 'Mentions légales — QualiReps',
      description:
        'Éditeur, directeur de la publication et hébergeur de qualireps.app et de l’application QualiReps.',
    },
    /** Label of the list of the other language versions. */
    otherVersionsLabel: 'Autres langues',
  },

  /** The license e-mail (src/server/email.ts). Plain text. */
  email: {
    subject: 'Ta clé de licence QualiReps',
    /** The lines of the body; `{key}` is the license key, `{refundUrl}` the refund page. */
    lines: [
      'Merci pour ton achat de QualiReps.',
      '',
      'Ta clé de licence :',
      '',
      '{key}',
      '',
      'Saisis-la dans l’app : Réglages → Licence.',
      '',
      'Une licence couvre toutes les plateformes : Android, iOS et ordinateur.',
      'Garde cet e-mail ; saisis de nouveau la clé si tu réinstalles l’app.',
      '',
      'Politique de remboursement : {refundUrl}',
    ],
  },
} satisfies Dict;
