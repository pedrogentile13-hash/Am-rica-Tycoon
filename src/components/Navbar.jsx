import React from 'react';
import { Trophy, Bell, Zap } from 'lucide-react';
import { formatCurrency } from '../utils/formatters.js';
import { getPhaseName } from '../utils/formatters.js';

export default function Navbar({ balance, phase, onNewsClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 flex items-center px-6 gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2 min-w-[220px]">
        <Trophy className="text-gold w-6 h-6" />
        <div className="leading-tight">
          <p className="text-gold font-black text-sm tracking-wide">PREMIER LEAGUE</p>
          <p className="text-white/60 text-xs tracking-widest">AMÉRICA TYCOON</p>
        </div>
      </div>

      {/* Fase atual */}
      <div className="flex-1 flex justify-center">
        <div className="bg-gold/10 border border-gold/20 rounded-full px-4 py-1 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold text-xs font-semibold uppercase tracking-widest">
            {getPhaseName(phase)}
          </span>
        </div>
      </div>

      {/* Saldo */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase tracking-widest">Saldo</p>
          <p className={`font-black text-sm ${balance >= 0 ? 'text-neon-green' : 'text-red-400'}`}>
            {formatCurrency(balance)}
          </p>
        </div>
        <button
          onClick={onNewsClick}
          className="relative w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
        >
          <Bell className="w-4 h-4 text-slate-300" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-gold rounded-full border-2 border-slate-950" />
        </button>
      </div>
    </header>
  );
}
