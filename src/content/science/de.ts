/**
 * Die Science-Seite auf Deutsch (/de/science/training-to-failure). Übersetzt
 * aus dem Englischen (./en.ts ist maßgeblich): dieselben Aussagen, Zahlen,
 * Studien und Einschränkungen, nicht mehr und nicht weniger; das Zitat des
 * ACSM bleibt englisch, gefolgt von einer als solche gekennzeichneten
 * Übersetzung. Du-Form, Glossar qualireps-v2/i18n/de/glossary.md (§ 15 geht
 * vor).
 */
import type { ScienceContent } from './types';

export const de: ScienceContent = {
  title: 'Musst du bis zum Muskelversagen trainieren? Was die Forschung sagt · QualiReps',
  headline: 'Musst du bis zum Muskelversagen trainieren? Was die Forschung sagt',
  description:
    'Für Kraft wirkt es genauso gut, etwa zwei Wiederholungen vor dem Muskelversagen aufzuhören, wie bis zum Versagen zu gehen – bei schnellerer Erholung. Was Metaanalysen und das ACSM sagen.',
  eyebrow: 'Wissenschaft',
  published: 'Veröffentlicht im {date}',
  publishedDate: 'November 2026',
  intro: [
    '<strong>Kurze Antwort: für Kraft nein.</strong> Wenn du etwa zwei Wiederholungen vor dem Muskelversagen aufhörst, baust du ungefähr genauso viel Kraft auf, wie wenn du bis zum Ende gehst, und du erholst dich schneller. Für Muskelmasse zählt es mehr, nah ans Versagen zu kommen – nah, nicht unbedingt ganz.',
    'Training bis zum Muskelversagen heißt: einen Satz so lange fortsetzen, bis keine weitere Wiederholung in sauberer Technik mehr gelingt. Submaximales Training heißt: vorher aufhören, mit Wiederholungen in Reserve (RIR, vom englischen <em lang="en">reps in reserve</em>).',
  ],
  sections: [
    {
      heading: 'Was die Übersichtsarbeiten sagen',
      blocks: [
        {
          p: '2026 hat das American College of Sports Medicine (ACSM) ein Positionspapier veröffentlicht, das auf 137 systematischen Übersichtsarbeiten und mehr als 30.000 Teilnehmenden beruht. Sein Fazit zu dieser Frage ist eindeutig: „<span lang="en">Completing sets to fatigue (momentary muscular failure) does not enhance gains in strength, hypertrophy, and power.</span>“ (Übersetzung: „Sätze bis zur Ermüdung (dem momentanen Muskelversagen) auszuführen, verbessert die Zuwächse an Kraft, Hypertrophie und Schnellkraft nicht.“) Es zählt auch Übungen mit dem eigenen Körpergewicht und mit Widerstandsbändern zum Krafttraining und hält fest, dass die Datenlage nicht genau genug ist, um eine exakte Zahl von Wiederholungen in Reserve festzulegen ([[ACSM 2026]]).',
        },
        {
          p: 'Eine Metaanalyse von 2022 mit 15 Studien fand keinen signifikanten Unterschied zwischen Training bis zum Versagen und Training ohne Versagen, weder für Kraft noch für Muskelmasse. Wenn die gesamte Trainingsmenge nicht angeglichen war, lag das Aufhören vor dem Versagen bei der Kraft leicht vorn. Bei Trainierten fand die Analyse einen Vorteil des Versagens für die Muskelmasse ([[Grgic et al. 2022]]).',
        },
        {
          p: 'Eine ältere Metaanalyse von acht Studien fand – in der durch ihr Erratum korrigierten Fassung – ebenfalls ähnliche Kraftzuwächse mit und ohne Versagen ([[Davies et al. 2016]]).',
        },
        {
          p: 'Eine Analyse von 2024 untersuchte, wie nah am Versagen die Sätze beendet wurden, gemessen in Wiederholungen in Reserve. Die Kraftzuwächse blieben über einen weiten Bereich von Wiederholungen in Reserve ähnlich. Das Muskelwachstum nahm zu, je näher am Versagen die Sätze endeten ([[Robinson et al. 2024]]).',
        },
        {
          p: 'Eine Metaanalyse von 2023 zur Muskelmasse fand insgesamt nur einen geringfügigen Vorteil für das Versagen und keinen Beleg dafür, dass Training bis zum momentanen Versagen besser ist, als vorher aufzuhören ([[Refalo et al. 2023]]).',
        },
      ],
    },
    {
      heading: 'Ermüdung und Erholung',
      blocks: [
        {
          p: 'Versagen hat einen Preis, den Ergebnistabellen nicht zeigen: die Erholung. In einer Studie von 2017 mit Krafttrainierten verzögerten Sätze bis zum Versagen die Erholung um bis zu 24 bis 48 Stunden im Vergleich zum früheren Aufhören, selbst bei gleicher Gesamtarbeit ([[Morán-Navarro et al. 2017]]). In einer Studie von 2016 verringerten drei Sätze mit acht Wiederholungen bis zum Versagen die Sprunghöhe noch 48 Stunden später, während nach drei Sätzen mit vier Wiederholungen und demselben Gewicht die Erholung innerhalb von sechs Stunden abgeschlossen war ([[González-Badillo et al. 2016]]).',
        },
        { p: 'Schnellere Erholung zählt, wenn du eine Bewegung oft üben willst.' },
      ],
    },
    {
      heading: 'Deine Wiederholungen in Reserve einschätzen',
      blocks: [
        {
          p: 'Vor dem Versagen aufzuhören funktioniert nur, wenn du einschätzen kannst, wie viele Wiederholungen du noch hast. Das gelingt den meisten recht gut, mit einer Verzerrung: Im Schnitt unterschätzt man die verbleibenden Wiederholungen um etwa eine ([[Halperin et al. 2022]]). Die Schätzungen sind nah am Versagen und bei kürzeren Sätzen genauer, weit vom Versagen entfernt und bei langen Sätzen ungenauer ([[Halperin et al. 2022]]; [[Zourdos et al. 2021]]). Die Skala der Wiederholungen in Reserve wurde als praktisches Mittel eingeführt, um die tägliche Trainingsbelastung zu steuern ([[Zourdos et al. 2016]]).',
        },
        {
          p: 'Zwei praktische Folgen: Halte einen Spielraum von etwa zwei Wiederholungen, statt genau eine anzupeilen, und überprüfe dein Max von Zeit zu Zeit, denn deine Schätzung verschiebt sich mit der Zeit.',
        },
      ],
    },
    {
      heading: 'Was die Forschung nicht sagt',
      blocks: [
        {
          ul: [
            'Sie zeigt nicht, dass früheres Aufhören Verletzungen verhindert. Keine dieser Studien hat das gemessen.',
            'Sie zeigt nicht, dass früheres Aufhören mehr Muskeln aufbaut als Training bis zum Versagen. Für die Muskelmasse scheint es zu helfen, näher ans Versagen zu gehen.',
            'Die meisten dieser Studien untersuchten junge Erwachsene beim Training mit Gewichten. Das ACSM zählt Training mit dem eigenen Körpergewicht zum Krafttraining, aber nur wenige Studien testen Übungen mit dem eigenen Körpergewicht direkt.',
          ],
        },
      ],
    },
    {
      heading: 'Wie QualiReps das umsetzt',
      cta: true,
      blocks: [
        {
          p: 'QualiReps ist ein Trainingstagebuch fürs Krafttraining, das auf submaximalem Training aufbaut: Jeder Satz endet vor dem Muskelversagen, mit Wiederholungen in Reserve – und du kannst dein Max messen, ohne bis zum Versagen zu gehen.',
        },
        {
          ul: [
            'Jeder Satz wird nach deinem Max bemessen und bleibt mindestens zwei Wiederholungen darunter.',
            'Nach jedem Satz trägst du ein, wie viele Wiederholungen noch gegangen wären: 0, 1, 2 oder 3+. Je härter der Satz war, desto länger die Pause: 2, 3 oder 5 Minuten, und 15 ohne Reserve.',
            'Um dein Max zu aktualisieren, ohne bis zum Versagen zu gehen, endet ein Kontrollsatz mit zwei Wiederholungen in Reserve und eine Haltekontrolle beim ersten Anzeichen, dass deine Position nachgibt. Beide kommen ohne Maximalversuch aus.',
            'Nach einem Max-Test oder einem Satz ohne Reserve hat diese Übung mindestens 15 Minuten Pause; wenn du dich noch nicht erholt fühlst, warte länger. Deine anderen Übungen sind nicht betroffen.',
            'Wenn Muskelmasse dein Hauptziel ist, peile das obere Ende jedes Bereichs an: Es bringt die Sätze näher an dein Max, weiterhin mit Spielraum.',
          ],
        },
        { p: 'Für Kraft zeigt die Forschung Fortschritte schon ab wenigen Sätzen pro Woche, solange du regelmäßig trainierst ([[ACSM 2026]]); QualiReps schlägt mindestens 2 Sätze pro Tag vor, möglichst jeden Tag, damit daraus eine Gewohnheit wird.' },
        {
          p: 'QualiReps wendet diese Ergebnisse an. Weder das ACSM noch die zitierten Autorinnen und Autoren stehen hinter QualiReps.',
        },
      ],
    },
  ],
  cta: { howItWorks: 'So funktioniert’s →', install: 'QualiReps installieren – kostenlos' },
  sourcesHeading: 'Quellen',
  sourcesNote: 'Die Literaturangaben stehen in ihrer Originalsprache.',
  freeFullText: 'Kostenloser Volltext',
};
