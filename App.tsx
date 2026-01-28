
import React, { useState, useEffect } from 'react';
import { User, UserRole, Coach } from './types';
import Header from './components/Header';
import CoachCard from './components/CoachCard';
import { getSmartMatch } from './services/geminiService';

// Mock Data
const MOCK_COACHES: Coach[] = [
  {
    id: 'c1',
    name: 'Selamawit T.',
    email: 'selam@example.com',
    role: UserRole.COACH,
    avatar: 'https://picsum.photos/seed/selam/400/400',
    bio: 'Expert in cross-cultural relationship dynamics and traditional Habesha etiquette.',
    expertise: ['Cultural Values', 'Family Dynamics', 'Communication'],
    languages: ['Amharic', 'English'],
    rating: 4.9,
    reviewsCount: 124,
    hourlyRate: 85,
    specialties: 'Blending modern dating with traditional Ethiopian family values.'
  },
  {
    id: 'c2',
    name: 'Eden B.',
    email: 'eden@example.com',
    role: UserRole.COACH,
    avatar: 'https://picsum.photos/seed/eden/400/400',
    bio: 'Helping modern men navigate the complexities of dating professional Ethiopian women.',
    expertise: ['Confidence', 'Professional Dating', 'Style'],
    languages: ['Amharic', 'English', 'Tigrinya'],
    rating: 4.8,
    reviewsCount: 89,
    hourlyRate: 110,
    specialties: 'High-value dating and lifestyle coaching for the diaspora.'
  },
  {
    id: 'c3',
    name: 'Marta G.',
    email: 'marta@example.com',
    role: UserRole.COACH,
    avatar: 'https://picsum.photos/seed/marta/400/400',
    bio: 'Psychologist and relationship mentor focusing on deep emotional connection.',
    expertise: ['Attachment styles', 'Emotional Intelligence'],
    languages: ['Amharic', 'English', 'French'],
    rating: 5.0,
    reviewsCount: 45,
    hourlyRate: 95,
    specialties: 'Emotional safety and building long-term marital foundations.'
  }
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<string>('landing');
  const [aiMatchLoading, setAiMatchLoading] = useState(false);
  const [matchResult, setMatchResult] = useState<string | null>(null);
  const [matchQuery, setMatchQuery] = useState('');

  const handleLogin = (role: UserRole) => {
    const mockUser: User = {
      id: role === UserRole.COACH ? 'coach_123' : 'customer_456',
      name: role === UserRole.COACH ? 'Coach Selam' : 'Abebe B.',
      email: role === UserRole.COACH ? 'selam@coach.com' : 'abebe@client.com',
      role: role,
      avatar: `https://i.pravatar.cc/150?u=${role}`,
      bio: 'Ready to connect and grow.'
    };
    setCurrentUser(mockUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('landing');
    setMatchResult(null);
  };

  const handleAiMatch = async () => {
    if (!matchQuery.trim()) return;
    setAiMatchLoading(true);
    try {
      const result = await getSmartMatch(matchQuery, MOCK_COACHES);
      setMatchResult(result);
    } catch (err) {
      console.error(err);
      setMatchResult("Our AI Matchmaker is taking a coffee break. Please try again soon!");
    } finally {
      setAiMatchLoading(false);
    }
  };

  const renderLanding = () => (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          alt="Ethiopian Landscape"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Master the Art of <span className="text-emerald-400">Habesha</span> Connection
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
            Connecting high-potential men with elite Ethiopian female dating coaches. Navigate cultural nuances with grace, confidence, and wisdom.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setView('signup')}
              className="px-10 py-4 bg-emerald-600 text-white rounded-full text-lg font-bold hover:bg-emerald-700 transition shadow-xl hover:scale-105"
            >
              Get Started
            </button>
            <button 
              onClick={() => setView('coaches')}
              className="px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full text-lg font-bold hover:bg-white/20 transition"
            >
              Browse Coaches
            </button>
          </div>
        </div>
      </section>

      {/* AI Matchmaker Hook */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="bg-gradient-to-r from-emerald-900 to-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Find Your Perfect Mentor</h2>
            <p className="text-emerald-100 mb-8">Tell our AI what you're looking for, and we'll suggest the best coach for your specific needs and cultural background.</p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                value={matchQuery}
                onChange={(e) => setMatchQuery(e.target.value)}
                placeholder="e.g., I'm a diaspora professional struggling with family expectations..."
                className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-emerald-200/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button 
                onClick={handleAiMatch}
                disabled={aiMatchLoading}
                className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-400 transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {aiMatchLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Match Me
                  </>
                )}
              </button>
            </div>
            
            {matchResult && (
              <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl text-emerald-50 animate-fade-in">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  AI Recommendation
                </h4>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{matchResult}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Cultural Wisdom</h3>
          <p className="text-slate-500">Go beyond generic advice. Our coaches understand the specific values and expectations of the Ethiopian community.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h3 className="text-xl font-bold mb-3">100% Confidential</h3>
          <p className="text-slate-500">Discreet, professional, and private sessions. Your personal journey stays between you and your coach.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Proven Results</h3>
          <p className="text-slate-500">Join hundreds of successful men who have found lasting love and built stronger families with our guidance.</p>
        </div>
      </section>
    </div>
  );

  const renderDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="text-center">
              <img src={currentUser?.avatar} className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-emerald-50" />
              <h2 className="font-bold text-lg">{currentUser?.name}</h2>
              <p className="text-xs text-slate-400 uppercase tracking-widest">{currentUser?.role}</p>
            </div>
            <nav className="space-y-2">
              <button className="w-full text-left px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 font-bold">Overview</button>
              <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50">Messages</button>
              <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50">Sessions</button>
              <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50">Settings</button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Welcome back!</h1>
            {currentUser?.role === UserRole.CUSTOMER && (
              <button className="px-6 py-2 bg-emerald-600 text-white rounded-full font-bold shadow-md hover:bg-emerald-700 transition">
                Book a Session
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Total Sessions</h3>
              <p className="text-4xl font-bold text-slate-800">12</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Active Chats</h3>
              <p className="text-4xl font-bold text-slate-800">3</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Minutes Coached</h3>
              <p className="text-4xl font-bold text-slate-800">720</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold">Recommended Coaches</h3>
              <button onClick={() => setView('coaches')} className="text-xs text-emerald-600 font-bold hover:underline">View All</button>
            </div>
            <div className="grid sm:grid-cols-2 p-6 gap-6">
              {MOCK_COACHES.slice(0, 2).map(coach => (
                <CoachCard key={coach.id} coach={coach} onBook={() => {}} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCoaches = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-4">Our Elite Coaches</h1>
        <p className="text-slate-500">Hand-picked professionals with years of experience in relationship coaching and cultural mentorship.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_COACHES.map(coach => (
          <CoachCard key={coach.id} coach={coach} onBook={() => {}} />
        ))}
      </div>
    </div>
  );

  const renderAuth = (type: 'login' | 'signup') => (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
        <h2 className="text-3xl font-bold mb-2 text-center">{type === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="text-slate-500 text-center mb-8">Choose your path to begin</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            onClick={() => handleLogin(UserRole.CUSTOMER)}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition group"
          >
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <span className="font-bold text-slate-700">Client</span>
          </button>
          <button 
            onClick={() => handleLogin(UserRole.COACH)}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition group"
          >
            <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-white transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            </div>
            <span className="font-bold text-slate-700">Coach</span>
          </button>
        </div>

        <div className="space-y-4">
          <input type="email" placeholder="Email Address" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <input type="password" placeholder="Password" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition">
            Continue with Email
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Header user={currentUser} onLogout={handleLogout} onNavigate={setView} />
      
      <main className="animate-fade-in">
        {view === 'landing' && renderLanding()}
        {view === 'dashboard' && renderDashboard()}
        {view === 'coaches' && renderCoaches()}
        {view === 'login' && renderAuth('login')}
        {view === 'signup' && renderAuth('signup')}
      </main>

      {/* Persistent CTA */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => alert("Need immediate advice? Our live chat is coming soon!")}
          className="bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-700 transition transform hover:scale-110 group"
        >
          <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      </div>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-600 rounded"></div>
            <span className="font-bold text-slate-800">Habesha Coaches © 2024</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600">Terms of Service</a>
            <a href="#" className="hover:text-emerald-600">Our Methodology</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
