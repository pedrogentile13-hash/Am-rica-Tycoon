import React from 'react';
import { sortStandings } from '../../utils/leagueUtils.js';

const COLS = ['#', 'Clube', 'J', 'V', 'E', 'D', 'GP', 'GC', 'SG', 'PTS'];

export default function SectorTable({ standings, highlight = 2 }) {
  const sorted = sortStandings(standings);

  return (
    <div className="overflow-x-auto rounded-xl border border-white/8">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-white/5 border-b border-white/8">
            {COLS.map(col => (
              <th key={col} className="px-3 py-2.5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider first:pl-4">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, index) => {
            const isQualified = index < highlight;
            const isLeader = index === 0;
            return (
              <tr
                key={row.club.id}
                className={`
                  border-b border-white/5 transition-colors hover:bg-white/4
                  ${isQualified ? 'bg-gold/4' : ''}
                `}
              >
                <td className="pl-4 py-3 pr-2">
                  <div className="flex items-center gap-2">
                    {isQualified && (
                      <div className={`w-1 h-5 rounded-full ${isLeader ? 'bg-gold' : 'bg-gold/50'}`} />
                    )}
                    <span className={`text-xs font-bold ${isLeader ? 'text-gold' : isQualified ? 'text-slate-300' : 'text-slate-500'}`}>
                      {index + 1}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{row.club.flag}</span>
                    <div>
                      <p className="font-semibold text-white text-sm leading-tight">{row.club.name}</p>
                      <p className="text-xs text-slate-500">{row.club.country}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-slate-300 text-center">{row.played}</td>
                <td className="px-3 py-3 text-neon-green text-center font-semibold">{row.won}</td>
                <td className="px-3 py-3 text-slate-400 text-center">{row.drawn}</td>
                <td className="px-3 py-3 text-red-400 text-center">{row.lost}</td>
                <td className="px-3 py-3 text-slate-300 text-center">{row.goalsFor}</td>
                <td className="px-3 py-3 text-slate-300 text-center">{row.goalsAgainst}</td>
                <td className={`px-3 py-3 text-center font-semibold ${row.goalDiff > 0 ? 'text-neon-green' : row.goalDiff < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                  {row.goalDiff > 0 ? '+' : ''}{row.goalDiff}
                </td>
                <td className="px-3 py-3 text-center">
                  <span className={`font-black text-base ${isLeader ? 'text-gold' : isQualified ? 'text-white' : 'text-slate-300'}`}>
                    {row.points}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="px-4 py-2.5 bg-white/3 border-t border-white/5 flex items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gold" /> Top 2 → Liga Final</span>
      </div>
    </div>
  );
}
