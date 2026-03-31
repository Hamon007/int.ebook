import { Scene } from '../../types/game';

export const prologueScenes: Scene[] = [
  // ===== PROLOG: GAME OVER - NEW GAME+ =====
  {
    id: 'prologue_start',
    act: 0,
    chapter: 0,
    title: 'PROLOG',
    background: 'server_room',
    special: 'chapter_title',
    text: [
      '「 GAME OVER — NEW GAME+ 」',
      '',
      'Kapitel 0: Das Ende ist der Anfang'
    ],
    nextScene: 'prologue_1'
  },
  {
    id: 'prologue_1',
    act: 0,
    chapter: 0,
    background: 'server_room',
    text: [
      'Das Summen der Server war das Einzige, was mich je wirklich beruhigt hatte.',
      '',
      'Tausende blinkende LEDs, das konstante Rauschen der Lüfter, die Wärme der Maschinen — für die meisten Menschen wäre es die Hölle. Für mich war es Heimat.',
      '',
      '*Ich lehnte mich in meinem Stuhl zurück und rieb mir die müden Augen.*'
    ],
    nextScene: 'prologue_2'
  },
  {
    id: 'prologue_2',
    act: 0,
    chapter: 0,
    background: 'server_room',
    text: [
      '03:47 Uhr.',
      '',
      'Wieder eine Nachtschicht. Wieder allein im Serverraum von GENESIS ONLINE.',
      '',
      'Drei Jahre hatte ich an diesem Spiel gearbeitet. Drei Jahre Lebenszeit, in denen ich Dungeons designte, Kampfsysteme balancierte, und NPCs Persönlichkeiten gab.',
      '',
      'Und wofür?'
    ],
    nextScene: 'prologue_3'
  },
  {
    id: 'prologue_3',
    act: 0,
    chapter: 0,
    background: 'server_room',
    text: [
      'Das Spiel würde nächste Woche eingestellt werden. Zu wenig Spieler. Zu wenig Geld. Zu spät.',
      '',
      '*Ich starrte auf meinen Bildschirm. Die letzte Fehlermeldung blinkte rot:*',
      '',
      '```',
      'ERROR 0x00000000: NULL_REFERENCE_EXCEPTION',
      'SYSTEM CANNOT LOCATE ENTITY',
      'ENTITY DOES NOT EXIST IN REGISTRY',
      '```',
      '',
      'Ironisch. Selbst das Spiel wusste, dass ich nicht existierte.'
    ],
    nextScene: 'prologue_4'
  },
  {
    id: 'prologue_4',
    act: 0,
    chapter: 0,
    background: 'server_room',
    text: [
      '*Plötzlich — ein Geräusch. Nicht das normale Summen.*',
      '',
      'Ein Surren. Dann ein Knacken.',
      '',
      'Die Server begannen zu vibrieren.',
      '',
      '「 WARNUNG: KRITISCHE SYSTEMÜBERLASTUNG 」',
      '「 NOTABSCHALTUNG FEHLGESCHLAGEN 」',
      '「 KERNTEMPERATUR: 847°C UND STEIGEND 」'
    ],
    nextScene: 'prologue_5'
  },
  {
    id: 'prologue_5',
    act: 0,
    chapter: 0,
    background: 'server_room',
    special: 'glitch',
    text: [
      '*Ich versuchte aufzustehen, aber meine Beine gehorchten nicht.*',
      '',
      'Das Licht flackerte. Die Luft wurde heiß. Zu heiß.',
      '',
      'Und dann —',
      '',
      '█████████████████████████████',
      '█████ SYSTEM FAILURE █████',
      '█████████████████████████████',
      '',
      '— explodierte die Welt in weißem Licht.'
    ],
    nextScene: 'prologue_void'
  },
  {
    id: 'prologue_void',
    act: 0,
    chapter: 0,
    background: 'void',
    text: [
      '...',
      '',
      '...',
      '',
      '...',
      '',
      '*Stille.*',
      '',
      '*Absolute, vollkommene Stille.*',
      '',
      '*Kein Schmerz. Kein Körper. Kein... Ich?*'
    ],
    nextScene: 'prologue_void_2'
  },
  {
    id: 'prologue_void_2',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '*Eine Stimme. Nein — nicht eine Stimme. Ein Konzept, das direkt in mein Bewusstsein gepflanzt wurde.*',
      '',
      '『 Oh? Ein Fehler im Transfer-Protokoll? 』',
      '',
      '『 Interessant. Du solltest nicht hier sein. 』',
      '',
      '『 Du solltest nirgendwo sein. 』'
    ],
    nextScene: 'prologue_void_3'
  },
  {
    id: 'prologue_void_3',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '*Ich versuchte zu sprechen, aber ich hatte keinen Mund. Keinen Körper. Nichts.*',
      '',
      '『 Die anderen — die "Helden" — werden mit großer Fanfare empfangen. 』',
      '',
      '『 Das System gibt ihnen Segen. Die Götter geben ihnen Macht. 』',
      '',
      '『 Aber du? Du bist durch eine Lücke gefallen. Ein Datenfehler. 』',
      '',
      '『 Das System sieht dich nicht. Die Götter sehen dich nicht. 』'
    ],
    nextScene: 'prologue_choice_1'
  },
  {
    id: 'prologue_choice_1',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '『 Normalerweise würde ich solche Fehler... korrigieren. 』',
      '',
      '『 Aber du bist... amüsant. 』',
      '',
      '『 Also biete ich dir eine Wahl: 』'
    ],
    choices: [
      {
        id: 'choice_power',
        text: '「 Gib mir Macht. Ich will alles zerstören, was mich zerstört hat. 」',
        nextScene: 'prologue_power_response',
        type: 'moral',
        effects: {
          alignment: { light: -20, order: -10 }
        }
      },
      {
        id: 'choice_understanding',
        text: '「 Ich will verstehen. Was ist dieser Ort? Wer bist du? 」',
        nextScene: 'prologue_understand_response',
        type: 'moral',
        effects: {
          alignment: { light: 10, order: 10 }
        }
      },
      {
        id: 'choice_acceptance',
        text: '「 Ich akzeptiere, was auch immer kommt. Ich hatte ohnehin nichts mehr zu verlieren. 」',
        nextScene: 'prologue_accept_response',
        type: 'moral',
        effects: {
          alignment: { light: 0, order: 0 }
        }
      }
    ]
  },
  {
    id: 'prologue_power_response',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '*Die Entität... lachte? Es fühlte sich an wie Nadeln in meinem Bewusstsein.*',
      '',
      '『 HAHAHA! Typisch für einen Sterblichen! 』',
      '',
      '『 Macht? Ich kann dir keine Macht geben. 』',
      '',
      '『 Aber ich kann dir etwas Besseres geben: 』',
      '',
      '『 Die Abwesenheit von Begrenzungen. 』'
    ],
    nextScene: 'prologue_null_grant'
  },
  {
    id: 'prologue_understand_response',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '『 Verstehen? Du willst verstehen? 』',
      '',
      '*Eine Pause. Das Nichts um mich herum schien zu pulsieren.*',
      '',
      '『 Vielleicht bist du doch nicht wie die anderen. 』',
      '',
      '『 Ich bin... nennen wir es ein Überbleibsel. Eine Narbe in der Realität. 』',
      '',
      '『 Und du wirst bald mehr verstehen, als du ertragen kannst. 』'
    ],
    nextScene: 'prologue_null_grant'
  },
  {
    id: 'prologue_accept_response',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '『 Akzeptanz? Wie... ungewöhnlich. 』',
      '',
      '*Das Nichts um mich herum wurde wärmer. Sanfter.*',
      '',
      '『 Die meisten schreien. Flehen. Kämpfen. 』',
      '',
      '『 Du... lässt einfach los. 』',
      '',
      '『 Vielleicht ist das genau die Eigenschaft, die du brauchen wirst. 』'
    ],
    nextScene: 'prologue_null_grant'
  },
  {
    id: 'prologue_null_grant',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    special: 'skill_unlock',
    systemMessage: 'SKILL ERHALTEN: [NULL]',
    text: [
      '『 Ich gebe dir das Einzige, was ich habe: 』',
      '',
      '『 Die Fähigkeit, NICHTS zu sein. 』',
      '',
      '╔══════════════════════════════════════════╗',
      '║  SKILL ERWORBEN: [NULL]                  ║',
      '║  Rang: ERROR                             ║',
      '║  Du existierst außerhalb des Systems.    ║',
      '║  Das System kann dich nicht sehen.       ║',
      '║  Die Götter können dich nicht finden.    ║',
      '║  Du bist ein Fehler. Eine Anomalie.      ║',
      '║  Du bist... frei.                        ║',
      '╚══════════════════════════════════════════╝'
    ],
    effects: {
      skills: ['[NULL]']
    },
    nextScene: 'prologue_final'
  },
  {
    id: 'prologue_final',
    act: 0,
    chapter: 0,
    background: 'void',
    character: 'void_entity',
    text: [
      '『 Die Welt, in die ich dich schicke, heißt AETHERMERE. 』',
      '',
      '『 Sie ist... nicht das, was sie zu sein scheint. 』',
      '',
      '『 Die Götter dort sind keine Götter. Das System ist kein Segen. 』',
      '',
      '『 Und die "Helden", die sie beschwören... 』',
      '',
      '*Eine weitere Pause. Schwer. Bedeutungsschwanger.*',
      '',
      '『 Finde die Wahrheit. Oder werde von ihr zerstört. 』'
    ],
    nextScene: 'prologue_end'
  },
  {
    id: 'prologue_end',
    act: 0,
    chapter: 0,
    background: 'void',
    special: 'glitch',
    text: [
      '*Das Nichts um mich herum begann zu zittern.*',
      '',
      '*Risse erschienen in der Dunkelheit — nein, nicht Risse. Code.*',
      '',
      '*Endlose Ströme von leuchtenden Symbolen.*',
      '',
      '『 Eine letzte Warnung: Vertraue dem System nicht. 』',
      '',
      '『 Und wenn sie dich finden sollten... 』',
      '',
      '『 ...lauf. 』',
      '',
      '*Und dann wurde ich geboren.*'
    ],
    nextScene: 'act1_chapter1_start'
  }
];
