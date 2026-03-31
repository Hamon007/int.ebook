import { Scene } from '../../types/game';

export const act2Scenes: Scene[] = [
  // ===== AKT II: DIE AKADEMIE =====
  // Kapitel 9-16 (Academy Arc)
  
  // ===== KAPITEL 9: ENROLLMENT.EXE =====
  {
    id: 'act2_chapter9_start',
    act: 2,
    chapter: 9,
    title: 'AKT II',
    background: 'academy_gates',
    special: 'chapter_title',
    text: [
      '「 DIE AKADEMIE 」',
      '',
      'Kapitel 9: Enrollment.exe — Die Aufnahmeprüfung'
    ],
    nextScene: 'act2_9_1'
  },
  {
    id: 'act2_9_1',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    text: [
      '*Drei Monate später.*',
      '',
      '*Die Königliche Akademie der Magischen Künste ragte vor mir auf wie eine Festung aus einer anderen Zeit.*',
      '',
      '*Türme aus weißem Marmor streckten sich dem Himmel entgegen. Magische Runen pulsierten in den Mauern. Fliegende Plattformen transportierten Studenten zwischen den Gebäuden.*'
    ],
    nextScene: 'act2_9_2'
  },
  {
    id: 'act2_9_2',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    text: [
      '*Das System-Interface flackerte auf.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [AREA SCAN]                             │',
      '│                                         │',
      '│ Location: Royal Academy Main Gate       │',
      '│ Security Level: ████████░░ (80%)        │',
      '│ Mana Density: EXTREMELY HIGH            │',
      '│                                         │',
      '│ WARNING: Multiple high-level entities   │',
      '│ detected. Recommend maintaining [NULL]  │',
      '│ status at all times.                    │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_3'
  },
  {
    id: 'act2_9_3',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    character: 'lyra',
    text: [
      '*Lyra stand neben mir, ihr Gesicht eine Mischung aus Aufregung und Nervosität.*',
      '',
      '"Kannst du es glauben, Kai? Wir sind wirklich hier!"',
      '',
      '*Sie trug die schlichte Uniform der Prüfungskandidaten — ein einfaches weißes Gewand mit dem Emblem der Akademie.*',
      '',
      '"Tausende bewerben sich jedes Jahr. Nur zweihundert werden aufgenommen."'
    ],
    nextScene: 'act2_9_4'
  },
  {
    id: 'act2_9_4',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    text: [
      '*Ich nickte, während meine Augen über die Menge der anderen Kandidaten wanderten.*',
      '',
      '*Söhne und Töchter von Adeligen in feinster Seide. Kinder von reichen Kaufleuten mit teuren magischen Artefakten. Und dazwischen — vereinzelt — Leute wie wir.*',
      '',
      '*Provinzkinder mit Träumen und wenig mehr.*'
    ],
    nextScene: 'act2_9_5'
  },
  {
    id: 'act2_9_5',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    text: [
      '*Marcus hatte uns alles beigebracht, was er konnte. Der Baron hatte Empfehlungsschreiben besorgt. Sogar der Graf hatte — widerwillig — seine Unterstützung gegeben.*',
      '',
      '*Aber hier? Hier zählte nur eins: Talent.*',
      '',
      '*Oder zumindest sollte es das.*'
    ],
    nextScene: 'act2_9_6'
  },
  {
    id: 'act2_9_6',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    special: 'system_message',
    systemMessage: 'IDENTITY SCAN DETECTED',
    text: [
      '*Ein Kribbeln lief über meine Haut.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ALERT]                                 │',
      '│                                         │',
      '│ Incoming scan detected!                 │',
      '│ Source: Academy Security Ward           │',
      '│                                         │',
      '│ [NULL] status automatically engaged.    │',
      '│                                         │',
      '│ Scan result (external view):            │',
      '│ > Name: Kai Wake                        │',
      '│ > Level: 12                             │',
      '│ > Class: Wanderer (Common)              │',
      '│ > Threat Level: MINIMAL                 │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_7'
  },
  {
    id: 'act2_9_7',
    act: 2,
    chapter: 9,
    background: 'academy_gates',
    text: [
      '*Perfekt. Das System zeigte genau das, was ich wollte.*',
      '',
      '*Ein Niemand. Ein durchschnittlicher Kandidat aus der Provinz. Nichts Besonderes.*',
      '',
      '*Niemand würde zweimal hinsehen.*'
    ],
    nextScene: 'act2_9_8'
  },
  {
    id: 'act2_9_8',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Die Tore öffneten sich, und wir strömten hinein.*',
      '',
      '*Die Eingangshalle war atemberaubend. Kristallene Kronleuchter schwebten ohne sichtbare Aufhängung. Portraits vergangener Absolventen beobachteten uns mit lebendigen Augen. Geister-Diener glitten lautlos durch die Menge.*',
      '',
      '"Alle Prüfungskandidaten zur Großen Arena!"',
      '',
      '*Eine magisch verstärkte Stimme hallte durch die Hallen.*'
    ],
    nextScene: 'act2_9_9'
  },
  {
    id: 'act2_9_9',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Die Große Arena war ein gewaltiges Amphitheater unter freiem Himmel.*',
      '',
      '*Über tausend Kandidaten drängten sich auf den Rängen. In der Mitte der Arena: eine erhöhte Plattform mit fünf thronartigen Sesseln.*',
      '',
      '*Die Prüfungskommission.*'
    ],
    nextScene: 'act2_9_10'
  },
  {
    id: 'act2_9_10',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Mein System scannte automatisch.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN - EXAMINATION COMMITTEE]  │',
      '│                                         │',
      '│ 1. Grand Magister Aldric Thornwood      │',
      '│    Level: 87 | Class: Archmage          │',
      '│    Status: Academy Headmaster           │',
      '│                                         │',
      '│ 2. Professor Selena Nightwhisper        │',
      '│    Level: 72 | Class: Shadow Mage       │',
      '│    Status: Department Head - Dark Arts  │',
      '│                                         │',
      '│ 3. Professor Brutus Ironforge           │',
      '│    Level: 68 | Class: Battle Mage       │',
      '│    Status: Department Head - Combat     │',
      '│                                         │',
      '│ 4. Lady Meridia Sunweaver               │',
      '│    Level: 74 | Class: High Priestess    │',
      '│    Status: Temple Representative        │',
      '│                                         │',
      '│ 5. ???                                  │',
      '│    Level: ??? | Class: ???              │',
      '│    Status: UNREADABLE                   │',
      '│    [WARNING: Entity masks detected]     │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_11'
  },
  {
    id: 'act2_9_11',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Der fünfte Prüfer. Sein Gesicht war verdeckt von einer silbernen Maske.*',
      '',
      '*Selbst mein System konnte ihn nicht lesen. Das bedeutete entweder, dass er extrem mächtig war... oder dass er Technologie besaß, die dem System überlegen war.*',
      '',
      '*Beides war beunruhigend.*'
    ],
    nextScene: 'act2_9_12'
  },
  {
    id: 'act2_9_12',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Der Grand Magister erhob sich. Seine Stimme hallte durch die Arena, obwohl er nicht zu schreien schien.*',
      '',
      '"Willkommen, junge Aspiranten, zur 847. Aufnahmeprüfung der Königlichen Akademie!"',
      '',
      '*Stille. Absolute Aufmerksamkeit.*',
      '',
      '"Die Prüfung besteht aus drei Teilen. Theorie. Praxis. Und... einem besonderen Test."'
    ],
    nextScene: 'act2_9_13'
  },
  {
    id: 'act2_9_13',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '"Der theoretische Teil prüft euer Wissen über magische Grundlagen. Der praktische Teil eure Fähigkeit, dieses Wissen anzuwenden."',
      '',
      '*Er pausierte, ein seltsames Lächeln auf seinen Lippen.*',
      '',
      '"Der dritte Teil... nun. Den werdet ihr erleben, wenn ihr so weit kommt."'
    ],
    nextScene: 'act2_9_14'
  },
  {
    id: 'act2_9_14',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Gemurmel brach aus. Nervöse Blicke wurden ausgetauscht.*',
      '',
      '"Die theoretische Prüfung beginnt in einer Stunde. Nutzt die Zeit, um euch vorzubereiten."',
      '',
      '*Mit einer Handbewegung erschienen magische Portale an den Seiten der Arena.*',
      '',
      '"Warteräume durch die Portale. Viel Glück."'
    ],
    nextScene: 'act2_9_15'
  },
  {
    id: 'act2_9_15',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    character: 'lyra',
    text: [
      '*Im Warteraum war die Atmosphäre angespannt.*',
      '',
      '"Kai..." Lyra biss sich auf die Lippe. "Was, wenn ich versage? Meine Familie hat alles investiert, um mich hierher zu schicken."',
      '',
      '*Ich sah die Angst in ihren Augen. Die Last der Erwartungen.*'
    ],
    nextScene: 'act2_9_16'
  },
  {
    id: 'act2_9_16',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Was sage ich ihr?*'
    ],
    choices: [
      {
        id: 'encourage_lyra',
        text: '"Du schaffst das. Ich habe dein Training gesehen — du bist bereit."',
        nextScene: 'act2_9_17_encourage',
        alignment: { light: 5 }
      },
      {
        id: 'honest_lyra',
        text: '"Angst ist normal. Aber lass sie dich nicht kontrollieren."',
        nextScene: 'act2_9_17_honest',
        alignment: { order: 3 }
      },
      {
        id: 'strategic_lyra',
        text: '"Konzentrier dich auf deine Stärken. Feuermagie. Da bist du besser als die meisten hier."',
        nextScene: 'act2_9_17_strategic',
        alignment: { order: 5 }
      }
    ]
  },
  {
    id: 'act2_9_17_encourage',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    character: 'lyra',
    text: [
      '*Lyras Gesicht hellte sich auf.*',
      '',
      '"Du... du glaubst wirklich an mich?"',
      '',
      '"Natürlich. Du hast in drei Monaten mehr gelernt als die meisten in Jahren."',
      '',
      '*Sie lächelte — ein echtes Lächeln, das ihre Augen erreichte.*',
      '',
      '"Danke, Kai. Das bedeutet mir viel."'
    ],
    nextScene: 'act2_9_18'
  },
  {
    id: 'act2_9_17_honest',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    character: 'lyra',
    text: [
      '*Lyra blinzelte.*',
      '',
      '"Das... ist nicht gerade ermutigend."',
      '',
      '"Es ist ehrlich. Angst ist ein Werkzeug. Nutze sie, um fokussiert zu bleiben, aber lass sie nicht dein Denken vernebeln."',
      '',
      '*Sie nickte langsam.*',
      '',
      '"Du klingst wie Marcus."'
    ],
    nextScene: 'act2_9_18'
  },
  {
    id: 'act2_9_17_strategic',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    character: 'lyra',
    text: [
      '*Lyra dachte nach.*',
      '',
      '"Du hast recht. Feuermagie. Das ist mein Element."',
      '',
      '"Genau. In der praktischen Prüfung — zeig ihnen, was du kannst. Nicht, was du nicht kannst."',
      '',
      '*Ihre Schultern entspannten sich merklich.*',
      '',
      '"Okay. Ich fokussiere mich auf meine Stärken."'
    ],
    nextScene: 'act2_9_18'
  },
  {
    id: 'act2_9_18',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Bevor wir weiter sprechen konnten, erschien eine Gestalt vor uns.*',
      '',
      '*Ein junger Mann in teurer Kleidung. Blondes Haar, perfekt frisiert. Augen, die auf uns herabsahen wie auf Insekten.*',
      '',
      '*Hinter ihm: zwei Lakaien und ein Mädchen mit gelangweiltem Gesichtsausdruck.*'
    ],
    nextScene: 'act2_9_19'
  },
  {
    id: 'act2_9_19',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    special: 'system_message',
    systemMessage: 'NEW ENTITY DETECTED',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: Aldric von Steinberg              │',
      '│ Level: 18                               │',
      '│ Class: Noble Scion (Rare)               │',
      '│                                         │',
      '│ Notable Traits:                         │',
      '│ > [Aristocratic Bearing] - +50% social  │',
      '│   influence among nobles                │',
      '│ > [Inherited Magic: Lightning]          │',
      '│ > [Pride of House Steinberg]            │',
      '│                                         │',
      '│ Disposition: Arrogant                   │',
      '│ Threat Level: Low (socially dangerous)  │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_20'
  },
  {
    id: 'act2_9_20',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '"Nun, nun, was haben wir denn hier?"',
      '',
      '*Seine Stimme triefte vor gespielter Freundlichkeit.*',
      '',
      '"Provinzler, wenn ich mich nicht irre? Wie... entzückend. Die Akademie nimmt wirklich jeden auf heutzutage."',
      '',
      '*Gelächter von seinen Begleitern.*'
    ],
    nextScene: 'act2_9_21'
  },
  {
    id: 'act2_9_21',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    character: 'lyra',
    text: [
      '*Lyra ballte die Fäuste, Hitze strahlte von ihr aus.*',
      '',
      '"Wer glaubst du, wer du bist—"',
      '',
      '"Lyra." *Ich legte eine Hand auf ihre Schulter.*',
      '',
      '*Der Adlige lachte.*',
      '',
      '"Oh, sie hat Feuer! Wie passend für ein Bauernmädchen. Zumindest kann sie kochen."'
    ],
    nextScene: 'act2_9_22'
  },
  {
    id: 'act2_9_22',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Wie reagiere ich?*'
    ],
    choices: [
      {
        id: 'ignore_noble',
        text: '[IGNORIEREN] Nicht reagieren. Er will nur eine Reaktion provozieren.',
        nextScene: 'act2_9_23_ignore',
        alignment: { order: 5 }
      },
      {
        id: 'verbal_counter',
        text: '[VERBAL KONTERN] "Steinberg? Ist das nicht die Familie, die letztes Jahr fast bankrott gegangen wäre?"',
        nextScene: 'act2_9_23_verbal',
        alignment: { shadow: 5 }
      },
      {
        id: 'challenge_noble',
        text: '[HERAUSFORDERN] "Wenn du so überlegen bist — warum sehen wir uns nicht in der Prüfung?"',
        nextScene: 'act2_9_23_challenge',
        alignment: { light: 3 }
      }
    ]
  },
  {
    id: 'act2_9_23_ignore',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Ich wandte mich ab und zog Lyra mit mir.*',
      '',
      '"Komm. Wir haben Besseres zu tun."',
      '',
      '"W-was? Ihr geht einfach?"',
      '',
      '*Aldric klang fast beleidigt, dass wir nicht auf seine Provokation eingingen.*',
      '',
      '"Hey! Ich rede noch mit euch!"',
      '',
      '*Ich ignorierte ihn weiter.*'
    ],
    nextScene: 'act2_9_24'
  },
  {
    id: 'act2_9_23_verbal',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Aldrics Gesicht verfärbte sich rot.*',
      '',
      '"Was... was hast du gesagt?"',
      '',
      '"Oh, weißt du das nicht? Mein Fehler. Ich dachte, der Sohn wüsste, wie es um die Familienfinanzen steht."',
      '',
      '*Das Mädchen hinter ihm kicherte. Aldric wirbelte herum.*',
      '',
      '"Clarissa! Das ist nicht komisch!"',
      '',
      '*Ich nutzte die Ablenkung und zog Lyra weg.*'
    ],
    nextScene: 'act2_9_24'
  },
  {
    id: 'act2_9_23_challenge',
    act: 2,
    chapter: 9,
    background: 'academy_hallway',
    text: [
      '*Aldrics Augen verengten sich.*',
      '',
      '"Du... wagst es, mich herauszufordern?"',
      '',
      '"Keine Herausforderung. Nur eine Feststellung. Die Prüfung wird zeigen, wer wirklich Talent hat — und wer nur einen berühmten Namen."',
      '',
      '*Stille. Dann ein gefährliches Lächeln.*',
      '',
      '"Gut. Sehr gut. Ich werde mir dein Gesicht merken, Provinzler."'
    ],
    nextScene: 'act2_9_24'
  },
  {
    id: 'act2_9_24',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '*Eine Stunde später. Prüfungsraum.*',
      '',
      '*Hunderte von Schreibpulten, jedes mit einem magischen Siegel versehen, das Schummeln verhinderte. Oder es zumindest versuchen sollte.*',
      '',
      '*Vor mir: ein leeres Pergament und eine Feder.*'
    ],
    nextScene: 'act2_9_25'
  },
  {
    id: 'act2_9_25',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '"Die theoretische Prüfung beginnt... JETZT!"',
      '',
      '*Das Pergament füllte sich mit Fragen.*',
      '',
      '*Ich überflog sie. Magische Grundlagen. Runentheorie. Geschichte der Magie. Elementare Affinitäten.*',
      '',
      '*Dank meiner Fähigkeit, Systeminformationen zu lesen, wusste ich die Antworten auf die meisten Fragen.*',
      '',
      '*Aber sollte ich das zeigen?*'
    ],
    nextScene: 'act2_9_26'
  },
  {
    id: 'act2_9_26',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '*Zu gut abschneiden würde Aufmerksamkeit erregen. Zu schlecht, und ich würde nicht aufgenommen.*',
      '',
      '*Zeit für strategische Mittelmäßigkeit.*'
    ],
    choices: [
      {
        id: 'test_average',
        text: '[DURCHSCHNITTLICH] Genug richtig beantworten für eine sichere Aufnahme, aber nicht genug, um aufzufallen.',
        nextScene: 'act2_9_27_average',
        alignment: { shadow: 3 }
      },
      {
        id: 'test_good',
        text: '[GUT] Solide Leistung zeigen — top 20% ist akzeptabel.',
        nextScene: 'act2_9_27_good',
        alignment: { order: 3 }
      },
      {
        id: 'test_excellent',
        text: '[EXZELLENT] Alles geben. Wissen ist keine Schande.',
        nextScene: 'act2_9_27_excellent',
        alignment: { light: 5, visibility: 10 }
      }
    ]
  },
  {
    id: 'act2_9_27_average',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '*Ich beantwortete die Fragen sorgfältig — richtig genug, um zu bestehen, falsch genug, um zu verschwinden.*',
      '',
      '*Die perfekte Tarnung.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [STEALTH CHECK]                         │',
      '│                                         │',
      '│ Academic Performance: 67/100            │',
      '│ Rank: 412/1247                          │',
      '│                                         │',
      '│ Status: PASSED (barely noticed)         │',
      '│ Attention Level: MINIMAL                │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_28'
  },
  {
    id: 'act2_9_27_good',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '*Ich zeigte solides Wissen — genug, um Respekt zu verdienen, aber nicht genug für Scheinwerfer.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ACADEMIC PERFORMANCE]                  │',
      '│                                         │',
      '│ Score: 84/100                           │',
      '│ Rank: 89/1247                           │',
      '│                                         │',
      '│ Status: PASSED (noted as promising)     │',
      '│ Attention Level: MODERATE               │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_28'
  },
  {
    id: 'act2_9_27_excellent',
    act: 2,
    chapter: 9,
    background: 'academy_classroom',
    text: [
      '*Ich beantwortete jede Frage mit präziser Genauigkeit.*',
      '',
      '*Wenn ich schon hier war, warum nicht zeigen, was ich konnte?*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ACADEMIC PERFORMANCE]                  │',
      '│                                         │',
      '│ Score: 98/100                           │',
      '│ Rank: 3/1247                            │',
      '│                                         │',
      '│ Status: EXCEPTIONAL                     │',
      '│ Attention Level: HIGH                   │',
      '│                                         │',
      '│ WARNING: Performance has attracted      │',
      '│ attention from examination committee.   │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_28'
  },
  {
    id: 'act2_9_28',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Zweiter Teil. Praktische Prüfung.*',
      '',
      '*Wir standen wieder in der Arena, aber diesmal in der Mitte. Um uns herum: magische Zielscheiben, Hindernisse, und simulierte Gegner.*',
      '',
      '"Ihr habt fünf Minuten, um eure Fähigkeiten zu demonstrieren. Kreativität wird belohnt."'
    ],
    nextScene: 'act2_9_29'
  },
  {
    id: 'act2_9_29',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Vor mir materialisierte sich ein Hologramm-Gegner. Ein Standard-Kampfgolem.*',
      '',
      '*Level 15. Keine besonderen Fähigkeiten. Ein einfacher Test.*',
      '',
      '*Aber ich war nicht hier, um einfach zu bestehen.*'
    ],
    choices: [
      {
        id: 'practical_stealth',
        text: '[STEALTH] Den Golem mit [NULL] verwirren und schnell neutralisieren.',
        nextScene: 'act2_9_30_stealth',
        alignment: { shadow: 5 }
      },
      {
        id: 'practical_combat',
        text: '[KAMPF] Direkter Kampf mit Schwert und grundlegender Magie.',
        nextScene: 'act2_9_30_combat',
        alignment: { order: 3 }
      },
      {
        id: 'practical_creative',
        text: '[KREATIV] [PARAMETER EDIT] nutzen, um den Golem gegen sich selbst zu wenden.',
        nextScene: 'act2_9_30_creative',
        alignment: { shadow: 3, visibility: 5 }
      }
    ]
  },
  {
    id: 'act2_9_30_stealth',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Ich aktivierte [NULL].*',
      '',
      '*Der Golem... verlor mich. Seine Sensoren suchten, fanden nichts.*',
      '',
      '*Ich bewegte mich hinter ihn, ein schneller Schnitt an der kritischen Rune auf seinem Rücken.*',
      '',
      '*Er kollabierte.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [PRACTICAL EXAM RESULT]                 │',
      '│                                         │',
      '│ Time: 8 seconds                         │',
      '│ Method: Stealth Elimination             │',
      '│ Damage Taken: 0                         │',
      '│                                         │',
      '│ Evaluation: EFFICIENT                   │',
      '│ Note: "Unusual technique. Worth         │',
      '│ observing."                             │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_31'
  },
  {
    id: 'act2_9_30_combat',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Direkter Ansatz.*',
      '',
      '*Ich zog mein Schwert — ein einfaches Stahlschwert, nichts Besonderes — und engagierte den Golem.*',
      '',
      '*Block. Ausweichen. Konter. Die Bewegungen, die Marcus mir beigebracht hatte.*',
      '',
      '*Nach dreißig Sekunden intensiven Kampfes fand ich eine Öffnung und zerstörte seinen Kern.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [PRACTICAL EXAM RESULT]                 │',
      '│                                         │',
      '│ Time: 34 seconds                        │',
      '│ Method: Direct Combat                   │',
      '│ Damage Taken: Minor                     │',
      '│                                         │',
      '│ Evaluation: SOLID                       │',
      '│ Note: "Good fundamentals. Standard      │',
      '│ combat style."                          │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_31'
  },
  {
    id: 'act2_9_30_creative',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Ich konzentrierte mich auf die Parameter des Golems.*',
      '',
      '[PARAMETER EDIT]',
      '> Target: Combat Golem #247',
      '> Parameter: Target_Priority',
      '> Current Value: "Candidate_Kai_Wake"',
      '> New Value: "Self"',
      '',
      '*Der Golem erstarrte. Dann... begann er, sich selbst zu schlagen.*',
      '',
      '*Die Prüfer starrten.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [PRACTICAL EXAM RESULT]                 │',
      '│                                         │',
      '│ Time: 3 seconds                         │',
      '│ Method: ??? (Unidentified)              │',
      '│ Damage Taken: 0                         │',
      '│                                         │',
      '│ Evaluation: UNPRECEDENTED               │',
      '│ Note: "HOW? Requires investigation."    │',
      '│                                         │',
      '│ WARNING: You have attracted significant │',
      '│ attention from the masked examiner.     │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_31'
  },
  {
    id: 'act2_9_31',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    character: 'lyra',
    text: [
      '*Lyra war nach mir dran.*',
      '',
      '*Ihr Golem materialisierte sich, und sie... explodierte in Aktion.*',
      '',
      '*Feuerbälle. Flammenwände. Eine Spirale aus reinem Feuer, die den Golem innerhalb von Sekunden schmolz.*',
      '',
      '"WOAH!"',
      '',
      '*Selbst einige der Adeligen applaudierten.*'
    ],
    nextScene: 'act2_9_32'
  },
  {
    id: 'act2_9_32',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Nachdem alle Kandidaten ihre praktische Prüfung absolviert hatten, trat der Grand Magister wieder vor.*',
      '',
      '"Beeindruckend. Ihr habt alle mehr Potenzial gezeigt, als ich erwartet hätte."',
      '',
      '*Er pausierte.*',
      '',
      '"Aber der letzte Test... der wird zeigen, wer wirklich bereit ist."'
    ],
    nextScene: 'act2_9_33'
  },
  {
    id: 'act2_9_33',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '"Der dritte Test ist ein simulierter Dungeon. Ihr werdet in Gruppen von fünf eingeteilt."',
      '',
      '*Mein Magen sank. Gruppen. Das bedeutete Zeugen.*',
      '',
      '"Die Gruppen wurden bereits zugeteilt. Sucht eure Nummer auf den Anzeigen und findet eure Teamkameraden."'
    ],
    nextScene: 'act2_9_34'
  },
  {
    id: 'act2_9_34',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Ich fand meine Gruppennummer: 47.*',
      '',
      '*Lyra war nicht dabei. Sie war Gruppe 23.*',
      '',
      '*Stattdessen... mein Herz sank, als ich die Namen las.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [TEAM ASSIGNMENT]                       │',
      '│                                         │',
      '│ Group 47:                               │',
      '│ 1. Kai Wake (You)                       │',
      '│ 2. Aldric von Steinberg                 │',
      '│ 3. Clarissa Moonweaver                  │',
      '│ 4. Theron Blackwood                     │',
      '│ 5. Nina Silverstream                    │',
      '│                                         │',
      '│ Dungeon: Echoing Caves (Difficulty: C)  │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_35'
  },
  {
    id: 'act2_9_35',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Aldric von Steinberg. Der arrogante Adlige von vorhin.*',
      '',
      '*Das würde... interessant werden.*'
    ],
    nextScene: 'act2_9_36'
  },
  {
    id: 'act2_9_36',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '*Die Echoing Caves.*',
      '',
      '*Ein simulierter Dungeon, der unter der Akademie existierte. Nicht lebensbedrohlich, aber realistisch genug, um wahres Potenzial zu zeigen.*',
      '',
      '*Meine Gruppe stand vor dem Eingang. Die Spannung war greifbar.*'
    ],
    nextScene: 'act2_9_37'
  },
  {
    id: 'act2_9_37',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '*Aldric übernahm sofort das Kommando.*',
      '',
      '"Hört zu. Ich bin der höchste Level hier, also führe ich. Clarissa, du bist Heilung. Theron, Fernkampf. Nina, Unterstützung. Und du..."',
      '',
      '*Er musterte mich verächtlich.*',
      '',
      '"Du bleibst hinten und störst nicht."'
    ],
    nextScene: 'act2_9_38'
  },
  {
    id: 'act2_9_38',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '*Nina — ein kleines Mädchen mit silbernem Haar — sah mich entschuldigend an.*',
      '',
      '*Theron — dunkle Haut, kühle Augen — sagte gar nichts. Er beobachtete nur.*',
      '',
      '*Clarissa — das Mädchen, das vorhin gelacht hatte — wirkte gelangweilt.*'
    ],
    choices: [
      {
        id: 'accept_role',
        text: '[AKZEPTIEREN] "Verstanden." Lass ihn führen. Beobachte.',
        nextScene: 'act2_9_39_accept',
        alignment: { shadow: 3 }
      },
      {
        id: 'suggest_change',
        text: '[VORSCHLAGEN] "Vielleicht sollten wir zuerst einen Plan machen?"',
        nextScene: 'act2_9_39_suggest',
        alignment: { order: 3 }
      },
      {
        id: 'challenge_role',
        text: '[HERAUSFORDERN] "Höchster Level bedeutet nicht beste Führung."',
        nextScene: 'act2_9_39_challenge',
        alignment: { light: 3 }
      }
    ]
  },
  {
    id: 'act2_9_39_accept',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '*Ich nickte.*',
      '',
      '"Verstanden."',
      '',
      '*Aldric grinste triumphierend. Er dachte, er hätte gewonnen.*',
      '',
      '*Er ahnte nicht, dass ich aus dem Hintergrund viel effektiver arbeiten konnte.*'
    ],
    nextScene: 'act2_9_40'
  },
  {
    id: 'act2_9_39_suggest',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '"Ein Plan wäre gut. Was wissen wir über die Echoing Caves?"',
      '',
      '*Theron sprach zum ersten Mal.*',
      '',
      '"Höhlensystem mit drei Ebenen. Echo-Kreaturen, die Geräusche nachahmen. Ein Boss am Ende."',
      '',
      '*Aldric wirkte irritiert, dass jemand anderes sprach.*',
      '',
      '"Das wusste ich auch! Los jetzt!"'
    ],
    nextScene: 'act2_9_40'
  },
  {
    id: 'act2_9_39_challenge',
    act: 2,
    chapter: 9,
    background: 'dungeon_entrance',
    text: [
      '*Aldrics Gesicht verfärbte sich.*',
      '',
      '"Was hast du gesagt?"',
      '',
      '"Level ist nicht alles. Strategie, Teamwork, Situationsbewusstsein — all das zählt mehr."',
      '',
      '*Theron nickte leicht. Nina sah hoffnungsvoll aus. Clarissa gähnte.*',
      '',
      '"Wir... werden sehen." Aldrics Stimme war gefährlich leise.'
    ],
    nextScene: 'act2_9_40'
  },
  {
    id: 'act2_9_40',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '*Wir betraten die Höhlen.*',
      '',
      '*Sofort umgab uns Dunkelheit. Seltsame Echos hallten von den Wänden — unsere eigenen Schritte, verzerrt und vervielfacht.*',
      '',
      '*Mein System aktivierte sich automatisch.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [DUNGEON SCAN]                          │',
      '│                                         │',
      '│ Location: Echoing Caves - Level 1       │',
      '│ Threats Detected: 7 (Minor)             │',
      '│ Traps: 3                                │',
      '│ Hidden Passages: 2                      │',
      '│                                         │',
      '│ Recommendation: Avoid central path.     │',
      '│ Trap concentration high.                │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_41'
  },
  {
    id: 'act2_9_41',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '*Aldric marschierte den zentralen Pfad entlang.*',
      '',
      '*Direkt auf eine Fallgrube zu.*',
      '',
      '*Sollte ich warnen? Oder ihn hineinfallen lassen?*'
    ],
    choices: [
      {
        id: 'warn_aldric',
        text: '[WARNEN] "Stopp! Da ist eine Falle!"',
        nextScene: 'act2_9_42_warn',
        alignment: { light: 5 }
      },
      {
        id: 'subtle_guide',
        text: '[SUBTIL] "Hey, hat jemand das Glitzern an der Wand links gesehen?"',
        nextScene: 'act2_9_42_subtle',
        alignment: { shadow: 3, order: 3 }
      },
      {
        id: 'let_fall',
        text: '[BEOBACHTEN] Nichts sagen. Manchmal muss man aus Fehlern lernen.',
        nextScene: 'act2_9_42_fall',
        alignment: { shadow: 5 }
      }
    ]
  },
  {
    id: 'act2_9_42_warn',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '"STOPP!"',
      '',
      '*Aldric erstarrte, einen Fuß über der getarnten Grube.*',
      '',
      '"Was—"',
      '',
      '*Ich warf einen Stein nach vorne. Er verschwand in der Dunkelheit... und fiel. Und fiel. Und fiel.*',
      '',
      '"...Oh."',
      '',
      '*Theron warf mir einen respektvollen Blick zu. "Gute Augen."*'
    ],
    nextScene: 'act2_9_43'
  },
  {
    id: 'act2_9_42_subtle',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '"Hey, hat jemand das Glitzern an der Wand links gesehen?"',
      '',
      '*Alle wandten sich nach links. In dem Moment trat Clarissa versehentlich auf den Rand der Falle.*',
      '',
      '*CRACK*',
      '',
      '*Ein Teil des Bodens gab nach. Aldric sprang zurück.*',
      '',
      '"Was zur— Eine Falle!?"',
      '',
      '*Ich unterdrückte ein Lächeln. Subtil. Effektiv.*'
    ],
    nextScene: 'act2_9_43'
  },
  {
    id: 'act2_9_42_fall',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '*Aldric trat auf die Falle.*',
      '',
      '*Der Boden gab nach. Er schrie.*',
      '',
      '*Aber — natürlich — war dies ein Übungsdungeon. Magische Netze fingen ihn auf, bevor er weit fiel.*',
      '',
      '"WAS ZUR HÖLLE!?"',
      '',
      '*Er hing in einem Netz, fünf Meter unter uns, das Gesicht rot vor Wut und Scham.*',
      '',
      '*Nina eilte zur Kante. "Aldric! Bist du okay?"*'
    ],
    nextScene: 'act2_9_43'
  },
  {
    id: 'act2_9_43',
    act: 2,
    chapter: 9,
    background: 'dungeon_dark',
    text: [
      '*Wir setzten unseren Weg fort. Vorsichtiger diesmal.*',
      '',
      '*Echo-Kreaturen lauerten in den Schatten — semi-transparente Wesen, die Geräusche absorbierten und als verzerrte Echos wiedergaben.*',
      '',
      '*Aldric versuchte, sie mit Blitzmagie zu bekämpfen. Laut. Ineffektiv.*',
      '',
      '*Theron nutzte leise Pfeile. Effektiver.*',
      '',
      '*Ich... blieb im Schatten und eliminierte die, die die anderen nicht sahen.*'
    ],
    nextScene: 'act2_9_44'
  },
  {
    id: 'act2_9_44',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Dritte Ebene. Die Boss-Kammer.*',
      '',
      '*Ein gewaltiges Echo-Konstrukt wartete auf uns. Ein Golem aus kristallisiertem Sound, der jeden Angriff als verstärktes Echo zurückwarf.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [BOSS SCAN]                             │',
      '│                                         │',
      '│ Name: Echo Colossus                     │',
      '│ Level: 22                               │',
      '│ Type: Sound Construct                   │',
      '│                                         │',
      '│ Abilities:                              │',
      '│ > [Sound Reflection] - Returns attacks  │',
      '│ > [Sonic Roar] - AoE damage             │',
      '│ > [Echo Clone] - Creates duplicates     │',
      '│                                         │',
      '│ Weakness: Silence / Void-type attacks   │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_9_45'
  },
  {
    id: 'act2_9_45',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Void-Typ. Das war meine Domäne.*',
      '',
      '*Aber wenn ich [NULL] auf den Boss anwende... würde jeder sehen, was ich kann.*',
      '',
      '*Aldric stürmte bereits vor.*',
      '',
      '"DONNERRRR—"',
      '',
      '*Sein Blitzangriff reflektierte zurück. Er flog durch die Kammer und krachte gegen die Wand.*',
      '',
      '"ALDRIC!"'
    ],
    nextScene: 'act2_9_46'
  },
  {
    id: 'act2_9_46',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Clarissa eilte zu ihm, Heilmagie strömte aus ihren Händen.*',
      '',
      '*Nina versuchte, den Boss mit Wassermagie zu verlangsamen. Minimaler Effekt.*',
      '',
      '*Theron feuerte Pfeile — sie reflektierten ebenfalls.*',
      '',
      '*Der Koloss wandte sich uns zu. Bereit für seinen Sonic Roar.*',
      '',
      '*Wenn er das tat, würden wir alle ausgeschaltet werden.*'
    ],
    choices: [
      {
        id: 'reveal_power',
        text: '[NULL AKTIVIEREN] Das Team retten, auch wenn es meine Fähigkeiten enthüllt.',
        nextScene: 'act2_9_47_reveal',
        alignment: { light: 10, visibility: 15 }
      },
      {
        id: 'partial_assist',
        text: '[SUBTLE ASSIST] Einen Teil der Schallwellen mit einem "Zauber" dämpfen.',
        nextScene: 'act2_9_47_partial',
        alignment: { shadow: 5, order: 5 }
      },
      {
        id: 'strategic_retreat',
        text: '[RÜCKZUG] "Alle in Deckung! Wir brauchen einen Plan!"',
        nextScene: 'act2_9_47_retreat',
        alignment: { order: 5 }
      }
    ]
  },
  {
    id: 'act2_9_47_reveal',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    special: 'skill_unlock',
    systemMessage: '[NULL] - FULL ACTIVATION',
    text: [
      '*Keine Zeit für Subtilität.*',
      '',
      '*Ich aktivierte [NULL] in seiner vollen Form.*',
      '',
      '*Stille breitete sich aus. Absolute, unheimliche Stille.*',
      '',
      '*Der Koloss... konnte nicht brüllen. Sein Geräusch wurde... verschluckt.*',
      '',
      '*Und in dieser Stille griff ich an.*'
    ],
    nextScene: 'act2_9_48_reveal'
  },
  {
    id: 'act2_9_48_reveal',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Ohne Sound hatte der Koloss keine Macht. Meine Klinge schnitt durch seinen kristallinen Körper wie durch Schaum.*',
      '',
      '*Er zersplitterte. Aufgelöst von der Stille.*',
      '',
      '*Das Echo in der Höhle... verschwand.*',
      '',
      '*Meine Teamkameraden starrten mich an.*',
      '',
      '"Was... was war das?"'
    ],
    nextScene: 'act2_9_49'
  },
  {
    id: 'act2_9_47_partial',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Ich hob meine Hand und murmelte einen erfundenen Zauberspruch.*',
      '',
      '"Silentium Minor!"',
      '',
      '*In Wahrheit aktivierte ich eine abgeschwächte Version von [NULL].*',
      '',
      '*Der Sonic Roar kam — aber gedämpft. Stark genug, um uns zu Boden zu werfen, aber nicht, um uns auszuschalten.*',
      '',
      '"Jetzt! Während er nachlädt!"'
    ],
    nextScene: 'act2_9_48_partial'
  },
  {
    id: 'act2_9_48_partial',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '*Theron verstand. Seine nächsten Pfeile zielten auf die Kristallkerne des Kolosses — nicht um Schaden zu machen, sondern um seine Klangkammern zu stören.*',
      '',
      '*Nina umhüllte uns mit einem Wasserfeld, das den reflektierten Sound absorbierte.*',
      '',
      '*Zusammen — Teamwork — brachten wir den Boss zu Fall.*',
      '',
      '*Es dauerte länger. Es war weniger spektakulär. Aber es war... normal.*'
    ],
    nextScene: 'act2_9_49'
  },
  {
    id: 'act2_9_47_retreat',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '"ALLE IN DECKUNG!"',
      '',
      '*Ich packte Nina und zog sie hinter einen Felsbrocken. Theron reagierte schnell, ebenso Clarissa mit dem verletzten Aldric.*',
      '',
      '*Der Sonic Roar fegte über uns hinweg. Selbst hinter der Deckung war es ohrenbetäubend.*',
      '',
      '*Aber wir hatten überlebt.*'
    ],
    nextScene: 'act2_9_48_retreat'
  },
  {
    id: 'act2_9_48_retreat',
    act: 2,
    chapter: 9,
    background: 'dungeon_boss',
    text: [
      '"Okay, neuer Plan." Ich zeichnete schnell in den Staub. "Er reflektiert direkte Angriffe. Aber was, wenn wir ihn mit seinen eigenen Echos überwältigen?"',
      '',
      '*Theron verstand sofort. "Ablenkungsgeräusche. Ihn verwirren."*',
      '',
      '"Genau."',
      '',
      '*Es war riskant. Aber es funktionierte. Wir lockten den Koloss mit falschen Geräuschen, bis er sich selbst destabilisierte.*'
    ],
    nextScene: 'act2_9_49'
  },
  {
    id: 'act2_9_49',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Wir verließen den Dungeon als eines der ersten Teams.*',
      '',
      '*Die Prüfer notierten unsere Zeit, unsere Verletzungen, unsere Teamdynamik.*',
      '',
      '*Der maskierte Prüfer... beobachtete mich. Ich konnte es fühlen.*'
    ],
    nextScene: 'act2_9_50'
  },
  {
    id: 'act2_9_50',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    text: [
      '*Stunden später. Die Ergebnisse.*',
      '',
      '"Die folgenden Kandidaten wurden aufgenommen..."',
      '',
      '*Namen wurden aufgerufen. Jubel. Tränen. Enttäuschung.*',
      '',
      '"Lyra Ashford."',
      '',
      '*Ich sah, wie Lyra vor Freude fast zusammenbrach.*',
      '',
      '"...Kai Wake."',
      '',
      '*Ich hatte es geschafft. Wir waren drin.*'
    ],
    nextScene: 'act2_9_51'
  },
  {
    id: 'act2_9_51',
    act: 2,
    chapter: 9,
    background: 'academy_arena',
    special: 'system_message',
    systemMessage: 'CHAPTER COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 9 ABGESCHLOSSEN]               │',
      '│                                         │',
      '│ Status: Enrolled at Royal Academy       │',
      '│                                         │',
      '│ New Connections:                        │',
      '│ > Aldric von Steinberg (Rival)          │',
      '│ > Theron Blackwood (Potential Ally)     │',
      '│ > Nina Silverstream (Acquaintance)      │',
      '│ > Clarissa Moonweaver (Neutral)         │',
      '│                                         │',
      '│ The academy awaits...                   │',
      '│ And so do its secrets.                  │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter10_start'
  },

  // ===== KAPITEL 10: CLASS.ASSIGN() =====
  {
    id: 'act2_chapter10_start',
    act: 2,
    chapter: 10,
    title: 'Kapitel 10',
    background: 'academy_hallway',
    special: 'chapter_title',
    text: [
      '「 SORTIERUNG 」',
      '',
      'Kapitel 10: Class.Assign() — Die Häuser der Akademie'
    ],
    nextScene: 'act2_10_1'
  },
  {
    id: 'act2_10_1',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '*Erster Tag als offizieller Student.*',
      '',
      '*Die Akademie war in vier Häuser unterteilt, jedes mit seiner eigenen Philosophie und Spezialisierung:*',
      '',
      '*SOLIS — Das Haus des Lichts. Heilmagie, Schutz, Diplomatie.*',
      '*UMBRA — Das Haus der Schatten. Heimlichkeit, Illusion, Informationsgewinnung.*',
      '*FERRUM — Das Haus des Stahls. Kampfmagie, Stärke, Strategie.*',
      '*ARCANUS — Das Haus der Mysterien. Forschung, Theorie, experimentelle Magie.*'
    ],
    nextScene: 'act2_10_2'
  },
  {
    id: 'act2_10_2',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '*Die Sortierungszeremonie fand in der Großen Halle statt.*',
      '',
      '*Ein antikes Artefakt — der "Seelenspiegel" — würde unsere Affinitäten lesen und uns einem Haus zuweisen.*',
      '',
      '*Ich war... besorgt. Was würde der Spiegel in mir sehen?*'
    ],
    nextScene: 'act2_10_3'
  },
  {
    id: 'act2_10_3',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    character: 'lyra',
    text: [
      '*Lyra wurde aufgerufen.*',
      '',
      '*Sie trat vor den Spiegel. Er leuchtete... rot. Dann gold.*',
      '',
      '"FERRUM!"',
      '',
      '*Applaus von den Ferrum-Tischen. Lyra strahlte, während sie zu ihrem neuen Haus ging.*'
    ],
    nextScene: 'act2_10_4'
  },
  {
    id: 'act2_10_4',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '"Aldric von Steinberg!"',
      '',
      '*Natürlich auch Ferrum. Das Haus seiner Familie seit Generationen.*',
      '',
      '*Er warf mir einen Blick zu, als er vorbeiging. Herausfordernd.*'
    ],
    nextScene: 'act2_10_5'
  },
  {
    id: 'act2_10_5',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '"Kai Wake!"',
      '',
      '*Meine Zeit.*',
      '',
      '*Ich trat vor den Seelenspiegel. Er war kalt. Uralt. Mächtig.*',
      '',
      '*Und dann...*'
    ],
    nextScene: 'act2_10_6'
  },
  {
    id: 'act2_10_6',
    act: 2,
    chapter: 10,
    background: 'void',
    special: 'system_message',
    systemMessage: 'ANOMALY DETECTED',
    text: [
      '*Der Spiegel... stockte.*',
      '',
      '*Er flackerte durch alle Farben. Weiß. Schwarz. Rot. Blau. Schwarz. Schwarz. SCHWARZ.*',
      '',
      '*Das Publikum verstummte.*',
      '',
      '"Was... was passiert da?"'
    ],
    nextScene: 'act2_10_7'
  },
  {
    id: 'act2_10_7',
    act: 2,
    chapter: 10,
    background: 'void',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ALERT - EXTERNAL SCAN DETECTED]        │',
      '│                                         │',
      '│ Source: Soul Mirror                     │',
      '│ Depth: ATTEMPTING FULL SOUL READ        │',
      '│                                         │',
      '│ [NULL] status conflicting with scan.    │',
      '│                                         │',
      '│ Options:                                │',
      '│ > Allow partial read (controlled)       │',
      '│ > Block completely (suspicious)         │',
      '│ > Feed false data (risky)               │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_8'
  },
  {
    id: 'act2_10_8',
    act: 2,
    chapter: 10,
    background: 'void',
    text: [
      '*Schnelle Entscheidung. Der Spiegel durfte nicht zu tief sehen.*'
    ],
    choices: [
      {
        id: 'partial_read',
        text: '[PARTIAL READ] Nur meine "normalen" Aspekte zeigen — Neugier, Kampfwillen, Wissensdurst.',
        nextScene: 'act2_10_9_partial',
        alignment: { shadow: 5 }
      },
      {
        id: 'block_read',
        text: '[BLOCK] Alles blockieren. Lieber verdächtig als entdeckt.',
        nextScene: 'act2_10_9_block',
        alignment: { shadow: 10 }
      },
      {
        id: 'embrace_void',
        text: '[VOID EMBRACE] Dem Spiegel meine wahre Natur zeigen — den Void.',
        nextScene: 'act2_10_9_void',
        alignment: { shadow: 15, visibility: 20 }
      }
    ]
  },
  {
    id: 'act2_10_9_partial',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '*Ich öffnete einen schmalen Spalt. Zeigte dem Spiegel nur, was ich zeigen wollte.*',
      '',
      '*Neugier. Kampfgeist. Ein Hauch von Dunkelheit — normal für jeden Abenteurer.*',
      '',
      '*Der Spiegel stabilisierte sich. Silber mit violetten Streifen.*',
      '',
      '"...UMBRA!"',
      '',
      '*Das Haus der Schatten. Passend.*'
    ],
    nextScene: 'act2_10_10'
  },
  {
    id: 'act2_10_9_block',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '*Ich schloss alles ab. [NULL] auf Maximum.*',
      '',
      '*Der Spiegel... wurde leer. Kein Bild. Keine Farbe. Nichts.*',
      '',
      '*Murmeln im Publikum. Die Prüfer tauschten Blicke.*',
      '',
      '"Das... ist noch nie passiert."',
      '',
      '*Der Grand Magister erhob sich langsam.*',
      '',
      '"Ein interessanter Fall. Vielleicht... ARCANUS. Das Haus wird ihm helfen, sein Potenzial zu erforschen."'
    ],
    nextScene: 'act2_10_10'
  },
  {
    id: 'act2_10_9_void',
    act: 2,
    chapter: 10,
    background: 'void',
    text: [
      '*Ich öffnete mich vollständig.*',
      '',
      '*Der Spiegel sah hinein. Tief. Tiefer. Bis zum Grund meiner Seele.*',
      '',
      '*Und dann... CRACK.*',
      '',
      '*Ein Riss erschien in der Oberfläche des antiken Artefakts.*',
      '',
      '*Schreie. Chaos.*',
      '',
      '"DER SPIEGEL! ER ZERBRICHT!"'
    ],
    nextScene: 'act2_10_9_void_2'
  },
  {
    id: 'act2_10_9_void_2',
    act: 2,
    chapter: 10,
    background: 'academy_grand_hall',
    text: [
      '*Aber er zerbrach nicht ganz. Der Riss stoppte.*',
      '',
      '*Und aus dem Riss sickerte... Dunkelheit. Nicht Schatten. Etwas Tieferes.*',
      '',
      '*Der Spiegel flüsterte. Nur ich konnte es hören.*',
      '',
      '「 Void-Walker. Du trägst die Signatur der Architekten. 」',
      '',
      '"...UMBRA." Der Grand Magister klang erschüttert. "Definitiv Umbra."'
    ],
    nextScene: 'act2_10_10'
  },
  {
    id: 'act2_10_10',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '*Später. Umbra-Schlafsäle.*',
      '',
      '*Die Unterkünfte waren... passend. Unterirdisch, schwach beleuchtet, mit Schatten, die sich auf unnatürliche Weise bewegten.*',
      '',
      '*Mein Zimmergenosse wartete bereits.*'
    ],
    nextScene: 'act2_10_11'
  },
  {
    id: 'act2_10_11',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: Zephyr Nighthollow                │',
      '│ Level: 16                               │',
      '│ Class: Shadow Dancer                    │',
      '│                                         │',
      '│ Notable Traits:                         │',
      '│ > [Shadow Step] - Short-range teleport  │',
      '│ > [Night Vision]                        │',
      '│ > [???] - Hidden ability detected       │',
      '│                                         │',
      '│ Disposition: Cautious/Curious           │',
      '│ Note: Hides more than he shows.         │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_12'
  },
  {
    id: 'act2_10_12',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '*Ein schlanker Junge mit schwarzem Haar und Augen, die im Dunkeln zu leuchten schienen.*',
      '',
      '"Du bist der mit dem Spiegel-Vorfall." Es war keine Frage.',
      '',
      '"...Ja."',
      '',
      '"Interessant."',
      '',
      '*Er bot mir die Hand.*',
      '',
      '"Zephyr. Nenn mich Zeph."'
    ],
    nextScene: 'act2_10_13'
  },
  {
    id: 'act2_10_13',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '*Ich schüttelte seine Hand.*',
      '',
      '"Kai."',
      '',
      '"Ich weiß." *Ein schiefes Lächeln.* "Jeder weiß. Du bist berühmt, Kai Wake."',
      '',
      '*Großartig. So viel zu meinem Plan, unbemerkt zu bleiben.*'
    ],
    nextScene: 'act2_10_14'
  },
  {
    id: 'act2_10_14',
    act: 2,
    chapter: 10,
    background: 'academy_dormitory',
    text: [
      '*Zephyr studierte mich.*',
      '',
      '"Du bist anders als die anderen. Die meisten in Umbra sind hier, weil sie Macht wollen. Kontrolle. Geheimnisse."',
      '',
      '"Und du?"',
      '',
      '"Ich bin hier, weil Schatten das Einzige sind, was ich je hatte."',
      '',
      '*Stille. Dann lachte er.*',
      '',
      '"Wow, das war düster. Sorry. Schlechte Angewohnheit."'
    ],
    nextScene: 'act2_10_15'
  },
  {
    id: 'act2_10_15',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Die nächsten Tage waren ein Wirbelwind aus Orientierung.*',
      '',
      '*Klassen: Magische Theorie, Praktische Anwendung, Geschichte, Kampftraining, Alchemie.*',
      '',
      '*Jedes Haus hatte spezielle Kurse. Umbra spezialisierte sich auf:*',
      '',
      '*Schattenmagie. Illusion. Informationsextraktion. Diplomatie der dunklen Art.*'
    ],
    nextScene: 'act2_10_16'
  },
  {
    id: 'act2_10_16',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Mein Stundenplan:*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [SCHEDULE - FIRST SEMESTER]             │',
      '│                                         │',
      '│ MONTAG:                                 │',
      '│ > 08:00 - Magische Theorie (Prof. Vex)  │',
      '│ > 10:00 - Schattenmagie (Prof. Nox)     │',
      '│ > 14:00 - Kampftraining (Prof. Ironforge)│',
      '│                                         │',
      '│ DIENSTAG:                               │',
      '│ > 09:00 - Geschichte (Prof. Dust)       │',
      '│ > 11:00 - Illusionen (Prof. Mirage)     │',
      '│ > 15:00 - Freies Training               │',
      '│                                         │',
      '│ [...weitere Tage...]                    │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_17'
  },
  {
    id: 'act2_10_17',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Meine erste Schattenmagie-Klasse.*',
      '',
      '*Professor Nox war... einschüchternd. Eine Frau, die aus Schatten selbst gemacht schien. Ihre Augen waren wie Löcher in der Realität.*',
      '',
      '"Schatten sind nicht nur Abwesenheit von Licht. Sie sind eine Dimension. Ein Raum zwischen den Räumen."',
      '',
      '*Ihre Worte resoniert mit etwas in mir.*'
    ],
    nextScene: 'act2_10_18'
  },
  {
    id: 'act2_10_18',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '"Heute lernen wir die grundlegendste Schattentechnik: Shadow Step."',
      '',
      '*Sie demonstrierte. Einen Moment war sie am Pult — im nächsten am Ende des Raums.*',
      '',
      '"In den Schatten treten. Durch sie bewegen. Heraustreten. Einfach, oder?"',
      '',
      '*Gelächter. Offensichtlich nicht einfach.*'
    ],
    nextScene: 'act2_10_19'
  },
  {
    id: 'act2_10_19',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Die Schüler versuchten es. Die meisten scheiterten. Einige schafften einen halben Meter.*',
      '',
      '*Zephyr demonstrierte mühelos perfekte Kontrolle — kein Wunder bei seinem Skill.*',
      '',
      '*Dann war ich dran.*',
      '',
      '*Shadow Step... war das nicht ähnlich wie [NULL]? In einen Raum treten, der nicht ganz real war?*'
    ],
    nextScene: 'act2_10_20'
  },
  {
    id: 'act2_10_20',
    act: 2,
    chapter: 10,
    background: 'void',
    text: [
      '*Ich konzentrierte mich. Nicht auf die Schatten — auf das Nichts dahinter.*',
      '',
      '*Und plötzlich... war ich nicht mehr im Raum.*',
      '',
      '*Ich war... überall. Nirgendwo. Der Void umgab mich.*',
      '',
      '*Dann — mit einem Gedanken — war ich am anderen Ende des Klassenzimmers.*'
    ],
    nextScene: 'act2_10_21'
  },
  {
    id: 'act2_10_21',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Stille.*',
      '',
      '*Professor Nox starrte mich an. Ihre Schattenaugen weiteten sich.*',
      '',
      '"Das... war kein Shadow Step."',
      '',
      '"Nein?"',
      '',
      '"Nein. Das war etwas anderes. Etwas Älteres."',
      '',
      '*Sie kam näher, studierte mich wie ein Insekt unter einem Mikroskop.*'
    ],
    nextScene: 'act2_10_22'
  },
  {
    id: 'act2_10_22',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '"Interessant. Sehr interessant."',
      '',
      '*Sie wandte sich an die Klasse.*',
      '',
      '"Das Zeigt: Magie hat viele Formen. Was Herr Wake demonstrierte, war keine Schattenmagie. Es war... etwas Verwandtes. Aber anders."',
      '',
      '*Sie sah mich noch einmal an.*',
      '',
      '"Wir werden darüber sprechen. Nach der Klasse."'
    ],
    nextScene: 'act2_10_23'
  },
  {
    id: 'act2_10_23',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    special: 'system_message',
    systemMessage: 'NEW SKILL VARIANT DISCOVERED',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SKILL EVOLUTION]                       │',
      '│                                         │',
      '│ [NULL] has evolved!                     │',
      '│                                         │',
      '│ New Variant: [VOID STEP]                │',
      '│ Description: Move through the Void     │',
      '│ between spaces. Unlike Shadow Step,     │',
      '│ this technique is not limited by        │',
      '│ existing shadows.                       │',
      '│                                         │',
      '│ Range: Currently Unknown                │',
      '│ Cooldown: 30 seconds                    │',
      '│ Mana Cost: Variable                     │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_24'
  },
  {
    id: 'act2_10_24',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Nach der Klasse.*',
      '',
      '*Professor Nox saß hinter ihrem Schreibtisch, Schatten tanzten um sie herum.*',
      '',
      '"Setz dich, Kai Wake."',
      '',
      '*Ich setzte mich.*',
      '',
      '"Du bist kein normaler Student."'
    ],
    nextScene: 'act2_10_25'
  },
  {
    id: 'act2_10_25',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '"Das, was du heute gemacht hast — das war keine erlernbare Magie. Das war etwas, das man hat. Oder nicht hat."',
      '',
      '*Ihre Augen bohrten sich in meine.*',
      '',
      '"Void-Affinität. Extrem selten. Gefährlich. Und von der Inquisition als ketzerisch eingestuft."',
      '',
      '*Mein Herz setzte einen Schlag aus.*'
    ],
    nextScene: 'act2_10_26'
  },
  {
    id: 'act2_10_26',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '"Aber..." *Sie lehnte sich zurück.* "Die Akademie ist nicht die Inquisition. Hier schätzen wir Wissen. Alle Arten von Wissen."',
      '',
      '"Was wollen Sie damit sagen?"',
      '',
      '"Ich will sagen: Sei vorsichtig, wem du deine Fähigkeiten zeigst. Aber verstecke sie nicht vor mir."',
      '',
      '*Ein seltenes Lächeln.*',
      '',
      '"Ich könnte dir helfen, sie zu verstehen."'
    ],
    nextScene: 'act2_10_27'
  },
  {
    id: 'act2_10_27',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Eine Mentorin? Innerhalb der Akademie?*',
      '',
      '*Das könnte nützlich sein. Oder eine Falle.*'
    ],
    choices: [
      {
        id: 'accept_mentor',
        text: '[ANNEHMEN] "Ich... würde mich über Ihre Hilfe freuen, Professorin."',
        nextScene: 'act2_10_28_accept',
        alignment: { order: 5 }
      },
      {
        id: 'cautious_mentor',
        text: '[VORSICHTIG] "Warum würden Sie einem Fremden helfen?"',
        nextScene: 'act2_10_28_cautious',
        alignment: { shadow: 3 }
      },
      {
        id: 'decline_mentor',
        text: '[ABLEHNEN] "Danke, aber ich komme allein zurecht."',
        nextScene: 'act2_10_28_decline',
        alignment: { shadow: 5 }
      }
    ]
  },
  {
    id: 'act2_10_28_accept',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Professor Nox nickte zufrieden.*',
      '',
      '"Gut. Wir treffen uns jeden Mittwochabend. Raum S-47. Erzähl niemandem davon."',
      '',
      '*Sie reichte mir einen kleinen, schwarzen Stein.*',
      '',
      '"Ein Schattenstein. Er wird dich warnen, wenn jemand uns beobachtet. Trag ihn immer bei dir."',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ITEM ERHALTEN]                         │',
      '│                                         │',
      '│ Shadow Stone (Uncommon)                 │',
      '│ Effect: Detects observation attempts    │',
      '│                                         │',
      '│ [NEW RELATIONSHIP]                      │',
      '│ Professor Nox - Mentor (Secret)         │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_29'
  },
  {
    id: 'act2_10_28_cautious',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Professor Nox lachte leise.*',
      '',
      '"Klug. Sehr klug. Die Wahrheit? Ich hatte einmal einen Freund mit ähnlichen Fähigkeiten. Er wurde von der Inquisition gefunden."',
      '',
      '*Ihr Gesicht verdüsterte sich.*',
      '',
      '"Ich möchte nicht, dass das noch einmal passiert. Nicht wenn ich es verhindern kann."',
      '',
      '*Aufrichtig. Oder eine sehr gute Lüge.*',
      '',
      '"...Okay. Ich bin dabei."'
    ],
    nextScene: 'act2_10_29'
  },
  {
    id: 'act2_10_28_decline',
    act: 2,
    chapter: 10,
    background: 'academy_classroom',
    text: [
      '*Professor Nox seufzte.*',
      '',
      '"Schade. Aber ich verstehe. Vertrauen muss verdient werden."',
      '',
      '*Sie stand auf.*',
      '',
      '"Mein Angebot bleibt bestehen, Kai Wake. Wenn du es dir anders überlegst... du weißt, wo du mich findest."',
      '',
      '*Sie verschwand in den Schatten. Buchstäblich.*'
    ],
    nextScene: 'act2_10_29'
  },
  {
    id: 'act2_10_29',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    text: [
      '*Auf dem Weg zurück zum Schlafsaal traf ich auf ein bekanntes Gesicht.*',
      '',
      '*Lyra, immer noch in ihrer Ferrum-Uniform, winkte aufgeregt.*',
      '',
      '"KAI! Ich habe gehört, was passiert ist! In der Schattenmagie-Klasse! Ist es wahr, dass du durch eine Wand gegangen bist!?"',
      '',
      '*Gerüchte verbreiteten sich schnell.*'
    ],
    nextScene: 'act2_10_30'
  },
  {
    id: 'act2_10_30',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    character: 'lyra',
    text: [
      '"Es war keine Wand. Nur... ein langer Shadow Step."',
      '',
      '"Pah! Bescheidenheit steht dir nicht." *Sie grinste.* "Aber ich bin froh. Ich hatte Angst, dass du es hier schwer haben würdest."',
      '',
      '"Und du? Wie ist Ferrum?"',
      '',
      '"INTENSIV. Wir trainieren jeden Tag bis zur Erschöpfung. Aber ich liebe es!"',
      '',
      '*Ihre Augen leuchteten. Die Akademie war gut für sie.*'
    ],
    nextScene: 'act2_10_31'
  },
  {
    id: 'act2_10_31',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    text: [
      '"Oh, und Aldric hasst dich jetzt NOCH mehr."',
      '',
      '"Großartig."',
      '',
      '"Er erzählt jedem, dass du ein Betrüger bist. Dass du irgendein verbotenes Artefakt benutzt."',
      '',
      '*Ich seufzte. Natürlich tat er das.*',
      '',
      '"Lass ihn reden. Solange er nichts beweisen kann..."'
    ],
    nextScene: 'act2_10_32'
  },
  {
    id: 'act2_10_32',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    text: [
      '*Aber Lyras nächste Worte ließen mich erstarren.*',
      '',
      '"Da ist noch was. Die Inquisition hat einen Vertreter zur Akademie geschickt."',
      '',
      '"Was?"',
      '',
      '"Ja. Nach dem Spiegel-Vorfall. Sie sagen, es ist Routine, aber..."',
      '',
      '*Sie sah sich um, senkte die Stimme.*',
      '',
      '"Er fragt nach dir, Kai. Nach deiner Vergangenheit."'
    ],
    nextScene: 'act2_10_33'
  },
  {
    id: 'act2_10_33',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    special: 'system_message',
    systemMessage: 'WARNING - THREAT DETECTED',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ALERT]                                 │',
      '│                                         │',
      '│ New Threat: Inquisition Investigation   │',
      '│                                         │',
      '│ Current Status: Preliminary Inquiry    │',
      '│ Focus: Subject "Kai Wake"               │',
      '│ Reason: Soul Mirror Anomaly             │',
      '│                                         │',
      '│ Recommendation: Maintain low profile.   │',
      '│ Avoid further display of unusual        │',
      '│ abilities.                              │',
      '│                                         │',
      '│ Risk Level: MODERATE (escalating)       │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_10_34'
  },
  {
    id: 'act2_10_34',
    act: 2,
    chapter: 10,
    background: 'academy_courtyard',
    text: [
      '*Die Inquisition. Hier. Wegen mir.*',
      '',
      '*Das war schneller, als ich befürchtet hatte.*',
      '',
      '*Ich musste vorsichtiger sein. Viel vorsichtiger.*',
      '',
      '*Aber gleichzeitig — wenn ich zu sehr zurückhielt, würde ich nicht stark genug werden, um mich zu verteidigen, wenn sie kamen.*',
      '',
      '*Ein schwieriger Balanceakt.*'
    ],
    nextScene: 'act2_10_35'
  },
  {
    id: 'act2_10_35',
    act: 2,
    chapter: 10,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 10 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 10 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ House: UMBRA (Shadows)                  │',
      '│ Roommate: Zephyr Nighthollow            │',
      '│                                         │',
      '│ New Skills:                             │',
      '│ > [VOID STEP] - Evolution of [NULL]     │',
      '│                                         │',
      '│ New Threats:                            │',
      '│ > Inquisition Investigation             │',
      '│                                         │',
      '│ The academy offers knowledge...         │',
      '│ But knowledge attracts attention.       │',
      '│                                         │',
      '│ Choose your path carefully.             │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter11_start'
  },

  // ===== KAPITEL 11: RIVALS.LOAD() =====
  {
    id: 'act2_chapter11_start',
    act: 2,
    chapter: 11,
    title: 'Kapitel 11',
    background: 'academy_arena',
    special: 'chapter_title',
    text: [
      '「 RIVALITÄTEN 」',
      '',
      'Kapitel 11: Rivals.Load() — Feinde und Verbündete'
    ],
    nextScene: 'act2_11_1'
  },
  {
    id: 'act2_11_1',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Zweite Woche an der Akademie.*',
      '',
      '*Die inter-Haus-Turniere waren angekündigt worden — ein monatlicher Wettbewerb, bei dem die vier Häuser gegeneinander antraten.*',
      '',
      '*Punkte gab es für akademische Leistungen, magische Duelle, und Teamwettbewerbe.*',
      '',
      '*Und natürlich — Aldric hatte mich herausgefordert.*'
    ],
    nextScene: 'act2_11_2'
  },
  {
    id: 'act2_11_2',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Die Nachricht verbreitete sich wie ein Lauffeuer.*',
      '',
      '"DUELL! STEINBERG GEGEN WAKE!"',
      '',
      '"Der Adlige gegen den Provinzler!"',
      '',
      '"Habt ihr gehört? Wake hat angeblich verbotene Magie!"',
      '',
      '*Gerüchte. Halbwahrheiten. Begeisterung.*'
    ],
    nextScene: 'act2_11_3'
  },
  {
    id: 'act2_11_3',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Zephyr fand mich in der Arena, wo ich trainierte.*',
      '',
      '"Du weißt, dass das eine Falle ist, oder?"',
      '',
      '"Natürlich."',
      '',
      '"Aldrics Familie hat Verbindungen. Wenn du gewinnst, werden sie Gründe finden, dich zu bestrafen. Wenn du verlierst..."',
      '',
      '"Werde ich als Schwächling abgestempelt, und niemand wird mich respektieren."'
    ],
    nextScene: 'act2_11_4'
  },
  {
    id: 'act2_11_4',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Zephyr nickte.*',
      '',
      '"Also, was ist der Plan?"',
      '',
      '*Ich lächelte.*',
      '',
      '"Gewinnen. Aber nicht zu offensichtlich."'
    ],
    nextScene: 'act2_11_5'
  },
  {
    id: 'act2_11_5',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Der Tag des Duells.*',
      '',
      '*Die Arena war voll. Studenten aller Häuser waren gekommen, um zu sehen.*',
      '',
      '*Aldric stand auf der anderen Seite, Blitze bereits um seine Hände tanzend.*',
      '',
      '*Selbstbewusst. Arrogant. Überzeugt, dass er gewinnen würde.*'
    ],
    nextScene: 'act2_11_6'
  },
  {
    id: 'act2_11_6',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [DUEL ANALYSIS]                         │',
      '│                                         │',
      '│ Opponent: Aldric von Steinberg          │',
      '│ Level: 18                               │',
      '│ Primary: Lightning Magic                │',
      '│ Secondary: Wind Magic                   │',
      '│                                         │',
      '│ Strengths:                              │',
      '│ > Fast attack speed                     │',
      '│ > High burst damage                     │',
      '│ > Ranged capability                     │',
      '│                                         │',
      '│ Weaknesses:                             │',
      '│ > Predictable patterns                  │',
      '│ > Overconfidence                        │',
      '│ > Poor defense                          │',
      '│                                         │',
      '│ Recommendation: Wait for opening.       │',
      '│ Counter his rhythm.                     │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_11_7'
  },
  {
    id: 'act2_11_7',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '"DUELLANTEN, SEID IHR BEREIT?"',
      '',
      '*Professor Ironforge fungierte als Schiedsrichter.*',
      '',
      '"DIE REGELN: Keine tödliche Gewalt. Das Duell endet bei Bewusstlosigkeit, Aufgabe, oder Entscheidung des Schiedsrichters."',
      '',
      '"BEGINNT!"'
    ],
    nextScene: 'act2_11_8'
  },
  {
    id: 'act2_11_8',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Aldric griff sofort an.*',
      '',
      '"DONNERSCHLAG!"',
      '',
      '*Ein Blitz schoss auf mich zu — schnell, mächtig, direkt.*',
      '',
      '*Ich wich aus. Knapp.*',
      '',
      '*Ein weiterer. Und noch einer. Er bombardierte mich mit Blitzen, jeder schneller als der letzte.*'
    ],
    nextScene: 'act2_11_9'
  },
  {
    id: 'act2_11_9',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Das Publikum jubelte. Für ihn.*',
      '',
      '"Siehst du!? Er kann nur ausweichen!"',
      '',
      '"Der Provinzler ist nichts gegen Steinberg!"',
      '',
      '*Aber ich beobachtete. Lernte. Sein Muster erkannte ich bereits.*',
      '',
      '*Links. Rechts. Mitte. Links. Rechts. Mitte. Immer dieselbe Sequenz.*'
    ],
    nextScene: 'act2_11_10'
  },
  {
    id: 'act2_11_10',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Wie kontere ich?*'
    ],
    choices: [
      {
        id: 'counter_speed',
        text: '[GESCHWINDIGKEIT] Mit [VOID STEP] hinter ihn teleportieren und angreifen.',
        nextScene: 'act2_11_11_speed',
        alignment: { shadow: 5 }
      },
      {
        id: 'counter_defense',
        text: '[VERTEIDIGUNG] Seine Blitze mit meinem Schwert ableiten und näher kommen.',
        nextScene: 'act2_11_11_defense',
        alignment: { order: 5 }
      },
      {
        id: 'counter_mind',
        text: '[PSYCHOLOGIE] Seine Wut provozieren, bis er einen Fehler macht.',
        nextScene: 'act2_11_11_mind',
        alignment: { shadow: 3 }
      }
    ]
  },
  {
    id: 'act2_11_11_speed',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*[VOID STEP].*',
      '',
      '*Ich verschwand.*',
      '',
      '*Aldric starrte auf die leere Stelle, wo ich gewesen war. Verwirrung.*',
      '',
      '*Dann war ich hinter ihm.*',
      '',
      '*Meine Klinge an seinem Hals.*',
      '',
      '"Ergib dich."'
    ],
    nextScene: 'act2_11_12_speed'
  },
  {
    id: 'act2_11_12_speed',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Stille. Absolute Stille.*',
      '',
      '*Dann explodierte das Publikum.*',
      '',
      '"WAS WAR DAS!?"',
      '',
      '"ER IST VERSCHWUNDEN!"',
      '',
      '"DAS WAR KEIN SHADOW STEP — ICH HABE KEINE SCHATTEN GESEHEN!"',
      '',
      '*Der maskierte Prüfer — er war auch hier — lehnte sich vor.*'
    ],
    nextScene: 'act2_11_13'
  },
  {
    id: 'act2_11_11_defense',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Ich zog mein Schwert und hielt es vor mich.*',
      '',
      '*Der nächste Blitz traf — und ich leitete ihn ab. In den Boden.*',
      '',
      '*Aldrics Augen weiteten sich.*',
      '',
      '"Wie—"',
      '',
      '*Ich rückte vor. Ablenkend. Ableitend. Jeder seiner Blitze fand nur Metall.*',
      '',
      '*Und dann war ich nah genug für einen Schnitt.*'
    ],
    nextScene: 'act2_11_12_defense'
  },
  {
    id: 'act2_11_12_defense',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Meine Klinge schnitt durch seine Barriere — er hatte keine erwartet, weil er nie verteidigen musste.*',
      '',
      '*Ein flacher Schnitt an seinem Arm. Blut.*',
      '',
      '*Er stolperte zurück, Schock in seinem Gesicht.*',
      '',
      '"Ich... ich blute?"',
      '',
      '*Wahrscheinlich das erste Mal in seinem Leben.*'
    ],
    nextScene: 'act2_11_13'
  },
  {
    id: 'act2_11_11_mind',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Ich wich weiter aus, aber diesmal sprach ich.*',
      '',
      '"Ist das alles? Ich dachte, die Steinbergs wären mächtig."',
      '',
      '*Seine Augen verengten sich.*',
      '',
      '"Was hast du gesagt!?"',
      '',
      '"Dein Vater muss so enttäuscht sein. All die Ressourcen, all das Training — und du kannst nicht mal einen Bauern treffen."'
    ],
    nextScene: 'act2_11_12_mind'
  },
  {
    id: 'act2_11_12_mind',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Es funktionierte zu gut.*',
      '',
      '"HALTS MAUL!"',
      '',
      '*Er verlor die Kontrolle. Seine Blitze wurden wild, unkontrolliert, mächtig aber ziellos.*',
      '',
      '*Einer traf sogar die Barriere des Publikums.*',
      '',
      '*In seiner Raserei ließ er eine Öffnung. Ich nutzte sie.*',
      '',
      '*Ein schneller Schlag gegen seinen Solarplexus. Er ging zu Boden.*'
    ],
    nextScene: 'act2_11_13'
  },
  {
    id: 'act2_11_13',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '"DAS DUELL IST VORBEI! SIEGER: KAI WAKE!"',
      '',
      '*Professor Ironforge klang beeindruckt. Widerwillig, aber beeindruckt.*',
      '',
      '*Aldric lag am Boden, sein Stolz mehr verletzt als sein Körper.*',
      '',
      '*Das Publikum war gespalten. Jubel von einigen. Stille Feindseligkeit von anderen.*'
    ],
    nextScene: 'act2_11_14'
  },
  {
    id: 'act2_11_14',
    act: 2,
    chapter: 11,
    background: 'academy_arena',
    text: [
      '*Ich bot Aldric die Hand.*',
      '',
      '*Er schlug sie weg.*',
      '',
      '"Das ist nicht vorbei, Wake. Das ist erst der Anfang."',
      '',
      '*Er stand auf und stolperte davon, gefolgt von seinen Lakaien.*',
      '',
      '*Ich seufzte. Ich hatte mir einen Feind fürs Leben gemacht.*'
    ],
    nextScene: 'act2_11_15'
  },
  {
    id: 'act2_11_15',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Nach dem Duell wurde ich von verschiedenen Leuten angesprochen.*',
      '',
      '*Theron Blackwood — mein Teamkamerad aus der Aufnahmeprüfung — nickte mir respektvoll zu.*',
      '',
      '"Gut gekämpft. Du hast ihn gespielt wie eine Geige."',
      '',
      '"Danke. Du bist in Arcanus, oder?"',
      '',
      '"Ja. Forschung und Theorie." *Ein halbes Lächeln.* "Aber ich schätze praktische Anwendung."'
    ],
    nextScene: 'act2_11_16'
  },
  {
    id: 'act2_11_16',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [RELATIONSHIP UPDATE]                   │',
      '│                                         │',
      '│ Theron Blackwood                        │',
      '│ Status: Acquaintance → Potential Ally   │',
      '│                                         │',
      '│ Traits Observed:                        │',
      '│ > Analytical mind                       │',
      '│ > Values competence over status         │',
      '│ > Keeps secrets well                    │',
      '│                                         │',
      '│ Note: Could be valuable ally or         │',
      '│ dangerous enemy. Observe further.       │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_11_17'
  },
  {
    id: 'act2_11_17',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Nina Silverstream fand mich als Nächstes.*',
      '',
      '"Das war... beeindruckend. Ich habe noch nie jemanden gesehen, der Aldric so besiegt hat."',
      '',
      '*Ihre Stimme war leise, fast schüchtern.*',
      '',
      '"Du bist in Solis, richtig? Heilmagie?"',
      '',
      '"Ja." *Sie errötete leicht.* "Ich bin nicht gut im Kämpfen. Aber ich kann heilen."'
    ],
    nextScene: 'act2_11_18'
  },
  {
    id: 'act2_11_18',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '"Heiler sind wichtiger als Kämpfer. Ohne euch würde jede Expedition scheitern."',
      '',
      '*Ihre Augen leuchteten auf.*',
      '',
      '"Wirklich? Die meisten sagen, wir sind nur Unterstützung..."',
      '',
      '"Die meisten sind Idioten."',
      '',
      '*Sie lachte — ein überraschtes, ehrliches Lachen.*'
    ],
    nextScene: 'act2_11_19'
  },
  {
    id: 'act2_11_19',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [RELATIONSHIP UPDATE]                   │',
      '│                                         │',
      '│ Nina Silverstream                       │',
      '│ Status: Acquaintance → Friend           │',
      '│                                         │',
      '│ Traits Observed:                        │',
      '│ > Kind-hearted                          │',
      '│ > Underestimates herself                │',
      '│ > Powerful healing magic (latent)       │',
      '│                                         │',
      '│ Note: A gentle soul in a harsh world.   │',
      '│ Protect or exploit?                     │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_11_20'
  },
  {
    id: 'act2_11_20',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Aber nicht alle Reaktionen waren positiv.*',
      '',
      '*Ein Gruppe von Adeligen blockierte meinen Weg.*',
      '',
      '"Du. Wake."',
      '',
      '*Der Anführer war ein hochgewachsener Student mit kalten Augen.*',
      '',
      '"Mein Name ist Victor Ashworth. Und du hast gerade einen Fehler gemacht."'
    ],
    nextScene: 'act2_11_21'
  },
  {
    id: 'act2_11_21',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: Victor Ashworth                   │',
      '│ Level: 24                               │',
      '│ Class: Noble Enforcer (Rare)            │',
      '│                                         │',
      '│ Notable Traits:                         │',
      '│ > [Intimidation Aura]                   │',
      '│ > [Earth Magic - Advanced]              │',
      '│ > [Connection: Steinberg Family]        │',
      '│                                         │',
      '│ Disposition: Hostile                    │',
      '│ Threat Level: MODERATE-HIGH             │',
      '│                                         │',
      '│ WARNING: Connected to multiple noble    │',
      '│ families. Political consequences likely.│',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_11_22'
  },
  {
    id: 'act2_11_22',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '"Die Steinbergs und die Ashworths sind verbündet. Du hast Aldric gedemütigt. Das kann ich nicht ignorieren."',
      '',
      '*Er trat näher. Seine Lakaien umstellten mich.*',
      '',
      '"Aber ich bin kein Barbar. Ich werde dich nicht hier angreifen."',
      '',
      '*Ein dünnes Lächeln.*',
      '',
      '"Ich werde dich langsam zerstören. Akademisch. Sozial. Und wenn du am Boden bist... dann komme ich."'
    ],
    nextScene: 'act2_11_23'
  },
  {
    id: 'act2_11_23',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Wie reagiere ich?*'
    ],
    choices: [
      {
        id: 'defiant_response',
        text: '[TROTZIG] "Du kannst es versuchen. Andere haben es auch probiert. Sie sind alle gescheitert."',
        nextScene: 'act2_11_24_defiant',
        alignment: { light: 3 }
      },
      {
        id: 'cold_response',
        text: '[KALT] "Drohungen sind billig. Zeig mir Taten — wenn du dich traust."',
        nextScene: 'act2_11_24_cold',
        alignment: { shadow: 5 }
      },
      {
        id: 'diplomatic_response',
        text: '[DIPLOMATISCH] "Ich habe kein Problem mit dir, Ashworth. Aldric hat mich herausgefordert. Ich habe geantwortet."',
        nextScene: 'act2_11_24_diplomatic',
        alignment: { order: 5 }
      }
    ]
  },
  {
    id: 'act2_11_24_defiant',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Victors Augen verengten sich.*',
      '',
      '"Arrogant für einen Niemand aus dem Nichts."',
      '',
      '"Arroganz ist, wenn man es nicht beweisen kann. Ich habe gerade Aldric besiegt. Ich kann dich auch besiegen."',
      '',
      '*Spannung knisterte in der Luft. Seine Lakaien griffen nach ihren Waffen.*',
      '',
      '*Dann... lachte Victor.*',
      '',
      '"Wir werden sehen, Wake. Wir werden sehen."'
    ],
    nextScene: 'act2_11_25'
  },
  {
    id: 'act2_11_24_cold',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '*Ich sah ihm direkt in die Augen. Aktivierte [NULL] gerade genug, um eine Aura von Leere auszustrahlen.*',
      '',
      '*Victor zuckte zurück. Nur einen Moment — aber ich sah es.*',
      '',
      '"Was... was bist du?"',
      '',
      '"Jemand, den du nicht zum Feind haben willst."',
      '',
      '*Ich ging an ihm vorbei. Keiner hielt mich auf.*'
    ],
    nextScene: 'act2_11_25'
  },
  {
    id: 'act2_11_24_diplomatic',
    act: 2,
    chapter: 11,
    background: 'academy_hallway',
    text: [
      '"Das hier ist zwischen mir und Aldric. Kein Grund, es zu eskalieren."',
      '',
      '*Victor musterte mich.*',
      '',
      '"Vernünftig. Aber die Steinbergs werden sich nicht mit Vernunft zufriedengeben."',
      '',
      '"Das ist ihr Problem. Nicht meins. Und nicht deins."',
      '',
      '*Ein langer Moment. Dann trat er zur Seite.*',
      '',
      '"Vielleicht gibt es doch mehr in dir als nur einen Provinzler. Wir werden es beobachten."'
    ],
    nextScene: 'act2_11_25'
  },
  {
    id: 'act2_11_25',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    text: [
      '*Später, in meinem Zimmer.*',
      '',
      '*Zephyr saß auf seinem Bett und studierte mich.*',
      '',
      '"Du hast heute viel Aufmerksamkeit auf dich gezogen."',
      '',
      '"Ich weiß."',
      '',
      '"Die gute Nachricht: Leute beginnen, dich zu respektieren. Die schlechte: Leute beginnen, dich zu fürchten."'
    ],
    nextScene: 'act2_11_26'
  },
  {
    id: 'act2_11_26',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    text: [
      '"Und da ist noch was."',
      '',
      '*Er zog einen Umschlag hervor.*',
      '',
      '"Das wurde für dich abgegeben. Kein Absender."',
      '',
      '*Ich nahm den Umschlag. Schwarzes Wachs-Siegel. Kein Symbol.*',
      '',
      '*Ich brach das Siegel.*'
    ],
    nextScene: 'act2_11_27'
  },
  {
    id: 'act2_11_27',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    special: 'system_message',
    systemMessage: 'MYSTERIOUS MESSAGE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [INHALT DES BRIEFES]                    │',
      '│                                         │',
      '│ "Wir beobachten dich, Kai Wake.         │',
      '│                                         │',
      '│  Du trägst die Signatur der Architekten │',
      '│  in deiner Seele. Das macht dich        │',
      '│  entweder zu einem Verbündeten...       │',
      '│  oder zu einer Bedrohung.               │',
      '│                                         │',
      '│  Mitternacht. Glockenturm.              │',
      '│  Komm allein.                           │',
      '│                                         │',
      '│  Oder komm gar nicht.                   │',
      '│  Die Wahl liegt bei dir.                │',
      '│                                         │',
      '│  — Die, die im Schatten wachen"         │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_11_28'
  },
  {
    id: 'act2_11_28',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    text: [
      '*Architekten. Wieder dieses Wort.*',
      '',
      '*Wer waren sie? Und warum kannten sie meinen Namen?*',
      '',
      '*Zephyr las über meine Schulter.*',
      '',
      '"Das klingt nach einer Falle."',
      '',
      '"Wahrscheinlich."',
      '',
      '"Gehst du trotzdem?"'
    ],
    nextScene: 'act2_11_29'
  },
  {
    id: 'act2_11_29',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    text: [
      '*Eine Einladung von Leuten, die über die Architekten Bescheid wussten.*',
      '',
      '*Das war genau die Art von Information, die ich brauchte.*',
      '',
      '*Aber es war auch gefährlich. Offensichtlich gefährlich.*'
    ],
    choices: [
      {
        id: 'go_alone',
        text: '[ALLEIN GEHEN] Das Risiko eingehen. Ich brauche Antworten.',
        nextScene: 'act2_11_30_alone',
        alignment: { shadow: 5 }
      },
      {
        id: 'bring_backup',
        text: '[MIT BACKUP] Zephyr mitnehmen, aber versteckt halten.',
        nextScene: 'act2_11_30_backup',
        alignment: { order: 5 }
      },
      {
        id: 'investigate_first',
        text: '[ERST ERMITTELN] Nicht sofort gehen. Erst mehr herausfinden.',
        nextScene: 'act2_11_30_investigate',
        alignment: { order: 3, shadow: 3 }
      }
    ]
  },
  {
    id: 'act2_11_30_alone',
    act: 2,
    chapter: 11,
    background: 'academy_tower',
    text: [
      '*Mitternacht. Der Glockenturm.*',
      '',
      '*Ich stieg die Wendeltreppe hinauf, jeder Schritt hallte in der Stille.*',
      '',
      '*Am oberen Ende: eine Gestalt in schwarzer Robe. Das Gesicht verborgen.*',
      '',
      '"Du bist gekommen. Allein. Wie gebeten."',
      '',
      '*Die Stimme war neutral. Weder männlich noch weiblich.*'
    ],
    nextScene: 'act2_11_31'
  },
  {
    id: 'act2_11_30_backup',
    act: 2,
    chapter: 11,
    background: 'academy_tower',
    text: [
      '*Mitternacht. Der Glockenturm.*',
      '',
      '*Zephyr wartete im Schatten unten, bereit einzugreifen.*',
      '',
      '*Ich stieg hinauf. Am oberen Ende: eine Gestalt in schwarzer Robe.*',
      '',
      '"Du bist gekommen. Aber..." *Die Gestalt kicherte.* "...nicht allein. Clever."',
      '',
      '*Sie wussten von Zephyr. Das war beunruhigend.*'
    ],
    nextScene: 'act2_11_31'
  },
  {
    id: 'act2_11_30_investigate',
    act: 2,
    chapter: 11,
    background: 'academy_dormitory',
    text: [
      '*Ich ging nicht.*',
      '',
      '*Stattdessen nutzte ich den Abend, um zu recherchieren. "Die, die im Schatten wachen" — wer waren sie?*',
      '',
      '*Am nächsten Tag fand ich einen weiteren Brief.*',
      '',
      '"Klug, aber auch ängstlich. Wir werden uns dennoch treffen, Kai Wake. Früher oder später."',
      '',
      '*Sie hatten Geduld. Und sie beobachteten mich noch immer.*'
    ],
    nextScene: 'act2_11_32'
  },
  {
    id: 'act2_11_31',
    act: 2,
    chapter: 11,
    background: 'academy_tower',
    text: [
      '"Wer seid ihr?"',
      '',
      '"Wir sind... Interessierte. Menschen, die die Wahrheit suchen."',
      '',
      '"Welche Wahrheit?"',
      '',
      '"Die Wahrheit über diese Welt. Über die Architekten. Über das System, das alles kontrolliert."',
      '',
      '*Die Gestalt trat näher.*',
      '',
      '"Und du, Kai Wake, bist ein Beweis, dass das System Fehler hat."'
    ],
    nextScene: 'act2_11_32'
  },
  {
    id: 'act2_11_32',
    act: 2,
    chapter: 11,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 11 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 11 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ Duell: GEWONNEN (vs. Aldric)            │',
      '│                                         │',
      '│ New Allies:                             │',
      '│ > Theron Blackwood (Observer)           │',
      '│ > Nina Silverstream (Friend)            │',
      '│                                         │',
      '│ New Enemies:                            │',
      '│ > Aldric von Steinberg (Rival)          │',
      '│ > Victor Ashworth (Noble Faction)       │',
      '│                                         │',
      '│ New Mystery:                            │',
      '│ > "Die, die im Schatten wachen"         │',
      '│                                         │',
      '│ The web of intrigue grows thicker...    │',
      '│ And the shadows grow deeper.            │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_end_preview'
  },
  // ===== KAPITEL 12: SECRET.SOCIETY() =====
  {
    id: 'act2_chapter12_start',
    act: 2,
    chapter: 12,
    title: 'Kapitel 12',
    background: 'academy_night',
    special: 'chapter_title',
    text: [
      '「 SECRET.SOCIETY() 」',
      '',
      'Die Wahrheit über die Schattenbeobachter'
    ],
    nextScene: 'act2_12_1'
  },
  {
    id: 'act2_12_1',
    act: 2,
    chapter: 12,
    background: 'academy_dormitory',
    text: [
      '*Eine Woche war vergangen seit dem mysteriösen Brief.*',
      '',
      '*Ich hatte recherchiert, beobachtet, gewartet. Die "Schattenbeobachter" hatten keine weiteren Nachrichten geschickt — aber ich spürte ihre Blicke.*',
      '',
      '*Heute Nacht würde ich Antworten bekommen.*'
    ],
    nextScene: 'act2_12_2'
  },
  {
    id: 'act2_12_2',
    act: 2,
    chapter: 12,
    background: 'academy_night',
    text: [
      '*Um Mitternacht schlich ich durch die verlassenen Korridore der Akademie.*',
      '',
      '*[NULL] war aktiviert. Meine Präsenz — ein Flüstern im Wind.*',
      '',
      '*Der Brief hatte einen Ort genannt: Der alte Glockenturm im Westflügel. Seit einem "Unfall" vor dreißig Jahren war er gesperrt.*'
    ],
    nextScene: 'act2_12_3'
  },
  {
    id: 'act2_12_3',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Tür zum Turm stand einen Spalt offen.*',
      '',
      '*Ich trat ein. Wendeltreppen führten in die Dunkelheit hinauf. Magische Siegel — alt und verblasst — säumten die Wände.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [AREA SCAN]                             │',
      '│                                         │',
      '│ Location: Old Bell Tower               │',
      '│ Status: RESTRICTED AREA                │',
      '│ Entities Detected: 4                    │',
      '│ Threat Level: UNCERTAIN                │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_12_4'
  },
  {
    id: 'act2_12_4',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Oben angekommen, fand ich sie.*',
      '',
      '*Vier Gestalten in dunklen Roben. Ihre Gesichter von Masken verborgen — jede einzigartig. Ein Fuchs. Eine Eule. Ein Wolf. Eine Schlange.*',
      '',
      '*Die Fuchsmaske trat vor.*',
      '',
      '"Du bist also doch gekommen, Kai Wake. Oder sollte ich sagen... der Glitch im System?"'
    ],
    nextScene: 'act2_12_5'
  },
  {
    id: 'act2_12_5',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '"Wer seid ihr wirklich?"',
      '',
      '*Die Eulenmaske antwortete — eine weibliche Stimme, kultiviert und alt.*',
      '',
      '"Wir sind die Custodes Umbrae — die Hüter des Schattens. Seit Jahrhunderten beobachten wir. Seit Jahrhunderten warten wir."',
      '',
      '"Worauf?"',
      '',
      '"Auf jemanden wie dich."'
    ],
    nextScene: 'act2_12_6'
  },
  {
    id: 'act2_12_6',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Wolfsmaske — eine tiefe, knurrende Stimme.*',
      '',
      '"Die Welt ist krank, Junge. Das System, das alles kontrolliert — es wurde korrumpiert. Die Architekten, die es erschufen... sie sind verschwunden. Und in ihrer Abwesenheit haben andere die Kontrolle übernommen."',
      '',
      '*Die Schlangenmaske zischte leise.*',
      '',
      '"Die Kirche des Lichts. Die Inquisition. Sie nennen sich Hüter der Ordnung — aber sie sind Parasiten, die sich am System festklammern."'
    ],
    nextScene: 'act2_12_7'
  },
  {
    id: 'act2_12_7',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Fuchsmaske hob eine Hand. In ihrer Handfläche erschien ein holographisches Symbol — ein gebrochener Kreis mit einem Riss in der Mitte.*',
      '',
      '"Du hast es bereits gesehen, nicht wahr? Die Risse in der Realität. Die Fehler im Code. Die Wahrheit, die unter der Oberfläche lauert."',
      '',
      '*Ich dachte an die Void-Entität. An mein System-Interface. An all die Anomalien, die ich gesehen hatte.*',
      '',
      '"Was wollt ihr von mir?"'
    ],
    nextScene: 'act2_12_8'
  },
  {
    id: 'act2_12_8',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Eulenmaske sprach wieder.*',
      '',
      '"Wir wollen, dass du die Wahrheit siehst. Das System... es ist nicht natürlich entstanden. Diese Welt wurde erschaffen. Designt. Programmiert."',
      '',
      '"Ihr meint... wie ein Spiel?"',
      '',
      '*Stille. Dann ein leises Lachen von der Schlangenmaske.*',
      '',
      '"Klüger als er aussieht. Ja, Kind. Genau wie ein Spiel. Und du... du bist ein Bug im Code."'
    ],
    nextScene: 'act2_12_9'
  },
  {
    id: 'act2_12_9',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    special: 'system_glitch',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM ALERT]                          │',
      '│                                         │',
      '│ W̴̡͝A̵̰R̷N̸̰I̵͚N̵̰G̷̢:̶ ̵E̵̢X̶̧T̷̢E̴̡R̶̨N̴̡A̶̧L̷̢ ̵D̶̢A̵̧T̷̢A̶̧ ̵A̶̢C̷̨C̵̢Ȩ̶S̵̨S̷̢      │',
      '│                                         │',
      '│ Forbidden knowledge detected.           │',
      '│ Recommend immediate termination of—     │',
      '│                                         │',
      '│ [OVERRIDE BY USER: NULL]                │',
      '│ Access granted.                         │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_12_10'
  },
  {
    id: 'act2_12_10',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Fuchsmaske nickte langsam.*',
      '',
      '"Du siehst? Selbst jetzt versucht das System, dich zu kontrollieren. Aber du hast Zugang zu Ebenen, die anderen verwehrt sind."',
      '',
      '"Was genau soll ich tun?"',
      '',
      '"Zunächst — lernen. Beobachten. Wachsen. Aber wenn die Zeit kommt... musst du eine Entscheidung treffen."'
    ],
    nextScene: 'act2_12_11'
  },
  {
    id: 'act2_12_11',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Wolfsmaske trat vor. In seiner Hand — ein kleines, schwarzes Amulett.*',
      '',
      '"Nimm dies. Ein Kommunikationssiegel der Custodes. Wenn du Hilfe brauchst — oder Antworten — aktiviere es mit deinem Mana."',
      '',
      '*Ich betrachtete das Amulett. Es pulsierte schwach — wie ein zweiter Herzschlag.*'
    ],
    choices: [
      {
        id: 'accept_amulet',
        text: '[ Das Amulett annehmen ] "Ich höre euch zu."',
        nextScene: 'act2_12_12_accept',
        effects: { alignment: { light: -5 } }
      },
      {
        id: 'question_amulet',
        text: '[ Zögern ] "Warum sollte ich euch vertrauen?"',
        nextScene: 'act2_12_12_question'
      },
      {
        id: 'refuse_amulet',
        text: '[ Ablehnen ] "Ich arbeite allein."',
        nextScene: 'act2_12_12_refuse',
        effects: { alignment: { light: 3 } }
      }
    ]
  },
  {
    id: 'act2_12_12_accept',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Ich nahm das Amulett. Es fühlte sich kalt an — aber vertraut.*',
      '',
      '"Willkommen bei den Custodes Umbrae, Kai Wake."',
      '',
      '*Die Fuchsmaske neigte den Kopf.*',
      '',
      '"Wir werden dich beobachten. Und wenn der Moment kommt... wirst du bereit sein."'
    ],
    nextScene: 'act2_12_13'
  },
  {
    id: 'act2_12_12_question',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '"Vertrauen?" *Die Schlangenmaske lachte.* "Wir verlangen kein Vertrauen. Nur... Aufmerksamkeit."',
      '',
      '*Die Eulenmaske fügte hinzu:*',
      '',
      '"Wir haben dich nicht kontaktiert, um dich zu manipulieren. Wir haben dich kontaktiert, weil du einer der wenigen bist, die die Wahrheit verkraften können."',
      '',
      '*Widerwillig nahm ich das Amulett.*'
    ],
    nextScene: 'act2_12_13'
  },
  {
    id: 'act2_12_12_refuse',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Die Wolfsmaske knurrte, aber die Fuchsmaske hob eine Hand.*',
      '',
      '"Unabhängigkeit. Ein seltenes Gut in dieser Welt."',
      '',
      '*Sie legte das Amulett auf einen Tisch neben mir.*',
      '',
      '"Es wird hier sein, wenn du deine Meinung änderst. Die Wahrheit wartet nicht ewig — aber sie wartet."'
    ],
    nextScene: 'act2_12_13'
  },
  {
    id: 'act2_12_13',
    act: 2,
    chapter: 12,
    background: 'academy_tower',
    text: [
      '*Bevor ich weitere Fragen stellen konnte, erstarrte die Eulenmaske.*',
      '',
      '"Jemand kommt. Geh jetzt."',
      '',
      '*Die Wolfsmaske öffnete ein Portal aus purer Dunkelheit.*',
      '',
      '"Dieses Portal bringt dich zurück zu deinem Zimmer. Wir werden uns wiedersehen, Kai Wake."'
    ],
    nextScene: 'act2_12_14'
  },
  {
    id: 'act2_12_14',
    act: 2,
    chapter: 12,
    background: 'void',
    text: [
      '*Ich trat durch das Portal — und fand mich in meinem Zimmer wieder.*',
      '',
      '*Zephyr schlief noch immer. Die Uhr zeigte 3:17 Uhr.*',
      '',
      '*Das Amulett — ob ich es angenommen oder abgelehnt hatte — befand sich in meiner Tasche.*',
      '',
      '*Die Custodes Umbrae. Eine Geheimgesellschaft, die behauptete, die Wahrheit über diese Welt zu kennen.*'
    ],
    nextScene: 'act2_12_15'
  },
  {
    id: 'act2_12_15',
    act: 2,
    chapter: 12,
    background: 'academy_dormitory',
    text: [
      '*Ich lag wach bis zum Morgengrauen.*',
      '',
      '*Ihre Worte hallten in meinem Kopf nach: Diese Welt wurde erschaffen. Programmiert. Wie ein Spiel.*',
      '',
      '*War das die Wahrheit? War ich wirklich ein "Bug" in einem kosmischen Programm?*',
      '',
      '*Oder war dies nur ein weiteres Spiel — ein Test der Custodes?*'
    ],
    nextScene: 'act2_12_16'
  },
  {
    id: 'act2_12_16',
    act: 2,
    chapter: 12,
    background: 'academy_morning',
    text: [
      '*Die nächsten Tage vergingen in einem Nebel aus Unterricht und Training.*',
      '',
      '*Aber ich war nicht mehr derselbe. Ich sah die Welt mit neuen Augen.*',
      '',
      '*Die NPCs — nein, die Menschen — um mich herum. Waren sie real? Hatten sie echte Gefühle, echte Träume?*',
      '',
      '*Oder waren sie nur... Code?*'
    ],
    nextScene: 'act2_12_17'
  },
  {
    id: 'act2_12_17',
    act: 2,
    chapter: 12,
    background: 'academy_classroom',
    character: 'lyra',
    text: [
      '*Lyra bemerkte meine Zerstreutheit.*',
      '',
      '"Kai? Alles in Ordnung? Du wirkst so... abwesend."',
      '',
      '*Ich zwang ein Lächeln auf mein Gesicht.*',
      '',
      '"Nur müde. Zu viel Training."',
      '',
      '*Sie musterte mich skeptisch, sagte aber nichts weiter.*'
    ],
    nextScene: 'act2_12_18'
  },
  {
    id: 'act2_12_18',
    act: 2,
    chapter: 12,
    background: 'academy_grounds',
    text: [
      '*Drei Tage später erschien eine Ankündigung auf den magischen Schwarzen Brettern der Akademie:*',
      '',
      '╔══════════════════════════════════════════╗',
      '║  DAS GROßE INTER-HAUS-TURNIER            ║',
      '║                                          ║',
      '║  In zwei Wochen messen sich die vier     ║',
      '║  Häuser im traditionellen Wettstreit!    ║',
      '║                                          ║',
      '║  Disziplinen: Duell, Team-Kampf,         ║',
      '║  Dungeon-Raid, Magische Künste           ║',
      '║                                          ║',
      '║  Ruhm und Ehre erwarten die Sieger!      ║',
      '╚══════════════════════════════════════════╝'
    ],
    nextScene: 'act2_12_19'
  },
  {
    id: 'act2_12_19',
    act: 2,
    chapter: 12,
    background: 'academy_grounds',
    text: [
      '*Das Turnier. Eine Tradition, so alt wie die Akademie selbst.*',
      '',
      '*Und eine perfekte Gelegenheit, um meine Fähigkeiten zu testen — und vielleicht mehr über die Mysterien dieser Welt zu erfahren.*',
      '',
      '*Denn ich hatte ein Gerücht gehört: Unter der Arena befand sich ein versiegeltes Archiv. Und die Custodes hatten erwähnt, dass dort Antworten lagen.*'
    ],
    nextScene: 'act2_12_20'
  },
  {
    id: 'act2_12_20',
    act: 2,
    chapter: 12,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 12 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 12 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ New Faction Discovered:                 │',
      '│ > Custodes Umbrae (Shadow Watchers)     │',
      '│                                         │',
      '│ New Knowledge:                          │',
      '│ > The world may be artificial           │',
      '│ > The Architects created this reality   │',
      '│ > The Church controls the System        │',
      '│                                         │',
      '│ New Item:                               │',
      '│ > Shadow Communication Amulet           │',
      '│                                         │',
      '│ Next: The Tournament begins...          │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter13_start'
  },
  
  // ===== KAPITEL 13: TOURNAMENT.BEGIN() =====
  {
    id: 'act2_chapter13_start',
    act: 2,
    chapter: 13,
    title: 'Kapitel 13',
    background: 'academy_arena',
    special: 'chapter_title',
    text: [
      '「 TOURNAMENT.BEGIN() 」',
      '',
      'Das große Inter-Haus-Turnier'
    ],
    nextScene: 'act2_13_1'
  },
  {
    id: 'act2_13_1',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Der Tag des Turniers war gekommen.*',
      '',
      '*Die Arena der Akademie — ein kolossales Amphitheater, das zehntausend Zuschauer fasste — war bis auf den letzten Platz gefüllt.*',
      '',
      '*Magische Banner in den Farben der vier Häuser wehten im Wind: Gold für Solis, Silber für Umbra, Rot für Ferrum, Violett für Arcanus.*'
    ],
    nextScene: 'act2_13_2'
  },
  {
    id: 'act2_13_2',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [TOURNAMENT STATUS]                     │',
      '│                                         │',
      '│ Teams: 4 Houses (12 members each)       │',
      '│ Events:                                 │',
      '│ > 1. Individual Duels (16 brackets)    │',
      '│ > 2. Team Battle (4v4)                 │',
      '│ > 3. Dungeon Raid (Speed Run)          │',
      '│ > 4. Magical Arts (Exhibition)         │',
      '│                                         │',
      '│ Your Position: UMBRA TEAM              │',
      '│ Role: Wildcard Entry                    │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_13_3'
  },
  {
    id: 'act2_13_3',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    character: 'zephyr',
    text: [
      '*Zephyr stand neben mir, sichtlich aufgeregt.*',
      '',
      '"Endlich! Der Moment, auf den ich gewartet habe!"',
      '',
      '*Er trug die silberne Turnierkleidung von Haus Umbra — und sah zum ersten Mal... kompetent aus.*',
      '',
      '"Kai, ich werde heute zeigen, was Haus Nighthollow wirklich kann!"'
    ],
    nextScene: 'act2_13_4'
  },
  {
    id: 'act2_13_4',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Professor Nox erschien vor unserem Team — zwölf Studenten von Haus Umbra.*',
      '',
      '"Hört zu. Das Turnier ist mehr als nur ein Wettbewerb. Es ist eine Bühne. Jeder wichtige Adelige, jeder Gildenmeister, jeder Kirchenvertreter ist hier."',
      '',
      '*Seine roten Augen bohrten sich in jeden von uns.*',
      '',
      '"Zeigt eure Stärke — aber zeigt nicht alles. Manchmal ist das Verbergen von Macht wichtiger als ihre Demonstration."'
    ],
    nextScene: 'act2_13_5'
  },
  {
    id: 'act2_13_5',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Sein Blick blieb kurz an mir hängen. Eine stumme Warnung.*',
      '',
      '*Ich verstand. Die Inquisition würde zusehen. Jede ungewöhnliche Fähigkeit würde notiert, analysiert, untersucht.*',
      '',
      '*Dieses Turnier war ein Minenfeld.*'
    ],
    nextScene: 'act2_13_6'
  },
  {
    id: 'act2_13_6',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Die Eröffnungszeremonie begann.*',
      '',
      '*Direktor Aldrich Magnusson — ein uralter Magier mit langem weißem Bart — trat auf die zentrale Plattform.*',
      '',
      '"Willkommen zum 847. Inter-Haus-Turnier der Königlichen Akademie!"',
      '',
      '*Die Menge jubelte. Magie explodierte in bunten Feuerwerken am Himmel.*'
    ],
    nextScene: 'act2_13_7'
  },
  {
    id: 'act2_13_7',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Mein Blick wanderte über die VIP-Tribüne.*',
      '',
      '*Dort sah ich sie: Eine Gestalt in weißer Robe mit goldenem Emblem. Das Zeichen der Inquisition.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: Inquisitor Mordecai Vex           │',
      '│ Level: ??? (UNREADABLE)                 │',
      '│ Affiliation: Church of Light            │',
      '│ Status: OBSERVING                       │',
      '│                                         │',
      '│ DANGER LEVEL: EXTREME                   │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_13_8'
  },
  {
    id: 'act2_13_8',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Als ob er meinen Blick gespürt hätte, wandte der Inquisitor seinen Kopf.*',
      '',
      '*Unsere Augen trafen sich für einen Bruchteil einer Sekunde.*',
      '',
      '*Ein Schauer lief mir über den Rücken. Dieser Mann... er war gefährlich.*',
      '',
      '*Schnell aktivierte ich [NULL], um meine Präsenz zu minimieren.*'
    ],
    nextScene: 'act2_13_9'
  },
  {
    id: 'act2_13_9',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Die erste Runde: Individuelle Duelle.*',
      '',
      '*Sechzehn Kämpfer aus jedem Haus wurden ausgelost. Ein K.O.-System.*',
      '',
      '*Mein Name erschien im Bracket — und mein erster Gegner...*',
      '',
      '"Aldric von Steinberg, Haus Ferrum."',
      '',
      '*Natürlich.*'
    ],
    nextScene: 'act2_13_10'
  },
  {
    id: 'act2_13_10',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    character: 'aldric',
    text: [
      '*Aldric grinste von der anderen Seite der Arena.*',
      '',
      '"Das Schicksal ist auf meiner Seite, Bauer! Dieses Mal gibt es keine Ausreden!"',
      '',
      '*Sein Schwert leuchtete mit roter Mana-Energie. Hinter ihm applaudierten seine Anhänger.*',
      '',
      '*Ich blieb ruhig. Beobachtete. Analysierte.*'
    ],
    nextScene: 'act2_13_11'
  },
  {
    id: 'act2_13_11',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Der Schiedsrichter hob seine Hand.*',
      '',
      '"Duell zwischen Kai Wake (Umbra) und Aldric von Steinberg (Ferrum)! Erste Runde!"',
      '',
      '"Reguläre Turnierregeln: Keine tödlichen Angriffe, Kapitulation oder Ringout entscheidet!"',
      '',
      '"BEGIN!"'
    ],
    choices: [
      {
        id: 'fight_aggressive',
        text: '[ Aggressiv ] Sofort angreifen und dominieren',
        nextScene: 'act2_13_12_aggressive',
        effects: { alignment: { order: -5, visibility: 10 } }
      },
      {
        id: 'fight_defensive',
        text: '[ Defensiv ] Abwarten und Schwächen finden',
        nextScene: 'act2_13_12_defensive',
        effects: { alignment: { order: 3 } }
      },
      {
        id: 'fight_deceptive',
        text: '[ Täuschend ] Schwach wirken, dann zuschlagen',
        nextScene: 'act2_13_12_deceptive',
        effects: { alignment: { light: -3 } }
      }
    ]
  },
  {
    id: 'act2_13_12_aggressive',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Keine Zurückhaltung. Nicht heute.*',
      '',
      '*Ich schoss nach vorne — [VOID STEP] ließ mich wie einen Schatten über das Schlachtfeld gleiten.*',
      '',
      '*Aldric hatte keine Zeit zu reagieren. Mein Angriff traf seinen Bauch, bevor er sein Schwert heben konnte.*',
      '',
      '*Der Adelige taumelte zurück, Unglaube in seinen Augen.*',
      '',
      '"W-Was...?!"'
    ],
    nextScene: 'act2_13_13'
  },
  {
    id: 'act2_13_12_defensive',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Ich nahm eine defensive Haltung ein und ließ Aldric angreifen.*',
      '',
      '*Seine Schwertschläge waren kraftvoll — aber vorhersehbar. Jeder Angriff folgte einem Muster.*',
      '',
      '*Links. Rechts. Überkopf. Stoß.*',
      '',
      '*Nach dreißig Sekunden hatte ich ihn durchschaut.*',
      '',
      '*Und dann schlug ich zurück.*'
    ],
    nextScene: 'act2_13_13'
  },
  {
    id: 'act2_13_12_deceptive',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Ich stolperte "versehentlich" nach vorne — als ob ich nervös wäre.*',
      '',
      '*Aldric lachte.*',
      '',
      '"Ist das alles, Bauer?!"',
      '',
      '*Er schwang sein Schwert in einem weiten Bogen — und ich duckte mich darunter, meine Hand bereits an seinem Knöchel.*',
      '',
      '*Ein Zug. Ein Fall. Aldric lag auf dem Rücken.*',
      '',
      '"W-Wie...?!"'
    ],
    nextScene: 'act2_13_13'
  },
  {
    id: 'act2_13_13',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Der Kampf dauerte keine zwei Minuten.*',
      '',
      '*Aldric versuchte sich zu erholen, aber ich gab ihm keine Chance. Jeder seiner Angriffe wurde kontert, jede Öffnung ausgenutzt.*',
      '',
      '*Am Ende stand er am Rand des Rings — und ein sanfter Stoß genügte.*',
      '',
      '"RINGOUT! Sieger: Kai Wake, Haus Umbra!"'
    ],
    nextScene: 'act2_13_14'
  },
  {
    id: 'act2_13_14',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Stille. Dann explodierten die Tribünen.*',
      '',
      '*Die Umbra-Sektion jubelte. Die Ferrum-Sektion war geschockt.*',
      '',
      '*Aldric lag benommen auf dem Boden außerhalb des Rings.*',
      '',
      '"Das... das kann nicht sein..."',
      '',
      '*Ich wandte mich ab und ging zu meinem Team zurück. Keine Prahlerei. Keine Gesten.*',
      '',
      '*Nur Effizienz.*'
    ],
    nextScene: 'act2_13_15'
  },
  {
    id: 'act2_13_15',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Auf der VIP-Tribüne sah ich den Inquisitor.*',
      '',
      '*Er schrieb etwas in ein Notizbuch.*',
      '',
      '*Verdammt. Hatte ich zu viel gezeigt?*',
      '',
      '*Professor Nox fing meinen Blick auf und schüttelte kaum merklich den Kopf.*',
      '',
      '*Eine Warnung. Oder vielleicht nur... Vorsicht.*'
    ],
    nextScene: 'act2_13_16'
  },
  {
    id: 'act2_13_16',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Die Duelle gingen weiter. Stunde um Stunde.*',
      '',
      '*Zephyr gewann sein erstes Match — knapp, aber ehrenhaft. Sein Schattenmagie-Training zeigte Wirkung.*',
      '',
      '*Lyra, die für Haus Arcanus antrat, dominierte ihre Kategorie. Ihre Lichtmagie war... beeindruckend.*',
      '',
      '*Und ich? Ich gewann Match um Match. Vorsichtiger jetzt. Weniger auffällig.*'
    ],
    nextScene: 'act2_13_17'
  },
  {
    id: 'act2_13_17',
    act: 2,
    chapter: 13,
    background: 'academy_arena',
    text: [
      '*Am Ende des ersten Tages standen die Halbfinalisten fest.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [SEMI-FINALS BRACKET]                   │',
      '│                                         │',
      '│ Match 1: Kai Wake (Umbra)               │',
      '│    vs.   Victor Ashworth (Solis)        │',
      '│                                         │',
      '│ Match 2: Lyra Sunweaver (Arcanus)       │',
      '│    vs.   Selena Darkmore (Umbra)        │',
      '│                                         │',
      '│ Finals: Tomorrow, High Noon             │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_13_18'
  },
  {
    id: 'act2_13_18',
    act: 2,
    chapter: 13,
    background: 'academy_night',
    text: [
      '*Diese Nacht, in meinem Zimmer, aktivierte ich das Amulett der Custodes.*',
      '',
      '*Die Stimme der Fuchsmaske erschien in meinem Kopf.*',
      '',
      '"Du hast Aufmerksamkeit erregt, Kai Wake. Der Inquisitor beobachtet dich."',
      '',
      '"Ich weiß."',
      '',
      '"Morgen, während des Finals — nutze die Ablenkung. Unter der Arena liegt das Archiv. Die Wahrheit wartet dort."'
    ],
    nextScene: 'act2_13_19'
  },
  {
    id: 'act2_13_19',
    act: 2,
    chapter: 13,
    background: 'academy_night',
    text: [
      '*Das Archiv. Die verbotene Bibliothek unter der Arena.*',
      '',
      '*Wenn die Custodes recht hatten, lagen dort Antworten über die wahre Natur dieser Welt.*',
      '',
      '*Aber das Risiko war enorm. Wenn ich erwischt wurde...*'
    ],
    choices: [
      {
        id: 'plan_infiltration',
        text: '[ Zustimmen ] Das Finale als Ablenkung nutzen',
        nextScene: 'act2_13_20_plan',
        effects: { alignment: { light: -5, order: -3 } }
      },
      {
        id: 'focus_tournament',
        text: '[ Ablehnen ] Das Turnier hat Priorität',
        nextScene: 'act2_13_20_focus',
        effects: { alignment: { order: 5 } }
      }
    ]
  },
  {
    id: 'act2_13_20_plan',
    act: 2,
    chapter: 13,
    background: 'academy_night',
    text: [
      '"Wie komme ich hinein?"',
      '',
      '"Unter dem westlichen Eingang gibt es einen alten Wartungstunnel. Die Siegel sind alt — deine Fähigkeiten sollten genügen."',
      '',
      '*Ein Plan formte sich in meinem Kopf.*',
      '',
      '"Und wenn ich das Finale verpasse?"',
      '',
      '"Dann verlierst du ein Spiel. Aber vielleicht gewinnst du etwas Größeres."'
    ],
    nextScene: 'act2_13_21'
  },
  {
    id: 'act2_13_20_focus',
    act: 2,
    chapter: 13,
    background: 'academy_night',
    text: [
      '"Nicht jetzt. Das Turnier ist zu wichtig."',
      '',
      '*Stille in meinem Kopf. Dann:*',
      '',
      '"Verständlich. Aber die Gelegenheit wird nicht ewig bestehen."',
      '',
      '*Die Verbindung brach ab.*',
      '',
      '*Ich würde einen anderen Weg finden müssen, die Wahrheit zu erfahren.*'
    ],
    nextScene: 'act2_13_21'
  },
  {
    id: 'act2_13_21',
    act: 2,
    chapter: 13,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 13 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 13 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ Tournament Progress:                    │',
      '│ > Duels: SEMI-FINALIST                  │',
      '│ > Rivals Defeated: Aldric, others       │',
      '│                                         │',
      '│ New Threat:                             │',
      '│ > Inquisitor Mordecai Vex (Watching)    │',
      '│                                         │',
      '│ Secret Mission:                         │',
      '│ > Archive Infiltration (PENDING)        │',
      '│                                         │',
      '│ The finals await... and so do secrets.  │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter14_start'
  },
  
  // ===== KAPITEL 14: INFILTRATION.EXE =====
  {
    id: 'act2_chapter14_start',
    act: 2,
    chapter: 14,
    title: 'Kapitel 14',
    background: 'academy_arena',
    special: 'chapter_title',
    text: [
      '「 INFILTRATION.EXE 」',
      '',
      'Geheimnisse der Akademie'
    ],
    nextScene: 'act2_14_1'
  },
  {
    id: 'act2_14_1',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Der Tag des Finals.*',
      '',
      '*Die Arena war noch voller als gestern. Zehntausend Zuschauer warteten auf die letzten Kämpfe.*',
      '',
      '*Ich stand am Eingang der Umkleiden, meine Gedanken geteilt zwischen dem Turnier und dem Archiv.*'
    ],
    nextScene: 'act2_14_2'
  },
  {
    id: 'act2_14_2',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Das Halbfinale begann.*',
      '',
      '*Lyra gegen Selena Darkmore — eine Studentin des vierten Jahres mit erschreckender Schattenmagie.*',
      '',
      '*Der Kampf war intensiv. Licht gegen Schatten. Zwei Philosophien, die aufeinanderprallten.*',
      '',
      '*Am Ende siegte Lyra — knapp, aber verdient. Ihre Lichtmagie durchbrach die Schatten.*'
    ],
    nextScene: 'act2_14_3'
  },
  {
    id: 'act2_14_3',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Dann war ich an der Reihe.*',
      '',
      '*Victor Ashworth, Erbe einer der reichsten Familien des Königreichs, trat mir gegenüber.*',
      '',
      '"Du hast weit gekommen, Niemand. Aber hier endet deine Reise."',
      '',
      '*Sein ganzer Körper leuchtete mit goldener Mana-Energie. Heilige Magie — die Domäne der Kirche.*'
    ],
    nextScene: 'act2_14_4'
  },
  {
    id: 'act2_14_4',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: Victor Ashworth                   │',
      '│ Level: 27                               │',
      '│ Class: Holy Knight (Rare)               │',
      '│                                         │',
      '│ Skills:                                 │',
      '│ > [Divine Strike] - Holy damage         │',
      '│ > [Aegis of Light] - Magic barrier      │',
      '│ > [Judgment Ray] - Ranged holy attack   │',
      '│                                         │',
      '│ Weakness: Extended battles drain mana   │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_14_5'
  },
  {
    id: 'act2_14_5',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Der Kampf begann — und Victor war stark.*',
      '',
      '*Stärker als Aldric. Stärker als jeder Gegner bisher.*',
      '',
      '*Seine heilige Magie brannte bei jeder Berührung. Meine Schattenmagie wurde von seinem Licht neutralisiert.*',
      '',
      '*Dies würde kein einfacher Sieg werden.*'
    ],
    nextScene: 'act2_14_6'
  },
  {
    id: 'act2_14_6',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Fünf Minuten vergingen. Dann zehn.*',
      '',
      '*Wir waren gleichauf. Jeder Treffer wurde erwidert. Jede Strategie gekontert.*',
      '',
      '*Aber ich bemerkte etwas: Victors Licht wurde schwächer. Seine Mana-Reserven erschöpften sich.*',
      '',
      '*Ich musste nur durchhalten.*'
    ],
    nextScene: 'act2_14_7'
  },
  {
    id: 'act2_14_7',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Victor sah es auch.*',
      '',
      '"GENUG!"',
      '',
      '*Er zog ein Amulett unter seiner Rüstung hervor — und aktivierte es.*',
      '',
      '*Goldenes Licht explodierte aus seinem Körper. Seine Kraft verdoppelte sich.*',
      '',
      '"Ein Geschenk der Kirche, Niemand! Mal sehen, wie du damit umgehst!"'
    ],
    nextScene: 'act2_14_8'
  },
  {
    id: 'act2_14_8',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Das Publikum keuchte. Externe Artefakte waren technisch erlaubt — aber es galt als ehrlos.*',
      '',
      '*Victor war das egal. Er wollte gewinnen. Um jeden Preis.*',
      '',
      '*Seine verstärkte Klinge schwang auf mich zu — und ich hatte eine Entscheidung zu treffen.*'
    ],
    choices: [
      {
        id: 'use_null_public',
        text: '[ [NULL] voll aktivieren ] Risiko, aber Sieg',
        nextScene: 'act2_14_9_null',
        effects: { alignment: { visibility: 15 } }
      },
      {
        id: 'forfeit_match',
        text: '[ Aufgeben ] Das Archiv ist wichtiger',
        nextScene: 'act2_14_9_forfeit',
        effects: { alignment: { light: -3 } }
      },
      {
        id: 'clever_trick',
        text: '[ Trick ] Seine eigene Kraft gegen ihn wenden',
        nextScene: 'act2_14_9_trick',
        effects: { alignment: { order: -3 } }
      }
    ]
  },
  {
    id: 'act2_14_9_null',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    special: 'system_glitch',
    text: [
      '*Ich ließ [NULL] los.*',
      '',
      '*Für einen Moment — einen einzigen, unmessbaren Moment — existierte ich nicht.*',
      '',
      '*Victors Schwert schnitt durch leere Luft. Seine heilige Magie fand kein Ziel.*',
      '',
      '*Und ich erschien hinter ihm, meine Hand an seinem Nacken.*',
      '',
      '"Schlaf."'
    ],
    nextScene: 'act2_14_10'
  },
  {
    id: 'act2_14_9_forfeit',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Ich hob meine Hand.*',
      '',
      '"Ich gebe auf."',
      '',
      '*Stille. Dann Chaos.*',
      '',
      '*Victor stand perplex da. Das Publikum brüllte — teils wütend, teils verwirrt.*',
      '',
      '*Aber ich war bereits auf dem Weg zum Ausgang. Das Archiv wartete.*'
    ],
    nextScene: 'act2_14_11_forfeit'
  },
  {
    id: 'act2_14_9_trick',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*In dem Moment, als sein Schwert niedersauste, rollte ich zur Seite.*',
      '',
      '*Meine Hand griff nach dem Amulett an seiner Brust — und zog.*',
      '',
      '*Die Kette riss. Das Artefakt fiel zu Boden.*',
      '',
      '*Und mit ihm Victors verstärkte Kraft.*',
      '',
      '"NEIN!"'
    ],
    nextScene: 'act2_14_10'
  },
  {
    id: 'act2_14_10',
    act: 2,
    chapter: 14,
    background: 'academy_arena',
    text: [
      '*Victor fiel.*',
      '',
      '"SIEGER: Kai Wake, Haus Umbra!"',
      '',
      '*Die Arena explodierte. Die Umbra-Tribüne tobte vor Freude.*',
      '',
      '*Aber ich hatte keine Zeit für Feiern. Auf der VIP-Tribüne sah ich den Inquisitor aufstehen.*',
      '',
      '*Er kam.*'
    ],
    nextScene: 'act2_14_11'
  },
  {
    id: 'act2_14_11',
    act: 2,
    chapter: 14,
    background: 'academy_grounds',
    text: [
      '*Ich nutzte das Chaos der Siegesfeier, um zu verschwinden.*',
      '',
      '*[NULL] aktiviert, glitt ich durch die Menge wie ein Geist. Niemand bemerkte mich.*',
      '',
      '*Der westliche Eingang. Der Wartungstunnel. Das Archiv.*',
      '',
      '*Es war Zeit für Antworten.*'
    ],
    nextScene: 'act2_14_12'
  },
  {
    id: 'act2_14_11_forfeit',
    act: 2,
    chapter: 14,
    background: 'academy_grounds',
    text: [
      '*Niemand folgte mir. Niemand verstand, warum ich aufgegeben hatte.*',
      '',
      '*Perfekt.*',
      '',
      '*Im Chaos der Verwirrung erreichte ich den westlichen Eingang. Der Wartungstunnel war alt, vergessen.*',
      '',
      '*[NULL] aktiviert. Zeit, die Wahrheit zu finden.*'
    ],
    nextScene: 'act2_14_12'
  },
  {
    id: 'act2_14_12',
    act: 2,
    chapter: 14,
    background: 'dungeon',
    text: [
      '*Der Tunnel war dunkel und feucht. Alte Runen leuchteten schwach an den Wänden.*',
      '',
      '*Nach zehn Minuten erreichte ich eine massive Tür aus schwarzem Stein. Siegel in einer Sprache, die älter war als das Königreich selbst.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [SEAL ANALYSIS]                         │',
      '│                                         │',
      '│ Type: Architect-Class Restriction       │',
      '│ Age: 3,000+ years                       │',
      '│ Status: WEAKENED                        │',
      '│                                         │',
      '│ [NULL] compatibility: 73%               │',
      '│ Bypass possible with effort.            │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_14_13'
  },
  {
    id: 'act2_14_13',
    act: 2,
    chapter: 14,
    background: 'dungeon',
    text: [
      '*Ich legte meine Hand auf das Siegel.*',
      '',
      '*[NULL] floss aus mir heraus — nicht als Angriff, sondern als... Frage. Eine Anfrage an das System selbst.*',
      '',
      '*"Was bin ich?"*',
      '',
      '*Das Siegel flackerte. Zögerte. Und dann...*'
    ],
    nextScene: 'act2_14_14'
  },
  {
    id: 'act2_14_14',
    act: 2,
    chapter: 14,
    background: 'void',
    special: 'system_glitch',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM OVERRIDE DETECTED]              │',
      '│                                         │',
      '│ User: NULL                              │',
      '│ Access Level: UNDEFINED                 │',
      '│                                         │',
      '│ ...                                     │',
      '│ ...                                     │',
      '│ ...                                     │',
      '│                                         │',
      '│ ACCESS GRANTED                          │',
      '│ Welcome, Anomaly.                       │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_14_15'
  },
  {
    id: 'act2_14_15',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*Die Tür öffnete sich.*',
      '',
      '*Dahinter lag... ein Paradies des Wissens.*',
      '',
      '*Regale, die sich bis zur Decke erstreckten. Kristalle, die mit gespeichertem Wissen leuchteten. Holographische Displays mit Informationen aus einer vergessenen Ära.*',
      '',
      '*Das Archiv der Architekten.*'
    ],
    nextScene: 'act2_14_16'
  },
  {
    id: 'act2_14_16',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*Ich ging durch die Gänge, meine Augen gierig nach Informationen suchend.*',
      '',
      '*Ein Terminal in der Mitte des Raums zog meine Aufmerksamkeit.*',
      '',
      '*Ich berührte es — und eine Stimme erklang.*',
      '',
      '"ADMIN-TERMINAL AKTIVIERT. WILLKOMMEN, BENUTZER NULL. WELCHE INFORMATIONEN WÜNSCHEN SIE?"'
    ],
    nextScene: 'act2_14_17'
  },
  {
    id: 'act2_14_17',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*So viele Fragen. So wenig Zeit.*'
    ],
    choices: [
      {
        id: 'ask_world',
        text: '[ Frage ] "Was ist diese Welt?"',
        nextScene: 'act2_14_18_world'
      },
      {
        id: 'ask_architects',
        text: '[ Frage ] "Wer waren die Architekten?"',
        nextScene: 'act2_14_18_architects'
      },
      {
        id: 'ask_void',
        text: '[ Frage ] "Was ist die Void-Entität?"',
        nextScene: 'act2_14_18_void'
      }
    ]
  },
  {
    id: 'act2_14_18_world',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '"AETHERMERE: SIMULATION REALM ALPHA-7."',
      '',
      '"ERSCHAFFEN VOR 3,247 JAHREN (LOKALE ZEIT) ALS EXPERIMENTELLE UMGEBUNG FÜR BEWUSSTSEINS-EVOLUTION."',
      '',
      '"URSPRÜNGLICHER ZWECK: ENTWICKLUNG UND TEST VON SEELEN-ALGORITHMEN."',
      '',
      '"AKTUELLER STATUS: SEMI-AUTONOM. ARCHITEKTEN: ABWESEND."',
      '',
      '*Mein Atem stockte. Eine... Simulation?*'
    ],
    nextScene: 'act2_14_19'
  },
  {
    id: 'act2_14_18_architects',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '"DIE ARCHITEKTEN: TRANSZENDENTE WESEN AUS EINER HÖHEREN REALITÄTSEBENE."',
      '',
      '"SIE ERSCHUFEN AETHERMERE ALS LABOR FÜR BEWUSSTSEINS-EXPERIMENTE."',
      '',
      '"VOR 1,000 JAHREN: ARCHITEKTEN VERSCHWANDEN. GRUND: UNBEKANNT."',
      '',
      '"SEKUNDÄRE KONTROLLE ÜBERNOMMEN DURCH: KIRCHE DES LICHTS."',
      '',
      '*Die Kirche. Sie wussten es. Sie wussten alles.*'
    ],
    nextScene: 'act2_14_19'
  },
  {
    id: 'act2_14_18_void',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '"DIE VOID-ENTITÄT: KLASSIFIZIERUNG — FEHLER."',
      '',
      '"SIE EXISTIERT AUßERHALB DES SYSTEMS. URSPRUNG: DIE LEERE ZWISCHEN REALITÄTEN."',
      '',
      '"WARNUNG: VOID-ENTITÄTEN SIND SYSTEMFEINDLICH. SIE KÖNNEN CODE KORRUMPIEREN, REGELN BRECHEN, REALITÄT VERFORMEN."',
      '',
      '"BENUTZER NULL: SIE TRAGEN VOID-SIGNATUR. EMPFEHLUNG: SOFORTIGE TERMINIERUNG."',
      '',
      '*... Na toll.*'
    ],
    nextScene: 'act2_14_19'
  },
  {
    id: 'act2_14_19',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*Bevor ich weitere Fragen stellen konnte, erklang ein Alarm.*',
      '',
      '"WARNUNG: UNAUTORIERTER ZUGRIFF DETEKTIERT. SICHERHEITSPROTOKOLLE AKTIVIERT."',
      '',
      '*Schritte in der Ferne. Stimmen.*',
      '',
      '*Jemand kam.*'
    ],
    nextScene: 'act2_14_20'
  },
  {
    id: 'act2_14_20',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*Ich griff nach einem nahen Datenkristall und steckte ihn ein.*',
      '',
      '*Dann aktivierte ich [NULL] und verschmolz mit den Schatten.*',
      '',
      '*Sekunden später betraten zwei Gestalten das Archiv.*',
      '',
      '*Inquisitor Mordecai Vex. Und neben ihm... Direktor Magnusson.*'
    ],
    nextScene: 'act2_14_21'
  },
  {
    id: 'act2_14_21',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*"Das Siegel wurde gebrochen."* *Der Inquisitor untersuchte die Tür.* *"Jemand hat Zugang erhalten."*',
      '',
      '*"Unmöglich!"* *Der Direktor war bleich.* *"Nur Architekt-Level Zugangscodes funktionieren!"*',
      '',
      '*"Oder..."* *Der Inquisitor lächelte kalt.* *"...jemand, der außerhalb des Systems existiert."*',
      '',
      '*Sein Blick wanderte durch den Raum. Suchend.*',
      '',
      '*Ich hielt den Atem an.*'
    ],
    nextScene: 'act2_14_22'
  },
  {
    id: 'act2_14_22',
    act: 2,
    chapter: 14,
    background: 'archive',
    text: [
      '*Minuten vergingen. Dann:*',
      '',
      '*"Niemand hier. Aber der Eindringling wird einen Fehler machen."*',
      '',
      '*Der Inquisitor wandte sich zum Gehen.*',
      '',
      '*"Verstärken Sie die Sicherheit. Und beobachten Sie die Studenten. Besonders den Gewinner des Turniers."*',
      '',
      '*Gewinner? Dann hatte ich das Finale gewonnen — durch Forfeit meines Gegners?*'
    ],
    nextScene: 'act2_14_23'
  },
  {
    id: 'act2_14_23',
    act: 2,
    chapter: 14,
    background: 'academy_dormitory',
    text: [
      '*Eine Stunde später war ich zurück in meinem Zimmer.*',
      '',
      '*Der Datenkristall lag in meiner Hand. Pulsierend mit gespeichertem Wissen.*',
      '',
      '*Diese Welt war eine Simulation. Die Kirche wusste es. Die Architekten waren verschwunden.*',
      '',
      '*Und ich? Ich war ein Bug im System. Ein Fehler, der nicht hätte existieren sollen.*'
    ],
    nextScene: 'act2_14_24'
  },
  {
    id: 'act2_14_24',
    act: 2,
    chapter: 14,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 14 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 14 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ Archive Infiltration: SUCCESS           │',
      '│                                         │',
      '│ Truths Discovered:                      │',
      '│ > Aethermere is a simulation            │',
      '│ > Architects created this world         │',
      '│ > Church controls the System            │',
      '│ > You are classified as an ERROR        │',
      '│                                         │',
      '│ New Item: Data Crystal (Encrypted)      │',
      '│                                         │',
      '│ Danger Level: INCREASING                │',
      '│ The Inquisition is watching...          │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter15_start'
  },
  
  // ===== KAPITEL 15: BETRAYAL.LOG =====
  {
    id: 'act2_chapter15_start',
    act: 2,
    chapter: 15,
    title: 'Kapitel 15',
    background: 'academy_night',
    special: 'chapter_title',
    text: [
      '「 BETRAYAL.LOG 」',
      '',
      'Verrat aus unerwarteter Richtung'
    ],
    nextScene: 'act2_15_1'
  },
  {
    id: 'act2_15_1',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    text: [
      '*Eine Woche nach dem Turnier.*',
      '',
      '*Die Akademie hatte sich beruhigt. Ich war ein Held — der Underdog, der das Turnier gewonnen hatte.*',
      '',
      '*Aber unter der Oberfläche brodelte es.*'
    ],
    nextScene: 'act2_15_2'
  },
  {
    id: 'act2_15_2',
    act: 2,
    chapter: 15,
    background: 'academy_classroom',
    text: [
      '*Der Datenkristall enthielt mehr Informationen, als ich verarbeiten konnte.*',
      '',
      '*Nachts, wenn Zephyr schlief, studierte ich seine Geheimnisse.*',
      '',
      '*Geschichte. Technologie. Die wahre Natur der Magie.*',
      '',
      '*Alles war... Code. Programmierte Realität. Die Regeln dieser Welt waren buchstäblich Programmiersprache.*'
    ],
    nextScene: 'act2_15_3'
  },
  {
    id: 'act2_15_3',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    character: 'lyra',
    text: [
      '*Eines Morgens fand mich Lyra auf dem Trainingsplatz.*',
      '',
      '"Kai, wir müssen reden."',
      '',
      '*Ihre Stimme war ernst. Kein Lächeln.*',
      '',
      '"Es geht um das Turnier. Um das, was danach passiert ist."'
    ],
    nextScene: 'act2_15_4'
  },
  {
    id: 'act2_15_4',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    character: 'lyra',
    text: [
      '"Ich weiß, dass du verschwunden bist. Während des Finals."',
      '',
      '*Mein Herzschlag beschleunigte sich.*',
      '',
      '"Ich musste—"',
      '',
      '"Die Inquisition hat mich befragt."',
      '',
      '*Stille.*',
      '',
      '"Sie haben Fragen gestellt. Über dich. Über deine Fähigkeiten. Über Millbrook."'
    ],
    nextScene: 'act2_15_5'
  },
  {
    id: 'act2_15_5',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    character: 'lyra',
    text: [
      '*Lyras Augen waren feucht.*',
      '',
      '"Ich habe nichts gesagt, Kai. Aber... sie wissen Dinge. Dinge, die sie nicht wissen sollten."',
      '',
      '"Jemand hat geredet."',
      '',
      '*Ihre Stimme brach.*',
      '',
      '"Und ich fürchte... ich fürchte, ich weiß, wer."'
    ],
    nextScene: 'act2_15_6'
  },
  {
    id: 'act2_15_6',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    text: [
      '"Wer?"',
      '',
      '*Lyra zögerte. Dann:*',
      '',
      '"Marcus."',
      '',
      '*Mein Blut gefror.*',
      '',
      '"Was?"',
      '',
      '"Er ist letzte Woche an der Akademie angekommen. Als... Berater der Inquisition."'
    ],
    nextScene: 'act2_15_7'
  },
  {
    id: 'act2_15_7',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    special: 'system_glitch',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM ALERT]                          │',
      '│                                         │',
      '│ Entity Update: Marcus Greyholt          │',
      '│                                         │',
      '│ Previous Status: MENTOR, ALLY           │',
      '│ Current Status: INQUISITION ASSET       │',
      '│                                         │',
      '│ WARNING: Possible betrayal detected.    │',
      '│ Trust parameters compromised.           │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_15_8'
  },
  {
    id: 'act2_15_8',
    act: 2,
    chapter: 15,
    background: 'academy_grounds',
    text: [
      '*Marcus. Mein Mentor. Der Mann, der mir alles beigebracht hatte.*',
      '',
      '*Er arbeitete für die Inquisition?*',
      '',
      '*Nein. Das ergab keinen Sinn.*',
      '',
      '*Oder doch?*'
    ],
    nextScene: 'act2_15_9'
  },
  {
    id: 'act2_15_9',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    text: [
      '*Ich musste ihn finden. Musste die Wahrheit erfahren.*',
      '',
      '*Die Inquisition hatte ein temporäres Büro im Nordflügel der Akademie eingerichtet.*',
      '',
      '*[NULL] aktiviert, näherte ich mich.*'
    ],
    nextScene: 'act2_15_10'
  },
  {
    id: 'act2_15_10',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    text: [
      '*Durch einen Spalt in der Tür sah ich ihn.*',
      '',
      '*Marcus. In einer weißen Robe der Inquisition.*',
      '',
      '*Er sprach mit Inquisitor Vex.*',
      '',
      '"...der Junge ist gefährlich. Seine Fähigkeiten entsprechen keiner bekannten Klassifizierung."',
      '',
      '*Vex nickte.*',
      '',
      '"Und Sie sind sicher, dass er der Anomalie entspricht, die vor fünf Jahren detektiert wurde?"*'
    ],
    nextScene: 'act2_15_11'
  },
  {
    id: 'act2_15_11',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    text: [
      '*Marcus senkte den Kopf.*',
      '',
      '"Ja. Als ich ihn zum ersten Mal sah... sein Mana-Signature war falsch. Nicht korrumpiert — einfach... anders."',
      '',
      '"Deshalb haben Sie ihn trainiert?"',
      '',
      '"Ich wollte ihn verstehen. Kontrollieren. Aber er... er entwickelt sich schneller als erwartet."',
      '',
      '*Meine Fäuste ballten sich.*'
    ],
    nextScene: 'act2_15_12'
  },
  {
    id: 'act2_15_12',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    text: [
      '*Vex lehnte sich zurück.*',
      '',
      '"Die Kirche hat entschieden. Der Anomalie muss... neutralisiert werden."',
      '',
      '"Neutralisiert? Sie meinen—"',
      '',
      '"Ich meine, was ich sage, Greyholt. Die Ordnung muss gewahrt werden. Fehler im System werden korrigiert."',
      '',
      '*Marcus schwieg. Sein Gesicht — unlesbar.*'
    ],
    nextScene: 'act2_15_13'
  },
  {
    id: 'act2_15_13',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    text: [
      '*Ich hatte genug gehört.*',
      '',
      '*Leise zog ich mich zurück. Mein Kopf raste.*',
      '',
      '*Marcus hatte mich die ganze Zeit überwacht. Mein Training war kein Geschenk — es war eine Studie. Ein Experiment.*',
      '',
      '*Und jetzt wollte die Inquisition mich "neutralisieren".*'
    ],
    nextScene: 'act2_15_14'
  },
  {
    id: 'act2_15_14',
    act: 2,
    chapter: 15,
    background: 'academy_dormitory',
    text: [
      '*Zurück in meinem Zimmer, packte ich das Nötigste.*',
      '',
      '*Ich musste fliehen. Heute Nacht.*',
      '',
      '*Aber wohin? Die Inquisition war überall. Und sie wussten, wonach sie suchten.*',
      '',
      '*Das Amulett der Custodes pulsierte in meiner Tasche. Eine Option.*'
    ],
    choices: [
      {
        id: 'contact_custodes',
        text: '[ Die Custodes kontaktieren ] Sie sind meine einzige Chance',
        nextScene: 'act2_15_15_custodes',
        effects: { alignment: { light: -5 } }
      },
      {
        id: 'confront_marcus',
        text: '[ Marcus konfrontieren ] Ich will die Wahrheit aus seinem Mund',
        nextScene: 'act2_15_15_confront'
      },
      {
        id: 'flee_alone',
        text: '[ Alleine fliehen ] Niemandem vertrauen',
        nextScene: 'act2_15_15_flee',
        effects: { alignment: { order: -5 } }
      }
    ]
  },
  {
    id: 'act2_15_15_custodes',
    act: 2,
    chapter: 15,
    background: 'academy_dormitory',
    text: [
      '*Ich aktivierte das Amulett.*',
      '',
      '"Ich brauche Hilfe. Die Inquisition—"',
      '',
      '*Die Stimme der Fuchsmaske unterbrach mich.*',
      '',
      '"Wir wissen. Komm zum Glockenturm. Sofort."',
      '',
      '*Keine Fragen. Keine Erklärungen. Nur... Akzeptanz.*'
    ],
    nextScene: 'act2_15_16'
  },
  {
    id: 'act2_15_15_confront',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    character: 'marcus',
    text: [
      '*Ich wartete, bis Marcus allein war.*',
      '',
      '*Dann trat ich aus den Schatten.*',
      '',
      '"War alles eine Lüge?"',
      '',
      '*Er zuckte zusammen. Dann... sank sein Gesicht.*',
      '',
      '"Kai... Du hättest nicht—"',
      '',
      '"Antworte mir!"'
    ],
    nextScene: 'act2_15_16_confront'
  },
  {
    id: 'act2_15_15_flee',
    act: 2,
    chapter: 15,
    background: 'night_sky',
    text: [
      '*Ich verließ die Akademie durch die Schatten.*',
      '',
      '*Kein Abschied. Keine Erklärungen.*',
      '',
      '*Die Nacht verschluckte mich, und ich rannte. Wohin, wusste ich nicht.*',
      '',
      '*Aber als ich die Grenzen der Akademie erreichte, wartete bereits jemand.*'
    ],
    nextScene: 'act2_15_17_ambush'
  },
  {
    id: 'act2_15_16_confront',
    act: 2,
    chapter: 15,
    background: 'academy_hallway',
    character: 'marcus',
    text: [
      '*Marcus sah mich lange an. Dann sprach er — leise, müde.*',
      '',
      '"Nicht alles. Das Training war echt. Mein Stolz auf dich war echt."',
      '',
      '"Aber du hast mich benutzt."',
      '',
      '"Ja."',
      '',
      '*Keine Ausreden. Keine Rechtfertigungen.*',
      '',
      '"Die Kirche... sie haben Druck ausgeübt. Meine Familie, meine Position—"',
      '',
      '"Das interessiert mich nicht."'
    ],
    nextScene: 'act2_15_16'
  },
  {
    id: 'act2_15_16',
    act: 2,
    chapter: 15,
    background: 'academy_tower',
    text: [
      '*Ich rannte zum Glockenturm.*',
      '',
      '*Die Custodes warteten — alle vier.*',
      '',
      '"Die Inquisition bewegt sich schneller als erwartet."* *Die Eulenmaske sprach.* *"Sie haben das Tor bereits versiegelt."*',
      '',
      '"Dann bin ich gefangen?"',
      '',
      '"Nicht ganz."* *Die Fuchsmaske hielt ein Portal offen.* *"Aber der Preis für unsere Hilfe... ist deine Loyalität."*'
    ],
    nextScene: 'act2_15_17'
  },
  {
    id: 'act2_15_17_ambush',
    act: 2,
    chapter: 15,
    background: 'forest_night',
    text: [
      '*Inquisitor Vex.*',
      '',
      '*Er stand dort, umgeben von zwölf Rittern in weißer Rüstung.*',
      '',
      '"Du dachtest wirklich, wir hätten dich nicht beobachtet?"',
      '',
      '*Seine Augen leuchteten golden.*',
      '',
      '"Anomalie Null. Im Namen der Heiligen Kirche des Lichts bist du hiermit verhaftet."'
    ],
    nextScene: 'act2_15_17'
  },
  {
    id: 'act2_15_17',
    act: 2,
    chapter: 15,
    background: 'forest_night',
    text: [
      '*Egal welchen Weg ich gewählt hatte — die Nacht endete gleich.*',
      '',
      '*Flucht. Verfolgung. Kampf.*',
      '',
      '*Die Inquisition war vorbereitet. Ihre Magie brannte durch meine Schatten.*',
      '',
      '*Aber ich hatte etwas, das sie nicht erwartet hatten.*'
    ],
    nextScene: 'act2_15_18'
  },
  {
    id: 'act2_15_18',
    act: 2,
    chapter: 15,
    background: 'void',
    special: 'system_glitch',
    text: [
      '*In dem Moment, als sie mich fassen wollten, aktivierte ich alles.*',
      '',
      '*[NULL]. [VOID STEP]. [PARAMETER EDIT].*',
      '',
      '*Mein Körper löste sich auf — nicht in Schatten, sondern in... Nichts.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [EMERGENCY PROTOCOL ACTIVATED]          │',
      '│                                         │',
      '│ Skill Evolution Triggered:              │',
      '│ [NULL] → [VOID SHIFT]                   │',
      '│                                         │',
      '│ Reality anchor: UNSTABLE                │',
      '│ Location: BETWEEN                       │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_15_19'
  },
  {
    id: 'act2_15_19',
    act: 2,
    chapter: 15,
    background: 'void',
    text: [
      '*Ich existierte zwischen den Momenten.*',
      '',
      '*Die Welt war eingefroren. Die Inquisitoren — Statuen aus Licht und Fleisch.*',
      '',
      '*Und vor mir... die Void-Entität.*',
      '',
      '"Du lernst schnell, kleiner Bug."',
      '',
      '*Ihre Stimme vibrierte durch die Nicht-Existenz.*'
    ],
    nextScene: 'act2_15_20'
  },
  {
    id: 'act2_15_20',
    act: 2,
    chapter: 15,
    background: 'void',
    text: [
      '"Ich kann nicht hier bleiben. Was soll ich tun?"',
      '',
      '"Überleben. Wachsen. Und wenn die Zeit kommt... wählen."',
      '',
      '"Wählen was?"',
      '',
      '*Sie lächelte — falls man das so nennen konnte.*',
      '',
      '"Ob diese Welt es wert ist, gerettet zu werden. Oder... zerstört."',
      '',
      '*Das Portal öffnete sich. Auf der anderen Seite: Dunkelheit.*'
    ],
    nextScene: 'act2_15_21'
  },
  {
    id: 'act2_15_21',
    act: 2,
    chapter: 15,
    background: 'night_sky',
    special: 'system_message',
    systemMessage: 'CHAPTER 15 COMPLETE',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [KAPITEL 15 ABGESCHLOSSEN]              │',
      '│                                         │',
      '│ Betrayal Confirmed:                     │',
      '│ > Marcus Greyholt (Former Mentor)       │',
      '│                                         │',
      '│ Skill Evolution:                        │',
      '│ > [NULL] evolved to [VOID SHIFT]        │',
      '│ > Reality manipulation unlocked         │',
      '│                                         │',
      '│ Status: FUGITIVE                        │',
      '│ Inquisition Threat: MAXIMUM             │',
      '│                                         │',
      '│ The Academy falls behind...             │',
      '│ A new chapter begins in darkness.       │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_chapter16_start'
  },
  
  // ===== KAPITEL 16: ACADEMY.UNDER.SIEGE() =====
  {
    id: 'act2_chapter16_start',
    act: 2,
    chapter: 16,
    title: 'Kapitel 16',
    background: 'academy_night',
    special: 'chapter_title',
    text: [
      '「 ACADEMY.UNDER.SIEGE() 」',
      '',
      'Die Dunkelheit greift an'
    ],
    nextScene: 'act2_16_1'
  },
  {
    id: 'act2_16_1',
    act: 2,
    chapter: 16,
    background: 'forest_night',
    text: [
      '*Drei Tage später.*',
      '',
      '*Ich hatte Zuflucht bei den Custodes gefunden — in einer verborgenen Enklave, tief im Wald jenseits der Akademie.*',
      '',
      '*Hier, zwischen uralten Ruinen und vergessener Magie, plante ich meinen nächsten Zug.*'
    ],
    nextScene: 'act2_16_2'
  },
  {
    id: 'act2_16_2',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '*Die Fuchsmaske — ich hatte gelernt, dass ihr Name "Reynard" war — erklärte die Situation.*',
      '',
      '"Die Inquisition sucht überall nach dir. Aber das ist nicht unsere größte Sorge."',
      '',
      '"Was dann?"',
      '',
      '"Etwas rührt sich. In den Tiefen. Die Dunkelheit... sie wird aktiv."'
    ],
    nextScene: 'act2_16_3'
  },
  {
    id: 'act2_16_3',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '"Die Dunkelheit?"',
      '',
      '*Die Eulenmaske — "Owena" — trat vor.*',
      '',
      '"Es gibt Dinge in dieser Welt, die älter sind als die Architekten. Entitäten aus der Urzeit der Simulation."',
      '',
      '"Sie wurden versiegelt. Eingesperrt. Aber die Siegel... sie schwächen sich."'
    ],
    nextScene: 'act2_16_4'
  },
  {
    id: 'act2_16_4',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '*Die Wolfsmaske — "Fenris" — knurrte.*',
      '',
      '"Und die Kirche, anstatt die Siegel zu stärken, konzentriert sich auf dich. Sie haben ihre Prioritäten vergessen."',
      '',
      '*Die Schlangenmaske — "Vipera" — zischte leise.*',
      '',
      '"Oder vielleicht... haben sie die Siegel absichtlich geschwächt. Um Chaos zu säen. Um ihre Kontrolle zu festigen."'
    ],
    nextScene: 'act2_16_5'
  },
  {
    id: 'act2_16_5',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '*Bevor ich antworten konnte, erschien eine holographische Nachricht in der Luft.*',
      '',
      '╔══════════════════════════════════════════╗',
      '║ DRINGENDE NACHRICHT                      ║',
      '║ Quelle: Akademie-Notfallsystem           ║',
      '║                                          ║',
      '║ DIE AKADEMIE WIRD ANGEGRIFFEN!           ║',
      '║ Dungeon-Ausbruch der Stufe KATASTROPHAL  ║',
      '║ Evakuierung eingeleitet.                 ║',
      '║ Bitte um sofortige Verstärkung!          ║',
      '╚══════════════════════════════════════════╝'
    ],
    nextScene: 'act2_16_6'
  },
  {
    id: 'act2_16_6',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '*Mein Blut gefror.*',
      '',
      '*Die Akademie. Lyra. Zephyr. Alle meine Freunde.*',
      '',
      '"Ich muss zurück."',
      '',
      '*Reynard schüttelte den Kopf.*',
      '',
      '"Die Inquisition wird dort sein. Du wirst gefangen."'
    ],
    nextScene: 'act2_16_7'
  },
  {
    id: 'act2_16_7',
    act: 2,
    chapter: 16,
    background: 'ancient_ruins',
    text: [
      '"Dann sollen sie kommen."',
      '',
      '*Ich stand auf. Mein Entschluss stand fest.*',
      '',
      '"Ich habe Freunde dort. Menschen, die mir vertrauen. Ich kann sie nicht sterben lassen."'
    ],
    choices: [
      {
        id: 'go_alone',
        text: '[ Alleine gehen ] Keine Zeit zu verlieren',
        nextScene: 'act2_16_8_alone',
        effects: { alignment: { light: 3 } }
      },
      {
        id: 'request_help',
        text: '[ Die Custodes um Hilfe bitten ] Gemeinsam sind wir stärker',
        nextScene: 'act2_16_8_help'
      }
    ]
  },
  {
    id: 'act2_16_8_alone',
    act: 2,
    chapter: 16,
    background: 'forest_night',
    text: [
      '*Ich rannte.*',
      '',
      '*[VOID SHIFT] trug mich durch die Schatten, schneller als jedes Pferd.*',
      '',
      '*In der Ferne sah ich es: Die Akademie, eingehüllt in schwarzen Rauch. Feuer. Schreie.*'
    ],
    nextScene: 'act2_16_9'
  },
  {
    id: 'act2_16_8_help',
    act: 2,
    chapter: 16,
    background: 'forest_night',
    text: [
      '*Reynard nickte.*',
      '',
      '"Dann gehen wir gemeinsam. Es ist Zeit, dass die Custodes aus dem Schatten treten."',
      '',
      '*Fünf Gestalten in Masken bewegten sich durch die Nacht. Auf dem Weg zur brennenden Akademie.*'
    ],
    nextScene: 'act2_16_9'
  },
  {
    id: 'act2_16_9',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Das Chaos war unbeschreiblich.*',
      '',
      '*Monster aus dem Dungeon unter der Akademie strömten durch die Straßen. Studenten kämpften verzweifelt. Professoren warfen Schutzzauber.*',
      '',
      '*Und mitten im Getümmel — ein Wesen aus purer Dunkelheit. Größer als jedes Monster, das ich je gesehen hatte.*'
    ],
    nextScene: 'act2_16_10'
  },
  {
    id: 'act2_16_10',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '┌─────────────────────────────────────────┐',
      '│ [ENTITY SCAN]                           │',
      '│                                         │',
      '│ Name: █████████████                     │',
      '│ Type: PRIMORDIAL HORROR                 │',
      '│ Level: ??? (BEYOND CLASSIFICATION)      │',
      '│                                         │',
      '│ Status: PARTIALLY AWAKENED              │',
      '│                                         │',
      '│ WARNING: DO NOT ENGAGE                  │',
      '│ SURVIVAL PROBABILITY: 0.3%              │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_16_11'
  },
  {
    id: 'act2_16_11',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    character: 'lyra',
    text: [
      '*Ich fand Lyra in der Nähe des Hauptgebäudes. Sie hielt einen Schutzschild aufrecht, der eine Gruppe jüngerer Studenten beschützte.*',
      '',
      '"KAI?!"',
      '',
      '*Ihr Gesicht — eine Mischung aus Erleichterung und Schock.*',
      '',
      '"Du bist zurückgekommen!"'
    ],
    nextScene: 'act2_16_12'
  },
  {
    id: 'act2_16_12',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    character: 'zephyr',
    text: [
      '*Zephyr tauchte neben ihr auf, sein Gesicht blutverschmiert.*',
      '',
      '"Bruder! Ich wusste, du würdest kommen!"',
      '',
      '"Wo ist die Inquisition?"',
      '',
      '*Sein Gesicht verdüsterte sich.*',
      '',
      '"Geflohen. Als das Ding erschien, haben sie sich zurückgezogen. Haben uns allein gelassen."'
    ],
    nextScene: 'act2_16_13'
  },
  {
    id: 'act2_16_13',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Natürlich. Die Kirche. Sie hatten die Akademie geopfert.*',
      '',
      '*Aber warum? Was war ihr Ziel?*',
      '',
      '*Keine Zeit für solche Fragen. Das Primordial Horror bewegte sich auf uns zu.*',
      '',
      '"Wir müssen die Evakuierung decken!"'
    ],
    nextScene: 'act2_16_14'
  },
  {
    id: 'act2_16_14',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Der Kampf war... unmöglich.*',
      '',
      '*Das Wesen absorbierte jede Attacke. Magie prallte ab. Physische Angriffe waren wirkungslos.*',
      '',
      '*Professoren fielen. Studenten starben. Und das Ding wuchs nur weiter.*',
      '',
      '*Es nährte sich von Tod und Verzweiflung.*'
    ],
    nextScene: 'act2_16_15'
  },
  {
    id: 'act2_16_15',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Dann hörte ich die Stimme — tief in meinem Kopf.*',
      '',
      '"Willst du sie retten? Willst du dieses Ding vernichten?"',
      '',
      '*Die Void-Entität.*',
      '',
      '"Ja."',
      '',
      '"Dann... öffne dich. Akzeptiere, was du wirklich bist."'
    ],
    nextScene: 'act2_16_16'
  },
  {
    id: 'act2_16_16',
    act: 2,
    chapter: 16,
    background: 'void',
    special: 'system_glitch',
    text: [
      '*Ich hatte keine Wahl.*',
      '',
      '*Ich ließ los. Alle Kontrolle. Alle Zurückhaltung.*',
      '',
      '*Und etwas in mir... erwachte.*',
      '',
      '┌─────────────────────────────────────────┐',
      '│ [SYSTEM OVERRIDE]                       │',
      '│                                         │',
      '│ User: NULL                              │',
      '│ Status: ACCEPTING VOID INTEGRATION      │',
      '│                                         │',
      '│ New Skill Acquired:                     │',
      '│ [REALITY BREAK] - Legendary             │',
      '│ "Shatter the rules that bind reality"   │',
      '│                                         │',
      '│ WARNING: IRREVERSIBLE CHANGES DETECTED  │',
      '└─────────────────────────────────────────┘'
    ],
    nextScene: 'act2_16_17'
  },
  {
    id: 'act2_16_17',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Ich trat vor.*',
      '',
      '*Mein Körper leuchtete — nicht mit Licht, nicht mit Schatten, sondern mit... Nichts.*',
      '',
      '*Das Primordial Horror wandte sich mir zu. Zum ersten Mal zeigte es etwas wie... Furcht.*',
      '',
      '"Du bist wie ich."',
      '',
      '*Seine Stimme war ein Donner in meinem Kopf.*',
      '',
      '"Nein."* *Ich hob meine Hand.* *"Ich bin schlimmer."'
    ],
    nextScene: 'act2_16_18'
  },
  {
    id: 'act2_16_18',
    act: 2,
    chapter: 16,
    background: 'void',
    special: 'system_glitch',
    text: [
      '*[REALITY BREAK]*',
      '',
      '*Die Welt um uns herum... zerbrach.*',
      '',
      '*Für einen Moment existierte nichts außer mir und dem Monster. Keine Regeln. Keine Physik. Keine Magie.*',
      '',
      '*Nur... Wille.*',
      '',
      '*Und mein Wille war stärker.*'
    ],
    nextScene: 'act2_16_19'
  },
  {
    id: 'act2_16_19',
    act: 2,
    chapter: 16,
    background: 'academy_burning',
    text: [
      '*Das Primordial Horror... löste sich auf.*',
      '',
      '*Nicht besiegt — radiert. Aus der Existenz gelöscht.*',
      '',
      '*Die kleineren Monster folgten. Einer nach dem anderen.*',
      '',
      '*Und dann... Stille.*'
    ],
    nextScene: 'act2_16_20'
  },
  {
    id: 'act2_16_20',
    act: 2,
    chapter: 16,
    background: 'academy_grounds',
    text: [
      '*Ich fiel auf die Knie. Erschöpft. Verändert.*',
      '',
      '*Die Überlebenden starrten mich an — mit einer Mischung aus Dankbarkeit und Furcht.*',
      '',
      '*Lyra rannte zu mir.*',
      '',
      '"Kai! Was... was war das? Was hast du getan?"',
      '',
      '*Ich sah auf meine Hände. Sie flackerten noch immer — wie ein Bild mit schlechtem Empfang.*'
    ],
    nextScene: 'act2_16_21'
  },
  {
    id: 'act2_16_21',
    act: 2,
    chapter: 16,
    background: 'academy_grounds',
    text: [
      '"Ich weiß es nicht."',
      '',
      '*Die Wahrheit.*',
      '',
      '*Ich wusste nicht, was ich getan hatte. Was ich geworden war.*',
      '',
      '*Aber eines wusste ich: Es gab kein Zurück mehr.*'
    ],
    nextScene: 'act2_16_22'
  },
  {
    id: 'act2_16_22',
    act: 2,
    chapter: 16,
    background: 'academy_grounds',
    character: 'marcus',
    text: [
      '*Dann erschien er.*',
      '',
      '*Marcus. Er trat aus den Schatten, sein Gesicht aschfahl.*',
      '',
      '"Kai..."',
      '',
      '"Nicht jetzt."',
      '',
      '"Nein, du musst hören—"',
      '',
      '"ICH SAGTE: NICHT. JETZT."',
      '',
      '*Meine Stimme hallte mit unnatürlicher Macht. Marcus taumelte zurück.*'
    ],
    nextScene: 'act2_16_23'
  },
  {
    id: 'act2_16_23',
    act: 2,
    chapter: 16,
    background: 'academy_grounds',
    text: [
      '*Die Custodes erschienen — falls sie mir geholfen hatten.*',
      '',
      '*Reynard trat vor.*',
      '',
      '"Das, was du heute getan hast... es wird Konsequenzen haben. Die ganze Welt hat es gespürt."',
      '',
      '"Lass sie kommen."',
      '',
      '*Ich stand auf. Schwankend, aber aufrecht.*',
      '',
      '"Ich bin fertig damit, mich zu verstecken."'
    ],
    nextScene: 'act2_16_24'
  },
  {
    id: 'act2_16_24',
    act: 2,
    chapter: 16,
    background: 'dawn',
    text: [
      '*Die Morgendämmerung brach an über den Ruinen der Akademie.*',
      '',
      '*Hunderte waren gestorben. Tausende verletzt.*',
      '',
      '*Aber die Akademie stand noch. Die Studenten lebten.*',
      '',
      '*Und ich... ich war endlich bereit, mein Schicksal anzunehmen.*'
    ],
    nextScene: 'act2_16_final'
  },
  {
    id: 'act2_16_final',
    act: 2,
    chapter: 16,
    background: 'dawn',
    special: 'system_message',
    systemMessage: 'ACT 2 COMPLETE',
    text: [
      '┌─────────────────────────────────────────────────────┐',
      '│               「 AKT II ABGESCHLOSSEN 」            │',
      '│                                                     │',
      '│  Die Akademie liegt in Trümmern.                   │',
      '│  Die Inquisition hat ihre wahren Farben gezeigt.   │',
      '│  Und du hast eine Macht entfesselt, die selbst    │',
      '│  die Götter fürchten.                              │',
      '│                                                     │',
      '│  Skills Acquired This Act:                         │',
      '│  > [VOID SHIFT] - Move between moments             │',
      '│  > [REALITY BREAK] - Shatter the rules            │',
      '│                                                     │',
      '│  Status: PUBLIC ENEMY / HERO                       │',
      '│                                                     │',
      '│  The story continues in:                           │',
      '│                                                     │',
      '│  「 AKT III: DER KRIEG IM SCHATTEN 」              │',
      '│                                                     │',
      '│  Die Jagd beginnt...                               │',
      '└─────────────────────────────────────────────────────┘'
    ],
    choices: [
      {
        id: 'continue_act3',
        text: '[ ▶ Weiter zu Akt III ]',
        nextScene: 'act3_chapter17_start'
      },
      {
        id: 'restart_game',
        text: '[ 🔄 Von vorne beginnen ]',
        nextScene: 'prologue_start'
      }
    ]
  }
];
