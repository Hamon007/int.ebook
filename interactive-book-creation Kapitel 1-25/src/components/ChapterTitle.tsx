import React, { useEffect, useState } from 'react';

interface ChapterTitleProps {
  title: string;
  text: string[];
  onComplete: () => void;
}

export const ChapterTitle: React.FC<ChapterTitleProps> = ({ title, text, onComplete }) => {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setVisible(true);
    
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 1000);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center z-50 bg-black/90 transition-all duration-1000 ${
        fadeOut ? 'opacity-0' : visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={() => {
        setFadeOut(true);
        setTimeout(onComplete, 500);
      }}
    >
      <div className={`text-center transform transition-all duration-1000 ${
        visible && !fadeOut ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-purple-500" />
          <span className="text-purple-400">✦</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-purple-500" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 mb-4">
          {title}
        </h1>

        {/* Subtitle text */}
        {text.map((line, index) => (
          <p 
            key={index} 
            className={`text-xl text-gray-400 ${line === '' ? 'h-4' : ''}`}
          >
            {line}
          </p>
        ))}

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-purple-500" />
          <span className="text-purple-400">✦</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-purple-500" />
        </div>

        {/* Click hint */}
        <p className="text-gray-600 text-sm mt-8 animate-pulse">
          Klicke zum Fortfahren
        </p>
      </div>
    </div>
  );
};
