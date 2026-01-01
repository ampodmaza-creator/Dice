import React, { useState } from 'react';
import { MathProblem } from '../types';
import { Loader2, Brain, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface MathChallengeProps {
  loading: boolean;
  problem: MathProblem | null;
  onGenerate: () => void;
  hasRolled: boolean;
}

const MathChallenge: React.FC<MathChallengeProps> = ({ loading, problem, onGenerate, hasRolled }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  if (!hasRolled) return null;

  return (
    <div className="mt-8 w-full max-w-md mx-auto">
      {!problem && !loading && (
        <button
          onClick={onGenerate}
          className="w-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 group"
        >
          <Brain className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span>צור תרגיל מתמטי מהתוצאה</span>
        </button>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center p-6 bg-white/50 rounded-xl border border-indigo-100">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
          <p className="text-slate-600 text-sm">הבינה המלאכותית חושבת על תרגיל...</p>
        </div>
      )}

      {problem && !loading && (
        <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden animate-fade-in">
          <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
            <h3 className="font-bold text-indigo-800 flex items-center gap-2">
              <Brain className="w-5 h-5" />
              אתגר מתמטי: {problem.topic}
            </h3>
            <button 
              onClick={onGenerate} 
              className="text-xs text-indigo-500 hover:text-indigo-700 hover:underline"
            >
              תרגיל אחר
            </button>
          </div>
          
          <div className="p-6">
            <p className="text-lg text-slate-800 font-medium mb-6 leading-relaxed">
              {problem.question}
            </p>
            
            <div className="border-t border-slate-100 pt-4">
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium focus:outline-none"
              >
                {showAnswer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                {showAnswer ? 'הסתר תשובה' : 'הצג תשובה'}
              </button>
              
              {showAnswer && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg text-green-800 flex items-start gap-2 animate-fade-in">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span className="font-bold">{problem.answer}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MathChallenge;