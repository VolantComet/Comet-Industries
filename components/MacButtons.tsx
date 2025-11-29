import React from 'react';

export const MacButtons: React.FC = () => {
  return (
    <div className="flex gap-2 items-center group">
      <div className="w-3 h-3 rounded-full bg-[#FF5F57] border border-[#E0443E] flex items-center justify-center">
         <div className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#4c0b0b]">x</div>
      </div>
      <div className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-[#D89E24] flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#5c3e08]">-</div>
      </div>
      <div className="w-3 h-3 rounded-full bg-[#28C840] border border-[#1AAB29] flex items-center justify-center">
         <div className="opacity-0 group-hover:opacity-100 text-[6px] font-bold text-[#0d3612] flex items-center h-full pt-[1px]">
            <svg viewBox="0 0 6 6" className="w-1.5 h-1.5 fill-current">
                <path d="M0 6L3 0L6 6H0Z" transform="rotate(45 3 3)" />
                 {/* Simplified arrow imitation */}
                 <path d="M1 3L3 5L5 1" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
         </div>
      </div>
    </div>
  );
};