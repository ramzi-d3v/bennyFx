import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { openTelegramApp, openWhatsAppApp } from '../utils/deepLinks';

interface LiveTerminalAndFooterProps {
  onOpenContact: () => void;
}

export const LiveTerminalAndFooter: React.FC<LiveTerminalAndFooterProps> = ({
  onOpenContact,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="terminal" className="w-full bg-white">
      {/* Full-Width Black Live Terminal Showcase Banner */}
      <div className="w-full bg-[#090A0F] px-6 sm:px-10 py-16 sm:py-20 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Live Bot Performance
              <br />
              Is Happening Now
            </h2>
            <p className="text-sm sm:text-base text-white/85 max-w-md leading-relaxed">
              24/5 algorithmic execution across London &amp; New York liquidity pools, strict automated drawdown protection, and audited Myfxbook telemetry.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openWhatsAppApp("Hi Benny, I'd like to request access to the BennyFX Trading Bot.")
                }
                className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 text-xs font-bold flex items-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43z" />
                </svg>
                Request on WhatsApp
              </button>
              <button
                type="button"
                onClick={() =>
                  openTelegramApp("Hi Benny, I'd like to request access to the BennyFX Trading Bot.")
                }
                className="px-5 py-3 rounded-xl bg-[#229ED9] hover:bg-[#1D8CC2] text-white text-xs font-bold flex items-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Request on Telegram
              </button>
            </div>
          </div>

          {/* Right Alpha AI Bot Multi-Device Showcase Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <img
              src="/media/alpha-ai-bot.png"
              alt="The Alpha AI Automated FX Trading Bot"
              className="w-full max-w-xl object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>
      </div>

      {/* Full-Width Multi-Column Footer */}
      <footer className="w-full px-6 sm:px-10 py-14 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Left Brand + Newsletter */}
            <div className="md:col-span-4 space-y-4">
              <a href="#hero" className="inline-block">
                <span className="font-display text-3xl font-bold tracking-tight text-slate-950">
                  BenardFX<span className="text-amber-500">.</span>
                </span>
              </a>
              <p className="text-xs text-slate-500">
                Subscribe to weekly macro &amp; London session outlooks.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3.5 py-2.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>You&apos;re on the Sunday macro brief list.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center bg-slate-100 rounded-full p-1 pl-4 max-w-xs border border-slate-200"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none flex-1"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-8 h-8 rounded-full bg-[#3B6B96] hover:bg-[#2C567D] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Link Columns */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-950">Quick Links</h4>
                <ul className="space-y-2 text-slate-500">
                  <li><a href="#hero" className="hover:text-slate-900">Home</a></li>
                  <li><a href="#desk" className="hover:text-slate-900">The Desk</a></li>
                  <li><a href="#diary" className="hover:text-slate-900">My Adventures</a></li>
                  <li><a href="#edge" className="hover:text-slate-900">Strategy</a></li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-950">Markets</h4>
                <ul className="space-y-2 text-slate-500">
                  <li><a href="#diary" className="hover:text-slate-900">EUR/USD</a></li>
                  <li><a href="#diary" className="hover:text-slate-900">XAU/USD</a></li>
                  <li><a href="#diary" className="hover:text-slate-900">GBP/JPY</a></li>
                  <li><a href="#diary" className="hover:text-slate-900">NAS100</a></li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-950">Resources</h4>
                <ul className="space-y-2 text-slate-500">
                  <li><a href="#terminal" className="hover:text-slate-900">Track Record</a></li>
                  <li><a href="#philosophy" className="hover:text-slate-900">Risk Framework</a></li>
                  <li><button onClick={onOpenContact} className="hover:text-slate-900 cursor-pointer">Disclaimers</button></li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-950">Connect</h4>
                <ul className="space-y-2 text-slate-500">
                  <li><button onClick={onOpenContact} className="hover:text-slate-900 cursor-pointer">Book Consultation</button></li>
                  <li><a href="#terminal" className="hover:text-slate-900">Myfxbook</a></li>
                  <li><a href="#terminal" className="hover:text-slate-900">TradingView</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p>
              Trading foreign exchange carries significant risk. Past performance is not indicative of future results.
            </p>
            <p>Copyright © 2026 BenardFX. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </section>
  );
};
