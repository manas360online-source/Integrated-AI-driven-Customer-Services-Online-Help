
import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';

export type ViewType = 'home' | 'product' | 'solutions' | 'pricing' | 'enterprise';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App min-h-screen bg-slate-50 font-sans">
      <LandingPage currentView={currentView} onNavigate={navigateTo} />
    </div>
  );
};

export default App;
