"use client";

import React from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="w-full bg-white/70 backdrop-blur-md border-b border-orange-100/50 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            HelpHub <span className="text-indigo-600">AI</span>
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <a href="/" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Home</a>
          <a href="/dashboard" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Dashboard</a>
          <a href="/leaderboard" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Leaderboard</a>
          <a href="/profile" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Profile</a>
          <div className="w-8 h-8 rounded-full bg-orange-100 border border-orange-200"></div>
        </div>
      </div>
    </div>
  </nav>
);

const HeroSection = () => (
  <section className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 md:p-12 shadow-2xl shadow-indigo-900/20 mb-8">
    {/* Background Decorative Elements */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

    <div className="relative z-10 max-w-4xl">
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-bold uppercase tracking-widest mb-6 backdrop-blur-md border border-white/10">
        Request Detail
      </span>
      
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="px-3 py-1 rounded-md bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">Career</span>
        <span className="px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">Low Urgency</span>
        <span className="px-3 py-1 rounded-md bg-slate-500/20 text-slate-400 text-xs font-bold border border-slate-500/30 italic">Solved</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-[1.15] tracking-tight">
        Need mock interview support for <span className="text-indigo-400">internship applications</span>
      </h1>
      
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
        I'm applying for Frontend Engineering internships and feeling nervous about the technical rounds. Looking for someone to run a 45-min mock session focusing on React and System Design basics.
      </p>
    </div>
  </section>
);

const SummaryCard = () => (
  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
        <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      </div>
      <div>
        <h2 className="text-lg font-bold text-slate-900">AI Summary</h2>
        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">HelpHub AI Engine</p>
      </div>
    </div>
    
    <p className="text-slate-600 leading-relaxed mb-6">
      The requester is seeking a technical mentor for interview preparation. The focus is on frontend technologies, specifically React and basic architecture. This request is ideal for intermediate or senior engineers who enjoy teaching and giving back to the community.
    </p>

    <div className="flex flex-wrap gap-2">
      {['Interview Prep', 'Career', 'Frontend'].map(tag => (
        <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold rounded-lg border border-slate-100">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const ActionsCard = () => (
  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
    <h2 className="text-lg font-bold text-slate-900 mb-6">Actions</h2>
    <div className="flex flex-col gap-3">
      <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        I can help
      </button>
      <button className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-4 rounded-2xl border border-slate-100 transition-all active:scale-[0.98]">
        Mark as solved
      </button>
    </div>
  </div>
);

const RequesterCard = () => (
  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
    <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Requester</h2>
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 font-black text-xl">
        FA
      </div>
      <div>
        <p className="font-bold text-slate-900 text-lg">Fahad Ahmed</p>
        <p className="text-sm text-slate-500 font-medium">Aspiring Frontend Developer</p>
      </div>
    </div>
  </div>
);

const HelpersList = () => {
  const helpers = [
    { name: 'Ayesha Khan', initials: 'AK', skills: 'Figma, UI/UX', trust: '100%', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Hassan Ali', initials: 'HA', skills: 'React, Node.js', trust: '88%', color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Zoya Malik', initials: 'ZM', skills: 'Career Coaching', trust: '95%', color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
      <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">People ready to support</h2>
      <div className="space-y-6">
        {helpers.map((helper, idx) => (
          <div key={idx} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${helper.color} flex items-center justify-center font-bold text-xs border border-white shadow-sm ring-2 ring-slate-50`}>
                {helper.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{helper.name}</p>
                <p className="text-[11px] text-slate-400 font-medium">{helper.skills}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[10px] font-black rounded border border-slate-100">
                TRUST {helper.trust}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function RequestDetail() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <HeroSection />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Wider) */}
          <div className="lg:col-span-8 space-y-8">
            <SummaryCard />
            <ActionsCard />
          </div>

          {/* Right Column (Narrow) */}
          <div className="lg:col-span-4 space-y-8">
            <RequesterCard />
            <HelpersList />
            
            {/* Quick Tips or Stats (Bonus) */}
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
              <h3 className="font-black text-lg mb-2">Pro Tip</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-4">
                Helpers with a trust score above 90% typically respond within 2 hours.
              </p>
              <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-[0.2em]">HelpHub AI © 2026 • Modernizing Community Support</p>
      </footer>
    </div>
  );
}
