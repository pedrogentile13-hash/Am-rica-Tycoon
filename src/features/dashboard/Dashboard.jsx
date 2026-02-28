import React, { useState } from 'react';
import { LayoutDashboard, DollarSign, Newspaper, MapPin, Calendar, Trophy } from 'lucide-react';
import Card from '../../components/Card.jsx';
import StatCard from '../../components/StatCard.jsx';
import Button from '../../components/Button.jsx';
import FinancePanel from './FinancePanel.jsx';
import NewsPanel from './NewsPanel.jsx';
import { formatCurrency, getPhaseName } from '../../utils/formatters.js';
import { OPENING_MATCH } from '../../data/clubs.js';
import { CLUBS } from '../../data/clubs.js';

const TABS = [
  { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
  { id: 'finance',  label: 'Finanças',    icon: DollarSign      },
  { id: 'news',     label: 'Notícias',    icon: Newspaper       },
];

export default function Dashboard({ state, actions }) {
  const [tab, setTab] = useState('overview');
  const { balance, revenue, expenses, news, phase, sectors, champion } = state;

  const homeClub = CLUBS.find(c => c.id === OPENING_MATCH.home);
  const awayClub = CLUBS.find(c => c.id === OPENING_MATCH.away);

  return (
    <div className="space-y-6">
      {/* Tabs internas */}
      <div className="flex gap-2 border-b border-white/10 pb-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-t-lg transition-all ${
              tab === id
                ? 'text-gold border-b-2 border-gold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Visão Geral */}
      {tab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          {/* KPIs principais */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard icon="💰" label="Saldo" value={formatCurrency(balance)} color={balance >= 0 ? 'green' : 'red'} />
            <StatCard icon="🏟️" label="Fase Atual" value={getPhaseName(phase)} color="gold" />
            <StatCard icon="🌎" label="Países" value="10 nações" subValue="50 clubes na liga" color="blue" />
          </div>

          {/* Campeão banner */}
          {champion && (
            <Card gold glass className="p-6 flex items-center gap-4 animate-pulse-gold">
              <Trophy className="w-12 h-12 text-gold" />
              <div>
                <p className="text-xs text-gold/70 uppercase tracking-widest font-bold">Campeão da Premier League América</p>
                <p className="text-3xl font-black text-gold">{champion.flag} {champion.name}</p>
                <p className="text-sm text-slate-400">{champion.country}</p>
              </div>
            </Card>
          )}

          {/* Jogo de abertura */}
          <Card glass className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-4 h-4 text-gold" />
              <h3 className="text-sm font-bold text-gold uppercase tracking-widest">Jogo de Abertura</h3>
            </div>
            <div className="flex items-center justify-around py-4">
              <div className="text-center">
                <p className="text-4xl mb-2">{homeClub?.flag}</p>
                <p className="font-black text-white text-lg">{homeClub?.abbr}</p>
                <p className="text-xs text-slate-400">{homeClub?.name}</p>
              </div>
              <div className="text-center px-6">
                <p className="text-2xl font-black text-gold">VS</p>
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-slate-400 flex items-center gap-1 justify-center">
                    <MapPin className="w-3 h-3" /> {OPENING_MATCH.stadium}
                  </p>
                  <p className="text-xs text-slate-500">{OPENING_MATCH.city}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 justify-center">
                    <Calendar className="w-3 h-3" /> {OPENING_MATCH.date}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-4xl mb-2">{awayClub?.flag}</p>
                <p className="font-black text-white text-lg">{awayClub?.abbr}</p>
                <p className="text-xs text-slate-400">{awayClub?.name}</p>
              </div>
            </div>
          </Card>

          {/* Resumo de setores */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {sectors.map((sector, i) => {
              const sorted = [...sector.standings].sort((a, b) => b.points - a.points);
              const leader = sorted[0];
              return (
                <Card key={sector.id} glass className="p-4">
                  <p className="text-xs font-bold text-gold uppercase tracking-widest mb-3">{sector.name}</p>
                  {sorted.slice(0, 3).map((row, ri) => (
                    <div key={row.club.id} className="flex items-center gap-2 mb-1.5">
                      <span className={`text-xs w-4 font-bold ${ri === 0 ? 'text-gold' : ri === 1 ? 'text-slate-300' : 'text-slate-500'}`}>
                        {ri + 1}
                      </span>
                      <span className="text-sm">{row.club.flag}</span>
                      <span className="text-xs text-slate-300 truncate flex-1">{row.club.abbr}</span>
                      <span className="text-xs font-bold text-white">{row.points}pts</span>
                    </div>
                  ))}
                </Card>
              );
            })}
          </div>

          {/* Últimas notícias rápidas */}
          <Card glass className="p-5">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-gold" />
              Últimas Notícias
            </h3>
            <div className="space-y-2">
              {news.slice(0, 4).map(n => (
                <div key={n.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/3 transition-colors">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === 'positive' ? 'bg-neon-green' : n.type === 'negative' ? 'bg-red-400' : 'bg-slate-500'}`} />
                  <div>
                    <p className="text-sm font-semibold text-white">{n.title}</p>
                    <p className="text-xs text-slate-400">{n.description}</p>
                  </div>
                  {n.financialImpact !== 0 && (
                    <span className={`ml-auto text-xs font-bold shrink-0 ${n.financialImpact > 0 ? 'text-neon-green' : 'text-red-400'}`}>
                      {n.financialImpact > 0 ? '+' : ''}{formatCurrency(n.financialImpact)}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {news.length === 0 && <p className="text-slate-500 text-sm text-center py-4">Sem notícias ainda.</p>}
          </Card>
        </div>
      )}

      {tab === 'finance' && (
        <FinancePanel balance={balance} revenue={revenue} expenses={expenses} news={news} />
      )}

      {tab === 'news' && (
        <NewsPanel news={news} onTriggerEvent={actions.triggerRandomEvent} />
      )}
    </div>
  );
}
