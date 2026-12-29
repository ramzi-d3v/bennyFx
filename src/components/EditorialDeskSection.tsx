import React, { useState } from 'react';

const DESK_PILLS = ['Risk Management', 'Position Sizing', 'Capital Protection'] as const;

export const EditorialDeskSection: React.FC = () => {
  const [activePill, setActivePill] = useState<(typeof DESK_PILLS)[number]>('Risk Management');

  const pillDetails: Record<(typeof DESK_PILLS)[number], string> = {
    'Risk Management':
      'Proper risk management for trading accounts—strict drawdown ceilings, hard stop-losses, and zero over-leveraging.',
    'Position Sizing':
      'Calculated lot sizing per setup so every trade risks a fixed fraction of account equity.',
    'Capital Protection':
      'Clean structural breaks, sweep reversals, and disciplined profit-taking to compound accounts safely.',
  };

  return (
    <section id="desk" className="w-full py-16 sm:py-24 px-6 sm:px-10 bg-[#F8F8F6]">
      <div className="max-w-7xl mx-auto">
        {/* Main Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {DESK_PILLS.map((pill) => {
                  const active = activePill === pill;
                  return (
                    <button
                      key={pill}
                      onClick={() => setActivePill(pill)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                {pillDetails[activePill]}
              </p>

              {/* Avatar Pair + Big Metric */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-3">
                  <img
                    src="/media/hero-photo.jpg"
                    alt="Benard K."
                    className="w-12 h-12 rounded-full object-cover object-top border-2 border-white shadow-sm"
                  />
                  <div className="w-12 h-12 rounded-full bg-emerald-900 text-emerald-100 border-2 border-white flex items-center justify-center text-xs font-bold shadow-sm">
                    FX
                  </div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                    +142<span className="text-lg font-semibold text-emerald-700">%</span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Verified 24M Return • Risk-Managed Accounts
                  </p>
                </div>
              </div>
            </div>

            {/* Giant Display Headline with Inline Pill Image */}
            <h2 className="text-4xl sm:text-5xl xl:text-[52px] font-bold tracking-tight text-slate-950 leading-[1.06]">
              Proper Risk
              <br />
              Management{' '}
              <span className="inline-flex items-center align-middle mx-1 px-1.5 py-0.5 rounded-full border border-slate-300 bg-white">
                <img
                  src="/media/desk-mt5-1.jpg"
                  alt="Account equity"
                  className="w-14 h-7 sm:w-16 sm:h-8 rounded-full object-cover"
                />
              </span>{' '}
              For
              <br />
              Trading Accounts
            </h2>
          </div>

          {/* Right Column: Two Separate Staggered MT5 Showcase Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            {/* First Screenshot Card */}
            <div className="rounded-[24px] overflow-hidden shadow-xl bg-[#090B10] border border-slate-200/80">
              <img
                src="/media/desk-mt5-1.jpg"
                alt="Live MT5 account equity and position management"
                className="w-full h-full min-h-[360px] object-cover object-top"
              />
            </div>

            {/* Second Screenshot Card (dropped down slightly) */}
            <div className="sm:mt-10 rounded-[24px] overflow-hidden shadow-xl bg-[#090B10] border border-slate-200/80">
              <img
                src="/media/desk-mt5-2.jpg"
                alt="Live MT5 D1 chart and managed positions"
                className="w-full h-full min-h-[360px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
