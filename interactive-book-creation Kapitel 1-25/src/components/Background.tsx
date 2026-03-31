import React from 'react';

interface BackgroundProps {
  type?: string;
  special?: string;
}

export const Background: React.FC<BackgroundProps> = ({ type, special }) => {
  const getBackgroundClass = () => {
    switch (type) {
      case 'server_room':
        return 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900';
      case 'void':
        return 'bg-black';
      case 'cottage_interior':
        return 'bg-gradient-to-b from-amber-900/40 via-stone-800/60 to-stone-900';
      case 'cottage_exterior':
        return 'bg-gradient-to-b from-sky-900/60 via-emerald-900/40 to-stone-900';
      case 'village_night':
        return 'bg-gradient-to-b from-indigo-950 via-red-900/30 to-slate-900';
      case 'village_dawn':
        return 'bg-gradient-to-b from-orange-900/50 via-pink-900/30 to-slate-800';
      case 'village_day':
        return 'bg-gradient-to-b from-sky-600/40 via-sky-800/30 to-emerald-900/40';
      case 'forest':
        return 'bg-gradient-to-b from-emerald-950 via-emerald-900/60 to-slate-900';
      case 'forest_night':
        return 'bg-gradient-to-b from-slate-950 via-emerald-950/80 to-slate-900';
      case 'temple':
        return 'bg-gradient-to-b from-amber-900/30 via-stone-800 to-slate-900';
      case 'sunset':
        return 'bg-gradient-to-b from-orange-800/60 via-purple-900/50 to-slate-900';
      case 'sunrise':
        return 'bg-gradient-to-b from-rose-700/50 via-orange-800/40 to-slate-800';
      case 'birth':
        return 'bg-gradient-to-b from-rose-900/40 via-slate-800 to-slate-900';
      case 'tavern':
        return 'bg-gradient-to-b from-amber-900/50 via-orange-900/40 to-stone-900';
      case 'training_ground':
        return 'bg-gradient-to-b from-sky-800/30 via-emerald-900/40 to-stone-800';
      case 'dungeon_entrance':
        return 'bg-gradient-to-b from-stone-800 via-slate-900 to-black';
      case 'dungeon_dark':
        return 'bg-gradient-to-b from-slate-950 via-purple-950/30 to-black';
      case 'dungeon_chamber':
        return 'bg-gradient-to-b from-purple-950/50 via-slate-900 to-black';
      case 'dungeon_boss':
        return 'bg-gradient-to-b from-red-950/60 via-purple-950/40 to-black';
      case 'academy_gates':
        return 'bg-gradient-to-b from-sky-800/50 via-indigo-900/60 to-slate-900';
      case 'academy_hallway':
        return 'bg-gradient-to-b from-indigo-900/40 via-slate-800 to-stone-900';
      case 'academy_arena':
        return 'bg-gradient-to-b from-amber-900/30 via-stone-800 to-slate-900';
      case 'academy_classroom':
        return 'bg-gradient-to-b from-indigo-900/30 via-slate-800 to-stone-800';
      case 'academy_dormitory':
        return 'bg-gradient-to-b from-purple-950/40 via-slate-900 to-slate-950';
      case 'academy_grand_hall':
        return 'bg-gradient-to-b from-amber-800/40 via-indigo-900/50 to-slate-900';
      case 'academy_courtyard':
        return 'bg-gradient-to-b from-sky-700/40 via-emerald-900/30 to-stone-800';
      case 'academy_tower':
        return 'bg-gradient-to-b from-slate-950 via-indigo-950/50 to-black';
      case 'night_sky':
        return 'bg-gradient-to-b from-slate-950 via-indigo-950 to-black';
      case 'academy_night':
        return 'bg-gradient-to-b from-slate-950 via-purple-950/40 to-black';
      case 'academy_grounds':
        return 'bg-gradient-to-b from-sky-800/40 via-emerald-900/30 to-slate-900';
      case 'academy_morning':
        return 'bg-gradient-to-b from-orange-700/30 via-pink-900/20 to-indigo-900/40';
      case 'academy_burning':
        return 'bg-gradient-to-b from-red-900/60 via-orange-900/40 to-slate-950';
      case 'dungeon':
        return 'bg-gradient-to-b from-stone-900 via-slate-950 to-black';
      case 'archive':
        return 'bg-gradient-to-b from-cyan-950/40 via-slate-900 to-slate-950';
      case 'ancient_ruins':
        return 'bg-gradient-to-b from-stone-800/50 via-emerald-950/40 to-slate-900';
      case 'dawn':
        return 'bg-gradient-to-b from-rose-700/40 via-orange-800/30 to-indigo-900/50';
      // ACT 3 BACKGROUNDS
      case 'cave':
        return 'bg-gradient-to-b from-stone-950 via-slate-900 to-black';
      case 'dungeon_cell':
        return 'bg-gradient-to-b from-stone-900 via-slate-950 to-black';
      case 'camp_night':
        return 'bg-gradient-to-b from-slate-950 via-amber-950/20 to-slate-900';
      case 'camp_day':
        return 'bg-gradient-to-b from-sky-700/40 via-emerald-900/30 to-stone-800';
      case 'war_tent':
        return 'bg-gradient-to-b from-amber-900/40 via-stone-800 to-slate-900';
      case 'mountain_pass':
        return 'bg-gradient-to-b from-slate-700/50 via-stone-800 to-slate-900';
      case 'canyon':
        return 'bg-gradient-to-b from-orange-900/40 via-stone-800 to-slate-900';
      case 'carriage_interior':
        return 'bg-gradient-to-b from-amber-900/50 via-stone-800 to-slate-900';
      case 'tent_interior':
        return 'bg-gradient-to-b from-amber-900/30 via-stone-800/80 to-slate-900';
      case 'mill_night':
        return 'bg-gradient-to-b from-slate-950 via-stone-900 to-black';
      case 'battlefield':
        return 'bg-gradient-to-b from-red-950/50 via-slate-900 to-slate-950';
      case 'army_camp_night':
        return 'bg-gradient-to-b from-slate-950 via-amber-950/30 to-black';
      case 'ruins':
        return 'bg-gradient-to-b from-stone-800/60 via-slate-900 to-black';
      // CHAPTERS 21-25 BACKGROUNDS
      case 'shadow_realm':
        return 'bg-gradient-to-b from-purple-950 via-slate-950 to-black';
      case 'dark_forest':
        return 'bg-gradient-to-b from-slate-950 via-purple-950/60 to-black';
      case 'shadow_throne':
        return 'bg-gradient-to-b from-purple-950/80 via-indigo-950 to-black';
      case 'core':
        return 'bg-gradient-to-b from-cyan-950 via-purple-950 to-black';
      case 'night':
        return 'bg-gradient-to-b from-slate-950 via-indigo-950 to-black';
      default:
        return 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900';
    }
  };

  const renderDecoration = () => {
    switch (type) {
      case 'server_room':
        return (
          <>
            {/* Server LEDs */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 rounded-full animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    backgroundColor: Math.random() > 0.5 ? '#22c55e' : '#ef4444',
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${0.5 + Math.random() * 1}s`
                  }}
                />
              ))}
            </div>
            {/* Code rain effect */}
            <div className="absolute inset-0 opacity-10">
              <div className="font-mono text-green-500 text-xs overflow-hidden h-full whitespace-pre animate-scroll">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="opacity-50">
                    {Array.from({ length: 50 }).map(() => 
                      Math.random() > 0.5 ? '1' : '0'
                    ).join('')}
                  </div>
                ))}
              </div>
            </div>
          </>
        );
      
      case 'void':
        return (
          <>
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-purple-500/30 rounded-full animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${5 + Math.random() * 5}s`
                  }}
                />
              ))}
            </div>
            {/* Void eye */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-900 to-black border border-purple-500/30 flex items-center justify-center animate-pulse">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-violet-900 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-white animate-ping" />
                </div>
              </div>
            </div>
          </>
        );

      case 'cottage_interior':
        return (
          <>
            {/* Fireplace glow */}
            <div className="absolute bottom-0 left-1/4 w-1/2 h-32 bg-gradient-to-t from-orange-500/20 to-transparent animate-pulse" />
            {/* Window light */}
            <div className="absolute top-10 right-10 w-20 h-32 bg-gradient-to-b from-blue-400/10 to-transparent rounded-lg" />
          </>
        );

      case 'village_night':
        return (
          <>
            {/* Fire particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-orange-500/60 rounded-full animate-fireParticle"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  bottom: '20%',
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
            {/* Smoke */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-gray-500/10 to-gray-500/20" />
          </>
        );

      case 'forest':
      case 'forest_night':
        return (
          <>
            {/* Trees silhouettes */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2">
              <div className="absolute bottom-0 left-[10%] w-0 h-0 border-l-[30px] border-r-[30px] border-b-[100px] border-transparent border-b-emerald-950/80" />
              <div className="absolute bottom-0 left-[30%] w-0 h-0 border-l-[40px] border-r-[40px] border-b-[150px] border-transparent border-b-emerald-950/70" />
              <div className="absolute bottom-0 right-[20%] w-0 h-0 border-l-[35px] border-r-[35px] border-b-[120px] border-transparent border-b-emerald-950/75" />
            </div>
            {/* Fireflies */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-firefly"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${30 + Math.random() * 50}%`,
                  animationDelay: `${Math.random() * 3}s`
                }}
              />
            ))}
          </>
        );

      case 'tavern':
        return (
          <>
            {/* Warm fireplace glow */}
            <div className="absolute bottom-0 left-1/3 w-1/3 h-48 bg-gradient-to-t from-orange-500/30 to-transparent animate-pulse" />
            {/* Candle lights */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400/60 rounded-full animate-flicker"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${20 + Math.random() * 20}%`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
          </>
        );

      case 'training_ground':
        return (
          <>
            {/* Dust particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-amber-200/30 rounded-full animate-dust"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${50 + Math.random() * 40}%`,
                  animationDelay: `${Math.random() * 4}s`
                }}
              />
            ))}
            {/* Training dummies silhouette */}
            <div className="absolute bottom-20 right-[15%] w-8 h-24 bg-stone-800/50 rounded-t-full" />
            <div className="absolute bottom-20 right-[25%] w-8 h-20 bg-stone-800/40 rounded-t-full" />
          </>
        );

      case 'dungeon_entrance':
      case 'dungeon_dark':
      case 'dungeon_chamber':
        return (
          <>
            {/* Darkness overlay */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />
            {/* Mysterious particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-purple-400/40 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${4 + Math.random() * 3}s`
                }}
              />
            ))}
            {/* Ancient symbols */}
            {type === 'dungeon_chamber' && (
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="text-purple-400 text-6xl font-mono animate-pulse">◇ ◆ ◇</div>
              </div>
            )}
          </>
        );

      case 'sunrise':
        return (
          <>
            {/* Sun rays */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-orange-400/20 via-rose-400/10 to-transparent" />
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 opacity-60 blur-lg" />
          </>
        );

      case 'academy_gates':
      case 'academy_hallway':
      case 'academy_grand_hall':
        return (
          <>
            {/* Magical runes on walls */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-8 h-8 text-indigo-400/30 animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  fontSize: '1.5rem',
                  animationDelay: `${Math.random() * 3}s`
                }}
              >
                ◇
              </div>
            ))}
            {/* Floating magical particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={`p-${i}`}
                className="absolute w-1 h-1 bg-indigo-400/40 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </>
        );

      case 'academy_arena':
        return (
          <>
            {/* Arena torches */}
            <div className="absolute bottom-0 left-10 w-4 h-20 bg-gradient-to-t from-orange-500/40 to-transparent animate-pulse" />
            <div className="absolute bottom-0 right-10 w-4 h-20 bg-gradient-to-t from-orange-500/40 to-transparent animate-pulse" />
            {/* Magical barrier shimmer */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent animate-pulse" />
          </>
        );

      case 'academy_dormitory':
        return (
          <>
            {/* Shadow wisps */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-16 h-16 bg-purple-900/20 rounded-full blur-xl animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 5}s`
                }}
              />
            ))}
          </>
        );

      case 'academy_tower':
      case 'night_sky':
        return (
          <>
            {/* Stars */}
            {Array.from({ length: 80 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-px h-px bg-white rounded-full animate-twinkle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 70}%`,
                  opacity: 0.3 + Math.random() * 0.7,
                  animationDelay: `${Math.random() * 3}s`
                }}
              />
            ))}
            {/* Moon */}
            <div className="absolute top-10 right-20 w-16 h-16 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 opacity-60" />
          </>
        );

      case 'dungeon_boss':
        return (
          <>
            {/* Ominous glow */}
            <div className="absolute inset-0 bg-gradient-radial from-red-900/20 via-transparent to-transparent animate-pulse" />
            {/* Crystals */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute text-purple-400/40 animate-pulse"
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  bottom: `${Math.random() * 30}%`,
                  fontSize: '2rem',
                  animationDelay: `${Math.random() * 2}s`
                }}
              >
                ◆
              </div>
            ))}
          </>
        );

      case 'academy_burning':
        return (
          <>
            {/* Fire particles */}
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-orange-500/70 rounded-full animate-fireParticle"
                style={{
                  left: `${Math.random() * 100}%`,
                  bottom: '10%',
                  animationDelay: `${Math.random() * 3}s`
                }}
              />
            ))}
            {/* Smoke */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-gray-900/40 to-gray-800/60" />
            {/* Red glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 via-transparent to-transparent animate-pulse" />
          </>
        );

      case 'archive':
        return (
          <>
            {/* Glowing data streams */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-px bg-gradient-to-b from-cyan-500/40 to-transparent animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: 0,
                  height: `${30 + Math.random() * 40}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
            {/* Holographic effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5" />
          </>
        );

      case 'ancient_ruins':
        return (
          <>
            {/* Floating particles */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-emerald-400/40 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${4 + Math.random() * 3}s`
                }}
              />
            ))}
            {/* Ancient symbols */}
            <div className="absolute bottom-20 left-1/4 text-emerald-500/20 text-6xl font-bold animate-pulse">⬡</div>
            <div className="absolute top-32 right-1/4 text-emerald-500/15 text-4xl font-bold animate-pulse" style={{animationDelay: '1s'}}>⬢</div>
          </>
        );

      case 'dawn':
        return (
          <>
            {/* Sun rays */}
            <div className="absolute top-0 right-1/4 w-1/2 h-full bg-gradient-to-b from-orange-400/20 via-transparent to-transparent" />
            {/* Rising sun */}
            <div className="absolute bottom-1/4 right-1/3 w-24 h-24 rounded-full bg-gradient-to-t from-orange-500 to-yellow-400 opacity-40" />
          </>
        );

      case 'academy_night':
        return (
          <>
            {/* Stars */}
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-px h-px bg-white rounded-full animate-twinkle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 50}%`,
                  opacity: 0.3 + Math.random() * 0.7,
                  animationDelay: `${Math.random() * 3}s`
                }}
              />
            ))}
            {/* Tower silhouettes */}
            <div className="absolute bottom-0 left-1/4 w-8 h-32 bg-slate-950/80" />
            <div className="absolute bottom-0 left-1/3 w-6 h-24 bg-slate-950/70" />
            <div className="absolute bottom-0 right-1/4 w-10 h-40 bg-slate-950/80" />
          </>
        );

      case 'dungeon':
        return (
          <>
            {/* Dripping water effect */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-px bg-blue-400/20 animate-drip"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: 0,
                  height: '10px',
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${1 + Math.random()}s`
                }}
              />
            ))}
              {/* Stone texture */}
            <div className="absolute inset-0 opacity-10">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute bg-stone-600 rounded"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${10 + Math.random() * 20}px`,
                    height: `${5 + Math.random() * 10}px`
                  }}
                />
              ))}
            </div>
          </>
        );

      case 'shadow_realm':
      case 'shadow_throne':
        return (
          <>
            {/* Shadow particles */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-purple-500/20 rounded-full animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${4 + Math.random() * 4}s`
                  }}
                />
              ))}
            </div>
            {/* Dark wisps */}
            <div className="absolute inset-0 opacity-30">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-40 h-1 bg-gradient-to-r from-transparent via-purple-600/50 to-transparent animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                />
              ))}
            </div>
          </>
        );

      case 'core':
        return (
          <>
            {/* Code streams */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-px animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: 0,
                    height: `${20 + Math.random() * 60}%`,
                    background: `linear-gradient(to bottom, transparent, ${Math.random() > 0.5 ? '#22d3ee' : '#a855f7'}, transparent)`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
            {/* Floating code fragments */}
            <div className="absolute inset-0 overflow-hidden font-mono text-cyan-500/30 text-xs">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`
                  }}
                >
                  {['if()', 'while', 'void', 'null', '===', '{}', '[]', '=>'][Math.floor(Math.random() * 8)]}
                </div>
              ))}
            </div>
          </>
        );

      case 'dark_forest':
        return (
          <>
            {/* Dark trees silhouettes */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 opacity-60">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute bottom-0 bg-black"
                  style={{
                    left: `${i * 8}%`,
                    width: '6%',
                    height: `${40 + Math.random() * 40}%`,
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
                  }}
                />
              ))}
            </div>
            {/* Glowing eyes */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute flex gap-2 animate-pulse"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${30 + Math.random() * 40}%`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                >
                  <div className="w-1 h-1 bg-purple-400 rounded-full" />
                  <div className="w-1 h-1 bg-purple-400 rounded-full" />
                </div>
              ))}
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`fixed inset-0 ${getBackgroundClass()} transition-all duration-1000`}>
      {renderDecoration()}
      
      {/* Glitch effect */}
      {(special === 'glitch' || special === 'system_glitch') && (
        <div className="fixed inset-0 pointer-events-none animate-glitch">
          <div className="absolute inset-0 bg-red-500/10 animate-glitchColor" />
          <div className="absolute inset-0 bg-cyan-500/10 animate-glitchColor2" />
        </div>
      )}

      {/* Vignette */}
      <div className="fixed inset-0 bg-radial-gradient pointer-events-none" />

      {/* Stars for night scenes */}
      {['void', 'village_night', 'sunset', 'forest_night', 'dungeon_dark', 'dungeon_chamber', 'dungeon_boss', 'academy_night', 'ancient_ruins', 'shadow_realm', 'dark_forest', 'shadow_throne', 'core', 'night', 'camp_night'].includes(type || '') && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-px bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                opacity: 0.3 + Math.random() * 0.7
              }}
            />
          ))}
        </div>
      )}

      {/* Moons for Aethermere */}
      {['village_night', 'cottage_exterior', 'sunset', 'forest_night'].includes(type || '') && (
        <>
          <div className="absolute top-10 right-20 w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 shadow-lg shadow-gray-400/20" />
          <div className="absolute top-20 right-10 w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/20" />
        </>
      )}
    </div>
  );
};
