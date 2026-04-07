import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import AlgorithmDetail from './pages/AlgorithmDetail';
import ComparisonPage from './pages/ComparisonPage';

function App() {
  const [currentView, setCurrentView] = useState('landing');

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-cyan-500/30 font-sans">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none"></div>

      {currentView === 'landing' && (
        <LandingPage onSelect={navigateTo} />
      )}

      {currentView === 'compare' && (
        <ComparisonPage onBack={() => navigateTo('landing')} />
      )}

      {currentView !== 'landing' && currentView !== 'compare' && (
        <AlgorithmDetail algorithm={currentView} onBack={() => navigateTo('landing')} />
      )}
    </div>
  );
}

export default App;
