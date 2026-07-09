import React from 'react';

export const Logo = ({ className = "", textColor = "#1E40AF" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sun with rays */}
        <circle cx="38" cy="14" r="8" fill="#FDB022" opacity="0.9" />
        <circle cx="38" cy="14" r="5" fill="#FBBF24" />
        
        {/* Sun rays */}
        <line x1="38" y1="4" x2="38" y2="1" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="46" y1="9" x2="49" y2="6" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1="14" x2="53" y2="14" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="46" y1="19" x2="49" y2="22" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="30" y1="9" x2="27" y2="6" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="26" y1="14" x2="23" y2="14" stroke="#FDB022" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Solar panel - main rectangle */}
        <rect x="8" y="24" width="32" height="28" rx="2" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="2" />
        
        {/* Solar panel grid */}
        <line x1="24" y1="24" x2="24" y2="52" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="8" y1="34" x2="40" y2="34" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="8" y1="43" x2="40" y2="43" stroke="#1E3A8A" strokeWidth="1.5" />
        
        {/* Solar cells highlights */}
        <rect x="10" y="26" width="12" height="6" fill="#3B82F6" opacity="0.6" rx="1" />
        <rect x="26" y="26" width="12" height="6" fill="#3B82F6" opacity="0.6" rx="1" />
        <rect x="10" y="36" width="12" height="5" fill="#60A5FA" opacity="0.4" rx="1" />
        <rect x="26" y="36" width="12" height="5" fill="#60A5FA" opacity="0.4" rx="1" />
        
        {/* Energy efficiency scale */}
        <g transform="translate(38, 28)">
          {/* A - Green */}
          <rect x="0" y="0" width="14" height="3.5" fill="#10B981" rx="0.5" />
          <text x="2" y="2.5" fontSize="2.5" fill="white" fontWeight="bold">A</text>
          
          {/* B - Light Green */}
          <rect x="0" y="4" width="14" height="3.5" fill="#84CC16" rx="0.5" />
          <text x="2" y="6.5" fontSize="2.5" fill="white" fontWeight="bold">B</text>
          
          {/* C - Yellow-Green */}
          <rect x="0" y="8" width="14" height="3.5" fill="#EAB308" rx="0.5" />
          <text x="2" y="10.5" fontSize="2.5" fill="white" fontWeight="bold">C</text>
          
          {/* D - Yellow */}
          <rect x="0" y="12" width="14" height="3.5" fill="#F59E0B" rx="0.5" />
          <text x="2" y="14.5" fontSize="2.5" fill="white" fontWeight="bold">D</text>
          
          {/* E - Orange */}
          <rect x="0" y="16" width="14" height="3.5" fill="#F97316" rx="0.5" />
          <text x="2" y="18.5" fontSize="2.5" fill="white" fontWeight="bold">E</text>
          
          {/* F - Red */}
          <rect x="0" y="20" width="14" height="3.5" fill="#EF4444" rx="0.5" />
          <text x="2" y="22.5" fontSize="2.5" fill="white" fontWeight="bold">F</text>
        </g>
      </svg>
      
      <div className="flex flex-col">
        <span className="font-bold text-xl leading-none tracking-tight" style={{ fontFamily: 'Outfit, sans-serif', color: textColor }}>
          ECO
        </span>
        <span className="font-bold text-xl leading-none tracking-tight" style={{ fontFamily: 'Outfit, sans-serif', color: textColor }}>
          ENERGY
        </span>
        <span className="font-bold text-xl leading-none tracking-tight" style={{ fontFamily: 'Outfit, sans-serif', color: textColor }}>
          SYSTEM
        </span>
      </div>
    </div>
  );
};