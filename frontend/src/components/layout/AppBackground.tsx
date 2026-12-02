import React from 'react';

/**
 * Premium Ambient Aura & Dot-Matrix Background for SpeakMate
 * Designed to give an instant "jaw-dropping" visual appeal while keeping content readable.
 * Adapts dynamically between Dark Mode (Cosmic Audio Lounge) and Light Mode (Airy Crystal Studio).
 */
export const AppBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {/* 1. Base Gradient Canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/95 to-slate-100 dark:from-[#070b14] dark:via-[#090e1a] dark:to-[#05070f] transition-colors duration-500" />

      {/* 2. Floating Aurora Glow Orbs (Fluid, organic depth) */}
      {/* Orb 1: Primary Indigo-Violet Aura (Top Left) */}
      <div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full blur-[110px] sm:blur-[140px] opacity-45 dark:opacity-40 animate-aurora-1 will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(99, 102, 241, 0.45) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 75%)',
        }}
      />

      {/* Orb 2: Emerald-Cyan Live Speaking Wave (Top Right) */}
      <div
        className="absolute top-[8%] -right-28 w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] rounded-full blur-[100px] sm:blur-[130px] opacity-40 dark:opacity-35 animate-aurora-2 will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 60% 30%, rgba(16, 185, 129, 0.35) 0%, rgba(6, 182, 212, 0.22) 50%, transparent 75%)',
        }}
      />

      {/* Orb 3: Warm Rose-Fuchsia Accent (Center-Bottom Drift) */}
      <div
        className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] sm:w-[750px] sm:h-[750px] rounded-full blur-[120px] sm:blur-[160px] opacity-35 dark:opacity-25 animate-aurora-3 will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.28) 0%, rgba(99, 102, 241, 0.18) 50%, transparent 75%)',
        }}
      />

      {/* Orb 4: Subtle Deep Amber Dawn Shimmer (Mid-Left Floating) */}
      <div
        className="absolute top-[50%] -left-40 w-[400px] h-[400px] rounded-full blur-[120px] opacity-25 dark:opacity-20 animate-aurora-2 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.25) 0%, rgba(239, 68, 68, 0.1) 60%, transparent 80%)',
        }}
      />

      {/* 3. Tech Dot-Matrix & Blueprint Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.075] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]"
        style={{
          backgroundImage: `radial-gradient(currentColor 1.2px, transparent 1.2px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* 4. Fine Grid Accents (Subtle high-tech geometry) */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035] [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
        }}
      />

      {/* 5. Top Atmospheric Horizon Light Glow (Vercel/Linear style top line glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 dark:via-indigo-400/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-14 bg-gradient-to-b from-indigo-500/15 dark:from-indigo-400/20 to-transparent blur-xl pointer-events-none" />

      {/* 6. Soft Radial Vignette for Content Focus */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none [mask-image:radial-gradient(ellipse_at_center,transparent_40%,black_100%)] opacity-20 dark:opacity-60" />
    </div>
  );
};
