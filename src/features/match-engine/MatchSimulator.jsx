import React, { useState } from 'react';
import { Swords, ChevronDown, ChevronUp, Play } from 'lucide-react';
import Card from '../../components/Card.jsx';
import Button from '../../components/Button.jsx';
import MatchResult from './MatchResult.jsx';
import { sortStandings } from '../../utils/leagueUtils.js';

export default function MatchSimulator({ state, actions }) {
  const { sectors, activeSector, sectorMatches, phase, finalLeagueMatches, finalLeagueStandings } = state;
  const [expandedRound, setExpandedRound] = useState(null);
  const [viewMode, setViewMode] = useState('sector'); // sector | final

  if (phase !== 'sectors' && viewMode === 'sector') {
    // Auto-switch se a fase avançou
  }

  const currentSectorData = sectorMatches[activeSector];
  const { rounds, currentRound } = currentSectorData;

  const playedRounds = rounds.map((round, i) => ({
    roundIndex: i,
    matches: round,
    played: i < currentRound,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="font-black text-xl text-white flex items-center gap-2">
          <Swords className="text-gold w-5 h-5" />
          Central de Partidas
        </h2>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'sector' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('sector')}
          >
            Setores
          </Button>
          <Button
            variant={viewMode === 'final' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('final')}
            disabled={phase === 'sectors'}
          >
            Liga Final
          </Button>
        </div>
      </div>

      {/* ─── PARTIDAS DOS SETORES ─────────────────────────────────── */}
      {viewMode === 'sector' && (
        <div className="space-y-4">
          {/* Seletor de setor */}
          <div className="flex gap-2 flex-wrap">
            {sectors.map((s, i) => (
              <button
                key={s.id}
                onClick={() => actions.setActiveSector(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  activeSector === i
                    ? 'bg-gold/20 text-gold border-gold/40'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          {/* Rodadas */}
          {playedRounds.map(({ roundIndex, matches, played }) => {
            const isExpanded = expandedRound === roundIndex;
            const hasResults = roundIndex < currentRound;

            return (
              <Card
                key={roundIndex}
                glass
                className={`overflow-hidden transition-all ${!hasResults ? 'opacity-40' : ''}`}
              >
                <button
                  onClick={() => setExpandedRound(isExpanded ? null : roundIndex)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${hasResults ? 'bg-neon-green' : 'bg-slate-600'}`} />
                    <span className="font-semibold text-white text-sm">Rodada {roundIndex + 1}</span>
                    <span className="text-xs text-slate-500">{matches.length} jogos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {roundIndex === currentRound && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => { e.stopPropagation(); actions.simulateSectorRound(activeSector); }}
                      >
                        <Play className="w-3 h-3" /> Simular
                      </Button>
                    )}
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isExpanded && hasResults && (
                  <div className="px-4 pb-4 space-y-2 border-t border-white/5 pt-3">
                    {matches.map((match, mi) => {
                      const sectorMatch = currentSectorData.matches.find(
                        m => m.home.id === match.home.id && m.away.id === match.away.id
                      );
                      return (
                        <MatchResult
                          key={mi}
                          match={sectorMatch}
                          compact
                        />
                      );
                    })}
                  </div>
                )}
              </Card>
            );
          })}

          {currentRound >= rounds.length && (
            <Card glass className="p-4 text-center">
              <p className="text-neon-green font-bold text-sm">✓ Todas as rodadas deste setor foram jogadas!</p>
            </Card>
          )}
        </div>
      )}

      {/* ─── PARTIDAS DA LIGA FINAL ───────────────────────────────── */}
      {viewMode === 'final' && (
        <div className="space-y-3">
          {finalLeagueMatches.length === 0 ? (
            <Card glass className="p-8 text-center">
              <Swords className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">A Liga Final ainda não começou.</p>
            </Card>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-slate-400">
                  {finalLeagueMatches.filter(m => m.played).length} / {finalLeagueMatches.length} jogos realizados
                </p>
                <Button
                  size="sm"
                  onClick={actions.simulateFinalLeagueRound}
                  disabled={phase !== 'finalLeague'}
                >
                  <Play className="w-3.5 h-3.5" /> Simular Rodada
                </Button>
              </div>
              <div className="space-y-2">
                {finalLeagueMatches
                  .filter(m => m.played)
                  .map((match, i) => (
                    <MatchResult key={i} match={match} compact />
                  ))
                }
              </div>
              {finalLeagueMatches.every(m => m.played) && (
                <div className="pt-4">
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-semibold">Classificação Final</p>
                  {sortStandings(finalLeagueStandings).slice(0, 4).map((row, i) => (
                    <div key={row.club.id} className={`flex items-center gap-3 p-3 mb-2 rounded-xl border ${i < 4 ? 'border-gold/20 bg-gold/5' : 'border-white/5'}`}>
                      <span className={`text-xs font-black w-5 ${i === 0 ? 'text-gold' : 'text-slate-400'}`}>{i + 1}</span>
                      <span className="text-lg">{row.club.flag}</span>
                      <span className="font-bold text-white text-sm">{row.club.name}</span>
                      <span className="ml-auto font-black text-white">{row.points}pts</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
