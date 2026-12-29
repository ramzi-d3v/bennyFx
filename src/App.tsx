import { useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { EditorialDeskSection } from './components/EditorialDeskSection';
import { FloatingWhatsAppWidget } from './components/FloatingWhatsAppWidget';
import { InstitutionalDeskSection } from './components/InstitutionalDeskSection';
import { IntelligentEdgeSection } from './components/IntelligentEdgeSection';
import { LiveTerminalAndFooter } from './components/LiveTerminalAndFooter';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TimedCardsHero } from './components/TimedCardsHero';
import { TradingDiarySection } from './components/TradingDiarySection';
import { WhatWeTeachSection } from './components/WhatWeTeachSection';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* 1. Timed Cards Opening Hero (Giulio Cuscito) */}
      <TimedCardsHero onOpenContact={() => setContactOpen(true)} />

      {/* 2. Asymmetric Editorial Desk + Floating Pins */}
      <EditorialDeskSection />

      {/* 3. My Trading Diary (5-Card Layered 3D Carousel + Filter Pills) */}
      <TradingDiarySection />

      {/* 4. Disciplined Partner, On Demand (84.2% Metric + Notched Platform Dock) */}
      <IntelligentEdgeSection onOpenContact={() => setContactOpen(true)} />

      {/* 5. Reimagining Retail FX Compounding Capital (Mint Pill + Desk + 2 Videos) */}
      <InstitutionalDeskSection />

      {/* 6. Account Management Packages (Ranked Cards + Social Buttons) */}
      <WhatWeTeachSection onOpenContact={() => setContactOpen(true)} />

      {/* 7. Verified Testimonials & Ratings */}
      <TestimonialsSection />

      {/* 7. Live Bot Performance Terminal + Multi-Column Footer */}
      <LiveTerminalAndFooter onOpenContact={() => setContactOpen(true)} />

      {/* Interactive Contact / Allocation Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Floating WhatsApp Quick-Message Widget */}
      <FloatingWhatsAppWidget />
    </main>
  );
}

export default App;
