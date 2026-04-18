"use client";

import React from 'react';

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
          <a href="/" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Home</a>
          <a href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Dashboard</a>
          <a href="/leaderboard" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-900">Leaderboard</a>
          <a href="/profile" className="px-4 py-2 rounded-lg text-sm font-bold text-indigo-600 bg-indigo-50">Profile</a>
        </div>
        <div className="w-10 h-10 rounded-full border-2 border-indigo-100 p-0.5">
           <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Ayan" className="rounded-full bg-slate-100" alt="Ayan Adnan" />
        </div>
      </div>
    </div>
  </nav>
);

export default function ProfilePage() {
  const user = {
    name: "Ayan Adnan",
    role: "Senior Frontend Engineer & Community Mentor",
    location: "Karachi, Pakistan",
    trustScore: "99.8%",
    impactScore: "4,820",
    solved: 124,
    credits: 850,
    about: "Passionate developer focused on building scalable React applications and helping early-career engineers unblock their technical hurdles. Specializing in Web Performance and System Design.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Node.js"],
    achievements: [
      { title: "First 100 Solved", icon: "🏆", date: "Jan 2026" },
      { title: "Top Mentor", icon: "⭐", date: "Feb 2026" },
      { title: "Clean Code King", icon: "✨", date: "Mar 2026" }
    ],
    recentActivity: [
      { id: 1, title: "Fixed React Native Push Notifications for iOS", date: "2 hours ago", points: "+50" },
      { id: 2, title: "Optimized PostgreSQL indexing strategy", date: "1 day ago", points: "+120" },
      { id: 3, title: "Resolved Tailwind configuration conflict", date: "3 days ago", points: "+30" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        {/* Profile Header Card */}
        <section className="bg-slate-900 rounded-[3rem] p-8 md:p-14 relative overflow-hidden shadow-2xl shadow-indigo-900/20 mb-12 text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            {/* Large Avatar */}
            <div className="relative">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-[3rem] bg-indigo-600/20 border-4 border-indigo-500/30 overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400" alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-emerald-500 text-white font-black text-xs px-5 py-2.5 rounded-2xl shadow-xl border-4 border-slate-900 uppercase tracking-widest">
                VERIFIED
              </div>
            </div>

            <div className="text-center md:text-left flex-1 space-y-4">
              <div className="space-y-1">
                <h1 className="text-4xl md:text-5xl font-black tracking-tight">{user.name}</h1>
                <p className="text-indigo-400 font-bold text-lg">{user.role}</p>
              </div>
              <p className="text-slate-400 text-sm font-medium flex items-center justify-center md:justify-start gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                {user.location}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                  Edit Profile
                </button>
                <button className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border border-white/10">
                  Share Impact
                </button>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-md text-center min-w-[200px]">
              <p className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Community Trust</p>
              <p className="text-4xl font-black">{user.trustScore}</p>
              <div className="h-1.5 w-full bg-white/10 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-indigo-500 w-[99.8%] shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: About & Skills */}
          <div className="lg:col-span-8 space-y-10">
            {/* About Card */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-tight">About Me</h2>
              <p className="text-slate-500 text-lg leading-relaxed font-medium">
                {user.about}
              </p>
            </div>

            {/* Recent Activity Card */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Wall of Solutions</h2>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">View All</span>
              </div>
              <div className="space-y-6">
                {user.recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center justify-between p-6 rounded-3xl bg-[#FDFBF7] border border-orange-100/30 group hover:border-indigo-200 transition-all cursor-pointer">
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{activity.title}</p>
                      <p className="text-xs text-slate-400 font-medium">{activity.date} • HelpHub Community</p>
                    </div>
                    <span className="text-emerald-500 font-black text-sm">{activity.points}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Stats & Achievements */}
          <div className="lg:col-span-4 space-y-10">
            {/* Stats Breakdown */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm grid grid-cols-2 gap-8">
               <div className="col-span-2 pb-4 border-b border-slate-50">
                  <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Impact Metrics</h2>
               </div>
               <div>
                  <p className="text-2xl font-black text-slate-900">{user.solved}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requests Solved</p>
               </div>
               <div>
                  <p className="text-2xl font-black text-slate-900">{user.credits}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Help Credits</p>
               </div>
               <div className="col-span-2 pt-4">
                  <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Global Rank</p>
                    <p className="text-xl font-black text-indigo-900">#42 Worldwide</p>
                  </div>
               </div>
            </div>

            {/* Technical Stack */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm">
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Expertise Stack</h2>
              <div className="flex flex-wrap gap-2">
                {user.skills.map(skill => (
                  <span key={skill} className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl shadow-lg shadow-slate-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements Card */}
            <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-indigo-200">
               <h2 className="text-sm font-black text-indigo-200 uppercase tracking-[0.2em] mb-8">Achievements</h2>
               <div className="space-y-6">
                  {user.achievements.map((ach, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl border border-white/10">
                        {ach.icon}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{ach.title}</p>
                        <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">{ach.date}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-orange-100/30 text-center">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          © 2026 HelpHub AI • Personalized Member Profile
        </p>
      </footer>
    </div>
  );
}
