import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import NewsTicker from './components/NewsTicker.jsx';
import Dashboard from './features/dashboard/Dashboard.jsx';
import LeagueView from './features/league/LeagueView.jsx';
import MatchSimulator from './features/match-engine/MatchSimulator.jsx';
import NewsPanel from './features/dashboard/NewsPanel.jsx';
import { useBillionaireState } from './hooks/useBillionaireState.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { state, actions } = useBillionaireState();

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja reiniciar a liga? Todo o progresso será perdido.')) {
      actions.resetLeague();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      {/* Navbar fixa no topo */}
      <Navbar
        balance={state.balance}
        phase={state.phase}
        onNewsClick={() => setActiveTab('news')}
      />

      {/* Sidebar fixa na lateral */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onReset={handleReset}
      />

      {/* Conteúdo principal */}
      <main className="ml-[220px] pt-16 pb-12 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Cabeçalho da página */}
          <PageHeader tab={activeTab} />

          {/* Renderização condicional das features */}
          <div className="mt-6">
            {activeTab === 'dashboard' && (
              <Dashboard state={state} actions={actions} />
            )}
            {activeTab === 'league' && (
              <LeagueView state={state} actions={actions} />
            )}
            {activeTab === 'matches' && (
              <MatchSimulator state={state} actions={actions} />
            )}
            {activeTab === 'news' && (
              <NewsPanel news={state.news} onTriggerEvent={actions.triggerRandomEvent} />
            )}
          </div>
        </div>
      </main>

      {/* Ticker de notícias no rodapé */}
      <NewsTicker news={state.news} />
    </div>
  );
}

function PageHeader({ tab }) {
  const headers = {
    dashboard: { title: 'Dashboard', subtitle: 'Visão geral do seu império esportivo' },
    league:    { title: 'Premier League América', subtitle: '50 clubes · 10 países · 1 campeão' },
    matches:   { title: 'Central de Partidas', subtitle: 'Simule rodadas e acompanhe os resultados' },
    news:      { title: 'Breaking News', subtitle: 'Eventos que abalaram a Premier League América' },
  };

  const { title, subtitle } = headers[tab] ?? headers.dashboard;

  return (
    <div className="border-b border-white/5 pb-5 mb-6">
      <h1 className="text-2xl font-black text-white">{title}</h1>
      <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>
    </div>
  );
}
