import React, { useState, useEffect, useCallback } from 'react';

const WaterRipple = ({ x, y, id }) => (
  <div
    key={id}
    className="absolute pointer-events-none rounded-full border-2 border-cyan-300/60"
    style={{
      left: x - 50,
      top: y - 50,
      width: 100,
      height: 100,
      animation: 'ripple 1s ease-out forwards',
    }}
  />
);

const Bubble = ({ delay, size, left }) => (
  <div
    className="absolute rounded-full bg-gradient-to-br from-white/40 to-cyan-200/20 backdrop-blur-sm"
    style={{
      width: size,
      height: size,
      left: `${left}%`,
      bottom: -size,
      animation: `float ${8 + Math.random() * 4}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}
  />
);

const ChecklistItem = ({ text, checked, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-500 group
      ${checked 
        ? 'bg-gradient-to-r from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400/50 scale-[0.98]' 
        : 'bg-white/10 border-2 border-white/20 hover:bg-white/20 hover:border-cyan-300/50 hover:scale-[1.02]'
      }`}
  >
    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500
      ${checked 
        ? 'bg-emerald-400 text-emerald-900' 
        : 'bg-white/20 text-cyan-100 group-hover:bg-cyan-300/30'
      }`}>
      {checked ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <span className="text-lg">{icon}</span>
      )}
    </div>
    <span className={`text-left text-lg font-medium transition-all duration-300
      ${checked ? 'text-emerald-200 line-through opacity-70' : 'text-white'}`}>
      {text}
    </span>
    {checked && (
      <div className="ml-auto">
        <span className="text-2xl animate-bounce">💧</span>
      </div>
    )}
  </button>
);

const PhaseCard = ({ phase, title, subtitle, items, checkedItems, onCheck, isActive, isComplete, onActivate }) => (
  <div 
    onClick={() => !isActive && onActivate()}
    className={`relative overflow-hidden rounded-3xl transition-all duration-700 cursor-pointer
      ${isActive 
        ? 'bg-gradient-to-br from-cyan-900/80 to-teal-900/80 border-2 border-cyan-400/50 shadow-2xl shadow-cyan-500/20' 
        : isComplete
          ? 'bg-gradient-to-br from-emerald-900/60 to-teal-900/60 border-2 border-emerald-500/30'
          : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
      }`}
  >
    <div className="p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold transition-all
          ${isActive 
            ? 'bg-cyan-400 text-cyan-900' 
            : isComplete 
              ? 'bg-emerald-400 text-emerald-900'
              : 'bg-white/20 text-white/60'
          }`}>
          {isComplete ? '✓' : phase}
        </div>
        <div>
          <h3 className={`text-xl font-bold ${isActive ? 'text-cyan-100' : isComplete ? 'text-emerald-200' : 'text-white/60'}`}>
            {title}
          </h3>
          <p className={`text-sm ${isActive ? 'text-cyan-300/80' : 'text-white/40'}`}>{subtitle}</p>
        </div>
        {isComplete && (
          <div className="ml-auto text-3xl">🌊</div>
        )}
      </div>
      
      {isActive && (
        <div className="space-y-3 mt-6 animate-fadeIn">
          {items.map((item, idx) => (
            <ChecklistItem
              key={idx}
              text={item.text}
              icon={item.icon}
              checked={checkedItems.includes(idx)}
              onClick={(e) => {
                e.stopPropagation();
                onCheck(idx);
              }}
            />
          ))}
        </div>
      )}
    </div>
    
    {isActive && (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <Bubble key={i} delay={i * 0.5} size={20 + Math.random() * 30} left={Math.random() * 100} />
        ))}
      </div>
    )}
  </div>
);

export default function MorningLaunchApp() {
  const [activePhase, setActivePhase] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});
  const [ripples, setRipples] = useState([]);
  const [totalComplete, setTotalComplete] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const phases = [
    {
      title: "Biological Grounding",
      subtitle: "~5 minutes • Body first",
      items: [
        { text: "Fill your water bottle 💧", icon: "💧" },
        { text: "Neck rolls (both directions)", icon: "🔄" },
        { text: "Chest opener stretch", icon: "🙆" },
        { text: "Box breathing (3 rounds)", icon: "🌬️" },
      ]
    },
    {
      title: "Sensory Setup",
      subtitle: "~3 minutes • Environment",
      items: [
        { text: "Clear desk clutter", icon: "✨" },
        { text: "Put on focus music", icon: "🎧" },
        { text: "Adjust lighting", icon: "☀️" },
      ]
    },
    {
      title: "Strategic Planning",
      subtitle: "~5 minutes • NO EMAIL YET",
      items: [
        { text: "Open calendar (check meetings)", icon: "📅" },
        { text: "Identify your Big Three tasks", icon: "🎯" },
        { text: "Find today's 'Frog' (hardest task)", icon: "🐸" },
      ]
    },
    {
      title: "Triage Mode",
      subtitle: "~30 minutes • Process, don't do",
      items: [
        { text: "Scan inbox for CRISES ONLY", icon: "🚨" },
        { text: "Apply 2-minute rule", icon: "⏱️" },
        { text: "Schedule larger tasks", icon: "📋" },
        { text: "Close email client", icon: "📭" },
      ]
    },
    {
      title: "Launch! 🚀",
      subtitle: "Begin your first deep work block",
      items: [
        { text: "Start Task #1 (The Frog!)", icon: "🐸" },
      ]
    }
  ];

  const totalItems = phases.reduce((acc, phase) => acc + phase.items.length, 0);

  useEffect(() => {
    const total = Object.values(checkedItems).flat().length;
    setTotalComplete(total);
    if (total === totalItems && totalItems > 0) {
      setShowCelebration(true);
    }
  }, [checkedItems, totalItems]);

  const handleCheck = (phaseIdx, itemIdx) => {
    setCheckedItems(prev => {
      const phaseItems = prev[phaseIdx] || [];
      if (phaseItems.includes(itemIdx)) {
        return { ...prev, [phaseIdx]: phaseItems.filter(i => i !== itemIdx) };
      }
      return { ...prev, [phaseIdx]: [...phaseItems, itemIdx] };
    });
  };

  const isPhaseComplete = (phaseIdx) => {
    const phaseItems = checkedItems[phaseIdx] || [];
    return phaseItems.length === phases[phaseIdx].items.length;
  };

  const handleClick = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples(prev => [...prev, { x, y, id }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 1000);
  }, []);

  const progress = (totalComplete / totalItems) * 100;

  const resetDay = () => {
    setCheckedItems({});
    setActivePhase(0);
    setShowCelebration(false);
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      onClick={handleClick}
      style={{
        background: 'linear-gradient(180deg, #0c4a6e 0%, #134e5e 30%, #0f766e 70%, #115e59 100%)',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        
        * { font-family: 'Outfit', sans-serif; }
        
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        @keyframes wave {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-20px); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes celebrate {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.1) rotate(-5deg); }
          75% { transform: scale(1.1) rotate(5deg); }
        }
        
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-celebrate { animation: celebrate 0.5s ease-in-out; }
        
        .wave-bg {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 200%;
          height: 200px;
          background: linear-gradient(180deg, transparent, rgba(6, 182, 212, 0.1));
          border-radius: 50% 50% 0 0;
          animation: wave 6s ease-in-out infinite;
        }
        
        .shimmer-text {
          background: linear-gradient(90deg, #67e8f9, #5eead4, #67e8f9);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* Ambient background elements */}
      <div className="wave-bg" style={{ animationDelay: '0s' }} />
      <div className="wave-bg" style={{ animationDelay: '2s', opacity: 0.5 }} />
      <div className="wave-bg" style={{ animationDelay: '4s', opacity: 0.3 }} />
      
      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <Bubble key={i} delay={i * 0.8} size={10 + Math.random() * 40} left={Math.random() * 100} />
        ))}
      </div>

      {/* Click ripples */}
      {ripples.map(ripple => (
        <WaterRipple key={ripple.id} x={ripple.x} y={ripple.y} id={ripple.id} />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
            <span className="text-2xl">🌊</span>
            <span className="text-cyan-200 font-medium">Morning Launch Ritual</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="shimmer-text">Ready to Launch?</span>
          </h1>
          <p className="text-cyan-300/80 text-lg">
            Ground yourself before diving in
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-cyan-300 mb-2">
            <span className="font-mono">{totalComplete}/{totalItems} complete</span>
            <span className="font-mono">{Math.round(progress)}%</span>
          </div>
          <div className="h-4 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/20">
            <div 
              className="h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden"
              style={{ 
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #06b6d4, #14b8a6, #10b981)',
              }}
            >
              <div 
                className="absolute inset-0 opacity-50"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2s linear infinite',
                }}
              />
            </div>
          </div>
        </div>

        {/* Phase cards */}
        <div className="space-y-4">
          {phases.map((phase, idx) => (
            <PhaseCard
              key={idx}
              phase={idx + 1}
              title={phase.title}
              subtitle={phase.subtitle}
              items={phase.items}
              checkedItems={checkedItems[idx] || []}
              onCheck={(itemIdx) => handleCheck(idx, itemIdx)}
              isActive={activePhase === idx}
              isComplete={isPhaseComplete(idx)}
              onActivate={() => setActivePhase(idx)}
            />
          ))}
        </div>

        {/* Motivational footer */}
        <div className="mt-8 text-center">
          <p className="text-cyan-300/60 text-sm italic">
            "The routine is the vessel that protects your capacity to care."
          </p>
          {totalComplete > 0 && (
            <button
              onClick={resetDay}
              className="mt-4 px-6 py-2 rounded-full bg-white/10 border border-white/20 text-cyan-200 hover:bg-white/20 transition-all text-sm"
            >
              Reset for tomorrow
            </button>
          )}
        </div>
      </div>

      {/* Celebration overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-teal-900/90 backdrop-blur-md animate-fadeIn">
          <div className="text-center p-8">
            <div className="text-8xl mb-6 animate-celebrate">🌊</div>
            <h2 className="text-4xl font-bold text-white mb-4">You're Launched!</h2>
            <p className="text-xl text-cyan-200 mb-8">
              Grounded, prepared, and ready to serve.<br/>
              Go get that frog! 🐸
            </p>
            <button
              onClick={() => setShowCelebration(false)}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-cyan-500/30"
            >
              Begin Deep Work
            </button>
          </div>
        </div>
      )}
    </div>
  );
}