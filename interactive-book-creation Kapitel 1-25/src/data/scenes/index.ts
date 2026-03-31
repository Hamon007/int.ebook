import { prologueScenes } from './prologue';
import { act1Scenes } from './act1';
import { act2Scenes } from './act2';
import { act3Scenes } from './act3';
import { Scene } from '../../types/game';

export const allScenes: Scene[] = [
  ...prologueScenes,
  ...act1Scenes,
  ...act2Scenes,
  ...act3Scenes
];

export const getSceneById = (id: string): Scene | undefined => {
  return allScenes.find(scene => scene.id === id);
};

export const getNextScene = (currentId: string): Scene | undefined => {
  const currentScene = getSceneById(currentId);
  if (currentScene?.nextScene) {
    return getSceneById(currentScene.nextScene);
  }
  return undefined;
};
