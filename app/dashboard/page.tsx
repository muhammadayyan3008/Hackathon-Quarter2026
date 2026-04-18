"use client";

import React, { useState, useMemo } from 'react';

// --- Types ---
type HelpRequest = {
  id: number;
  category: string;
  tags: string[];
  title: string;
  description: string;
  skills: string[];
  interests: string[];
  userName: string;
  location: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'Solved' | 'In Progress';
  createdAt: number;
  upvotes: number;
};

// --- Dummy Data ---
const DUMMY_REQUESTS: HelpRequest[] = [
  {
    id: 1,
    category: 'Web Development',
    tags: ['Web'],
    urgency: 'High',
    status: 'Solved',
    title: "Need help making my portfolio responsive before demo day",
    description: "The navigation bar overlaps with the main content on mobile screens. I've tried media queries but something is overriding them.",
    skills: ['HTML', 'CSS', 'Tailwind', 'React'],
    interests: ['UI/UX', 'Mentorship'],
    userName: "Alex Johnson",
    location: "San Francisco",
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    upvotes: 12
  },
  {
    id: 2,
    category: 'Design',
    tags: ['Design'],
    urgency: 'Medium',
    status: 'Open',
    title: "Looking for feedback on my dashboard UI mockups",
    description: "I've created some mockups for a new SaaS product and would love to get some UX/UI feedback from the community.",
    skills: ['Figma', 'UI Design'],
    interests: ['Product Design', 'SaaS'],
    userName: "Sarah Miller",
    location: "London",
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    upvotes: 8
  },
  {
    id: 3,
    category: 'Backend',
    tags: ['Backend'],
    urgency: 'Low',
    status: 'In Progress',
    title: "Optimizing database queries for large datasets",
    description: "My SQL queries are getting slow as the table grows. Looking for advice on indexing strategies.",
    skills: ['SQL', 'PostgreSQL'],
    interests: ['Architecture', 'Performance'],
    userName: "David Chen",
    location: "Toronto",
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    upvotes: 24
  },
  {
    id: 4,
    category: 'Mobile Apps',
    tags: ['Mobile'],
    urgency: 'High',
    status: 'Open',
    title: "React Native push notifications not showing on iOS",
    description: "Notifications work perfectly on Android but fail to appear on iOS devices.",
    skills: ['React Native', 'iOS'],
    interests: ['Mobile Dev', 'Firebase'],
    userName: "Elena Rodriguez",
    location: "Madrid",
    createdAt: Date.now() - 1000 * 60 * 30,
    upvotes: 15
  }
];

// --- Components ---

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <a href="/" className="text-xl font-bold tracking-tight text-slate-900">HelpHub <span className="text-indigo-600">AI</span></a>
        </div>
        <div className="hidden md:flex items-center space-x-1">
          <a href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-bold text-indigo-600 bg-indigo-50">Dashboard</a>
          <a href="/" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-50">Home</a>
          <a href="/leaderboard" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-50">Leaderboard</a>
          <a href="/profile" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-50">Profile</a>
        </div>
        <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer ring-2 ring-transparent hover:ring-indigo-100 transition-all">
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="User Avatar" />
        </div>
      </div>
    </div>
  </nav>
);

const StatsCard = ({ label, value, subValue, color }: { label: string, value: string, subValue?: string, color: string }) => (
  <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all">
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{label}</p>
    <div className="flex items-end gap-2">
      <span className={`text-3xl font-black ${color}`}>{value}</span>
      {subValue && <span className="text-emerald-500 text-xs font-bold mb-1.5">{subValue}</span>}
    </div>
  </div>
);

export default function Dashboard() {
  const [category, setCategory] = useState('All');
  const [urgency, setUrgency] = useState('All');
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [activeInterest, setInterests] = useState('All');

  const filteredRequests = useMemo(() => {
    return DUMMY_REQUESTS.filter(req => {
      const matchCat = category === 'All' || req.category === category;
      const matchUrg = urgency === 'All' || req.urgency === urgency;
      const matchLoc = location === '' || req.location.toLowerCase().includes(location.toLowerCase());
      const matchInt = activeInterest === 'All' || req.interests.includes(activeInterest);
      const matchSearch = search === '' || 
        req.title.toLowerCase().includes(search.toLowerCase()) || 
        req.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
      
      return matchCat && matchUrg && matchLoc && matchInt && matchSearch;
    });
  }, [category, urgency, search, location, activeInterest]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Functional Stats Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatsCard label="Impact Score" value="1,240" subValue="↑12%" color="text-slate-900" />
          <StatsCard label="Requests Solved" value="18" color="text-indigo-600" />
          <StatsCard label="Help Credits" value="42" color="text-amber-500" />
          <StatsCard label="Trust Rating" value="98%" color="text-emerald-500" />
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar - Enhanced Filters */}
          <aside className="w-full lg:w-72 space-y-6">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 sticky top-24">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Refine Search</h2>

              <div className="space-y-6">
                {/* Location Search */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Location</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City or Remote..."
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                </div>

                {/* Interests Select */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Interests</label>
                  <select 
                    value={activeInterest}
                    onChange={(e) => setInterests(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none"
                  >
                    <option value="All">All Interests</option>
                    <option value="UI/UX">UI/UX Design</option>
                    <option value="Mentorship">Mentorship</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Performance">Performance</option>
                  </select>
                </div>

                {/* Urgency */}
                <div className="space-y-2">
                   <label className="text-sm font-bold text-slate-700">Urgency</label>
                   <div className="grid grid-cols-2 gap-2">
                    {['All', 'Low', 'Medium', 'High'].map(l => (
                      <button key={l} onClick={() => setUrgency(l)} className={`py-2 text-[10px] font-black uppercase rounded-lg border transition-all ${urgency === l ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500'}`}>{l}</button>
                    ))}
                   </div>
                </div>

                {/* Trending Skills Widget */}
                <div className="pt-6 border-t border-slate-50">
                  <label className="text-sm font-bold text-slate-700 block mb-4">Trending Skills</label>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'Figma', 'TypeScript', 'SQL'].map(s => (
                      <button 
                        key={s} 
                        onClick={() => setSearch(s)}
                        className={`px-3 py-1 text-[10px] font-black rounded-lg border transition-all uppercase tracking-tight ${search === s ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {setCategory('All'); setUrgency('All'); setSearch(''); setLocation(''); setInterests('All');}}
                  className="w-full text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest pt-4"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Main Feed Area */}
          <div className="flex-1 space-y-8">
            <div className="relative">
              <input 
                type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search help requests by title or skills..."
                className="w-full bg-white border border-slate-100 rounded-3xl pl-14 pr-4 py-5 text-lg outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
              />
              <svg className="w-6 h-6 text-slate-300 absolute left-5 top-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{top: '20px'}}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            <div className="space-y-6">
              {filteredRequests.length > 0 ? (
                filteredRequests.map(req => (
                  <div key={req.id} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50/50 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">{req.category}</span>
                        <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg border ${req.urgency === 'High' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>{req.urgency} Urgency</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{req.location}</span>
                    </div>
                    <a href="/detail" className="text-2xl font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors block leading-tight">{req.title}</a>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">{req.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {req.skills.map(s => <span key={s} className="px-2.5 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-md">#{s}</span>)}
                    </div>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <div className="flex items-center gap-3">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${req.userName}`} className="w-10 h-10 rounded-full bg-slate-100" alt={req.userName} />
                        <div><p className="text-sm font-black text-slate-900">{req.userName}</p><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Expert Contributor</p></div>
                      </div>
                      <a href="/detail" className="bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest py-3 px-6 rounded-xl hover:bg-indigo-600 transition-all shadow-lg active:scale-95">Open Request</a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-[2rem] p-20 text-center border border-dashed border-slate-200">
                  <p className="text-slate-400 font-bold">No requests match your current filters.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">© 2026 HelpHub AI • Modernizing Community Support</p>
      </footer>
    </div>
  );
}
