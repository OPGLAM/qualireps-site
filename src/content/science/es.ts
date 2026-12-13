/**
 * La página Science en español (/es/science/training-to-failure). Traducida
 * del inglés (./en.ts manda): las mismas afirmaciones, cifras, estudios y
 * matices, ni más ni menos; la cita del ACSM queda en inglés, seguida de una
 * traducción marcada como tal. Tuteo, español neutro, glosario
 * qualireps-v2/i18n/es/glossary.md (sus últimas secciones mandan).
 */
import type { ScienceContent } from './types';

export const es: ScienceContent = {
  title: '¿Hay que entrenar al fallo? Lo que dice la investigación · QualiReps',
  headline: '¿Hay que entrenar al fallo? Lo que dice la investigación',
  description:
    'Para la fuerza, detenerse a un par de repeticiones del fallo muscular funciona igual de bien que llegar al fallo, con una recuperación más rápida. Lo que dicen los metaanálisis y el ACSM.',
  eyebrow: 'Ciencia',
  published: 'Publicado en {date}',
  publishedDate: 'noviembre de 2026',
  intro: [
    '<strong>Respuesta corta: para la fuerza, no.</strong> Detenerte a un par de repeticiones del fallo desarrolla la fuerza casi tan bien como llegar hasta el final, y te recuperas más rápido. Para la masa muscular, acercarse al fallo importa más: acercarse, no necesariamente llegar.',
    'Entrenar al fallo significa continuar una serie hasta que no puedes completar otra repetición con buena técnica. El entrenamiento submáximo significa detenerse antes de ese punto, con repeticiones en reserva (RIR, del inglés <em lang="en">reps in reserve</em>).',
  ],
  sections: [
    {
      heading: 'Lo que dicen las revisiones científicas',
      blocks: [
        {
          p: 'En 2026, el American College of Sports Medicine (ACSM) publicó una declaración de posición basada en 137 revisiones sistemáticas y más de 30 000 participantes. Su conclusión sobre este punto es clara: «<span lang="en">Completing sets to fatigue (momentary muscular failure) does not enhance gains in strength, hypertrophy, and power.</span>» (traducción: «Llevar las series hasta la fatiga (el fallo muscular momentáneo) no mejora las ganancias de fuerza, hipertrofia y potencia».) También cuenta los ejercicios con el propio peso corporal y las bandas elásticas como entrenamiento de fuerza, y señala que la evidencia no es lo bastante precisa para fijar un número exacto de repeticiones en reserva ([[ACSM 2026]]).',
        },
        {
          p: 'Un metaanálisis de 2022 con 15 estudios no encontró diferencias significativas entre entrenar al fallo y entrenar sin llegar al fallo, ni para la fuerza ni para la masa muscular. Cuando la cantidad total de trabajo no estaba igualada, detenerse antes del fallo salió ligeramente por delante para la fuerza. En personas entrenadas, el análisis encontró una ventaja del fallo en masa muscular ([[Grgic et al. 2022]]).',
        },
        {
          p: 'Un metaanálisis anterior de ocho estudios, tal como lo corrigió su fe de erratas, también encontró ganancias de fuerza similares con y sin fallo ([[Davies et al. 2016]]).',
        },
        {
          p: 'Un análisis de 2024 estudió a qué distancia del fallo se detenían las series, medida en repeticiones en reserva. Las ganancias de fuerza se mantuvieron similares en un amplio rango de repeticiones en reserva. El crecimiento muscular mejoró a medida que las series terminaban más cerca del fallo ([[Robinson et al. 2024]]).',
        },
        {
          p: 'Un metaanálisis de 2023 centrado en la masa muscular solo encontró una ventaja trivial del fallo en conjunto, y ninguna evidencia de que llegar al fallo momentáneo supere a detenerse antes ([[Refalo et al. 2023]]).',
        },
      ],
    },
    {
      heading: 'Fatiga y recuperación',
      blocks: [
        {
          p: 'El fallo tiene un precio que las tablas de resultados no muestran: la recuperación. En un estudio de 2017 con personas entrenadas, las series al fallo retrasaron la recuperación hasta 24–48 horas más que detenerse antes, incluso con el mismo trabajo total ([[Morán-Navarro et al. 2017]]). En un estudio de 2016, tres series de ocho repeticiones al fallo seguían reduciendo la altura de salto 48 horas después, mientras que tras tres series de cuatro con la misma carga la recuperación se completó en seis horas ([[González-Badillo et al. 2016]]).',
        },
        { p: 'Recuperarte más rápido importa si quieres practicar un movimiento a menudo.' },
      ],
    },
    {
      heading: 'Cómo estimar tus repeticiones en reserva',
      blocks: [
        {
          p: 'Detenerte antes del fallo solo funciona si sabes cuántas repeticiones te quedan. La gente lo hace razonablemente bien, con un sesgo: en promedio, subestima en una, aproximadamente, las repeticiones que le quedan ([[Halperin et al. 2022]]). Las estimaciones son más precisas cerca del fallo y en series cortas, y menos precisas lejos del fallo y en series largas ([[Halperin et al. 2022]]; [[Zourdos et al. 2021]]). La escala de repeticiones en reserva se propuso como una forma práctica de regular la carga de entrenamiento diaria ([[Zourdos et al. 2016]]).',
        },
        {
          p: 'Dos consecuencias prácticas: deja un margen de un par de repeticiones en lugar de apuntar exactamente a una, y vuelve a comprobar tu máximo de vez en cuando, porque tu estimación se desvía.',
        },
      ],
    },
    {
      heading: 'Lo que la investigación no dice',
      blocks: [
        {
          ul: [
            'No demuestra que detenerse antes del fallo prevenga lesiones. Ninguno de estos estudios lo midió.',
            'No demuestra que detenerse antes del fallo desarrolle más músculo que llegar al fallo. Para la masa muscular, acercarse más al fallo parece ayudar.',
            'La mayoría de estos estudios se hicieron con adultos jóvenes que levantaban pesas. El ACSM cuenta el entrenamiento con el propio peso corporal como entrenamiento de fuerza, pero pocos estudios ponen a prueba directamente los ejercicios con el propio peso.',
          ],
        },
      ],
    },
    {
      heading: 'Cómo lo aplica QualiReps',
      cta: true,
      blocks: [
        {
          p: 'QualiReps es un diario de entrenamiento de fuerza basado en el entrenamiento submáximo: cada serie termina antes del fallo, con repeticiones en reserva, y puedes medir tu máximo sin llegar al fallo.',
        },
        {
          ul: [
            'Cada serie se calcula a partir de tu máximo y se queda al menos dos repeticiones por debajo.',
            'Después de cada serie, anotas cuántas repeticiones te quedaban: 0, 1, 2 o 3+. Cuanto más dura fue, más largo el descanso: 2, 3 o 5 minutos, y 15 sin nada en reserva.',
            'Para actualizar tu máximo sin llegar al fallo, una serie de control se detiene con dos repeticiones en reserva, y un isométrico de control se detiene a la primera señal de que pierdes la posición. Ninguno de los dos es un esfuerzo máximo.',
            'Un test de máximo, o cualquier serie sin nada en reserva, va seguido de al menos 15 minutos de descanso para ese ejercicio; si todavía notas el cansancio, espera un poco más. Tus otros ejercicios no se ven afectados.',
            'Si tu objetivo principal es la masa muscular, apunta a la parte alta de cada rango: acerca las series a tu máximo, siempre con margen.',
          ],
        },
        { p: 'Para la fuerza, la investigación muestra progresos desde unas pocas series por semana, siempre que practiques con regularidad ([[ACSM 2026]]); QualiReps propone al menos 2 series al día, todos los días si puedes, para convertirlo en un hábito.' },
        {
          p: 'QualiReps aplica estos resultados. No cuenta con el respaldo del ACSM ni de ninguno de los autores citados.',
        },
      ],
    },
  ],
  cta: { howItWorks: 'Ver cómo funciona →', install: 'Instalar QualiReps — gratis' },
  sourcesHeading: 'Fuentes',
  sourcesNote: 'Las referencias se dan en su idioma original.',
  freeFullText: 'Texto completo gratuito',
};
