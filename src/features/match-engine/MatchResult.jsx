import React from 'react';
import Card from '../../components/Card.jsx';

const EVENT_ICONS = {
  goal: '⚽',
  yellow: '🟨',
  red: '🟥',
};

export default function MatchResult({ match, compact = false }) {
  if (!match || !match.result) return null;
  const { home, away, result } = match;
  const { homeGoals, awayGoals, events = [], homeXG, awayXG } = result;

  if (compact) {
    return (
      <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-white/5 border border-white/8 hover:bg-white/8 transition-colors">
        <div className="flex items-center gap-2 flex-1">
          <span>{home.flag}</span>
          <span className="text-sm font-semibold text-white truncate">{home.abbr}</span>
        </div>
        <div className="px-4 text-center">
          <span className="font-black text-white">{homeGoals}</span>
          <span className="text-slate-500 mx-1">–</span>
          <span className="font-black text-white">{awayGoals}</span>
        </div>
        <div className="flex items-center gap-2 flex-1 justify-end">
          <span className="text-sm font-semibold text-white truncate">{away.abbr}</span>
          <span>{away.flag}</span>
        </div>
      </div>
    );
  }

  const homeEvents = events.filter(e => e.isHome);
  const awayEvents = events.filter(e => !e.isHome);

  return (
    <Card glass className="p-5 animate-fade-in">
      {/* Placar principal */}
      <div className="flex items-center justify-around mb-5">
        <div className="text-center flex-1">
          <p className="text-4xl mb-1">{home.flag}</p>
          <p className="font-black text-white text-lg">{home.abbr}</p>
          <p className="text-xs text-slate-400 truncate">{home.name}</p>
        </div>
        <div className="text-center px-4">
          <p className={`text-5xl font-black ${homeGoals > awayGoals ? 'text-neon-green' : homeGoals === awayGoals ? 'text-gold' : 'text-white'}`}>
            {homeGoals}
          </p>
        </div>
        <div className="text-center px-1">
          <p className="text-slate-500 text-2xl">–</p>
        </div>
        <div className="text-center px-4">
          <p className={`text-5xl font-black ${awayGoals > homeGoals ? 'text-neon-green' : homeGoals === awayGoals ? 'text-gold' : 'text-white'}`}>
            {awayGoals}
          </p>
        </div>
        <div className="text-center flex-1">
          <p className="text-4xl mb-1">{away.flag}</p>
          <p className="font-black text-white text-lg">{away.abbr}</p>
          <p className="text-xs text-slate-400 truncate">{away.name}</p>
        </div>
      </div>

      {/* xG */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs text-slate-500 shrink-0">xG {homeXG?.toFixed(2)}</span>
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold/70 rounded-full"
            style={{ width: `${Math.min((homeXG / (homeXG + awayXG)) * 100, 100)}%` }}
          />
        </div>
        <span className="text-xs text-slate-500 shrink-0">{awayXG?.toFixed(2)} xG</span>
      </div>

      {/* Eventos */}
      {events.length > 0 && (
        <div className="space-y-1.5 mt-4 border-t border-white/8 pt-4">
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Eventos</p>
          {events.map((ev, i) => (
            <div key={i} className={`flex items-center gap-2 text-xs text-slate-300 ${ev.isHome ? 'flex-row' : 'flex-row-reverse'}`}>
              <span>{EVENT_ICONS[ev.type] ?? '•'}</span>
              <span className="text-slate-500">{ev.minute}'</span>
              <span className="font-semibold">{ev.club.name}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
