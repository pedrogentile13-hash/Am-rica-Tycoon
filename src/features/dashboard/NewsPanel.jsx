import React from 'react';
import { Newspaper, Zap } from 'lucide-react';
import Card from '../../components/Card.jsx';
import Button from '../../components/Button.jsx';
import { formatCurrency } from '../../utils/formatters.js';

const TYPE_STYLES = {
  positive: { border: 'border-neon-green/30', bg: 'bg-neon-green/5', dot: 'bg-neon-green', label: 'text-neon-green' },
  negative: { border: 'border-red-500/30',    bg: 'bg-red-500/5',    dot: 'bg-red-500',    label: 'text-red-400'   },
  neutral:  { border: 'border-slate-600/50',  bg: 'bg-white/3',      dot: 'bg-slate-500',  label: 'text-slate-400' },
};

export default function NewsPanel({ news, onTriggerEvent }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-white flex items-center gap-2">
          <Newspaper className="text-gold w-5 h-5" />
          Breaking News
        </h2>
        <Button variant="neon" size="sm" onClick={onTriggerEvent}>
          <Zap className="w-3.5 h-3.5" />
          Gerar Evento
        </Button>
      </div>

      <div className="space-y-3 max-h-[calc(100vh-240px)] overflow-y-auto pr-1 scrollbar-thin">
        {news.length === 0 && (
          <p className="text-slate-500 text-sm text-center py-12">Nenhuma notícia ainda.</p>
        )}
        {news.map(item => {
          const style = TYPE_STYLES[item.type] ?? TYPE_STYLES.neutral;
          return (
            <Card key={item.id} className={`p-4 border ${style.border} ${style.bg} animate-fade-in`}>
              <div className="flex items-start gap-3">
                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${style.dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm font-bold text-white truncate">{item.title}</p>
                    {item.financialImpact !== 0 && (
                      <span className={`text-xs font-black shrink-0 ${style.label}`}>
                        {item.financialImpact > 0 ? '+' : ''}{formatCurrency(item.financialImpact)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  <p className="text-xs text-slate-600 mt-1.5">
                    {new Date(item.timestamp).toLocaleString('pt-BR')}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
