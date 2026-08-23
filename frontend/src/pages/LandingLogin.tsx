import React from 'react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const LandingLogin: React.FC = () => {
  const { login } = useDrishtiStore();

  return (
    <div className="relative min-h-screen bg-black text-white font-sans antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white">
      
      {/* Background Video */}
      <div className="fixed inset-0 z-0 overflow-hidden bg-black">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Page Layout Container */}
      <div className="relative z-10 grid grid-rows-[auto_1fr_auto] min-h-screen">
        
        {/* Header */}
        <header className="grid grid-cols-[1fr_auto_1fr] items-center px-10 py-6">
          <div className="flex items-center gap-2 font-semibold text-base tracking-tight justify-self-start text-white font-sans">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <g transform="rotate(-30 12 12)">
                <circle cx="7.3" cy="3.2" r="1.45" />
                <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
                <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
                <circle cx="16.7" cy="20.8" r="1.45" />
              </g>
            </svg>
            <span>Vesper<span className="font-normal opacity-70">.ai</span></span>
            <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40 ml-2">
              BEL • DRISHTI
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-2 justify-self-center">
            {['Benefits', 'How It Works', 'FAQs', 'Pricing'].map((item) => (
              <span 
                key={item} 
                className="h-10 px-4 rounded-md border border-[#C6C6C6]/50 bg-gradient-to-r from-[#050505] via-[#2A2A2A] to-[#4A4A4A] text-slate-200 text-xs flex items-center justify-center cursor-pointer hover:border-slate-200 transition"
              >
                {item}
              </span>
            ))}
          </nav>

          <button
            onClick={login}
            className="justify-self-end h-10 px-5 rounded-md bg-gradient-to-b from-white via-slate-100 to-slate-300 text-slate-950 text-xs font-semibold hover:from-white hover:to-slate-100 transition shadow-lg"
          >
            Start for Free
          </button>
        </header>

        {/* Hero Copy */}
        <main className="flex items-end justify-center px-6 pb-20 text-center">
          <div className="max-w-[860px] w-full flex flex-col items-center space-y-5">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-gradient-to-r from-[#7D7D7D] via-[#2A2A2A] to-[#0A0A0A] text-slate-100 text-xs tracking-tight shadow">
              <svg className="w-4 h-4 text-white filter drop-shadow-[0_0_3px_rgba(255,255,255,0.45)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
              </svg>
              <span>Operational AI Infrastructure</span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-tight font-sans">
              Train <em className="font-serif italic font-normal text-slate-400">AI agents</em> on your
              <br />
              workflows in minutes.
            </h1>

            {/* Lede */}
            <p className="max-w-[470px] text-slate-400 text-sm md:text-base font-normal leading-relaxed">
              Deploy adaptive AI agents that learn, execute, and scale operational tasks across your business.
            </p>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={login}
                className="h-11 px-6 rounded-md bg-gradient-to-b from-white via-slate-100 to-slate-300 text-slate-950 text-xs font-semibold hover:from-white hover:to-slate-100 transition shadow-xl"
              >
                Start for Free
              </button>

              <button
                onClick={login}
                className="h-11 px-6 rounded-md border border-[#C6C6C6]/50 bg-black/50 backdrop-blur-md text-white text-xs font-medium hover:border-slate-300 transition shadow-lg"
              >
                See it in action
              </button>
            </div>
          </div>
        </main>

        {/* Stats Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-6 px-16 py-8 text-xs text-slate-300">
          <div className="flex items-center gap-3 font-mono">
            <span className="w-5 h-5 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-white">⚙️</span>
            <span>4.2M+ workflows automated</span>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span className="w-5 h-5 rounded bg-white text-slate-950 flex items-center justify-center font-bold">↓</span>
            <span>92% reduction in manual operations</span>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span className="w-8 h-5 rounded bg-orange-600 text-white flex items-center justify-center font-bold text-[10px]">180+</span>
            <span>180+ operational teams onboarded</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
