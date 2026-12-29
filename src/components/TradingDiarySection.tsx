import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const DIARY_VIDEOS = [
  { id: 'v1', src: '/media/hero-vid-1.mp4' },
  { id: 'v2', src: '/media/hero-vid-2.mp4' },
  { id: 'v3', src: '/media/hero-vid-3.mp4' },
  { id: 'v4', src: '/media/account-mgmt-vid.mp4' },
  { id: 'v5', src: '/media/account-mgmt-vid-2.mp4' },
];

export const TradingDiarySection: React.FC = () => {
  const [centerIndex, setCenterIndex] = useState<number>(2);

  const total = DIARY_VIDEOS.length;
  const safeCenter = centerIndex % total;

  const handlePrev = () => {
    setCenterIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCenterIndex((prev) => (prev + 1) % total);
  };

  const getRelativeOffset = (idx: number) => {
    let diff = idx - safeCenter;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section id="diary" className="py-12 sm:py-16 px-6 sm:px-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            My Adventures
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Global exposure, lifestyle moments, and markets on the move—see the journey through my lens.
          </p>
        </div>

        {/* 5-Card Layered 3D Video Carousel (No Text or Badge Overlays) */}
        <div className="relative mt-8 h-[350px] sm:h-[410px] flex items-center justify-center">
          {DIARY_VIDEOS.map((video, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);

            let transformStyle = 'translateX(0px) scale(1)';
            let zIndex = 30;
            let opacity = 1;

            if (offset === -1) {
              transformStyle = 'translateX(-58%) scale(0.86)';
              zIndex = 20;
              opacity = 0.92;
            } else if (offset === 1) {
              transformStyle = 'translateX(58%) scale(0.86)';
              zIndex = 20;
              opacity = 0.92;
            } else if (offset <= -2) {
              transformStyle = 'translateX(-106%) scale(0.72)';
              zIndex = 10;
              opacity = 0.65;
            } else if (offset >= 2) {
              transformStyle = 'translateX(106%) scale(0.72)';
              zIndex = 10;
              opacity = 0.65;
            }

            const isCenter = offset === 0;

            return (
              <div
                key={video.id}
                onClick={() => setCenterIndex(idx)}
                style={{
                  transform: transformStyle,
                  zIndex,
                  opacity,
                }}
                className={`absolute w-[250px] sm:w-[310px] h-[330px] sm:h-[400px] rounded-[24px] overflow-hidden cursor-pointer transition-all duration-500 ease-out bg-black shadow-[0_25px_50px_-15px_rgba(15,23,42,0.35)] ${
                  isCenter ? 'ring-1 ring-slate-900/10' : ''
                } ${absOffset > 2 ? 'pointer-events-none opacity-0' : ''}`}
              >
                <video
                  src={video.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        {/* Circular Prev / Next Buttons */}
        <div className="relative z-40 mt-7 flex items-center justify-center gap-3">
          <button
            onClick={handlePrev}
            aria-label="Previous diary video"
            className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next diary video"
            className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
