import React from 'react';
import { Choice } from '../types/game';

interface ChoicePanelProps {
  choices: Choice[];
  onChoiceSelect: (choice: Choice) => void;
}

export const ChoicePanel: React.FC<ChoicePanelProps> = ({ choices, onChoiceSelect }) => {
  const getChoiceColor = (type?: string) => {
    switch (type) {
      case 'story':
        return 'border-blue-500 hover:bg-blue-900/50 hover:border-blue-400';
      case 'relationship':
        return 'border-yellow-500 hover:bg-yellow-900/50 hover:border-yellow-400';
      case 'moral':
        return 'border-red-500 hover:bg-red-900/50 hover:border-red-400';
      default:
        return 'border-purple-500 hover:bg-purple-900/50 hover:border-purple-400';
    }
  };

  const getChoiceIcon = (type?: string) => {
    switch (type) {
      case 'story':
        return '🔵';
      case 'relationship':
        return '🟡';
      case 'moral':
        return '🔴';
      default:
        return '⚪';
    }
  };

  return (
    <div className="space-y-3 animate-fadeIn">
      <div className="text-center text-purple-400 text-sm uppercase tracking-widest mb-4">
        — Wähle deinen Pfad —
      </div>
      {choices.map((choice, index) => (
        <button
          key={choice.id}
          onClick={() => onChoiceSelect(choice)}
          className={`
            w-full p-4 bg-black/80 backdrop-blur-sm border-2 rounded-lg
            text-left text-gray-200 transition-all duration-300
            transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20
            ${getChoiceColor(choice.type)}
            animate-slideIn
          `}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start gap-3">
            <span className="text-xl">{getChoiceIcon(choice.type)}</span>
            <span className="flex-1">{choice.text}</span>
          </div>
        </button>
      ))}
    </div>
  );
};
