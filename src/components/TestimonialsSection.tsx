import React from 'react';
import { BadgeCheck, Star } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  role: string;
  badge: string;
  rating: number;
  quote: string;
  avatar: string;
}

const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Alex Mercer',
    role: 'Prop Desk Partner',
    badge: '$400K Allocation',
    rating: 5,
    quote:
      "Benard's London-session discipline and risk-adjusted execution are unmatched—zero emotional drawdown across our prop allocation.",
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'r2',
    name: 'Elena Rostova',
    role: 'Private Macro Allocator',
    badge: '+38.4% YTD',
    rating: 5,
    quote:
      'Every setup is backed by clear DXY and yield-spread confluence. Having audited Myfxbook transparency makes capital allocation effortless.',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'r3',
    name: 'Marcus Vance',
    role: 'FX Bot Subscriber',
    badge: 'BenardFX Bot v2.4',
    rating: 5,
    quote:
      'The automated risk ceiling and London open liquidity filters saved me from overtrading. Consistent 1:3+ runners with tiny drawdowns.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="w-full py-16 sm:py-20 px-6 sm:px-10 bg-[#F8F8F6] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto">
        {/* Header + Aggregate Rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Trusted by Prop Desks &amp; Traders
            </h2>
          </div>

          <div className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs self-start md:self-auto">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <div className="h-5 w-px bg-slate-200" />
            <div>
              <span className="text-sm font-extrabold text-slate-950">4.9 / 5.0</span>
              <span className="text-xs text-slate-500 ml-1.5">(128 Verified Reviews)</span>
            </div>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-[24px] p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-6 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-4">
                {/* Stars + Metric Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold tracking-wide">
                    {review.badge}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover object-top border border-slate-200"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-slate-950 truncate">{review.name}</p>
                    <BadgeCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
