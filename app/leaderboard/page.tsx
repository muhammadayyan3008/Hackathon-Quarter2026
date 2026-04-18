"use client";

import React from 'react';

// --- Types ---
type LeaderboardUser = {
  rank: number;
  name: string;
  avatar: string;
  impactScore: number;
  solvedCount: number;
  category: string;
  isTop?: boolean;
};

// --- Dummy Data ---
const LEADERBOARD_DATA: LeaderboardUser[] = [
  { rank: 1, name: "Ayesha Khan", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayesha", impactScore: 2480, solvedCount: 42, category: "Full Stack", isTop: true },
  { rank: 2, name: "Hassan Ali", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan", impactScore: 2150, solvedCount: 38, category: "UI/UX Design", isTop: true },
  { rank: 3, name: "Zoya Malik", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoya", impactScore: 1920, solvedCount: 31, category: "Backend", isTop: true },
  { rank: 4, name: "Omar Farooq", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Omar", impactScore: 1560, solvedCount: 24, category: "Mobile Apps" },
  { rank: 5, name: "Sana Ahmed", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sana", impactScore: 1420, solvedCount: 19, category: "DevOps" },
  { rank: 6, name: "Bilal Sheikh", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal", impactScore: 1200, solvedCount: 15, category: "Frontend" },
];

// --- Components ---

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full bg-[#FDFBF7]/80 backdrop-blur-md border-b border-orange-100/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20 items-center">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <a href="/" className="text-xl font-bold tracking-tight text-slate-900">
            HelpHub <span className="text-indigo-600">AI</span>
          </a>
        </div>
        <div className="hidden lg:flex items-center space-x-1">
          <a href="/" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900 transition-all">Home</a>
          <a href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900 transition-all">Explore Feed</a>
          <a href="/leaderboard" className="px-4 py-2 rounded-lg text-sm font-bold text-indigo-600 transition-all">Leaderboard</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="/dashboard" className="px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 transition-all shadow-sm">
            Launch App
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const PodiumCard = ({ user }: { user: LeaderboardUser }) => (
  <div className={`relative bg-white rounded-[2.5rem] p-8 border border-orange-100/50 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-100/50 flex flex-col items-center text-center ${user.rank === 1 ? 'lg:scale-110 lg:z-10 border-indigo-200' : ''}`}>
    {user.rank === 1 && (
      <div className="absolute -top-4 bg-indigo-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
        Community Champion
      </div>
    )}
    <div className="relative mb-6">
      <div className={`w-24 h-24 rounded-full overflow-hidden border-4 ${user.rank === 1 ? 'border-indigo-600' : 'border-slate-50 shadow-inner'}`}>
        <img src={user.avatar} alt={user.name} />
      </div>
      <div className={`absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg ${user.rank === 1 ? 'bg-indigo-600' : user.rank === 2 ? 'bg-slate-400' : 'bg-orange-400'}`}>
        {user.rank}
      </div>
    </div>
    <h3 className="text-xl font-black text-slate-900 mb-1">{user.name}</h3>
    <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-4">{user.category}</p>
    <div className="grid grid-cols-2 gap-4 w-full pt-4 border-t border-slate-50">
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Impact</p>
        <p className="text-lg font-black text-slate-900">{user.impactScore}</p>
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Solved</p>
        <p className="text-lg font-black text-slate-900">{user.solvedCount}</p>
      </div>
    </div>
  </div>
);

export default function LeaderboardPage() {
  const topThree = LEADERBOARD_DATA.slice(0, 3);
  const remaining = LEADERBOARD_DATA.slice(3);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-xs font-black uppercase tracking-[0.2em] rounded-full border border-indigo-100">
            The Wall of Impact
          </span>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[0.95]">
            Recognizing the <span className="text-indigo-600">Community Heroes.</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Celebrating the most active and helpful members of HelpHub AI. Contribution is the heart of our ecosystem.
          </p>
        </div>

        {/* Podium Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 items-end">
          {/* Rank 2 */}
          <div className="order-2 md:order-1">
            <PodiumCard user={topThree[1]} />
          </div>
          {/* Rank 1 */}
          <div className="order-1 md:order-2">
            <PodiumCard user={topThree[0]} />
          </div>
          {/* Rank 3 */}
          <div className="order-3 md:order-3">
            <PodiumCard user={topThree[2]} />
          </div>
        </div>

        {/* Detailed Rankings Table */}
        <div className="bg-white rounded-[2.5rem] border border-orange-100/50 shadow-sm overflow-hidden mb-24">
          <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Detailed Rankings</h2>
            <div className="flex gap-4">
              <span className="text-xs font-bold text-slate-500">Updated: Real-time</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contributor</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expertise</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Solved</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Impact Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {remaining.map((user) => (
                  <tr key={user.rank} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-10 py-8 font-black text-slate-900 text-lg">#{user.rank}</td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-3">
                        <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`} className="w-10 h-10 rounded-full bg-slate-100 ring-2 ring-transparent group-hover:ring-indigo-100 transition-all" alt={user.name} />
                        <span className="font-bold text-slate-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <span className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-black rounded-lg border border-slate-100">
                        {user.category}
                      </span>
                    </td>
                    <td className="px-10 py-8 font-bold text-slate-600">{user.solvedCount}</td>
                    <td className="px-10 py-8 text-right font-black text-indigo-600 text-lg">{user.impactScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Motivation Card */}
        <div className="bg-slate-900 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-black text-white">Ready to climb the ranks?</h2>
            <p className="text-slate-400 max-w-xl mx-auto font-medium">
              Start contributing today by answering help requests in the explore feed. Every solved problem builds your community reputation.
            </p>
            <a href="/dashboard" className="inline-block px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-900/40 hover:bg-indigo-700 transition-all active:scale-95">
              Browse Active Requests
            </a>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-orange-100/30 text-center">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          © 2026 HelpHub AI • Modernizing Community Support
        </p>
      </footer>
    </div>
  );
}
