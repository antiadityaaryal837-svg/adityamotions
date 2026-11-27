import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Comparison from './components/Comparison';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import Proof from './components/Proof';
import FAQ from './components/FAQ';
import Insights from './components/Insights';
import ContactAndFooter from './components/ContactAndFooter';
import ReelModal from './components/ReelModal';
import { PORTFOLIO_REELS } from './data/siteData';

export default function App() {
  const [activeReel, setActiveReel] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('');

  const scrollToContact = (planName = '') => {
    if (planName) setSelectedPlan(planName);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const openReelById = (reelId) => {
    const found = PORTFOLIO_REELS.find((r) => r.id === reelId);
    if (found) setActiveReel(found);
  };

  return (
    <div className="min-h-screen bg-white text-[#0A0A0B]">
      <Navbar onBookCall={() => scrollToContact()} />

      <main>
        <Hero
          onBookCall={() => scrollToContact()}
          onOpenReel={openReelById}
        />
        <Comparison />
        <Portfolio onSelectReel={(reel) => setActiveReel(reel)} />
        <Process />
        <Benefits />
        <Pricing onSelectPlan={(plan) => scrollToContact(plan)} />
        <Proof />
        <FAQ />
        <Insights />
      </main>

      <ContactAndFooter selectedPlan={selectedPlan} />

      <ReelModal
        reel={activeReel}
        onClose={() => setActiveReel(null)}
        onBookCall={() => scrollToContact()}
      />
    </div>
  );
}
