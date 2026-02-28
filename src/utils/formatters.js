/**
 * Formata valores monetários para exibição compacta (ex: R$ 320M)
 */
export function formatCurrency(value, currency = 'R$') {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (abs >= 1_000_000_000) {
    return `${sign}${currency} ${(abs / 1_000_000_000).toFixed(2)}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${currency} ${(abs / 1_000_000).toFixed(0)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}${currency} ${(abs / 1_000).toFixed(0)}K`;
  }
  return `${sign}${currency} ${abs.toFixed(0)}`;
}

/**
 * Formata número com separador de milhar
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(value);
}

/**
 * Retorna classe CSS de cor baseada no impacto financeiro
 */
export function getImpactColor(value) {
  if (value > 0) return 'text-neon-green';
  if (value < 0) return 'text-red-400';
  return 'text-slate-400';
}

/**
 * Formata variação percentual
 */
export function formatPercent(value) {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Retorna label de fase
 */
export function getPhaseName(phase) {
  const phases = {
    sectors: 'Fase de Setores',
    finalLeague: 'Liga Final',
    semifinals: 'Semifinais',
    final: 'Grande Final',
    champion: 'Campeão',
  };
  return phases[phase] ?? phase;
}

/**
 * Calcula pontuação de overall de forma ponderada
 */
export function calcOverall(attack, midfield, defense) {
  return Math.round(attack * 0.35 + midfield * 0.35 + defense * 0.30);
}
