import React from 'react';
import { GameState } from '../types/game';

interface MenuBarProps {
  gameState: GameState;
  onStatusOpen: () => void;
  onSave: () => void;
  onReset: () => void;
  onAutoToggle: () => void;
  isAutoMode: boolean;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  gameState,
  onStatusOpen,
  onSave,
  onReset,
  onAutoToggle,
  isAutoMode
}) => {
  const getActName = (act: number) => {
    switch (act) {
      case 0: return 'Prolog';
      case 1: return 'Akt I: Erste Bytes';
      case 2: return 'Akt II: Die Akademie';
      case 3: return 'Akt III: Das Summoning';
      case 4: return 'Akt IV: Solo Leveling';
      case 5: return 'Akt V: Der Krieg';
      case 6: return 'Akt VI: Konfrontation';
      default: return 'Unbekannt';
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-sm border-b border-purple-500/30">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Left side - Progress info */}
        <div className="flex items-center gap-4">
          <span className="text-purple-400 text-sm font-mono">
            🌀 {getActName(gameState.act)}
          </span>
          {gameState.chapter > 0 && (
            <span className="text-gray-500 text-sm">
              Kapitel {gameState.chapter}
            </span>
          )}
        </div>

        {/* Right side - Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onAutoToggle}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              isAutoMode 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            AUTO
          </button>
          
          <button
            onClick={onStatusOpen}
            className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded text-sm transition-colors"
          >
            📊 STATUS
          </button>
          
          <button
            onClick={onSave}
            className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded text-sm transition-colors"
          >
            💾 SPEICHERN
          </button>
          
          <button
            onClick={onReset}
            className="px-3 py-1 bg-gray-800 hover:bg-red-900 text-gray-500 hover:text-red-300 rounded text-sm transition-colors"
          >
            🔄
          </button>
        </div>
      </div>
    </div>
  );
};
