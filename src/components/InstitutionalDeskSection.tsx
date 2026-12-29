import React from 'react';

export const InstitutionalDeskSection: React.FC = () => {
  return (
    <section id="philosophy" className="w-full py-16 sm:py-24 px-6 sm:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Centered Headline with Mint Highlight Pill */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-slate-950 leading-[1.15]">
            Reimagining Retail FX
            <br />
            <span className="inline-block bg-[#D6F5C4] text-[#063B2C] px-5 py-1 rounded-full font-bold mr-2">
              Compounding
            </span>
            Capital
          </h2>
        </div>

        {/* Asymmetric Desk + 2-Video Row */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left "Our Desk" Card */}
          <div className="lg:col-span-3 bg-[#063B2C] text-white rounded-[26px] p-7 flex flex-col justify-between gap-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
                Our Desk
              </span>
              <span className="w-9 h-9 rounded-full bg-[#D6F5C4] text-[#063B2C] flex items-center justify-center font-bold text-xs">
                BK
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-3xl font-extrabold tracking-tight">0.50%</div>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Strict per-trade risk ceiling with asymmetric 1:3+ reward profiles across G10 pairs.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-white/15">
              <div className="flex -space-x-2">
                <img
                  src="/media/hero-photo.jpg"
                  alt="Lead Trader"
                  className="w-8 h-8 rounded-full object-cover object-top border-2 border-[#063B2C]"
                />
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                  alt="Macro Analyst"
                  className="w-8 h-8 rounded-full object-cover object-top border-2 border-[#063B2C]"
                />
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80"
                  alt="Risk Officer"
                  className="w-8 h-8 rounded-full object-cover object-top border-2 border-[#063B2C]"
                />
              </div>
              <span className="text-[11px] font-medium text-emerald-100/90">
                3-Analyst FX Desk
              </span>
            </div>
          </div>

          {/* Right Wide Container: Two Videos Side-by-Side */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-[320px] sm:h-[380px] rounded-[24px] overflow-hidden bg-black shadow-xl border border-slate-200/80">
              <video
                src="/media/account-mgmt-vid.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="h-[320px] sm:h-[380px] rounded-[24px] overflow-hidden bg-black shadow-xl border border-slate-200/80">
              <video
                src="/media/account-mgmt-vid-2.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
