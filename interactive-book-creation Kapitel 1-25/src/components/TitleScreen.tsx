import React, { useState, useEffect } from 'react';

interface TitleScreenProps {
  onStart: () => void;
  hasSave: boolean;
  onContinue: () => void;
  onReset: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ 
  onStart, 
  hasSave, 
  onContinue,
  onReset 
}) => {
  const [glitchText, setGlitchText] = useState('REBORN IN SHADOW');
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const glitchChars = '█▓▒░─│┌┐└┘├┤┬┴┼═║╒╓╔╕╖╗╘╙╚╛╜╝╞╟';
    const originalText = 'REBORN IN SHADOW';
    
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        const newText = originalText.split('').map((char) => {
          if (Math.random() > 0.9) {
            return glitchChars[Math.floor(Math.random() * glitchChars.length)];
          }
          return char;
        }).join('');
        setGlitchText(newText);
        setTimeout(() => setGlitchText(originalText), 100);
      }
    }, 200);

    setTimeout(() => setShowMenu(true), 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Void particles */}
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-500/50 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
        
        {/* Code streams */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute top-0 font-mono text-xs text-purple-500/20 animate-codeStream"
            style={{
              left: `${i * 10}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            {Array.from({ length: 50 }).map((_, j) => (
              <div key={j}>{Math.random().toString(36).substring(2, 4)}</div>
            ))}
          </div>
        ))}
      </div>

      {/* Main logo */}
      <div className="relative z-10 text-center mb-12">
        {/* Glow effect */}
        <div className="absolute inset-0 blur-3xl bg-purple-600/30 animate-pulse" />
        
        {/* Symbol */}
        <div className="relative text-8xl mb-6 animate-float">
          🌀
        </div>

        {/* Title */}
        <h1 className="relative text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 tracking-wider animate-glow">
          {glitchText}
        </h1>
        
        {/* Subtitle */}
        <p className="relative text-xl md:text-2xl text-purple-300/80 mt-4 tracking-widest">
          Chronicles of the Forgotten One
        </p>

        {/* Japanese text */}
        <p className="relative text-lg text-gray-500 mt-2 font-serif">
          影の中に生まれ変わった
        </p>
      </div>

      {/* Menu */}
      <div className={`relative z-10 flex flex-col gap-4 transition-all duration-1000 ${showMenu ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {hasSave && (
          <button
            onClick={onContinue}
            className="group px-12 py-4 bg-gradient-to-r from-purple-900/80 to-violet-900/80 border-2 border-purple-500 rounded-lg text-xl text-white font-bold tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 hover:border-purple-400"
          >
            <span className="group-hover:animate-pulse">► FORTSETZEN</span>
          </button>
        )}
        
        <button
          onClick={onStart}
          className="group px-12 py-4 bg-gradient-to-r from-slate-900/80 to-slate-800/80 border-2 border-gray-600 rounded-lg text-xl text-gray-300 font-bold tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gray-500/30 hover:border-gray-400 hover:text-white"
        >
          <span>▷ NEUES SPIEL</span>
        </button>

        {hasSave && (
          <button
            onClick={onReset}
            className="px-8 py-2 text-sm text-red-400/60 hover:text-red-400 transition-colors"
          >
            Spielstand löschen
          </button>
        )}
      </div>

      {/* Footer info */}
      <div className="absolute bottom-8 text-center text-gray-600 text-sm">
        <p>Eine interaktive Isekai-Visual-Novel</p>
        <p className="mt-1">Entscheidungen formen dein Schicksal • 7 Endings</p>
      </div>

      {/* System message decoration */}
      <div className="absolute top-4 left-4 font-mono text-xs text-purple-500/30">
        <p>SYSTEM_VERSION: 3.0.0</p>
        <p>WORLD: AETHERMERE</p>
        <p>STATUS: ACTIVE</p>
      </div>

      <div className="absolute top-4 right-4 font-mono text-xs text-purple-500/30 text-right">
        <p>ANOMALIES: 1</p>
        <p>HEROES_ONLINE: 3</p>
        <p>GOD_OVERSIGHT: NULL</p>
      </div>
    </div>
  );
};
