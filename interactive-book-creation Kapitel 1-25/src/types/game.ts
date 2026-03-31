export interface GameState {
  currentScene: string;
  playerName: string;
  isekaiName: string;
  alignment: {
    light: number; // -100 (Schatten) to 100 (Licht)
    shadow?: number; // Shortcut: positive shadow = negative light
    order: number; // -100 (Chaos) to 100 (Ordnung)
    visibility: number; // 0 (Verborgen) to 100 (Bekannt)
  };
  relationships: {
    [key: string]: number; // -100 to 100
  };
  flags: {
    [key: string]: boolean;
  };
  inventory: string[];
  skills: string[];
  chapter: number;
  act: number;
  choices: string[];
}

export interface Choice {
  id: string;
  text: string;
  nextScene: string;
  // Direct alignment shortcut (same as effects.alignment)
  alignment?: Partial<GameState['alignment']>;
  effects?: {
    alignment?: Partial<GameState['alignment']>;
    relationships?: { [key: string]: number };
    flags?: { [key: string]: boolean };
    skills?: string[];
    inventory?: string[];
  };
  condition?: (state: GameState) => boolean;
  type?: 'story' | 'relationship' | 'moral';
}

export interface Scene {
  id: string;
  act: number;
  chapter: number;
  title?: string;
  background?: string;
  character?: string;
  characterPosition?: 'left' | 'center' | 'right';
  characterEmotion?: string;
  speaker?: string; // Character speaking in this scene
  text: string[];
  choices?: Choice[];
  nextScene?: string;
  effects?: Choice['effects'];
  special?: 'status_window' | 'skill_unlock' | 'chapter_title' | 'system_message' | 'glitch' | 'system_glitch' | 'chapter_end';
  systemMessage?: string;
  skillName?: string; // For skill_unlock special scenes
}

export interface Character {
  id: string;
  name: string;
  title?: string;
  description: string;
}

export const CHARACTERS: { [key: string]: Character } = {
  lyra: {
    id: 'lyra',
    name: 'Lyra Ashford',
    title: 'Die Schattendiebin',
    description: 'Ein Waisenmädchen mit scharfem Verstand und schnellen Händen. Kais erste echte Freundin.'
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Eisenherz',
    title: 'Anführer der Silberfalken',
    description: 'Ein erfahrener B-Rang Abenteurer mit einem Auge für Talent.'
  },
  elena: {
    id: 'elena',
    name: 'Elena Wake',
    title: 'Die Mutter',
    description: 'Die gütige Wirtin, die Kai als ihr eigenes Kind aufzieht.'
  },
  void_entity: {
    id: 'void_entity',
    name: '???',
    title: 'Der Fehler im System',
    description: 'Eine mysteriöse Entität in der Leere zwischen den Welten.'
  },
  system: {
    id: 'system',
    name: 'SYSTEM',
    title: 'Der Weltenwille',
    description: 'Die göttliche Kraft, die Aethermere kontrolliert.'
  },
  inquisitor: {
    id: 'inquisitor',
    name: 'Aldric Voss',
    title: 'Inquisitor des Lichts',
    description: 'Ein hochrangiger Inquisitor, der Anomalien im System aufspürt und eliminiert.'
  },
  elara: {
    id: 'elara',
    name: 'Elara Silberzweig',
    title: 'Elfenbogenschützin',
    description: 'Eine elfische Bogenschützin der Silberfalken mit scharfen Augen und noch schärferer Zunge.'
  },
  theron: {
    id: 'theron',
    name: 'Theron Flammweber',
    title: 'Magier der Silberfalken',
    description: 'Ein junger Magier, der die Theorien hinter dem System studiert.'
  }
};
