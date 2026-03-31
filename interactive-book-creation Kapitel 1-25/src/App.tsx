import { useState, useEffect, useCallback } from 'react';
import { useGameState } from './hooks/useGameState';
import { TitleScreen } from './components/TitleScreen';
import { Background } from './components/Background';
import { TextBox } from './components/TextBox';
import { ChoicePanel } from './components/ChoicePanel';
import { StatusPanel } from './components/StatusPanel';
import { MenuBar } from './components/MenuBar';
import { ChapterTitle } from './components/ChapterTitle';

function App() {
  const {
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
  } = useGameState();

  const [showTitle, setShowTitle] = useState(true);
  const [showStatus, setShowStatus] = useState(false);
  const [isAutoMode, setIsAutoMode] = useState(false);
  const [showChapterTitle, setShowChapterTitle] = useState(false);
  const [savedNotification, setSavedNotification] = useState(false);

  const hasSave = gameState.currentScene !== 'prologue_start' || gameState.choices.length > 0;

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showTitle || showStatus || showChapterTitle) return;
      
      if (e.key === ' ' || e.key === 'Enter') {
        if (!showChoices) {
          advanceText();
        }
      }
      
      if (e.key === 'Escape') {
        setShowStatus(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showTitle, showStatus, showChoices, showChapterTitle, advanceText]);

  // Auto-advance text
  useEffect(() => {
    if (!isAutoMode || showChoices || isTyping || showTitle || showChapterTitle) return;

    const timer = setTimeout(() => {
      advanceText();
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAutoMode, showChoices, isTyping, showTitle, showChapterTitle, textIndex, advanceText]);

  // Show chapter title for special scenes
  useEffect(() => {
    if (currentScene?.special === 'chapter_title' && !showTitle) {
      setShowChapterTitle(true);
    }
  }, [currentScene, showTitle]);

  const handleStart = () => {
    resetGame();
    setShowTitle(false);
  };

  const handleContinue = () => {
    setShowTitle(false);
  };

  const handleSave = () => {
    // Already auto-saving, just show notification
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 2000);
  };

  const handleChapterTitleComplete = useCallback(() => {
    setShowChapterTitle(false);
    if (currentScene?.nextScene) {
      goToScene(currentScene.nextScene);
    }
  }, [currentScene, goToScene]);

  if (showTitle) {
    return (
      <TitleScreen
        onStart={handleStart}
        hasSave={hasSave}
        onContinue={handleContinue}
        onReset={resetGame}
      />
    );
  }

  if (!currentScene) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <p className="text-red-500">Error: Scene not found</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Background */}
      <Background type={currentScene.background} special={currentScene.special} />

      {/* Menu Bar */}
      <MenuBar
        gameState={gameState}
        onStatusOpen={() => setShowStatus(true)}
        onSave={handleSave}
        onReset={() => setShowTitle(true)}
        onAutoToggle={() => setIsAutoMode(prev => !prev)}
        isAutoMode={isAutoMode}
      />

      {/* Chapter Title Overlay */}
      {showChapterTitle && currentScene.title && (
        <ChapterTitle
          title={currentScene.title}
          text={currentScene.text}
          onComplete={handleChapterTitleComplete}
        />
      )}

      {/* Main game area */}
      {!showChapterTitle && (
        <div className="fixed inset-0 flex flex-col justify-end p-4 pt-16">
          {/* System message notification */}
          {currentScene.systemMessage && (
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 animate-slideDown">
              <div className="bg-purple-900/90 border-2 border-purple-500 rounded-lg px-8 py-3 text-center">
                <p className="text-cyan-400 font-mono text-lg animate-pulse">
                  {currentScene.systemMessage}
                </p>
              </div>
            </div>
          )}

          {/* Choice panel */}
          {showChoices && (
            <div className="max-w-2xl mx-auto w-full mb-4">
              <ChoicePanel
                choices={getAvailableChoices()}
                onChoiceSelect={makeChoice}
              />
            </div>
          )}

          {/* Text box */}
          {!showChoices && (
            <div className="max-w-4xl mx-auto w-full">
              <TextBox
                text={currentScene.text[textIndex]}
                isTyping={isTyping}
                onTypingComplete={() => setIsTyping(false)}
                onClick={advanceText}
                character={currentScene.character}
              />
            </div>
          )}

          {/* Progress indicator */}
          <div className="flex justify-center gap-1 mt-4">
            {currentScene.text.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === textIndex
                    ? 'bg-purple-500'
                    : index < textIndex
                    ? 'bg-purple-800'
                    : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Status Panel */}
      <StatusPanel
        gameState={gameState}
        isOpen={showStatus}
        onClose={() => setShowStatus(false)}
      />

      {/* Save notification */}
      {savedNotification && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 animate-slideUp">
          <div className="bg-green-900/90 border border-green-500 rounded-lg px-6 py-2">
            <p className="text-green-400 text-sm">💾 Spielstand gespeichert!</p>
          </div>
        </div>
      )}

      {/* Skill unlock effect */}
      {currentScene.special === 'skill_unlock' && (
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent animate-pulse" />
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-8 bg-purple-400/60 animate-skillParticle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
