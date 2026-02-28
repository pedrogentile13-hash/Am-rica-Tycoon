import { CLUBS } from '../data/clubs.js';

/**
 * Embaralha array (Fisher-Yates)
 */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Divide os 50 clubes em 5 setores de 10
 * Garante que Palmeiras (id:1) e River Plate (id:16) ficam em setores diferentes
 */
export function generateSectors(clubs = CLUBS) {
  // Separa os dois clubes especiais
  const palmeiras = clubs.find(c => c.id === 1);
  const river = clubs.find(c => c.id === 16);
  const rest = clubs.filter(c => c.id !== 1 && c.id !== 16);

  const shuffled = shuffle(rest);

  // Distribui nos 5 setores
  const sectors = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    name: `Setor ${String.fromCharCode(65 + i)}`, // A, B, C, D, E
    clubs: [],
    standings: [],
  }));

  // Palmeiras no Setor A, River no Setor B
  sectors[0].clubs.push(palmeiras);
  sectors[1].clubs.push(river);

  // Distribui os 48 restantes (9 por setor)
  shuffled.forEach((club, i) => {
    const sectorIndex = Math.floor(i / 9);
    if (sectorIndex < 5) {
      sectors[sectorIndex].clubs.push(club);
    }
  });

  // Inicializa standings
  sectors.forEach(s => {
    s.standings = s.clubs.map(club => createStandingRow(club));
  });

  return sectors;
}

/**
 * Cria linha de tabela para um clube
 */
export function createStandingRow(club) {
  return {
    club,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDiff: 0,
    points: 0,
  };
}

/**
 * Gera todos os confrontos de turno único para N clubes (round-robin)
 */
export function generateRoundRobin(clubs) {
  const matches = [];
  for (let i = 0; i < clubs.length; i++) {
    for (let j = i + 1; j < clubs.length; j++) {
      matches.push({ home: clubs[i], away: clubs[j], played: false, result: null });
    }
  }
  return matches;
}

/**
 * Agrupa os matches em rodadas (cada clube joga 1x por rodada)
 */
export function groupMatchesIntoRounds(clubs, matches) {
  const totalRounds = clubs.length - 1;
  const rounds = Array.from({ length: totalRounds }, () => []);
  const usedMatches = new Set();

  for (let round = 0; round < totalRounds; round++) {
    const usedClubs = new Set();
    matches.forEach((match, idx) => {
      if (usedMatches.has(idx)) return;
      if (usedClubs.has(match.home.id) || usedClubs.has(match.away.id)) return;
      rounds[round].push({ ...match, matchIndex: idx });
      usedClubs.add(match.home.id);
      usedClubs.add(match.away.id);
      usedMatches.add(idx);
    });
  }

  return rounds;
}

/**
 * Ordena standings: pontos > saldo > gols pró > nome
 */
export function sortStandings(standings) {
  return [...standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.club.name.localeCompare(b.club.name);
  });
}

/**
 * Extrai os top 2 de cada setor para a Liga Final
 */
export function getQualifiers(sectors) {
  return sectors.flatMap(s => sortStandings(s.standings).slice(0, 2));
}
