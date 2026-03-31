import { Scene } from '../../types/game';

export const act3Scenes: Scene[] = [
  // ===== AKT III: DER KRIEG IM SCHATTEN =====
  // Kapitel 17-24 (Shadow War Arc)
  
  // ===== KAPITEL 17: FUGITIVE.STATUS() =====
  {
    id: 'act3_chapter17_start',
    act: 3,
    chapter: 17,
    title: 'AKT III',
    background: 'ruins',
    special: 'chapter_title',
    text: [
      '「 DER KRIEG IM SCHATTEN 」',
      '',
      'Kapitel 17: Fugitive.Status() — Auf der Flucht'
    ],
    nextScene: 'act3_17_1'
  },
  {
    id: 'act3_17_1',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Eine Woche nach dem Fall der Akademie.*',
      '',
      '*Die Wälder östlich von Aethermere waren mein neues Zuhause. Kalt, dunkel, und voller Kreaturen, die mich genauso jagten wie die Inquisition.*',
      '',
      '*Aber sie konnten mich nicht finden. Nicht solange [NULL] aktiv war.*'
    ],
    nextScene: 'act3_17_2'
  },
  {
    id: 'act3_17_2',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Das System-Interface flackerte auf.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [STATUS UPDATE]                         │',
      '│                                         │',
      '│ Name: Null (Kael Ashford)               │',
      '│ Status: WANTED - PRIORITY ALPHA         │',
      '│                                         │',
      '│ Bounty: 10,000 Gold Coins               │',
      '│ Charges: Heresy, Murder, Terrorism      │',
      '│                                         │',
      '│ ⚠ INQUISITION ACTIVE IN SECTOR          │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act3_17_3'
  },
  {
    id: 'act3_17_3',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Zehn tausend Goldmünzen. Genug, um ein kleines Königreich zu kaufen.*',
      '',
      '*Die Inquisition hatte keine Zeit verschwendet. Mein Gesicht hing in jeder Stadt, jedem Dorf. Plakate, die mich als "den Ketzer" bezeichneten.*',
      '',
      '*Witzig. In meiner alten Welt war ich ein Niemand. Hier war ich der meistgesuchte Mann des Kontinents.*'
    ],
    nextScene: 'act3_17_4'
  },
  {
    id: 'act3_17_4',
    act: 3,
    chapter: 17,
    background: 'cave',
    text: [
      '*Mein provisorisches Lager war eine Höhle, die ich in einem Felshang gefunden hatte.*',
      '',
      '*Reynard hatte mir eine Nachricht geschickt — über magische Kanäle, die selbst die Inquisition nicht verfolgen konnte.*',
      '',
      '*"Wir reorganisieren uns. Halte durch. Wir kommen."*'
    ],
    nextScene: 'act3_17_5'
  },
  {
    id: 'act3_17_5',
    act: 3,
    chapter: 17,
    background: 'cave',
    text: [
      '*Aber ich konnte nicht einfach warten.*',
      '',
      '*Die Visionen, die ich während [REALITY BREAK] gesehen hatte, ließen mich nicht los.*',
      '',
      '*Die Welt als Code. Die Architekten. Der wahre Zweck dieser "Simulation".*',
      '',
      '*Ich musste mehr erfahren.*'
    ],
    nextScene: 'act3_17_6'
  },
  {
    id: 'act3_17_6',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Ein Geräusch. Schritte.*',
      '',
      '*[NULL] aktivierte sich automatisch, meine Präsenz verschwand.*',
      '',
      '*Durch die Bäume sah ich sie — eine Gruppe von Inquisitionssoldaten. Mindestens zwanzig. Und an ihrer Spitze...*'
    ],
    nextScene: 'act3_17_7'
  },
  {
    id: 'act3_17_7',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM SCAN]                           │',
      '│                                         │',
      '│ Target: Inquisitor Helena Vex           │',
      '│ Level: ??? (SCANNING BLOCKED)           │',
      '│ Class: Divine Hunter                    │',
      '│                                         │',
      '│ Relation to Mordecai Vex: SISTER        │',
      '│                                         │',
      '│ ⚠ WARNING: Anti-concealment artifacts   │',
      '│ ⚠ [NULL] effectiveness: REDUCED         │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act3_17_8'
  },
  {
    id: 'act3_17_8',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Helena Vex. Die jüngere Schwester von Mordecai.*',
      '',
      '*Sie trug eine goldene Rüstung, die im Mondlicht glänzte. In ihrer Hand hielt sie ein Schwert, das mit heiligem Licht pulsierte.*',
      '',
      '"Ich weiß, dass du hier bist, Ketzer. Meine Relikte können deine Tricks durchschauen."'
    ],
    nextScene: 'act3_17_9'
  },
  {
    id: 'act3_17_9',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Sie log. Teilweise.*',
      '',
      '*[NULL] war geschwächt, aber nicht gebrochen. Sie konnte mich nicht genau orten — nur spüren, dass ich in der Nähe war.*',
      '',
      '*Aber zwanzig Soldaten durchkämmten den Wald systematisch. Es war nur eine Frage der Zeit.*'
    ],
    choices: [
      {
        id: 'flee_deep',
        text: '[ Tiefer in den Wald fliehen ]',
        nextScene: 'act3_17_flee'
      },
      {
        id: 'ambush_helena',
        text: '[ Helena aus dem Hinterhalt angreifen ]',
        nextScene: 'act3_17_ambush',
        effects: { alignment: { light: -5, order: -3 } }
      },
      {
        id: 'use_void_shift',
        text: '[ [VOID SHIFT] aktivieren - zwischen die Momente gleiten ]',
        nextScene: 'act3_17_void'
      }
    ]
  },
  {
    id: 'act3_17_flee',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Ich bewegte mich lautlos durch die Schatten, tiefer in den Wald.*',
      '',
      '*Aber Helena war schnell. Zu schnell.*',
      '',
      '"Dort!" Ihr Schwert schoss einen Strahl heiligen Lichts in meine Richtung.',
      '',
      '*Der Schmerz war unbeschreiblich. [NULL] flackerte.*'
    ],
    nextScene: 'act3_17_caught'
  },
  {
    id: 'act3_17_ambush',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Ich war es leid, zu fliehen.*',
      '',
      '*[VOID STEP] trug mich hinter Helena. Meine Hand griff nach ihrer Kehle.*',
      '',
      '*Aber sie war vorbereitet. Ihr Ellbogen traf meinen Magen, bevor ich sie berühren konnte.*',
      '',
      '"Vorhersehbar, Ketzer."'
    ],
    nextScene: 'act3_17_caught'
  },
  {
    id: 'act3_17_void',
    act: 3,
    chapter: 17,
    background: 'void',
    special: 'glitch',
    text: [
      '*Die Welt... verlangsamte sich.*',
      '',
      '*Nein. Sie stoppte.*',
      '',
      '*Ich stand zwischen den Momenten. Helena war eingefroren, ihr Schwert halb erhoben. Schneeflocken hingen bewegungslos in der Luft.*'
    ],
    nextScene: 'act3_17_void_2'
  },
  {
    id: 'act3_17_void_2',
    act: 3,
    chapter: 17,
    background: 'void',
    text: [
      '*「Du wirst besser darin.」*',
      '',
      '*Die Stimme. Die Void-Entität.*',
      '',
      '*Ich drehte mich um. Sie war dort — eine Gestalt aus absoluter Dunkelheit, formlos und doch irgendwie... vertraut.*'
    ],
    nextScene: 'act3_17_void_3'
  },
  {
    id: 'act3_17_void_3',
    act: 3,
    chapter: 17,
    background: 'void',
    speaker: 'void_entity',
    text: [
      '*「Die Inquisitorin trägt ein Artefakt. Es ist... interessant.」*',
      '',
      '*「Ein Fragment der ursprünglichen Architektur. Ein Stück des Quellcodes.」*',
      '',
      '*「Wenn du es nimmst... könntest du die Wahrheit schneller finden.」*'
    ],
    nextScene: 'act3_17_void_4'
  },
  {
    id: 'act3_17_void_4',
    act: 3,
    chapter: 17,
    background: 'void',
    text: [
      '"Warum hilfst du mir? Was willst du wirklich?"',
      '',
      '*「Eine faire Frage.」*',
      '',
      '*「Sagen wir... ich bin an deinem Erfolg interessiert. Das System, das diese Welt kontrolliert — es hält auch mich gefangen.」*',
      '',
      '*「Wir haben einen gemeinsamen Feind, du und ich.」*'
    ],
    nextScene: 'act3_17_void_5'
  },
  {
    id: 'act3_17_void_5',
    act: 3,
    chapter: 17,
    background: 'void',
    text: [
      '*Die Zeit begann wieder zu fließen — langsam, wie Honig.*',
      '',
      '*Ich hatte eine Entscheidung zu treffen.*'
    ],
    choices: [
      {
        id: 'steal_artifact',
        text: '[ Das Artefakt stehlen ]',
        nextScene: 'act3_17_steal',
        effects: { alignment: { light: -5 } }
      },
      {
        id: 'escape_only',
        text: '[ Nur fliehen — dem Void misstrauen ]',
        nextScene: 'act3_17_escape',
        effects: { alignment: { light: 3 } }
      },
      {
        id: 'confront_helena',
        text: '[ Helena konfrontieren — die Wahrheit über die Inquisition enthüllen ]',
        nextScene: 'act3_17_confront',
        effects: { alignment: { order: 3 } }
      }
    ]
  },
  {
    id: 'act3_17_caught',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Die Soldaten umzingelten mich. Speere, Schwerter, Magie — alle auf mich gerichtet.*',
      '',
      '*Helena trat vor, ihr Schwert an meiner Kehle.*',
      '',
      '"Du hast meinen Bruder blamiert. Die Akademie zerstört. Hunderte getötet."',
      '',
      '"Du wirst brennen, Ketzer."'
    ],
    nextScene: 'act3_17_captured'
  },
  {
    id: 'act3_17_steal',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Die Zeit floss wieder normal.*',
      '',
      '*Aber ich war nicht mehr dort, wo Helena mich erwartete.*',
      '',
      '*[VOID SHIFT] hatte mich direkt hinter sie gebracht. Meine Hand griff nach dem Amulett an ihrer Brust — ein goldenes Relikt mit einem pulsierenden Kristall.*'
    ],
    nextScene: 'act3_17_steal_2'
  },
  {
    id: 'act3_17_steal_2',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '"WAS—?!"',
      '',
      '*Die Kette riss. Das Amulett war in meiner Hand.*',
      '',
      '*Und dann spürte ich es — eine Welle von Wissen, die durch meinen Geist flutete.*'
    ],
    nextScene: 'act3_17_artifact'
  },
  {
    id: 'act3_17_escape',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Die Zeit floss wieder.*',
      '',
      '*Ich nutzte den Moment der Verwirrung, um durch die Linien der Soldaten zu gleiten. [NULL] versteckte mich, während [VOID STEP] mich von Schatten zu Schatten trug.*',
      '',
      '*Innerhalb von Sekunden war ich einen Kilometer entfernt.*'
    ],
    nextScene: 'act3_17_safe'
  },
  {
    id: 'act3_17_confront',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Die Zeit normalisierte sich.*',
      '',
      '*Ich deaktivierte [NULL] und stand vor Helena, meine Hände erhoben.*',
      '',
      '"Warte. Bevor du mich tötest — es gibt etwas, das du wissen solltest."'
    ],
    nextScene: 'act3_17_confront_2'
  },
  {
    id: 'act3_17_confront_2',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    speaker: 'helena',
    text: [
      '*Helena zögerte, ihr Schwert noch erhoben.*',
      '',
      '"Sprich schnell, Ketzer. Meine Geduld ist begrenzt."',
      '',
      '"Dein Bruder. Mordecai. Weißt du, warum er wirklich an der Akademie war?"'
    ],
    nextScene: 'act3_17_confront_3'
  },
  {
    id: 'act3_17_confront_3',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '"Er suchte nach etwas. Einem Artefakt unter der Akademie. Und als er es nicht fand..."',
      '',
      '*Ich zeigte auf die brennenden Überreste am Horizont.*',
      '',
      '"Er hat den Dungeon-Ausbruch verursacht. Absichtlich. Hunderte sind gestorben, weil dein Bruder einen Machtkampf verloren hat."'
    ],
    nextScene: 'act3_17_confront_4'
  },
  {
    id: 'act3_17_confront_4',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    speaker: 'helena',
    text: [
      '*Helena\' Augen weiteten sich. Für einen Moment sah ich Zweifel.*',
      '',
      '"Lügen. Du versuchst nur, Zeit zu gewinnen."',
      '',
      '"Dann überprüfe es. Frag ihn. Schau ihm in die Augen, wenn er antwortet."',
      '',
      '*Ich aktivierte [NULL] und verschwand, bevor sie reagieren konnte.*'
    ],
    nextScene: 'act3_17_safe'
  },
  {
    id: 'act3_17_artifact',
    act: 3,
    chapter: 17,
    background: 'void',
    special: 'glitch',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ⚠ ARTIFACT INTERFACE DETECTED                      │',
      '│                                                     │',
      '│ Item: [GENESIS FRAGMENT - ALPHA]                   │',
      '│ Origin: ARCHITECT TECHNOLOGY                        │',
      '│                                                     │',
      '│ Function: Low-level system access                   │',
      '│                                                     │',
      '│ WARNING: Integration may cause                      │',
      '│          unpredictable effects                      │',
      '│                                                     │',
      '│ > [INTEGRATE ARTIFACT]                              │',
      '│ > [ANALYZE ONLY]                                    │',
      '└─────────────────────────────────────────────────────┘'
    ],
    choices: [
      {
        id: 'integrate_artifact',
        text: '[ Artefakt integrieren ]',
        nextScene: 'act3_17_integrate',
        effects: { alignment: { light: -3, order: -5 } }
      },
      {
        id: 'analyze_artifact',
        text: '[ Nur analysieren ]',
        nextScene: 'act3_17_analyze',
        effects: { alignment: { order: 3 } }
      }
    ]
  },
  {
    id: 'act3_17_integrate',
    act: 3,
    chapter: 17,
    background: 'void',
    special: 'system_glitch',
    text: [
      '*Das Artefakt verschmolz mit meinem System-Interface.*',
      '',
      '*Schmerz. Wie ein Blitz durch meinen Geist.*',
      '',
      '*Und dann... Klarheit.*'
    ],
    nextScene: 'act3_17_integrate_2'
  },
  {
    id: 'act3_17_integrate_2',
    act: 3,
    chapter: 17,
    background: 'void',
    special: 'skill_unlock',
    speaker: 'system',
    skillName: 'ARCHITECT ACCESS - ALPHA',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ★ NEW ABILITY UNLOCKED ★                           │',
      '│                                                     │',
      '│ [ARCHITECT ACCESS - ALPHA]                          │',
      '│                                                     │',
      '│ "Touch the source code."                            │',
      '│                                                     │',
      '│ Grants limited access to world parameters.          │',
      '│ Can view hidden information.                        │',
      '│ Can modify minor environmental variables.           │',
      '│                                                     │',
      '│ ⚠ Warning: Each use attracts ATTENTION              │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_17_safe'
  },
  {
    id: 'act3_17_analyze',
    act: 3,
    chapter: 17,
    background: 'cave',
    text: [
      '*Ich untersuchte das Artefakt vorsichtig, ohne es zu aktivieren.*',
      '',
      '*Es war alt. Älter als diese Welt selbst.*',
      '',
      '*Die Runen darauf... sie waren kein Zauber. Sie waren Code. Maschinencode, geschrieben in einer Sprache, die ich fast verstehen konnte.*'
    ],
    nextScene: 'act3_17_analyze_2'
  },
  {
    id: 'act3_17_analyze_2',
    act: 3,
    chapter: 17,
    background: 'cave',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [ARTIFACT ANALYSIS COMPLETE]                        │',
      '│                                                     │',
      '│ The Genesis Fragment is a key.                      │',
      '│ There are 7 fragments in total.                     │',
      '│ Together, they grant access to:                     │',
      '│                                                     │',
      '│ [THE CORE] - System Administration Hub              │',
      '│                                                     │',
      '│ Current Fragments Located: 1/7                      │',
      '│ Known Fragment Holders:                             │',
      '│   > Church of Light (2 fragments)                   │',
      '│   > Shadow Emperor (1 fragment)                     │',
      '│   > Unknown (3 fragments)                           │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_17_safe'
  },
  {
    id: 'act3_17_captured',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Ketten. Dunkelheit. Der Geruch von Blut und Rost.*',
      '',
      '*Ich war in einer Zelle. Die Wände waren mit anti-magischen Runen bedeckt.*',
      '',
      '*[NULL] funktionierte nicht. [VOID SHIFT] funktionierte nicht. Selbst das System-Interface war... gedämpft.*'
    ],
    nextScene: 'act3_17_captured_2'
  },
  {
    id: 'act3_17_captured_2',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Die Tür öffnete sich. Helena trat ein.*',
      '',
      '"Die Hinrichtung ist in drei Tagen. Öffentlich, in der Hauptstadt."',
      '',
      '*Sie betrachtete mich mit kalten Augen.*',
      '',
      '"Mein Bruder wollte dich sofort töten. Aber der Hohe Rat will ein Exempel statuieren."'
    ],
    nextScene: 'act3_17_captured_3'
  },
  {
    id: 'act3_17_captured_3',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    speaker: 'helena',
    text: [
      '"Ich habe eine Frage. Bevor du stirbst."',
      '',
      '*Sie kniete sich vor mich.*',
      '',
      '"Die Dinge, die du in der Akademie getan hast... die Macht, die du gezeigt hast. Woher kommt sie wirklich?"'
    ],
    choices: [
      {
        id: 'tell_truth_prison',
        text: '[ Die Wahrheit sagen — über das System, die Simulation, alles ]',
        nextScene: 'act3_17_prison_truth',
        effects: { alignment: { light: 5 } }
      },
      {
        id: 'stay_silent_prison',
        text: '[ Schweigen ]',
        nextScene: 'act3_17_prison_silent'
      },
      {
        id: 'mock_helena',
        text: '[ Sie verspotten — "Du würdest es nicht verstehen" ]',
        nextScene: 'act3_17_prison_mock',
        effects: { alignment: { light: -3 } }
      }
    ]
  },
  {
    id: 'act3_17_prison_truth',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '"Diese Welt... ist nicht real. Nicht so, wie du denkst."',
      '',
      '*Helena runzelte die Stirn.*',
      '',
      '"Wir existieren in einer Art... Simulation. Erschaffen von Wesen, die ihr die Architekten nennen würdet. Das System, das mir meine Macht gibt — es ist ein Fehler in dieser Simulation. Ein Bug."'
    ],
    nextScene: 'act3_17_prison_truth_2'
  },
  {
    id: 'act3_17_prison_truth_2',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    speaker: 'helena',
    text: [
      '*Lange Stille.*',
      '',
      '"Du bist wahnsinnig."',
      '',
      '"Bin ich? Dein Amulett — das Fragment, das du trägst. Hast du dich nie gefragt, woher es wirklich kommt? Warum es Dinge kann, die keine andere Magie kann?"',
      '',
      '*Ihre Hand griff unwillkürlich zu dem Amulett.*'
    ],
    nextScene: 'act3_17_prison_resolve'
  },
  {
    id: 'act3_17_prison_silent',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Ich sagte nichts. Sah sie nur an.*',
      '',
      '*Helena stand auf, ihre Miene hart.*',
      '',
      '"Wie du willst. In drei Tagen bist du tot."',
      '',
      '*Die Tür schloss sich hinter ihr.*'
    ],
    nextScene: 'act3_17_prison_resolve'
  },
  {
    id: 'act3_17_prison_mock',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Ich lachte.*',
      '',
      '"Du würdest es nicht verstehen. Dein Verstand ist zu klein, zu begrenzt. Du siehst nur, was die Kirche dich sehen lässt."',
      '',
      '*Helena schlug mich. Hart.*',
      '',
      '"Genieße deine letzten Tage, Ketzer."'
    ],
    nextScene: 'act3_17_prison_resolve'
  },
  {
    id: 'act3_17_prison_resolve',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Stunden vergingen. Oder Tage. In dieser Zelle war Zeit bedeutungslos.*',
      '',
      '*Aber tief in meinem Inneren spürte ich etwas. Das System war nicht völlig blockiert — nur... eingeschränkt.*',
      '',
      '*Und dann hörte ich eine vertraute Stimme.*'
    ],
    nextScene: 'act3_17_rescue'
  },
  {
    id: 'act3_17_rescue',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    speaker: 'zephyr',
    text: [
      '*Ein Flüstern durch die Wand.*',
      '',
      '"Null? Bist du da?"',
      '',
      '*Zephyr.*',
      '',
      '"Der Schatten führt uns alle zusammen. Bereite dich vor. Bei Mitternacht."'
    ],
    nextScene: 'act3_17_rescue_2'
  },
  {
    id: 'act3_17_rescue_2',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    text: [
      '*Mitternacht kam.*',
      '',
      '*Eine Explosion erschütterte das Gebäude. Die anti-magischen Runen flackerten.*',
      '',
      '*Und in diesem Moment der Schwäche...*'
    ],
    nextScene: 'act3_17_rescue_3'
  },
  {
    id: 'act3_17_rescue_3',
    act: 3,
    chapter: 17,
    background: 'dungeon_cell',
    special: 'glitch',
    text: [
      '*[NULL] aktivierte sich.*',
      '',
      '*Die Ketten... sie konnten mich nicht mehr sehen. Ich war nichts. Weniger als nichts.*',
      '',
      '*Ich glitt durch die Gitterstäbe wie ein Schatten.*'
    ],
    nextScene: 'act3_17_safe'
  },
  {
    id: 'act3_17_safe',
    act: 3,
    chapter: 17,
    background: 'forest_night',
    text: [
      '*Ein verstecktes Lager, tief im Wald.*',
      '',
      '*Die Custodes Umbrae hatten sich neu formiert. Reynard, Zephyr, und... andere. Gesichter, die ich nicht kannte. Menschen, die alles verloren hatten.*',
      '',
      '*Alle wegen der Inquisition.*'
    ],
    nextScene: 'act3_17_camp'
  },
  {
    id: 'act3_17_camp',
    act: 3,
    chapter: 17,
    background: 'camp_night',
    speaker: 'reynard',
    text: [
      '*Reynard trat vor mich.*',
      '',
      '"Du hast überlebt. Gut."',
      '',
      '"Was jetzt? Die Inquisition wird nicht aufhören, uns zu jagen."',
      '',
      '"Dann hören wir auf, gejagt zu werden."'
    ],
    nextScene: 'act3_17_camp_2'
  },
  {
    id: 'act3_17_camp_2',
    act: 3,
    chapter: 17,
    background: 'camp_night',
    text: [
      '*Reynard hob eine Augenbraue.*',
      '',
      '"Du meinst...?"',
      '',
      '"Es ist Zeit, selbst zu jagen. Die Inquisition hat Geheimnisse. Genesis-Fragmente. Und die Wahrheit über diese Welt."',
      '',
      '*Ich stand auf.*',
      '',
      '"Es ist Zeit für Antworten."'
    ],
    nextScene: 'act3_17_end'
  },
  {
    id: 'act3_17_end',
    act: 3,
    chapter: 17,
    background: 'camp_night',
    special: 'chapter_end',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│         「 KAPITEL 17 ABGESCHLOSSEN 」              │',
      '│                                                     │',
      '│  Du bist nicht länger ein Flüchtling.              │',
      '│  Du bist ein Revolutionär.                         │',
      '│                                                     │',
      '│  Die Jagd beginnt.                                  │',
      '│                                                     │',
      '│  Kapitel 18: RESISTANCE.FORM() — Der Widerstand    │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_chapter18_start'
  },

  // ===== KAPITEL 18: RESISTANCE.FORM() =====
  {
    id: 'act3_chapter18_start',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    special: 'chapter_title',
    text: [
      '「 KAPITEL 18 」',
      '',
      'RESISTANCE.FORM() — Der Widerstand formiert sich'
    ],
    nextScene: 'act3_18_1'
  },
  {
    id: 'act3_18_1',
    act: 3,
    chapter: 18,
    background: 'camp_day',
    text: [
      '*Zwei Wochen später.*',
      '',
      '*Das Lager war gewachsen. Was einst ein Dutzend Flüchtlinge waren, war nun eine kleine Armee geworden.*',
      '',
      '*Ehemalige Akademie-Studenten. Desertierte Soldaten. Bauern, deren Dörfer von der Inquisition niedergebrannt wurden. Magier, die als Ketzer gebrandmarkt wurden.*'
    ],
    nextScene: 'act3_18_2'
  },
  {
    id: 'act3_18_2',
    act: 3,
    chapter: 18,
    background: 'camp_day',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [FACTION STATUS]                        │',
      '│                                         │',
      '│ Name: Custodes Umbrae (Shadow Guard)    │',
      '│ Members: 147                            │',
      '│ Combat Ready: 89                        │',
      '│ Mages: 34                               │',
      '│                                         │',
      '│ Territory: Eastern Wildlands            │',
      '│ Resources: LOW                          │',
      '│ Morale: MODERATE                        │',
      '│                                         │',
      '│ Threat Level to Inquisition: GROWING    │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_3'
  },
  {
    id: 'act3_18_3',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '*Das Kriegszelt war voll. Die Anführer des Widerstands hatten sich versammelt.*',
      '',
      '*Reynard stand an einer Karte des Kontinents. Rote Markierungen zeigten Inquisitions-Stellungen.*',
      '',
      '"Wir haben ein Problem. Mehrere, eigentlich."'
    ],
    nextScene: 'act3_18_4'
  },
  {
    id: 'act3_18_4',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    speaker: 'reynard',
    text: [
      '"Erstens: Vorräte. Wir haben genug für vielleicht zwei Wochen."',
      '',
      '"Zweitens: Die Inquisition verstärkt ihre Patrouillen. Sie werden uns früher oder später finden."',
      '',
      '"Drittens..."',
      '',
      '*Er warf einen Blick zu mir.*',
      '',
      '"Gerüchte verbreiten sich. Über einen Ketzer mit unmöglichen Kräften. Die Menschen haben Angst — aber auch Hoffnung."'
    ],
    nextScene: 'act3_18_5'
  },
  {
    id: 'act3_18_5',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    speaker: 'zephyr',
    text: [
      '*Zephyr trat vor.*',
      '',
      '"Wir brauchen einen Sieg. Etwas, das zeigt, dass die Inquisition verwundbar ist."',
      '',
      '"Es gibt einen Versorgungskonvoi. Übermorgen passiert er den Blutpass. Gold, Waffen, Vorräte..."',
      '',
      '"Und ein Genesis-Fragment."'
    ],
    nextScene: 'act3_18_6'
  },
  {
    id: 'act3_18_6',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '*Alle Augen richteten sich auf mich.*',
      '',
      '*Ein Genesis-Fragment. Das zweite, das ich finden könnte.*',
      '',
      '*Aber ein Konvoi bedeutete Soldaten. Viele Soldaten. Und wahrscheinlich einen Inquisitor.*'
    ],
    choices: [
      {
        id: 'plan_ambush',
        text: '[ Einen Hinterhalt planen — klassische Guerilla-Taktik ]',
        nextScene: 'act3_18_ambush_plan'
      },
      {
        id: 'plan_stealth',
        text: '[ Infiltration — ich stehle das Fragment, während sie abgelenkt sind ]',
        nextScene: 'act3_18_stealth_plan'
      },
      {
        id: 'plan_diplomacy',
        text: '[ Verhandlung — es gibt immer Leute, die man kaufen kann ]',
        nextScene: 'act3_18_diplomacy_plan'
      }
    ]
  },
  {
    id: 'act3_18_ambush_plan',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '"Klassischer Hinterhalt. Wir blockieren den Pass, greifen von beiden Seiten an."',
      '',
      '*Reynard nickte.*',
      '',
      '"Riskant, aber effektiv. Wir hätten den Überraschungsmoment."',
      '',
      '"Allerdings..."',
      '',
      '*Er deutete auf die Karte.*',
      '',
      '"Wenn wir Verluste erleiden, können wir sie nicht ersetzen."'
    ],
    nextScene: 'act3_18_plan_set'
  },
  {
    id: 'act3_18_stealth_plan',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '"Ich gehe allein. [NULL] kann mich unsichtbar machen. Ich schleiche mich ein, nehme das Fragment, und verschwinde."',
      '',
      '*Zephyr schüttelte den Kopf.*',
      '',
      '"Zu riskant. Was, wenn sie anti-Tarnungs-Artefakte haben wie Helena?"',
      '',
      '"Dann improvisiere ich."'
    ],
    nextScene: 'act3_18_plan_set'
  },
  {
    id: 'act3_18_diplomacy_plan',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '"Nicht jeder in der Inquisition ist ein Fanatiker. Es gibt Söldner, korrupte Offiziere..."',
      '',
      '*Eine neue Stimme sprach.*',
      '',
      '"Der junge Mann hat recht."',
      '',
      '*Eine Frau trat aus den Schatten. Älter, mit grauen Strähnen in ihrem dunklen Haar.*'
    ],
    nextScene: 'act3_18_thalia'
  },
  {
    id: 'act3_18_thalia',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM SCAN]                           │',
      '│                                         │',
      '│ Name: Thalia Shadowmend                 │',
      '│ Level: 67                               │',
      '│ Class: Shadow Broker                    │',
      '│                                         │',
      '│ Former Position: Royal Spymaster        │',
      '│                                         │',
      '│ Note: Information dealer. Vast network  │',
      '│       of contacts in all factions.      │',
      '│                                         │',
      '│ Trust Level: UNKNOWN                    │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_thalia_2'
  },
  {
    id: 'act3_18_thalia_2',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    speaker: 'thalia',
    text: [
      '"Ich kenne jemanden im Konvoi. Einen Hauptmann, der seine Seele für den richtigen Preis verkaufen würde."',
      '',
      '"Für zweitausend Gold und sichere Passage könnte er... einen Unfall arrangieren."',
      '',
      '*Sie lächelte kalt.*',
      '',
      '"Die Frage ist: Vertraust du mir?"'
    ],
    nextScene: 'act3_18_plan_set'
  },
  {
    id: 'act3_18_plan_set',
    act: 3,
    chapter: 18,
    background: 'war_tent',
    text: [
      '*Nach stundenlanger Planung war der Plan festgelegt.*',
      '',
      '*Wir würden eine Kombination aus allen Ansätzen nutzen:*',
      '*— Thalia würde ihren Kontakt aktivieren*',
      '*— Ich würde mich einschleichen, während Chaos herrschte*',
      '*— Reynards Truppen würden als Ablenkung dienen*'
    ],
    nextScene: 'act3_18_night_before'
  },
  {
    id: 'act3_18_night_before',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    text: [
      '*Die Nacht vor der Operation.*',
      '',
      '*Ich saß allein am Lagerfeuer. Die Sterne waren klar — in dieser Welt gab es keine Lichtverschmutzung.*',
      '',
      '*Zephyr setzte sich neben mich.*'
    ],
    nextScene: 'act3_18_zephyr_talk'
  },
  {
    id: 'act3_18_zephyr_talk',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    speaker: 'zephyr',
    text: [
      '"Kannst du nicht schlafen?"',
      '',
      '"Zu viele Gedanken."',
      '',
      '*Er nickte verstehend.*',
      '',
      '"Ich wollte dir etwas zeigen. Etwas, das ich im Archiv der Akademie gefunden habe, bevor alles zusammenbrach."'
    ],
    nextScene: 'act3_18_zephyr_scroll'
  },
  {
    id: 'act3_18_zephyr_scroll',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    text: [
      '*Er zog eine alte Schriftrolle hervor.*',
      '',
      '*Die Symbole darauf... sie waren dieselben wie auf dem Genesis-Fragment.*',
      '',
      '"Was ist das?"',
      '',
      '"Eine Prophezeiung. Oder vielleicht ein Entwicklerprotokoll — wenn das, was du über die Welt sagst, stimmt."'
    ],
    nextScene: 'act3_18_prophecy'
  },
  {
    id: 'act3_18_prophecy',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [ANCIENT TEXT DECODED]                              │',
      '│                                                     │',
      '│ "When the Null awakens within the System,          │',
      '│  the chains of creation shall tremble.              │',
      '│                                                     │',
      '│  Seven keys to open the door.                       │',
      '│  Seven sins to pay the price.                       │',
      '│  Seven worlds to burn or save.                      │',
      '│                                                     │',
      '│  The Forgotten One shall choose:                    │',
      '│  To break the wheel, or become it."                 │',
      '│                                                     │',
      '│ [PROPHECY LOGGED]                                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_prophecy_2'
  },
  {
    id: 'act3_18_prophecy_2',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    text: [
      '"Sieben Schlüssel..."',
      '',
      '*Die Genesis-Fragmente. Es waren sieben.*',
      '',
      '"Sieben Sünden. Sieben Welten."',
      '',
      '*Was bedeutete das? War diese Welt nur eine von vielen?*'
    ],
    nextScene: 'act3_18_prophecy_3'
  },
  {
    id: 'act3_18_prophecy_3',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    speaker: 'zephyr',
    text: [
      '"Es gibt mehr. Auf der Rückseite."',
      '',
      '*Er drehte die Schriftrolle um.*',
      '',
      '"Das ist eine Karte. Eine Karte, die Orte zeigt, die auf keiner anderen Karte existieren."',
      '',
      '"Einschließlich eines Ortes namens... CORE."'
    ],
    nextScene: 'act3_18_prophecy_4'
  },
  {
    id: 'act3_18_prophecy_4',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    text: [
      '*CORE. Das System-Administrationszentrum, das das Genesis-Fragment erwähnt hatte.*',
      '',
      '*Der Ort, von dem aus diese ganze Welt kontrolliert wurde.*',
      '',
      '*"Das Rad brechen oder es werden."*',
      '',
      '*Was würde ich wählen, wenn die Zeit kam?*'
    ],
    choices: [
      {
        id: 'choice_break',
        text: '[ Das System zerstören — Freiheit für alle, egal die Kosten ]',
        nextScene: 'act3_18_choice_made',
        effects: { alignment: { order: -5 } }
      },
      {
        id: 'choice_control',
        text: '[ Das System übernehmen — eine bessere Welt erschaffen ]',
        nextScene: 'act3_18_choice_made',
        effects: { alignment: { order: 5 } }
      },
      {
        id: 'choice_unsure',
        text: '[ Ich weiß es noch nicht — erst mehr Informationen sammeln ]',
        nextScene: 'act3_18_choice_made'
      }
    ]
  },
  {
    id: 'act3_18_choice_made',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    text: [
      '*Die Gedanken wirbelten durch meinen Kopf, aber ich schob sie beiseite.*',
      '',
      '*Zuerst der Konvoi. Dann die Genesis-Fragmente. Dann... würde ich sehen.*',
      '',
      '*"Schlaf ein wenig," sagte Zephyr. "Morgen wird lang."*'
    ],
    nextScene: 'act3_18_convoy_day'
  },
  {
    id: 'act3_18_convoy_day',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*Der Blutpass.*',
      '',
      '*Eine enge Schlucht zwischen zwei Bergriesen, so benannt wegen der zahllosen Schlachten, die hier geschlagen worden waren.*',
      '',
      '*Ich lag auf einem Felsvorsprung, [NULL] aktiv, und beobachtete die Straße unter mir.*'
    ],
    nextScene: 'act3_18_convoy_approach'
  },
  {
    id: 'act3_18_convoy_approach',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*Der Konvoi erschien.*',
      '',
      '*Fünf Wagen. Mindestens fünfzig Soldaten. Zwei Ritter in goldener Rüstung an der Spitze.*',
      '',
      '*Und in der Mitte — eine schwarze Kutsche mit versiegelten Fenstern. Das Fragment musste dort sein.*'
    ],
    nextScene: 'act3_18_convoy_scan'
  },
  {
    id: 'act3_18_convoy_scan',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [CONVOY ANALYSIS]                                   │',
      '│                                                     │',
      '│ Soldiers: 52                                        │',
      '│ Knights: 2 (Level 45-50)                            │',
      '│ Mages: 4 (Level 30-40)                              │',
      '│                                                     │',
      '│ ⚠ DETECTED: Inquisitor Presence                     │',
      '│ Identity: Marcus Vex (Mordecai\'s Son)               │',
      '│ Level: 58                                           │',
      '│ Class: Divine Arbiter                               │',
      '│                                                     │',
      '│ ⚠ High-value target in sealed carriage              │',
      '│ ⚠ Genesis Fragment signature detected               │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_convoy_start'
  },
  {
    id: 'act3_18_convoy_start',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*Marcus Vex. Mordecais Sohn. Ein weiteres Mitglied der Vex-Familie.*',
      '',
      '*Die Dinge wurden... kompliziert.*',
      '',
      '*Aber dann — wie geplant — begann das Chaos.*'
    ],
    nextScene: 'act3_18_chaos_begins'
  },
  {
    id: 'act3_18_chaos_begins',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*BOOM.*',
      '',
      '*Der vorderste Wagen explodierte. Thalias Kontakt hatte geliefert.*',
      '',
      '*Soldaten schrien, rannten durcheinander. Die Ritter versuchten, Ordnung zu schaffen.*',
      '',
      '*Und dann kamen Reynards Bogenschützen.*'
    ],
    nextScene: 'act3_18_battle'
  },
  {
    id: 'act3_18_battle',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*Pfeile regneten von den Klippen. Soldaten fielen.*',
      '',
      '*Marcus Vex brüllte Befehle, sein heiliges Schwert flammend.*',
      '',
      '"ZEIGT EUCH, FEIGLINGE!"',
      '',
      '*Ich nutzte das Chaos. [VOID STEP] trug mich von Schatten zu Schatten, näher an die schwarze Kutsche.*'
    ],
    nextScene: 'act3_18_infiltrate'
  },
  {
    id: 'act3_18_infiltrate',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '*Ich war drin.*',
      '',
      '*Die Kutsche war größer von innen als von außen — Raumdimensionsmagie. Regale voller Artefakte, Kisten mit Gold.*',
      '',
      '*Und auf einem Altar in der Mitte...*'
    ],
    nextScene: 'act3_18_fragment'
  },
  {
    id: 'act3_18_fragment',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [ARTIFACT DETECTED]                                 │',
      '│                                                     │',
      '│ Item: GENESIS FRAGMENT - BETA                       │',
      '│                                                     │',
      '│ This fragment grants:                               │',
      '│ > Enhanced system perception                        │',
      '│ > Ability to see "hidden" entities                  │',
      '│ > Basic timeline awareness                          │',
      '│                                                     │',
      '│ Combined with Alpha Fragment:                       │',
      '│ > Unlocks [TIMELINE VIEW] ability                   │',
      '│                                                     │',
      '│ > [TAKE FRAGMENT]                                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_take_fragment'
  },
  {
    id: 'act3_18_take_fragment',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '*Ich griff nach dem Fragment.*',
      '',
      '*Und die Welt...*'
    ],
    nextScene: 'act3_18_vision'
  },
  {
    id: 'act3_18_vision',
    act: 3,
    chapter: 18,
    background: 'void',
    special: 'glitch',
    text: [
      '*...zersplitterte.*',
      '',
      '*Ich sah — Zeitlinien. Hunderte von ihnen. Tausende.*',
      '',
      '*Versionen von mir, die andere Entscheidungen getroffen hatten. Versionen, die gestorben waren. Versionen, die zur Dunkelheit gefallen waren. Versionen, die zu Helden wurden.*',
      '',
      '*Alle gleichzeitig. Alle real.*'
    ],
    nextScene: 'act3_18_vision_2'
  },
  {
    id: 'act3_18_vision_2',
    act: 3,
    chapter: 18,
    background: 'void',
    special: 'skill_unlock',
    skillName: 'TIMELINE VIEW',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ★ NEW ABILITY UNLOCKED ★                           │',
      '│                                                     │',
      '│ [TIMELINE VIEW]                                     │',
      '│                                                     │',
      '│ "See the branches of possibility."                  │',
      '│                                                     │',
      '│ Allows glimpses of alternate timelines.             │',
      '│ Can predict likely outcomes of decisions.           │',
      '│ May reveal "best" paths... or traps.                │',
      '│                                                     │',
      '│ ⚠ Warning: Some things are better left unseen       │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_18_reality_return'
  },
  {
    id: 'act3_18_reality_return',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '*Ich war wieder in der Kutsche. Das Fragment pulsierte in meiner Hand.*',
      '',
      '*Aber ich war nicht allein.*',
      '',
      '*Die Tür flog auf. Marcus Vex stand dort, sein Schwert erhoben, heiliges Feuer in seinen Augen.*',
      '',
      '"DU."'
    ],
    nextScene: 'act3_18_marcus_confront'
  },
  {
    id: 'act3_18_marcus_confront',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    speaker: 'marcus',
    text: [
      '"Der Ketzer. Der Mörder. Der Mann, der die Akademie zerstört hat."',
      '',
      '*Er trat ein, sein Schwert auf mich gerichtet.*',
      '',
      '"Mein Vater will dich lebendig. Aber Unfälle passieren."'
    ],
    nextScene: 'act3_18_marcus_fight'
  },
  {
    id: 'act3_18_marcus_fight',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '*Er war schnell. Schneller als Helena.*',
      '',
      '*Sein Schwert schnitt durch die Luft, wo ich einen Moment zuvor gewesen war. [VOID STEP] rettete mich — kaum.*',
      '',
      '*Aber in diesem beengten Raum konnte ich nicht kämpfen. Nicht gegen ihn.*'
    ],
    choices: [
      {
        id: 'fight_marcus',
        text: '[ Kämpfen — [REALITY BREAK] einsetzen ]',
        nextScene: 'act3_18_fight_choice',
        effects: { alignment: { order: -5 } }
      },
      {
        id: 'escape_marcus',
        text: '[ Fliehen — das Fragment ist wichtiger als ein Sieg ]',
        nextScene: 'act3_18_escape_choice'
      },
      {
        id: 'talk_marcus',
        text: '[ Reden — Zeit gewinnen ]',
        nextScene: 'act3_18_talk_choice'
      }
    ]
  },
  {
    id: 'act3_18_fight_choice',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    special: 'system_glitch',
    text: [
      '*Keine Zeit für Subtilität.*',
      '',
      '*[REALITY BREAK].*',
      '',
      '*Die Kutsche explodierte. Nicht mit Feuer — mit Nichts. Die Realität selbst zerbrach um uns herum.*'
    ],
    nextScene: 'act3_18_fight_result'
  },
  {
    id: 'act3_18_fight_result',
    act: 3,
    chapter: 18,
    background: 'mountain_pass',
    text: [
      '*Marcus wurde zurückgeschleudert. Seine heilige Rüstung schützte ihn — aber nicht vollständig.*',
      '',
      '*Blut lief aus seiner Nase. Seine Augen waren weit aufgerissen.*',
      '',
      '"W-was zur Hölle BIST du?!"',
      '',
      '*Ich sagte nichts. Aktivierte [NULL] und verschwand.*'
    ],
    nextScene: 'act3_18_aftermath'
  },
  {
    id: 'act3_18_escape_choice',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '*Ich hatte keine Zeit für einen Kampf.*',
      '',
      '*[VOID SHIFT] — die Welt fror ein. Ich glitt an Marcus vorbei, durch die Kutschenwand, und war verschwunden.*',
      '',
      '*Als die Zeit wieder floss, war ich bereits hundert Meter entfernt.*'
    ],
    nextScene: 'act3_18_aftermath'
  },
  {
    id: 'act3_18_talk_choice',
    act: 3,
    chapter: 18,
    background: 'carriage_interior',
    text: [
      '"Warte. Bevor du mich tötest — weißt du, was das hier wirklich ist?"',
      '',
      '*Ich hielt das Fragment hoch.*',
      '',
      '"Dein Vater weiß es. Die Kirche weiß es. Aber du? Bist du nur ein weiterer Bauer?"',
      '',
      '*Marcus zögerte — nur einen Moment.*',
      '',
      '*Genug für [VOID STEP].*'
    ],
    nextScene: 'act3_18_aftermath'
  },
  {
    id: 'act3_18_aftermath',
    act: 3,
    chapter: 18,
    background: 'forest_day',
    text: [
      '*Ich traf die anderen am vereinbarten Treffpunkt.*',
      '',
      '*Reynard war verwundet, aber lebte. Zephyr hatte mehrere Soldaten besiegt. Thalia war verschwunden — wie immer.*',
      '',
      '*Und ich hatte das Fragment.*'
    ],
    nextScene: 'act3_18_victory'
  },
  {
    id: 'act3_18_victory',
    act: 3,
    chapter: 18,
    background: 'camp_day',
    text: [
      '*Das Lager feierte — vorsichtig, leise, aber es war eine Feier.*',
      '',
      '*Wir hatten einen Sieg errungen. Vorräte. Waffen. Und ein Genesis-Fragment.*',
      '',
      '*Aber ich wusste: Das war erst der Anfang.*'
    ],
    nextScene: 'act3_18_end'
  },
  {
    id: 'act3_18_end',
    act: 3,
    chapter: 18,
    background: 'camp_night',
    special: 'chapter_end',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│         「 KAPITEL 18 ABGESCHLOSSEN 」              │',
      '│                                                     │',
      '│  Der Widerstand wächst.                             │',
      '│  Zwei Genesis-Fragmente sind in deinem Besitz.      │',
      '│                                                     │',
      '│  Aber die Vex-Familie wird nicht ruhen.             │',
      '│                                                     │',
      '│  Kapitel 19: ENEMY.OF.MY.ENEMY()                    │',
      '│              — Unerwartete Allianzen                │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_chapter19_start'
  },

  // ===== KAPITEL 19: ENEMY.OF.MY.ENEMY() =====
  {
    id: 'act3_chapter19_start',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    special: 'chapter_title',
    text: [
      '「 KAPITEL 19 」',
      '',
      'ENEMY.OF.MY.ENEMY() — Unerwartete Allianzen'
    ],
    nextScene: 'act3_19_1'
  },
  {
    id: 'act3_19_1',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    text: [
      '*Eine Woche nach dem Konvoi-Überfall.*',
      '',
      '*Die Nachricht hatte sich verbreitet. Der "Ketzer" hatte die Inquisition besiegt. Die Menschen begannen zu hoffen — und zu rebellieren.*',
      '',
      '*Aber mit der Hoffnung kam auch... unerwartete Aufmerksamkeit.*'
    ],
    nextScene: 'act3_19_2'
  },
  {
    id: 'act3_19_2',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    speaker: 'reynard',
    text: [
      '"Wir haben Besuch."',
      '',
      '*Reynard kam zu mir, sein Gesicht ernst.*',
      '',
      '"Ein Bote. Vom Schattenkaiser selbst."',
      '',
      '*Das Schattenreich. Das Land jenseits der Berge, seit Jahrhunderten der Feind des Heiligen Reichs.*'
    ],
    nextScene: 'act3_19_3'
  },
  {
    id: 'act3_19_3',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Der Bote war ein Mann mittleren Alters in schwarzer Seide. Sein Gesicht war höflich, aber seine Augen waren die eines Raubtiers.*'
    ],
    nextScene: 'act3_19_4'
  },
  {
    id: 'act3_19_4',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [SYSTEM SCAN]                                       │',
      '│                                                     │',
      '│ Name: Lord Varrik Shadowend                         │',
      '│ Level: 72                                           │',
      '│ Class: Shadow Diplomat                              │',
      '│                                                     │',
      '│ Position: Left Hand of the Shadow Emperor           │',
      '│                                                     │',
      '│ Note: Master manipulator. Has orchestrated          │',
      '│       the fall of three kingdoms.                   │',
      '│                                                     │',
      '│ ⚠ Carries a Genesis Fragment (concealed)            │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_19_5'
  },
  {
    id: 'act3_19_5',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Ein Genesis-Fragment. Er trug eines bei sich.*',
      '',
      '*Das machte ihn entweder zu einem wertvollen Verbündeten... oder einem gefährlichen Feind.*'
    ],
    nextScene: 'act3_19_6'
  },
  {
    id: 'act3_19_6',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    speaker: 'varrik',
    text: [
      '"Der berühmte Null. Oder sollte ich sagen — Kael Ashford?"',
      '',
      '*Er lächelte, als er mein Zusammenzucken sah.*',
      '',
      '"Oh ja, wir wissen, wer du bist. Woher du kommst. Was du bist."',
      '',
      '"Die Frage ist: Was wirst du werden?"'
    ],
    nextScene: 'act3_19_7'
  },
  {
    id: 'act3_19_7',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '"Was wollt ihr?"',
      '',
      '"Direkt. Gut."',
      '',
      '*Er breitete eine Karte auf dem Tisch aus.*',
      '',
      '"Wir wollen dasselbe wie ihr. Das Ende der Kirche des Lichts. Das Ende der Inquisition. Das Ende... dieser Ordnung."'
    ],
    nextScene: 'act3_19_8'
  },
  {
    id: 'act3_19_8',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    speaker: 'varrik',
    text: [
      '"Der Schattenkaiser bietet euch eine Allianz. Waffen. Gold. Truppen."',
      '',
      '"Im Gegenzug... wollen wir nur eines."',
      '',
      '*Seine Augen fixierten mich.*',
      '',
      '"Die Genesis-Fragmente, die ihr besitzt. Alle."'
    ],
    nextScene: 'act3_19_9'
  },
  {
    id: 'act3_19_9',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Natürlich. Nichts war umsonst.*',
      '',
      '*Aber wenn das Schattenreich ein Fragment hatte... und die Kirche zwei... und ich zwei...*',
      '',
      '*Das machte fünf. Wo waren die letzten zwei?*'
    ],
    choices: [
      {
        id: 'accept_alliance',
        text: '[ Allianz akzeptieren — wir brauchen Verbündete ]',
        nextScene: 'act3_19_accept',
        effects: { alignment: { light: -3 } }
      },
      {
        id: 'negotiate_alliance',
        text: '[ Verhandeln — die Fragmente sind nicht verhandelbar ]',
        nextScene: 'act3_19_negotiate'
      },
      {
        id: 'refuse_alliance',
        text: '[ Ablehnen — ich vertraue dem Schattenreich nicht ]',
        nextScene: 'act3_19_refuse',
        effects: { alignment: { light: 3 } }
      }
    ]
  },
  {
    id: 'act3_19_accept',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '"Einverstanden. Aber unter einer Bedingung."',
      '',
      '*Varrik hob eine Augenbraue.*',
      '',
      '"Wir sammeln alle Fragmente zusammen. Und wenn wir zum CORE gehen... gehe ich mit."',
      '',
      '*Er lächelte — ein gefährliches Lächeln.*',
      '',
      '"Das lässt sich arrangieren."'
    ],
    nextScene: 'act3_19_deal'
  },
  {
    id: 'act3_19_negotiate',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '"Die Fragmente behalte ich. Aber ich bin bereit, sie zu nutzen — für uns beide."',
      '',
      '*Varrik musterte mich.*',
      '',
      '"Du verstehst nicht. Die Fragmente haben keinen Wert ohne alle sieben."',
      '',
      '"Dann sollten wir sie gemeinsam suchen. Als Partner, nicht als Vasall und Herr."'
    ],
    nextScene: 'act3_19_negotiate_2'
  },
  {
    id: 'act3_19_negotiate_2',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    speaker: 'varrik',
    text: [
      '*Lange Stille.*',
      '',
      '"Du hast... Verhandlungsgeschick. Unerwartet für einen ehemaligen Büroarbeiter."',
      '',
      '"Ich lege dem Kaiser deinen Vorschlag vor. Aber ich warne dich:"',
      '',
      '"Er ist nicht bekannt für seine Geduld."'
    ],
    nextScene: 'act3_19_deal'
  },
  {
    id: 'act3_19_refuse',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '"Nein. Ich kenne die Geschichte des Schattenreichs. Ihr seid nicht besser als die Kirche."',
      '',
      '*Varrik zeigte keine Emotion.*',
      '',
      '"Bedauerlich. Aber... vielleicht ändert sich deine Meinung."',
      '',
      '"Wenn die Inquisition euch auslöscht, werden wir über eure Asche wandeln."'
    ],
    nextScene: 'act3_19_refuse_2'
  },
  {
    id: 'act3_19_refuse_2',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Er stand auf, glättete seine Robe.*',
      '',
      '"Eine letzte Information, als... Zeichen des guten Willens."',
      '',
      '"Die Kirche plant einen Kreuzzug. Tausende Soldaten marschieren bereits. In zwei Wochen werden sie hier sein."',
      '',
      '"Ich hoffe, ihr habt einen Plan."'
    ],
    nextScene: 'act3_19_new_threat'
  },
  {
    id: 'act3_19_deal',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Varrik reichte mir eine kleine schwarze Kugel.*',
      '',
      '"Ein Kommunikationsartefakt. Wenn ihr bereit seid zu handeln, aktiviert es."',
      '',
      '"Und noch etwas: Die Kirche plant einen Kreuzzug. Tausende Soldaten. Zwei Wochen."',
      '',
      '"Ihr werdet unsere Hilfe brauchen. Früher als ihr denkt."'
    ],
    nextScene: 'act3_19_new_threat'
  },
  {
    id: 'act3_19_new_threat',
    act: 3,
    chapter: 19,
    background: 'war_tent',
    text: [
      '*Nachdem Varrik gegangen war, saß ich allein im Zelt.*',
      '',
      '*Ein Kreuzzug. Tausende Soldaten. Gegen unsere paar hundert.*',
      '',
      '*Wir brauchten mehr als Verbündete. Wir brauchten ein Wunder.*'
    ],
    nextScene: 'act3_19_fragment_study'
  },
  {
    id: 'act3_19_fragment_study',
    act: 3,
    chapter: 19,
    background: 'tent_interior',
    text: [
      '*In dieser Nacht studierte ich die beiden Genesis-Fragmente.*',
      '',
      '*Sie pulsierten synchron, als wären sie Teile desselben Herzens.*',
      '',
      '*[TIMELINE VIEW] aktivierte sich von selbst. Und ich sah...*'
    ],
    nextScene: 'act3_19_vision'
  },
  {
    id: 'act3_19_vision',
    act: 3,
    chapter: 19,
    background: 'void',
    special: 'glitch',
    text: [
      '*...eine Möglichkeit.*',
      '',
      '*In einer anderen Zeitlinie hatte jemand wie ich alle Fragmente gesammelt. Er war zum CORE gegangen.*',
      '',
      '*Und er hatte die Welt... neu geschrieben.*',
      '',
      '*Aber etwas war schiefgegangen. Die neue Welt war... schlimmer.*'
    ],
    nextScene: 'act3_19_vision_2'
  },
  {
    id: 'act3_19_vision_2',
    act: 3,
    chapter: 19,
    background: 'void',
    speaker: 'void_entity',
    text: [
      '*「Du siehst die Fallstricke.」*',
      '',
      '*Die Void-Entität war wieder da.*',
      '',
      '*「Macht ohne Weisheit ist Zerstörung. Aber... es gibt einen anderen Weg.」*',
      '',
      '*「Die Fragmente können mehr als nur den CORE öffnen. Sie können... reparieren.」*'
    ],
    nextScene: 'act3_19_vision_3'
  },
  {
    id: 'act3_19_vision_3',
    act: 3,
    chapter: 19,
    background: 'void',
    text: [
      '"Reparieren? Diese Welt?"',
      '',
      '*「Diese Welt. Andere Welten. Den Code selbst.」*',
      '',
      '*「Aber zuerst musst du verstehen, was kaputt ist.」*',
      '',
      '*Die Vision änderte sich. Ich sah Orte, die ich nie besucht hatte. Ruinen einer vergessenen Zivilisation.*'
    ],
    nextScene: 'act3_19_vision_4'
  },
  {
    id: 'act3_19_vision_4',
    act: 3,
    chapter: 19,
    background: 'ancient_ruins',
    text: [
      '*「Die Architekten. Sie haben diese Welt nicht erschaffen, um Götter zu spielen.」*',
      '',
      '*「Sie flohen. Vor etwas, das ihre eigene Welt zerstört hatte.」*',
      '',
      '*„Und dieses Etwas... es ist hier. Es wartet."」*'
    ],
    nextScene: 'act3_19_vision_end'
  },
  {
    id: 'act3_19_vision_end',
    act: 3,
    chapter: 19,
    background: 'tent_interior',
    text: [
      '*Ich erwachte. Es war Morgen.*',
      '',
      '*Die Fragmente waren still, aber das Wissen blieb.*',
      '',
      '*Es gab etwas Größeres als die Inquisition. Größeres als das Schattenreich.*',
      '',
      '*Und es kam.*'
    ],
    nextScene: 'act3_19_morning'
  },
  {
    id: 'act3_19_morning',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    text: [
      '*Die nächsten Tage waren ein Wirbelwind aus Aktivität.*',
      '',
      '*Wir evakuierten das Lager, bewegten uns tiefer in die Wildnis.*',
      '',
      '*Aber dann kam eine Nachricht, die alles änderte.*'
    ],
    nextScene: 'act3_19_message'
  },
  {
    id: 'act3_19_message',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    speaker: 'zephyr',
    text: [
      '"Null! Du musst das sehen!"',
      '',
      '*Zephyr kam gerannt, ein Papier in der Hand.*',
      '',
      '"Es ist von Helena Vex. Persönlich. Keine Inquisitions-Siegel."',
      '',
      '*Ich nahm den Brief und las.*'
    ],
    nextScene: 'act3_19_letter'
  },
  {
    id: 'act3_19_letter',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    text: [
      '*"An den, der sich Null nennt.*',
      '',
      '*Ich habe getan, was du vorgeschlagen hast. Ich habe meinen Bruder gefragt.*',
      '',
      '*Er hat gelogen. Ich habe es in seinen Augen gesehen.*',
      '',
      '*Ich weiß nicht, was wahr ist. Aber ich weiß, dass etwas falsch ist.*',
      '',
      '*Triff mich. Allein. Mitternacht, bei der alten Mühle am Silberfluss.*',
      '',
      '*— H.V."*'
    ],
    nextScene: 'act3_19_decision'
  },
  {
    id: 'act3_19_decision',
    act: 3,
    chapter: 19,
    background: 'camp_day',
    text: [
      '*Helena Vex. Die Frau, die mich gefangen hatte. Die mich hinrichten wollte.*',
      '',
      '*Aber auch die Frau, die anfing zu zweifeln.*',
      '',
      '*War das eine Falle? Oder eine echte Chance?*'
    ],
    choices: [
      {
        id: 'go_alone',
        text: '[ Allein hingehen — wie sie verlangt hat ]',
        nextScene: 'act3_19_meet_alone'
      },
      {
        id: 'go_backup',
        text: '[ Hingehen, aber mit versteckter Unterstützung ]',
        nextScene: 'act3_19_meet_backup'
      },
      {
        id: 'ignore_letter',
        text: '[ Den Brief ignorieren — zu riskant ]',
        nextScene: 'act3_19_ignore'
      }
    ]
  },
  {
    id: 'act3_19_meet_alone',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '*Die alte Mühle war ein verfallenes Gebäude am Flussufer.*',
      '',
      '*Ich deaktivierte [NULL], machte mich sichtbar.*',
      '',
      '*Helena stand dort, ohne Rüstung. Nur in einfacher Kleidung. Ihr Schwert hing an ihrer Seite, aber nicht gezogen.*'
    ],
    nextScene: 'act3_19_helena_talk'
  },
  {
    id: 'act3_19_meet_backup',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '*Zephyr war in den Schatten versteckt. Reynard wartete einen Kilometer entfernt mit einer Eingreiftruppe.*',
      '',
      '*Ich deaktivierte [NULL] und trat in die offene Mühle.*',
      '',
      '*Helena war dort. Allein. Unbewaffnet — fast.*'
    ],
    nextScene: 'act3_19_helena_talk'
  },
  {
    id: 'act3_19_ignore',
    act: 3,
    chapter: 19,
    background: 'camp_night',
    text: [
      '*Ich verbrannte den Brief.*',
      '',
      '*Zu riskant. Zu offensichtlich eine Falle.*',
      '',
      '*Aber etwas in mir fragte sich, ob ich einen Fehler machte...*'
    ],
    nextScene: 'act3_19_end_ignore'
  },
  {
    id: 'act3_19_helena_talk',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    speaker: 'helena',
    text: [
      '"Du bist gekommen."',
      '',
      '"Du hast gesagt, du wüsstest die Wahrheit. Über meinen Bruder. Über die Akademie."',
      '',
      '*Sie trat näher.*',
      '',
      '"Erzähl mir alles. Und wenn du lügst... werde ich es wissen."'
    ],
    nextScene: 'act3_19_tell_truth'
  },
  {
    id: 'act3_19_tell_truth',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '*Ich erzählte ihr. Alles.*',
      '',
      '*Die Simulation. Die Architekten. Die Genesis-Fragmente. Die Wahrheit über den Dungeon-Ausbruch.*',
      '',
      '*Als ich fertig war, war sie bleich.*'
    ],
    nextScene: 'act3_19_helena_react'
  },
  {
    id: 'act3_19_helena_react',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    speaker: 'helena',
    text: [
      '"Das ist... wahnsinnig."',
      '',
      '"Aber es erklärt so vieles. Die Dinge, die nicht zusammenpassen. Die Wunder, die zu perfekt sind."',
      '',
      '*Sie lachte bitter.*',
      '',
      '"Mein ganzes Leben habe ich für die Kirche gekämpft. Und jetzt sagst du mir, dass die Götter nur... Programme sind?"'
    ],
    nextScene: 'act3_19_helena_choice'
  },
  {
    id: 'act3_19_helena_choice',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '"Ich kann dir einen Beweis geben. Schau."',
      '',
      '*Ich holte ein Genesis-Fragment hervor. Es leuchtete in meiner Hand.*',
      '',
      '*Helena starrte es an. Ihre Augen weiteten sich.*',
      '',
      '"Das ist... das gleiche Artefakt wie meines. Das ich von meinem Vater geerbt habe."'
    ],
    nextScene: 'act3_19_helena_fragment'
  },
  {
    id: 'act3_19_helena_fragment',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '*Sie zog etwas unter ihrem Hemd hervor. Ein Amulett.*',
      '',
      '*Ein Genesis-Fragment.*',
      '',
      '*Das dritte Fragment, das nicht der Kirche oder dem Schattenreich gehörte.*'
    ],
    nextScene: 'act3_19_three_fragments'
  },
  {
    id: 'act3_19_three_fragments',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [GENESIS FRAGMENT DETECTED]                         │',
      '│                                                     │',
      '│ Fragment: GAMMA                                     │',
      '│ Currently Held By: Helena Vex                       │',
      '│                                                     │',
      '│ With 3 Fragments combined:                          │',
      '│ > [SYSTEM OVERRIDE] partially unlocked              │',
      '│ > Can access "Hidden Areas" of the simulation       │',
      '│ > Can perceive the "Admin Layer"                    │',
      '│                                                     │',
      '│ Fragments Accounted For: 3/7                        │',
      '│ Remaining: Church (2), Shadow Empire (1), ??? (1)   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_19_alliance_form'
  },
  {
    id: 'act3_19_alliance_form',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    speaker: 'helena',
    text: [
      '"Ich weiß nicht, ob ich dir vertrauen kann. Aber ich weiß, dass ich meinem Bruder nicht mehr vertrauen kann."',
      '',
      '"Was auch immer die Wahrheit ist — ich will sie wissen."',
      '',
      '*Sie streckte mir die Hand hin.*',
      '',
      '"Feinde meines Feindes. Zumindest für jetzt."'
    ],
    choices: [
      {
        id: 'shake_hand',
        text: '[ Ihre Hand schütteln — Allianz akzeptieren ]',
        nextScene: 'act3_19_alliance_accept',
        effects: { alignment: { light: 5, order: 3 } }
      },
      {
        id: 'hesitate',
        text: '[ Zögern — "Du könntest immer noch eine Falle sein" ]',
        nextScene: 'act3_19_alliance_hesitate'
      }
    ]
  },
  {
    id: 'act3_19_alliance_accept',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '*Ich nahm ihre Hand.*',
      '',
      '"Willkommen bei den Custodes Umbrae. Oder... was auch immer wir sind."',
      '',
      '*Helena lächelte — das erste echte Lächeln, das ich von ihr sah.*',
      '',
      '"Ich nehme an, ich bin jetzt auch eine Ketzerin."'
    ],
    nextScene: 'act3_19_end'
  },
  {
    id: 'act3_19_alliance_hesitate',
    act: 3,
    chapter: 19,
    background: 'mill_night',
    text: [
      '"Du hast mich vor zwei Wochen gefoltert. Vertrau nicht darauf, dass ich vergesse."',
      '',
      '*Helena nickte.*',
      '',
      '"Fair. Aber ich habe dir gerade ein Genesis-Fragment gezeigt. Wenn ich eine Falle wäre, hätte ich das nicht getan."',
      '',
      '*Sie hatte recht. Ich nahm ihre Hand.*'
    ],
    nextScene: 'act3_19_end'
  },
  {
    id: 'act3_19_end_ignore',
    act: 3,
    chapter: 19,
    background: 'camp_night',
    text: [
      '*Die Nacht verging. Keine Falle. Aber auch keine Allianz.*',
      '',
      '*Manchmal fragte ich mich, was passiert wäre, wenn ich gegangen wäre.*',
      '',
      '*Aber es gab kein Zurück. Nur vorwärts.*'
    ],
    nextScene: 'act3_19_end'
  },
  {
    id: 'act3_19_end',
    act: 3,
    chapter: 19,
    background: 'dawn',
    special: 'chapter_end',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│         「 KAPITEL 19 ABGESCHLOSSEN 」              │',
      '│                                                     │',
      '│  Unerwartete Allianzen formen sich.                │',
      '│  Der Feind deines Feindes ist... kompliziert.      │',
      '│                                                     │',
      '│  Aber der Kreuzzug naht.                           │',
      '│                                                     │',
      '│  Kapitel 20: WAR.BEGINS() — Der erste Schlag       │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_chapter20_start'
  },

  // ===== KAPITEL 20: WAR.BEGINS() =====
  {
    id: 'act3_chapter20_start',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    special: 'chapter_title',
    text: [
      '「 KAPITEL 20 」',
      '',
      'WAR.BEGINS() — Der erste Schlag'
    ],
    nextScene: 'act3_20_1'
  },
  {
    id: 'act3_20_1',
    act: 3,
    chapter: 20,
    background: 'camp_day',
    text: [
      '*Der Kreuzzug war angekommen.*',
      '',
      '*Fünftausend Soldaten. Hundert Ritter. Zwanzig Magier. Drei Inquisitoren.*',
      '',
      '*Gegen unsere dreihundert.*'
    ],
    nextScene: 'act3_20_2'
  },
  {
    id: 'act3_20_2',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [TACTICAL ANALYSIS]                                 │',
      '│                                                     │',
      '│ ENEMY FORCES:                                       │',
      '│ > Holy Crusade Army: 5,247 units                    │',
      '│ > Leadership: Grand Inquisitor Mordecai Vex         │',
      '│ > Threat Level: CRITICAL                            │',
      '│                                                     │',
      '│ ALLIED FORCES:                                      │',
      '│ > Custodes Umbrae: 312 units                        │',
      '│ > Leadership: Reynard + Null                        │',
      '│                                                     │',
      '│ SURVIVAL PROBABILITY: 3.2%                          │',
      '│                                                     │',
      '│ RECOMMENDATION: Strategic retreat                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_20_3'
  },
  {
    id: 'act3_20_3',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    text: [
      '*Drei Prozent. Das System sah keinen Weg zu gewinnen.*',
      '',
      '*Aber das System kannte nicht alle Variablen.*'
    ],
    nextScene: 'act3_20_4'
  },
  {
    id: 'act3_20_4',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    speaker: 'reynard',
    text: [
      '"Wir können nicht gewinnen. Aber wir können sie bluten lassen."',
      '',
      '"Guerilla-Taktiken. Angreifen und verschwinden. Sie ausdünnen, bis—"',
      '',
      '"Bis wir alle tot sind?"',
      '',
      '*Helena trat in das Zelt. Sie hatte ihren Platz in unserem Rat eingenommen.*'
    ],
    nextScene: 'act3_20_5'
  },
  {
    id: 'act3_20_5',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    speaker: 'helena',
    text: [
      '"Ich kenne meinen Bruder. Er ist arrogant. Selbstsicher. Er wird einen offenen Kampf erwarten."',
      '',
      '"Was, wenn wir ihm genau das geben — aber mit einer Überraschung?"',
      '',
      '*Sie deutete auf die Karte.*',
      '',
      '"Hier. Die Schlucht der Gefallenen. Ein perfekter Ort für einen Hinterhalt... oder etwas anderes."'
    ],
    nextScene: 'act3_20_6'
  },
  {
    id: 'act3_20_6',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    text: [
      '"Was hast du vor?"',
      '',
      '"Es gibt alte Dungeons unter der Schlucht. Vergessene Dungeons. Die Kirche hat sie vor Jahrhunderten versiegelt."',
      '',
      '*Sie sah mich an.*',
      '',
      '"Mit genug Kraft könnten wir diese Siegel brechen. Und dann hätte Mordecai ein größeres Problem als uns."'
    ],
    nextScene: 'act3_20_7'
  },
  {
    id: 'act3_20_7',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    text: [
      '*Monster auf die Kreuzzugsarmee loslassen. Es war verrückt.*',
      '',
      '*Aber es könnte funktionieren.*',
      '',
      '*Die Frage war: Konnte ich mit den Konsequenzen leben?*'
    ],
    choices: [
      {
        id: 'break_seal',
        text: '[ Die Siegel brechen — Chaos über unsere Feinde bringen ]',
        nextScene: 'act3_20_break_seal',
        effects: { alignment: { light: -10, order: -5 } }
      },
      {
        id: 'find_another',
        text: '[ Einen anderen Weg suchen — das ist zu gefährlich ]',
        nextScene: 'act3_20_other_way',
        effects: { alignment: { light: 5 } }
      },
      {
        id: 'shadow_empire',
        text: '[ Das Schattenreich kontaktieren — wir brauchen ihre Hilfe ]',
        nextScene: 'act3_20_shadow_help'
      }
    ]
  },
  {
    id: 'act3_20_break_seal',
    act: 3,
    chapter: 20,
    background: 'canyon',
    text: [
      '*Zwei Tage später. Die Schlucht der Gefallenen.*',
      '',
      '*Ich stand vor dem alten Siegel — eine massive Steinplatte, bedeckt mit leuchtenden Runen.*',
      '',
      '*Das System-Interface identifizierte sie als... Sicherheitsprotokolle. Lockdown-Mechanismen.*'
    ],
    nextScene: 'act3_20_seal_break'
  },
  {
    id: 'act3_20_seal_break',
    act: 3,
    chapter: 20,
    background: 'canyon',
    special: 'system_glitch',
    text: [
      '*Mit drei Genesis-Fragmenten hatte ich genug Macht.*',
      '',
      '*[SYSTEM OVERRIDE - PARTIAL]*',
      '',
      '*Die Runen flackerten. Erloschen. Das Siegel zerbrach.*',
      '',
      '*Und dann hörte ich es — ein Brüllen aus der Tiefe. Dutzende Brüllen.*'
    ],
    nextScene: 'act3_20_monsters_rise'
  },
  {
    id: 'act3_20_monsters_rise',
    act: 3,
    chapter: 20,
    background: 'canyon',
    text: [
      '*Monster strömten aus dem Dungeon. Wesen, die seit Jahrhunderten eingesperrt waren.*',
      '',
      '*Und sie waren hungrig.*',
      '',
      '*"ZURÜCK!" Ich aktivierte [NULL] und verschwand, während die Kreaturen an mir vorbeirasten — auf die Kreuzzugsarmee zu.*'
    ],
    nextScene: 'act3_20_battle_chaos'
  },
  {
    id: 'act3_20_other_way',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    text: [
      '"Nein. Wir werden keine Unschuldigen opfern, nur um zu überleben."',
      '',
      '*Helena runzelte die Stirn.*',
      '',
      '"Dann hast du eine bessere Idee?"',
      '',
      '"...Ja. Wir greifen Mordecai direkt an. Töten wir die Schlange, stirbt der Körper."'
    ],
    nextScene: 'act3_20_assassinate_plan'
  },
  {
    id: 'act3_20_assassinate_plan',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    speaker: 'zephyr',
    text: [
      '"Du willst den Grand Inquisitor assassinieren? Mitten in seiner Armee?"',
      '',
      '"Er hat zwei Genesis-Fragmente. Ich brauche sie sowieso."',
      '',
      '"Und wer sagt, dass ich allein gehe?"',
      '',
      '*Ich sah Helena an.*',
      '',
      '"Du kennst sein Zelt. Seine Gewohnheiten. Seine Schwächen."'
    ],
    nextScene: 'act3_20_assassinate_go'
  },
  {
    id: 'act3_20_shadow_help',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    text: [
      '*Ich aktivierte die schwarze Kommunikationskugel, die Varrik mir gegeben hatte.*',
      '',
      '*Innerhalb von Sekunden erschien sein Gesicht, nebelhaft.*',
      '',
      '"Ich wusste, dass du anrufen würdest. Der Kreuzzug, nehme ich an?"'
    ],
    nextScene: 'act3_20_shadow_deal'
  },
  {
    id: 'act3_20_shadow_deal',
    act: 3,
    chapter: 20,
    background: 'war_tent',
    speaker: 'varrik',
    text: [
      '"Der Kaiser ist... interessiert. Aber Hilfe hat einen Preis."',
      '',
      '"Ein Fragment. Jetzt. Als Anzahlung."',
      '',
      '*Ich zögerte. Aber wir hatten keine Wahl.*',
      '',
      '"Deal. Aber ich will zweitausend Soldaten. Sofort."',
      '',
      '"Du bekommst eintausendfünfhundert. In drei Tagen."'
    ],
    nextScene: 'act3_20_shadow_arrive'
  },
  {
    id: 'act3_20_battle_chaos',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Das Schlachtfeld war Chaos.*',
      '',
      '*Monster rissen sich durch die Reihen der Kreuzfahrer. Soldaten schrien, rannten, kämpften.*',
      '',
      '*Und mittendrin — Mordecai Vex, sein goldenes Schwert flammend, Dutzende von Monstern niederschlagend.*'
    ],
    nextScene: 'act3_20_mordecai_fight'
  },
  {
    id: 'act3_20_assassinate_go',
    act: 3,
    chapter: 20,
    background: 'army_camp_night',
    text: [
      '*Mitternacht. Das Lager der Kreuzfahrer.*',
      '',
      '*Helena hatte uns einen Weg hinein gezeigt — alte Tunnel, die nur die Inquisitoren kannten.*',
      '',
      '*Zephyr, Helena und ich. Drei gegen eine Armee.*'
    ],
    nextScene: 'act3_20_infiltrate_tent'
  },
  {
    id: 'act3_20_shadow_arrive',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Drei Tage später kam die Schattenarmee.*',
      '',
      '*Eintausendfünfhundert Soldaten in schwarzer Rüstung. Schattenmagier. Assassinen.*',
      '',
      '*Und an ihrer Spitze — Lord Varrik selbst.*'
    ],
    nextScene: 'act3_20_combined_battle'
  },
  {
    id: 'act3_20_infiltrate_tent',
    act: 3,
    chapter: 20,
    background: 'tent_interior',
    text: [
      '*Mordecais Zelt war luxuriös. Gold, Seide, heilige Artefakte.*',
      '',
      '*Und er war nicht allein. Sein Sohn Marcus stand bei ihm.*',
      '',
      '*"Du glaubst doch nicht, dass ich dich nicht erwartet habe, Schwester?"*'
    ],
    nextScene: 'act3_20_confrontation'
  },
  {
    id: 'act3_20_confrontation',
    act: 3,
    chapter: 20,
    background: 'tent_interior',
    speaker: 'mordecai',
    text: [
      '*Mordecai drehte sich zu uns um. Er war älter als ich erwartet hatte — silbernes Haar, aber Augen wie Stahl.*',
      '',
      '"Helena. Meine größte Enttäuschung."',
      '',
      '"Und der berühmte Null. Der Ketzer, der mein System hackt."',
      '',
      '*Er lächelte kalt.*',
      '',
      '"Lasst uns das beenden."'
    ],
    nextScene: 'act3_20_boss_fight'
  },
  {
    id: 'act3_20_combined_battle',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Die Schlacht war... anders.*',
      '',
      '*Schattenmagier gegen heilige Ritter. Assassinen gegen Kreuzfahrer. Chaos gegen Ordnung.*',
      '',
      '*Ich kämpfte an der Spitze — [VOID STEP], [REALITY BREAK], alles, was ich hatte.*'
    ],
    nextScene: 'act3_20_mordecai_fight'
  },
  {
    id: 'act3_20_mordecai_fight',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Und dann stand er vor mir.*',
      '',
      '*Mordecai Vex. Grand Inquisitor. Der mächtigste Mann des Heiligen Reichs.*',
      '',
      '*"Endlich treffen wir uns. Ich habe auf diesen Moment gewartet."*'
    ],
    nextScene: 'act3_20_boss_fight'
  },
  {
    id: 'act3_20_boss_fight',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ⚔ BOSS ENCOUNTER ⚔                                  │',
      '│                                                     │',
      '│ GRAND INQUISITOR MORDECAI VEX                       │',
      '│                                                     │',
      '│ Level: 89                                           │',
      '│ Class: Divine Arbiter Supreme                       │',
      '│ HP: ████████████████████ (100%)                     │',
      '│                                                     │',
      '│ Abilities:                                          │',
      '│ > [HOLY JUDGMENT] - Massive light damage            │',
      '│ > [DIVINE SHIELD] - Near-invulnerability            │',
      '│ > [GOD\'S EYE] - Sees through all deception          │',
      '│ > [GENESIS RESONANCE] - Fragment-powered boost      │',
      '│                                                     │',
      '│ ⚠ This enemy possesses 2 Genesis Fragments          │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_20_boss_phase1'
  },
  {
    id: 'act3_20_boss_phase1',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Mordecai bewegte sich wie der Blitz.*',
      '',
      '*Sein Schwert schnitt durch die Luft, heiliges Feuer in seinem Kielwasser. Ich wich aus — kaum.*',
      '',
      '*[NULL] war nutzlos. [GOD\'S EYE] durchschaute jede Tarnung.*',
      '',
      '*Also kämpfte ich offen.*'
    ],
    nextScene: 'act3_20_boss_phase2'
  },
  {
    id: 'act3_20_boss_phase2',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*[VOID STEP]. [PARAMETER EDIT]. [REALITY BREAK].*',
      '',
      '*Jede Fähigkeit, die ich hatte, gegen einen Gegner, der Jahrzehnte Erfahrung hatte.*',
      '',
      '*Er war stärker. Schneller. Mächtiger.*',
      '',
      '*Aber ich hatte etwas, das er nicht hatte.*'
    ],
    nextScene: 'act3_20_boss_phase3'
  },
  {
    id: 'act3_20_boss_phase3',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    special: 'glitch',
    text: [
      '*Die Genesis-Fragmente.*',
      '',
      '*Meines. Helenas, das sie mir gegeben hatte. Das dritte, das ich vom Konvoi gestohlen hatte.*',
      '',
      '*Drei von sieben. Und Mordecai hatte zwei.*',
      '',
      '*Zusammen waren fünf in diesem Kampf. Genug, um...*'
    ],
    nextScene: 'act3_20_resonance'
  },
  {
    id: 'act3_20_resonance',
    act: 3,
    chapter: 20,
    background: 'void',
    special: 'system_glitch',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ⚠ GENESIS RESONANCE DETECTED                        │',
      '│                                                     │',
      '│ 5 of 7 Fragments in proximity                       │',
      '│ Reality stability: CRITICAL                         │',
      '│                                                     │',
      '│ WARNING: UNAUTHORIZED ACCESS ATTEMPT                │',
      '│ WARNING: CORE SYSTEMS RESPONDING                    │',
      '│                                                     │',
      '│ > New ability unlocking...                          │',
      '│ > [SYSTEM RESONANCE] — Partial CORE access          │',
      '│                                                     │',
      '│ ⚠ THE ARCHITECTS ARE WATCHING                       │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_20_power_surge'
  },
  {
    id: 'act3_20_power_surge',
    act: 3,
    chapter: 20,
    background: 'void',
    special: 'skill_unlock',
    skillName: 'SYSTEM RESONANCE',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ ★ NEW ABILITY UNLOCKED ★                           │',
      '│                                                     │',
      '│ [SYSTEM RESONANCE]                                  │',
      '│                                                     │',
      '│ "Become one with the code."                         │',
      '│                                                     │',
      '│ Temporarily merge with the world\'s systems.         │',
      '│ Grants near-administrator privileges.               │',
      '│ Duration: Limited                                   │',
      '│                                                     │',
      '│ ⚠ EXTREME MANA COST                                 │',
      '│ ⚠ ATTENTION FROM HIGHER SYSTEMS                     │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_20_final_clash'
  },
  {
    id: 'act3_20_final_clash',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Macht floss durch mich. Macht, die ich nie zuvor gespürt hatte.*',
      '',
      '*Ich sah die Welt als Code. Sah Mordecai als Ansammlung von Variablen und Parametern.*',
      '',
      '*Und ich wusste, wie ich ihn besiegen konnte.*'
    ],
    choices: [
      {
        id: 'kill_mordecai',
        text: '[ Mordecai töten — ein für alle Mal ]',
        nextScene: 'act3_20_kill_mordecai',
        effects: { alignment: { light: -5 } }
      },
      {
        id: 'defeat_mordecai',
        text: '[ Mordecai besiegen, aber leben lassen ]',
        nextScene: 'act3_20_defeat_mordecai',
        effects: { alignment: { light: 5 } }
      },
      {
        id: 'take_fragments',
        text: '[ Nur die Fragmente nehmen — den Kampf beenden ]',
        nextScene: 'act3_20_take_fragments'
      }
    ]
  },
  {
    id: 'act3_20_kill_mordecai',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*[SYSTEM RESONANCE] zeigte mir seinen Schwachpunkt. Einen Fehler in seinem Code.*',
      '',
      '*Meine Hand durchdrang seine [DIVINE SHIELD] wie Papier.*',
      '',
      '*Und dann... löschte ich ihn.*',
      '',
      '*Mordecai Vex verschwand. Nicht starb — verschwand. Als hätte er nie existiert.*'
    ],
    nextScene: 'act3_20_aftermath_dark'
  },
  {
    id: 'act3_20_defeat_mordecai',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Ich griff in seinen Code ein — nicht um zu zerstören, sondern um zu deaktivieren.*',
      '',
      '*Seine Muskeln gehorchten ihm nicht mehr. Sein Schwert fiel. Er sank auf die Knie.*',
      '',
      '"W-was hast du getan?!"',
      '',
      '"Ich habe dich besiegt. Aber ich bin kein Mörder."'
    ],
    nextScene: 'act3_20_aftermath_light'
  },
  {
    id: 'act3_20_take_fragments',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Ich brauchte ihn nicht zu töten. Ich brauchte nur die Fragmente.*',
      '',
      '*[SYSTEM RESONANCE] erlaubte mir, sie zu lokalisieren — zwei Amulette an seiner Brust.*',
      '',
      '*Ein Griff. Ein Zug. Sie waren mein.*',
      '',
      '*Mordecai schrie, als die Verbindung brach. Aber er lebte.*'
    ],
    nextScene: 'act3_20_aftermath_neutral'
  },
  {
    id: 'act3_20_aftermath_dark',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Die Kreuzzugsarmee stand in Schock.*',
      '',
      '*Ihr Anführer war... verschwunden. Ausgelöscht. Als hätte ein Gott ihn gerichtet.*',
      '',
      '*Marcus Vex starrte mich an, Entsetzen in seinen Augen.*',
      '',
      '"Du... du bist kein Mensch. Du bist ein Monster."',
      '',
      '*Er hatte nicht unrecht.*'
    ],
    nextScene: 'act3_20_battle_end'
  },
  {
    id: 'act3_20_aftermath_light',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Die Kreuzzugsarmee sah ihren Anführer fallen.*',
      '',
      '*Aber er lebte. Geschlagen, aber lebendig.*',
      '',
      '*Marcus eilte zu seinem Vater. Helena stand neben mir, ihr Schwert noch gezogen.*',
      '',
      '"Warum? Er hätte dich getötet."',
      '',
      '"Weil ich besser sein will als er."'
    ],
    nextScene: 'act3_20_battle_end'
  },
  {
    id: 'act3_20_aftermath_neutral',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Mordecai lag am Boden, schwach ohne die Fragmente.*',
      '',
      '*"Du... hast keine Ahnung, was du getan hast. Die Fragmente... sie halten mehr zusammen als du weißt."*',
      '',
      '*Ich ignorierte ihn. Ich hatte jetzt fünf von sieben Fragmenten.*',
      '',
      '*Nur noch zwei fehlten.*'
    ],
    nextScene: 'act3_20_battle_end'
  },
  {
    id: 'act3_20_battle_end',
    act: 3,
    chapter: 20,
    background: 'battlefield',
    text: [
      '*Die Schlacht war vorbei.*',
      '',
      '*Die Kreuzzugsarmee zog sich zurück — demoralisiert, führerlos.*',
      '',
      '*Wir hatten gewonnen. Gegen alle Wahrscheinlichkeit.*',
      '',
      '*Aber ich spürte, dass dies nicht das Ende war. Sondern der Anfang von etwas viel Größerem.*'
    ],
    nextScene: 'act3_20_five_fragments'
  },
  {
    id: 'act3_20_five_fragments',
    act: 3,
    chapter: 20,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [GENESIS FRAGMENT STATUS]                           │',
      '│                                                     │',
      '│ Fragments Collected: 5/7                            │',
      '│                                                     │',
      '│ > Alpha (from Helena Vex - Sr.)  ✓                  │',
      '│ > Beta (from Convoy)             ✓                  │',
      '│ > Gamma (from Helena Vex)        ✓                  │',
      '│ > Delta (from Mordecai Vex)      ✓                  │',
      '│ > Epsilon (from Mordecai Vex)    ✓                  │',
      '│                                                     │',
      '│ Remaining:                                          │',
      '│ > Zeta: Shadow Emperor                              │',
      '│ > Omega: UNKNOWN (Last Fragment)                    │',
      '│                                                     │',
      '│ WARNING: With 5 fragments, CORE access imminent     │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_20_void_visit'
  },
  {
    id: 'act3_20_void_visit',
    act: 3,
    chapter: 20,
    background: 'void',
    text: [
      '*In dieser Nacht besuchte mich die Void-Entität wieder.*',
      '',
      '*「Fünf Fragmente. Du bist näher als je zuvor.」*',
      '',
      '*„Aber die letzten zwei... werden nicht einfach sein."*'
    ],
    nextScene: 'act3_20_void_warning'
  },
  {
    id: 'act3_20_void_warning',
    act: 3,
    chapter: 20,
    background: 'void',
    speaker: 'void_entity',
    text: [
      '*「Das Schattenreich wird sein Fragment nicht freiwillig geben. Der Kaiser hat eigene Pläne.」*',
      '',
      '*「Und das Omega-Fragment... es ist nicht an einem Ort. Es ist in einer Person.」*',
      '',
      '*„In wem?"*',
      '',
      '*「Das wirst du herausfinden. Wenn die Zeit kommt.」*'
    ],
    nextScene: 'act3_20_end'
  },
  {
    id: 'act3_20_end',
    act: 3,
    chapter: 20,
    background: 'dawn',
    special: 'chapter_end',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│         「 KAPITEL 20 ABGESCHLOSSEN 」              │',
      '│                                                     │',
      '│  Der erste große Sieg ist errungen.                │',
      '│  Die Inquisition ist gebrochen.                    │',
      '│  Fünf Genesis-Fragmente sind in deinem Besitz.     │',
      '│                                                     │',
      '│  Aber der Schattenkaiser wartet.                   │',
      '│  Und das letzte Fragment birgt ein Geheimnis.      │',
      '│                                                     │',
      '│  Die Geschichte geht weiter...                      │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_chapter21_start'
  },

  // ===== KAPITEL 21: SHADOW.THRONE() =====
  {
    id: 'act3_chapter21_start',
    act: 3,
    chapter: 21,
    title: 'KAPITEL 21',
    background: 'shadow_realm',
    special: 'chapter_title',
    text: [
      '「 SHADOW.THRONE() 」',
      '',
      'Der Weg ins Schattenreich'
    ],
    nextScene: 'act3_21_1'
  },
  {
    id: 'act3_21_1',
    act: 3,
    chapter: 21,
    background: 'camp_night',
    text: [
      '*Zwei Wochen nach dem Sieg über die Inquisition.*',
      '',
      '*Das Widerstandslager war gewachsen — über 2000 Menschen folgten nun unserer Sache.*',
      '',
      '*Aber ich wusste, dass wir noch nicht gewonnen hatten.*'
    ],
    nextScene: 'act3_21_2'
  },
  {
    id: 'act3_21_2',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '*Lord Varrik stand vor mir, sein Gesicht wie aus Stein gemeißelt.*',
      '',
      '"Der Schattenkaiser erwartet euch. In drei Tagen."',
      '',
      '*Seine Worte hallten in der Stille des Zeltes.*'
    ],
    nextScene: 'act3_21_varrik'
  },
  {
    id: 'act3_21_varrik',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    speaker: 'varrik',
    text: [
      '"Er hat von eurem Sieg gehört. Von den Genesis-Fragmenten."',
      '',
      '"Der Kaiser... interessiert sich für euch."',
      '',
      '*Ein kaltes Lächeln.*',
      '',
      '"Das ist entweder eine große Ehre — oder ein Todesurteil."'
    ],
    nextScene: 'act3_21_3'
  },
  {
    id: 'act3_21_3',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '*Helena trat vor.*',
      '',
      '"Das Schattenreich ist gefährlich. Der Kaiser ist Level 99 — das Maximum. Und er hat das sechste Fragment seit Jahrhunderten."',
      '',
      '"Wenn er uns als Feinde sieht..."'
    ],
    nextScene: 'act3_21_choice1'
  },
  {
    id: 'act3_21_choice1',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '*Die Entscheidung lag bei mir.*',
      '',
      '*Das Schattenreich betreten hieß, mich dem mächtigsten Wesen dieser Welt auszuliefern.*',
      '',
      '*Aber ohne das sechste Fragment...*'
    ],
    choices: [
      {
        id: 'accept_invitation',
        text: '[ Die Einladung annehmen — ich muss das Fragment holen ]',
        nextScene: 'act3_21_accept',
        alignment: { order: 1 }
      },
      {
        id: 'negotiate_terms',
        text: '[ Bedingungen verhandeln — ich gehe nicht unvorbereitet ]',
        nextScene: 'act3_21_negotiate',
        alignment: { light: 1 }
      },
      {
        id: 'suspicious',
        text: '[ Misstrauisch sein — das könnte eine Falle sein ]',
        nextScene: 'act3_21_suspicious',
        alignment: { light: -1 }
      }
    ]
  },
  {
    id: 'act3_21_accept',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '"Ich gehe. Aber nicht allein."',
      '',
      '*Zephyr, Helena und Reynard traten vor.*',
      '',
      '"Wir begleiten dich", sagte Zephyr.',
      '',
      '"Bis in die Hölle, wenn es sein muss."'
    ],
    nextScene: 'act3_21_journey'
  },
  {
    id: 'act3_21_negotiate',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '"Ich brauche Garantien. Freies Geleit. Und das Recht, meine Begleiter mitzubringen."',
      '',
      '*Varrik nickte langsam.*',
      '',
      '"Der Kaiser akzeptiert eure Bedingungen. Er... respektiert Stärke."'
    ],
    nextScene: 'act3_21_journey'
  },
  {
    id: 'act3_21_suspicious',
    act: 3,
    chapter: 21,
    background: 'war_tent',
    text: [
      '"Was garantiert mir, dass das keine Falle ist?"',
      '',
      '*Varriks Augen verengten sich.*',
      '',
      '"Der Schattenkaiser braucht keine Fallen. Wenn er euch tot wollte, wärt ihr bereits tot."',
      '',
      '*Das war... überzeugend auf eine beunruhigende Art.*'
    ],
    nextScene: 'act3_21_journey'
  },
  {
    id: 'act3_21_journey',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Die Reise zum Schattenreich führte durch die Grenzländer — ein Niemandsland zwischen Licht und Dunkelheit.*',
      '',
      '*Die Bäume hier waren schwarz, ihre Blätter aus reiner Dunkelheit.*',
      '',
      '*Selbst das Mondlicht schien hier zu verblassen.*'
    ],
    nextScene: 'act3_21_4'
  },
  {
    id: 'act3_21_4',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [REGION SCAN]                                       │',
      '│                                                     │',
      '│ Location: The Umbral Reaches                        │',
      '│ Type: Border Territory                              │',
      '│                                                     │',
      '│ Ambient Magic: SHADOW (98.7%)                       │',
      '│ Light Magic Efficiency: -70%                        │',
      '│ Shadow Magic Efficiency: +150%                      │',
      '│                                                     │',
      '│ WARNING: Hostile entities detected                  │',
      '│ Threat Level: HIGH                                  │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_21_5'
  },
  {
    id: 'act3_21_5',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Plötzlich bewegte sich etwas in den Schatten.*',
      '',
      '*Nicht eines — Dutzende.*',
      '',
      '*Kreaturen aus reiner Dunkelheit, mit leuchtenden Augen.*'
    ],
    nextScene: 'act3_21_shadow_creatures'
  },
  {
    id: 'act3_21_shadow_creatures',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [ENEMY SCAN]                                        │',
      '│                                                     │',
      '│ Entity: Umbral Stalker (x24)                        │',
      '│ Level: 45-52                                        │',
      '│ Type: Shadow Elemental                              │',
      '│                                                     │',
      '│ Abilities:                                          │',
      '│ > Shadow Meld — kann mit Dunkelheit verschmelzen    │',
      '│ > Life Drain — absorbiert Lebensenergie             │',
      '│ > Pack Hunt — koordinierte Angriffe                 │',
      '│                                                     │',
      '│ Note: Immune to physical attacks                    │',
      '│       Weak to concentrated light magic              │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_21_combat_choice'
  },
  {
    id: 'act3_21_combat_choice',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Zephyr zog sein Schwert, aber Helena hielt ihn zurück.*',
      '',
      '"Warte. Physische Waffen sind nutzlos gegen sie."',
      '',
      '*Die Kreaturen kreisten uns ein. 24 gegen 4.*'
    ],
    choices: [
      {
        id: 'use_void_shift',
        text: '[ [VOID SHIFT] aktivieren — durch sie hindurchgleiten ]',
        nextScene: 'act3_21_void_shift'
      },
      {
        id: 'use_light_magic',
        text: '[ Helena Lichtmagie einsetzen lassen — ihre Schwäche ausnutzen ]',
        nextScene: 'act3_21_light_magic'
      },
      {
        id: 'try_communicate',
        text: '[ Versuchen zu kommunizieren — vielleicht sind sie intelligent ]',
        nextScene: 'act3_21_communicate'
      }
    ]
  },
  {
    id: 'act3_21_void_shift',
    act: 3,
    chapter: 21,
    background: 'void',
    special: 'glitch',
    text: [
      '*[VOID SHIFT] aktiviert.*',
      '',
      '*Die Welt verschwamm. Ich trat zwischen die Sekunden.*',
      '',
      '*In dieser Zwischenwelt waren die Umbral Stalker nur verschwommene Schatten — und ich konnte durch sie hindurchgleiten wie Wasser durch Sand.*'
    ],
    nextScene: 'act3_21_group_escape'
  },
  {
    id: 'act3_21_light_magic',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '"Helena — jetzt!"',
      '',
      '*Ihre Hände leuchteten auf. Heiliges Licht explodierte von ihr aus.*',
      '',
      '*Die Umbral Stalker kreischten — ein Laut wie tausend sterbende Seelen.*',
      '',
      '*Die Lichtmagie verbrannte sie von innen.*'
    ],
    nextScene: 'act3_21_combat_end'
  },
  {
    id: 'act3_21_communicate',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '"Wartet!"',
      '',
      '*Die Kreaturen hielten inne. Intelligent genug, um Sprache zu erkennen.*',
      '',
      '"Wir sind Gäste des Schattenkaisers. Lasst uns passieren."',
      '',
      '*Stille. Dann — die Kreaturen wichen zurück.*'
    ],
    nextScene: 'act3_21_communication_works'
  },
  {
    id: 'act3_21_communication_works',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Eine der Kreaturen trat vor. Größer als die anderen.*',
      '',
      '*「...Der Kaiser... erwartet euch...」*',
      '',
      '*Ihre Stimme war wie Wind durch tote Blätter.*',
      '',
      '*„Wir... werden... geleiten..."*'
    ],
    nextScene: 'act3_21_escort'
  },
  {
    id: 'act3_21_group_escape',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Ich erweiterte [VOID SHIFT], um die anderen einzuschließen.*',
      '',
      '*Es kostete massive Energie — aber es funktionierte.*',
      '',
      '*Wir glitten durch die Schattenwesen hindurch wie Geister.*',
      '',
      '*Als wir wieder in der normalen Realität ankamen, waren die Kreaturen hinter uns verschwunden.*'
    ],
    nextScene: 'act3_21_6'
  },
  {
    id: 'act3_21_combat_end',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Als das Licht verblasste, waren die Kreaturen verschwunden.*',
      '',
      '*Aber Helena sank auf die Knie.*',
      '',
      '"Das... hat viel Kraft gekostet. In dieser Umgebung ist Lichtmagie... schwer."'
    ],
    nextScene: 'act3_21_6'
  },
  {
    id: 'act3_21_escort',
    act: 3,
    chapter: 21,
    background: 'dark_forest',
    text: [
      '*Mit unserer neuen Eskorte aus Schattenwesen setzten wir die Reise fort.*',
      '',
      '*Es war... surreal. Von Monstern begleitet zu werden, die uns Sekunden zuvor noch töten wollten.*',
      '',
      '*Aber im Schattenreich schienen andere Regeln zu gelten.*'
    ],
    nextScene: 'act3_21_6'
  },
  {
    id: 'act3_21_6',
    act: 3,
    chapter: 21,
    background: 'shadow_realm',
    text: [
      '*Am dritten Tag erreichten wir es.*',
      '',
      '*Umbra Eternis — Die Ewige Dunkelheit.*',
      '',
      '*Die Hauptstadt des Schattenreichs.*'
    ],
    nextScene: 'act3_21_city_scan'
  },
  {
    id: 'act3_21_city_scan',
    act: 3,
    chapter: 21,
    background: 'shadow_realm',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [LOCATION SCAN]                                     │',
      '│                                                     │',
      '│ City: Umbra Eternis                                 │',
      '│ Population: 847,293                                 │',
      '│ Type: Capital City (Shadow Realm)                   │',
      '│                                                     │',
      '│ Notable Features:                                   │',
      '│ > The Obsidian Palace — Kaiserresidenz              │',
      '│ > The Void Market — größter Schwarzmarkt            │',
      '│ > The Whispering Gardens — mystische Gärten         │',
      '│ > The Academy of Shadows — Schattenmagieschule      │',
      '│                                                     │',
      '│ Current Ruler: Shadow Emperor Malachar              │',
      '│ Ruling Period: 2,847 years                          │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_21_7'
  },
  {
    id: 'act3_21_7',
    act: 3,
    chapter: 21,
    background: 'shadow_realm',
    text: [
      '*Die Stadt war... atemberaubend.*',
      '',
      '*Gebäude aus schwarzem Kristall ragten in den ewigen Nachthimmel. Straßen aus poliertem Obsidian.*',
      '',
      '*Und überall — Menschen. Normale Menschen, die ihr Leben lebten.*',
      '',
      '*Keine Monster. Keine Hölle. Nur... eine andere Art von Zivilisation.*'
    ],
    nextScene: 'act3_21_8'
  },
  {
    id: 'act3_21_8',
    act: 3,
    chapter: 21,
    background: 'shadow_realm',
    speaker: 'zephyr',
    text: [
      '"Das ist... nicht das, was ich erwartet hatte."',
      '',
      '*Zephyr sah sich staunend um.*',
      '',
      '"In den Geschichten ist das Schattenreich immer das Reich des Bösen. Aber das hier..."',
      '',
      '"...sieht aus wie jede andere Stadt."'
    ],
    nextScene: 'act3_21_9'
  },
  {
    id: 'act3_21_9',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    text: [
      '*Lord Varrik führte uns durch die Straßen zum Obsidian-Palast.*',
      '',
      '*Er war gigantisch — ein Berg aus schwarzem Stein, der sich in den Himmel bohrte.*',
      '',
      '*Und an der Spitze... eine einzige, violett leuchtende Flamme.*'
    ],
    nextScene: 'act3_21_10'
  },
  {
    id: 'act3_21_10',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    text: [
      '*Die Tore öffneten sich von selbst.*',
      '',
      '*Wir traten ein. Durch endlose Korridore aus schwarzem Marmor.*',
      '',
      '*Vorbei an Wandgemälden, die eine Geschichte erzählten, die älter war als die menschliche Zivilisation.*'
    ],
    nextScene: 'act3_21_11'
  },
  {
    id: 'act3_21_11',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    text: [
      '*Und dann — der Thronsaal.*',
      '',
      '*Eine Halle so groß wie ein Stadion. Säulen aus reiner Dunkelheit.*',
      '',
      '*Und am anderen Ende...*'
    ],
    nextScene: 'act3_21_emperor'
  },
  {
    id: 'act3_21_emperor',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [SYSTEM SCAN]                                       │',
      '│                                                     │',
      '│ Entity: Shadow Emperor Malachar                     │',
      '│ Level: ??? (MAXIMUM)                                │',
      '│ Class: ??? (UNDEFINED)                              │',
      '│                                                     │',
      '│ WARNING: Entity exceeds scan parameters             │',
      '│ WARNING: Power level immeasurable                   │',
      '│ WARNING: ???                                        │',
      '│                                                     │',
      '│ Genesis Fragment Detected: ZETA                     │',
      '│                                                     │',
      '│ Historical Data:                                    │',
      '│ > Age: Unknown (minimum 3,000 years)                │',
      '│ > Original Name: [REDACTED]                         │',
      '│ > Previous Status: [ARCHITECT_ACCESS_DENIED]        │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_21_12'
  },
  {
    id: 'act3_21_12',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    text: [
      '*Der Schattenkaiser saß auf seinem Thron aus kristallisierter Dunkelheit.*',
      '',
      '*Er war... nicht das, was ich erwartet hatte.*',
      '',
      '*Kein Monster. Kein Dämon. Sondern ein Mann. Alt, aber zeitlos. Mit Augen, die Äonen gesehen hatten.*'
    ],
    nextScene: 'act3_21_end'
  },
  {
    id: 'act3_21_end',
    act: 3,
    chapter: 21,
    background: 'shadow_throne',
    speaker: 'malachar',
    special: 'chapter_end',
    text: [
      '*「Willkommen, Forgotten One.」*',
      '',
      '*Seine Stimme war wie das Flüstern von tausend Schatten.*',
      '',
      '*「Ich habe lange auf jemanden wie dich gewartet.」*',
      '',
      '*「Jemanden, der die Wahrheit sehen kann.」*',
      '',
      '*「Setz dich. Wir haben viel zu besprechen.」*'
    ],
    nextScene: 'act3_chapter22_start'
  },

  // ===== KAPITEL 22: EMPEROR.AUDIENCE() =====
  {
    id: 'act3_chapter22_start',
    act: 3,
    chapter: 22,
    title: 'KAPITEL 22',
    background: 'shadow_throne',
    special: 'chapter_title',
    text: [
      '「 EMPEROR.AUDIENCE() 」',
      '',
      'Die Audienz beim Schattenkaiser'
    ],
    nextScene: 'act3_22_1'
  },
  {
    id: 'act3_22_1',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Wir saßen in einem privaten Gemach des Palastes.*',
      '',
      '*Der Kaiser hatte Wein servieren lassen — echten Wein, nicht irgendein magisches Konstrukt.*',
      '',
      '*Meine Begleiter standen an den Wänden, angespannt.*'
    ],
    nextScene: 'act3_22_2'
  },
  {
    id: 'act3_22_2',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Du fragst dich, warum ich dich eingeladen habe."',
      '',
      '*Er nippte an seinem Wein.*',
      '',
      '"Die Antwort ist einfach: Weil du der Erste bist seit dreitausend Jahren, der eine Chance hat, die Architekten herauszufordern."'
    ],
    nextScene: 'act3_22_3'
  },
  {
    id: 'act3_22_3',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Sie kennen die Architekten?"',
      '',
      '*Ein bitteres Lachen.*',
      '',
      '"Kennen? Ich war einer ihrer Testsubjekte. Vor langer, langer Zeit."'
    ],
    nextScene: 'act3_22_flashback'
  },
  {
    id: 'act3_22_flashback',
    act: 3,
    chapter: 22,
    background: 'void',
    speaker: 'malachar',
    text: [
      '"Ich war nicht immer ein Kaiser. Vor dreitausend Jahren war ich ein gewöhnlicher Mensch. Ein Schmied in einem kleinen Dorf."',
      '',
      '"Dann kamen die Architekten. Sie brauchten... Testobjekte. Für ihre Experimente."',
      '',
      '"Sie injizierten mir das Zeta-Fragment. Erwarteten, dass ich sterbe wie alle anderen."'
    ],
    nextScene: 'act3_22_4'
  },
  {
    id: 'act3_22_4',
    act: 3,
    chapter: 22,
    background: 'void',
    speaker: 'malachar',
    text: [
      '"Aber ich starb nicht. Stattdessen... erwachte ich."',
      '',
      '"Ich sah die Wahrheit. Die Welt als das, was sie wirklich ist — ein Programm. Eine Simulation."',
      '',
      '"Und ich entschied mich, das Spiel zu spielen. Auf meine eigene Art."'
    ],
    nextScene: 'act3_22_5'
  },
  {
    id: 'act3_22_5',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Aber warum das Schattenreich? Warum sich als Feind des Lichts positionieren?"',
      '',
      '*Der Kaiser stellte sein Glas ab.*',
      '',
      '"Weil das Licht eine Lüge ist. Die Kirche, das Kaiserreich — sie sind Kontrollmechanismen. Geschaffen von den Architekten, um die Bevölkerung zu steuern."'
    ],
    nextScene: 'act3_22_6'
  },
  {
    id: 'act3_22_6',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Das Schattenreich ist der einzige Ort, an dem Menschen frei denken können. Frei von der Programmierung."',
      '',
      '"Hier gibt es keine Inquisition. Keine heiligen Texte, die vorschreiben, was man glauben muss."',
      '',
      '"Nur... Wahrheit. So dunkel sie auch sein mag."'
    ],
    nextScene: 'act3_22_choice1'
  },
  {
    id: 'act3_22_choice1',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Seine Worte hallten in mir nach.*',
      '',
      '*War das Schattenreich wirklich die Seite der Freiheit?*',
      '',
      '*Oder war das nur eine andere Form der Manipulation?*'
    ],
    choices: [
      {
        id: 'believe_emperor',
        text: '[ Ihm glauben — seine Geschichte ergibt Sinn ]',
        nextScene: 'act3_22_believe',
        alignment: { light: -2 }
      },
      {
        id: 'skeptical',
        text: '[ Skeptisch bleiben — er hat auch seine eigene Agenda ]',
        nextScene: 'act3_22_skeptical',
        alignment: { light: 1 }
      },
      {
        id: 'ask_fragment',
        text: '[ Direkt nach dem Fragment fragen — das ist warum ich hier bin ]',
        nextScene: 'act3_22_fragment',
        alignment: { order: 1 }
      }
    ]
  },
  {
    id: 'act3_22_believe',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Ich verstehe. Die Welt, wie ich sie kannte... war eine Lüge."',
      '',
      '*Der Kaiser nickte.*',
      '',
      '"Ja. Aber du hast die Möglichkeit, sie zu ändern. Mit allen sieben Fragmenten..."'
    ],
    nextScene: 'act3_22_7'
  },
  {
    id: 'act3_22_skeptical',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Eine überzeugende Geschichte. Aber jeder Herrscher rechtfertigt seine Macht mit noblen Idealen."',
      '',
      '*Der Kaiser lächelte — ein echtes Lächeln, kein höfliches.*',
      '',
      '"Du bist klug. Gut. Blinde Gefolgschaft wäre enttäuschend gewesen."'
    ],
    nextScene: 'act3_22_7'
  },
  {
    id: 'act3_22_fragment',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Mit Verlaub — ich bin nicht hier für eine Geschichtslektion. Ich brauche das Zeta-Fragment."',
      '',
      '*Der Kaiser lehnte sich zurück.*',
      '',
      '"Direkt und ehrlich. Ich mag das."'
    ],
    nextScene: 'act3_22_7'
  },
  {
    id: 'act3_22_7',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Du willst mein Fragment. Das Fragment, das mich seit dreitausend Jahren am Leben hält."',
      '',
      '"Die Frage ist: Was bist du bereit, dafür zu geben?"'
    ],
    nextScene: 'act3_22_deal'
  },
  {
    id: 'act3_22_deal',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Eine schwere Frage. Das Fragment war sein Leben — buchstäblich.*',
      '',
      '*Was könnte ich bieten, das mehr wert war?*'
    ],
    choices: [
      {
        id: 'offer_alliance',
        text: '[ Eine Allianz anbieten — gemeinsam gegen die Architekten ]',
        nextScene: 'act3_22_alliance'
      },
      {
        id: 'offer_freedom',
        text: '[ Ihm wahre Freiheit anbieten — Befreiung vom System selbst ]',
        nextScene: 'act3_22_freedom'
      },
      {
        id: 'offer_nothing',
        text: '[ Nichts — er wird es mir freiwillig geben, oder ich nehme es mir ]',
        nextScene: 'act3_22_threat',
        alignment: { light: -2, order: -2 }
      }
    ]
  },
  {
    id: 'act3_22_alliance',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Eine Allianz. Das Schattenreich und der Widerstand. Gemeinsam gegen die Architekten."',
      '',
      '*Der Kaiser dachte nach.*',
      '',
      '"Eine Allianz... ist interessant. Aber nicht genug für mein Fragment."'
    ],
    nextScene: 'act3_22_8'
  },
  {
    id: 'act3_22_freedom',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Dreitausend Jahre. Das ist eine lange Zeit, um zu leben. Zu lange, vielleicht."',
      '',
      '*Der Kaiser erstarrte.*',
      '',
      '"Was meinst du damit?"',
      '',
      '"Wenn ich die Architekten besiege... könnte ich das System neu schreiben. Sie könnten endlich ruhen. Oder wirklich leben — nicht nur existieren."'
    ],
    nextScene: 'act3_22_freedom_2'
  },
  {
    id: 'act3_22_freedom_2',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '*Lange Stille.*',
      '',
      '"Du... verstehst."',
      '',
      '*Seine Stimme war anders jetzt. Müde. Menschlich.*',
      '',
      '"Dreitausend Jahre. Ich habe alles gesehen, alles getan. Freunde gewonnen und verloren. Imperien aufsteigen und fallen sehen."',
      '',
      '"Irgendwann... wird selbst die Unsterblichkeit zur Last."'
    ],
    nextScene: 'act3_22_9'
  },
  {
    id: 'act3_22_threat',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Ich brauche kein Angebot zu machen. Sie haben zwei Optionen: Das Fragment freiwillig geben, oder ich nehme es mir."',
      '',
      '*Der Kaiser stand auf. Die Schatten im Raum verdichteten sich.*',
      '',
      '"Du drohst mir? In meinem eigenen Palast?"'
    ],
    nextScene: 'act3_22_confrontation'
  },
  {
    id: 'act3_22_confrontation',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    special: 'glitch',
    text: [
      '*Die Luft knisterte vor Macht. Meine Begleiter zogen ihre Waffen.*',
      '',
      '*Aber der Kaiser hob nur eine Hand — und sie wurden an die Wände geschleudert.*',
      '',
      '"Du hast Mut. Das respektiere ich."',
      '',
      '"Aber Mut allein reicht nicht gegen mich."'
    ],
    nextScene: 'act3_22_standoff'
  },
  {
    id: 'act3_22_standoff',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Ich aktivierte [VOID SHIFT]. Erschien hinter ihm.*',
      '',
      '*Aber er war schneller. Sein Schwert aus reiner Dunkelheit war bereits an meiner Kehle.*',
      '',
      '"Beeindruckend. Aber ich habe dreitausend Jahre Übung."'
    ],
    nextScene: 'act3_22_standoff_2'
  },
  {
    id: 'act3_22_standoff_2',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '*Dann — lachte er.*',
      '',
      '"Endlich. Jemand mit echtem Feuer."',
      '',
      '"Die letzten Jahrhunderte waren so... langweilig."',
      '',
      '*Das Schwert verschwand.*',
      '',
      '"Du hast mein Interesse geweckt. Lass uns verhandeln — richtig diesmal."'
    ],
    nextScene: 'act3_22_8'
  },
  {
    id: 'act3_22_8',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Ich werde dir mein Fragment nicht einfach geben. Es ist mit meiner Seele verbunden — ich würde sterben."',
      '',
      '"Aber... es gibt einen anderen Weg."'
    ],
    nextScene: 'act3_22_solution'
  },
  {
    id: 'act3_22_9',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Du bietest mir... ein Ende. Oder einen Neuanfang."',
      '',
      '"Dafür..."',
      '',
      '*Er griff an seine Brust.*',
      '',
      '"...bin ich bereit, dir zu helfen. Aber ich kann dir das Fragment nicht einfach geben. Es ist mit mir verschmolzen."'
    ],
    nextScene: 'act3_22_solution'
  },
  {
    id: 'act3_22_solution',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Es gibt ein Ritual. Ein altes, gefährliches Ritual."',
      '',
      '"Es würde eine Kopie des Fragments erstellen — seine Essenz, ohne die physische Form."',
      '',
      '"Genug, um dir Zugang zum System zu geben. Ohne mich zu töten."'
    ],
    nextScene: 'act3_22_10'
  },
  {
    id: 'act3_22_10',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Aber das Ritual hat einen Preis."',
      '',
      '"Es erfordert... ein Opfer. Etwas von großem persönlichem Wert."',
      '',
      '"Nicht Leben — das wäre zu einfach. Sondern... Erinnerungen. Gefühle. Ein Teil deiner Seele."'
    ],
    nextScene: 'act3_22_ritual_choice'
  },
  {
    id: 'act3_22_ritual_choice',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Ein Teil meiner Seele. Erinnerungen.*',
      '',
      '*Was war ich bereit aufzugeben?*'
    ],
    choices: [
      {
        id: 'sacrifice_past',
        text: '[ Erinnerungen an mein altes Leben opfern — wer ich vor der Wiedergeburt war ]',
        nextScene: 'act3_22_sacrifice_past',
        alignment: { order: 1 }
      },
      {
        id: 'sacrifice_emotions',
        text: '[ Einen Teil meiner Emotionen opfern — Furcht, Zweifel, Schwäche ]',
        nextScene: 'act3_22_sacrifice_emotions',
        alignment: { light: -1 }
      },
      {
        id: 'sacrifice_bonds',
        text: '[ Erinnerungen an jemanden opfern, den ich liebe ]',
        nextScene: 'act3_22_sacrifice_bonds',
        alignment: { light: 1 }
      }
    ]
  },
  {
    id: 'act3_22_sacrifice_past',
    act: 3,
    chapter: 22,
    background: 'void',
    special: 'glitch',
    text: [
      '"Mein altes Leben. Die Person, die ich vor der Wiedergeburt war."',
      '',
      '*Der Kaiser nickte.*',
      '',
      '"Eine weise Wahl. Die Vergangenheit loszulassen, um die Zukunft zu gewinnen."',
      '',
      '*Das Ritual begann. Ich spürte, wie Bilder — Gesichter, Namen, Orte — langsam verblassten...*'
    ],
    nextScene: 'act3_22_ritual'
  },
  {
    id: 'act3_22_sacrifice_emotions',
    act: 3,
    chapter: 22,
    background: 'void',
    special: 'glitch',
    text: [
      '"Meine Furcht. Meine Zweifel. Die Schwächen, die mich zurückhalten."',
      '',
      '*Der Kaiser runzelte die Stirn.*',
      '',
      '"Gefährlich. Furcht und Zweifel halten uns auch menschlich."',
      '',
      '"Aber wenn das dein Wille ist..."',
      '',
      '*Das Ritual begann. Ich spürte, wie ein Teil von mir... kalt wurde.*'
    ],
    nextScene: 'act3_22_ritual'
  },
  {
    id: 'act3_22_sacrifice_bonds',
    act: 3,
    chapter: 22,
    background: 'void',
    special: 'glitch',
    text: [
      '"Meine Erinnerungen an... jemanden. Jemanden, den ich geliebt habe."',
      '',
      '*Der Kaiser sah mich lange an.*',
      '',
      '"Das größte Opfer. Die schmerzhafteste Wahl."',
      '',
      '"Aber vielleicht auch die reinste."',
      '',
      '*Das Ritual begann. Und ein Gesicht, das mir einmal alles bedeutet hatte... verschwand für immer.*'
    ],
    nextScene: 'act3_22_ritual'
  },
  {
    id: 'act3_22_ritual',
    act: 3,
    chapter: 22,
    background: 'void',
    special: 'glitch',
    text: [
      '*Das Ritual dauerte Stunden.*',
      '',
      '*Der Kaiser zeichnete Symbole in die Luft — Zeichen, die ich als System-Befehle erkannte.*',
      '',
      '*Energie pulsierte zwischen uns. Dunkel und hell. Tod und Leben.*'
    ],
    nextScene: 'act3_22_ritual_2'
  },
  {
    id: 'act3_22_ritual_2',
    act: 3,
    chapter: 22,
    background: 'void',
    speaker: 'system',
    special: 'glitch',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [GENESIS FRAGMENT SYNCHRONIZATION]                  │',
      '│                                                     │',
      '│ Extracting Fragment Essence: ZETA                   │',
      '│ Progress: ████████████████████░░░░ 82%              │',
      '│                                                     │',
      '│ Soul Sacrifice: ACCEPTED                            │',
      '│ Memory Partition: ISOLATED                          │',
      '│ Transfer Protocol: INITIATING                       │',
      '│                                                     │',
      '│ WARNING: Consciousness destabilization detected     │',
      '│ WARNING: Reality anchor weakening                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_22_ritual_3'
  },
  {
    id: 'act3_22_ritual_3',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '*Als ich erwachte, lag ich auf dem kalten Steinboden des Thronsaals.*',
      '',
      '*Meine Begleiter knieten neben mir, Sorge in ihren Augen.*',
      '',
      '*Und in meiner Brust... ein neues Brennen.*'
    ],
    nextScene: 'act3_22_fragment_gained'
  },
  {
    id: 'act3_22_fragment_gained',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'system',
    special: 'skill_unlock',
    skillName: 'GENESIS FRAGMENT — ZETA (COPY)',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [GENESIS FRAGMENT ACQUIRED]                         │',
      '│                                                     │',
      '│ Fragment: ZETA (Essence Copy)                       │',
      '│ Original Holder: Shadow Emperor Malachar            │',
      '│                                                     │',
      '│ Total Fragments: 6/7                                │',
      '│                                                     │',
      '│ New Ability Unlocked:                               │',
      '│ > [SHADOW DOMINION]                                 │',
      '│   Command shadows as extensions of your will        │',
      '│   Effectiveness scales with darkness level          │',
      '│                                                     │',
      '│ System Access Level: ELEVATED                       │',
      '│ Admin Functions: PARTIALLY UNLOCKED                 │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_22_11'
  },
  {
    id: 'act3_22_11',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    speaker: 'malachar',
    text: [
      '"Es ist vollbracht."',
      '',
      '*Der Kaiser sah erschöpft aus — zum ersten Mal seit ich ihn kannte.*',
      '',
      '"Du hast jetzt sechs Fragmente. Nur noch eines fehlt."',
      '',
      '"Das Omega-Fragment. Das letzte und mächtigste."'
    ],
    nextScene: 'act3_22_12'
  },
  {
    id: 'act3_22_12',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    text: [
      '"Wo finde ich es?"',
      '',
      '*Der Kaiser schüttelte den Kopf.*',
      '',
      '"Das ist das Problem. Das Omega-Fragment ist nicht an einem Ort versteckt. Es ist in einer Person."',
      '',
      '"Versteckt in ihrer Seele. Ohne dass sie es weiß."'
    ],
    nextScene: 'act3_22_end'
  },
  {
    id: 'act3_22_end',
    act: 3,
    chapter: 22,
    background: 'shadow_throne',
    special: 'chapter_end',
    text: [
      '"Und diese Person... ist jemand, den du kennst."',
      '',
      '*Seine Augen trafen meine.*',
      '',
      '"Das Omega-Fragment ist in einem deiner Begleiter, Forgotten One."',
      '',
      '"Die Frage ist: Was wirst du tun, wenn du herausfindest, in wem?"'
    ],
    nextScene: 'act3_chapter23_start'
  },

  // ===== KAPITEL 23: SIXTH.FRAGMENT() =====
  {
    id: 'act3_chapter23_start',
    act: 3,
    chapter: 23,
    title: 'KAPITEL 23',
    background: 'shadow_throne',
    special: 'chapter_title',
    text: [
      '「 OMEGA.SEARCH() 」',
      '',
      'Die Suche nach dem letzten Fragment'
    ],
    nextScene: 'act3_23_1'
  },
  {
    id: 'act3_23_1',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '*Wir verließen den Palast mit mehr Fragen als Antworten.*',
      '',
      '*Das Omega-Fragment war in einem meiner Begleiter?*',
      '',
      '*Zephyr. Helena. Reynard. Lyra, die noch beim Widerstand war.*',
      '',
      '*Wer von ihnen trug das letzte Puzzleteil in sich?*'
    ],
    nextScene: 'act3_23_2'
  },
  {
    id: 'act3_23_2',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    speaker: 'zephyr',
    text: [
      '"Du bist still seit der Audienz. Was hat der Kaiser dir noch gesagt?"',
      '',
      '*Zephyrs Augen waren besorgt.*',
      '',
      '*Sollte ich ihnen die Wahrheit sagen? Dass einer von ihnen das Fragment trug — und dass ich es vielleicht aus ihnen extrahieren musste?*'
    ],
    nextScene: 'act3_23_choice1'
  },
  {
    id: 'act3_23_choice1',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '*Die Entscheidung lastete schwer auf mir.*'
    ],
    choices: [
      {
        id: 'tell_truth',
        text: '[ Die Wahrheit sagen — sie haben ein Recht es zu wissen ]',
        nextScene: 'act3_23_truth',
        alignment: { light: 2 }
      },
      {
        id: 'lie',
        text: '[ Lügen — sie würden nur in Panik geraten ]',
        nextScene: 'act3_23_lie',
        alignment: { light: -2 }
      },
      {
        id: 'half_truth',
        text: '[ Eine Halbwahrheit — das Fragment ist in "jemandem" versteckt ]',
        nextScene: 'act3_23_half_truth',
        alignment: { order: 1 }
      }
    ]
  },
  {
    id: 'act3_23_truth',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '"Das Omega-Fragment... ist in einem von euch."',
      '',
      '*Stille.*',
      '',
      '*Zephyr, Helena und Reynard sahen sich an.*',
      '',
      '"Was meinst du damit?", fragte Helena, ihre Stimme angespannt.'
    ],
    nextScene: 'act3_23_reaction'
  },
  {
    id: 'act3_23_lie',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '"Nichts Wichtiges. Nur... philosophische Diskussionen über die Natur der Realität."',
      '',
      '*Zephyr sah nicht überzeugt aus, aber er ließ es fallen.*',
      '',
      '*Ich würde einen anderen Weg finden müssen, das Fragment zu lokalisieren. Ohne sie zu beunruhigen.*'
    ],
    nextScene: 'act3_23_scan_secret'
  },
  {
    id: 'act3_23_half_truth',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '"Das letzte Fragment ist versteckt. In einer Person. Jemand, der nicht weiß, dass er es trägt."',
      '',
      '"Wer?", fragte Reynard.',
      '',
      '"Das muss ich noch herausfinden."',
      '',
      '*Nicht ganz eine Lüge. Aber auch nicht die volle Wahrheit.*'
    ],
    nextScene: 'act3_23_investigate'
  },
  {
    id: 'act3_23_reaction',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '"Das Omega-Fragment ist das mächtigste. Es gibt einem... Zugang zum Kern des Systems."',
      '',
      '"Der Kaiser sagt, es ist in der Seele einer Person versteckt. Unbewusst."',
      '',
      '*Zephyr wurde blass.*',
      '',
      '"Und du denkst, es ist einer von uns?"'
    ],
    nextScene: 'act3_23_confirm'
  },
  {
    id: 'act3_23_confirm',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    speaker: 'helena',
    text: [
      '"Es könnte erklären... einiges."',
      '',
      '*Helena sprach nachdenklich.*',
      '',
      '"Warum wir alle so ungewöhnliche Fähigkeiten haben. Warum wir uns gefunden haben."',
      '',
      '"Vielleicht war es kein Zufall. Vielleicht hat das Fragment uns zusammengeführt."'
    ],
    nextScene: 'act3_23_investigate'
  },
  {
    id: 'act3_23_scan_secret',
    act: 3,
    chapter: 23,
    background: 'shadow_realm',
    text: [
      '*In dieser Nacht, als alle schliefen, aktivierte ich meinen Scan.*',
      '',
      '*Mit sechs Fragmenten sollte mein System-Zugang stark genug sein, um das Omega zu lokalisieren.*'
    ],
    nextScene: 'act3_23_investigate'
  },
  {
    id: 'act3_23_investigate',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Zurück im Widerstandslager nutzte ich jede freie Minute, um meine Begleiter zu scannen.*',
      '',
      '*Unauffällig. Gründlich.*',
      '',
      '*Einer von ihnen musste das Fragment tragen.*'
    ],
    nextScene: 'act3_23_scan_zephyr'
  },
  {
    id: 'act3_23_scan_zephyr',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [DEEP SOUL SCAN — ZEPHYR NIGHTHOLLOW]               │',
      '│                                                     │',
      '│ Soul Composition: Standard Human + Shadow Affinity  │',
      '│ Anomalies: Minor (Shadow Magic Corruption 12%)      │',
      '│                                                     │',
      '│ Genesis Fragment: NOT DETECTED                      │',
      '│                                                     │',
      '│ Note: Strong emotional connection to subject NULL   │',
      '│       Loyalty Index: 97.3%                          │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_23_scan_helena'
  },
  {
    id: 'act3_23_scan_helena',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [DEEP SOUL SCAN — HELENA VEX]                       │',
      '│                                                     │',
      '│ Soul Composition: Human + Divine Light Blessing     │',
      '│ Anomalies: Moderate (Former Inquisitor Conditioning)│',
      '│                                                     │',
      '│ Genesis Fragment: NOT DETECTED                      │',
      '│                                                     │',
      '│ Note: Internal conflict between duty and morality   │',
      '│       Redemption Arc: IN PROGRESS                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_23_scan_reynard'
  },
  {
    id: 'act3_23_scan_reynard',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [DEEP SOUL SCAN — REYNARD STEELWIND]                │',
      '│                                                     │',
      '│ Soul Composition: Standard Human + Battle Hardened  │',
      '│ Anomalies: None                                     │',
      '│                                                     │',
      '│ Genesis Fragment: NOT DETECTED                      │',
      '│                                                     │',
      '│ Note: Simple motivations — protect innocents,       │',
      '│       fight injustice. Reliable ally.               │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_23_scan_lyra'
  },
  {
    id: 'act3_23_scan_lyra',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'system',
    special: 'glitch',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [DEEP SOUL SCAN — LYRA ASHFORD]                     │',
      '│                                                     │',
      '│ Soul Composition: Human + ????????????????????      │',
      '│ Anomalies: CRITICAL — UNKNOWN ENERGY SIGNATURE      │',
      '│                                                     │',
      '│ Genesis Fragment: ████████████████████████████████  │',
      '│                                                     │',
      '│ ERROR: Scan blocked by unknown protocol             │',
      '│ ERROR: [ARCHITECT_FIREWALL_DETECTED]                │',
      '│ ERROR: Data corrupted — partial results only        │',
      '│                                                     │',
      '│ WARNING: OMEGA FRAGMENT PROBABILITY: 94.7%          │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_23_discovery'
  },
  {
    id: 'act3_23_discovery',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Lyra.*',
      '',
      '*Meine Schwester.*',
      '',
      '*Das Omega-Fragment war in ihr.*',
      '',
      '*Die ganze Zeit über... war sie der Schlüssel zu allem gewesen.*'
    ],
    nextScene: 'act3_23_3'
  },
  {
    id: 'act3_23_3',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Ich fand Lyra am Rand des Lagers, wo sie die Sterne betrachtete.*',
      '',
      '*Sie war so gewachsen seit unserer Kindheit. Stärker, selbstbewusster.*',
      '',
      '*Und doch... immer noch meine kleine Schwester.*'
    ],
    nextScene: 'act3_23_lyra_talk'
  },
  {
    id: 'act3_23_lyra_talk',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '"Großer Bruder. Du siehst besorgt aus."',
      '',
      '*Sie lächelte, aber ihre Augen waren nachdenklich.*',
      '',
      '"Ich weiß, dass du mir etwas verheimlichst. Das hast du immer — seit wir Kinder waren."',
      '',
      '"Was ist es diesmal?"'
    ],
    nextScene: 'act3_23_lyra_choice'
  },
  {
    id: 'act3_23_lyra_choice',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Konnte ich es ihr sagen?*',
      '',
      '*Dass sie das letzte Fragment trug? Dass ich es vielleicht aus ihr extrahieren musste, um die Welt zu retten?*',
      '',
      '*Dass das vielleicht... sie töten würde?*'
    ],
    choices: [
      {
        id: 'tell_lyra',
        text: '[ Ihr alles erzählen — sie verdient die Wahrheit ]',
        nextScene: 'act3_23_tell_lyra',
        alignment: { light: 2 }
      },
      {
        id: 'protect_lyra',
        text: '[ Sie beschützen — sie muss das nicht wissen ]',
        nextScene: 'act3_23_protect_lyra',
        alignment: { light: -1 }
      },
      {
        id: 'ask_void',
        text: '[ Erst die Void-Entität um Rat fragen ]',
        nextScene: 'act3_23_void_advice',
        alignment: { order: -1 }
      }
    ]
  },
  {
    id: 'act3_23_tell_lyra',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '"Lyra... das Omega-Fragment. Das letzte Puzzleteil, das ich brauche."',
      '',
      '"Es ist in dir."',
      '',
      '*Sie erstarrte.*',
      '',
      '"Was... was meinst du damit?"'
    ],
    nextScene: 'act3_23_lyra_reaction'
  },
  {
    id: 'act3_23_protect_lyra',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '"Es ist nichts, Lyra. Nur... Sorgen um die Zukunft."',
      '',
      '*Sie sah mich lange an.*',
      '',
      '"Du lügst. Aber ich werde nicht drängen."',
      '',
      '"Wenn du bereit bist, zu reden... ich bin hier."'
    ],
    nextScene: 'act3_23_delay'
  },
  {
    id: 'act3_23_void_advice',
    act: 3,
    chapter: 23,
    background: 'void',
    text: [
      '*Später in dieser Nacht rief ich die Void-Entität.*',
      '',
      '*Sie erschien, wie immer — eine Präsenz ohne Form.*',
      '',
      '*「Du hast es also herausgefunden.」*'
    ],
    nextScene: 'act3_23_void_talk'
  },
  {
    id: 'act3_23_void_talk',
    act: 3,
    chapter: 23,
    background: 'void',
    speaker: 'void_entity',
    text: [
      '*「Das Omega-Fragment wurde in ein ungeborenes Kind implantiert. Vor sechzehn Jahren.」*',
      '',
      '*„Lyra... warum sie?"*',
      '',
      '*「Weil die Architekten wussten, dass du eines Tages kommen würdest. Sie wollten das letzte Fragment dort verstecken, wo du es am schwersten nehmen könntest.」*',
      '',
      '*「In jemandem, den du liebst.」*'
    ],
    nextScene: 'act3_23_void_truth'
  },
  {
    id: 'act3_23_void_truth',
    act: 3,
    chapter: 23,
    background: 'void',
    speaker: 'void_entity',
    text: [
      '*「Es gibt zwei Wege, das Fragment zu erhalten.」*',
      '',
      '*「Der erste: Extraktion. Es würde Lyras Seele zerstören. Sie würde sterben.」*',
      '',
      '*「Der zweite: Fusion. Du müsstest deine Seele mit ihrer verbinden. Beide Risiken teilen.」*',
      '',
      '*「Aber die Fusion ist gefährlich. Ihr könntet beide sterben.」*'
    ],
    nextScene: 'act3_23_4'
  },
  {
    id: 'act3_23_lyra_reaction',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '"In... mir?"',
      '',
      '*Ihre Hand ging zu ihrer Brust.*',
      '',
      '"Ich habe immer gewusst, dass ich anders bin. Träume von... Orten, die ich nie gesehen habe. Stimmen, die ich nicht verstehe."',
      '',
      '"Aber ich dachte, ich werde verrückt."'
    ],
    nextScene: 'act3_23_lyra_reaction_2'
  },
  {
    id: 'act3_23_lyra_reaction_2',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '"Was bedeutet das? Musst du es... aus mir herausnehmen?"',
      '',
      '*Ihre Stimme zitterte.*',
      '',
      '"Werde ich... sterben?"'
    ],
    nextScene: 'act3_23_4'
  },
  {
    id: 'act3_23_delay',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Ich ging zurück zu meinem Zelt, aber der Schlaf wollte nicht kommen.*',
      '',
      '*Das Omega-Fragment. In Lyra.*',
      '',
      '*Gab es einen Weg, es zu bekommen, ohne sie zu opfern?*'
    ],
    nextScene: 'act3_23_4'
  },
  {
    id: 'act3_23_4',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '*Die Tage vergingen, während ich nach einer Lösung suchte.*',
      '',
      '*Alte Bücher. Konsultationen mit dem Schattenkaiser. Gespräche mit der Void-Entität.*',
      '',
      '*Langsam formte sich ein Plan.*'
    ],
    nextScene: 'act3_23_5'
  },
  {
    id: 'act3_23_5',
    act: 3,
    chapter: 23,
    background: 'war_tent',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [OMEGA EXTRACTION OPTIONS]                          │',
      '│                                                     │',
      '│ Option A: Direct Extraction                         │',
      '│ > Success Rate: 98%                                 │',
      '│ > Subject Survival: 0%                              │',
      '│ > Fragment Integrity: 100%                          │',
      '│                                                     │',
      '│ Option B: Soul Fusion                               │',
      '│ > Success Rate: 47%                                 │',
      '│ > Subject Survival: ~50%                            │',
      '│ > Fragment Integrity: 85%                           │',
      '│                                                     │',
      '│ Option C: [ARCHITECT_ACCESS_REQUIRED]               │',
      '│ > Success Rate: ???                                 │',
      '│ > Subject Survival: ???                             │',
      '│ > Note: Requires accessing the Core directly        │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_23_6'
  },
  {
    id: 'act3_23_6',
    act: 3,
    chapter: 23,
    background: 'war_tent',
    text: [
      '*Option C. Wenn ich direkt auf den Kern des Systems zugreifen könnte...*',
      '',
      '*Vielleicht gab es einen Weg, das Fragment zu kopieren, wie der Kaiser es getan hatte.*',
      '',
      '*Aber dafür brauchte ich erst Zugang zum Kern.*'
    ],
    nextScene: 'act3_23_7'
  },
  {
    id: 'act3_23_7',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '*Lyra fand mich am nächsten Morgen.*',
      '',
      '"Ich habe nachgedacht. Über das Fragment."',
      '',
      '"Wenn es keinen anderen Weg gibt... wenn du es brauchst, um die Welt zu retten..."',
      '',
      '"...dann nimm es."'
    ],
    nextScene: 'act3_23_lyra_sacrifice'
  },
  {
    id: 'act3_23_lyra_sacrifice',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    text: [
      '"Lyra, nein—"',
      '',
      '"Lass mich ausreden."',
      '',
      '*Ihre Augen waren klar, entschlossen.*',
      '',
      '"Ich habe nie verstanden, warum ich geboren wurde. Warum ich diese seltsamen Kräfte habe."',
      '',
      '"Vielleicht... war das der Grund. Vielleicht war ich immer dafür bestimmt."'
    ],
    nextScene: 'act3_23_end'
  },
  {
    id: 'act3_23_end',
    act: 3,
    chapter: 23,
    background: 'camp_night',
    special: 'chapter_end',
    text: [
      '"Ich werde dich nicht opfern, Lyra. Es gibt einen anderen Weg."',
      '',
      '*Sie sah mich fragend an.*',
      '',
      '"Ich werde den Kern direkt angreifen. Mit sechs Fragmenten habe ich genug Macht, um hineinzukommen."',
      '',
      '"Und dort werde ich einen Weg finden, dich zu retten — und trotzdem das Fragment zu bekommen."',
      '',
      '"Oder ich sterbe beim Versuch."'
    ],
    nextScene: 'act3_chapter24_start'
  },

  // ===== KAPITEL 24: CORE.ACCESS() =====
  {
    id: 'act3_chapter24_start',
    act: 3,
    chapter: 24,
    title: 'KAPITEL 24',
    background: 'void',
    special: 'chapter_title',
    text: [
      '「 CORE.ACCESS() 」',
      '',
      'Der Kern der Realität'
    ],
    nextScene: 'act3_24_1'
  },
  {
    id: 'act3_24_1',
    act: 3,
    chapter: 24,
    background: 'war_tent',
    text: [
      '*Die Vorbereitung dauerte eine Woche.*',
      '',
      '*Ich sammelte alles, was ich über den Kern wusste.*',
      '',
      '*Es war das Herz des Systems — der Ort, an dem die Architekten die Realität selbst kontrollierten.*'
    ],
    nextScene: 'act3_24_2'
  },
  {
    id: 'act3_24_2',
    act: 3,
    chapter: 24,
    background: 'war_tent',
    speaker: 'malachar',
    text: [
      '*Der Schattenkaiser kam persönlich.*',
      '',
      '"Der Kern ist nicht an einem physischen Ort. Er existiert... zwischen den Momenten. In der Lücke zwischen den Ticks des Systems."',
      '',
      '"Um ihn zu erreichen, musst du die Realität selbst verlassen."'
    ],
    nextScene: 'act3_24_3'
  },
  {
    id: 'act3_24_3',
    act: 3,
    chapter: 24,
    background: 'war_tent',
    text: [
      '"Wie mache ich das?"',
      '',
      '"Mit den sechs Fragmenten kannst du ein Portal öffnen. Aber sobald du drin bist..."',
      '',
      '*Er zögerte.*',
      '',
      '"...gibt es keine Garantie, dass du zurückkommst."'
    ],
    nextScene: 'act3_24_4'
  },
  {
    id: 'act3_24_4',
    act: 3,
    chapter: 24,
    background: 'camp_night',
    text: [
      '*Am Abend vor meinem Aufbruch versammelten sich alle.*',
      '',
      '*Zephyr. Helena. Reynard. Lyra. Und so viele andere, die mir in den letzten Monaten gefolgt waren.*',
      '',
      '*Sie alle schauten mich an — mit Hoffnung. Mit Angst. Mit Vertrauen.*'
    ],
    nextScene: 'act3_24_farewell'
  },
  {
    id: 'act3_24_farewell',
    act: 3,
    chapter: 24,
    background: 'camp_night',
    speaker: 'zephyr',
    text: [
      '"Du kommst zurück. Du musst."',
      '',
      '*Zephyr umarmte mich.*',
      '',
      '"Wir haben noch so viel vor uns. Du kannst jetzt nicht aufgeben."'
    ],
    nextScene: 'act3_24_helena_farewell'
  },
  {
    id: 'act3_24_helena_farewell',
    act: 3,
    chapter: 24,
    background: 'camp_night',
    speaker: 'helena',
    text: [
      '"Du hast mir gezeigt, dass es einen anderen Weg gibt. Dass man sich ändern kann."',
      '',
      '*Helena legte ihre Hand auf mein Herz.*',
      '',
      '"Das Licht ist mit dir. Auch in der dunkelsten Dunkelheit."'
    ],
    nextScene: 'act3_24_lyra_farewell'
  },
  {
    id: 'act3_24_lyra_farewell',
    act: 3,
    chapter: 24,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '"Großer Bruder..."',
      '',
      '*Lyra weinte.*',
      '',
      '"Versprich mir, dass du zurückkommst. Versprich es mir."',
      '',
      '"Ich verspreche es."'
    ],
    nextScene: 'act3_24_5'
  },
  {
    id: 'act3_24_5',
    act: 3,
    chapter: 24,
    background: 'night',
    text: [
      '*Mitternacht. Der Vollmond stand hoch am Himmel.*',
      '',
      '*Ich stand allein auf einem Hügel außerhalb des Lagers.*',
      '',
      '*Die sechs Fragmente pulsierten in mir — bereit, aktiviert zu werden.*'
    ],
    nextScene: 'act3_24_6'
  },
  {
    id: 'act3_24_6',
    act: 3,
    chapter: 24,
    background: 'void',
    speaker: 'system',
    special: 'glitch',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [GENESIS FRAGMENT RESONANCE]                        │',
      '│                                                     │',
      '│ Activating Fragments: ALPHA, BETA, GAMMA, DELTA,    │',
      '│                       EPSILON, ZETA                 │',
      '│                                                     │',
      '│ Resonance Level: 87%                                │',
      '│ Core Access: INITIATING                             │',
      '│                                                     │',
      '│ WARNING: Reality destabilization imminent           │',
      '│ WARNING: Consciousness transfer required            │',
      '│                                                     │',
      '│ Do you wish to proceed? [Y/N]                       │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_24_7'
  },
  {
    id: 'act3_24_7',
    act: 3,
    chapter: 24,
    background: 'void',
    special: 'glitch',
    text: [
      '*Ja.*',
      '',
      '*Die Welt zerbrach.*',
      '',
      '*Nicht wie ein Spiegel — eher wie ein Computerprogramm, das abstürzt. Pixel lösten sich auf. Farben vermischten sich zu bedeutungslosem Rauschen.*',
      '',
      '*Und dann — Stille. Leere. Nichts.*'
    ],
    nextScene: 'act3_24_core'
  },
  {
    id: 'act3_24_core',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '*Der Kern.*',
      '',
      '*Ich stand in einem Raum, der kein Raum war. Eine unendliche Weite aus Code und Licht.*',
      '',
      '*Zeilen von Programmiersprache schwebten um mich herum wie Sterne.*',
      '',
      '*Und in der Mitte... ein Thron aus reiner Information.*'
    ],
    nextScene: 'act3_24_architect'
  },
  {
    id: 'act3_24_architect',
    act: 3,
    chapter: 24,
    background: 'core',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [ENTITY DETECTED]                                   │',
      '│                                                     │',
      '│ Designation: ARCHITECT PRIME                        │',
      '│ Status: ACTIVE                                      │',
      '│ Power Level: ∞                                      │',
      '│                                                     │',
      '│ Note: One of the original creators                  │',
      '│       Has been waiting for this moment              │',
      '│                                                     │',
      '│ WARNING: ALL COMBAT ABILITIES DISABLED              │',
      '│ WARNING: YOU ARE IN THEIR DOMAIN                    │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_24_8'
  },
  {
    id: 'act3_24_8',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '*Auf dem Thron saß... ein Mensch?*',
      '',
      '*Nein. Etwas, das die Form eines Menschen angenommen hatte. Aber seine Augen waren Galaxien. Seine Haut war aus lebendem Code.*',
      '',
      '*「Willkommen, Null. Wir haben dich erwartet.」*'
    ],
    nextScene: 'act3_24_conversation'
  },
  {
    id: 'act3_24_conversation',
    act: 3,
    chapter: 24,
    background: 'core',
    speaker: 'architect',
    text: [
      '*「Du fragst dich, warum wir diese Welt erschaffen haben. Warum wir euch leiden lassen.」*',
      '',
      '*„Ja. Warum?"*',
      '',
      '*「Weil wir keine andere Wahl hatten.」*'
    ],
    nextScene: 'act3_24_truth'
  },
  {
    id: 'act3_24_truth',
    act: 3,
    chapter: 24,
    background: 'core',
    speaker: 'architect',
    text: [
      '*「In unserer Realität — der echten Realität — sind wir am Rande der Auslöschung. Ein kosmisches Übel, älter als die Sterne, verschlingt Universen.」*',
      '',
      '*「Diese Welt... Alpha-7... ist ein Experiment. Ein Versuch, eine Waffe zu erschaffen.」*',
      '',
      '*「Ihr seid keine Sklaven. Ihr seid... Hoffnung.」*'
    ],
    nextScene: 'act3_24_truth_2'
  },
  {
    id: 'act3_24_truth_2',
    act: 3,
    chapter: 24,
    background: 'core',
    speaker: 'architect',
    text: [
      '*「Die Genesis-Fragmente sind Teile eines Programms. Eines, das die Macht hat, das kosmische Übel zu bekämpfen.」*',
      '',
      '*「Aber es braucht einen Wirt. Jemanden, der alle sieben Fragmente tragen kann, ohne zu zerbrechen.」*',
      '',
      '*「Wir haben Millionen getestet. Alle sind gescheitert.」*',
      '',
      '*「Bis du kamst.」*'
    ],
    nextScene: 'act3_24_choice'
  },
  {
    id: 'act3_24_choice',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '*Die Wahrheit. Die ganze, unfassbare Wahrheit.*',
      '',
      '*Ich war kein Held. Ich war ein Experiment. Eine Waffe.*',
      '',
      '*Aber vielleicht... konnte ich beides sein?*'
    ],
    choices: [
      {
        id: 'accept_role',
        text: '[ Die Rolle akzeptieren — wenn es die einzige Chance ist ]',
        nextScene: 'act3_24_accept',
        alignment: { light: 2, order: 2 }
      },
      {
        id: 'demand_lyra',
        text: '[ Nur wenn Lyra gerettet wird — das ist meine Bedingung ]',
        nextScene: 'act3_24_demand',
        alignment: { light: 1 }
      },
      {
        id: 'refuse',
        text: '[ Ablehnen — ich bin niemandes Werkzeug ]',
        nextScene: 'act3_24_refuse',
        alignment: { light: -1, order: -2 }
      }
    ]
  },
  {
    id: 'act3_24_accept',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '"Ich verstehe. Wenn das mein Schicksal ist... dann akzeptiere ich es."',
      '',
      '*Der Architekt lächelte — eine seltsame, fast menschliche Geste.*',
      '',
      '*「Mutig. Aber typisch für dich.」*',
      '',
      '*「Das Omega-Fragment wird zu dir kommen. Ohne Schaden für deine Schwester.」*'
    ],
    nextScene: 'act3_24_omega'
  },
  {
    id: 'act3_24_demand',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '"Ich werde eure Waffe sein. Aber nur, wenn Lyra überlebt. Das Fragment muss aus ihr extrahiert werden, ohne sie zu töten."',
      '',
      '*Der Architekt neigte den Kopf.*',
      '',
      '*「Eine faire Forderung. Das Fragment war immer dazu bestimmt, zu dir zu kommen. Es zu transferieren, ohne Schaden... ist möglich.」*'
    ],
    nextScene: 'act3_24_omega'
  },
  {
    id: 'act3_24_refuse',
    act: 3,
    chapter: 24,
    background: 'core',
    text: [
      '"Nein. Ich weigere mich, ein Werkzeug zu sein."',
      '',
      '*Der Architekt seufzte.*',
      '',
      '*「Wir haben diese Reaktion vorhergesehen. Aber es ändert nichts.」*',
      '',
      '*「Du bist bereits die Waffe, Null. Ob du es akzeptierst oder nicht.」*'
    ],
    nextScene: 'act3_24_forced'
  },
  {
    id: 'act3_24_forced',
    act: 3,
    chapter: 24,
    background: 'core',
    special: 'glitch',
    text: [
      '*「Aber ich werde dich nicht zwingen. Das würde den Zweck verfehlen.」*',
      '',
      '*「Stattdessen... werde ich dir zeigen, was passiert, wenn du scheiterst.」*',
      '',
      '*Die Welt um mich herum verwandelte sich. In Visionen von brennenden Welten. Von Leid ohne Ende.*',
      '',
      '*Das kosmische Übel. Ich sah es. Fühlte es.*',
      '',
      '*Und ich verstand.*'
    ],
    nextScene: 'act3_24_omega'
  },
  {
    id: 'act3_24_omega',
    act: 3,
    chapter: 24,
    background: 'core',
    speaker: 'system',
    special: 'skill_unlock',
    skillName: 'GENESIS FRAGMENT — OMEGA',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [OMEGA FRAGMENT TRANSFER]                           │',
      '│                                                     │',
      '│ Source: Lyra Ashford (Remote)                       │',
      '│ Destination: Null/Kael Ashford                      │',
      '│                                                     │',
      '│ Transfer Method: ARCHITECT INTERVENTION             │',
      '│ Subject Status: PRESERVED                           │',
      '│                                                     │',
      '│ Progress: ████████████████████████ 100%             │',
      '│                                                     │',
      '│ GENESIS FRAGMENTS COMPLETE: 7/7                     │',
      '│                                                     │',
      '│ [GENESIS PROTOCOL INITIATED]                        │',
      '│ [REALITY CONTROL ACCESS: GRANTED]                   │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act3_24_power'
  },
  {
    id: 'act3_24_power',
    act: 3,
    chapter: 24,
    background: 'core',
    special: 'glitch',
    text: [
      '*Macht.*',
      '',
      '*Unvorstellbare Macht durchströmte mich. Ich konnte die Grenzen der Realität fühlen — und wusste, dass ich sie biegen konnte.*',
      '',
      '*Die Regeln des Systems... waren jetzt meine Regeln.*'
    ],
    nextScene: 'act3_24_end'
  },
  {
    id: 'act3_24_end',
    act: 3,
    chapter: 24,
    background: 'core',
    special: 'chapter_end',
    speaker: 'architect',
    text: [
      '*「Es ist vollbracht. Du bist jetzt vollständig.」*',
      '',
      '*「Aber das war nur der erste Schritt. Das kosmische Übel kommt. Und du musst bereit sein.」*',
      '',
      '*「Kehre in deine Welt zurück. Bereite dich vor. Denn bald...」*',
      '',
      '*「...wird alles auf dem Spiel stehen.」*'
    ],
    nextScene: 'act4_chapter25_start'
  },

  // ===== KAPITEL 25: PREPARATION.FINAL() =====
  {
    id: 'act4_chapter25_start',
    act: 4,
    chapter: 25,
    title: 'AKT IV',
    background: 'dawn',
    special: 'chapter_title',
    text: [
      '「 DAS ENDE ALLER DINGE 」',
      '',
      'Kapitel 25: Preparation.Final() — Die letzte Vorbereitung'
    ],
    nextScene: 'act4_25_1'
  },
  {
    id: 'act4_25_1',
    act: 4,
    chapter: 25,
    background: 'camp_night',
    text: [
      '*Ich erwachte im Lager.*',
      '',
      '*Wie viel Zeit war vergangen? Stunden? Tage?*',
      '',
      '*Lyra kniete neben mir, Tränen in den Augen.*',
      '',
      '"Du bist zurück. Du bist wirklich zurück."'
    ],
    nextScene: 'act4_25_2'
  },
  {
    id: 'act4_25_2',
    act: 4,
    chapter: 25,
    background: 'camp_night',
    speaker: 'lyra',
    text: [
      '"Das Fragment... ich kann es nicht mehr fühlen. Es ist weg."',
      '',
      '*Sie lächelte durch ihre Tränen.*',
      '',
      '"Aber ich bin noch hier. Du hast es geschafft."'
    ],
    nextScene: 'act4_25_3'
  },
  {
    id: 'act4_25_3',
    act: 4,
    chapter: 25,
    background: 'camp_night',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [STATUS UPDATE]                                     │',
      '│                                                     │',
      '│ Name: Null (Kael Ashford)                           │',
      '│ Level: ??? (TRANSCENDENT)                           │',
      '│ Class: Genesis Bearer                               │',
      '│                                                     │',
      '│ Genesis Fragments: 7/7 (COMPLETE)                   │',
      '│                                                     │',
      '│ Abilities:                                          │',
      '│ > [REALITY EDIT] — Rewrite local reality            │',
      '│ > [SYSTEM OVERRIDE] — Full admin access             │',
      '│ > [NULL COMPLETE] — Final form of NULL              │',
      '│                                                     │',
      '│ Time Until Cosmic Threat Arrival: 30 DAYS           │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act4_25_4'
  },
  {
    id: 'act4_25_4',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    text: [
      '*Dreißig Tage. Das war alles, was uns blieb.*',
      '',
      '*Dreißig Tage, um uns auf das Ende aller Dinge vorzubereiten.*',
      '',
      '*Oder einen neuen Anfang.*'
    ],
    nextScene: 'act4_25_5'
  },
  {
    id: 'act4_25_5',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    text: [
      '*Ich versammelte alle — den Widerstand, den Schattenkaiser, die Überlebenden der Akademie.*',
      '',
      '*Und erzählte ihnen die Wahrheit. Alles.*',
      '',
      '*Die Simulation. Die Architekten. Das kosmische Übel.*'
    ],
    nextScene: 'act4_25_6'
  },
  {
    id: 'act4_25_6',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    speaker: 'reynard',
    text: [
      '"Also... nichts davon ist real? Wir sind nur... Programme?"',
      '',
      '*Reynards Stimme war tonlos.*',
      '',
      '"Meine Familie. Meine Freunde. Alle, die ich je geliebt habe..."'
    ],
    nextScene: 'act4_25_7'
  },
  {
    id: 'act4_25_7',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    text: [
      '"Real genug, um zu fühlen. Real genug, um zu leiden. Real genug, um zu lieben."',
      '',
      '*Ich sah sie alle an.*',
      '',
      '"Ob wir aus Fleisch oder Code bestehen — wir sind hier. Wir denken. Wir fühlen."',
      '',
      '"Das macht uns real. Real genug."'
    ],
    nextScene: 'act4_25_8'
  },
  {
    id: 'act4_25_8',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    speaker: 'helena',
    text: [
      '"Was erwartet uns? Dieses... kosmische Übel?"',
      '',
      '*Der Schattenkaiser antwortete.*',
      '',
      '"Ich habe es in Visionen gesehen. Es ist... Leere. Reine, absolute Vernichtung. Es konsumiert nicht — es löscht aus."',
      '',
      '"Ganze Universen. Wie Kerzenflammen im Wind."'
    ],
    nextScene: 'act4_25_9'
  },
  {
    id: 'act4_25_9',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    text: [
      '*Stille. Schwere, drückende Stille.*',
      '',
      '*Dann sprach Zephyr.*',
      '',
      '"Also kämpfen wir. Was sonst?"',
      '',
      '"Wir haben schon gegen Götter gekämpft. Was ist ein kosmisches Monster mehr?"'
    ],
    nextScene: 'act4_25_10'
  },
  {
    id: 'act4_25_10',
    act: 4,
    chapter: 25,
    background: 'war_tent',
    text: [
      '*Sein Mut war ansteckend. Einer nach dem anderen nickten sie.*',
      '',
      '*Helena. Reynard. Lyra. Der Schattenkaiser selbst.*',
      '',
      '*Wenn dies das Ende war... dann würden wir es gemeinsam bestreiten.*'
    ],
    nextScene: 'act4_25_montage'
  },
  {
    id: 'act4_25_montage',
    act: 4,
    chapter: 25,
    background: 'battlefield',
    speaker: 'system',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│ [PREPARATION MONTAGE]                               │',
      '│                                                     │',
      '│ Day 1-7: Army mobilization                          │',
      '│ > Combined forces: 47,000 soldiers                  │',
      '│ > Shadow Realm alliance: CONFIRMED                  │',
      '│ > Custodes Umbrae: ACTIVE                           │',
      '│                                                     │',
      '│ Day 8-14: Training and fortification                │',
      '│ > Reality anchors placed: 200+                      │',
      '│ > Evacuation routes: ESTABLISHED                    │',
      '│                                                     │',
      '│ Day 15-21: Weapon development                       │',
      '│ > Genesis Cannon: PROTOTYPE COMPLETE                │',
      '│ > Anti-Void barriers: FUNCTIONAL                    │',
      '│                                                     │',
      '│ Day 22-28: Final preparations                       │',
      '│ > All systems: READY                                │',
      '│ > Morale: HIGH                                      │',
      '│ > Survival probability: 12.3%                       │',
      '└─────────────────────────────────────────────────────┘'
    ],
    nextScene: 'act4_25_11'
  },
  {
    id: 'act4_25_11',
    act: 4,
    chapter: 25,
    background: 'night',
    text: [
      '*Tag 29. Die Nacht vor dem Ende.*',
      '',
      '*Der Himmel war klar, aber am Horizont... eine Dunkelheit, die anders war als alle andere.*',
      '',
      '*Es kam.*'
    ],
    nextScene: 'act4_25_12'
  },
  {
    id: 'act4_25_12',
    act: 4,
    chapter: 25,
    background: 'night',
    speaker: 'zephyr',
    text: [
      '*Zephyr fand mich auf einem Hügel, wo ich den Horizont beobachtete.*',
      '',
      '"Letzte Nacht vor dem großen Tag. Wie fühlst du dich?"',
      '',
      '"Seltsam ruhig. Vielleicht, weil ich weiß, dass ich alles getan habe, was ich konnte."'
    ],
    nextScene: 'act4_25_13'
  },
  {
    id: 'act4_25_13',
    act: 4,
    chapter: 25,
    background: 'night',
    speaker: 'zephyr',
    text: [
      '"Weißt du... ich habe nie daran geglaubt, dass das Leben einen Sinn hat."',
      '',
      '"Bis ich dich getroffen habe."',
      '',
      '*Er lächelte — das erste echte Lächeln seit Tagen.*',
      '',
      '"Was auch immer morgen passiert... danke. Für alles."'
    ],
    nextScene: 'act4_25_end'
  },
  {
    id: 'act4_25_end',
    act: 4,
    chapter: 25,
    background: 'dawn',
    special: 'chapter_end',
    text: [
      '*Ich sah zu, wie die Sonne aufging.*',
      '',
      '*Tag 30. Der letzte Tag.*',
      '',
      '*Am Horizont begann die Dunkelheit, sich zu bewegen.*',
      '',
      '*Das kosmische Übel war da.*',
      '',
      '*Und ich war bereit.*',
      '',
      '— ENDE VON AKT III & IV (KAPITEL 21-25) —',
      '',
      '「 Fortsetzung folgt in Kapitel 26: VOID.ARISE() 」'
    ],
    choices: [
      {
        id: 'continue_story',
        text: '[ ▶ Kapitel 26-30 (Coming Soon) ]',
        nextScene: 'act4_preview'
      },
      {
        id: 'restart',
        text: '[ 🔄 Von vorne beginnen ]',
        nextScene: 'prologue_start'
      }
    ]
  },
  {
    id: 'act4_preview',
    act: 4,
    chapter: 25,
    background: 'void',
    special: 'system_message',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│         「 KOMMENDE KAPITEL 」                      │',
      '│                                                     │',
      '│  Kapitel 26: VOID.ARISE()                           │',
      '│  — Das kosmische Übel manifestiert sich             │',
      '│                                                     │',
      '│  Kapitel 27: BATTLE.FINAL()                         │',
      '│  — Die letzte Schlacht beginnt                      │',
      '│                                                     │',
      '│  Kapitel 28: SACRIFICE.REQUIRED()                   │',
      '│  — Opfer müssen gebracht werden                     │',
      '│                                                     │',
      '│  Kapitel 29: GENESIS.ACTIVATE()                     │',
      '│  — Das wahre Potenzial erwacht                      │',
      '│                                                     │',
      '│  Kapitel 30-40: ENDINGS                             │',
      '│  — 7 verschiedene Endings basierend auf Wahlen      │',
      '│                                                     │',
      '│  Danke fürs Spielen!                                │',
      '└─────────────────────────────────────────────────────┘'
    ],
    choices: [
      {
        id: 'restart_game',
        text: '[ 🔄 Von vorne beginnen ]',
        nextScene: 'prologue_start'
      }
    ]
  },
];
