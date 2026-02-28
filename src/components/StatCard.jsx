import React from 'react';
import Card from './Card.jsx';

/**
 * Card de estatística com ícone, valor e variação
 */
export default function StatCard({ icon, label, value, subValue, trend, color = 'gold', className = '' }) {
  const colorMap = {
    gold: 'text-gold',
    green: 'text-neon-green',
    red: 'text-red-400',
    blue: 'text-blue-400',
    slate: 'text-slate-300',
  };

  const trendColor = trend > 0 ? 'text-neon-green' : trend < 0 ? 'text-red-400' : 'text-slate-500';

  return (
    <Card glass className={`p-5 animate-fade-in ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">{label}</p>
          <p className={`text-2xl font-black ${colorMap[color]}`}>{value}</p>
          {subValue && <p className="text-xs text-slate-500 mt-1">{subValue}</p>}
        </div>
        {icon && (
          <div className={`text-3xl ml-3 ${colorMap[color]} opacity-80`}>
            {icon}
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`mt-2 text-xs font-semibold ${trendColor}`}>
          {trend > 0 ? '▲' : trend < 0 ? '▼' : '●'} {Math.abs(trend).toFixed(1)}%
        </div>
      )}
    </Card>
  );
}
