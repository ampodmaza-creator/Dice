import React, { useState, useEffect, useCallback } from 'react';
import { Dices as DiceIcon, RefreshCw, Hash, Divide } from 'lucide-react';
import Die from './components/Die';
import MathChallenge from './components/MathChallenge';
import { DiceValue, MathProblem } from './types';
import { generateMathProblem } from './services/gemini';

const App: React.FC = () => {
  const [numDice, setNumDice] = useState<1 | 2>(2);
  const [diceValues, setDiceValues] = useState<DiceValue[]>([6, 6]);
  const [isRolling, setIsRolling] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiProblem, setAiProblem] = useState<MathProblem | null>(null);
  const [hasRolledOnce, setHasRolledOnce] = useState(false);

  // Sound effect for rolling (optional, simulate by creating Audio object if needed, skipping for now to keep it simple/clean)

  const rollDice = useCallback(() => {
    setIsRolling(true);
    setAiProblem(null); // Reset AI problem on new roll

    // Animate rolling values before settling
    let counter = 0;
    const interval = setInterval(() => {
      setDiceValues((prev) => 
        prev.map(() => (Math.floor(Math.random() * 6) + 1) as DiceValue)
      );
      counter++;
      if (counter > 10) {
        clearInterval(interval);
        
        // Final values
        const newValues = Array.from({ length: numDice }, () => (Math.floor(Math.random() * 6) + 1) as DiceValue);
        setDiceValues(newValues);
        setIsRolling(false);
        setHasRolledOnce(true);
      }
    }, 100);
  }, [numDice]);

  // Handle dice count change
  const handleDiceCountChange = (count: 1 | 2) => {
    setNumDice(count);
    // Reset values to avoid visual glitch of extra die disappearing instantly without logic update
    setDiceValues(Array(count).fill(1)); 
    setAiProblem(null);
    setHasRolledOnce(false);
  };

  const handleGenerateProblem = async () => {
    if (diceValues.length === 0) return;
    
    setLoadingAi(true);
    setAiProblem(null);
    
    const problem = await generateMathProblem(diceValues);
    
    setAiProblem(problem);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 pb-20">
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Divide size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">קוביות למתמטיקה</h1>
          </div>
          <span className="text-sm text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full">
            רמת 3 יח"ל
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8 flex flex-col items-center">
        
        {/* Controls */}
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex gap-2 mb-12">
          <button
            onClick={() => handleDiceCountChange(1)}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2
              ${numDice === 1 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Hash className="w-4 h-4" />
            קוביה אחת
          </button>
          <button
            onClick={() => handleDiceCountChange(2)}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2
              ${numDice === 2 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <DiceIcon className="w-4 h-4" />
            שתי קוביות
          </button>
        </div>

        {/* Dice Container */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mb-12 min-h-[140px]">
          {diceValues.map((val, idx) => (
            <Die key={`die-${idx}`} value={val} isRolling={isRolling} />
          ))}
        </div>

        {/* Total Sum (Only if > 1 die) */}
        {numDice > 1 && hasRolledOnce && !isRolling && (
          <div className="mb-8 text-slate-400 font-medium text-lg bg-white px-6 py-2 rounded-full border border-slate-200 shadow-sm animate-fade-in">
            סה"כ: <span className="text-slate-800 font-bold ml-1">{diceValues.reduce((a, b) => a + b, 0)}</span>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={rollDice}
          disabled={isRolling}
          className={`
            relative group overflow-hidden rounded-full transition-all duration-200
            ${isRolling ? 'cursor-not-allowed opacity-80' : 'hover:scale-105 active:scale-95'}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 transition-all group-hover:brightness-110"></div>
          <div className="relative px-12 py-4 flex items-center gap-3">
            <RefreshCw className={`w-6 h-6 text-white ${isRolling ? 'animate-spin' : ''}`} />
            <span className="text-xl font-bold text-white">
              {isRolling ? 'מטיל...' : 'הטלה'}
            </span>
          </div>
        </button>

        {/* AI Math Challenge Section */}
        <MathChallenge 
          loading={loadingAi}
          problem={aiProblem}
          onGenerate={handleGenerateProblem}
          hasRolled={hasRolledOnce}
        />

      </main>

      {/* Footer Instructions */}
      <footer className="fixed bottom-0 w-full bg-white border-t border-slate-200 p-4 text-center text-slate-400 text-xs">
        פותח עבור מורים למתמטיקה | מבוסס על מודל Gemini לחיבור שאלות
      </footer>
    </div>
  );
};

export default App;