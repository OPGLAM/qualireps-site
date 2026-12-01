/**
 * French interface texts. Same keys as en.ts (`satisfies Dict`: a missing
 * key or a list of another length is a type error). Conventions: see en.ts.
 *
 * Vouvoiement; the app's own words (qualireps-v2/messages/fr.json) and the
 * glossary (qualireps-v2/i18n/glossary.md); non-breaking spaces (U+00A0)
 * before « : ; ? ! », inside « », between a number and its unit. Notes on the
 * choices: qualireps-v2/i18n/fr/NOTES-site.md.
 */
import type { Dict } from './en';

export const fr = {
  site: {
    /** src/lib/site.ts SITE_TAGLINE. */
    tagline: 'Le carnet de force.',
    /** Alt text of the share image (og:image:alt, twitter:image:alt). */
    ogImageAlt: 'QualiReps — Le carnet de force. Poids du corps, kettlebell, vos propres exercices.',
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
      'Un exercice actif, sur le parcours de votre choix, avec tous les niveaux de ce parcours',
      'Archivez-le et commencez-en un autre quand vous voulez',
      'Séries de contrôle, calcul des séries, repos, historique, export et sauvegarde',
      'Toutes les fiches techniques',
    ],
    paid: [
      'Un exercice sur chaque parcours, en même temps',
      'Autant d’exercices personnalisés que vous voulez',
      'Des charges en kg ou en lb sur vos exercices personnalisés',
      'Une seule clé de licence pour vos autres appareils',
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
        'Ouvrez {host} dans Chrome.',
        'Touchez le menu (⋮), puis « Installer l’application » (ou « Ajouter à l’écran d’accueil »).',
        'Elle s’installe comme une application native et fonctionne entièrement hors connexion.',
      ],
      qrLabel: 'Scannez avec votre téléphone :',
      qrAlt: 'QR code menant à QualiReps sur Google Play',
    },
    desktop: {
      label: 'Ordinateur',
      badge: 'Ordinateur',
      platform: 'Chrome · Edge',
      title: 'Ordinateur',
      steps: [
        'Ouvrez {host} dans Chrome ou Edge.',
        'Cliquez sur l’icône d’installation dans la barre d’adresse.',
        'Elle fonctionne hors connexion, comme une application autonome.',
      ],
    },
    ios: {
      label: 'iOS',
      badge: 'iOS',
      platform: 'Safari',
      title: 'iOS',
      steps: [
        'Ouvrez {host} dans Safari. (Si la page s’est ouverte dans une autre app, comme Reddit, Instagram ou un e-mail, touchez ⋯ ou l’icône Safari, puis « Ouvrir dans Safari ».)',
        'Touchez le bouton Partager — le carré avec une flèche vers le haut. (En bas de l’écran sur iPhone, en haut sur iPad.)',
        'Faites défiler et touchez « Sur l’écran d’accueil ».',
        'Touchez « Ajouter » en haut à droite.',
      ],
      note: 'QualiReps est maintenant sur votre écran d’accueil — il s’ouvre en plein écran, sans barre de navigateur.',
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
      'Un carnet de musculation qui ne vous demande jamais d’aller à l’échec, pas même pour mesurer votre max. Chaque série est calculée d’après votre max et comptée en répétitions en réserve.',
    hero: {
      eyebrow: 'Un carnet de force · v1.0',
      h1: 'Progressez en force, sans deviner.',
      sub: 'Chaque série, chaque max, chaque niveau, chaque charge — gardés sur votre téléphone. QualiReps calcule chaque série d’après votre max et compte tout en répétitions en réserve : il ne vous demande jamais d’aller à l’échec, pas même pour mesurer votre max. Un outil, pas un coach.',
      note: 'Pas de programme à suivre, pas de séance à planifier. Ouvrez l’app, voyez ce qui est prêt, faites votre série.',
      howItWorks: 'Comment ça marche',
      priceLeadIn: 'Licence à vie —',
      priceTerms: '· payée une fois, comme un livre. Pas de compte, pas de publicité, pas d’abonnement.',
      metaTrainK: 'Exercices',
      metaTrainV: 'Parcours au poids du corps · Kettlebell · Vos propres exercices',
      metaPlatformK: 'Plateforme',
      metaPlatformV: 'Application web · Android, iOS, ordinateur',
      metaPricingK: 'Tarif',
      /** HTML: `{price}` is the price element. */
      metaPricingVHtml: 'Un exercice gratuit · {price} une fois',
      shotAlt:
        'Écran d’accueil de QualiReps : six exercices classés selon leur disponibilité, chacun avec son max et ses séries du jour. D’abord les exercices prêts, avec leur prochaine série sous forme de fourchette : un rowing haltère personnalisé à 22 kg (max 12, 6–9 reps par côté), le développé strict à un bras à la kettlebell à 16 kg (max 7, 3–4 reps par côté), une fente statique au niveau 1 (max 8, 4–5 reps par côté) et une pompe stricte au niveau 4 (max 10, 5–7 reps). Puis une tenue en position creuse au repos (« Repos 2 min ») et une traction stricte en récupération de 24 heures.',
    },
    ledger: {
      eyebrow: '01 / Le carnet',
      h2: 'Ce qu’il garde.',
      paras: [
        'Votre max pour chaque exercice, et la date à laquelle vous l’avez fixé. Chaque série notée, avec ses répétitions ou ses secondes, sa charge et son heure — y compris les séries oubliées que vous ajoutez après coup. Chaque max fixé, à chaque niveau et à chaque charge. L’historique par exercice et par jour, une courbe de vos max, l’export CSV et un fichier de sauvegarde complet.',
        'C’est un carnet qui fait les calculs. Rien ne quitte votre téléphone.',
        'La balance et le miroir bougent lentement, et pas toujours dans le bon sens. Quand tout semble bloqué, votre carnet montre ce qui a bougé : un max plus haut, un niveau plus dur, une charge plus lourde.',
      ],
    },
    method: {
      eyebrow: '02 / Les calculs',
      h2: 'Ce qu’il calcule.',
      principles: [
        {
          t: 'La prochaine série.',
          d: 'Donnée sous forme de fourchette, calculée d’après votre max : de la moitié de votre max pour la force à votre max moins 3 pour le muscle. Toujours au moins deux répétitions sous votre max. Vous choisissez où vous arrêter.',
        },
        {
          t: 'Le repos.',
          d: 'Après chaque série, touchez le nombre de répétitions qui vous restaient : 0, 1, 2 ou 3+. Le repos en découle : deux, trois ou cinq minutes. Une série sans rien en réserve est un effort maximal, et l’exercice est alors au repos pendant 24 heures ; l’app vous demande d’abord de confirmer et, bien en dessous de votre max, si c’était vraiment votre limite.',
        },
        {
          t: 'Votre max.',
          d: 'Fixez-le avec une série de contrôle : autant de répétitions propres que possible, en gardant 2 répétitions en réserve. Pour une tenue, une tenue de contrôle : arrêtez-vous au premier signe que votre position commence à lâcher. Pas de repos de 24 heures. Un test complet reste possible si vous le voulez ; l’exercice est alors au repos pendant 24 heures.',
        },
      ],
      /** HTML: the link to the Science page. */
      researchLineHtml:
        'Pourquoi s’arrêter avant l’échec ? Voyez <a href="/science/training-to-failure" class="inline-link">ce que dit la recherche</a>.',
      /** HTML: the link to How it works. */
      afterGridHtml:
        'Le bouton de la prochaine série reste désactivé jusqu’à la fin du repos. Les règles sont écrites, les mêmes tous les jours : <a href="/how-it-works" class="inline-link">Comment ça marche →</a>',
      closing: 'QualiReps est un outil, pas un coach. Il vous dit quand vous pouvez faire la prochaine série en sécurité.',
    },
    research: {
      eyebrow: '03 / Recherche',
      h2: 'Fondé sur la recherche.',
      intro: 'Les règles viennent d’études publiées, pas de l’habitude. En voici quatre :',
      /** `textHtml` is HTML; the links (href) stay in the page. */
      studies: [
        {
          textHtml:
            '<strong>Les premiers gains de force viennent surtout du système nerveux</strong> : après quatre semaines d’entraînement, la fréquence de décharge des unités motrices avait augmenté d’environ 3 impulsions par seconde.',
          label: 'Del Vecchio et al., 2019 →',
        },
        {
          textHtml:
            '<strong>S’arrêter avant l’échec développe la force à peu près aussi bien qu’aller jusqu’au bout</strong>.',
          label: 'Robinson et al., 2024 →',
        },
        {
          textHtml:
            '<strong>Après des séries arrêtées bien avant l’échec, on récupère en quelques heures ; après des séries menées jusqu’à l’échec, il faut un à deux jours.</strong> C’est pourquoi QualiReps mesure votre max avec 2 répétitions en réserve, et pourquoi un test complet ouvre une récupération de 24 heures.',
          label: 'Morán-Navarro et al., 2017 →',
        },
        {
          textHtml:
            '<strong>Ajouter des répétitions ou ajouter de la charge : les deux développent votre force.</strong> C’est vous qui choisissez quand monter.',
          label: 'Plotkin et al., 2022 →',
        },
      ],
      /** The second link of the third study. */
      moreLabel: 'González-Badillo et al., 2016 →',
    },
    train: {
      eyebrow: '04 / Exercices',
      h2: 'Ce que vous travaillez.',
      bodyweightH: 'Parcours au poids du corps',
      bodyweightP:
        'Pompes, tractions et squat, chacun une échelle de variantes de plus en plus dures — de la pompe au mur à la pompe à un bras, de la suspension passive à la traction à un bras, de la fente statique au pistol squat libre. Chaque niveau a un critère de passage ; c’est vous qui décidez quand changer.',
      kbH: 'Développé à la kettlebell',
      kbP: 'Un seul mouvement, votre kettlebell. Indiquez le poids que vous avez ; changez-le quand vous le décidez.',
      ownH: 'Vos propres exercices',
      ownP: 'Tout ce qui sort des parcours, avec une charge s’il en a une — haltères, barre, machine. En kilos ou en livres.',
      lockup: 'Un exercice par parcours à la fois, et autant d’exercices personnalisés que vous voulez.',
    },
    practice: {
      eyebrow: '05 / Pratique',
      h2: 'Aucune séance à planifier.',
      p1: 'QualiReps fonctionne comme un carnet d’entraînement, sans séances à construire ni programme à suivre. Chaque exercice a sa propre dose et son propre repos, si bien que l’app sait toujours ce qui est prêt. Une série entre deux réunions, une soirée d’entraînement complète, ou les deux : vous décidez quand, l’app veille à ce que chaque série ait la bonne taille et vienne après assez de repos.',
      /** HTML: <em> around the practice's name. */
      p2Html:
        'La force et le muscle viennent du même exercice : chaque série est une fourchette, et vous choisissez où vous arrêter. Des séries courtes réparties dans la journée, une pratique connue sous le nom de <em>Greasing the Groove</em>, ou une séance complète : les deux fonctionnent.',
    },
    calm: {
      eyebrow: '06 / Principes',
      h2: 'Conçu pour rester calme.',
      intro:
        'QualiReps suit les principes de la technologie calme : demander le moins d’attention possible, informer sans pousser.',
      items: [
        'Pas de compte, pas d’e-mail, pas de mot de passe.',
        'Vos données restent sur votre téléphone, et l’app fonctionne hors connexion.',
        'Pas de publicité, aucun traceur dans l’app.',
        'Pas de badges, pas de jours d’affilée à tenir, pas de messages qui vous poussent à en faire plus.',
        'Ne vous demande jamais d’aller à l’échec.',
        'Un seul paiement, comme un livre. Pas d’abonnement.',
      ],
    },
    why: {
      eyebrow: '07 / Origine',
      h2: 'Pourquoi je l’ai créé.',
      paras: [
        'J’ai créé QualiReps pour suivre mes propres progrès et bien gérer ma récupération. J’aime m’entraîner aussi souvent que je veux, et les courbatures des séries menées jusqu’à l’échec me coûtaient des jours. Alors j’ai arrêté d’aller à l’échec, même pour tester mon max, et j’ai voulu un outil qui rende cela simple : chaque série calculée, chaque repos chronométré, un relevé honnête.',
        'QualiReps propose quelques parcours au poids du corps, fondés sur ce que les pratiquants de calisthénie font depuis longtemps, et un carnet pour tout le reste — chacun peut y noter ce qu’il pratique et progresser à son rythme.',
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
          caption: 'Le repos suit ce qui vous restait',
          alt: 'Fente statique, parcours squat, niveau 1 sur 10, max 9 à gauche et 8 à droite : une série notée aujourd’hui (4 à gauche, 4 à droite). Prochaine série 4–5 reps par côté, avec un compteur pour chaque côté ; « Au repos · 02:50 », les boutons de réserve 0, 1, 2 et 3+ grisés, « Noter une série passée » toujours disponible',
        },
        {
          caption: 'Votre charge, votre choix',
          alt: 'Écran « Fixer le max », passage à 62,5 kg : « Comment voulez-vous fixer votre max ? », avec quatre choix — Série de contrôle, marquée Recommandée (autant de répétitions propres que possible, en gardant 2 en réserve ; pas de repos de 24 heures), Utiliser le max estimé (départ suggéré : 8 reps), Déjà fait, et Test complet',
        },
        {
          caption: 'Chaque série, gardée',
          alt: 'Écran Historique : une courbe « Évolution du max » avec un onglet 16 kg et un onglet 12 kg, trois max mesurés en hausse du 29 septembre au 26 octobre 2026, puis les séances par jour — aujourd’hui, hier, il y a 4 jours, il y a 5 jours — avec leurs séries et leurs répétitions',
        },
        {
          caption: 'Vos propres exercices, avec charge',
          alt: 'Formulaire d’exercice personnalisé : répétitions ou secondes, bilatéral ou unilatéral, avec une charge de 10 kg (kg ou lb) — « Choisissez une charge que vous pouvez soulever 5 à 10 fois avec une exécution propre. Votre max est lié à cette charge. » — et un critère de 10 reps : « Quand votre max l’atteint, l’app propose une charge plus lourde. »',
        },
      ],
    },
    install: {
      eyebrow: '10 / Obtenir QualiReps',
      h2: 'Installer.',
      lead: 'Installation gratuite depuis votre navigateur. Android, ordinateur et iOS utilisent la même application web ; après le premier chargement, elle fonctionne hors connexion, sauf pour l’achat.',
    },
    forms: {
      eyebrow: '11 / Fiches techniques',
      h2: 'Fiches techniques.',
      lead: 'Une fiche pour chaque niveau des parcours au poids du corps, et une pour le développé à la kettlebell : la mise en place, la répétition, ce qu’il faut surveiller. Gratuites, ici et dans l’app.',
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
          q: 'Puis-je l’essayer avant de payer ?',
          a: 'Oui. La version gratuite fonctionne avec un exercice actif, sur le parcours de votre choix, avec tous les niveaux de ce parcours. Tout y fonctionne : séries de contrôle, calcul des séries, repos, historique, export et sauvegarde. Pour travailler autre chose, archivez-le et commencez-en un autre.',
        },
        {
          q: 'Qu’apporte l’achat ?',
          a: 'Un exercice sur chaque parcours en même temps, et autant d’exercices personnalisés que vous voulez, avec charge. {price} une fois : une licence à vie, sans abonnement, sans publicité.',
        },
        {
          q: 'Comment payer, et utiliser mes autres appareils ?',
          a: 'Vous payez une fois via Paddle, depuis l’app ou <a href="/buy">sur le web</a>. La clé de licence vous est envoyée par e-mail, et dans l’app elle s’affiche dans Réglages → Licence. Sur un autre appareil, touchez « J’ai une licence » ou « Saisir la clé » et tapez la clé. Elle est vérifiée sur l’appareil ; il n’y a pas de compte.',
        },
        {
          q: 'L’app fonctionne-t-elle hors connexion ?',
          a: 'Oui, après le premier chargement. Les fichiers de l’app sont mis en cache sur votre appareil, et vos données y sont stockées aussi. L’achat fait exception : il demande une connexion.',
        },
        {
          q: 'Quelles données quittent mon appareil ?',
          a: 'En usage normal, aucune. Vos exercices, vos séries et vos max restent dans le stockage du navigateur, sur l’appareil. L’app n’a ni compte, ni publicité, ni mesure d’audience, ni traceur, ni police de caractères externe. L’achat est la seule exception : l’app charge le paiement de Paddle, où vous saisissez votre e-mail ; notre serveur reçoit alors l’identifiant de la transaction Paddle, récupère votre e-mail auprès de Paddle et vous envoie la clé de licence par un service d’envoi d’e-mails, Resend. Ce site, lui, n’est pas l’app : il compte les visites avec GoatCounter, et certaines pages chargent le script de Paddle pour afficher le prix dans votre devise. Voir la <a href="/privacy">politique de confidentialité</a>.',
        },
        {
          q: 'Et si je perds ou change de téléphone ?',
          a: 'Vos données n’existent que sur l’appareil : faites des sauvegardes. Réglages → Données → « Exporter la sauvegarde » crée un fichier JSON avec tout, y compris votre clé de licence ; ce fichier n’est pas chiffré, gardez-le en lieu sûr. « Importer une sauvegarde » sur un autre appareil remplace les données de cet appareil par celles du fichier. L’app vous le rappelle après 30 jours sans sauvegarde.',
        },
        {
          q: 'Force ou muscle ?',
          a: 'Les deux, avec le même exercice. Chaque série est donnée sous forme de fourchette : le bas, la moitié de votre max, développe la force par des séries courtes et précises ; le haut, votre max moins 3, vous rapproche de votre max, là où le muscle se développe. Après chaque série, vous touchez le nombre de répétitions qui vous restaient, et le repos en découle. Chaque série laisse une marge.',
        },
        {
          q: 'Est-ce du Greasing the Groove ?',
          a: 'Ça peut l’être. Le Greasing the Groove, ce sont des séries courtes réparties dans la journée, bien avant l’échec. QualiReps en tient le carnet : restez dans le bas de la fourchette, ou en dessous. Il fonctionne tout aussi bien pour des séries enchaînées pendant une séance.',
        },
      ],
    },
  },

  /** How it works (src/views/HowItWorksPage.astro). */
  howItWorks: {
    title: 'Comment ça marche — QualiReps',
    description:
      'Comment la force se développe — le système nerveux d’abord, le muscle ensuite — et les règles exactes de QualiReps : taille des séries, répétitions en réserve et repos, séries et tenues de contrôle, tests de max, pauses.',
    breadcrumb: 'Comment ça marche',
    eyebrow: 'Comment ça marche',
    h1: 'Les règles, noir sur blanc.',
    lead: 'QualiReps suit les mêmes règles tous les jours, pour chaque exercice. Les voici, en termes simples.',
    pricing: 'Tarifs',
    /**
     * Each rule: a heading and either explanatory prose (`paras`) or a list
     * (`items`). The texts are HTML, limited to <em> for the app's on-screen
     * labels (and one link).
     */
    rules: [
      {
        h: 'Comment la force se développe',
        paras: [
          'La force se développe d’abord dans votre système nerveux. Pour bouger, votre cerveau recrute des unités motrices — des groupes de fibres musculaires qui se contractent ensemble. L’entraînement lui apprend à les recruter plus vite et mieux : plus de fibres à la fois, à une fréquence plus élevée, qui travaillent ensemble. Cette vitesse et cette qualité de recrutement font l’essentiel de vos premiers progrès, et c’est pourquoi la force est propre au mouvement que vous pratiquez. Elle se construit par des séries propres et répétées.',
          'Puis le muscle suit. Sollicitées encore et encore près de leur limite, ses fibres s’épaississent — leur nombre change à peine. C’est l’hypertrophie, et elle sert la force : des fibres plus grosses donnent à votre système nerveux plus de force à recruter. Elle vient plus lentement, sur des mois.',
          'QualiReps entraîne les deux avec le même exercice. Le bas de chaque fourchette garde des séries courtes et précises, loin de l’échec ; le haut rapproche chaque série de votre max, là où le muscle se développe.',
        ],
        items: [],
      },
      {
        h: 'Votre max',
        paras: [],
        items: [
          'Chaque exercice part d’un max : vos meilleures répétitions propres, ou vos meilleures secondes propres pour une tenue.',
          'Vous fixez votre max de l’une de quatre façons. Une série de contrôle, la façon recommandée : autant de répétitions propres que possible, en gardant 2 répétitions en réserve ; votre max devient ces répétitions plus 2, plus haut ou plus bas qu’avant, sans repos de 24 heures. Un test complet, jusqu’à votre dernière répétition propre, suivi de 24 heures de récupération. Un test que vous avez déjà fait. Ou une estimation, marquée comme telle, que l’app vous propose de confirmer par une série de contrôle. Quand vous commencez un exercice, choisissez un niveau ou une charge où vous faites 5 à 10 répétitions propres : c’est là que les séries se calculent le mieux. Une tenue a son propre contrôle, la tenue de contrôle, elle aussi recommandée : tenez jusqu’au premier signe que votre position commence à lâcher (le bassin s’affaisse, la prise glisse, ou des tremblements modifient votre position), puis arrêtez ; le temps tenu devient votre max, marqué estimé, sans repos de 24 heures. Sous 3 répétitions, ou sous 10 secondes pour une tenue, le max se fixe par un test complet : une série de contrôle demande de quoi faire au moins une répétition avec 2 en réserve.',
          'Votre max monte aussi quand une série montre que vous pouvez faire plus : les répétitions faites plus celles qui vous restaient, marqué estimé. Entre deux tests complets, votre max peut monter jusqu’à 2 répétitions au-dessus de votre dernier test complet, ou du max avec lequel vous avez commencé le niveau ou la charge ; au-delà, l’app demande un test complet. Une tenue de contrôle peut faire monter le max d’une tenue jusqu’à 15 % au-dessus de ce point (au moins 5 secondes). Seuls une série de contrôle, une tenue de contrôle ou un test peuvent le faire baisser.',
        ],
      },
      {
        h: 'La taille de chaque série',
        paras: [],
        items: [
          'Chaque prochaine série est donnée sous forme de fourchette. Le bas : la moitié de votre max, arrondie à l’inférieur. Le haut : votre max moins 3, jamais sous le bas. Chaque série laisse au moins 2 répétitions en réserve.',
          'Avec un max de 1 ou 2, aucune série complète n’est proposée : l’app suggère une variante plus facile (ou une charge plus légère), des négatives lentes, ou une tenue dans la position la plus dure. Des répétitions isolées, bien espacées, restent possibles.',
          'Tenues : la moitié de votre temps max, 30 secondes au plus.',
          'Les exercices unilatéraux sont calculés d’après votre côté le plus faible.',
        ],
      },
      {
        h: 'Repos',
        paras: [],
        items: [
          'Après chaque série, touchez le nombre de répétitions qui vous restaient : 0, 1, 2 ou 3+. L’exercice est alors au repos 2 minutes avec 4 ou plus en réserve, 3 minutes avec 2 ou 3, 5 minutes avec 1. Avec 3+, l’app regarde de combien la série était sous votre max.',
          '0 signifie un effort maximal : l’exercice est au repos pendant 24 heures et, à votre max ou au-dessus, la série compte comme un test de max. Avant d’enregistrer un 0, l’app vous demande de confirmer ; 2 répétitions ou plus sous votre max, elle vous demande si c’était vraiment votre limite, ou s’il vous en restait 1.',
          'Une tenue qui atteint votre max : l’app vous demande si c’était un vrai effort maximal.',
          'Le repos se compte pour chaque exercice séparément. Les boutons de réserve (ou <em>Noter une série</em> pour une tenue) restent désactivés jusqu’à ce que l’exercice soit de nouveau <em>Prêt</em>.',
        ],
      },
      {
        h: 'Contrôles et tests',
        paras: [],
        items: [
          'Avant un test complet, échauffez-vous : quelques minutes de mouvements légers, puis 2 ou 3 séries courtes et progressives, un court repos, puis le test.',
          'Un test complet met l’exercice en <em>Récupération</em> pendant 24 heures. Une série de contrôle, non. Une tenue de contrôle non plus : elle est suivie de 5 minutes de repos, comme une série avec 1 en réserve. Vos autres exercices ne sont pas touchés.',
          'Un nouveau test complet au même niveau attend 48 heures.',
          'Une série de contrôle, une tenue de contrôle ou un max estimé n’ouvre aucune récupération.',
          'Environ toutes les trois semaines, ou après un bon volume de travail, l’app propose une série de contrôle pour garder votre max à jour, jamais moins d’une semaine après la précédente (une tenue de contrôle pour une tenue ; un test complet pour les petits max).',
        ],
      },
      {
        h: 'Après une pause',
        paras: [],
        items: [
          'Après 2 semaines sans série sur un exercice, ses séries sont calculées sur 90 % de votre max, et sur 80 % après 4 semaines, jusqu’à ce que vous enregistriez un nouveau max.',
          'Après 4 semaines, une série de contrôle est recommandée (une tenue de contrôle pour une tenue ; un test complet pour les petits max). Rien n’est bloqué.',
        ],
      },
      {
        h: 'Niveaux et charges',
        paras: [],
        items: [
          'Chaque niveau d’un parcours au poids du corps a un critère de passage. Quand votre max l’atteint, l’app vous le dit et propose <em>Changer de niveau</em>.',
          'Vos exercices personnalisés avec charge ont un critère que vous fixez : 10 répétitions par défaut. Le développé à la kettlebell utilise 12, parce que les kettlebells augmentent par grands écarts. Quand votre max atteint le critère, l’app propose une charge plus lourde.',
          'Changer de niveau ou de charge, c’est fixer un nouveau max, par une série de contrôle si vous voulez (une tenue de contrôle quand le nouveau niveau est une tenue). Si une charge plus lourde faisait passer votre max sous 5, l’app vous le dit et propose un écart plus petit, sauf pour les kettlebells, qui augmentent par grands écarts.',
        ],
      },
      {
        h: 'Séries notées après coup',
        paras: [],
        items: [
          '<em>Noter une série passée</em> enregistre une série oubliée. Elle compte dans votre volume et n’est jamais refusée : ni pendant le repos, ni pendant la récupération, ni un jour de repos.',
          'Une série passée ne peut pas être datée dans le futur, ni avant votre dernière série de contrôle, tenue de contrôle ou test de max.',
        ],
      },
      {
        h: 'Jours de repos',
        paras: [],
        items: [
          'Dans Réglages → <em>Jours actifs</em>, vous choisissez les jours où vous vous entraînez. Le dimanche est jour de repos par défaut.',
          'Un jour de repos, aucune série ne peut être notée en direct. Les séries passées peuvent toujours être ajoutées.',
        ],
      },
      {
        h: 'Ce que l’app ne fait pas',
        paras: [],
        items: [
          'Pas de programme. Pas d’objectif imposé. Pas de passage automatique au niveau suivant ni à la charge suivante.',
          'Elle ne vous demande jamais d’aller à l’échec. Pourquoi s’arrêter avant l’échec ? Voyez <a href="/science/training-to-failure">ce que dit la recherche</a>.',
          'L’app montre quand la prochaine série peut se faire en sécurité. Ce que vous travaillez reste votre décision.',
        ],
      },
    ],
  },

  /** Pricing (src/views/PricingPage.astro). */
  pricing: {
    title: 'Tarifs — QualiReps',
    description:
      'Un exercice gratuit, avec tous les niveaux de son parcours. Payez 9,99 € une fois pour un exercice sur chaque parcours en même temps, des exercices personnalisés illimités et des charges en kg ou en lb. Paiement via Paddle ; pas d’abonnement, pas de publicité.',
    eyebrow: 'Tarifs',
    /** HTML: `{price}` is the price element. */
    h1Html: 'Un exercice gratuit. Tous les parcours pour {price}.',
    lead: 'Installez l’app gratuitement depuis votre navigateur et utilisez tout le carnet sur un exercice, aussi longtemps que vous voulez. Payez une fois pour un exercice sur chaque parcours et autant d’exercices personnalisés que vous voulez, avec charge. Pas d’abonnement.',
    freeLabel: 'Gratuit',
    freeH: 'Gratuit',
    freeAmount: '0 €',
    freeSub: 'Le carnet, sur un exercice.',
    /** HTML: `{app}` is the link to the web app. */
    freeFootHtml: 'À installer depuis {app}, sur toutes les plateformes.',
    paidLabel: 'À vie',
    paidH: 'À vie',
    paidPeriod: 'une fois',
    paidSub: 'Tous les parcours, vos propres exercices.',
    ctaInstall: 'Installer gratuitement',
    reassure:
      'Installez gratuitement, puis achetez depuis l’app quand vous le souhaitez. Cet appareil s’active tout seul ; il n’y a aucune clé à y recopier.',
    /** HTML: the link to /buy. */
    buyNowHtml: 'Vous voulez acheter avant d’installer ? <a href="/buy">Acheter maintenant</a> — nous vous enverrons votre clé de licence par e-mail.',
    checkoutAtLaunch: 'Paiement disponible au lancement',
    faqLabel: 'Questions sur les tarifs',
    faqTitle: 'Questions',
    /** `a` is HTML. */
    faq: [
      {
        q: 'Comment se passe l’achat ?',
        a: 'Ouvrez QualiReps, touchez « Obtenir QualiReps » et payez une fois via Paddle. L’app récupère alors votre clé de licence et s’active sur cet appareil. La clé vous est aussi envoyée par e-mail, et dans l’app elle s’affiche dans Réglages → Licence. Vous pouvez aussi <a href="/buy">acheter sur le web</a> d’abord ; la clé arrive par e-mail.',
      },
      {
        q: 'Le nombre d’exercices est-il limité ?',
        a: 'Avec une licence : un exercice sur chaque parcours en même temps, et autant d’exercices personnalisés que vous voulez, avec des charges en kg ou en lb. La version gratuite garde un exercice actif ; archivez-le pour en commencer un autre.',
      },
      {
        q: 'Une licence couvre-t-elle tous mes appareils ?',
        a: 'Oui. La même clé fonctionne sur Android, iOS et ordinateur : saisissez-la partout où vous installez QualiReps. Elle est vérifiée sur l’appareil.',
      },
      {
        q: 'Faut-il un compte ?',
        a: 'Non. Pas d’inscription, pas d’e-mail, pas de mot de passe. La clé de licence est le seul identifiant : gardez-la, et saisissez-la de nouveau si vous réinstallez l’app.',
      },
      {
        q: 'Quelle est votre politique de remboursement ?',
        a: 'Elle est décrite dans la <a href="/refund">politique de remboursement</a>.',
      },
    ],
  },

  /** Buy (src/views/BuyPage.astro). */
  buy: {
    title: 'Acheter QualiReps — licence à vie',
    description:
      'Un seul achat de 9,99 € : une licence à vie, sans abonnement, sans publicité. Livrée sous forme de clé de licence, par e-mail et sur la page de confirmation.',
    eyebrow: 'Paiement',
    h1: 'QualiReps — licence à vie',
    /** HTML: `{price}` is the price element. */
    leadHtml:
      'Un seul achat, {price}. Un accès à vie, sans abonnement, sans publicité. Après le paiement, vous recevez une clé de licence — par e-mail et sur l’écran suivant. Saisissez-la dans l’app pour débloquer la version payante.',
    /** HTML: `{price}` is the price element. */
    buttonHtml: 'Acheter QualiReps — {price}',
    error: 'Le paiement n’a pas pu s’ouvrir. Rechargez la page, ou écrivez à support@qualireps.app.',
    /** HTML: links to the legal pages. */
    fineHtml:
      'Le paiement est traité par Paddle, notre vendeur officiel (« merchant of record »). En achetant, vous acceptez les <a href="/terms">conditions d’utilisation</a>. Voir aussi la <a href="/privacy">politique de confidentialité</a> et la <a href="/refund">politique de remboursement</a>.',
  },

  /** Thanks (src/views/ThanksPage.astro). */
  thanks: {
    title: 'Merci — QualiReps',
    description: 'Votre achat de QualiReps est terminé. Votre clé de licence.',
    eyebrow: 'Achat terminé',
    h1: 'Merci.',
    lead: 'Votre clé de licence est ci-dessous. Elle vous a aussi été envoyée par e-mail.',
    loading: 'Récupération de votre clé de licence…',
    keyLabel: 'Clé de licence',
    copy: 'Copier',
    copied: 'Copiée',
    /** HTML: `{app}` is the link to the web app. */
    keyNoteHtml: 'Ouvrez {app} et saisissez-la : Réglages → Licence. Une licence couvre Android, iOS et ordinateur.',
    error:
      'Nous n’avons pas pu récupérer votre clé automatiquement. Elle vous a été envoyée par e-mail. Si elle n’arrive pas d’ici quelques minutes, écrivez à support@qualireps.app.',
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
    /** Name of the group of a guide with no path (none today). */
    otherChain: 'Autres',
    breadcrumb: 'Fiches techniques',
    index: {
      title: 'Fiches techniques des exercices au poids du corps — QualiReps',
      /** `{bodyweight}` = number of bodyweight levels. */
      description:
        'Fiches techniques gratuites de QualiReps : une pour chacun des {bodyweight} niveaux des parcours au poids du corps (pompes, tractions, squat), et une pour le développé à la kettlebell, à la charge de votre choix.',
      h1: 'Fiches techniques',
      /** `{total}` = number of guides, `{bodyweight}` = number of bodyweight levels. */
      intro:
        '{total} fiches techniques : une pour chacun des {bodyweight} niveaux des parcours au poids du corps, et une pour le développé à la kettlebell, à la charge de votre choix. Elles sont gratuites, ici et dans l’app.',
      safety:
        'Pratiquez en sécurité. Consultez un professionnel qualifié si vous avez un doute sur l’adéquation d’un mouvement à votre cas.',
    },
    /** The level badge on a guide card: `{n}` = level number. */
    levelBadge: 'N{n}',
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
      ctaLead: 'Obtenez QualiReps et mettez cette fiche en pratique.',
      /** HTML: `{price}` is the price element; the link goes to /pricing. */
      ctaAltHtml:
        'S’installe depuis votre navigateur sur Android, iOS et ordinateur. Un exercice gratuit ; <a href="/pricing">{price} une fois</a> pour ajouter un exercice sur chaque parcours et vos propres exercices, avec charge.',
      /** Label before the English name of a translated guide (screen readers). */
      nameEnLabel: 'Nom anglais :',
    },
  },

  /** Legal pages: titles and descriptions (the texts are the repo-root .md files). */
  legal: {
    terms: {
      title: 'Conditions d’utilisation — QualiReps',
      description:
        'Les conditions d’utilisation de QualiReps, un carnet d’entraînement de force : un outil, pas un coaching, ni un avis médical, ni une prescription. Achats sur ce site et sur Google Play.',
    },
    privacy: {
      title: 'Politique de confidentialité — QualiReps',
      description:
        'QualiReps n’a pas de compte et ne collecte aucune donnée vous concernant : vos données d’entraînement restent sur votre appareil. Achats sur ce site et sur Google Play, rappels, sauvegarde Android.',
    },
    refund: {
      title: 'Politique de remboursement — QualiReps',
      description:
        'Les achats sur ce site sont traités par Paddle, vendeur officiel. Vous pouvez vous rétracter dans les 14 jours qui suivent l’achat, sans motif, et être remboursé intégralement.',
    },
    androidRefund: {
      title: 'Politique de remboursement pour Google Play — QualiReps',
      description:
        'Les achats dans l’application Android passent par Google Play : demandez à Google Play dans les 48 heures, puis écrivez-nous. Le droit de rétractation de l’UE pour un contenu numérique, expliqué.',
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
    subject: 'Votre clé de licence QualiReps',
    /** The lines of the body; `{key}` is the license key, `{refundUrl}` the refund page. */
    lines: [
      'Merci pour votre achat de QualiReps.',
      '',
      'Votre clé de licence :',
      '',
      '{key}',
      '',
      'Saisissez-la dans l’app : Réglages → Licence.',
      '',
      'Une licence couvre toutes les plateformes — Android, iOS et ordinateur.',
      'Gardez cet e-mail ; saisissez de nouveau la clé si vous réinstallez l’app.',
      '',
      'Politique de remboursement : {refundUrl}',
    ],
  },
} satisfies Dict;
