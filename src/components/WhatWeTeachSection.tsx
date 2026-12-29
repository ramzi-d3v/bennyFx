import React from 'react';
import { ArrowRight, Gem, Lock } from 'lucide-react';
import {
  openInstagramApp,
  openTelegramApp,
  openTikTokApp,
  openWhatsAppApp,
} from '../utils/deepLinks';

interface WhatWeTeachSectionProps {
  onOpenContact: () => void;
}

const ACCOUNT_PACKAGES = [
  {
    num: '1',
    name: 'Package 1',
    deposit: '$1,000',
    target: '$200,000 Target',
    note: 'AI Robot + Managed Strategy',
    highlights: ['Automated AI Robot', 'Risk-Managed Execution', 'Weekly Reporting'],
    image:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '2',
    name: 'Package 2',
    deposit: '$5,000',
    target: '$800,000 Target',
    note: 'Priority Execution & Risk Desk',
    highlights: ['Priority Liquidity Bridge', 'Dedicated Risk Desk', 'Daily Telemetry'],
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '3',
    name: 'Package 3',
    deposit: '$10,000',
    target: '$1,500,000 Target',
    note: 'VIP Institutional Allocation',
    highlights: ['VIP Institutional Desk', 'Custom Drawdown Cap', 'Direct 1-on-1 Access'],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
  },
];

export const WhatWeTeachSection: React.FC<WhatWeTeachSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section id="enroll" className="w-full py-16 sm:py-24 px-6 sm:px-10 bg-[#0B1120] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Benny FX<span className="text-amber-400">.</span> Account Management
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              3 Exclusive Opportunities
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Now accepting investors ready to take their trading journey to the next level. With our trading strategy, advanced AI robot, and professional account management, we are focused on pursuing ambitious financial goals.
            </p>
          </div>

          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-sm font-bold tracking-tight shadow-[0_4px_0_0_#b45309,0_14px_24px_-14px_rgba(180,83,9,0.65)] transition-all cursor-pointer group self-start md:self-auto shrink-0"
          >
            <span>DM Now to Secure Your Spot</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* 3 Ranked Number + Overlapping Package Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {ACCOUNT_PACKAGES.map(({ num, name, deposit, target, note, highlights, image }) => (
            <div
              key={num}
              onClick={onOpenContact}
              className="group relative flex items-end cursor-pointer min-h-[270px]"
            >
              {/* Giant Gradient-Faded Outlined Rank Number Behind Left Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 bottom-0 z-0 select-none flex items-end"
              >
                <svg
                  viewBox="0 0 130 165"
                  className="w-[105px] sm:w-[125px] h-[195px] sm:h-[220px] opacity-65 group-hover:opacity-90 transition-opacity duration-300"
                >
                  <defs>
                    <linearGradient id={`pkg-grad-${num}`} x1="0%" y1="0%" x2="85%" y2="0%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <text
                    x="4"
                    y="150"
                    fill="transparent"
                    stroke={`url(#pkg-grad-${num})`}
                    strokeWidth="3.5"
                    fontFamily="Noctura-Sans, Geist, sans-serif"
                    fontWeight="800"
                    fontSize="158"
                  >
                    {num}
                  </text>
                </svg>
              </div>

              {/* Overlapping Vertical Package Card */}
              <div className="relative z-10 ml-[72px] sm:ml-[88px] flex-1 min-w-0 h-[270px] rounded-[14px] overflow-hidden bg-[#171A26] border border-white/15 group-hover:border-amber-400/70 shadow-2xl transition-all duration-300 group-hover:-translate-y-1.5 flex flex-col justify-between p-5">
                <img
                  src={image}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/85 to-[#0B1120]/55" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 flex items-center justify-center">
                    <Gem className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
                    {name}
                  </span>
                </div>

                <div className="relative z-10 space-y-2">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {deposit}
                    <span className="block text-amber-400 text-lg sm:text-xl mt-0.5">
                      → {target}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300/90 font-medium">{note}</p>
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium text-slate-200 border border-white/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Vision + Social Media Buttons Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-white">
              Your capital, our strategy, our shared vision. Limited slots available.
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              Direct onboarding via WhatsApp or Telegram. Risk-managed account execution.
            </p>
          </div>

          {/* Social Media Buttons (Round, Big, Official Brand Colors, Direct App Launch) */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={openTikTokApp}
              aria-label="TikTok"
              className="w-14 h-14 rounded-full bg-black hover:bg-neutral-900 border border-white/25 text-white flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={openInstagramApp}
              aria-label="Instagram"
              className="w-14 h-14 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 text-white flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => openTelegramApp()}
              aria-label="Telegram"
              className="w-14 h-14 rounded-full bg-[#229ED9] hover:bg-[#1D8CC2] text-white flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => openWhatsAppApp()}
              aria-label="WhatsApp"
              className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
