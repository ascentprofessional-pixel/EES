import React from 'react';

export const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sun circle */}
        <circle cx="24" cy="16" r="6" fill="#F59E0B" />
        
        {/* Sun rays */}
        <line x1="24" y1="6" x2="24" y2="2" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="10" x2="35" y2="7" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="16" x2="40" y2="16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="10" x2="13" y2="7" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="16" x2="8" y2="16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        
        {/* Solar panel frame */}
        <rect x="10" y="26" width="28" height="18" rx="2" fill="#166534" stroke="#0D4A23" strokeWidth="1.5" />
        
        {/* Solar panel cells grid */}
        <line x1="24" y1="26" x2="24" y2="44" stroke="#0D4A23" strokeWidth="1" />
        <line x1="10" y1="32" x2="38" y2="32" stroke="#0D4A23" strokeWidth="1" />
        <line x1="10" y1="38" x2="38" y2="38" stroke="#0D4A23" strokeWidth="1" />
        
        {/* Highlights on solar panel */}
        <rect x="12" y="28" width="10" height="3" fill="#15803D" opacity="0.5" />
        <rect x="26" y="28" width="10" height="3" fill="#15803D" opacity="0.5" />
      </svg>
      
      <div className="flex flex-col">
        <span className="font-bold text-xl leading-none" style={{ fontFamily: 'Outfit, sans-serif', color: '#166534' }}>
          Eco Energy
        </span>
        <span className="text-sm font-medium leading-none" style={{ fontFamily: 'Outfit, sans-serif', color: '#0D4A23' }}>
          System
        </span>
      </div>
    </div>
  );
};