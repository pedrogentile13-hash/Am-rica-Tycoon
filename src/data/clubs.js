// Premier League América — 50 clubes de 10 países sul-americanos
// Distribuição: BR(15) AR(10) CO(5) EC(4) CH(3) UR(3) PY(3) PE(3) BO(2) VE(2)

export const CLUBS = [
  // ─── BRASIL (15) ───────────────────────────────────────────────────
  { id: 1,  name: 'Palmeiras',            country: 'Brasil',    flag: '🇧🇷', abbr: 'PAL', attack: 88, midfield: 86, defense: 84, overall: 87, value: 320, color: '#006437' },
  { id: 2,  name: 'Flamengo',             country: 'Brasil',    flag: '🇧🇷', abbr: 'FLA', attack: 90, midfield: 85, defense: 80, overall: 86, value: 350, color: '#CC0000' },
  { id: 3,  name: 'São Paulo FC',          country: 'Brasil',    flag: '🇧🇷', abbr: 'SPF', attack: 80, midfield: 83, defense: 82, overall: 82, value: 210, color: '#FF0000' },
  { id: 4,  name: 'Corinthians',          country: 'Brasil',    flag: '🇧🇷', abbr: 'COR', attack: 79, midfield: 80, defense: 81, overall: 80, value: 190, color: '#000000' },
  { id: 5,  name: 'Santos',               country: 'Brasil',    flag: '🇧🇷', abbr: 'SAN', attack: 77, midfield: 79, defense: 76, overall: 78, value: 160, color: '#FFFFFF' },
  { id: 6,  name: 'Grêmio',               country: 'Brasil',    flag: '🇧🇷', abbr: 'GRE', attack: 82, midfield: 81, defense: 83, overall: 82, value: 200, color: '#1E90FF' },
  { id: 7,  name: 'Internacional',         country: 'Brasil',    flag: '🇧🇷', abbr: 'INT', attack: 81, midfield: 80, defense: 82, overall: 81, value: 195, color: '#CC0000' },
  { id: 8,  name: 'Athletico Paranaense', country: 'Brasil',    flag: '🇧🇷', abbr: 'ATH', attack: 79, midfield: 78, defense: 80, overall: 79, value: 170, color: '#CC0000' },
  { id: 9,  name: 'Atlético Mineiro',     country: 'Brasil',    flag: '🇧🇷', abbr: 'GAL', attack: 85, midfield: 83, defense: 81, overall: 84, value: 240, color: '#000000' },
  { id: 10, name: 'Cruzeiro',             country: 'Brasil',    flag: '🇧🇷', abbr: 'CRU', attack: 78, midfield: 79, defense: 78, overall: 78, value: 155, color: '#003DA5' },
  { id: 11, name: 'Botafogo',             country: 'Brasil',    flag: '🇧🇷', abbr: 'BOT', attack: 80, midfield: 78, defense: 79, overall: 79, value: 175, color: '#000000' },
  { id: 12, name: 'Vasco da Gama',        country: 'Brasil',    flag: '🇧🇷', abbr: 'VAS', attack: 76, midfield: 75, defense: 76, overall: 76, value: 140, color: '#000000' },
  { id: 13, name: 'Fluminense',           country: 'Brasil',    flag: '🇧🇷', abbr: 'FLU', attack: 78, midfield: 80, defense: 78, overall: 79, value: 168, color: '#8B0000' },
  { id: 14, name: 'Bahia',                country: 'Brasil',    flag: '🇧🇷', abbr: 'BAH', attack: 74, midfield: 73, defense: 74, overall: 74, value: 120, color: '#003DA5' },
  { id: 15, name: 'Sport Recife',         country: 'Brasil',    flag: '🇧🇷', abbr: 'SPR', attack: 71, midfield: 70, defense: 72, overall: 71, value: 95,  color: '#CC0000' },

  // ─── ARGENTINA (10) ────────────────────────────────────────────────
  { id: 16, name: 'River Plate',          country: 'Argentina', flag: '🇦🇷', abbr: 'RIV', attack: 91, midfield: 88, defense: 85, overall: 89, value: 380, color: '#CC0000' },
  { id: 17, name: 'Boca Juniors',         country: 'Argentina', flag: '🇦🇷', abbr: 'BOC', attack: 87, midfield: 86, defense: 86, overall: 87, value: 330, color: '#003DA5' },
  { id: 18, name: 'Racing Club',          country: 'Argentina', flag: '🇦🇷', abbr: 'RAC', attack: 82, midfield: 80, defense: 81, overall: 81, value: 200, color: '#6CB4E4' },
  { id: 19, name: 'Independiente',        country: 'Argentina', flag: '🇦🇷', abbr: 'IND', attack: 79, midfield: 78, defense: 79, overall: 79, value: 165, color: '#CC0000' },
  { id: 20, name: 'San Lorenzo',          country: 'Argentina', flag: '🇦🇷', abbr: 'SAN', attack: 78, midfield: 79, defense: 78, overall: 78, value: 155, color: '#003DA5' },
  { id: 21, name: 'Huracán',              country: 'Argentina', flag: '🇦🇷', abbr: 'HUR', attack: 74, midfield: 73, defense: 74, overall: 74, value: 115, color: '#CC0000' },
  { id: 22, name: 'Estudiantes LP',       country: 'Argentina', flag: '🇦🇷', abbr: 'EST', attack: 77, midfield: 76, defense: 77, overall: 77, value: 140, color: '#CC0000' },
  { id: 23, name: 'Vélez Sársfield',      country: 'Argentina', flag: '🇦🇷', abbr: 'VEL', attack: 79, midfield: 78, defense: 78, overall: 78, value: 160, color: '#003DA5' },
  { id: 24, name: "Newell's Old Boys",    country: 'Argentina', flag: '🇦🇷', abbr: 'NOB', attack: 75, midfield: 74, defense: 75, overall: 75, value: 125, color: '#CC0000' },
  { id: 25, name: 'Rosario Central',      country: 'Argentina', flag: '🇦🇷', abbr: 'ROC', attack: 76, midfield: 75, defense: 75, overall: 75, value: 130, color: '#003DA5' },

  // ─── COLÔMBIA (5) ──────────────────────────────────────────────────
  { id: 26, name: 'Atlético Nacional',    country: 'Colômbia',  flag: '🇨🇴', abbr: 'NAL', attack: 82, midfield: 80, defense: 80, overall: 81, value: 195, color: '#006437' },
  { id: 27, name: 'Millonarios',          country: 'Colômbia',  flag: '🇨🇴', abbr: 'MIL', attack: 78, midfield: 77, defense: 77, overall: 77, value: 145, color: '#003DA5' },
  { id: 28, name: 'Independiente Santa Fe',country: 'Colômbia', flag: '🇨🇴', abbr: 'SFE', attack: 76, midfield: 75, defense: 75, overall: 75, value: 128, color: '#CC0000' },
  { id: 29, name: 'Deportivo Cali',       country: 'Colômbia',  flag: '🇨🇴', abbr: 'CAL', attack: 74, midfield: 73, defense: 73, overall: 73, value: 110, color: '#006437' },
  { id: 30, name: 'Junior de Barranquilla',country: 'Colômbia', flag: '🇨🇴', abbr: 'JUN', attack: 75, midfield: 74, defense: 73, overall: 74, value: 118, color: '#CC0000' },

  // ─── EQUADOR (4) ───────────────────────────────────────────────────
  { id: 31, name: 'Barcelona SC',         country: 'Equador',   flag: '🇪🇨', abbr: 'BAR', attack: 78, midfield: 76, defense: 76, overall: 77, value: 148, color: '#FFD700' },
  { id: 32, name: 'Emelec',               country: 'Equador',   flag: '🇪🇨', abbr: 'EME', attack: 75, midfield: 74, defense: 74, overall: 74, value: 118, color: '#003DA5' },
  { id: 33, name: 'LDU Quito',            country: 'Equador',   flag: '🇪🇨', abbr: 'LDU', attack: 76, midfield: 75, defense: 76, overall: 76, value: 132, color: '#FFFFFF' },
  { id: 34, name: 'Aucas',                country: 'Equador',   flag: '🇪🇨', abbr: 'AUC', attack: 70, midfield: 69, defense: 70, overall: 70, value: 88,  color: '#FFD700' },

  // ─── CHILE (3) ─────────────────────────────────────────────────────
  { id: 35, name: 'Colo-Colo',            country: 'Chile',     flag: '🇨🇱', abbr: 'COL', attack: 80, midfield: 78, defense: 79, overall: 79, value: 172, color: '#FFFFFF' },
  { id: 36, name: 'Universidad de Chile', country: 'Chile',     flag: '🇨🇱', abbr: 'UCH', attack: 77, midfield: 76, defense: 76, overall: 76, value: 138, color: '#003DA5' },
  { id: 37, name: 'Universidad Católica', country: 'Chile',     flag: '🇨🇱', abbr: 'CAT', attack: 76, midfield: 75, defense: 76, overall: 76, value: 132, color: '#003DA5' },

  // ─── URUGUAI (3) ───────────────────────────────────────────────────
  { id: 38, name: 'Peñarol',              country: 'Uruguai',   flag: '🇺🇾', abbr: 'PEÑ', attack: 79, midfield: 78, defense: 78, overall: 78, value: 162, color: '#FFD700' },
  { id: 39, name: 'Nacional',             country: 'Uruguai',   flag: '🇺🇾', abbr: 'NAC', attack: 77, midfield: 76, defense: 77, overall: 77, value: 142, color: '#FFFFFF' },
  { id: 40, name: 'Defensor Sporting',    country: 'Uruguai',   flag: '🇺🇾', abbr: 'DEF', attack: 72, midfield: 71, defense: 73, overall: 72, value: 100, color: '#8B0000' },

  // ─── PARAGUAI (3) ──────────────────────────────────────────────────
  { id: 41, name: 'Olimpia',              country: 'Paraguai',  flag: '🇵🇾', abbr: 'OLI', attack: 76, midfield: 75, defense: 76, overall: 76, value: 132, color: '#000000' },
  { id: 42, name: 'Cerro Porteño',        country: 'Paraguai',  flag: '🇵🇾', abbr: 'CER', attack: 74, midfield: 73, defense: 74, overall: 74, value: 115, color: '#003DA5' },
  { id: 43, name: 'Guaraní',              country: 'Paraguai',  flag: '🇵🇾', abbr: 'GUA', attack: 71, midfield: 70, defense: 71, overall: 71, value: 92,  color: '#FFD700' },

  // ─── PERU (3) ──────────────────────────────────────────────────────
  { id: 44, name: 'Alianza Lima',         country: 'Peru',      flag: '🇵🇪', abbr: 'ALI', attack: 75, midfield: 74, defense: 74, overall: 74, value: 120, color: '#003DA5' },
  { id: 45, name: 'Universitario',        country: 'Peru',      flag: '🇵🇪', abbr: 'UNI', attack: 73, midfield: 72, defense: 73, overall: 73, value: 108, color: '#CC0000' },
  { id: 46, name: 'Sporting Cristal',     country: 'Peru',      flag: '🇵🇪', abbr: 'SPC', attack: 72, midfield: 71, defense: 72, overall: 72, value: 98,  color: '#6CB4E4' },

  // ─── BOLÍVIA (2) ───────────────────────────────────────────────────
  { id: 47, name: 'Club Bolívar',         country: 'Bolívia',   flag: '🇧🇴', abbr: 'BOL', attack: 71, midfield: 70, defense: 71, overall: 71, value: 90,  color: '#003DA5' },
  { id: 48, name: 'The Strongest',        country: 'Bolívia',   flag: '🇧🇴', abbr: 'STR', attack: 69, midfield: 68, defense: 70, overall: 69, value: 78,  color: '#FFD700' },

  // ─── VENEZUELA (2) ─────────────────────────────────────────────────
  { id: 49, name: 'Caracas FC',           country: 'Venezuela', flag: '🇻🇪', abbr: 'CAR', attack: 70, midfield: 69, defense: 70, overall: 70, value: 85,  color: '#CC0000' },
  { id: 50, name: 'Deportivo Táchira',    country: 'Venezuela', flag: '🇻🇪', abbr: 'TAC', attack: 68, midfield: 67, defense: 68, overall: 68, value: 72,  color: '#006437' },
];

export const COUNTRIES = [
  { name: 'Brasil',    flag: '🇧🇷', slots: 15 },
  { name: 'Argentina', flag: '🇦🇷', slots: 10 },
  { name: 'Colômbia',  flag: '🇨🇴', slots: 5  },
  { name: 'Equador',   flag: '🇪🇨', slots: 4  },
  { name: 'Chile',     flag: '🇨🇱', slots: 3  },
  { name: 'Uruguai',   flag: '🇺🇾', slots: 3  },
  { name: 'Paraguai',  flag: '🇵🇾', slots: 3  },
  { name: 'Peru',      flag: '🇵🇪', slots: 3  },
  { name: 'Bolívia',   flag: '🇧🇴', slots: 2  },
  { name: 'Venezuela', flag: '🇻🇪', slots: 2  },
];

// Jogo de abertura — Palmeiras × River Plate no melhor estádio da Colômbia
export const OPENING_MATCH = {
  home: 1,  // Palmeiras
  away: 16, // River Plate
  stadium: 'Estadio El Campin',
  city: 'Bogotá, Colômbia',
  date: '2025-03-15',
};
