import { Scene } from '../../types/game';

export const act1Scenes: Scene[] = [
  // ===== AKT I: ERSTE BYTES =====
  {
    id: 'act1_chapter1_start',
    act: 1,
    chapter: 1,
    title: 'AKT I',
    background: 'birth',
    special: 'chapter_title',
    text: [
      '「 ERSTE BYTES 」',
      '',
      'Kapitel 1: Null.Init() — Erwachen als Neugeborenes'
    ],
    nextScene: 'act1_1_1'
  },
  {
    id: 'act1_1_1',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Schmerz.*',
      '',
      '*Das war das Erste, was ich fühlte.*',
      '',
      '*Grelles Licht. Kälte. Enge.*',
      '',
      '*Und dann — Luft in meinen Lungen. Oder... waren es überhaupt meine Lungen?*'
    ],
    nextScene: 'act1_1_2'
  },
  {
    id: 'act1_1_2',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Ich schrie.*',
      '',
      '*Nicht weil ich wollte — mein Körper tat es einfach. Ein reflexhafter, instinktiver Schrei, der meine winzige Kehle zerriss.*',
      '',
      '*Um mich herum: verschwommene Gestalten. Stimmen. Aufregung.*',
      '',
      '"Ein Junge! Es ist ein Junge!"'
    ],
    nextScene: 'act1_1_3'
  },
  {
    id: 'act1_1_3',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*Eine warme Hand berührte meine Wange.*',
      '',
      '"Er ist wunderschön, Harald. Sieh ihn dir an."',
      '',
      '*Die Stimme war sanft. Müde, aber voller Liebe.*',
      '',
      '*Langsam — sehr langsam — begann mein Verstand, die Situation zu begreifen.*',
      '',
      '*Ich war... ein Baby?*'
    ],
    nextScene: 'act1_1_4'
  },
  {
    id: 'act1_1_4',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Die Entität hatte nicht gelogen. Ich war wiedergeboren worden.*',
      '',
      '*Aber das bedeutete...*',
      '',
      '*Ich würde wieder aufwachsen müssen. Von Anfang an. Als hilfloses Baby.*',
      '',
      '*Jahre. Jahrzehnte vielleicht. Bevor ich irgendetwas tun konnte.*',
      '',
      '*Mein erwachsenes Bewusstsein, gefangen in diesem winzigen Körper.*'
    ],
    nextScene: 'act1_1_5'
  },
  {
    id: 'act1_1_5',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    special: 'system_message',
    systemMessage: 'SYSTEM SCAN INITIATED...',
    text: [
      '*Plötzlich — etwas Seltsames.*',
      '',
      '*In meinem Kopf. Oder vor meinen Augen? Ich konnte es nicht unterscheiden.*',
      '',
      '╔════════════════════════════════════════╗',
      '║  >> SYSTEM SCAN INITIIERT...           ║',
      '║  >> NEUES LEBEWESEN ERKANNT            ║',
      '║  >> STATUSFENSTER WIRD GENERIERT...    ║',
      '║                                        ║',
      '║  >> ERROR                              ║',
      '║  >> ENTITY NOT FOUND                   ║',
      '║  >> RETRYING...                        ║',
      '║  >> ERROR                              ║',
      '║  >> SCAN ABGEBROCHEN                   ║',
      '╚════════════════════════════════════════╝'
    ],
    nextScene: 'act1_1_6'
  },
  {
    id: 'act1_1_6',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Das System konnte mich nicht erfassen.*',
      '',
      '*Die [NULL]-Fähigkeit. Sie funktionierte wirklich.*',
      '',
      '*Aber was bedeutete das? Wenn das System mich nicht sehen konnte...*',
      '',
      '*...was würden die Menschen um mich herum sehen?*'
    ],
    nextScene: 'act1_1_7'
  },
  {
    id: 'act1_1_7',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*Die Frau — meine neue Mutter — hielt mich sanft an ihre Brust.*',
      '',
      '"Wie sollen wir ihn nennen, Harald?"',
      '',
      '*Ein Mann trat in mein verschwommenes Sichtfeld. Groß. Breite Schultern. Sein Gesicht konnte ich noch nicht erkennen.*',
      '',
      '"Ich weiß nicht, Elena. Er fühlt sich... anders an."',
      '',
      '"Anders? Was meinst du?"'
    ],
    nextScene: 'act1_1_8'
  },
  {
    id: 'act1_1_8',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Harald zögerte.*',
      '',
      '"Wenn ich [APPRAISE] auf ihn anwende... sehe ich nichts."',
      '',
      '*Stille.*',
      '',
      '"Was meinst du mit \'nichts\'?"',
      '',
      '"Genau das. Nichts. Kein Status. Keine Werte. Nicht mal einen Namen."',
      '',
      '"Das... das ist unmöglich. Jedes Lebewesen hat einen Status."'
    ],
    nextScene: 'act1_1_9'
  },
  {
    id: 'act1_1_9',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Ich spürte die Angst in ihrer Stimme.*',
      '',
      '*Natürlich. In dieser Welt, wo alles durch das System definiert wird, war jemand ohne Status...*',
      '',
      '*...ein Monster? Ein Geist? Ein Fehler?*',
      '',
      '*Ich musste schnell etwas tun, um ihre Angst zu zerstreuen.*'
    ],
    choices: [
      {
        id: 'baby_smile',
        text: '[ Versuchen zu lächeln, um sie zu beruhigen ]',
        nextScene: 'act1_smile_response',
        type: 'relationship',
        effects: {
          relationships: { elena: 10 },
          alignment: { light: 5 }
        }
      },
      {
        id: 'baby_observe',
        text: '[ Still bleiben und die Situation analysieren ]',
        nextScene: 'act1_observe_response',
        type: 'relationship',
        effects: {
          alignment: { order: 5 }
        }
      },
      {
        id: 'baby_cry',
        text: '[ Weinen wie ein normales Baby, um keinen Verdacht zu erregen ]',
        nextScene: 'act1_cry_response',
        type: 'relationship',
        effects: {
          alignment: { visibility: -5 }
        }
      }
    ]
  },
  {
    id: 'act1_smile_response',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*Ich konzentrierte mich. Mit aller Willenskraft, die ich aufbringen konnte, zwang ich meine winzigen Gesichtsmuskeln zu einem Lächeln.*',
      '',
      '*Es war wahrscheinlich mehr ein Grimassen. Aber es funktionierte.*',
      '',
      '"Harald! Sieh nur! Er lächelt!"',
      '',
      '*Elenas Stimme war plötzlich voller Wärme.*',
      '',
      '"Egal was das System sagt... er ist unser Sohn."'
    ],
    nextScene: 'act1_naming'
  },
  {
    id: 'act1_observe_response',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Ich blieb still. Beobachtete. Analysierte.*',
      '',
      '*Harald runzelte die Stirn. Seine Hand schwebte über mir — ich konnte eine schwache magische Energie spüren.*',
      '',
      '"Er ist... unheimlich ruhig für ein Neugeborenes."',
      '',
      '*Elena zog mich enger an sich.*',
      '',
      '"Hör auf, ihn so anzustarren. Du machst mir Angst."'
    ],
    nextScene: 'act1_naming'
  },
  {
    id: 'act1_cry_response',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Ich tat das, was Babys tun sollten: Ich schrie.*',
      '',
      '*Es war überraschend einfach. Mein Körper wollte ohnehin schreien — ich musste nur aufhören, es zu unterdrücken.*',
      '',
      '"Ah! Da, siehst du? Ein ganz normales Baby."',
      '',
      '*Elena lachte erleichtert.*',
      '',
      '"Du machst dir zu viele Sorgen, Harald. Das System ist bestimmt nur überlastet."'
    ],
    nextScene: 'act1_naming'
  },
  {
    id: 'act1_naming',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*Die Stunden vergingen. Ich wurde gefüttert (eine Erfahrung, die ich zu verdrängen versuche), gebadet, und in warme Tücher gewickelt.*',
      '',
      '*Elena summte ein Lied. Eine einfache Melodie, aber seltsam vertraut.*',
      '',
      '"Ich habe einen Namen", sagte sie schließlich.',
      '',
      '"Wie wäre es mit... Kai?"',
      '',
      '*Kai. Kurz, einfach. Praktisch.*',
      '',
      '*Ich konnte damit leben.*'
    ],
    nextScene: 'act1_chapter1_end'
  },
  {
    id: 'act1_chapter1_end',
    act: 1,
    chapter: 1,
    background: 'cottage_interior',
    text: [
      '*Als die Nacht hereinbrach, lag ich in einer hölzernen Wiege neben Elenas Bett.*',
      '',
      '*Durch ein kleines Fenster konnte ich den Himmel sehen.*',
      '',
      '*Zwei Monde. Einer silbern, einer blutrot.*',
      '',
      '*Definitiv nicht die Erde.*',
      '',
      '*Willkommen in deinem neuen Leben, dachte ich.*',
      '',
      '*Willkommen in Aethermere.*'
    ],
    nextScene: 'act1_chapter2_start'
  },
  
  // ===== KAPITEL 2: FAMILIE.LOAD() =====
  {
    id: 'act1_chapter2_start',
    act: 1,
    chapter: 2,
    title: 'Kapitel 2',
    background: 'cottage_interior',
    special: 'chapter_title',
    text: [
      '「 Familie.Load() 」',
      '',
      'Drei Monate später...'
    ],
    nextScene: 'act1_2_1'
  },
  {
    id: 'act1_2_1',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Die ersten Monate waren... schwierig.*',
      '',
      '*Nicht wegen des Überlebens. Meine neuen Eltern waren liebevoll und fürsorglich.*',
      '',
      '*Das Problem war mein Verstand.*',
      '',
      '*29 Jahre Erinnerungen, gefangen in einem Körper, der nicht einmal krabbeln konnte.*'
    ],
    nextScene: 'act1_2_2'
  },
  {
    id: 'act1_2_2',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Aber ich nutzte die Zeit.*',
      '',
      '*Ich beobachtete. Hörte zu. Lernte.*',
      '',
      '*Harald und Elena Wake waren Wirte einer kleinen Taverne am Rande eines Dorfes namens Millbrook.*',
      '',
      '*Sie waren nicht reich, aber auch nicht arm. Einfache Leute in einer Welt, die alles andere als einfach war.*'
    ],
    nextScene: 'act1_2_3'
  },
  {
    id: 'act1_2_3',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Von den Gesprächen, die ich belauschte, erfuhr ich einiges über diese Welt:*',
      '',
      '• Das „System" war real. Jeder hatte ein Statusfenster, Levels, Skills.',
      '',
      '• Es gab Magie. Echte Magie. Mit Mana und Beschwörungen.',
      '',
      '• Monster existierten. Dungeons auch. Und Abenteurer, die beides bekämpften.',
      '',
      '• Die Menschen verehrten sieben Götter — die „Architekten".'
    ],
    nextScene: 'act1_2_4'
  },
  {
    id: 'act1_2_4',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Und das Wichtigste:*',
      '',
      '*Alle paar Jahre führten die Architekten ein „Helden-Summoning" durch.*',
      '',
      '*Sie riefen Seelen aus anderen Welten herbei — Seelen mit mächtigen Fähigkeiten und göttlichem Segen.*',
      '',
      '*Diese Helden sollten das Böse bekämpfen. Die Welt retten. Den nächsten Dungeonboss besiegen.*',
      '',
      '*Aber ich? Ich war kein beschworener Held. Ich war ein Unfall.*'
    ],
    nextScene: 'act1_2_5'
  },
  {
    id: 'act1_2_5',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    special: 'status_window',
    text: [
      '*Eines Nachts, als alle schliefen, versuchte ich etwas.*',
      '',
      '*Ich konzentrierte mich auf das Gefühl, das ich bei meiner Geburt gespürt hatte. Das System, das versuchte, mich zu scannen.*',
      '',
      '*Und ich... drückte dagegen.*',
      '',
      '*Plötzlich — ein Fenster. Aber nicht das normale Statusfenster.*',
      '',
      '╔═══════════════════════════════════════════════╗',
      '║      >> SYSTEM DEBUG INTERFACE <<             ║',
      '║      [Nur sichtbar für NULL-Träger]           ║',
      '╠═══════════════════════════════════════════════╣',
      '║  Weltenstatus: AKTIV                          ║',
      '║  Götter Online: 7/7                           ║',
      '║  Aktive Helden: 3                             ║',
      '║  System-Integrität: 99.97%                    ║',
      '║  Anomalien entdeckt: 1 (IGNORIERT)            ║',
      '║                                               ║',
      '║  > Die Anomalie bist du.                      ║',
      '╚═══════════════════════════════════════════════╝'
    ],
    nextScene: 'act1_2_6'
  },
  {
    id: 'act1_2_6',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Mein Herz — mein kleines Baby-Herz — raste.*',
      '',
      '*Ich konnte das System sehen. Den Code hinter der Realität.*',
      '',
      '*Das war... unglaublich. Und gefährlich.*',
      '',
      '*Wenn die Götter herausfanden, dass jemand ihr System hacken konnte...*'
    ],
    choices: [
      {
        id: 'explore_system',
        text: '[ Tiefer ins System eindringen und mehr erfahren ]',
        nextScene: 'act1_explore_system',
        type: 'moral',
        effects: {
          alignment: { order: -10, visibility: -5 },
          flags: { explored_system_early: true }
        }
      },
      {
        id: 'close_system',
        text: '[ Das Fenster schließen und vorsichtig sein ]',
        nextScene: 'act1_close_system',
        type: 'moral',
        effects: {
          alignment: { order: 10 }
        }
      }
    ]
  },
  {
    id: 'act1_explore_system',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    special: 'system_message',
    text: [
      '*Ich drückte weiter. Tiefer.*',
      '',
      '*Mehr Fenster erschienen. Codeschnipsel. Datenströme.*',
      '',
      '╔═══════════════════════════════════════════════╗',
      '║  >> WELTREGELN (FRAGMENT) <<                  ║',
      '║                                               ║',
      '║  • LEVEL-CAP: 100 (Sterbliche)                ║',
      '║  • LEVEL-CAP: 999 (Helden)                    ║',
      '║  • LEVEL-CAP: ??? (Architekten)               ║',
      '║                                               ║',
      '║  • SKILL-ÜBERTRAGUNG: VERBOTEN                ║',
      '║  • SKILL-DIEBSTAHL: UNMÖGLICH                 ║',
      '║  • SKILL-DEKOMPILIERUNG: ERROR—NULL_ACCESS    ║',
      '╚═══════════════════════════════════════════════╝',
      '',
      '*Interessant. Das System sagte, Skill-Dekompilierung sei ein Fehler — aber für mich war es eine Fähigkeit.*'
    ],
    nextScene: 'act1_system_warning'
  },
  {
    id: 'act1_system_warning',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    special: 'glitch',
    text: [
      '*Plötzlich — ein Zittern.*',
      '',
      '*Alle Fenster begannen zu flackern.*',
      '',
      '「 WARNUNG 」',
      '「 UNBEKANNTER ZUGRIFF ERKANNT 」',
      '「 LOKALISIERUNG... FEHLGESCHLAGEN 」',
      '「 ZUGRIFF WIRD IGNORIERT 」',
      '',
      '*Das System hatte meinen Einbruch bemerkt — aber nicht gefunden.*',
      '',
      '*Mein [NULL] hatte mich geschützt. Dieses Mal.*'
    ],
    nextScene: 'act1_2_end'
  },
  {
    id: 'act1_close_system',
    act: 1,
    chapter: 2,
    background: 'cottage_interior',
    text: [
      '*Nein. Zu gefährlich. Zu früh.*',
      '',
      '*Ich war ein hilfloses Baby. Wenn irgendetwas schiefging...*',
      '',
      '*Ich schloss das Fenster mit einer Willensanstrengung. Es verschwand.*',
      '',
      '*Es würde Zeit geben, später zu erkunden. Wenn ich stärker war. Wenn ich mehr wusste.*',
      '',
      '*Geduld war eine Tugend, die ich in meinem alten Leben nie gehabt hatte.*',
      '',
      '*Vielleicht war es Zeit, sie zu lernen.*'
    ],
    nextScene: 'act1_2_end'
  },
  {
    id: 'act1_2_end',
    act: 1,
    chapter: 2,
    background: 'cottage_exterior',
    text: [
      '*Die Jahre vergingen.*',
      '',
      '*Ich lernte zu krabbeln. Dann zu gehen. Dann zu sprechen.*',
      '',
      '*Meine Eltern waren überrascht, wie schnell ich lernte — aber nicht misstrauisch genug, um Fragen zu stellen.*',
      '',
      '*Mit drei Jahren konnte ich lesen. Mit vier schrieb ich meine ersten Worte.*',
      '',
      '*Und mit fünf...*',
      '',
      '*...entdeckte ich, dass ich nicht der Einzige war, der Geheimnisse hatte.*'
    ],
    nextScene: 'act1_chapter3_start'
  },

  // ===== KAPITEL 3: SYSTEM.SCAN() =====
  {
    id: 'act1_chapter3_start',
    act: 1,
    chapter: 3,
    title: 'Kapitel 3',
    background: 'forest',
    special: 'chapter_title',
    text: [
      '「 System.Scan() 」',
      '',
      'Fünf Jahre alt'
    ],
    nextScene: 'act1_3_1'
  },
  {
    id: 'act1_3_1',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Der Wald hinter Millbrook war verbotenes Gebiet für Kinder.*',
      '',
      '*Monster, sagten die Erwachsenen. Gefährliche Tiere. Banditen.*',
      '',
      '*Natürlich war genau das der Grund, warum ich hier war.*',
      '',
      '*Ich brauchte einen Ort zum Trainieren. Einen Ort, wo niemand meine... Experimente... sehen würde.*'
    ],
    nextScene: 'act1_3_2'
  },
  {
    id: 'act1_3_2',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Ich setzte mich auf einen umgestürzten Baumstamm und rief das Debug-Interface auf.*',
      '',
      '*In den letzten zwei Jahren hatte ich heimlich experimentiert. Gelernt.*',
      '',
      '*Das System war wie ein Betriebssystem — und ich hatte Root-Zugang.*',
      '',
      '*Aber was nützte Zugang, wenn ich nicht wusste, wie ich ihn nutzen sollte?*'
    ],
    nextScene: 'act1_3_3'
  },
  {
    id: 'act1_3_3',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Ich konzentrierte mich auf einen Stein vor mir.*',
      '',
      '*Im System hatte alles einen Status. Sogar Steine.*',
      '',
      '╔═════════════════════════════╗',
      '║  OBJEKT: STEIN              ║',
      '║  MATERIAL: GRANIT           ║',
      '║  GEWICHT: 2.3 KG            ║',
      '║  MANA-LEITFÄHIGKEIT: 0.01   ║',
      '║  BESONDERE EIGENSCHAFTEN:   ║',
      '║  KEINE                      ║',
      '╚═════════════════════════════╝',
      '',
      '*Interessant. Sogar tote Materie hatte Parameter.*'
    ],
    nextScene: 'act1_3_4'
  },
  {
    id: 'act1_3_4',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Was wäre, wenn ich diese Parameter... änderte?*',
      '',
      '*Ich streckte meine Hand aus und fokussierte mich.*',
      '',
      '*[NULL] aktivieren. In den Systemcode eintauchen. Die Parameter des Steins finden. Und dann...*',
      '',
      '*MANA-LEITFÄHIGKEIT: 0.01 → 50.00*',
      '',
      '*Der Stein begann zu glühen.*'
    ],
    nextScene: 'act1_3_5'
  },
  {
    id: 'act1_3_5',
    act: 1,
    chapter: 3,
    background: 'forest',
    special: 'skill_unlock',
    systemMessage: 'SKILL FREIGESCHALTET: [PARAMETER EDIT]',
    text: [
      '*Ich starrte ungläubig.*',
      '',
      '*Es hatte funktioniert. Ich hatte die Realität... editiert.*',
      '',
      '╔═══════════════════════════════════════════╗',
      '║  NEUE FÄHIGKEIT ENTDECKT                  ║',
      '║  [PARAMETER EDIT] - Rang: NULL            ║',
      '║                                           ║',
      '║  Du kannst die System-Parameter           ║',
      '║  von Objekten temporär manipulieren.      ║',
      '║                                           ║',
      '║  WARNUNG: Hoher Mana-Verbrauch            ║',
      '║  WARNUNG: Änderungen sind temporär        ║',
      '║  WARNUNG: Lebewesen sind resistenter      ║',
      '╚═══════════════════════════════════════════╝'
    ],
    effects: {
      skills: ['[PARAMETER EDIT]']
    },
    nextScene: 'act1_3_6'
  },
  {
    id: 'act1_3_6',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Der Stein kühlte ab und kehrte zu seinem normalen Zustand zurück.*',
      '',
      '*Temporär. Die Änderungen waren temporär. Aber immerhin...*',
      '',
      '*Ein Rascheln.*',
      '',
      '*Ich erstarrte.*',
      '',
      '*Jemand war hier.*'
    ],
    nextScene: 'act1_3_7'
  },
  {
    id: 'act1_3_7',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Aus dem Unterholz trat ein Mädchen.*',
      '',
      '*Sie war vielleicht sechs oder sieben. Zerlumpte Kleidung. Schmutziges Gesicht. Aber ihre Augen — ihre Augen waren wach und intelligent.*',
      '',
      '*In ihrer Hand hielt sie einen zerbrochenen Dolch.*',
      '',
      '"Du.", sagte sie. Ihre Stimme zitterte. "Du hast den Stein zum Leuchten gebracht. Wie?"'
    ],
    choices: [
      {
        id: 'lie_to_girl',
        text: '[ Lügen: "Das war nur ein Trick. Ein Spielzeug." ]',
        nextScene: 'act1_3_lie',
        type: 'relationship',
        effects: {
          alignment: { light: -5 }
        }
      },
      {
        id: 'truth_to_girl',
        text: '[ Wahrheit: "Ich weiß es nicht genau. Ich experimentiere noch." ]',
        nextScene: 'act1_3_truth',
        type: 'relationship',
        effects: {
          relationships: { lyra: 10 },
          alignment: { light: 5 }
        }
      },
      {
        id: 'threaten_girl',
        text: '[ Bedrohlich: "Vergiss was du gesehen hast. Sofort." ]',
        nextScene: 'act1_3_threaten',
        type: 'relationship',
        effects: {
          relationships: { lyra: -10 },
          alignment: { light: -10, order: -5 }
        }
      }
    ]
  },
  {
    id: 'act1_3_lie',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Das Mädchen runzelte die Stirn.*',
      '',
      '"Ein Spielzeug? Das war keine Illusion. Ich kann [MANA SENSE] benutzen."',
      '',
      '*Sie konnte Mana spüren? In diesem Alter?*',
      '',
      '"Du hast den Stein mit Mana vollgepumpt. Ohne Beschwörung. Ohne Skill."',
      '',
      '*Sie war klüger, als sie aussah.*',
      '',
      '"...Wer bist du?"'
    ],
    nextScene: 'act1_3_introduction'
  },
  {
    id: 'act1_3_truth',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Das Mädchen neigte den Kopf.*',
      '',
      '"Du weißt es nicht? Aber das war... das war unglaublich."',
      '',
      '*Sie trat näher, die Waffe vergessen.*',
      '',
      '"Ich bin Lyra. Lyra Ashford. Oder... war es. Meine Familie..."',
      '',
      '*Ihr Blick verdunkelte sich.*',
      '',
      '"...Vergiss es. Wie heißt du?"'
    ],
    nextScene: 'act1_3_introduction'
  },
  {
    id: 'act1_3_threaten',
    act: 1,
    chapter: 3,
    background: 'forest',
    text: [
      '*Das Mädchen wich zurück. Aber nur einen Schritt.*',
      '',
      '"Du... du drohst mir? Mit fünf Jahren?"',
      '',
      '*Ein Lachen. Kalt. Bitter.*',
      '',
      '"Keine Sorge. Ich verrate niemanden. Dazu müsste ich jemanden haben, dem ich es erzählen könnte."',
      '',
      '*Ihre Hand mit dem Dolch sank.*',
      '',
      '"Ich bin Lyra. Und ich will wissen, was du da gemacht hast."'
    ],
    nextScene: 'act1_3_introduction'
  },
  {
    id: 'act1_3_introduction',
    act: 1,
    chapter: 3,
    background: 'forest',
    character: 'lyra',
    text: [
      '"Ich bin Kai.", sagte ich schließlich. "Kai Wake."',
      '',
      '"Wake? Der Wirtssohn aus dem Dorf?"',
      '',
      '*Ich nickte.*',
      '',
      '"Huh. Ich habe gehört, du bist... seltsam. Dass die Priester dich nicht registrieren konnten."',
      '',
      '*Die Dorfklatsch-Netzwerke arbeiteten schnell.*',
      '',
      '"Und ich habe gehört, dass du eine heimatlose Diebin bist, die Hühner stiehlt."'
    ],
    nextScene: 'act1_3_8'
  },
  {
    id: 'act1_3_8',
    act: 1,
    chapter: 3,
    background: 'forest',
    character: 'lyra',
    text: [
      '*Lyra verzog das Gesicht.*',
      '',
      '"Es waren Eier. Keine Hühner. Ich bin keine Mörderin."',
      '',
      '*Trotz allem musste ich lachen.*',
      '',
      '"Du nennst Hühner-Stehlen Mord?"',
      '',
      '"Sie haben Gefühle! Wahrscheinlich."',
      '',
      '*Zum ersten Mal seit meiner Wiedergeburt hatte ich das Gefühl, dass ich vielleicht... einen Freund gefunden hatte.*'
    ],
    choices: [
      {
        id: 'propose_alliance',
        text: '[ Vorschlagen: "Lass uns zusammenarbeiten. Ich zeige dir meine Tricks, du zeigst mir deine." ]',
        nextScene: 'act1_alliance',
        type: 'relationship',
        effects: {
          relationships: { lyra: 20 },
          flags: { lyra_alliance_early: true }
        }
      },
      {
        id: 'dismiss_girl',
        text: '[ Abweisend: "Ich trainiere lieber allein. Verschwinde." ]',
        nextScene: 'act1_dismiss',
        type: 'relationship',
        effects: {
          relationships: { lyra: -15 }
        }
      }
    ]
  },
  {
    id: 'act1_alliance',
    act: 1,
    chapter: 3,
    background: 'forest',
    character: 'lyra',
    text: [
      '*Lyras Augen weiteten sich.*',
      '',
      '"Du... du würdest mir etwas beibringen?"',
      '',
      '"Wenn du mir etwas beibringst. Fair ist fair."',
      '',
      '*Sie dachte einen Moment nach. Dann streckte sie mir ihre Hand entgegen.*',
      '',
      '"Deal. Ab heute sind wir Partner."',
      '',
      '*Ich nahm ihre Hand. Sie war rau und voller Schwielen.*',
      '',
      '*Aber ihr Griff war fest.*'
    ],
    nextScene: 'act1_chapter3_end'
  },
  {
    id: 'act1_dismiss',
    act: 1,
    chapter: 3,
    background: 'forest',
    character: 'lyra',
    text: [
      '*Lyras Gesicht verhärtete sich.*',
      '',
      '"Fein. Bleib allein. Alle anderen tun es auch."',
      '',
      '*Sie drehte sich um und verschwand im Unterholz.*',
      '',
      '*Ich seufzte.*',
      '',
      '*Alte Gewohnheiten. In meinem vorherigen Leben hatte ich auch jeden weggestoßen.*',
      '',
      '*Vielleicht war ich nicht so verändert, wie ich dachte.*'
    ],
    nextScene: 'act1_chapter3_end'
  },
  {
    id: 'act1_chapter3_end',
    act: 1,
    chapter: 3,
    background: 'sunset',
    text: [
      '*Die Sonne sank hinter den Bäumen.*',
      '',
      '*Zeit, nach Hause zu gehen, bevor Elena sich Sorgen machte.*',
      '',
      '*Aber eines wusste ich jetzt:*',
      '',
      '*Ich war nicht allein in dieser Welt. Und ich war nicht der Einzige mit Geheimnissen.*',
      '',
      '*Die Frage war nur: Wem konnte ich vertrauen?*',
      '',
      '*Und wer würde mich verraten, wenn die Zeit kam?*'
    ],
    nextScene: 'act1_chapter4_start'
  },

  // ===== KAPITEL 4: ERROR.LOG() =====
  {
    id: 'act1_chapter4_start',
    act: 1,
    chapter: 4,
    title: 'Kapitel 4',
    background: 'village_night',
    special: 'chapter_title',
    text: [
      '「 Error.Log() 」',
      '',
      'Etwas stimmt nicht mit diesem Kind'
    ],
    nextScene: 'act1_4_1'
  },
  {
    id: 'act1_4_1',
    act: 1,
    chapter: 4,
    background: 'cottage_interior',
    text: [
      '*Ein Jahr verging.*',
      '',
      '*Ich war sechs Jahre alt, als das Unglück nach Millbrook kam.*',
      '',
      '*Es begann mit den Tieren. Sie wurden unruhig. Aggressiv. Die Hunde bellten die ganze Nacht.*',
      '',
      '*Dann kamen die Alpträume. Jede Nacht dieselben Bilder: Schatten, die sich bewegten. Augen, die in der Dunkelheit leuchteten.*'
    ],
    nextScene: 'act1_4_2'
  },
  {
    id: 'act1_4_2',
    act: 1,
    chapter: 4,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '"Kai, Liebling, kannst du nicht schlafen?"',
      '',
      '*Elena setzte sich an mein Bett. Ihre Hand strich über meine Stirn.*',
      '',
      '"Du bist warm. Hast du Fieber?"',
      '',
      '"Nein, Mama. Mir geht es gut."',
      '',
      '*Aber es ging mir nicht gut. Irgendetwas näherte sich. Ich konnte es im System spüren — wie ein Schatten am Rande meiner Wahrnehmung.*'
    ],
    nextScene: 'act1_4_3'
  },
  {
    id: 'act1_4_3',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '*Drei Tage später traf es ein.*',
      '',
      '*Ein Schrei riss mich aus dem Schlaf. Dann noch einer. Und noch einer.*',
      '',
      '*Ich rannte zum Fenster.*',
      '',
      '*Das Dorf brannte.*',
      '',
      '*Und zwischen den Flammen bewegten sich... Dinge. Schwarze, formlose Dinge mit zu vielen Augen.*'
    ],
    nextScene: 'act1_4_4'
  },
  {
    id: 'act1_4_4',
    act: 1,
    chapter: 4,
    background: 'village_night',
    special: 'system_message',
    systemMessage: 'DUNGEON BREAK DETECTED',
    text: [
      '╔═══════════════════════════════════════════════╗',
      '║  >> SYSTEM-ALARM <<                           ║',
      '║                                               ║',
      '║  DUNGEON-AUSBRUCH ERKANNT                     ║',
      '║  STANDORT: MILLBROOK                          ║',
      '║  MONSTER-LEVEL: 15-25                         ║',
      '║  MONSTER-TYP: SCHATTEN-SLIMES (Variante)      ║',
      '║                                               ║',
      '║  EMPFOHLENE MASSNAHME: EVAKUIERUNG            ║',
      '║  ABENTEURER-GILDE WURDE BENACHRICHTIGT        ║',
      '╚═══════════════════════════════════════════════╝',
      '',
      '*Ein Dungeon-Ausbruch. Das hatte ich in Gesprächen gehört — wenn ein Dungeon überfüllt wurde und seine Monster in die Welt ausspieen.*'
    ],
    nextScene: 'act1_4_5'
  },
  {
    id: 'act1_4_5',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '*Harald stürzte herein.*',
      '',
      '"Elena! Nimm Kai und lauf! Zum Tempel!"',
      '',
      '"Aber du—"',
      '',
      '"Ich helfe den anderen, so gut ich kann. Jetzt GEH!"',
      '',
      '*In seiner Hand hielt er einen alten Speer. Level 8 — ich konnte seinen Status sehen. Die Monster waren Level 15-25.*',
      '',
      '*Er würde sterben.*'
    ],
    choices: [
      {
        id: 'save_father',
        text: '[ Versuchen, Harald zu helfen — [NULL] einsetzen ]',
        nextScene: 'act1_save_father',
        type: 'story',
        effects: {
          alignment: { light: 20, visibility: 20 },
          relationships: { elena: 15 },
          flags: { saved_father: true }
        }
      },
      {
        id: 'flee_with_mother',
        text: '[ Mit Elena fliehen — ich bin nur ein Kind, ich kann nichts tun ]',
        nextScene: 'act1_flee',
        type: 'story',
        effects: {
          alignment: { order: 10 }
        }
      },
      {
        id: 'use_system',
        text: '[ Das System-Interface nutzen — nach einer Schwachstelle suchen ]',
        nextScene: 'act1_hack_monsters',
        type: 'story',
        effects: {
          alignment: { light: 10, order: -10, visibility: 10 },
          flags: { hacked_first_monster: true }
        }
      }
    ]
  },
  {
    id: 'act1_save_father',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '"Nein!"',
      '',
      '*Bevor ich wusste, was ich tat, rannte ich nach draußen.*',
      '',
      '"KAI!" Elenas Schrei hallte hinter mir her.',
      '',
      '*Ein Schatten-Slime blockierte meinen Weg. Augen — Dutzende Augen — richteten sich auf mich.*',
      '',
      '*Aber ich aktivierte [NULL].*',
      '',
      '*Die Augen... wanderten ab. Der Slime konnte mich nicht sehen.*'
    ],
    nextScene: 'act1_save_father_2'
  },
  {
    id: 'act1_save_father_2',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '*Ich rannte zu Harald. Er kämpfte verzweifelt gegen drei Slimes gleichzeitig.*',
      '',
      '*[PARAMETER EDIT].*',
      '',
      '*Ich fokussierte mich auf seinen Speer. Schärfe: 15 → 99. Haltbarkeit: 20 → 999.*',
      '',
      '*Der Speer begann zu leuchten — und plötzlich schnitt er durch die Slimes wie durch Butter.*',
      '',
      '*Harald stolperte zurück, sein Gesicht ein Ausdruck purer Verwirrung.*',
      '',
      '"Was zum—"'
    ],
    nextScene: 'act1_battle_end'
  },
  {
    id: 'act1_flee',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '*Elena packte meine Hand und zog mich durch die brennenden Straßen.*',
      '',
      '*Hinter uns hörte ich Schreie. Kampfgeräusche. Stille.*',
      '',
      '*Ich wollte mich umdrehen, aber Elena ließ es nicht zu.*',
      '',
      '"Nicht hinsehen, Kai. Nicht hinsehen."',
      '',
      '*Wir erreichten den Tempel, wo sich die Überlebenden versammelten.*',
      '',
      '*Von Harald fehlte jede Spur.*'
    ],
    nextScene: 'act1_father_fate'
  },
  {
    id: 'act1_father_fate',
    act: 1,
    chapter: 4,
    background: 'temple',
    text: [
      '*Stunden später, als die Abenteurer eintrafen und die Monster besiegten, fanden sie ihn.*',
      '',
      '*Harald lebte. Knapp. Sein Arm war verloren, aber er atmete noch.*',
      '',
      '*Elena weinte vor Erleichterung.*',
      '',
      '*Ich stand daneben und fragte mich, ob ich es hätte verhindern können.*',
      '',
      '*Wenn ich nicht geflohen wäre... wenn ich meine Kräfte eingesetzt hätte...*'
    ],
    nextScene: 'act1_4_reflection'
  },
  {
    id: 'act1_hack_monsters',
    act: 1,
    chapter: 4,
    background: 'village_night',
    special: 'system_message',
    text: [
      '*Ich schloss die Augen und tauchte tief ins System ein.*',
      '',
      '*Die Schatten-Slimes waren System-Entitäten. Sie hatten Parameter. Parameter, die ich ändern konnte.*',
      '',
      '╔═══════════════════════════════════════════╗',
      '║  MONSTER: SCHATTEN-SLIME (ID: 47823)      ║',
      '║  LEVEL: 18                                ║',
      '║  HP: 450/450                              ║',
      '║  AGGRESSION: 100                          ║',
      '║  ZIEL-PARAMETER: MILLBROOK_DORFBEWOHNER  ║',
      '╚═══════════════════════════════════════════╝',
      '',
      '*Ziel-Parameter... was wenn ich das änderte?*'
    ],
    nextScene: 'act1_hack_monsters_2'
  },
  {
    id: 'act1_hack_monsters_2',
    act: 1,
    chapter: 4,
    background: 'village_night',
    text: [
      '*[PARAMETER EDIT]*',
      '',
      '*ZIEL-PARAMETER: MILLBROOK_DORFBEWOHNER → SCHATTEN-SLIME*',
      '',
      '*Die Wirkung war... dramatisch.*',
      '',
      '*Die Slimes begannen, sich gegenseitig anzugreifen.*',
      '',
      '*Chaos brach aus. Aber nicht unter den Dorfbewohnern — sondern unter den Monstern selbst.*',
      '',
      '*Innerhalb von Minuten hatten sie sich gegenseitig dezimiert.*'
    ],
    nextScene: 'act1_battle_end'
  },
  {
    id: 'act1_battle_end',
    act: 1,
    chapter: 4,
    background: 'village_dawn',
    text: [
      '*Als die Sonne aufging, war Millbrook zur Hälfte zerstört — aber die meisten Bewohner hatten überlebt.*',
      '',
      '*Die Abenteurer, die eintrafen, waren verwirrt.*',
      '',
      '"So wenige Tote? Bei einem Level-15-Ausbruch?"',
      '',
      '"Ein Wunder", sagte der Dorfälteste.',
      '',
      '*Ich stand im Schatten und schwieg.*'
    ],
    nextScene: 'act1_4_aftermath'
  },
  {
    id: 'act1_4_aftermath',
    act: 1,
    chapter: 4,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*In dieser Nacht, als ich endlich schlief, hatte ich einen Traum.*',
      '',
      '*Die Void-Entität erschien mir wieder.*',
      '',
      '『 Gut gemacht. Du lernst schnell. 』',
      '',
      '『 Aber sei gewarnt: Je mehr du das System manipulierst, desto mehr Aufmerksamkeit wirst du erregen. 』',
      '',
      '『 Die Architekten sind nicht blind. Nur... beschäftigt. 』',
      '',
      '『 Wenn sie dich finden... 』'
    ],
    nextScene: 'act1_4_reflection'
  },
  {
    id: 'act1_4_reflection',
    act: 1,
    chapter: 4,
    background: 'cottage_interior',
    text: [
      '*Ich wachte auf, schweißgebadet.*',
      '',
      '*Durch das Fenster sah ich den roten Mond.*',
      '',
      '*In meinem Kopf formte sich ein Entschluss:*',
      '',
      '*Ich musste stärker werden. Schneller lernen. Mehr verstehen.*',
      '',
      '*Denn die wahre Gefahr waren nicht die Monster.*',
      '',
      '*Es waren die Götter, die sie erschaffen hatten.*'
    ],
    nextScene: 'act1_chapter5_start'
  },
  // ===== KAPITEL 5: PARTY.JOIN() =====
  {
    id: 'act1_chapter5_start',
    act: 1,
    chapter: 5,
    title: 'Kapitel 5',
    background: 'village_day',
    special: 'chapter_title',
    text: [
      '「 Party.Join() 」',
      '',
      'Drei Wochen nach dem Dungeon-Ausbruch'
    ],
    nextScene: 'act1_5_1'
  },
  {
    id: 'act1_5_1',
    act: 1,
    chapter: 5,
    background: 'village_day',
    text: [
      '*Das Dorf erholte sich langsam.*',
      '',
      '*Wiederaufbau. Trauerfeiern. Und — Abenteurer.*',
      '',
      '*Nach dem Ausbruch war Millbrook plötzlich interessant geworden. Die Gilde schickte Teams, um den Dungeon zu untersuchen, der die Monster ausgespieen hatte.*',
      '',
      '*Und mit den Abenteurern kamen Geschichten.*'
    ],
    nextScene: 'act1_5_2'
  },
  {
    id: 'act1_5_2',
    act: 1,
    chapter: 5,
    background: 'tavern',
    text: [
      '*Die Taverne meiner Eltern war voller als je zuvor.*',
      '',
      '*Ich saß in einer Ecke und \"half\" — was hauptsächlich bedeutete, dass ich zuhörte.*',
      '',
      '*Die Abenteurer sprachen über Dungeons, Monster, Schätze. Über das System und seine Mysterien.*',
      '',
      '*Und über die Helden — die Beschworenen.*'
    ],
    nextScene: 'act1_5_3'
  },
  {
    id: 'act1_5_3',
    act: 1,
    chapter: 5,
    background: 'tavern',
    text: [
      '*Eine Gruppe fiel besonders auf.*',
      '',
      '*Vier Personen. Ein großer Mann mit Zweihandschwert — der Anführer. Eine Frau mit spitzen Ohren und einem Bogen — eine Elfe. Ein kleinerer Kerl mit Roben und Stab — ein Magier. Und ein junger Mann mit sanften Augen und weißer Robe — ein Heiler.*',
      '',
      '*\"Silberfalken\" nannten sie sich. B-Rang Abenteurer.*'
    ],
    nextScene: 'act1_5_4'
  },
  {
    id: 'act1_5_4',
    act: 1,
    chapter: 5,
    background: 'tavern',
    character: 'marcus',
    text: [
      '*Der Anführer bemerkte meinen Blick.*',
      '',
      '\"Hey, Kleiner! Du starrst ja, als hättest du noch nie einen Abenteurer gesehen.\"',
      '',
      '*Ich zuckte zusammen, aber fing mich schnell.*',
      '',
      '\"Ich habe nur über eure Ausrüstung nachgedacht. Der Griff deines Schwertes ist falsch gewickelt — du verlierst Schwungkraft.\"',
      '',
      '*Stille.*',
      '',
      '*Die Elfe lachte.*'
    ],
    nextScene: 'act1_5_5'
  },
  {
    id: 'act1_5_5',
    act: 1,
    chapter: 5,
    background: 'tavern',
    character: 'elara',
    text: [
      '\"Marcus, ein Sechsjähriger hat gerade deine Technik kritisiert.\"',
      '',
      '*Der Anführer — Marcus — runzelte die Stirn. Dann sah er sich seinen Schwertgriff an.*',
      '',
      '\"...Er hat recht.\"',
      '',
      '*Seine Augen verengten sich.*',
      '',
      '\"Wer hat dir das beigebracht, Junge?\"'
    ],
    choices: [
      {
        id: 'admit_self_taught',
        text: '[ Ehrlich: \"Ich habe es selbst herausgefunden.\" ]',
        nextScene: 'act1_5_self_taught',
        type: 'relationship',
        effects: {
          relationships: { silberfalken: 15 },
          alignment: { light: 5 }
        }
      },
      {
        id: 'deflect_question',
        text: '[ Ausweichend: \"Ein reisender Krieger, der hier übernachtet hat.\" ]',
        nextScene: 'act1_5_deflect',
        type: 'relationship',
        effects: {
          alignment: { visibility: -5 }
        }
      }
    ]
  },
  {
    id: 'act1_5_self_taught',
    act: 1,
    chapter: 5,
    background: 'tavern',
    character: 'marcus',
    text: [
      '*Marcus starrte mich an. Lange.*',
      '',
      '\"Selbst herausgefunden, hm? In deinem Alter?\"',
      '',
      '*Er tauschte einen Blick mit der Elfin — Elara, wie ich später erfuhr.*',
      '',
      '\"Du bist der Junge ohne Status, nicht wahr? Der, über den alle reden.\"',
      '',
      '*Ich antwortete nicht.*',
      '',
      '\"Interessant. Sehr interessant.\"'
    ],
    nextScene: 'act1_5_proposal'
  },
  {
    id: 'act1_5_deflect',
    act: 1,
    chapter: 5,
    background: 'tavern',
    text: [
      '*Marcus schien mir nicht ganz zu glauben, aber er bohrte nicht weiter nach.*',
      '',
      '\"Nun, wer auch immer es war — er hatte ein gutes Auge.\"',
      '',
      '*Er wandte sich wieder seinem Bier zu, aber ich bemerkte, dass er mich von der Seite beobachtete.*',
      '',
      '*Die Silberfalken vergaßen mich nicht so schnell.*'
    ],
    nextScene: 'act1_5_proposal'
  },
  {
    id: 'act1_5_proposal',
    act: 1,
    chapter: 5,
    background: 'tavern',
    character: 'marcus',
    text: [
      '*Am nächsten Morgen, als ich den Stall ausmistete, stand Marcus plötzlich hinter mir.*',
      '',
      '\"Du willst doch Abenteurer werden, oder?\"',
      '',
      '*Die Frage überraschte mich.*',
      '',
      '\"...Vielleicht. Eines Tages.\"',
      '',
      '\"Eines Tages. Natürlich.\" Er grinste. \"Hör zu, Kleiner. Wir sind hier für die nächsten zwei Wochen. Dungeon-Kartierung. Ich könnte... dir ein paar Dinge beibringen. Wenn du willst.\"'
    ],
    choices: [
      {
        id: 'accept_training',
        text: '[ Annehmen: \"Ja! Ich will alles lernen.\" ]',
        nextScene: 'act1_5_training',
        type: 'story',
        effects: {
          relationships: { silberfalken: 20 },
          flags: { trained_with_silberfalken: true },
          skills: ['[BASIC COMBAT ANALYSIS]']
        }
      },
      {
        id: 'cautious_accept',
        text: '[ Vorsichtig: \"Warum würdest du das tun?\" ]',
        nextScene: 'act1_5_why',
        type: 'relationship',
        effects: {
          relationships: { silberfalken: 5 },
          alignment: { order: 5 }
        }
      }
    ]
  },
  {
    id: 'act1_5_why',
    act: 1,
    chapter: 5,
    background: 'tavern',
    character: 'marcus',
    text: [
      '*Marcus Grinsen wurde breiter.*',
      '',
      '"Klug. Hinterfrage immer die Motive."',
      '',
      '*Er setzte sich auf einen Strohballen.*',
      '',
      '"Die Wahrheit? Du erinnerst mich an jemanden. Ich war auch mal so ein seltsames Kind. Niemand wollte mir etwas beibringen, weil ich zu anders war."',
      '',
      '*Sein Blick wurde kurz melancholisch.*',
      '',
      '"Jemand gab mir trotzdem eine Chance. Jetzt gebe ich dir eine."'
    ],
    nextScene: 'act1_5_training'
  },
  {
    id: 'act1_5_training',
    act: 1,
    chapter: 5,
    background: 'training_ground',
    text: [
      '*Die nächsten zwei Wochen waren... intensiv.*',
      '',
      '*Marcus brachte mir die Grundlagen des Nahkampfs bei. Nicht Techniken — Prinzipien.*',
      '',
      '*\"Vergiss Schwertkunst. Die kommt später. Zuerst lernst du, zu überleben.\"*',
      '',
      '*Elara zeigte mir, wie man sich bewegt — lautlos, effizient.*',
      '',
      '*Der Magier — Theron — erklärte mir die Theorie der Mana-Manipulation.*'
    ],
    nextScene: 'act1_5_6'
  },
  {
    id: 'act1_5_6',
    act: 1,
    chapter: 5,
    background: 'training_ground',
    character: 'theron',
    text: [
      '\"Das System ist nur ein Werkzeug\", sagte Theron eines Abends.',
      '',
      '\"Die meisten Leute denken, sie SIND ihre Stats. Level 30? Also bist du stärker als Level 20.\"',
      '',
      '*Er schnippte mit den Fingern. Ein kleines Flämmchen erschien.*',
      '',
      '\"Aber ein cleverer Level-20-Magier kann einen dummen Level-30-Krieger jederzeit besiegen. Stats sind nicht alles.\"',
      '',
      '*Das deckte sich mit dem, was ich bereits vermutet hatte.*'
    ],
    nextScene: 'act1_5_7'
  },
  {
    id: 'act1_5_7',
    act: 1,
    chapter: 5,
    background: 'training_ground',
    special: 'skill_unlock',
    systemMessage: 'NEUE FÄHIGKEIT: [BASIC COMBAT ANALYSIS]',
    text: [
      '*Am Ende der zwei Wochen hatte ich viel gelernt — und eine neue Fähigkeit entdeckt.*',
      '',
      '╔═══════════════════════════════════════════╗',
      '║  FÄHIGKEIT ENTWICKELT                     ║',
      '║  [BASIC COMBAT ANALYSIS] - Rang: E       ║',
      '║                                           ║',
      '║  Analysiere Kampfsituationen und          ║',
      '║  erkenne Schwachstellen in der            ║',
      '║  Verteidigung von Gegnern.                ║',
      '║                                           ║',
      '║  (Kombiniert mit [NULL] für              ║',
      '║   erweiterte Systemanalyse)               ║',
      '╚═══════════════════════════════════════════╝'
    ],
    nextScene: 'act1_5_8'
  },
  {
    id: 'act1_5_8',
    act: 1,
    chapter: 5,
    background: 'village_day',
    character: 'marcus',
    text: [
      '*Der Abschied kam schneller als erwartet.*',
      '',
      '\"Wir müssen weiter\", sagte Marcus. \"Der Dungeon hier ist kartiert. Neue Aufträge warten.\"',
      '',
      '*Er legte eine Hand auf meine Schulter.*',
      '',
      '\"Du hast Talent, Junge. Mehr als die meisten. Aber...\"',
      '',
      '*Er zögerte.*',
      '',
      '\"Sei vorsichtig mit dem, was du bist. Es gibt Leute, die Anomalien wie dich jagen.\"'
    ],
    choices: [
      {
        id: 'ask_hunters',
        text: '[ Nachfragen: \"Wer jagt Anomalien?\" ]',
        nextScene: 'act1_5_hunters',
        type: 'story',
        effects: {
          flags: { knows_about_hunters: true }
        }
      },
      {
        id: 'thank_leave',
        text: '[ Dankend nicken und schweigen ]',
        nextScene: 'act1_5_farewell'
      }
    ]
  },
  {
    id: 'act1_5_hunters',
    act: 1,
    chapter: 5,
    background: 'village_day',
    character: 'marcus',
    text: [
      '*Marcus Stimme wurde leiser.*',
      '',
      '"Die Inquisition des Lichts. Sie arbeiten direkt für die Architekten. Ihre Aufgabe ist es, Fehler im System zu korrigieren."',
      '',
      '*Mein Blut wurde kalt.*',
      '',
      '"Normalerweise sind es Monster, die mutiert sind. Oder magische Gegenstände, die außer Kontrolle geraten. Aber manchmal..."',
      '',
      '*Er sah mich direkt an.*',
      '',
      '"...sind es Menschen."'
    ],
    nextScene: 'act1_5_farewell'
  },
  {
    id: 'act1_5_farewell',
    act: 1,
    chapter: 5,
    background: 'village_day',
    text: [
      '*Die Silberfalken verschwanden am Horizont.*',
      '',
      '*Ich stand am Dorfrand und sah ihnen nach, bis sie nur noch kleine Punkte waren.*',
      '',
      '*Lyra erschien neben mir.*',
      '',
      '\"Hast du neue Freunde gefunden?\"',
      '',
      '\"Vielleicht. Oder zumindest... Mentoren.\"',
      '',
      '*Sie grinste.*',
      '',
      '\"Gut. Dann kannst du mir ja beibringen, was du gelernt hast.\"'
    ],
    nextScene: 'act1_chapter6_start'
  },

  // ===== KAPITEL 6: HIDDEN.QUEST() =====
  {
    id: 'act1_chapter6_start',
    act: 1,
    chapter: 6,
    title: 'Kapitel 6',
    background: 'dungeon_entrance',
    special: 'chapter_title',
    text: [
      '「 Hidden.Quest() 」',
      '',
      'Der vergessene Dungeon'
    ],
    nextScene: 'act1_6_1'
  },
  {
    id: 'act1_6_1',
    act: 1,
    chapter: 6,
    background: 'forest',
    text: [
      '*Ein weiteres Jahr verging.*',
      '',
      '*Ich war jetzt sieben. Alt genug, um allein in den Wald zu gehen — zumindest offiziell.*',
      '',
      '*Inoffiziell hatte ich das schon lange getan. Aber jetzt konnte ich es ohne Vorwand tun.*',
      '',
      '*Lyra und ich trainierten jeden Tag. Sie war besser geworden — viel besser.*'
    ],
    nextScene: 'act1_6_2'
  },
  {
    id: 'act1_6_2',
    act: 1,
    chapter: 6,
    background: 'forest',
    character: 'lyra',
    text: [
      '\"Heute zeige ich dir etwas\", sagte Lyra eines Morgens.',
      '',
      '*Ihre Augen glitzerten vor Aufregung.*',
      '',
      '\"Etwas, das niemand sonst kennt.\"',
      '',
      '\"Klingt gefährlich.\"',
      '',
      '\"Natürlich ist es gefährlich. Das ist der Punkt.\"'
    ],
    nextScene: 'act1_6_3'
  },
  {
    id: 'act1_6_3',
    act: 1,
    chapter: 6,
    background: 'forest',
    text: [
      '*Sie führte mich tiefer in den Wald, als ich je gewesen war.*',
      '',
      '*Vorbei an den Markierungen, die die sichere Zone begrenzten. Vorbei an den Warnschildern.*',
      '',
      '*Schließlich hielt sie vor einem Felshang an.*',
      '',
      '*Da war nichts. Nur Stein.*',
      '',
      '*Aber dann sah ich es — mit meinem [NULL]-verstärkten Blick.*',
      '',
      '*Eine Tür. Unsichtbar für normale Augen.*'
    ],
    nextScene: 'act1_6_4'
  },
  {
    id: 'act1_6_4',
    act: 1,
    chapter: 6,
    background: 'dungeon_entrance',
    special: 'system_message',
    systemMessage: 'HIDDEN DUNGEON DETECTED',
    text: [
      '╔═══════════════════════════════════════════════╗',
      '║  >> VERSTECKTER DUNGEON ERKANNT <<            ║',
      '║                                               ║',
      '║  NAME: [DATEN BESCHÄDIGT]                     ║',
      '║  LEVEL-EMPFEHLUNG: ???                        ║',
      '║  ENTDECKT VON: NIEMAND (REGISTRIERUNG FEHLT) ║',
      '║  STATUS: INAKTIV (RUHEND)                     ║',
      '║                                               ║',
      '║  WARNUNG: UNREGISTRIERTER DUNGEON             ║',
      '║  SYSTEM-ÜBERWACHUNG: NICHT VORHANDEN          ║',
      '╚═══════════════════════════════════════════════╝',
      '',
      '*Ein unregistrierter Dungeon. Außerhalb des Systems.*',
      '',
      '*Wie war das möglich?*'
    ],
    nextScene: 'act1_6_5'
  },
  {
    id: 'act1_6_5',
    act: 1,
    chapter: 6,
    background: 'dungeon_entrance',
    character: 'lyra',
    text: [
      '\"Wie hast du das gefunden?\", fragte ich.',
      '',
      '\"Zufall. Ich habe mich vor Banditen versteckt und bin durch die Illusion gefallen.\"',
      '',
      '*Sie drückte ihre Hand gegen den Felsen — und verschwand hindurch.*',
      '',
      '*Einen Moment später tauchte ihr Kopf wieder auf.*',
      '',
      '\"Kommst du, oder hast du Angst?\"'
    ],
    choices: [
      {
        id: 'enter_dungeon',
        text: '[ Den Dungeon betreten ]',
        nextScene: 'act1_6_enter',
        type: 'story',
        effects: {
          alignment: { order: -10 },
          flags: { entered_hidden_dungeon: true }
        }
      },
      {
        id: 'suggest_caution',
        text: '[ Vorsicht vorschlagen: \"Wir sollten uns vorbereiten.\" ]',
        nextScene: 'act1_6_prepare',
        type: 'story',
        effects: {
          alignment: { order: 10 }
        }
      }
    ]
  },
  {
    id: 'act1_6_prepare',
    act: 1,
    chapter: 6,
    background: 'dungeon_entrance',
    character: 'lyra',
    text: [
      '*Lyra verdrehte die Augen.*',
      '',
      '\"Immer so vorsichtig. Na gut — was brauchst du?\"',
      '',
      '\"Fackeln. Etwas zu essen. Und...\" Ich dachte nach. \"...einen Fluchtplan.\"',
      '',
      '*Wir verbrachten den nächsten Tag mit Vorbereitungen. Dann kehrten wir zurück.*',
      '',
      '*Diesmal waren wir bereit.*'
    ],
    nextScene: 'act1_6_enter'
  },
  {
    id: 'act1_6_enter',
    act: 1,
    chapter: 6,
    background: 'dungeon_dark',
    text: [
      '*Der Dungeon war anders als alles, was ich erwartet hatte.*',
      '',
      '*Keine Monster. Keine Fallen. Nur... leere Korridore.*',
      '',
      '*Die Wände waren mit seltsamen Symbolen bedeckt. Keine Sprache, die ich kannte — aber irgendwie vertraut.*',
      '',
      '*\"Das sieht aus wie... Code\", murmelte ich.*',
      '',
      '*Lyra sah mich verwirrt an.*',
      '',
      '*\"Wie was?\"*'
    ],
    nextScene: 'act1_6_6'
  },
  {
    id: 'act1_6_6',
    act: 1,
    chapter: 6,
    background: 'dungeon_dark',
    text: [
      '*Wir gingen tiefer.*',
      '',
      '*Die Symbole wurden häufiger. Komplexer. An manchen Stellen schienen sie zu... pulsieren.*',
      '',
      '*Mein [NULL] vibrierte. Es reagierte auf etwas.*',
      '',
      '*\"Da ist etwas hier unten\", flüsterte ich. \"Etwas Altes.\"*',
      '',
      '*\"Gut oder schlecht?\"*',
      '',
      '*\"Ich weiß es nicht.\"*'
    ],
    nextScene: 'act1_6_7'
  },
  {
    id: 'act1_6_7',
    act: 1,
    chapter: 6,
    background: 'dungeon_chamber',
    text: [
      '*Wir erreichten eine Kammer.*',
      '',
      '*In der Mitte stand ein Altar. Darauf lag ein Buch — oder etwas, das wie ein Buch aussah.*',
      '',
      '*Die Seiten waren aus schwarzem Material, das Licht zu absorbieren schien.*',
      '',
      '*Und auf dem Cover...*',
      '',
      '*...stand mein Name.*',
      '',
      '*Nicht \"Kai\". Mein ALTER Name. Aus meinem vorherigen Leben.*'
    ],
    nextScene: 'act1_6_8'
  },
  {
    id: 'act1_6_8',
    act: 1,
    chapter: 6,
    background: 'dungeon_chamber',
    character: 'lyra',
    text: [
      '*\"Was ist das?\", fragte Lyra.*',
      '',
      '*Ich konnte nicht antworten. Meine Hände zitterten.*',
      '',
      '*Wie konnte das sein? Wer hatte das hier hinterlassen? Die Void-Entität?*',
      '',
      '*Oder... jemand anderes?*'
    ],
    choices: [
      {
        id: 'open_book',
        text: '[ Das Buch öffnen ]',
        nextScene: 'act1_6_open_book',
        type: 'story',
        effects: {
          alignment: { order: -15 },
          flags: { opened_void_book: true },
          skills: ['[VOID READING]']
        }
      },
      {
        id: 'leave_book',
        text: '[ Das Buch in Ruhe lassen ]',
        nextScene: 'act1_6_leave_book',
        type: 'story',
        effects: {
          alignment: { order: 15, light: 5 }
        }
      }
    ]
  },
  {
    id: 'act1_6_open_book',
    act: 1,
    chapter: 6,
    background: 'dungeon_chamber',
    special: 'glitch',
    text: [
      '*Ich streckte meine Hand aus.*',
      '',
      '*Das Moment, als meine Finger das Cover berührten, explodierte die Welt.*',
      '',
      '*Bilder. Erinnerungen. Wissen.*',
      '',
      '*Alles strömte in meinen Kopf — zu viel, zu schnell.*',
      '',
      '*Ich sah die Architekten. Sah, wie sie die Welt erschufen. Sah die ERSTE Version von Aethermere, vor dem System.*',
      '',
      '*Und ich sah... mich selbst. Nicht Kai. Nicht mein altes Ich. Jemand anderen.*'
    ],
    nextScene: 'act1_6_revelation'
  },
  {
    id: 'act1_6_revelation',
    act: 1,
    chapter: 6,
    background: 'void',
    special: 'skill_unlock',
    systemMessage: 'SKILL FREIGESCHALTET: [VOID READING]',
    text: [
      '╔═══════════════════════════════════════════════╗',
      '║  >> ANTIKES WISSEN ÜBERTRAGEN <<              ║',
      '║                                               ║',
      '║  NEUE FÄHIGKEIT FREIGESCHALTET               ║',
      '║  [VOID READING] - Rang: NULL                  ║',
      '║                                               ║',
      '║  Du kannst die verborgene Geschichte von      ║',
      '║  Objekten und Orten lesen, die vom System     ║',
      '║  vergessen wurden.                            ║',
      '║                                               ║',
      '║  FRAGMENT ENTDECKT:                           ║',
      '║  \"Die Architekten waren nicht die Ersten.    ║',
      '║   Vor ihnen war... die LEERE.                ║',
      '║   Und in der Leere lebten...\"                ║',
      '║                                               ║',
      '║  [WEITERE DATEN BESCHÄDIGT]                   ║',
      '╚═══════════════════════════════════════════════╝'
    ],
    nextScene: 'act1_6_aftermath'
  },
  {
    id: 'act1_6_leave_book',
    act: 1,
    chapter: 6,
    background: 'dungeon_chamber',
    text: [
      '*Nein.*',
      '',
      '*Etwas in mir schrie, dass ich das Buch öffnen sollte. Aber ein anderer Teil — der vorsichtigere Teil — widerstand.*',
      '',
      '*\"Wir sollten gehen\", sagte ich.*',
      '',
      '*\"Aber es trägt deinen Namen! Woher—\"*',
      '',
      '*\"Gerade DESHALB sollten wir gehen. Das ist eine Falle. Oder ein Test. Beides ist gefährlich.\"*',
      '',
      '*Widerwillig folgte Lyra mir zum Ausgang.*'
    ],
    nextScene: 'act1_6_aftermath'
  },
  {
    id: 'act1_6_aftermath',
    act: 1,
    chapter: 6,
    background: 'forest',
    text: [
      '*Wir verließen den Dungeon, als die Sonne unterging.*',
      '',
      '*Mein Kopf dröhnte noch immer von dem, was ich gesehen — oder nicht gesehen — hatte.*',
      '',
      '*Eines war klar: Dieser Dungeon war kein Zufall. Er war für mich bestimmt gewesen.*',
      '',
      '*Aber von wem? Und warum?*',
      '',
      '*Die Antworten mussten warten. Denn als wir das Dorf erreichten, wartete eine Überraschung auf uns.*'
    ],
    nextScene: 'act1_6_9'
  },
  {
    id: 'act1_6_9',
    act: 1,
    chapter: 6,
    background: 'village_night',
    text: [
      '*Fackeln. Schreie. Chaos.*',
      '',
      '*Aber diesmal kein Dungeon-Ausbruch.*',
      '',
      '*Diesmal waren es... Menschen.*',
      '',
      '*Soldaten in weißen Rüstungen. Das Symbol der sieben Sonnen auf ihren Brustpanzern.*',
      '',
      '*Die Inquisition des Lichts.*',
      '',
      '*Sie waren gekommen.*'
    ],
    nextScene: 'act1_chapter7_start'
  },

  // ===== KAPITEL 7: BOSS.FIGHT() =====
  {
    id: 'act1_chapter7_start',
    act: 1,
    chapter: 7,
    title: 'Kapitel 7',
    background: 'village_night',
    special: 'chapter_title',
    text: [
      '「 Boss.Fight() 」',
      '',
      'Die Inquisition'
    ],
    nextScene: 'act1_7_1'
  },
  {
    id: 'act1_7_1',
    act: 1,
    chapter: 7,
    background: 'village_night',
    text: [
      '*Ich packte Lyras Arm und zog sie in den Schatten.*',
      '',
      '*\"Versteck dich\", zischte ich. \"Egal was passiert — zeig dich nicht.\"*',
      '',
      '*Sie wollte protestieren, aber etwas in meinem Blick stoppte sie.*',
      '',
      '*\"Was ist los, Kai? Wer sind diese Leute?\"*',
      '',
      '*\"Leute, die nach jemandem wie mir suchen.\"*'
    ],
    nextScene: 'act1_7_2'
  },
  {
    id: 'act1_7_2',
    act: 1,
    chapter: 7,
    background: 'village_night',
    text: [
      '*Ich schlich mich näher, [NULL] auf Maximum.*',
      '',
      '*Die Soldaten hatten das Dorf umstellt. In der Mitte stand ein Mann in aufwändiger Robe — ein Inquisitor.*',
      '',
      '*Sein Status flimmerte vor meinen Augen:*',
      '',
      '╔═══════════════════════════════════════╗',
      '║  INQUISITOR ALDRIC VOSS               ║',
      '║  Level: 45                            ║',
      '║  Klasse: Lichtwächter                 ║',
      '║  Skills: [TRUTH SIGHT], [PURIFY],     ║',
      '║          [DIVINE CHAINS]              ║',
      '╚═══════════════════════════════════════╝'
    ],
    nextScene: 'act1_7_3'
  },
  {
    id: 'act1_7_3',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Level 45. [TRUTH SIGHT].*',
      '',
      '*Das war schlecht. Sehr schlecht.*',
      '',
      '*\"Bürger von Millbrook!\", rief der Inquisitor. \"Wir sind hier wegen einer System-Anomalie. Vor einem Jahr gab es hier einen Dungeon-Ausbruch — und Berichte über... ungewöhnliche Ereignisse.\"*',
      '',
      '*Harald trat vor. Sein Arm war immer noch in einer Schlinge.*',
      '',
      '*\"Wir haben nichts zu verbergen, Herr Inquisitor.\"*'
    ],
    nextScene: 'act1_7_4'
  },
  {
    id: 'act1_7_4',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Aldric lächelte. Es war kein freundliches Lächeln.*',
      '',
      '*\"Dann habt ihr nichts zu befürchten. Wir werden jeden Bewohner scannen. Eine reine Formalität.\"*',
      '',
      '*Mein Herz sank.*',
      '',
      '*Ein Scan würde zeigen, dass ich nicht existierte. Oder schlimmer — dass ich ein [NULL]-Träger war.*',
      '',
      '*Ich musste etwas tun.*'
    ],
    choices: [
      {
        id: 'try_flee',
        text: '[ Versuchen zu fliehen, bevor sie mich finden ]',
        nextScene: 'act1_7_flee',
        type: 'story',
        effects: {
          alignment: { visibility: -20 },
          flags: { fled_from_inquisition: true }
        }
      },
      {
        id: 'manipulate_scan',
        text: '[ Versuchen, den Scan zu manipulieren mit [PARAMETER EDIT] ]',
        nextScene: 'act1_7_manipulate',
        type: 'story',
        effects: {
          alignment: { order: -15, visibility: 10 },
          flags: { manipulated_inquisition_scan: true }
        }
      },
      {
        id: 'face_inquisitor',
        text: '[ Mich stellen und hoffen, dass [NULL] hält ]',
        nextScene: 'act1_7_face',
        type: 'story',
        effects: {
          alignment: { light: 10, order: 10 }
        }
      }
    ]
  },
  {
    id: 'act1_7_flee',
    act: 1,
    chapter: 7,
    background: 'forest_night',
    text: [
      '*Ich zog mich tiefer in die Schatten zurück. Mit [NULL] aktiv sollte niemand—*',
      '',
      '*\"DORT!\"*',
      '',
      '*Eine Soldatin zeigte in meine Richtung. Ihre Augen leuchteten golden — [MANA SENSE].*',
      '',
      '*Sie konnte mich nicht SEHEN. Aber sie konnte spüren, dass etwas da war. Ein leerer Fleck, wo Leben sein sollte.*',
      '',
      '*Ich rannte.*'
    ],
    nextScene: 'act1_7_chase'
  },
  {
    id: 'act1_7_chase',
    act: 1,
    chapter: 7,
    background: 'forest_night',
    text: [
      '*Der Wald war mein Vorteil. Ich kannte jeden Pfad, jeden Baum.*',
      '',
      '*Aber die Inquisition hatte Magie.*',
      '',
      '*[DIVINE CHAINS] — goldene Ketten schossen aus der Dunkelheit.*',
      '',
      '*Ich wich aus. Einmal. Zweimal. Beim dritten Mal—*',
      '',
      '*Schmerz. Brennend. Die Kette umschloss meinen Knöchel.*',
      '',
      '*\"GEFUNDEN!\"*'
    ],
    nextScene: 'act1_7_captured'
  },
  {
    id: 'act1_7_manipulate',
    act: 1,
    chapter: 7,
    background: 'village_night',
    text: [
      '*Wenn ich den Scan nicht vermeiden konnte... musste ich ihn fälschen.*',
      '',
      '*Ich schloss die Augen und tauchte ins System.*',
      '',
      '*[PARAMETER EDIT] — aber diesmal auf mich selbst gerichtet.*',
      '',
      '*Es war riskant. Ungetestet. Aber...*',
      '',
      '*STATUS: NULL → STATUS: NORMAL CHILD (FAKE)*',
      '',
      '*Der Schmerz war unbeschreiblich.*'
    ],
    nextScene: 'act1_7_fake_status'
  },
  {
    id: 'act1_7_fake_status',
    act: 1,
    chapter: 7,
    background: 'village_night',
    special: 'system_message',
    text: [
      '╔═══════════════════════════════════════════════╗',
      '║  >> WARNUNG: SELBST-MODIFIKATION <<           ║',
      '║                                               ║',
      '║  PARAMETER-ÄNDERUNG ERKANNT                   ║',
      '║  ZIEL: EIGENE EXISTENZ                        ║',
      '║  AKTION: STATUS-MASKIERUNG                    ║',
      '║                                               ║',
      '║  RISIKO: ████████████ KRITISCH                ║',
      '║  MANA-KOSTEN: 90% DER RESERVEN                ║',
      '║  DAUER: ~10 MINUTEN                           ║',
      '║                                               ║',
      '║  FORTFAHREN? [BEREITS AUSGEFÜHRT]             ║',
      '╚═══════════════════════════════════════════════╝'
    ],
    nextScene: 'act1_7_scan'
  },
  {
    id: 'act1_7_face',
    act: 1,
    chapter: 7,
    background: 'village_night',
    text: [
      '*Ich trat aus den Schatten. Mit jedem Schritt fühlte sich mein Körper schwerer an.*',
      '',
      '*Elena sah mich. Ihre Augen weiteten sich.*',
      '',
      '*\"Kai! Was tust du—\"*',
      '',
      '*Der Inquisitor drehte sich zu mir.*',
      '',
      '*Unsere Blicke trafen sich.*',
      '',
      '*Und ich sah... Verwirrung.*'
    ],
    nextScene: 'act1_7_scan'
  },
  {
    id: 'act1_7_scan',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Aldric hob seine Hand. [TRUTH SIGHT] aktiviert.*',
      '',
      '*Ich spürte den Scan — wie Finger, die durch meinen Verstand krochen.*',
      '',
      '*Aber [NULL] hielt. Oder die Maskierung. Oder beides.*',
      '',
      '*\"Interessant\", murmelte der Inquisitor.*',
      '',
      '*\"Was seht Ihr, Herr?\"*',
      '',
      '*\"...Nichts Ungewöhnliches. Nur ein Kind.\"*'
    ],
    nextScene: 'act1_7_5'
  },
  {
    id: 'act1_7_captured',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Sie brachten mich zurück ins Dorf. Die goldene Kette brannte auf meiner Haut.*',
      '',
      '*Aldric musterte mich.*',
      '',
      '*\"Ein Kind. Das ist die Anomalie?\"*',
      '',
      '*[TRUTH SIGHT] aktiviert. Ich spürte den Scan—*',
      '',
      '*Aber [NULL] hielt. Selbst jetzt.*',
      '',
      '*\"Merkwürdig. Ich kann nichts lesen. Gar nichts.\"*'
    ],
    nextScene: 'act1_7_5'
  },
  {
    id: 'act1_7_5',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Der Inquisitor trat näher. Seine Augen studierten mich wie ein Insekt unter Glas.*',
      '',
      '*\"Kein Status. Keine Fähigkeiten. Keine magische Signatur.\"*',
      '',
      '*Er kniete sich vor mich.*',
      '',
      '*\"Was bist du, Kind?\"*',
      '',
      '*Elena drängte sich vor.*',
      '',
      '*\"Er ist mein SOHN! Ein normales Kind! Lasst ihn in Ruhe!\"*'
    ],
    choices: [
      {
        id: 'play_innocent',
        text: '[ Unschuldig spielen: \"Ich... ich weiß nicht, was Sie meinen, Herr.\" ]',
        nextScene: 'act1_7_innocent',
        type: 'relationship',
        effects: {
          alignment: { visibility: -10 }
        }
      },
      {
        id: 'challenge_inquisitor',
        text: '[ Herausfordern: \"Vielleicht sind eure Fähigkeiten einfach nicht gut genug.\" ]',
        nextScene: 'act1_7_challenge',
        type: 'moral',
        effects: {
          alignment: { order: -20, visibility: 15 },
          relationships: { inquisition: -30 }
        }
      }
    ]
  },
  {
    id: 'act1_7_innocent',
    act: 1,
    chapter: 7,
    background: 'village_night',
    text: [
      '*Ich machte meine Augen groß. Ließ meine Unterlippe zittern.*',
      '',
      '*\"Ich bin nur Kai. Ich helfe Mama und Papa in der Taverne.\"*',
      '',
      '*Der Inquisitor starrte mich an. Lange.*',
      '',
      '*Dann stand er auf.*',
      '',
      '*\"Ein Status-Loser. Selten, aber nicht unmöglich. Das System verweigert manchen die Registrierung.\"*',
      '',
      '*Er wandte sich ab.*',
      '',
      '*\"Keine Bedrohung. Wir verschwenden unsere Zeit.\"*'
    ],
    nextScene: 'act1_7_6'
  },
  {
    id: 'act1_7_challenge',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Die Worte verließen meinen Mund, bevor ich nachdenken konnte.*',
      '',
      '*Aldrics Augen verengten sich.*',
      '',
      '*\"Dreist. Für ein... Kind.\"*',
      '',
      '*Er packte mein Kinn und zwang mich, ihm in die Augen zu sehen.*',
      '',
      '*\"Ich habe Monster gesehen, die sich als Kinder tarnen. Dämonen. Mimics.\"*',
      '',
      '*\"Bin ich ein Monster?\"*',
      '',
      '*\"...Nein. Nicht im traditionellen Sinne. Aber du bist auch nicht normal.\"*'
    ],
    nextScene: 'act1_7_6'
  },
  {
    id: 'act1_7_6',
    act: 1,
    chapter: 7,
    background: 'village_night',
    character: 'inquisitor',
    text: [
      '*Der Inquisitor gab ein Signal. Die Soldaten zogen sich zurück.*',
      '',
      '*\"Wir haben gefunden, was wir gesucht haben\", sagte er zu seinen Männern. \"Die Anomalie war ein Dungeon-Rest. Bereits aufgelöst.\"*',
      '',
      '*Er sah mich noch einmal an.*',
      '',
      '*\"Aber ich behalte dieses Dorf im Auge. Wenn etwas... Ungewöhnliches passiert...\"*',
      '',
      '*Er ließ den Satz unvollendet.*',
      '',
      '*Dann waren sie weg.*'
    ],
    nextScene: 'act1_7_7'
  },
  {
    id: 'act1_7_7',
    act: 1,
    chapter: 7,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*In dieser Nacht hielt Elena mich fest.*',
      '',
      '*\"Kai\", flüsterte sie. \"Ich weiß, dass du anders bist. Ich wusste es vom Tag deiner Geburt.\"*',
      '',
      '*Ich erstarrte.*',
      '',
      '*\"Aber du bist mein Sohn. Egal was das System sagt. Egal was diese Inquisitoren denken.\"*',
      '',
      '*\"Mama...\"*',
      '',
      '*\"Versprich mir nur eines: Sei vorsichtig. Bitte.\"*'
    ],
    nextScene: 'act1_7_8'
  },
  {
    id: 'act1_7_8',
    act: 1,
    chapter: 7,
    background: 'cottage_interior',
    text: [
      '*Ich nickte.*',
      '',
      '*Aber in meinem Kopf formte sich ein anderer Gedanke:*',
      '',
      '*Die Inquisition würde wiederkommen. Früher oder später.*',
      '',
      '*Und wenn sie es taten, musste ich bereit sein.*',
      '',
      '*Nicht nur, um mich zu verstecken.*',
      '',
      '*Sondern um mich zu wehren.*'
    ],
    nextScene: 'act1_chapter8_start'
  },

  // ===== KAPITEL 8: LEVEL.UP() =====
  {
    id: 'act1_chapter8_start',
    act: 1,
    chapter: 8,
    title: 'Kapitel 8',
    background: 'sunset',
    special: 'chapter_title',
    text: [
      '「 Level.Up() 」',
      '',
      'Wachstum und Entscheidungen'
    ],
    nextScene: 'act1_8_1'
  },
  {
    id: 'act1_8_1',
    act: 1,
    chapter: 8,
    background: 'forest',
    text: [
      '*Zwei Jahre vergingen.*',
      '',
      '*Ich war jetzt neun. Lyra elf. Wir hatten uns verändert — nicht nur körperlich.*',
      '',
      '*Jeden Tag trainierten wir. Jede Nacht studierte ich das System.*',
      '',
      '*Meine Fähigkeiten wuchsen. Nicht so, wie das System es vorsah — sondern auf meine eigene Weise.*'
    ],
    nextScene: 'act1_8_2'
  },
  {
    id: 'act1_8_2',
    act: 1,
    chapter: 8,
    background: 'forest',
    special: 'status_window',
    text: [
      '╔═══════════════════════════════════════════════╗',
      '║  >> SELBST-ANALYSE (INOFFIZIELL) <<          ║',
      '║                                               ║',
      '║  NAME: Kai Wake                               ║',
      '║  ALTER: 9                                     ║',
      '║  SYSTEM-STATUS: [NULL] - Nicht registriert   ║',
      '║                                               ║',
      '║  FÄHIGKEITEN:                                ║',
      '║  • [NULL] - Die Kunst der Nicht-Existenz     ║',
      '║  • [PARAMETER EDIT] - Realitäts-Manipulation ║',
      '║  • [BASIC COMBAT ANALYSIS] - Kampfanalyse    ║',
      '║  • [VOID READING] - Verborgenes Wissen       ║',
      '║                                               ║',
      '║  VERSTECKTES POTENTIAL: ████████████ MAX     ║',
      '╚═══════════════════════════════════════════════╝'
    ],
    nextScene: 'act1_8_3'
  },
  {
    id: 'act1_8_3',
    act: 1,
    chapter: 8,
    background: 'forest',
    character: 'lyra',
    text: [
      '*Lyra hatte sich ebenfalls entwickelt. Das System erkannte sie — im Gegensatz zu mir.*',
      '',
      '*Level 7. Klasse: Schurke. Nicht schlecht für ein Straßenkind ohne formale Ausbildung.*',
      '',
      '*\"Ich habe Neuigkeiten\", sagte sie eines Tages.*',
      '',
      '*\"Gute oder schlechte?\"*',
      '',
      '*\"Kommt drauf an.\" Sie holte ein zerknittertes Papier hervor. \"Die Akademie in der Hauptstadt sucht Talente. Sie bieten Stipendien an.\"*'
    ],
    nextScene: 'act1_8_4'
  },
  {
    id: 'act1_8_4',
    act: 1,
    chapter: 8,
    background: 'forest',
    text: [
      '*Die Königliche Akademie von Aethermere.*',
      '',
      '*Ich hatte davon gehört. Die beste Ausbildungsstätte für zukünftige Abenteurer, Magier, Krieger.*',
      '',
      '*Aber auch ein Ort unter strenger Überwachung der Architekten.*',
      '',
      '*Für jemanden wie mich... gefährlich.*',
      '',
      '*Und doch... auch eine Chance.*'
    ],
    nextScene: 'act1_8_5'
  },
  {
    id: 'act1_8_5',
    act: 1,
    chapter: 8,
    background: 'forest',
    character: 'lyra',
    text: [
      '*\"Ich werde mich bewerben\", sagte Lyra. \"Mit meinem Level schaffe ich die Aufnahmeprüfung.\"*',
      '',
      '*Sie sah mich an.*',
      '',
      '*\"Kommst du mit?\"*',
      '',
      '*Die Frage hing in der Luft.*',
      '',
      '*Die Akademie bedeutete Risiko. Aber auch Wissen. Ressourcen. Verbindungen.*',
      '',
      '*Was sollte ich tun?*'
    ],
    choices: [
      {
        id: 'agree_academy',
        text: '[ Zustimmen: \"Ja. Es wird Zeit, dass ich die Welt sehe.\" ]',
        nextScene: 'act1_8_agree',
        type: 'story',
        effects: {
          relationships: { lyra: 15 },
          flags: { plans_academy: true }
        }
      },
      {
        id: 'hesitate_academy',
        text: '[ Zögern: \"Ich muss darüber nachdenken.\" ]',
        nextScene: 'act1_8_hesitate',
        type: 'story',
        effects: {
          alignment: { order: 5 }
        }
      },
      {
        id: 'refuse_academy',
        text: '[ Ablehnen: \"Die Akademie ist zu gefährlich für jemanden wie mich.\" ]',
        nextScene: 'act1_8_refuse',
        type: 'story',
        effects: {
          relationships: { lyra: -10 },
          alignment: { visibility: -10 }
        }
      }
    ]
  },
  {
    id: 'act1_8_agree',
    act: 1,
    chapter: 8,
    background: 'sunset',
    character: 'lyra',
    text: [
      '*Lyras Gesicht erhellte sich.*',
      '',
      '*\"Wirklich? Du kommst mit?\"*',
      '',
      '*\"Wir sind Partner, oder? Haben wir vor vier Jahren vereinbart.\"*',
      '',
      '*Sie lachte — ein ehrliches, glückliches Lachen.*',
      '',
      '*\"Dann müssen wir trainieren. Die Prüfung ist in einem Jahr. Und du...\" Sie zögerte. \"Du musst einen Weg finden, das System zu täuschen.\"*',
      '',
      '*Das war das eigentliche Problem.*'
    ],
    nextScene: 'act1_8_plan'
  },
  {
    id: 'act1_8_hesitate',
    act: 1,
    chapter: 8,
    background: 'forest',
    text: [
      '*Lyra nickte, aber ihre Schultern sanken.*',
      '',
      '*\"Ich verstehe. Es ist viel verlangt.\"*',
      '',
      '*\"Es ist nicht das, Lyra. Ich...\" Ich suchte nach Worten. \"Ich habe Feinde, die du nicht kennst. Die Akademie könnte mich direkt in ihre Hände liefern.\"*',
      '',
      '*\"Dann erzähl mir davon. Lass mich helfen.\"*',
      '',
      '*Konnte ich ihr vertrauen? Wirklich vertrauen?*'
    ],
    nextScene: 'act1_8_trust_choice'
  },
  {
    id: 'act1_8_refuse',
    act: 1,
    chapter: 8,
    background: 'forest',
    character: 'lyra',
    text: [
      '*Lyras Gesicht versteinerte.*',
      '',
      '*\"Du willst hier bleiben? In diesem Dorf? Für immer?\"*',
      '',
      '*\"Nicht für immer. Aber—\"*',
      '',
      '*\"Aber was? Du hast Fähigkeiten, die niemand versteht. Du könntest... DU KÖNNTEST ALLES SEIN!\"*',
      '',
      '*Ihre Stimme brach.*',
      '',
      '*\"Und du willst dich hier verstecken?\"*'
    ],
    nextScene: 'act1_8_trust_choice'
  },
  {
    id: 'act1_8_trust_choice',
    act: 1,
    chapter: 8,
    background: 'sunset',
    text: [
      '*Ich sah sie an. Wirklich sah sie an.*',
      '',
      '*Lyra war nicht mehr das verwahrloste Kind, das ich im Wald getroffen hatte. Sie war... eine Freundin. Vielleicht die einzige, die ich hatte.*',
      '',
      '*Konnte ich ihr die Wahrheit sagen?*'
    ],
    choices: [
      {
        id: 'tell_truth',
        text: '[ Die Wahrheit erzählen: Alles. Von der Wiedergeburt bis zu [NULL]. ]',
        nextScene: 'act1_8_full_truth',
        type: 'relationship',
        effects: {
          relationships: { lyra: 30 },
          flags: { lyra_knows_truth: true }
        }
      },
      {
        id: 'partial_truth',
        text: '[ Teilweise Wahrheit: \"Ich bin eine System-Anomalie. Die Inquisition sucht mich.\" ]',
        nextScene: 'act1_8_partial',
        type: 'relationship',
        effects: {
          relationships: { lyra: 15 },
          flags: { lyra_knows_partial: true }
        }
      },
      {
        id: 'keep_secret',
        text: '[ Schweigen: Manche Geheimnisse sind zu gefährlich zum Teilen. ]',
        nextScene: 'act1_8_secret',
        type: 'relationship',
        effects: {
          relationships: { lyra: -5 },
          alignment: { visibility: -10 }
        }
      }
    ]
  },
  {
    id: 'act1_8_full_truth',
    act: 1,
    chapter: 8,
    background: 'sunset',
    character: 'lyra',
    text: [
      '*Ich erzählte ihr alles.*',
      '',
      '*Von meinem Tod. Der Void-Entität. Der Wiedergeburt. [NULL] und seinen Möglichkeiten.*',
      '',
      '*Lyra hörte schweigend zu. Ihr Gesicht war unlesbar.*',
      '',
      '*Als ich fertig war, sagte sie lange nichts.*',
      '',
      '*Dann:*',
      '',
      '*\"Du bist... aus einer anderen Welt? Wirklich?\"*'
    ],
    nextScene: 'act1_8_lyra_reaction'
  },
  {
    id: 'act1_8_partial',
    act: 1,
    chapter: 8,
    background: 'sunset',
    text: [
      '*Ich erzählte ihr von meiner System-Anomalie. Von der Inquisition.*',
      '',
      '*Nicht von meinem vorherigen Leben. Das war... zu viel.*',
      '',
      '*\"Deshalb kannst du Dinge tun, die niemand sonst kann\", sagte sie langsam.',
      '',
      '*\"Ja.\"*',
      '',
      '*\"Und die Götter selbst könnten dich jagen, wenn sie dich finden.\"*',
      '',
      '*\"...Ja.\"*'
    ],
    nextScene: 'act1_8_lyra_reaction'
  },
  {
    id: 'act1_8_secret',
    act: 1,
    chapter: 8,
    background: 'sunset',
    character: 'lyra',
    text: [
      '*Ich schüttelte den Kopf.*',
      '',
      '*\"Es tut mir leid, Lyra. Ich kann es dir nicht sagen.\"*',
      '',
      '*Sie wich zurück, als hätte ich sie geschlagen.*',
      '',
      '*\"Nach allem, was wir durchgemacht haben? Du vertraust mir immer noch nicht?\"*',
      '',
      '*\"Es geht nicht um Vertrauen. Es geht um deinen Schutz.\"*',
      '',
      '*\"Meinen Schutz?\" Sie lachte bitter. \"Ich kann auf mich selbst aufpassen!\"*'
    ],
    nextScene: 'act1_8_lyra_reaction'
  },
  {
    id: 'act1_8_lyra_reaction',
    act: 1,
    chapter: 8,
    background: 'sunset',
    character: 'lyra',
    text: [
      '*Lyra stand auf.*',
      '',
      '*\"Ich gehe zur Akademie. Mit oder ohne dich.\"*',
      '',
      '*Sie sah mich an.*',
      '',
      '*\"Aber ich hoffe, du kommst mit. Du brauchst jemanden, der dir den Rücken freihält.\"*',
      '',
      '*Sie lächelte — ein wenig traurig.*',
      '',
      '*\"Und ich brauche jemanden, der mich herausfordert.\"*'
    ],
    nextScene: 'act1_8_plan'
  },
  {
    id: 'act1_8_plan',
    act: 1,
    chapter: 8,
    background: 'village_day',
    text: [
      '*Die nächsten Monate vergingen wie im Flug.*',
      '',
      '*Training. Planung. Vorbereitung.*',
      '',
      '*Ich arbeitete an einem Weg, das System zu täuschen. Eine falsche Identität, die einen oberflächlichen Scan überstehen würde.*',
      '',
      '*Es war riskant. Alles war riskant.*',
      '',
      '*Aber zum ersten Mal seit meiner Wiedergeburt hatte ich ein Ziel. Einen Weg vorwärts.*'
    ],
    nextScene: 'act1_8_6'
  },
  {
    id: 'act1_8_6',
    act: 1,
    chapter: 8,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*An meinem zehnten Geburtstag saß ich mit meinen Eltern am Tisch.*',
      '',
      '*Elena hatte einen Kuchen gebacken. Harald hatte mir ein handgeschnitztes Holzschwert geschenkt.*',
      '',
      '*\"Du wirst bald gehen, nicht wahr?\", fragte Elena leise.',
      '',
      '*Ich sah überrascht auf.*',
      '',
      '*\"Ich sehe, wie du trainierst. Wie du zum Horizont schaust. Du gehörst nicht hierher, Kai. Nicht für immer.\"*'
    ],
    nextScene: 'act1_8_7'
  },
  {
    id: 'act1_8_7',
    act: 1,
    chapter: 8,
    background: 'cottage_interior',
    character: 'elena',
    text: [
      '*Ich wusste nicht, was ich sagen sollte.*',
      '',
      '*Harald legte seine Hand auf meine Schulter — seine einzige verbliebene Hand.*',
      '',
      '*\"Wir wussten von Anfang an, dass du besonders bist. Nicht weil das System es sagte — sondern weil WIR es sahen.\"*',
      '',
      '*Elena lächelte durch ihre Tränen.*',
      '',
      '*\"Geh. Werde, wer du sein sollst. Aber vergiss nie...\"*',
      '',
      '*Sie legte ihre Hand auf mein Herz.*',
      '',
      '*\"...dass du immer ein Zuhause hast.\"*'
    ],
    nextScene: 'act1_8_final'
  },
  {
    id: 'act1_8_final',
    act: 1,
    chapter: 8,
    background: 'sunrise',
    text: [
      '*Am nächsten Morgen, bei Sonnenaufgang, stand ich am Dorfrand.*',
      '',
      '*Lyra wartete bereits.*',
      '',
      '*Hinter uns: Millbrook. Meine Kindheit. Zehn Jahre voller Geheimnisse und Training.*',
      '',
      '*Vor uns: Der Weg zur Hauptstadt. Zur Akademie. Zu allem, was folgen würde.*',
      '',
      '*Ich holte tief Luft.*',
      '',
      '*\"Bereit?\"*',
      '',
      '*\"Bereit.\"*'
    ],
    nextScene: 'act1_end_real'
  },
  {
    id: 'act1_end_real',
    act: 1,
    chapter: 8,
    background: 'sunrise',
    special: 'chapter_title',
    text: [
      '╔═══════════════════════════════════════════════════════╗',
      '║                                                       ║',
      '║                「 ENDE AKT I 」                       ║',
      '║                                                       ║',
      '║              — ERSTE BYTES ABGESCHLOSSEN —            ║',
      '║                                                       ║',
      '║   Du hast die Kindheit von Kai durchlebt.             ║',
      '║   Deine Entscheidungen haben deinen Charakter         ║',
      '║   geformt und den Weg für die Zukunft gelegt.         ║',
      '║                                                       ║',
      '║   Die Akademie wartet.                                ║',
      '║   Neue Verbündete. Neue Feinde. Neue Geheimnisse.     ║',
      '║                                                       ║',
      '║   Und die Architekten beobachten...                   ║',
      '║                                                       ║',
      '╚═══════════════════════════════════════════════════════╝'
    ],
    nextScene: 'act1_summary'
  },
  {
    id: 'act1_summary',
    act: 1,
    chapter: 8,
    background: 'void',
    special: 'status_window',
    text: [
      '╔═══════════════════════════════════════════════════════╗',
      '║           >> AKT I - ZUSAMMENFASSUNG <<               ║',
      '╠═══════════════════════════════════════════════════════╣',
      '║                                                       ║',
      '║  KAPITEL ABGESCHLOSSEN: 8/8                           ║',
      '║                                                       ║',
      '║  WICHTIGE EREIGNISSE:                                 ║',
      '║  ✓ Wiedergeburt als Kai Wake                          ║',
      '║  ✓ System-Debug-Interface entdeckt                    ║',
      '║  ✓ Lyra Ashford getroffen                             ║',
      '║  ✓ Dungeon-Ausbruch überlebt                          ║',
      '║  ✓ Silberfalken-Training erhalten                     ║',
      '║  ✓ Versteckten Dungeon erforscht                      ║',
      '║  ✓ Inquisition konfrontiert                           ║',
      '║  ✓ Entscheidung für die Akademie getroffen            ║',
      '║                                                       ║',
      '║  Dein Weg führt nun zur Königlichen Akademie...       ║',
      '║                                                       ║',
      '╚═══════════════════════════════════════════════════════╝'
    ],
    nextScene: 'continue_screen'
  },
  {
    id: 'continue_screen',
    act: 1,
    chapter: 8,
    background: 'void',
    text: [
      '╔═══════════════════════════════════════════════════════╗',
      '║                                                       ║',
      '║           🌀 REBORN IN SHADOW 🌀                      ║',
      '║       Chronicles of the Forgotten One                 ║',
      '║                                                       ║',
      '║             — AKT I ABGESCHLOSSEN —                   ║',
      '║                                                       ║',
      '║      ✓ Prolog: Game Over - New Game+                  ║',
      '║      ✓ Akt I: Erste Bytes (Kapitel 1-8)               ║',
      '║                                                       ║',
      '║      ➤ Akt II: Die Akademie beginnt jetzt!            ║',
      '║                                                       ║',
      '║      Die Königliche Akademie wartet...                ║',
      '║                                                       ║',
      '╚═══════════════════════════════════════════════════════╝'
    ],
    choices: [
      {
        id: 'continue_to_act2',
        text: '[ ➤ Weiter zu Akt II: Die Akademie ]',
        nextScene: 'act2_chapter9_start'
      },
      {
        id: 'restart',
        text: '[ 🔄 Von vorne beginnen ]',
        nextScene: 'prologue_start'
      }
    ]
  }
];
