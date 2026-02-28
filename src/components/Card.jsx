import React from 'react';

/**
 * Card reutilizável com suporte a glassmorphism
 */
export default function Card({ children, className = '', glass = false, gold = false, onClick }) {
  const base = 'rounded-2xl border transition-all duration-300';
  const glassStyle = glass
    ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/8'
    : 'bg-slate-800/80 border-slate-700/60';
  const goldStyle = gold ? 'border-gold/40 shadow-[0_0_16px_#D4AF3733]' : '';
  const clickable = onClick ? 'cursor-pointer hover:scale-[1.01] active:scale-[0.99]' : '';

  return (
    <div
      className={`${base} ${glassStyle} ${goldStyle} ${clickable} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
