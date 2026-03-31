import React from 'react';
import { GameState } from '../types/game';

interface StatusPanelProps {
  gameState: GameState;
  isOpen: boolean;
  onClose: () => void;
}

export const StatusPanel: React.FC<StatusPanelProps> = ({ gameState, isOpen, onClose }) => {
  if (!isOpen) return null;

  const renderBar = (value: number, maxValue: number, colorClass: string) => {
    const percentage = ((value + maxValue) / (maxValue * 2)) * 100;
    return (
      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClass} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  };

  const getAlignmentLabel = (light: number) => {
    if (light > 50) return 'Licht-Held';
    if (light > 20) return 'Tugendhaft';
    if (light > -20) return 'Neutral';
    if (light > -50) return 'Graustufen';
    return 'Schatten-König';
  };

  const getMethodLabel = (order: number) => {
    if (order > 50) return 'Ordnung';
    if (order > 20) return 'Strukturiert';
    if (order > -20) return 'Flexibel';
    if (order > -50) return 'Unkonventionell';
    return 'Chaos';
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-gray-900 border-2 border-purple-500 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-purple-500/50 p-4 flex items-center justify-between bg-gradient-to-r from-purple-900/50 to-transparent">
          <h2 className="text-2xl font-bold text-purple-300">
            ╔═══ STATUS FENSTER ═══╗
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Character Info */}
          <div className="bg-black/50 rounded-lg p-4 border border-purple-500/30">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-900 to-black rounded-lg border border-purple-500 flex items-center justify-center text-4xl">
                🌀
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">{gameState.playerName}</h3>
                <p className="text-purple-400">『 {gameState.isekaiName} 』</p>
                <div className="mt-2 flex gap-2 flex-wrap">
                  <span className="px-2 py-1 bg-red-900/50 border border-red-500/50 rounded text-xs text-red-300">
                    Klasse: ERROR
                  </span>
                  <span className="px-2 py-1 bg-cyan-900/50 border border-cyan-500/50 rounded text-xs text-cyan-300">
                    Level: ???
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Alignment System */}
          <div className="bg-black/50 rounded-lg p-4 border border-purple-500/30">
            <h3 className="text-lg font-bold text-purple-300 mb-4">⚖️ ALIGNMENT</h3>
            
            <div className="space-y-4">
              {/* Light/Shadow */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-yellow-400">Licht</span>
                  <span className="text-gray-400">{getAlignmentLabel(gameState.alignment.light)}</span>
                  <span className="text-purple-400">Schatten</span>
                </div>
                {renderBar(gameState.alignment.light, 100, 'bg-gradient-to-r from-purple-600 to-yellow-400')}
              </div>

              {/* Order/Chaos */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-blue-400">Ordnung</span>
                  <span className="text-gray-400">{getMethodLabel(gameState.alignment.order)}</span>
                  <span className="text-red-400">Chaos</span>
                </div>
                {renderBar(gameState.alignment.order, 100, 'bg-gradient-to-r from-red-600 to-blue-400')}
              </div>

              {/* Visibility */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Sichtbarkeit</span>
                  <span className="text-cyan-400">{gameState.alignment.visibility}%</span>
                </div>
                <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-gray-600 to-cyan-400 transition-all duration-500"
                    style={{ width: `${gameState.alignment.visibility}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-black/50 rounded-lg p-4 border border-purple-500/30">
            <h3 className="text-lg font-bold text-purple-300 mb-4">⚡ SKILLS</h3>
            {gameState.skills.length > 0 ? (
              <div className="grid grid-cols-1 gap-2">
                {gameState.skills.map((skill, index) => (
                  <div 
                    key={index}
                    className="bg-gradient-to-r from-purple-900/50 to-transparent border border-purple-500/30 rounded px-3 py-2"
                  >
                    <span className="text-cyan-400 font-mono">{skill}</span>
                    {skill === '[NULL]' && (
                      <span className="text-xs text-red-400 ml-2">— Rang: ERROR</span>
                    )}
                    {skill === '[PARAMETER EDIT]' && (
                      <span className="text-xs text-yellow-400 ml-2">— Rang: NULL</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">Keine Skills freigeschaltet</p>
            )}
          </div>

          {/* Relationships */}
          <div className="bg-black/50 rounded-lg p-4 border border-purple-500/30">
            <h3 className="text-lg font-bold text-purple-300 mb-4">💫 BEZIEHUNGEN</h3>
            <div className="space-y-3">
              {Object.entries(gameState.relationships).map(([key, value]) => {
                if (value === 0 && !['elena'].includes(key)) return null;
                const names: { [key: string]: string } = {
                  lyra: 'Lyra Ashford',
                  marcus: 'Marcus Vane',
                  elena: 'Elena Wake',
                  void_entity: '???'
                };
                return (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{names[key] || key}</span>
                      <span className={value > 0 ? 'text-green-400' : value < 0 ? 'text-red-400' : 'text-gray-400'}>
                        {value > 50 ? '💕' : value > 20 ? '💛' : value > 0 ? '👍' : value > -20 ? '😐' : value > -50 ? '👎' : '💔'}
                        {value}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          value > 0 ? 'bg-gradient-to-r from-gray-600 to-green-400' : 'bg-gradient-to-r from-red-400 to-gray-600'
                        }`}
                        style={{ 
                          width: `${Math.abs(value)}%`,
                          marginLeft: value < 0 ? `${100 - Math.abs(value)}%` : '0'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress */}
          <div className="bg-black/50 rounded-lg p-4 border border-purple-500/30">
            <h3 className="text-lg font-bold text-purple-300 mb-4">📖 FORTSCHRITT</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Akt:</span>
                <span className="text-white ml-2">
                  {gameState.act === 0 ? 'Prolog' : `Akt ${gameState.act}`}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Kapitel:</span>
                <span className="text-white ml-2">{gameState.chapter}</span>
              </div>
              <div>
                <span className="text-gray-400">Entscheidungen:</span>
                <span className="text-white ml-2">{gameState.choices.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
