import { useState, useCallback, useEffect } from 'react';
import { GameState, Choice } from '../types/game';
import { getSceneById } from '../data/scenes';

const initialGameState: GameState = {
  currentScene: 'prologue_start',
  playerName: 'Kaito Wake',
  isekaiName: 'NULL',
  alignment: {
    light: 0,
    order: 0,
    visibility: 0
  },
  relationships: {
    lyra: 0,
    marcus: 0,
    elena: 50,
    void_entity: 0
  },
  flags: {},
  inventory: [],
  skills: [],
  chapter: 0,
  act: 0,
  choices: []
};

const SAVE_KEY = 'reborn_in_shadow_save';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialGameState;
      }
    }
    return initialGameState;
  });

  const [textIndex, setTextIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showChoices, setShowChoices] = useState(false);

  const currentScene = getSceneById(gameState.currentScene);

  // Auto-save
  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const applyEffects = useCallback((effects: Choice['effects']) => {
    if (!effects) return;

    setGameState(prev => {
      const newState = { ...prev };

      if (effects.alignment) {
        newState.alignment = {
          light: Math.max(-100, Math.min(100, prev.alignment.light + (effects.alignment.light || 0))),
          order: Math.max(-100, Math.min(100, prev.alignment.order + (effects.alignment.order || 0))),
          visibility: Math.max(0, Math.min(100, prev.alignment.visibility + (effects.alignment.visibility || 0)))
        };
      }

      if (effects.relationships) {
        newState.relationships = { ...prev.relationships };
        Object.entries(effects.relationships).forEach(([key, value]) => {
          newState.relationships[key] = Math.max(-100, Math.min(100, (prev.relationships[key] || 0) + value));
        });
      }

      if (effects.flags) {
        newState.flags = { ...prev.flags, ...effects.flags };
      }

      if (effects.skills) {
        newState.skills = [...new Set([...prev.skills, ...effects.skills])];
      }

      if (effects.inventory) {
        newState.inventory = [...new Set([...prev.inventory, ...effects.inventory])];
      }

      return newState;
    });
  }, []);

  const advanceText = useCallback(() => {
    if (!currentScene) return;

    if (isTyping) {
      setIsTyping(false);
      return;
    }

    if (textIndex < currentScene.text.length - 1) {
      setTextIndex(prev => prev + 1);
      setIsTyping(true);
    } else if (currentScene.choices && currentScene.choices.length > 0) {
      setShowChoices(true);
    } else if (currentScene.nextScene) {
      goToScene(currentScene.nextScene);
    }
  }, [currentScene, textIndex, isTyping]);

  const goToScene = useCallback((sceneId: string) => {
    const scene = getSceneById(sceneId);
    if (scene) {
      // Apply scene effects
      if (scene.effects) {
        applyEffects(scene.effects);
      }

      setGameState(prev => ({
        ...prev,
        currentScene: sceneId,
        act: scene.act,
        chapter: scene.chapter
      }));
      setTextIndex(0);
      setIsTyping(true);
      setShowChoices(false);
    }
  }, [applyEffects]);

  const makeChoice = useCallback((choice: Choice) => {
    // Apply choice effects
    if (choice.effects) {
      applyEffects(choice.effects);
    }

    // Record choice
    setGameState(prev => ({
      ...prev,
      choices: [...prev.choices, choice.id]
    }));

    // Go to next scene
    goToScene(choice.nextScene);
  }, [applyEffects, goToScene]);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
    setTextIndex(0);
    setIsTyping(true);
    setShowChoices(false);
    localStorage.removeItem(SAVE_KEY);
  }, []);

  const getAvailableChoices = useCallback(() => {
    if (!currentScene?.choices) return [];
    return currentScene.choices.filter(choice => {
      if (choice.condition) {
        return choice.condition(gameState);
      }
      return true;
    });
  }, [currentScene, gameState]);

  return {
    gameState,
    currentScene,
    textIndex,
    isTyping,
    setIsTyping,
    showChoices,
    advanceText,
    makeChoice,
    resetGame,
    getAvailableChoices,
    goToScene
  };
};
