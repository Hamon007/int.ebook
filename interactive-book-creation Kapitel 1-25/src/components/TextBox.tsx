import React, { useEffect, useState } from 'react';

interface TextBoxProps {
  text: string;
  isTyping: boolean;
  onTypingComplete: () => void;
  onClick: () => void;
  character?: string;
}

export const TextBox: React.FC<TextBoxProps> = ({
  text,
  isTyping,
  onTypingComplete,
  onClick,
  character
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const typingSpeed = 20;

  useEffect(() => {
    if (!isTyping) {
      setDisplayedText(text);
      return;
    }

    setDisplayedText('');
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        onTypingComplete();
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, [text, isTyping, onTypingComplete]);

  const formatText = (content: string) => {
    // Handle special formatting
    return content.split('\n').map((line, i) => {
      // System boxes (keep as is)
      if (line.startsWith('╔') || line.startsWith('║') || line.startsWith('╚') || line.startsWith('│') || line.startsWith('━')) {
        return (
          <span key={i} className="font-mono text-cyan-400 block whitespace-pre">
            {line}
          </span>
        );
      }
      
      // 「 」 brackets - special text
      if (line.includes('「') || line.includes('『')) {
        return (
          <span key={i} className="text-purple-400 font-bold block">
            {line}
          </span>
        );
      }
      
      // Italic text with * *
      if (line.startsWith('*') && line.endsWith('*')) {
        return (
          <span key={i} className="italic text-gray-400 block">
            {line.slice(1, -1)}
          </span>
        );
      }
      
      // Dialogue
      if (line.startsWith('"') || line.startsWith('"')) {
        return (
          <span key={i} className="text-white block">
            {line}
          </span>
        );
      }
      
      // Error messages
      if (line.includes('ERROR') || line.includes('WARNUNG')) {
        return (
          <span key={i} className="text-red-500 font-mono block">
            {line}
          </span>
        );
      }
      
      // Bullet points
      if (line.startsWith('•')) {
        return (
          <span key={i} className="text-gray-300 block pl-2">
            {line}
          </span>
        );
      }
      
      return (
        <span key={i} className="block">
          {line || '\u00A0'}
        </span>
      );
    });
  };

  return (
    <div 
      className="relative bg-black/90 border-2 border-purple-500/50 rounded-lg p-6 cursor-pointer backdrop-blur-sm"
      onClick={onClick}
    >
      {/* Character name */}
      {character && (
        <div className="absolute -top-4 left-4 bg-purple-900 border border-purple-500 px-4 py-1 rounded-md">
          <span className="text-purple-200 font-bold text-sm uppercase tracking-wider">
            {character === 'void_entity' ? '???' : 
             character === 'elena' ? 'Elena Wake' :
             character === 'lyra' ? 'Lyra Ashford' :
             character}
          </span>
        </div>
      )}
      
      {/* Text content */}
      <div className="text-gray-200 text-lg leading-relaxed min-h-[120px] font-serif">
        {formatText(displayedText)}
      </div>
      
      {/* Click indicator */}
      <div className="absolute bottom-2 right-4 flex items-center gap-2">
        {!isTyping && (
          <span className="text-purple-400 animate-pulse text-2xl">▼</span>
        )}
      </div>
      
      {/* Glitch effect overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent animate-pulse" />
      </div>
    </div>
  );
};
