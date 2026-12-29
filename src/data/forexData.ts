export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  pair: string;
  session: string;
  rr: string;
  image: string;
  mediaType?: 'image' | 'video';
  accentColor: string;
}

export interface DiaryEntry {
  id: string;
  pair: string;
  category: string;
  title: string;
  session: string;
  rr: string;
  pips: string;
  direction: 'LONG' | 'SHORT';
  date: string;
  image: string;
  hasVideo?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'eurusd',
    indexLabel: '01',
    eyebrow: 'London Session • EUR/USD',
    titleLine1: 'LONDON',
    titleLine2: 'LIQUIDITY',
    description:
      'Targeting institutional sell-side sweeps below Asian range lows before expansion into daily fair value gaps with 0.5% capped risk.',
    pair: 'EUR/USD',
    session: '08:00 GMT',
    rr: '1 : 4.2 R',
    image: '/media/hero-photo.jpg',
    mediaType: 'image',
    accentColor: '#F59E0B',
  },
  {
    id: 'xauusd',
    indexLabel: '02',
    eyebrow: 'New York Overlap • XAU/USD',
    titleLine1: 'GOLD MACRO',
    titleLine2: 'BREAKOUT',
    description:
      'Capturing real-yield divergence and DXY structural weakness during COMEX open with precision multi-timeframe orderflow confirmation.',
    pair: 'XAU/USD',
    session: '13:30 GMT',
    rr: '1 : 5.0 R',
    image: '/media/hero-vid-1.mp4',
    mediaType: 'video',
    accentColor: '#F59E0B',
  },
  {
    id: 'usdjpy',
    indexLabel: '03',
    eyebrow: 'Tokyo Open • USD/JPY',
    titleLine1: 'YEN CARRY',
    titleLine2: 'REVERSAL',
    description:
      'Trading BoJ yield-curve inflection points and sovereign bond spread compression across major Tokyo liquidity pools.',
    pair: 'USD/JPY',
    session: '00:00 GMT',
    rr: '1 : 3.6 R',
    image: '/media/hero-vid-2.mp4',
    mediaType: 'video',
    accentColor: '#F59E0B',
  },
  {
    id: 'gbpusd',
    indexLabel: '04',
    eyebrow: 'Macro Desk • GBP/USD',
    titleLine1: 'STERLING',
    titleLine2: 'ORDERFLOW',
    description:
      'Systematic alignment of UK gilt spreads, CPI surprises, and H4 breaker blocks for high-probability intraday swings.',
    pair: 'GBP/USD',
    session: '08:30 GMT',
    rr: '1 : 3.8 R',
    image: '/media/hero-vid-3.mp4',
    mediaType: 'video',
    accentColor: '#F59E0B',
  },
  {
    id: 'nas100',
    indexLabel: '05',
    eyebrow: 'NY Equity Open • NAS100',
    titleLine1: 'INDEX',
    titleLine2: 'EXPANSION',
    description:
      'Executing opening-range displacement models at 09:30 EST when macro liquidity and index futures volume converge.',
    pair: 'NAS100',
    session: '14:30 GMT',
    rr: '1 : 4.5 R',
    image: '/media/hero-photo.jpg',
    mediaType: 'image',
    accentColor: '#F59E0B',
  },
];

export const DIARY_CATEGORIES = [
  'All',
  'EUR/USD',
  'XAU/USD',
  'GBP/JPY',
  'USD/JPY',
  'NAS100',
  'Macro',
];

export const DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'd1',
    pair: 'EUR/USD',
    category: 'EUR/USD',
    title: 'London Judas Swing & FVG Entry',
    session: 'London Open',
    rr: '1:4.2',
    pips: '+64 pips',
    direction: 'LONG',
    date: 'Dec 18',
    image:
      'https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd2',
    pair: 'XAU/USD',
    category: 'XAU/USD',
    title: 'CPI Liquidity Sweep & Expansion',
    session: 'NY Overlap',
    rr: '1:5.1',
    pips: '+215 pips',
    direction: 'LONG',
    date: 'Dec 14',
    image:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
    hasVideo: true,
  },
  {
    id: 'd3',
    pair: 'GBP/JPY',
    category: 'GBP/JPY',
    title: 'Asian High Rejection Breaker',
    session: 'London / NY',
    rr: '1:3.8',
    pips: '+92 pips',
    direction: 'SHORT',
    date: 'Dec 11',
    image:
      'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd4',
    pair: 'USD/JPY',
    category: 'USD/JPY',
    title: 'BoJ Rate Hold Structural Short',
    session: 'Tokyo Session',
    rr: '1:3.5',
    pips: '+78 pips',
    direction: 'SHORT',
    date: 'Dec 06',
    image:
      'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&w=900&q=80',
    hasVideo: true,
  },
  {
    id: 'd5',
    pair: 'NAS100',
    category: 'NAS100',
    title: '9:30 EST Opening Range Reclaim',
    session: 'New York Open',
    rr: '1:4.6',
    pips: '+180 pts',
    direction: 'LONG',
    date: 'Dec 02',
    image:
      'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&w=900&q=80',
  },
];
