import React from 'react';
import { ArrowRight, BarChart2, Cpu, Layers, ShieldCheck } from 'lucide-react';

interface IntelligentEdgeSectionProps {
  onOpenContact: () => void;
}

const PLATFORMS = [
  { name: 'TradingView', role: 'Charting & Alerts', icon: BarChart2 },
  { name: 'MetaTrader 5', role: 'ECN Execution', icon: Layers },
  { name: 'cTrader', role: 'Depth of Market', icon: Cpu },
  { name: 'OANDA', role: 'Macro Liquidity', icon: ShieldCheck },
];

export const IntelligentEdgeSection: React.FC<IntelligentEdgeSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section id="edge" className="w-full py-16 sm:py-24 px-6 sm:px-10 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Thesis + CTA + Platform Integrations Grid */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
              Your Disciplined
              <br />
              Partner, On Demand
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Streamline trade selection, eliminate emotional execution, and stay ahead of central bank catalysts—built on verified institutional orderflow.
            </p>
          </div>

          <div>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-sm font-bold tracking-tight shadow-[0_4px_0_0_#b45309,0_14px_24px_-14px_rgba(180,83,9,0.65)] transition-all cursor-pointer group"
            >
              <span>Request Track Record</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* 2x2 Institutional Integrations Grid */}
          <div className="pt-2 grid grid-cols-2 gap-3 max-w-lg">
            {PLATFORMS.map(({ name, role, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-400 transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">{name}</p>
                  <p className="text-[11px] text-slate-500">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Clean Photo (No Badges or Overlays) */}
        <div className="lg:col-span-6 rounded-[28px] overflow-hidden h-[400px] sm:h-[470px] shadow-2xl">
          <img
            src="/media/hero-photo.jpg"
            alt="BenardFX"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};
