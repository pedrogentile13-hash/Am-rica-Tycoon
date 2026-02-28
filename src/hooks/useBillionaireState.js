import { useState, useCallback, useEffect } from 'react';
import { CLUBS, OPENING_MATCH } from '../data/clubs.js';
import { BREAKING_NEWS_EVENTS } from '../data/events.js';
import { generateSectors, generateRoundRobin, groupMatchesIntoRounds, sortStandings, getQualifiers } from '../utils/leagueUtils.js';
import { simulateMatch } from '../features/match-engine/MatchEngine.js';

const STORAGE_KEY = 'pla_tycoon_state';
const INITIAL_BALANCE = 2_000_000_000; // R$ 2 bilhões

function buildInitialState() {
  const sectors = generateSectors(CLUBS);

  return {
    // Finanças
    balance: INITIAL_BALANCE,
    revenue: 0,
    expenses: 0,
    financialHistory: [],

    // Liga
    phase: 'sectors', // sectors | finalLeague | semifinals | final | champion
    sectors,
    activeSector: 0,
    sectorMatches: sectors.map(s => {
      const matches = generateRoundRobin(s.clubs);
      return { matches, rounds: groupMatchesIntoRounds(s.clubs, matches), currentRound: 0 };
    }),

    // Liga Final (top 10)
    finalLeagueClubs: [],
    finalLeagueStandings: [],
    finalLeagueMatches: [],
    finalLeagueRounds: [],
    finalCurrentRound: 0,

    // Playoffs
    semifinals: [],
    finalMatch: null,
    champion: null,

    // Notícias
    news: [
      {
        id: 'opening',
        type: 'positive',
        title: '🏟️ Jogo de Abertura!',
        description: `Palmeiras x River Plate inauguram a Premier League América no lendário Estadio El Campin, Bogotá, Colômbia!`,
        financialImpact: 0,
        timestamp: Date.now(),
      },
    ],

    // UI
    simulatingRound: false,
    openingMatch: OPENING_MATCH,
  };
}

export function useBillionaireState() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Valida versão básica
        if (parsed.phase && parsed.sectors) return parsed;
      }
    } catch (_) { /* ignore */ }
    return buildInitialState();
  });

  // Persiste no localStorage sempre que o estado mudar
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore quota */ }
  }, [state]);

  // ─── Ações financeiras ─────────────────────────────────────────────
  const applyFinancialEvent = useCallback((event) => {
    setState(prev => {
      const newBalance = prev.balance + event.financialImpact;
      const entry = {
        id: `evt_${Date.now()}`,
        type: event.type,
        title: event.title,
        description: event.description,
        financialImpact: event.financialImpact,
        timestamp: Date.now(),
      };
      return {
        ...prev,
        balance: newBalance,
        revenue: event.financialImpact > 0 ? prev.revenue + event.financialImpact : prev.revenue,
        expenses: event.financialImpact < 0 ? prev.expenses + Math.abs(event.financialImpact) : prev.expenses,
        news: [entry, ...prev.news].slice(0, 50),
      };
    });
  }, []);

  const triggerRandomEvent = useCallback(() => {
    const event = BREAKING_NEWS_EVENTS[Math.floor(Math.random() * BREAKING_NEWS_EVENTS.length)];
    applyFinancialEvent(event);
    return event;
  }, [applyFinancialEvent]);

  // ─── Simulação de rodada por setor ────────────────────────────────
  const simulateSectorRound = useCallback((sectorIndex) => {
    setState(prev => {
      const sectorData = prev.sectorMatches[sectorIndex];
      const { rounds, currentRound } = sectorData;

      if (currentRound >= rounds.length) return prev; // todas rodadas jogadas

      const roundMatches = rounds[currentRound];
      const results = roundMatches.map(m => ({
        ...m,
        result: simulateMatch(m.home, m.away),
        played: true,
      }));

      // Atualiza standings do setor
      const newSectors = prev.sectors.map((s, si) => {
        if (si !== sectorIndex) return s;
        const newStandings = [...s.standings];
        results.forEach(({ home, away, result }) => {
          const hIdx = newStandings.findIndex(row => row.club.id === home.id);
          const aIdx = newStandings.findIndex(row => row.club.id === away.id);
          if (hIdx < 0 || aIdx < 0) return;

          const { homeGoals, awayGoals } = result;
          newStandings[hIdx] = updateStandingRow(newStandings[hIdx], homeGoals, awayGoals);
          newStandings[aIdx] = updateStandingRow(newStandings[aIdx], awayGoals, homeGoals);
        });
        return { ...s, standings: newStandings };
      });

      // Atualiza matches do setor
      const newSectorMatches = prev.sectorMatches.map((sd, si) => {
        if (si !== sectorIndex) return sd;
        const updatedMatches = sd.matches.map(m => {
          const played = results.find(r => r.home.id === m.home.id && r.away.id === m.away.id);
          return played ? { ...m, ...played } : m;
        });
        return { ...sd, matches: updatedMatches, currentRound: currentRound + 1 };
      });

      // Adiciona notícia de rodada
      const newsEntry = {
        id: `round_${Date.now()}`,
        type: 'neutral',
        title: `⚽ Setor ${newSectors[sectorIndex].name} — Rodada ${currentRound + 1}`,
        description: results.map(r => `${r.home.abbr} ${r.result.homeGoals}–${r.result.awayGoals} ${r.away.abbr}`).join(' · '),
        financialImpact: 0,
        timestamp: Date.now(),
      };

      return {
        ...prev,
        sectors: newSectors,
        sectorMatches: newSectorMatches,
        news: [newsEntry, ...prev.news].slice(0, 50),
      };
    });
  }, []);

  // ─── Simula rodada completa (todos os setores) ────────────────────
  const simulateAllSectors = useCallback(() => {
    setState(prev => {
      let newState = prev;
      for (let i = 0; i < 5; i++) {
        newState = reduceSectorRound(newState, i);
      }
      return newState;
    });
  }, []);

  // ─── Avança para Liga Final ────────────────────────────────────────
  const advanceToFinalLeague = useCallback(() => {
    setState(prev => {
      const qualifiers = getQualifiers(prev.sectors);
      const clubs = qualifiers.map(q => q.club);
      const matches = generateRoundRobin(clubs);

      return {
        ...prev,
        phase: 'finalLeague',
        finalLeagueClubs: clubs,
        finalLeagueStandings: qualifiers.map(q => ({
          club: q.club,
          played: 0, won: 0, drawn: 0, lost: 0,
          goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0,
        })),
        finalLeagueMatches: matches,
        finalCurrentRound: 0,
      };
    });
  }, []);

  // ─── Simula rodada da Liga Final ──────────────────────────────────
  const simulateFinalLeagueRound = useCallback(() => {
    setState(prev => {
      const { finalLeagueMatches, finalLeagueStandings, finalCurrentRound } = prev;
      const unplayed = finalLeagueMatches.filter(m => !m.played);
      if (!unplayed.length) return prev;

      // Pega matches da rodada atual (simplificado: todos de uma vez)
      const batchSize = Math.floor(prev.finalLeagueClubs.length / 2);
      const batch = unplayed.slice(0, batchSize);
      const results = batch.map(m => ({ ...m, result: simulateMatch(m.home, m.away), played: true }));

      const newStandings = [...finalLeagueStandings];
      results.forEach(({ home, away, result }) => {
        const hIdx = newStandings.findIndex(r => r.club.id === home.id);
        const aIdx = newStandings.findIndex(r => r.club.id === away.id);
        if (hIdx >= 0) newStandings[hIdx] = updateStandingRow(newStandings[hIdx], result.homeGoals, result.awayGoals);
        if (aIdx >= 0) newStandings[aIdx] = updateStandingRow(newStandings[aIdx], result.awayGoals, result.homeGoals);
      });

      const newMatches = finalLeagueMatches.map(m => {
        const r = results.find(res => res.home.id === m.home.id && res.away.id === m.away.id);
        return r || m;
      });

      const newsEntry = {
        id: `fl_${Date.now()}`,
        type: 'neutral',
        title: `🏆 Liga Final — Rodada ${finalCurrentRound + 1}`,
        description: results.map(r => `${r.home.abbr} ${r.result.homeGoals}–${r.result.awayGoals} ${r.away.abbr}`).join(' · '),
        financialImpact: 0,
        timestamp: Date.now(),
      };

      return {
        ...prev,
        finalLeagueMatches: newMatches,
        finalLeagueStandings: newStandings,
        finalCurrentRound: finalCurrentRound + 1,
        news: [newsEntry, ...prev.news].slice(0, 50),
      };
    });
  }, []);

  // ─── Avança para Playoffs ─────────────────────────────────────────
  const advanceToSemifinals = useCallback(() => {
    setState(prev => {
      const sorted = sortStandings(prev.finalLeagueStandings);
      const [first, second, third, fourth] = sorted;
      return {
        ...prev,
        phase: 'semifinals',
        semifinals: [
          { home: first.club, away: fourth.club, leg1: null, leg2: null, winner: null },
          { home: second.club, away: third.club, leg1: null, leg2: null, winner: null },
        ],
      };
    });
  }, []);

  // ─── Simula semifinal ─────────────────────────────────────────────
  const simulateSemifinal = useCallback((semifinalIndex, leg) => {
    setState(prev => {
      const sf = [...prev.semifinals];
      const semi = { ...sf[semifinalIndex] };
      const result = simulateMatch(semi.home, semi.away);
      if (leg === 1) semi.leg1 = result;
      else {
        semi.leg2 = result;
        semi.winner = determineSemifinalWinner(semi);
      }
      sf[semifinalIndex] = semi;

      const allDone = sf.every(s => s.winner !== null);
      return {
        ...prev,
        semifinals: sf,
        phase: allDone ? 'final' : prev.phase,
        finalMatch: allDone
          ? { home: sf[0].winner, away: sf[1].winner, result: null, winner: null }
          : prev.finalMatch,
      };
    });
  }, []);

  // ─── Simula final ─────────────────────────────────────────────────
  const simulateFinal = useCallback(() => {
    setState(prev => {
      if (!prev.finalMatch) return prev;
      const result = simulateMatch(prev.finalMatch.home, prev.finalMatch.away);
      // Em empate, penáltis decide
      let winner;
      if (result.homeGoals > result.awayGoals) winner = prev.finalMatch.home;
      else if (result.awayGoals > result.homeGoals) winner = prev.finalMatch.away;
      else winner = Math.random() < 0.5 ? prev.finalMatch.home : prev.finalMatch.away; // pênaltis

      const newsEntry = {
        id: `champion_${Date.now()}`,
        type: 'positive',
        title: `🏆 CAMPEÃO DA PREMIER LEAGUE AMÉRICA!`,
        description: `${winner.name} (${winner.flag}) é o grande campeão!`,
        financialImpact: 0,
        timestamp: Date.now(),
      };

      return {
        ...prev,
        phase: 'champion',
        champion: winner,
        finalMatch: { ...prev.finalMatch, result, winner },
        news: [newsEntry, ...prev.news].slice(0, 50),
      };
    });
  }, []);

  // ─── Reset ────────────────────────────────────────────────────────
  const resetLeague = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(buildInitialState());
  }, []);

  const setActiveSector = useCallback((index) => {
    setState(prev => ({ ...prev, activeSector: index }));
  }, []);

  return {
    state,
    actions: {
      simulateSectorRound,
      simulateAllSectors,
      advanceToFinalLeague,
      simulateFinalLeagueRound,
      advanceToSemifinals,
      simulateSemifinal,
      simulateFinal,
      triggerRandomEvent,
      applyFinancialEvent,
      resetLeague,
      setActiveSector,
    },
  };
}

// ─── Helpers internos ─────────────────────────────────────────────────
function updateStandingRow(row, goalsFor, goalsAgainst) {
  const won   = goalsFor > goalsAgainst ? 1 : 0;
  const drawn = goalsFor === goalsAgainst ? 1 : 0;
  const lost  = goalsFor < goalsAgainst ? 1 : 0;
  return {
    ...row,
    played:       row.played + 1,
    won:          row.won + won,
    drawn:        row.drawn + drawn,
    lost:         row.lost + lost,
    goalsFor:     row.goalsFor + goalsFor,
    goalsAgainst: row.goalsAgainst + goalsAgainst,
    goalDiff:     row.goalDiff + (goalsFor - goalsAgainst),
    points:       row.points + (won * 3 + drawn),
  };
}

function reduceSectorRound(state, sectorIndex) {
  const sectorData = state.sectorMatches[sectorIndex];
  const { rounds, currentRound } = sectorData;
  if (currentRound >= rounds.length) return state;

  const roundMatches = rounds[currentRound];
  const results = roundMatches.map(m => ({
    ...m,
    result: simulateMatch(m.home, m.away),
    played: true,
  }));

  const newSectors = state.sectors.map((s, si) => {
    if (si !== sectorIndex) return s;
    const newStandings = [...s.standings];
    results.forEach(({ home, away, result }) => {
      const hIdx = newStandings.findIndex(row => row.club.id === home.id);
      const aIdx = newStandings.findIndex(row => row.club.id === away.id);
      if (hIdx >= 0) newStandings[hIdx] = updateStandingRow(newStandings[hIdx], result.homeGoals, result.awayGoals);
      if (aIdx >= 0) newStandings[aIdx] = updateStandingRow(newStandings[aIdx], result.awayGoals, result.homeGoals);
    });
    return { ...s, standings: newStandings };
  });

  const newSectorMatches = state.sectorMatches.map((sd, si) => {
    if (si !== sectorIndex) return sd;
    const updatedMatches = sd.matches.map(m => {
      const played = results.find(r => r.home.id === m.home.id && r.away.id === m.away.id);
      return played ? { ...m, ...played } : m;
    });
    return { ...sd, matches: updatedMatches, currentRound: currentRound + 1 };
  });

  return { ...state, sectors: newSectors, sectorMatches: newSectorMatches };
}

function determineSemifinalWinner(semi) {
  const { home, away, leg1, leg2 } = semi;
  const homeAgg = (leg1?.homeGoals ?? 0) + (leg2?.awayGoals ?? 0);
  const awayAgg = (leg1?.awayGoals ?? 0) + (leg2?.homeGoals ?? 0);
  if (homeAgg > awayAgg) return home;
  if (awayAgg > homeAgg) return away;
  // Gol fora ou pênaltis simulado
  return Math.random() < 0.5 ? home : away;
}
