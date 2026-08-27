import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CodePlayground from './components/CodePlayground';
import SpecMatrix from './components/SpecMatrix';
import PricingCalculator from './components/PricingCalculator';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [activeModal, setActiveModal] = useState(null);
  const [audioCtxState, setAudioCtxState] = useState('suspended');
  const [audioCtx, setAudioCtx] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleAudioInit = (ctx) => {
    setAudioCtx(ctx);
    setAudioCtxState(ctx.state);
    ctx.onstatechange = () => {
      setAudioCtxState(ctx.state);
    };
  };

  return (
    <div class="app-root">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenModal={(modal) => setActiveModal(modal)}
      />

      <main>
        <Hero
          audioCtxState={audioCtxState}
          onAudioInit={handleAudioInit}
        />
        <CodePlayground audioCtx={audioCtx} />
        <SpecMatrix />
        <PricingCalculator />
      </main>

      <Footer onOpenModal={(modal) => setActiveModal(modal)} />

      <LegalModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
