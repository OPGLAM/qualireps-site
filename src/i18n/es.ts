/**
 * Spanish interface texts. Same keys as en.ts (`satisfies Dict`: a missing
 * key or a list of another length is a type error). Conventions: see en.ts.
 *
 * « tú » on the marketing pages (« usted » only in the legal titles and
 * descriptions, like the legal pages); neutral Spanish for Spain and Latin
 * America; the app's own words (qualireps-v2/messages/es.json) and the
 * glossary (qualireps-v2/i18n/es/glossary.md); « » quotes, decimal comma,
 * a non-breaking space (U+00A0) between a number and its unit. Notes on the
 * choices: qualireps-v2/i18n/es/NOTES-site.md.
 */
import type { Dict } from './en';

export const es = {
  site: {
    /** src/lib/site.ts SITE_TAGLINE. */
    tagline: 'El diario de fuerza.',
    /** Alt text of the share image (og:image:alt, twitter:image:alt). */
    ogImageAlt: 'QualiReps — El diario de fuerza. Peso corporal, kettlebell, tus propios ejercicios.',
  },

  /** Header, footer and navigation (src/layouts/Base.astro). */
  layout: {
    logoLabel: 'Inicio de QualiReps',
    navPrimaryLabel: 'Navegación principal',
    navFooterLabel: 'Pie de página',
    nav: {
      home: 'Inicio',
      howItWorks: 'Cómo funciona',
      forms: 'Guías',
      science: 'Ciencia',
      pricing: 'Precios',
    },
    footer: {
      meta: 'Un diario de fuerza · v1.0',
      howItWorks: 'Cómo funciona',
      forms: 'Guías técnicas',
      science: 'Ciencia',
      pricing: 'Precios',
      privacy: 'Privacidad',
      terms: 'Términos de uso',
      refund: 'Reembolso',
      legal: 'Aviso legal',
      contact: 'Contacto',
      copyright: '© 2026 {site}',
      built: 'Sin rastreadores en la app · Sin anuncios · Sin suscripción',
      /** Label of the language switcher (a nav landmark). */
      languagesLabel: 'Idioma',
    },
    /**
     * The browser-language suggestion, written in the language it suggests:
     * an English visitor on a French page reads the English line.
     */
    suggest: {
      text: 'Esta página existe en español.',
      link: 'Leerla en español',
      dismiss: 'Cerrar',
    },
  },

  /** Shared bits used by several pages. */
  common: {
    installFree: 'Instalar QualiReps — gratis',
    breadcrumbHome: 'Inicio',
  },

  /** The Free / Paid lists (src/lib/offer.ts), shared by home, /pricing and /buy. */
  offer: {
    free: [
      'Un ejercicio activo, en cualquier progresión, con todos los niveles de esa progresión',
      'Archívalo y empieza otro cuando quieras',
      'Series de control, cálculo de las series, descanso, historial, exportación y copia de seguridad',
      'Todas las guías técnicas',
    ],
    paid: [
      'Tantos ejercicios de las progresiones como quieras, a la vez',
      'Ejercicios propios ilimitados',
      'Cargas en kg o lb en tus propios ejercicios',
      'Una clave de licencia para tus otros dispositivos',
    ],
    lockup: 'Una sola compra, licencia de por vida. Sin suscripción ni anuncios.',
  },

  /** The install block (src/components/PlatformInstall.astro). `{host}` = app.qualireps.app. */
  install: {
    android: {
      label: 'Android',
      badge: 'Android',
      platform: 'Chrome · se instala desde el navegador',
      title: 'Android',
      steps: [
        'Abre {host} en Chrome.',
        'Toca el menú (⋮) y luego «Instalar aplicación» (o «Añadir a pantalla de inicio»).',
        'Se instala como una app nativa y funciona sin conexión.',
      ],
      qrLabel: 'Escanéalo con tu teléfono:',
      qrAlt: 'Código QR que lleva a QualiReps en Google Play',
    },
    desktop: {
      label: 'Escritorio',
      badge: 'Escritorio',
      platform: 'Chrome · Edge',
      title: 'Escritorio',
      steps: [
        'Abre {host} en Chrome o Edge.',
        'Haz clic en el icono de instalación de la barra de direcciones.',
        'Funciona sin conexión, como una app independiente.',
      ],
    },
    ios: {
      label: 'iOS',
      badge: 'iOS',
      platform: 'Safari',
      title: 'iOS',
      steps: [
        'Abre {host} en Safari. (Si la página se abrió dentro de otra app, como Reddit, Instagram o el correo, toca ⋯ o el icono de Safari y luego «Abrir en Safari».)',
        'Toca el botón Compartir, el cuadrado con una flecha hacia arriba. (En la parte inferior de la pantalla en el iPhone; en la superior, en el iPad.)',
        'Desplázate hacia abajo y toca «Añadir a pantalla de inicio».',
        'Toca «Añadir» en la esquina superior derecha.',
      ],
      note: 'QualiReps ya está en tu pantalla de inicio: se abre a pantalla completa, sin la barra del navegador.',
    },
    open: 'Abrir {host}',
  },

  /** src/components/PlayBadge.astro (gated out while PLAY_TWA_ENABLED is false). */
  playBadge: {
    label: 'Disponible en Google Play',
    small: 'DISPONIBLE EN',
    strong: 'Google Play',
  },

  /** Home page (src/views/HomePage.astro). */
  home: {
    title: 'QualiReps — diario de entrenamiento de fuerza',
    description:
      'Un diario de entrenamiento de fuerza que nunca te pide llegar al fallo, ni siquiera para medir tu máximo. Cada serie se calcula a partir de tu máximo y se cuenta en repeticiones en reserva (RIR).',
    hero: {
      eyebrow: 'Un diario de fuerza · v1.0',
      h1: 'Gana fuerza sin ir a ciegas.',
      sub: 'Cada serie, cada máximo, cada nivel, cada carga: todo guardado en tu teléfono. QualiReps calcula cada serie a partir de tu máximo y lo cuenta todo en repeticiones en reserva: nunca te pide entrenar al fallo, ni siquiera para medir tu máximo. Una herramienta, no un entrenador.',
      note: 'Sin programa que seguir ni sesiones que planificar. Ábrela, mira qué está disponible y haz tu serie.',
      howItWorks: 'Cómo funciona',
      priceLeadIn: 'Licencia de por vida —',
      priceTerms: '· pagas una vez, como cuando compras un libro. Sin cuenta, sin anuncios, sin suscripción.',
      metaTrainK: 'Entrena',
      metaTrainV: 'Progresiones con peso corporal · Kettlebell · Tus propios ejercicios',
      metaPlatformK: 'Plataforma',
      metaPlatformV: 'App web · Android, iOS, escritorio',
      metaPricingK: 'Precio',
      /** HTML: `{price}` is the price element. */
      metaPricingVHtml: 'Un ejercicio gratis · {price}, pago único',
      shotAlt:
        'Pantalla de inicio de QualiReps: seis ejercicios ordenados según su disponibilidad, cada uno con su máximo y sus series de hoy. Primero los disponibles, con su siguiente serie como rango: un remo con mancuerna personalizado con 22 kg (máx. 12, 6–9 reps por lado), el press con kettlebell a una mano con 16 kg (máx. 7, 3–4 reps por lado), un split squat en el nivel 1 (máx. 8, 4–5 reps por lado) y una flexión estricta en el nivel 4 (máx. 10, 5–7 reps). Después, un isométrico en posición hollow que está descansando («Descanso 2 min») y una dominada estricta que descansa tras un test de máximo.',
    },
    ledger: {
      eyebrow: '01 / El diario',
      h2: 'Lo que guarda.',
      paras: [
        'Tu máximo en cada ejercicio y la fecha en que lo estableciste. Cada serie que registras, con sus repeticiones o segundos, su carga y su hora, incluidas las que olvidaste registrar y añades después. Cada máximo que estableces, en cada nivel y con cada carga. Historial por ejercicio y por día, una curva de tus máximos, exportación CSV y un archivo de copia de seguridad completo.',
        'Es un cuaderno que hace las cuentas. QualiReps no recibe ninguno de tus datos de entrenamiento. Si compras en la web, Paddle, que gestiona el pago, recibe tu correo electrónico.',
        'La báscula y el espejo cambian despacio, y no siempre en el sentido que quieres. Cuando todo parece estancado, tu diario muestra lo que sí ha avanzado: un máximo más alto, un nivel más difícil, más carga.',
      ],
    },
    method: {
      eyebrow: '02 / Las cuentas',
      h2: 'Lo que calcula.',
      principles: [
        {
          t: 'La siguiente serie.',
          d: 'Se da como un rango, calculado a partir de tu máximo: de la mitad de tu máximo, para la fuerza, a tu máximo menos 3, para el músculo. Siempre al menos dos repeticiones por debajo de tu máximo. Tú eliges dónde quedarte.',
        },
        {
          t: 'El descanso.',
          d: 'Después de cada serie, toca cuántas repeticiones te quedaban: 0, 1, 2 o 3+. De eso depende el descanso mínimo: 2 minutos con 3+, 3 con 2, 5 con 1 y 15 con 0. Una serie con 0 marca tu límite: tu máximo pasa a ser las repeticiones que hiciste, más alto o más bajo que antes.',
        },
        {
          t: 'Tu máximo.',
          d: 'Establécelo con una serie de control: tantas repeticiones limpias como puedas, dejando 2 en reserva. En un isométrico, con un isométrico de control: detente a la primera señal de que pierdes la posición. Sin esfuerzo máximo. Si quieres, puedes hacer un test completo; ese ejercicio descansa entonces al menos 15 minutos.',
        },
      ],
      /** HTML: the link to the Science page. */
      researchLineHtml:
        '¿Por qué detenerse antes del fallo? Mira <a href="/science/training-to-failure" class="inline-link">lo que dice la investigación</a>.',
      /** HTML: the link to How it works. */
      afterGridHtml:
        'El botón de la siguiente serie sigue desactivado hasta que termina el descanso. Las reglas están escritas y son las mismas cada día: <a href="/how-it-works" class="inline-link">Cómo funciona →</a>',
      closing: 'QualiReps es una herramienta, no un entrenador. Te dice cuándo puedes hacer la siguiente serie de forma segura.',
    },
    research: {
      eyebrow: '03 / Investigación',
      h2: 'Basado en la investigación.',
      intro: 'Las reglas salen de estudios publicados, no de la costumbre. Cuatro de ellos:',
      /** `textHtml` is HTML; the links (href) stay in the page. */
      studies: [
        {
          textHtml:
            '<strong>La fuerza de las primeras semanas viene sobre todo del sistema nervioso</strong>: tras cuatro semanas de entrenamiento, las unidades motoras se activaban con más frecuencia: unos 3 impulsos más por segundo.',
          label: 'Del Vecchio et al., 2019 →',
        },
        {
          textHtml:
            '<strong>Detenerse antes del fallo desarrolla la fuerza casi igual que llegar hasta él</strong>.',
          label: 'Robinson et al., 2024 →',
        },
        {
          textHtml:
            '<strong>De las series que se quedan lejos del fallo te recuperas en horas; de las series al fallo, en uno o dos días.</strong> Por eso QualiReps mide tu máximo con 2 repeticiones en reserva y nunca te pide llegar al fallo.',
          label: 'Morán-Navarro et al., 2017 →',
        },
        {
          textHtml:
            '<strong>Más repeticiones o más carga: las dos cosas te hacen ganar fuerza.</strong> Tú decides cuándo subir.',
          label: 'Plotkin et al., 2022 →',
        },
      ],
      /** The second link of the third study. */
      moreLabel: 'González-Badillo et al., 2016 →',
    },
    train: {
      eyebrow: '04 / Ejercicios',
      h2: 'Lo que entrenas.',
      /** The two families of paths, by equipment (lot 5, 2026-12-06). */
      noEquipH: 'Sin equipamiento',
      noEquipP:
        'Flexiones y sentadillas, cada una con una escalera de variantes cada vez más difíciles: de la flexión en pared a la flexión a una mano, de la sentadilla asistida al pistol squat libre. Basta con una silla o un banco. Cada nivel tiene un criterio para pasar al siguiente; tú decides cuándo avanzar.',
      withEquipH: 'Con equipamiento',
      withEquipP:
        'Dominadas en una barra, de la suspensión asistida a la dominada a una mano, cada nivel con su criterio para pasar al siguiente. Y el press con kettlebell: un solo movimiento, con tu kettlebell. Indica el peso de la que tienes; cámbialo cuando quieras.',
      ownH: 'Tus propios ejercicios',
      ownP: 'Todo lo que no está en las progresiones, con su carga si la lleva: mancuernas, una barra, una máquina. En kilos o en libras.',
      lockup: 'Con licencia, tantos ejercicios como quieras, de las progresiones y propios.',
    },
    practice: {
      eyebrow: '05 / Práctica',
      h2: 'Sin sesiones que planificar.',
      p1: 'QualiReps funciona como un diario de entrenamiento, sin rutinas que montar ni programas que seguir. Cada ejercicio tiene su propia dosis y su propio descanso, así que la app siempre sabe qué está disponible. Haz una serie entre dos reuniones, una sesión completa por la tarde, o las dos cosas: tú decides cuándo, y la app se encarga de que cada serie sea la adecuada y llegue después del descanso necesario.',
      /** HTML: <em> around the practice's name. */
      p2Html:
        'La fuerza y el músculo salen del mismo ejercicio: cada serie es un rango y tú eliges dónde quedarte. Series cortas repartidas a lo largo del día, una práctica conocida como <em>Greasing the Groove</em>, o una sesión completa: las dos funcionan.',
    },
    calm: {
      eyebrow: '06 / Principios',
      h2: 'Pensada para no molestar.',
      intro:
        'QualiReps sigue los principios de la tecnología calmada: pedir la menor atención posible, informar sin presionar.',
      items: [
        'Sin cuenta, sin correo, sin contraseña.',
        'QualiReps no recibe ninguno de tus datos de entrenamiento, y la app funciona sin conexión. Si compras en la web, Paddle, que gestiona el pago, recibe tu correo electrónico.',
        'Sin anuncios ni rastreadores en la app.',
        'Sin insignias, sin rachas, sin mensajes que te pidan hacer más.',
        'Nunca te pide entrenar al fallo.',
        'Pagas una vez, como cuando compras un libro. Sin suscripción.',
      ],
    },
    why: {
      eyebrow: '07 / Origen',
      h2: 'Por qué la creé.',
      paras: [
        'Creé QualiReps para seguir mi propio progreso y gestionar bien mi recuperación. Me gusta entrenar tan a menudo como quiero, y el dolor muscular de las series al fallo me costaba días. Así que dejé de ir al fallo, incluso para medir mi máximo, y quise una herramienta que lo hiciera sencillo: cada serie ajustada, cada descanso cronometrado, un registro honesto.',
        'QualiReps tiene unas cuantas progresiones con peso corporal, basadas en lo que los practicantes de calistenia hacen desde hace mucho, y un cuaderno para todo lo demás: así cualquiera puede registrar lo que practica y progresar a su ritmo.',
      ],
      signature: '— Olivier, desarrollador independiente cerca de París',
    },
    pricing: {
      eyebrow: '08 / Precio',
      h2: 'Gratis y de pago.',
      freeH: 'Gratis',
      /** HTML: `{price}` is the price element. */
      paidHHtml: 'De pago · {price}, una sola vez',
    },
    screenshots: {
      eyebrow: '09 / Capturas',
      h2: 'Así se ve.',
      /** In the order of the gallery (screens 03, 08, 09, 06). */
      shots: [
        {
          caption: 'El descanso, según lo que te quedaba',
          alt: 'Split squat, progresión de sentadillas, nivel 1 de 10, máx. 9 izquierda y 8 derecha: una serie registrada hoy (4 izquierda, 4 derecha). Siguiente serie: 4–5 reps por lado, con un contador para cada lado; En descanso · 02:50, los botones de reserva 0, 1, 2 y 3+ en gris, «Registrar una serie ya hecha» todavía disponible',
        },
        {
          caption: 'Tu carga, tu decisión',
          alt: 'Pantalla «Tu máximo», al pasar a 62,5 kg: «¿Cómo quieres establecer tu máximo?» con cuatro opciones: Serie de control, marcada como Recomendado (tantas repeticiones limpias como puedas, dejando 2 en reserva), Usar el máximo estimado (inicio sugerido: 8 reps), Ya hice el test y Test completo',
        },
        {
          caption: 'Cada serie, guardada',
          alt: 'Pantalla Historial: una curva de Evolución del máximo con una pestaña de 16 kg y otra de 12 kg, tres máximos medidos que suben del 29 de septiembre al 26 de octubre de 2026, y después las series por día (Hoy, Ayer, Hace 4 días, Hace 5 días) con sus repeticiones',
        },
        {
          caption: 'Tus propios ejercicios, con carga',
          alt: 'Formulario de ejercicio personalizado: reps o segundos, bilateral o unilateral, Con carga en 10 kg (kg o lb) («Elige una carga que puedas levantar de 5 a 10 veces con buena técnica. Tu máximo va ligado a ella.») y un criterio de 10 reps: «Cuando tu máximo llegue a este valor, la app te propondrá más carga.»',
        },
      ],
    },
    install: {
      eyebrow: '10 / Consigue QualiReps',
      h2: 'Instalar.',
      lead: 'Instálala gratis desde tu navegador. Android, escritorio e iOS usan la misma app web; tras la primera carga funciona sin conexión, salvo para comprar.',
    },
    forms: {
      eyebrow: '11 / Guías técnicas',
      h2: 'Guías técnicas.',
      lead: 'Una guía para cada nivel de las progresiones con peso corporal, y una para el press con kettlebell: colocación, la repetición, qué vigilar. Gratis, aquí y en la app.',
      /** The count on each path card: " guide" after 1, " guides" otherwise. */
      guideOne: ' guía',
      guideMany: ' guías',
      browseAll: 'Ver todas las guías técnicas →',
    },
    faq: {
      eyebrow: '12 / Preguntas frecuentes',
      h2: 'Preguntas.',
      /** `a` is HTML; `{price}` is the price element. */
      items: [
        {
          q: '¿Puedo probarla antes de pagar?',
          a: 'Sí. La versión gratuita funciona con un ejercicio activo, en cualquier progresión, con todos los niveles de esa progresión. Todo funciona con él: series de control, cálculo de las series, descanso, historial, exportación y copia de seguridad. Para practicar otra cosa, archívalo y empieza otro.',
        },
        {
          q: '¿Qué añade la compra?',
          a: 'Tantos ejercicios como quieras a la vez, de las progresiones y propios, con carga. {price}, una sola vez: una licencia de por vida, sin suscripción ni anuncios.',
        },
        {
          q: '¿Cómo pago y cómo la uso en mis otros dispositivos?',
          a: 'Pagas una vez a través de Paddle, desde la app o <a href="/buy">en la web</a>. Recibes la clave de licencia por correo, y en la app aparece en Ajustes → Licencia. En otro dispositivo, toca «Tengo una licencia» o «Usar clave →» y escribe la clave. Se comprueba en el propio dispositivo; no hay cuenta.',
        },
        {
          q: '¿Funciona sin conexión?',
          a: 'Sí, tras la primera carga. Los archivos de la app se guardan en tu dispositivo, y tus datos también. La excepción es la compra: necesita conexión.',
        },
        {
          q: '¿Qué datos salen de mi dispositivo?',
          a: 'QualiReps no recibe ninguno de tus datos de entrenamiento. Tus ejercicios, series y máximos se quedan en el almacenamiento del navegador, en tu dispositivo. La app no tiene cuenta, ni anuncios, ni analítica, ni rastreadores, ni fuentes de terceros. La única excepción es la compra: la app carga el pago de Paddle, donde escribes tu correo; nuestro servidor recibe entonces el identificador de la transacción de Paddle, obtiene tu correo de Paddle y te envía la clave de licencia a través de un proveedor de correo, Resend. Este sitio web es distinto de la app: cuenta las visitas con GoatCounter, y algunas páginas cargan el script de Paddle para mostrar el precio en tu moneda. Consulta la <a href="/privacy">política de privacidad</a>.',
        },
        {
          q: '¿Y si pierdo o cambio de teléfono?',
          a: 'Tus datos solo están en el dispositivo, así que guarda una copia de seguridad. Ajustes → Datos → «Exportar copia de seguridad» crea un archivo JSON con todo, incluida tu clave de licencia; el archivo no está cifrado, así que guárdalo en un lugar seguro. «Importar copia de seguridad» en otro dispositivo reemplaza los datos de ese dispositivo por los del archivo. La app te lo recuerda tras 30 días sin copia de seguridad.',
        },
        {
          q: '¿Fuerza o músculo?',
          a: 'Las dos cosas, con el mismo ejercicio. Cada serie se propone como un rango: la parte baja, la mitad de tu máximo, desarrolla la fuerza con series cortas y limpias; la parte alta, tu máximo menos 3, te acerca a tu máximo, donde crece el músculo. Después de cada serie tocas cuántas repeticiones te quedaban, y el descanso depende de eso. Cada serie deja un margen.',
        },
        {
          q: '¿Esto es Greasing the Groove?',
          a: 'Puede serlo. Greasing the Groove consiste en series cortas repartidas a lo largo del día, bien lejos del fallo. QualiReps lleva la cuenta: quédate en la parte baja del rango, o por debajo. Funciona igual de bien con series seguidas en una sesión.',
        },
      ],
    },
  },

  /** How it works (src/views/HowItWorksPage.astro). */
  howItWorks: {
    title: 'Cómo funciona — QualiReps',
    description:
      'Cómo se gana fuerza (primero el sistema nervioso, después el músculo) y las reglas exactas de QualiReps: cálculo de cada serie, repeticiones en reserva y descanso, series e isométricos de control, tests de máximo, pausas.',
    breadcrumb: 'Cómo funciona',
    eyebrow: 'Cómo funciona',
    h1: 'Las reglas, por escrito.',
    lead: 'QualiReps sigue las mismas reglas cada día, para cada ejercicio. Aquí están, en palabras sencillas.',
    pricing: 'Precios',
    /**
     * Each rule: a heading and either explanatory prose (`paras`) or a list
     * (`items`). The texts are HTML, limited to <em> for the app's on-screen
     * labels (and one link).
     */
    rules: [
      {
        h: 'Cómo se gana fuerza',
        paras: [
          'La fuerza crece primero en el sistema nervioso. Para moverte, tu cerebro recluta unidades motoras: grupos de fibras musculares que se activan juntas. El entrenamiento le enseña a reclutarlas más rápido y mejor: más fibras a la vez, que se activan con más frecuencia y trabajan coordinadas. Esa velocidad y esa calidad del reclutamiento explican la mayor parte de tu progreso inicial, y por eso la fuerza va ligada al movimiento que practicas. Se construye con series limpias y repetidas.',
          'Después llega el músculo. Cuando se le pide una y otra vez trabajar cerca de su límite, sus fibras se engrosan; su número apenas cambia. Es la hipertrofia, y está al servicio de la fuerza: fibras más gruesas dan a tu sistema nervioso más fuerza que reclutar. Llega más despacio, a lo largo de meses.',
          'QualiReps entrena las dos cosas con el mismo ejercicio. La parte baja de cada rango mantiene las series cortas y limpias, lejos del fallo; la parte alta acerca cada serie a tu máximo, donde crece el músculo.',
        ],
        items: [],
      },
      {
        h: 'Tu máximo',
        paras: [],
        items: [
          'Cada ejercicio parte de un máximo: tus mejores repeticiones limpias, o tus mejores segundos limpios en un isométrico.',
          'Puedes establecer tu máximo de cuatro maneras. Una serie de control, la recomendada: tantas repeticiones limpias como puedas, dejando 2 en reserva; tu máximo pasa a ser esas repeticiones más 2, más alto o más bajo que antes, sin esfuerzo máximo. Un test completo, hasta tu última repetición limpia, seguido de al menos 15 minutos de descanso. Un test que ya hiciste. O una estimación, marcada como tal, que la app te sugiere confirmar con una serie de control. Al empezar un ejercicio, elige un nivel o una carga con los que puedas hacer de 5 a 10 repeticiones limpias: ahí es donde mejor se ajustan las series. Un isométrico tiene su propio control, el isométrico de control, también recomendado: aguanta hasta la primera señal de que pierdes la posición (la cadera se hunde, el agarre cede o el temblor te desestabiliza) y entonces detente; el tiempo aguantado pasa a ser tu máximo, marcado como estimado, sin esfuerzo máximo. Con un máximo de menos de 3 repeticiones, o de menos de 10 segundos en un isométrico, se hace un test completo: una serie de control necesita margen para al menos una repetición con 2 en reserva.',
          'Tu máximo también sube cuando una serie muestra que puedes hacer más: las repeticiones que hiciste más las que te quedaban, marcado como estimado. Solo una serie de control, un isométrico de control, un test o una serie con 0 en reserva pueden bajarlo.',
        ],
      },
      {
        h: 'Cómo se calcula cada serie',
        paras: [],
        items: [
          'Cada siguiente serie se propone como un rango. Parte baja: la mitad de tu máximo, redondeando hacia abajo. Parte alta: tu máximo menos 3, nunca por debajo de la parte baja. Cada serie deja al menos 2 repeticiones en reserva.',
          'Con un máximo de 1 o 2 no se propone ninguna serie completa: la app sugiere una variante más fácil (o menos carga), negativas lentas o aguantar la posición más difícil. Siguen siendo posibles las repeticiones sueltas, bien espaciadas.',
          'Isométricos: la mitad de tu tiempo máximo, 30 segundos como mucho.',
          'Los ejercicios unilaterales se calculan a partir de tu lado más débil.',
        ],
      },
      {
        h: 'Descanso',
        paras: [],
        items: [
          'Después de cada serie, toca cuántas repeticiones te quedaban: 0, 1, 2 o 3+. El ejercicio descansa entonces al menos 2 minutos con 3+, 3 minutos con 2, 5 minutos con 1 y 15 minutos con 0. La app toma el valor más prudente: lo que tocaste o lo que la serie quedó por debajo de tu máximo.',
          '0 marca tu límite: el ejercicio descansa al menos 15 minutos, y tu máximo pasa a ser las repeticiones que hiciste, más alto o más bajo que antes. No es un test. La app muestra entonces: <em>Descanso mínimo: 15 min. Si todavía notas el cansancio, espera un poco más.</em>',
          'Un isométrico que llega a tu máximo o lo supera también marca tu límite: el tiempo aguantado pasa a ser tu máximo, y el ejercicio descansa al menos 15 minutos.',
          'El descanso se cuenta para cada ejercicio por separado. Los botones de reserva (o <em>Registrar serie</em> en un isométrico) siguen desactivados hasta que el ejercicio vuelve a estar <em>Disponible</em>.',
        ],
      },
      {
        h: 'Controles y tests',
        paras: [],
        items: [
          'Antes de un test completo, calienta: unos minutos de movimiento suave, luego 2 o 3 series cortas de dificultad creciente, un descanso corto y el test.',
          'Tras un test completo, el ejercicio descansa al menos 15 minutos, con el mismo aviso: <em>Descanso mínimo: 15 min. Si todavía notas el cansancio, espera un poco más.</em> Una serie de control o un isométrico de control no exigen un esfuerzo máximo: tras una serie de control, el ejercicio descansa 3 minutos, como tras una serie con 2 en reserva; tras un isométrico de control, 5 minutos, como con 1 en reserva. Tus otros ejercicios no se ven afectados.',
          'Un nuevo test completo en el mismo nivel espera 48 horas.',
          'Una serie de control, un isométrico de control o un máximo estimado nunca son un esfuerzo máximo: no añaden descanso al habitual.',
          'Más o menos cada tres semanas, o tras un buen volumen de trabajo, la app te sugiere una serie de control para mantener tu máximo al día, nunca antes de que pase una semana desde la última (un isométrico de control en un isométrico; un test completo con un máximo pequeño).',
        ],
      },
      {
        h: 'Tras una pausa',
        paras: [],
        items: [
          'Tras 2 semanas sin ninguna serie de un ejercicio, las series que te propone la app el día que lo retomas son algo más ligeras: se calculan con el 90 % de tu máximo, o con el 80 % tras 4 semanas. Desde el día siguiente vuelven a calcularse con tu máximo; tu máximo en sí no cambia nunca.',
          'Tras 4 semanas, se recomienda una serie de control (un isométrico de control en un isométrico; un test completo con un máximo pequeño). No se bloquea nada.',
        ],
      },
      {
        h: 'Niveles y cargas',
        paras: [],
        items: [
          'Cada nivel de una progresión con peso corporal tiene un criterio para pasar al siguiente. Cuando tu máximo lo alcanza, la app te lo dice y te ofrece <em>Cambiar de nivel</em>.',
          'Tus propios ejercicios con carga, como el press con kettlebell, tienen un criterio que fijas tú: 10 repeticiones por defecto. Cuando tu máximo alcanza el criterio, la app te sugiere más carga.',
          'Cambiar de nivel o de carga supone establecer un nuevo máximo, con una serie de control si quieres (un isométrico de control si el nuevo nivel es un isométrico). Si con más carga tu máximo quedara por debajo de 5, la app te lo dice y te sugiere un salto más pequeño, salvo con las kettlebells, que suben a saltos grandes.',
        ],
      },
      {
        h: 'Series registradas después',
        paras: [],
        items: [
          '<em>Registrar una serie ya hecha</em> guarda una serie que olvidaste registrar. Cuenta en tu volumen y nunca se rechaza: ni durante un descanso, ni en un día de descanso.',
          'Una serie ya hecha no puede tener una fecha futura, ni anterior a tu última serie de control, isométrico de control o test de máximo.',
        ],
      },
      {
        h: 'Días de descanso',
        paras: [],
        items: [
          'En Ajustes → <em>Días de entrenamiento</em>, eliges los días en que entrenas. Por defecto, los siete días están activos.',
          'En un día de descanso no se puede registrar ninguna serie en el momento. Las series ya hechas se pueden seguir añadiendo.',
        ],
      },
      {
        h: 'Lo que la app no hace',
        paras: [],
        items: [
          'Ni programa, ni objetivo impuesto, ni paso automático al siguiente nivel o a más carga.',
          'Nunca te pide llegar al fallo. ¿Por qué detenerse antes del fallo? Mira <a href="/science/training-to-failure">lo que dice la investigación</a>.',
          'La app te muestra cuándo puedes hacer la siguiente serie de forma segura. Lo que entrenas sigue siendo decisión tuya.',
        ],
      },
    ],
  },

  /** Pricing (src/views/PricingPage.astro). */
  pricing: {
    title: 'Precios — QualiReps',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Un ejercicio gratis, con todos los niveles de su progresión. Por {price}, una sola vez, añades ejercicios ilimitados, de las progresiones y propios, y cargas en kg o lb. Pago a través de Paddle; sin suscripción ni anuncios.',
    eyebrow: 'Precios',
    /** HTML: `{price}` is the price element. */
    h1OfferHtml: 'Un ejercicio gratis. Todos los que quieras por {price}.',
    lead: 'Instálala gratis desde tu navegador y usa el diario completo con un ejercicio, todo el tiempo que quieras. Paga una vez por tantos ejercicios como quieras, de las progresiones y propios, con carga. Sin suscripción.',
    freeLabel: 'Gratis',
    freeH: 'Gratis',
    freeAmount: '0 €',
    freeSub: 'El diario, con un ejercicio.',
    /** HTML: `{app}` is the link to the web app. */
    freeFootHtml: 'Instálala desde {app} en cualquier plataforma.',
    paidLabel: 'De por vida',
    paidH: 'De por vida',
    paidPeriod: 'pago único',
    paidSubOffer: 'Ejercicios ilimitados, de las progresiones y propios.',
    ctaInstall: 'Instalar gratis',
    reassure:
      'Instálala gratis y compra desde la app cuando quieras. Ese dispositivo se activa solo; no hay ninguna clave que copiar.',
    /** HTML: the link to /buy. */
    buyNowHtml: '¿Quieres comprar antes de instalar? <a href="/buy">Compra ahora</a> y te enviaremos la clave de licencia por correo.',
    checkoutAtLaunch: 'Pago disponible en el lanzamiento',
    faqLabel: 'Preguntas sobre el precio',
    faqTitle: 'Preguntas',
    /** `a` is HTML. */
    faq: [
      {
        q: '¿Cómo funciona la compra?',
        a: 'Abre QualiReps, toca «Comprar QualiReps» y paga una vez a través de Paddle. La app recibe entonces tu clave de licencia y se activa en ese dispositivo. También recibes la clave por correo, y en la app aparece en Ajustes → Licencia. Si lo prefieres, puedes <a href="/buy">comprar en la web</a> primero; la clave te llega por correo.',
      },
      {
        q: '¿Hay un límite de ejercicios?',
        a: 'Con licencia, no: tantos ejercicios como quieras, de las progresiones y propios, con cargas en kg o lb. La versión gratuita mantiene un ejercicio activo; archívalo para empezar otro.',
      },
      {
        q: '¿Una licencia sirve para todos mis dispositivos?',
        a: 'Sí. La misma clave funciona en Android, iOS y escritorio: úsala donde instales QualiReps. Se comprueba en el propio dispositivo.',
      },
      {
        q: '¿Necesito una cuenta?',
        a: 'No. Sin registro, sin correo, sin contraseña. La clave de licencia es tu única credencial: guárdala y vuelve a usarla si reinstalas la app.',
      },
      {
        q: '¿Cuál es la política de reembolso?',
        a: 'Está en la <a href="/refund">Política de reembolso</a>.',
      },
    ],
  },

  /** Buy (src/views/BuyPage.astro). */
  buy: {
    title: 'Comprar QualiReps — licencia de por vida',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Compra única de {price}: una licencia de por vida, sin suscripción ni anuncios. Recibes una clave de licencia por correo y en la página de confirmación.',
    eyebrow: 'Pago',
    h1: 'QualiReps — licencia de por vida',
    /** HTML: `{price}` is the price element. */
    leadHtml:
      'Una sola compra, {price}. Acceso de por vida, sin suscripción ni anuncios. Tras el pago recibes una clave de licencia, por correo y en la siguiente pantalla. Úsala en la app para desbloquear la versión completa.',
    /** HTML: `{price}` is the price element. */
    buttonHtml: 'Comprar QualiReps — {price}',
    error: 'No se pudo iniciar el pago. Recarga la página o escribe a support@qualireps.app.',
    /** HTML: links to the legal pages. */
    fineHtml:
      'El pago lo gestiona Paddle, nuestro vendedor registrado («merchant of record»). Al comprar, aceptas los <a href="/terms">Términos del servicio</a>. Consulta también la <a href="/privacy">Política de privacidad</a> y la <a href="/refund">Política de reembolso</a>.',
  },

  /** Thanks (src/views/ThanksPage.astro). */
  thanks: {
    title: 'Gracias — QualiReps',
    description: 'Tu compra de QualiReps se completó: aquí tienes tu clave de licencia.',
    eyebrow: 'Compra completada',
    h1: 'Gracias.',
    lead: 'Tu clave de licencia está aquí abajo. También te la enviamos por correo.',
    loading: 'Obteniendo tu clave de licencia…',
    keyLabel: 'Clave de licencia',
    copy: 'Copiar',
    copied: 'Copiada',
    /** HTML: `{app}` is the link to the web app. */
    keyNoteHtml: 'Abre {app} y escríbela en Ajustes → Licencia. Una licencia sirve para Android, iOS y escritorio.',
    error:
      'No pudimos obtener tu clave automáticamente. Te la enviamos por correo. Si no llega en unos minutos, escribe a support@qualireps.app.',
    /** HTML: the link to the refund policy. */
    fineHtml: 'Pago gestionado por Paddle. Consulta la <a href="/refund">Política de reembolso</a>.',
  },

  /** The form guides: index, guide pages, cards (src/lib/content.ts names). */
  forms: {
    /** Path names, in the order of coach-content/index.md. */
    chains: {
      push: 'Progresión de flexiones',
      pull: 'Progresión de dominadas',
      squat: 'Progresión de sentadillas',
      kb_press_path: 'Press con kettlebell',
    },
    /** The two families of paths, by equipment (lot 5): headings of the guide index. */
    families: {
      noEquipment: 'Sin equipamiento',
      withEquipment: 'Con equipamiento',
    },
    /** Name of the group of a guide with no path (none today). */
    otherChain: 'Otros',
    breadcrumb: 'Guías técnicas',
    index: {
      title: 'Guías técnicas de ejercicios con peso corporal — QualiReps',
      /** `{bodyweight}` = number of bodyweight levels. */
      description:
        'Guías técnicas gratuitas de QualiReps: una para cada uno de los {bodyweight} niveles de las progresiones de calistenia con peso corporal, y una para el press con kettlebell, con la carga que elijas.',
      h1: 'Guías técnicas',
      /** `{total}` = number of guides, `{bodyweight}` = number of bodyweight levels. */
      intro:
        '{total} guías técnicas: una para cada uno de los {bodyweight} niveles de las progresiones con peso corporal, y una para el press con kettlebell, con la carga que elijas. Gratis, aquí y en la app.',
      safety:
        'Practica de forma segura. Consulta a un profesional cualificado si tienes cualquier duda sobre si un movimiento es adecuado para ti.',
    },
    /** The level badge on a guide card: `{n}` = level number. */
    levelBadge: 'N{n}',
    guide: {
      /** `{name}` = the exercise name. */
      title: '{name} — guía técnica | QualiReps',
      /** Fallback meta description: `{name}`, `{chain}`. */
      descriptionFallback:
        '{name} — guía técnica de QualiReps ({chain}): el movimiento, la colocación, las sensaciones y los errores frecuentes.',
      breadcrumbLabel: 'Ruta de navegación',
      levelNavLabel: 'Navegación entre niveles',
      previous: '← Nivel anterior',
      next: 'Siguiente nivel →',
      ctaLead: 'Consigue QualiReps y pon en práctica esta guía.',
      /** HTML: `{price}` is the price element; the link goes to /pricing. */
      ctaAltHtml:
        'Se instala desde el navegador en Android, iOS y escritorio. Un ejercicio gratis; por <a href="/pricing">{price}, una sola vez</a>, añades ejercicios ilimitados, de las progresiones y propios, con carga.',
      /** Label before the English name of a translated guide (screen readers). */
      nameEnLabel: 'Nombre en inglés:',
    },
  },

  /** Legal pages: titles and descriptions (the texts are the repo-root .md files). */
  legal: {
    terms: {
      title: 'Términos del servicio — QualiReps',
      description:
        'Los términos que rigen el uso de QualiReps, un diario de entrenamiento de fuerza. Es una herramienta, no un servicio de entrenamiento, ni un consejo médico, ni una prescripción. Compras en este sitio web y en Google Play.',
    },
    privacy: {
      title: 'Política de privacidad — QualiReps',
      description:
        'QualiReps no tiene cuenta y no recibe ninguno de sus datos de entrenamiento. Si compra en la web, Paddle, que gestiona el pago, recibe su correo electrónico. En la aplicación Android, Android puede hacer una copia de seguridad de sus datos de entrenamiento en su cuenta de Google; puede desactivarla en los ajustes de su teléfono. Compras en este sitio web y en Google Play, recordatorios.',
    },
    refund: {
      title: 'Política de reembolso — QualiReps',
      description:
        'Las compras en este sitio web las gestiona Paddle como vendedor registrado («merchant of record»). Puede desistir en los 14 días siguientes a la compra, sin indicar el motivo, y obtener el reembolso completo.',
    },
    androidRefund: {
      title: 'Política de reembolso para Google Play — QualiReps',
      description:
        'Las compras en la aplicación Android pasan por Google Play: solicite el reembolso a Google Play en un plazo de 48 horas y, después, escríbanos. El derecho de desistimiento de la UE para contenidos digitales, explicado.',
    },
    notice: {
      title: 'Aviso legal — QualiReps',
      description:
        'Editor, director de la publicación y proveedor de alojamiento de qualireps.app y de la aplicación QualiReps.',
    },
    /** Label of the list of the other language versions. */
    otherVersionsLabel: 'Otros idiomas',
  },

  /** The license e-mail (src/server/email.ts). Plain text. */
  email: {
    subject: 'Tu clave de licencia de QualiReps',
    /** The lines of the body; `{key}` is the license key, `{refundUrl}` the refund page. */
    lines: [
      'Gracias por comprar QualiReps.',
      '',
      'Tu clave de licencia:',
      '',
      '{key}',
      '',
      'Escríbela en la app: Ajustes → Licencia.',
      '',
      'Una licencia sirve para todas las plataformas: Android, iOS y escritorio.',
      'Guarda este correo; vuelve a usar la clave si reinstalas la app.',
      '',
      'Política de reembolso: {refundUrl}',
    ],
  },
} satisfies Dict;
