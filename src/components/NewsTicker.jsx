import React from 'react';
import { Radio } from 'lucide-react';

export default function NewsTicker({ news }) {
  const latest = news.slice(0, 5);
  const tickerText = latest.map(n => `● ${n.title}: ${n.description}`).join('   ');

  return (
    <div className="fixed bottom-0 left-0 right-0 h-9 bg-slate-950/90 backdrop-blur border-t border-gold/20 flex items-center overflow-hidden z-50">
      <div className="flex items-center gap-2 px-4 shrink-0 border-r border-gold/20 h-full bg-gold/10">
        <Radio className="w-3.5 h-3.5 text-gold animate-pulse" />
        <span className="text-gold text-xs font-black tracking-widest">AO VIVO</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <p className="text-slate-300 text-xs whitespace-nowrap animate-news-ticker pl-4">
          {tickerText}
        </p>
      </div>
    </div>
  );
}
