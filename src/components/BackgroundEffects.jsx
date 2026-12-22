import React from 'react';

export default function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base gradient canvas */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 dark:from-[#050816] dark:via-[#070d22] dark:to-[#09081e]" />

      {/* Subtle drifting radial glow orbs */}
      <div className="animate-float-slow absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-blue-400/20 blur-[110px] dark:bg-blue-600/20" />
      <div className="animate-float-slow-reverse absolute -right-28 top-1/4 h-[30rem] w-[30rem] rounded-full bg-indigo-400/18 blur-[120px] dark:bg-purple-600/18" />
      <div className="animate-float-slow absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-[120px] dark:bg-indigo-600/16" />

      {/* Subtle architectural grid overlay */}
      <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]" />
    </div>
  );
}
