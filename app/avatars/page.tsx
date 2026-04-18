"use client";

import React from 'react';

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full bg-[#FDFBF7]/80 backdrop-blur-md border-b border-orange-100/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20 items-center">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <a href="/" className="text-xl font-bold tracking-tight text-slate-900">
            HelpHub <span className="text-indigo-600">AI</span>
          </a>
        </div>
        <div className="hidden lg:flex items-center space-x-1">
          <a href="/" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Home</a>
          <a href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Dashboard</a>
          <a href="/profile" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Profile</a>
          <a href="/avatars" className="px-4 py-2 rounded-lg text-sm font-bold text-indigo-600 bg-indigo-50">Avatar Gallery</a>
        </div>
      </div>
    </div>
  </nav>
);

export default function AvatarGallery() {
  const seeds = ["Ayan", "Felix", "Leo", "Zain", "Kian", "Omar", "Rayyan", "Sam"];
  
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-5xl font-black text-slate-900 tracking-tight">
            Pick Your <span className="text-indigo-600">Perfect Avatar</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Every style below is set to the "Hello/Wave" gesture. Choose the one that looks most like you!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {seeds.map((seed) => (
            <div key={seed} className="group bg-white rounded-[2.5rem] p-8 border border-orange-100/50 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-center">
              <div className="w-32 h-32 mx-auto rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 p-2 mb-6 group-hover:scale-110 transition-transform">
                <img 
                  src={`https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&gesture=wave`} 
                  alt={`Avatar ${seed}`} 
                  className="w-full h-full"
                />
              </div>
              <p className="font-black text-slate-900 mb-2 uppercase tracking-widest text-xs">Style: {seed}</p>
              <button 
                onClick={() => alert(`You selected Style: ${seed}! I will update your profile with this look.`)}
                className="w-full py-3 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-600 transition-all active:scale-95"
              >
                Select This
              </button>
            </div>
          ))}
        </div>

        {/* Alternative Styles */}
        <div className="mt-24">
           <h2 className="text-2xl font-black text-slate-900 mb-10 text-center uppercase tracking-widest">Other Professional Styles</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "The Adventurer", url: "adventurer", seed: "Ayan" },
                { name: "Modern Minimal", url: "miniavs", seed: "Felix" },
                { name: "Pixel Art", url: "pixel-art", seed: "Ayan" }
              ].map((style) => (
                <div key={style.name} className="bg-white rounded-[2rem] p-8 border border-orange-100/50 flex items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 p-1">
                    <img src={`https://api.dicebear.com/7.x/${style.url}/svg?seed=${style.seed}`} alt={style.name} />
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-sm">{style.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Premium Look</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-orange-100/30 text-center">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          © 2026 HelpHub AI • Custom Identity System
        </p>
      </footer>
    </div>
  );
}
