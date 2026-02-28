/**
 * Motor de simulação de partidas — Premier League América
 *
 * Leva em conta: overall, ataque vs defesa, fator casa e aleatoriedade
 */

const HOME_ADVANTAGE = 0.08; // 8% de bônus para o mandante
const VARIANCE = 0.25;       // variação aleatória máxima

/**
 * Simula uma partida entre dois clubes.
 * @returns {{ homeGoals: number, awayGoals: number, events: MatchEvent[] }}
 */
export function simulateMatch(home, away) {
  const homeStrength = calcStrength(home, true);
  const awayStrength = calcStrength(away, false);
  const total = homeStrength + awayStrength;

  // Probabilidade de gol esperado (xG)
  const homeXG = (homeStrength / total) * randomBetween(1.5, 4.0);
  const awayXG = (awayStrength / total) * randomBetween(1.2, 3.5);

  const homeGoals = poissonRandom(homeXG);
  const awayGoals = poissonRandom(awayXG);

  const events = generateMatchEvents(home, away, homeGoals, awayGoals);

  return { homeGoals, awayGoals, events, homeXG: +homeXG.toFixed(2), awayXG: +awayXG.toFixed(2) };
}

/**
 * Calcula força de um clube com fator casa e variância
 */
function calcStrength(club, isHome) {
  const base = club.overall ?? ((club.attack + club.midfield + club.defense) / 3);
  const homeBonus = isHome ? 1 + HOME_ADVANTAGE : 1;
  const variance = 1 + (Math.random() * VARIANCE * 2 - VARIANCE);
  return base * homeBonus * variance;
}

/**
 * Distribuição de Poisson para gols (média esperada = lambda)
 */
function poissonRandom(lambda) {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L);
  return k - 1;
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Gera eventos narrativos da partida (gols, cartões)
 */
function generateMatchEvents(home, away, homeGoals, awayGoals) {
  const events = [];
  const minutes = generateMinutes(homeGoals + awayGoals + Math.floor(Math.random() * 3));

  let hGoals = 0;
  let aGoals = 0;

  const goalMinutes = minutes.slice(0, homeGoals + awayGoals).sort((a, b) => a - b);
  let goalIndex = 0;

  // Distribui gols entre home e away
  const goalOwners = [
    ...Array(homeGoals).fill('home'),
    ...Array(awayGoals).fill('away'),
  ].sort(() => Math.random() - 0.5);

  goalMinutes.forEach((min, i) => {
    const isHome = goalOwners[i] === 'home';
    events.push({
      type: 'goal',
      minute: min,
      club: isHome ? home : away,
      isHome,
    });
  });

  // Cartões aleatórios
  const yellowCards = Math.floor(Math.random() * 4);
  for (let i = 0; i < yellowCards; i++) {
    events.push({
      type: 'yellow',
      minute: Math.floor(Math.random() * 90) + 1,
      club: Math.random() < 0.5 ? home : away,
    });
  }

  return events.sort((a, b) => a.minute - b.minute);
}

function generateMinutes(count) {
  const mins = new Set();
  while (mins.size < count) {
    mins.add(Math.floor(Math.random() * 90) + 1);
  }
  return [...mins];
}

/**
 * Determina o vencedor dado um resultado
 */
export function getMatchWinner(home, away, result) {
  if (result.homeGoals > result.awayGoals) return home;
  if (result.awayGoals > result.homeGoals) return away;
  return null; // empate
}
