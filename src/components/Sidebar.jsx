import React from 'react';
import { LayoutDashboard, Trophy, Swords, Newspaper, RotateCcw } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',   label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'league',      label: 'Liga',         icon: Trophy           },
  { id: 'matches',     label: 'Partidas',     icon: Swords           },
  { id: 'news',        label: 'Notícias',     icon: Newspaper        },
];

export default function Sidebar({ activeTab, onTabChange, onReset }) {
  return (
    <aside className="fixed left-0 top-16 bottom-0 w-[220px] bg-slate-950/60 backdrop-blur-xl border-r border-white/5 flex flex-col py-6 px-3 z-40">
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold
                transition-all duration-200 text-left group
                ${active
                  ? 'bg-gold/15 text-gold border border-gold/30 shadow-[0_0_12px_#D4AF3722]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }
              `}
            >
              <Icon className={`w-4 h-4 shrink-0 transition-colors ${active ? 'text-gold' : 'text-slate-500 group-hover:text-slate-300'}`} />
              {label}
              {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />}
            </button>
          );
        })}
      </nav>

      {/* Reset */}
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all border border-transparent hover:border-red-400/20"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reiniciar Liga
      </button>
    </aside>
  );
}
