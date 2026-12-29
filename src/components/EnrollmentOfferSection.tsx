import React from 'react';
import { ArrowRight, Gem, Lock, ShieldCheck } from 'lucide-react';

interface EnrollmentOfferSectionProps {
  onOpenContact: () => void;
}

const ACCOUNT_PACKAGES = [
  {
    name: 'Package 1',
    deposit: '$1,000',
    target: '$200,000 Target',
    note: 'AI Robot + Managed Strategy',
  },
  {
    name: 'Package 2',
    deposit: '$5,000',
    target: '$800,000 Target',
    note: 'Priority Execution & Risk Desk',
  },
  {
    name: 'Package 3',
    deposit: '$10,000',
    target: '$1,500,000 Target',
    note: 'VIP Institutional Allocation',
  },
];

export const EnrollmentOfferSection: React.FC<EnrollmentOfferSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section id="enroll" className="w-full py-12 sm:py-16 px-6 sm:px-10 bg-[#EAEAE6]">
      <div className="max-w-7xl mx-auto bg-white/95 rounded-[28px] p-2 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-2">
        {/* Left Dark Account Management Panel */}
        <div className="lg:col-span-5 bg-[#0B1120] text-white rounded-[22px] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Benny FX<span className="text-amber-400">.</span>
              </h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
                Account Management · 3 Exclusive Opportunities
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Now accepting investors ready to take their trading journey to the next level. With our trading strategy, advanced AI robot, and professional account management, we are focused on pursuing ambitious financial goals.
            </p>

            <div className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 text-xs text-white/80 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Your capital, our strategy, one shared vision. Limited slots available—DM now to secure your spot.
              </span>
            </div>
          </div>

          {/* Primary 3D Amber CTA Button */}
          <button
            onClick={onOpenContact}
            className="w-full py-3.5 px-6 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-sm sm:text-base font-bold tracking-tight shadow-[0_4px_0_0_#b45309,0_14px_24px_-14px_rgba(180,83,9,0.65)] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>DM Now to Secure Your Spot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Packages & Social Media Buttons Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              Account Management Packages
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {ACCOUNT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  onClick={onOpenContact}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#F4F1EA] hover:bg-[#ECE7DC] border border-slate-200/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#0B1120] text-amber-400 flex items-center justify-center shrink-0">
                      <Gem className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {pkg.name}
                      </p>
                      <p className="font-display text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2">
                        <span>{pkg.deposit}</span>
                        <ArrowRight className="w-4 h-4 text-amber-600" />
                        <span>{pkg.target}</span>
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 sm:text-right">
                    {pkg.note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Media Buttons (TikTok, Instagram, Telegram, WhatsApp) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* TikTok */}
              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-xs font-bold shadow-[0_3px_0_0_#b45309] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                </svg>
                TikTok
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-xs font-bold shadow-[0_3px_0_0_#b45309] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
                Instagram
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/benardfx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-xs font-bold shadow-[0_3px_0_0_#b45309] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Telegram
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-xs font-bold shadow-[0_3px_0_0_#b45309] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43z" />
                </svg>
                WhatsApp
              </a>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-[#F4F1EA] text-slate-600 text-xs flex items-center gap-2.5">
              <Lock className="w-4 h-4 shrink-0 text-slate-600" />
              <span>
                Direct onboarding via WhatsApp or Telegram. Risk-managed account execution.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
