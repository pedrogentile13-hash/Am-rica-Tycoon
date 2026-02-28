import React from 'react';
import { TrendingUp, TrendingDown, Wallet, BarChart3 } from 'lucide-react';
import Card from '../../components/Card.jsx';
import StatCard from '../../components/StatCard.jsx';
import { formatCurrency } from '../../utils/formatters.js';

export default function FinancePanel({ balance, revenue, expenses, news }) {
  const profit = revenue - expenses;
  const recentFinancial = news.filter(n => n.financialImpact !== 0).slice(0, 8);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Wallet />}
          label="Saldo Total"
          value={formatCurrency(balance)}
          color={balance >= 0 ? 'green' : 'red'}
        />
        <StatCard
          icon={<TrendingUp />}
          label="Receitas"
          value={formatCurrency(revenue)}
          color="green"
        />
        <StatCard
          icon={<TrendingDown />}
          label="Despesas"
          value={formatCurrency(expenses)}
          color="red"
        />
        <StatCard
          icon={<BarChart3 />}
          label="Lucro Líquido"
          value={formatCurrency(profit)}
          color={profit >= 0 ? 'green' : 'red'}
        />
      </div>

      {/* Histórico financeiro */}
      <Card glass className="p-5">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-gold" />
          Histórico Financeiro
        </h3>
        {recentFinancial.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-6">Nenhum evento financeiro registrado.</p>
        ) : (
          <div className="space-y-2">
            {recentFinancial.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{item.title}</p>
                  <p className="text-xs text-slate-400 truncate">{item.description}</p>
                </div>
                <span className={`ml-4 text-sm font-black shrink-0 ${item.financialImpact >= 0 ? 'text-neon-green' : 'text-red-400'}`}>
                  {item.financialImpact >= 0 ? '+' : ''}{formatCurrency(item.financialImpact)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Breakdown visual */}
      {(revenue > 0 || expenses > 0) && (
        <Card glass className="p-5">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4">
            Proporção Receita / Despesa
          </h3>
          <div className="space-y-3">
            <FinanceBar label="Receitas" value={revenue} max={Math.max(revenue, expenses, 1)} color="bg-neon-green" />
            <FinanceBar label="Despesas" value={expenses} max={Math.max(revenue, expenses, 1)} color="bg-red-500" />
          </div>
        </Card>
      )}
    </div>
  );
}

function FinanceBar({ label, value, max, color }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span>
        <span className="font-semibold text-white">{formatCurrency(value)}</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
