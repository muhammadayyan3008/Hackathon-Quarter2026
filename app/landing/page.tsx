"use client";

import React from 'react';

// --- Types ---
type RequestData = {
  id: number;
  tags: string[];
  title: string;
  description: string;
  skills: string[];
  userName: string;
  location: string;
  urgency: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Solved' | 'In Progress';
};

// --- Dummy Data ---
const FEATURED_REQUESTS: RequestData[] = [
  {
    id: 1,
    tags: ['Web Development', 'High', 'Solved'],
    urgency: 'High',
    status: 'Solved',
    title: "Need help making my portfolio responsive before demo day",
    description: "The navigation bar overlaps with the main content on mobile screens. I've tried media queries but something is overriding the layout.",
    skills: ['HTML', 'CSS', 'React'],
    userName: "Alex Johnson",
    location: "San Francisco, CA"
  },
  {
    id: 2,
    tags: ['Design', 'Medium', 'Open'],
    urgency: 'Medium',
    status: 'Open',
    title: "Looking for feedback on my dashboard UI mockups",
    description: "I've created some mockups for a new SaaS product and would love to get some UX/UI feedback from the community.",
    skills: ['Figma', 'UI Design'],
    userName: "Sarah Miller",
    location: "London, UK"
  },
  {
    id: 3,
    tags: ['Backend', 'Low', 'In Progress'],
    urgency: 'Low',
    status: 'In Progress',
    title: "Optimizing database queries for large datasets",
    description: "My SQL queries are getting slow as the table grows. Looking for advice on indexing strategies.",
    skills: ['SQL', 'PostgreSQL'],
    userName: "David Chen",
    location: "Toronto, ON"
  }
];

// --- Sub-components ---

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full bg-[#FDFBF7]/80 backdrop-blur-md border-b border-orange-100/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20 items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            HelpHub <span className="text-indigo-600">AI</span>
          </span>
        </div>

        {/* Menu */}
        <div className="hidden lg:flex items-center space-x-1">
          {['Home', 'Explore', 'Leaderboard', 'AI Center'].map((item) => (
            <a 
              key={item}
              href="#" 
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                item === 'Home' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Live signals
          </button>
          <button className="px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 transition-all shadow-sm">
            Join the platform
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const StatsCard = ({ label, value }: { label: string, value: string }) => (
  <div className="bg-white px-6 py-4 rounded-2xl border border-orange-100/50 shadow-sm flex flex-col">
    <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-1">{label}</span>
    <span className="text-2xl font-black text-slate-900">{value}</span>
  </div>
);

const RequestCard = ({ item }: { item: RequestData }) => (
  <div className="bg-white rounded-[2rem] p-8 border border-orange-100/50 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/40 transition-all duration-500 group">
    <div className="flex flex-wrap gap-2 mb-6">
      {item.tags.map(tag => (
        <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
          {tag}
        </span>
      ))}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors leading-snug">
      {item.title}
    </h3>
    <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-2">
      {item.description}
    </p>
    <div className="flex flex-wrap gap-1.5 mb-8">
      {item.skills.map(skill => (
        <span key={skill} className="px-2.5 py-1 bg-indigo-50/50 text-indigo-600 text-[11px] font-bold rounded-md">
          {skill}
        </span>
      ))}
    </div>
    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-orange-50 border border-orange-100 overflow-hidden">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.userName}`} alt="Avatar" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">{item.userName}</p>
          <p className="text-[10px] text-slate-400 font-medium">{item.location}</p>
        </div>
      </div>
      <button className="px-5 py-2.5 bg-slate-50 text-slate-900 text-xs font-bold rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
        Open details
      </button>
    </div>
  </div>
);

// --- Main Landing Page ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-10">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-xs font-black uppercase tracking-[0.2em] rounded-full border border-indigo-100">
                AI-Driven Community Support
              </span>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[0.95]">
                Find help faster. Become help <span className="text-indigo-600">that matters.</span>
              </h1>
              <p className="text-slate-500 text-lg lg:text-xl font-medium leading-relaxed max-w-lg">
                The ecosystem where human expertise meets AI intelligence to solve technical challenges in real-time.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95">
                Open product demo
              </button>
              <button className="px-8 py-4 bg-white text-slate-900 font-black rounded-2xl border border-orange-100 hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
                Post a request
              </button>
            </div>

            <div className="flex gap-4 sm:gap-6">
              <StatsCard label="Members" value="384+" />
              <StatsCard label="Requests" value="72+" />
              <StatsCard label="Solved" value="69+" />
            </div>
          </div>

          {/* Right Side - Dark Card */}
          <div className="relative">
            <div className="bg-slate-900 rounded-[3rem] p-10 lg:p-14 shadow-2xl shadow-indigo-900/20 relative overflow-hidden group">
              {/* Decorative Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-indigo-500/20 transition-all duration-700"></div>
              
              <div className="relative z-10 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight">
                    More than a form. More like <span className="text-indigo-400">an ecosystem.</span>
                  </h2>
                  <p className="text-slate-400 font-medium">
                    Our platform analyzes context, skills, and urgency to match the right request with the right human.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    { title: 'AI request intelligence', desc: 'Predictive tagging and urgency analysis', icon: '🧠' },
                    { title: 'Community trust graph', desc: 'Verified peer-to-peer reputation system', icon: '🕸️' }
                  ].map((f, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm flex items-start gap-4">
                      <span className="text-2xl">{f.icon}</span>
                      <div>
                        <p className="text-white font-bold text-sm">{f.title}</p>
                        <p className="text-slate-500 text-xs">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                  
                  <div className="bg-indigo-600/20 border border-indigo-500/30 p-6 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-indigo-300 font-black text-[10px] uppercase tracking-widest mb-1">Current Platform Health</p>
                      <p className="text-white font-black text-2xl">Trust 100%</p>
                    </div>
                    <div className="w-12 h-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Flow Section */}
      <section className="bg-white py-24 border-y border-orange-100/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
              From struggling alone to solving together
            </h2>
            <p className="text-slate-500 font-medium">The simplest way to unblock your workflow and contribute to others.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Ask for help clearly', desc: 'Our AI helps you refine your request for maximum clarity and reach.', icon: '✍️' },
              { title: 'Discover the right people', desc: 'Automated matching connects you with vetted community experts.', icon: '🔍' },
              { title: 'Track real contribution', desc: 'Every solved request builds your global trust and reputation score.', icon: '📊' }
            ].map((card, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-[#FDFBF7] border border-orange-100/50 hover:border-indigo-200 transition-all text-center">
                <span className="text-4xl mb-6 block">{card.icon}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Requests Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col sm:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              Community problems currently in motion
            </h2>
            <p className="text-slate-500 font-medium">Real-time requests awaiting your expertise.</p>
          </div>
          <button className="px-6 py-3 bg-white text-slate-900 font-bold rounded-xl border border-orange-100 hover:bg-slate-50 transition-all shadow-sm">
            View full feed
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_REQUESTS.map(req => <RequestCard key={req.id} item={req} />)}
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-orange-100/30">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale opacity-50">
             <div className="w-6 h-6 bg-slate-400 rounded-lg"></div>
             <span className="text-sm font-bold tracking-tight text-slate-600">HelpHub AI</span>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
            © 2026 HelpHub AI • Modernizing Community Support
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-900 text-xs font-bold transition-colors">Twitter</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 text-xs font-bold transition-colors">Discord</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 text-xs font-bold transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
