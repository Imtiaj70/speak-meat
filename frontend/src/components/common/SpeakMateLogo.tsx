import React from 'react';

interface SpeakMateLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

export const SpeakMateLogo: React.FC<SpeakMateLogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
}) => {
  // Dimensions based on size
  const iconSize =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
      ? 'w-11 h-11'
      : size === 'xl'
      ? 'w-14 h-14'
      : 'w-9.5 h-9.5';

  const titleSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
      ? 'text-2xl'
      : size === 'xl'
      ? 'text-3xl'
      : 'text-xl';

  const taglineSize =
    size === 'sm'
      ? 'text-[8.5px]'
      : size === 'lg'
      ? 'text-[11px]'
      : size === 'xl'
      ? 'text-xs'
      : 'text-[9.5px]';

  return (
    <div className={`flex items-center gap-2.5 select-none group cursor-pointer ${className}`}>
      {/* ======================================================== */}
      {/* BESPOKE SVG EMBLEM: 'S'-SHAPED CHAT BUBBLE & MICROPHONE */}
      {/* ======================================================== */}
      <div className={`relative ${iconSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}>
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute -inset-1 bg-gradient-to-tr from-purple-500/30 via-sky-400/30 to-blue-500/30 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Scalable Vector Emblem */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Top Bubble Gradient: Bright Cyan to Azure Blue */}
            <linearGradient id="sm-top-gradient" x1="40" y1="20" x2="180" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D2FF" />
              <stop offset="50%" stopColor="#0088FF" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>

            {/* Bottom Bubble Gradient: Royal Blue to Vivid Violet Purple */}
            <linearGradient id="sm-bottom-gradient" x1="40" y1="130" x2="185" y2="185" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="40%" stopColor="#4F46E5" />
              <stop offset="85%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>

            {/* Audio Wave Gradient */}
            <linearGradient id="sm-wave-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>

            {/* Subtle Drop Shadow for Mic & Elements */}
            <filter id="sm-shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* 1. TOP CHAT BUBBLE (UPPER 'S' LOOP) */}
          <path
            d="M 52 116
               C 38 98 34 74 44 48
               C 56 22 90 14 132 14
               C 168 14 186 28 186 58
               C 186 86 160 102 124 102
               C 96 102 72 108 56 116
               C 54 117 53 117 52 116 Z"
            fill="url(#sm-top-gradient)"
          />

          {/* 2. THREE WHITE CHAT DOTS INSIDE TOP BUBBLE */}
          <circle cx="104" cy="52" r="5.5" fill="#FFFFFF" />
          <circle cx="122" cy="52" r="5.5" fill="#FFFFFF" />
          <circle cx="140" cy="52" r="5.5" fill="#FFFFFF" />

          {/* 3. BOTTOM CHAT BUBBLE (LOWER 'S' LOOP WITH TAIL) */}
          <path
            d="M 148 106
               C 164 122 170 144 158 168
               C 156 172 152 176 150 186
               C 146 195 142 196 134 188
               L 130 184
               C 114 190 92 190 68 188
               C 40 186 24 172 24 150
               C 24 124 50 108 86 108
               C 110 108 132 102 148 106 Z"
            fill="url(#sm-bottom-gradient)"
          />

          {/* 4. CIRCULAR CENTER NEGATIVE SPACE WITH SOFT WHITE BACKDROP */}
          <circle cx="106" cy="118" r="42" fill="#FFFFFF" filter="url(#sm-shadow)" />

          {/* 5. AUDIO SOUND WAVE BARS (FLANKING THE MIC) */}
          {/* Left Bars */}
          <rect x="74" y="112" width="4.5" height="12" rx="2.25" fill="url(#sm-wave-gradient)" />
          <rect x="83" y="104" width="5" height="28" rx="2.5" fill="url(#sm-wave-gradient)" />

          {/* Right Bars */}
          <rect x="124" y="104" width="5" height="28" rx="2.5" fill="url(#sm-wave-gradient)" />
          <rect x="133" y="112" width="4.5" height="12" rx="2.25" fill="url(#sm-wave-gradient)" />

          {/* 6. CENTRAL MICROPHONE */}
          {/* Capsule Top */}
          <rect x="97" y="96" width="18" height="28" rx="9" fill="#0F172A" />

          {/* Cradle U-Arc */}
          <path
            d="M 91 110 C 91 123 99 129 106 129 C 113 129 121 123 121 110"
            fill="none"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Microphone Stem */}
          <line
            x1="106"
            y1="129"
            x2="106"
            y2="138"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Microphone Base Plate */}
          <line
            x1="97"
            y1="138"
            x2="115"
            y2="138"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ======================================================== */}
      {/* TYPOGRAPHY & BRAND WORDMARK */}
      {/* ======================================================== */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black ${titleSize} tracking-tight text-slate-900 dark:text-white`}>
            Speak
            <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Meet
            </span>
          </span>
          {/* Live Audio Radar Beacon */}
          <span className="relative flex h-2 w-2" title="Live audio active">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>

        {showTagline && (
          <span
            className={`${taglineSize} font-bold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-500 mt-0.5 leading-none`}
          >
            Live Audio Community
          </span>
        )}
      </div>
    </div>
  );
};
