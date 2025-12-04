import { OrnamentData } from './types';

export const PRESET_ORNAMENTS: OrnamentData[] = [
  { id: 'star', type: 'preset', src: '⭐', scale: 1.5 },
  { id: 'ball-red', type: 'preset', src: '🔴', scale: 1 },
  { id: 'ball-gold', type: 'preset', src: '🟡', scale: 1 },
  { id: 'santa', type: 'preset', src: '🎅', scale: 1.2 },
  { id: 'gift', type: 'preset', src: '🎁', scale: 1.1 },
  { id: 'snowflake', type: 'preset', src: '❄️', scale: 1.2 },
  { id: 'snowman', type: 'preset', src: '⛄', scale: 1.3 },
  { id: 'cookie', type: 'preset', src: '🍪', scale: 1 },
  { id: 'bell', type: 'preset', src: '🔔', scale: 1 },
  { id: 'sock', type: 'preset', src: '🧦', scale: 1.1 },
];

// Utility class strings for consistent "Clay" look
export const CLAY_CONTAINER = "bg-clay-white text-clay-green rounded-3xl shadow-clay-card border-4 border-white/50";
export const CLAY_BUTTON = "bg-clay-orange text-white font-bold py-3 px-6 rounded-2xl shadow-clay-btn active:shadow-clay-inset active:scale-95 transition-all duration-200 border-2 border-white/20";
export const CLAY_INPUT = "bg-gray-100 rounded-xl px-4 py-3 shadow-clay-inset outline-none focus:ring-2 focus:ring-clay-orange/50 transition-all w-full text-clay-green font-bold";
