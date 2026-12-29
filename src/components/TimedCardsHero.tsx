import React, { useRef, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { HERO_SLIDES } from '../data/forexData';

interface TimedCardsHeroProps {
  onOpenContact: () => void;
}

export const TimedCardsHero: React.FC<TimedCardsHeroProps> = ({ onOpenContact }) => {
  const [bookmarked, setBookmarked] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const heroCards = HERO_SLIDES.slice(1, 5);

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 172, behavior: 'smooth' });
  };

  const renderMedia = (slide: (typeof HERO_SLIDES)[number], className: string) =>
    slide.mediaType === 'video' ? (
      <video
        src={slide.image}
        autoPlay
        muted
        loop
        playsInline
        className={className}
      />
    ) : (
      <img
        src={slide.image}
        alt={slide.titleLine1}
        className={className}
      />
    );

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] sm:h-screen sm:max-h-[940px] overflow-hidden bg-[#0B1120] text-white select-none flex flex-col justify-between"
    >
      {/* Static Full-bleed Hero Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/media/hero-photo.jpg"
          alt="BenardFX Hero"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/90 via-[#090E1A]/55 to-[#090E1A]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/85 via-transparent to-[#090E1A]/50" />
      </div>

      {/* Floating Minimal Navbar */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-7 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center group">
          <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            BenardFX<span className="text-amber-400">.</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase text-white/80 whitespace-nowrap">
          <a href="#desk" className="hover:text-amber-400 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-amber-400 after:scale-x-100">
            Desk
          </a>
          <a href="#diary" className="hover:text-white transition-colors">
            Journal
          </a>
          <a href="#edge" className="hover:text-white transition-colors">
            Strategy
          </a>
          <a href="#philosophy" className="hover:text-white transition-colors">
            Capital
          </a>
          <a href="#terminal" className="hover:text-white transition-colors">
            Live Stats
          </a>
          <button
            onClick={onOpenContact}
            className="uppercase hover:text-amber-400 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#diary"
            aria-label="Browse setups"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-white/90" />
          </a>
          <button
            onClick={onOpenContact}
            className="px-5 py-2 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-[11px] font-bold tracking-wider uppercase whitespace-nowrap shadow-[0_3px_0_0_#b45309] transition-all cursor-pointer"
          >
            Book Call
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-10 pb-8 sm:pb-12 lg:pb-14 mt-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-end">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-5 space-y-4">
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold uppercase leading-[0.95] tracking-tight text-white">
              BENNY FX
              <br />
              GLOBAL DESK
            </h1>

            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              Institutional FX execution, advanced AI trading automation, and risk-managed account strategies built for ambitious growth.
            </p>

            {/* Bookmark + CTA */}
            <div className="flex items-center gap-3.5 pt-2">
              <button
                onClick={() => setBookmarked((prev) => !prev)}
                aria-label="Bookmark setup"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  bookmarked
                    ? 'bg-amber-400 text-slate-950 scale-105'
                    : 'bg-amber-400/90 hover:bg-amber-400 text-slate-950'
                }`}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={bookmarked ? 'currentColor' : 'none'}
                />
              </button>

              <a
                href="#diary"
                className="px-7 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 text-xs font-bold tracking-[0.12em] uppercase shadow-[0_4px_0_0_#b45309,0_14px_24px_-14px_rgba(180,83,9,0.65)] transition-all"
              >
                Explore Thesis
              </a>
            </div>
          </div>

          {/* Right Media Cards (Horizontal Carousel on Mobile/xs with Prev/Next, 4-Col Grid on sm+) */}
          <div className="lg:col-span-7 min-w-0">
            <div
              ref={carouselRef}
              className="flex sm:grid sm:grid-cols-4 gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-1 sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {heroCards.map((slide) => (
                <div
                  key={slide.id}
                  className="group relative shrink-0 w-[158px] sm:w-auto snap-start h-52 sm:h-60 rounded-2xl overflow-hidden shadow-2xl border border-white/15 hover:border-amber-400/70 hover:-translate-y-1.5 transition-all duration-500"
                >
                  {renderMedia(
                    slide,
                    'w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110'
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              ))}
            </div>

            {/* Mobile (xs) Carousel Slide Buttons */}
            <div className="flex sm:hidden items-center gap-2.5 mt-3">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Slide hero cards left"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Slide hero cards right"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
