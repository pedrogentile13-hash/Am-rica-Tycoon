import React, { useState } from 'react';
import { Trophy, ChevronRight, Users, Star } from 'lucide-react';
import Card from '../../components/Card.jsx';
import Button from '../../components/Button.jsx';
import SectorTable from './SectorTable.jsx';
import { sortStandings, getQualifiers } from '../../utils/leagueUtils.js';

const PHASE_LABELS = {
  sectors: 'Fase de Setores',
  finalLeague: 'Liga Final',
  semifinals: 'Semifinais',
  final: 'Final',
  champion: 'Encerrada',
};

export default function LeagueView({ state, actions }) {
  const {
    phase, sectors, activeSector, sectorMatches,
    finalLeagueStandings, finalLeagueClubs,
    semifinals, finalMatch, champion,
  } = state;

  const [view, setView] = useState('sectors');

  const currentSectorData = sectorMatches[activeSector];
  const allSectorsComplete = sectorMatches.every(sd => sd.currentRound >= sd.rounds.length);
  const qualifiers = allSectorsComplete ? getQualifiers(sectors) : [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header da liga */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-gold" />
          <div>
            <h2 className="font-black text-xl text-white">Premier League América</h2>
            <p className="text-xs text-slate-400">{PHASE_LABELS[phase]} · 50 clubes · 10 países</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setView('sectors')} className={view === 'sectors' ? 'text-gold border-gold/30' : ''}>
            Setores
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setView('finalLeague')} className={view === 'finalLeague' ? 'text-gold border-gold/30' : ''}>
            Liga Final
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setView('playoffs')} className={view === 'playoffs' ? 'text-gold border-gold/30' : ''}>
            Playoffs
          </Button>
        </div>
      </div>

      {/* ─── SETORES ─────────────────────────────────────────────── */}
      {view === 'sectors' && (
        <div className="space-y-5">
          {/* Seletor de setor */}
          <div className="flex gap-2 flex-wrap">
            {sectors.map((s, i) => {
              const sd = sectorMatches[i];
              const done = sd.currentRound >= sd.rounds.length;
              return (
                <button
                  key={s.id}
                  onClick={() => actions.setActiveSector(i)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                    activeSector === i
                      ? 'bg-gold/20 text-gold border-gold/40'
                      : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {s.name}
                  {done && <span className="ml-1.5 text-xs text-neon-green">✓</span>}
                </button>
              );
            })}
          </div>

          {/* Tabela do setor ativo */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-white">{sectors[activeSector]?.name}</h3>
                <p className="text-xs text-slate-400">
                  Rodada {currentSectorData?.currentRound} / {currentSectorData?.rounds.length}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => actions.simulateSectorRound(activeSector)}
                  disabled={currentSectorData?.currentRound >= currentSectorData?.rounds.length}
                >
                  ⚽ Simular Rodada
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={actions.simulateAllSectors}
                  disabled={allSectorsComplete}
                >
                  ⚡ Simular Tudo
                </Button>
              </div>
            </div>
            <SectorTable standings={sectors[activeSector]?.standings ?? []} highlight={2} />
          </div>

          {/* Avanço para Liga Final */}
          {allSectorsComplete && phase === 'sectors' && (
            <Card gold glass className="p-5 flex items-center justify-between animate-pulse-gold">
              <div className="flex items-center gap-3">
                <Star className="text-gold w-6 h-6" />
                <div>
                  <p className="font-bold text-gold">Todos os setores concluídos!</p>
                  <p className="text-xs text-slate-400">Os 10 classificados aguardam a Liga Final</p>
                </div>
              </div>
              <Button variant="primary" onClick={actions.advanceToFinalLeague}>
                Iniciar Liga Final <ChevronRight className="w-4 h-4" />
              </Button>
            </Card>
          )}

          {/* Classificados */}
          {allSectorsComplete && (
            <Card glass className="p-5">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-gold" />
                10 Classificados para a Liga Final
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {qualifiers.map((q, i) => (
                  <div key={q.club.id} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-gold/20">
                    <span className="text-xs text-gold font-bold w-4">{i + 1}</span>
                    <span className="text-lg">{q.club.flag}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{q.club.abbr}</p>
                      <p className="text-xs text-slate-400">{q.points}pts</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ─── LIGA FINAL ────────────────────────────────────────────── */}
      {view === 'finalLeague' && (
        <div className="space-y-5">
          {phase === 'sectors' ? (
            <Card glass className="p-8 text-center">
              <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">A Liga Final começará após a conclusão dos 5 setores.</p>
            </Card>
          ) : (
            <>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white">Liga Final — Top 10</h3>
                  <p className="text-xs text-slate-400">Turno único · 9 rodadas</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={actions.simulateFinalLeagueRound}
                    disabled={phase !== 'finalLeague'}
                  >
                    ⚽ Simular Rodada
                  </Button>
                  {phase === 'finalLeague' && finalLeagueStandings.every(r => r.played >= 9) && (
                    <Button variant="primary" size="sm" onClick={actions.advanceToSemifinals}>
                      Avançar para Playoffs <ChevronRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
              <SectorTable standings={finalLeagueStandings} highlight={4} />
            </>
          )}
        </div>
      )}

      {/* ─── PLAYOFFS ──────────────────────────────────────────────── */}
      {view === 'playoffs' && (
        <div className="space-y-5">
          {phase === 'sectors' || phase === 'finalLeague' ? (
            <Card glass className="p-8 text-center">
              <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">Os playoffs começam após a Liga Final.</p>
            </Card>
          ) : (
            <>
              <h3 className="font-bold text-white">Semifinais</h3>
              {semifinals.map((sf, i) => (
                <SemifinalCard key={i} semifinal={sf} index={i} actions={actions} phase={phase} />
              ))}
              {phase === 'final' && finalMatch && (
                <FinalCard finalMatch={finalMatch} actions={actions} />
              )}
              {phase === 'champion' && champion && (
                <Card gold glass className="p-8 text-center animate-pulse-gold">
                  <Trophy className="w-16 h-16 text-gold mx-auto mb-4" />
                  <p className="text-5xl mb-3">{champion.flag}</p>
                  <p className="text-3xl font-black text-gold">{champion.name}</p>
                  <p className="text-slate-400 mt-2">Campeão da Premier League América!</p>
                </Card>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function SemifinalCard({ semifinal, index, actions, phase }) {
  const { home, away, leg1, leg2, winner } = semifinal;
  const homeAgg = (leg1?.homeGoals ?? 0) + (leg2?.awayGoals ?? 0);
  const awayAgg = (leg1?.awayGoals ?? 0) + (leg2?.homeGoals ?? 0);

  return (
    <Card glass className="p-5">
      <p className="text-xs text-gold uppercase font-bold mb-4">Semifinal {index + 1}</p>
      <div className="flex items-center gap-4">
        <ClubBadge club={home} score={homeAgg} isWinner={winner?.id === home.id} />
        <div className="flex-1 text-center">
          <p className="text-slate-400 text-xs mb-2">Agregado</p>
          <p className="text-2xl font-black text-white">{homeAgg} – {awayAgg}</p>
          {winner && <p className="text-xs text-gold mt-1">✓ {winner.name} classificado</p>}
          <div className="flex justify-center gap-2 mt-3">
            {!leg1 && phase === 'semifinals' && (
              <Button size="sm" onClick={() => actions.simulateSemifinal(index, 1)}>Jogo de Ida</Button>
            )}
            {leg1 && !leg2 && phase === 'semifinals' && (
              <Button size="sm" onClick={() => actions.simulateSemifinal(index, 2)}>Jogo de Volta</Button>
            )}
          </div>
        </div>
        <ClubBadge club={away} score={awayAgg} isWinner={winner?.id === away.id} />
      </div>
      {leg1 && (
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-400">
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <p className="font-bold text-white mb-1">Ida</p>
            {home.abbr} {leg1.homeGoals} – {leg1.awayGoals} {away.abbr}
          </div>
          {leg2 && (
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <p className="font-bold text-white mb-1">Volta</p>
              {away.abbr} {leg2.homeGoals} – {leg2.awayGoals} {home.abbr}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function FinalCard({ finalMatch, actions }) {
  const { home, away, result, winner } = finalMatch;
  return (
    <Card gold glass className="p-6 animate-pulse-gold">
      <p className="text-center text-gold font-black uppercase tracking-widest text-sm mb-6">🏆 Grande Final</p>
      <div className="flex items-center gap-4">
        <ClubBadge club={home} score={result?.homeGoals} isWinner={winner?.id === home.id} large />
        <div className="flex-1 text-center">
          {result ? (
            <>
              <p className="text-4xl font-black text-white">{result.homeGoals} – {result.awayGoals}</p>
              {winner && <p className="text-gold font-bold mt-2">🏆 {winner.name} CAMPEÃO!</p>}
            </>
          ) : (
            <Button variant="primary" size="lg" onClick={actions.simulateFinal}>
              🏆 Simular Final
            </Button>
          )}
        </div>
        <ClubBadge club={away} score={result?.awayGoals} isWinner={winner?.id === away.id} large />
      </div>
    </Card>
  );
}

function ClubBadge({ club, score, isWinner, large = false }) {
  return (
    <div className={`text-center flex-1 ${isWinner ? 'opacity-100' : 'opacity-60'}`}>
      <p className={large ? 'text-5xl' : 'text-3xl'}>{club.flag}</p>
      <p className={`font-black text-white ${large ? 'text-lg' : 'text-sm'}`}>{club.abbr}</p>
      <p className="text-xs text-slate-400">{club.name}</p>
      {score !== undefined && (
        <p className={`font-black mt-1 ${large ? 'text-3xl text-gold' : 'text-xl text-white'}`}>{score}</p>
      )}
    </div>
  );
}
