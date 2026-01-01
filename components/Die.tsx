import React from 'react';
import { DiceValue } from '../types';

interface DieProps {
  value: DiceValue;
  isRolling: boolean;
}

const Die: React.FC<DieProps> = ({ value, isRolling }) => {
  
  // Positions of dots for each number (grid 3x3 concept)
  const dotPositions: Record<DiceValue, string[]> = {
    1: ['justify-center items-center'], // Center
    2: ['justify-start items-start', 'justify-end items-end'], // Top-left, Bottom-right
    3: ['justify-start items-start', 'justify-center items-center', 'justify-end items-end'],
    4: ['justify-start items-start', 'justify-end items-start', 'justify-start items-end', 'justify-end items-end'],
    5: ['justify-start items-start', 'justify-end items-start', 'justify-center items-center', 'justify-start items-end', 'justify-end items-end'],
    6: ['justify-start items-start', 'justify-end items-start', 'justify-start items-center', 'justify-end items-center', 'justify-start items-end', 'justify-end items-end']
  };

  return (
    <div className={`
      w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.15)] 
      border-2 border-slate-100 flex flex-wrap content-between p-4 sm:p-5
      transition-transform duration-500
      ${isRolling ? 'animate-shake' : 'transform hover:scale-105'}
    `}>
      {/* We render a 3x3 grid container implicitly by absolute positioning or flex logic. 
          Actually, let's use a simpler Grid approach for the dots to ensure perfect alignment.
      */}
      <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-1">
        {[...Array(9)].map((_, i) => {
           // Map 0-8 index to grid positions
           // 0 1 2
           // 3 4 5
           // 6 7 8
           
           let show = false;
           if (value === 1) show = i === 4;
           if (value === 2) show = i === 0 || i === 8;
           if (value === 3) show = i === 0 || i === 4 || i === 8;
           if (value === 4) show = i === 0 || i === 2 || i === 6 || i === 8;
           if (value === 5) show = i === 0 || i === 2 || i === 4 || i === 6 || i === 8;
           if (value === 6) show = i === 0 || i === 2 || i === 3 || i === 5 || i === 6 || i === 8;

           return (
             <div key={i} className="flex justify-center items-center">
               {show && (
                 <div className="w-3 h-3 sm:w-4 sm:h-4 bg-slate-800 rounded-full shadow-inner" />
               )}
             </div>
           );
        })}
      </div>
    </div>
  );
};

export default Die;