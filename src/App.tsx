import React, { useState } from 'react';
import { Globe as GlobeIcon, Search, User, ArrowLeft, Plus, Minus, Compass, Send, MessageSquare, Calendar, Camera, Languages, BookOpen, Video, VideoOff, Mic, MicOff, X } from 'lucide-react';
import Globe from './components/Globe';
import { ProfileCard, LanguageSkill } from './components/UI';
import { motion, AnimatePresence } from 'motion/react';

type View = 'landing' | 'register' | 'globe';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showVideoCall, setShowVideoCall] = useState(false);

  const renderVideoCall = () => (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-4xl aspect-video bg-zinc-900 neo-border shadow-neo-blue relative overflow-hidden">
        {/* Remote Video (Placeholder) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 neo-border bg-primary/20 mx-auto mb-4 flex items-center justify-center">
              <User size={64} className="text-primary animate-pulse" />
            </div>
            <p className="text-white font-black uppercase italic tracking-widest">Connecting to {selectedUser?.name}...</p>
          </div>
        </div>

        {/* Local Video (Self) */}
        <div className="absolute bottom-6 right-6 w-48 aspect-video bg-zinc-800 neo-border shadow-neo-pink overflow-hidden">
          <div className="w-full h-full flex items-center justify-center bg-slate-700">
            <Camera size={24} className="text-white/50" />
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button className="pop-button size-12 bg-white flex items-center justify-center hover:bg-slate-100"><Mic size={20} /></button>
          <button className="pop-button size-12 bg-white flex items-center justify-center hover:bg-slate-100"><Video size={20} /></button>
          <button 
            onClick={() => setShowVideoCall(false)}
            className="pop-button h-12 px-8 bg-red-500 text-white font-black uppercase italic"
          >
            End Call
          </button>
        </div>

        <button 
          onClick={() => setShowVideoCall(false)}
          className="absolute top-6 right-6 size-10 bg-white neo-border flex items-center justify-center hover:bg-accent transition-colors"
        >
          <X size={24} />
        </button>
      </div>
    </motion.div>
  );

  const renderLanding = () => (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
    >
      <div className="inline-flex items-center justify-center p-4 mb-6 bg-accent neo-border shadow-neo-pink transform -rotate-3">
        <GlobeIcon size={48} className="text-black" />
      </div>
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-black uppercase italic leading-none mb-4">
        <span className="text-primary">GLOBAL</span> <br />
        <span className="text-secondary drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">FRIENDS</span>
      </h1>
      <p className="max-w-md mx-auto text-lg font-bold text-black mb-12 leading-tight">
        Incontra persone da tutto il mondo e migliora le tue lingue parlando davvero.
      </p>
      
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button 
          onClick={() => setView('register')}
          className="w-full py-5 bg-secondary text-black font-black uppercase italic text-xl neo-border shadow-neo-yellow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          INIZIA ORA
        </button>
        <button 
          onClick={() => setView('globe')}
          className="w-full py-4 bg-white text-black font-black uppercase text-sm neo-border hover:bg-slate-50 transition-colors"
        >
          ESPLORA IL GLOBO
        </button>
      </div>
    </motion.div>
  );

  const renderRegister = () => (
    <motion.div 
      initial={{ x: 100, opacity: 0 }} 
      animate={{ x: 0, opacity: 1 }} 
      exit={{ x: -100, opacity: 0 }}
      className="max-w-2xl mx-auto px-6 py-12"
    >
      <header className="flex items-center gap-4 mb-12">
        <button onClick={() => setView('landing')} className="pop-button size-12 bg-accent flex items-center justify-center">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-4xl font-black italic uppercase text-black tracking-tighter">Profilo</h2>
      </header>

      <div className="pop-card relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 p-2 bg-secondary text-black font-bold text-[10px] uppercase border-l-2 border-b-2 border-black">
          Step 01: Profile
        </div>
        
        <div className="flex flex-col items-center mb-10">
          <div className="relative group cursor-pointer">
            <div className="w-36 h-36 neo-border bg-slate-100 flex items-center justify-center overflow-hidden shadow-neo-pink transform hover:scale-105 transition-transform">
              <Camera size={40} className="text-slate-400" />
            </div>
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-black text-xs uppercase">Upload Photo</span>
            </div>
          </div>
          <h3 className="mt-6 text-2xl font-black italic uppercase text-black">Completa il tuo profilo</h3>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-black">Nome completo</label>
            <input className="w-full px-4 py-4 neo-border bg-white text-black focus:ring-4 focus:ring-primary focus:border-black outline-none transition-all font-bold" placeholder="IL TUO NOME QUI..." />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-black">Breve Bio</label>
            <textarea className="w-full px-4 py-4 neo-border bg-white text-black focus:ring-4 focus:ring-secondary focus:border-black outline-none transition-all resize-none font-bold" placeholder="RACCONTACI DI TE..." rows={3} />
          </div>

          <div className="h-1 bg-gradient-to-r from-primary via-accent to-secondary border-y border-black" />

          <div>
            <h4 className="text-xl font-black mb-6 flex items-center gap-3 italic uppercase text-black">
              <Languages className="p-1 bg-primary text-white neo-border" />
              Lingue che parlo
            </h4>
            <div className="space-y-4">
              <LanguageSkill label="ITALIANO" flag="🇮🇹" percentage={100} />
              <LanguageSkill label="INGLESE" flag="🇬🇧" percentage={75} color="secondary" />
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-tighter text-black hover:text-primary transition-colors">
                <Plus size={20} /> Aggiungi lingua
              </button>
            </div>
          </div>

          <div className="pt-8">
            <button 
              onClick={() => setView('globe')}
              className="w-full bg-accent text-black font-black text-3xl py-6 neo-border shadow-neo-yellow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase italic tracking-tighter"
            >
              ENTRA NEL MONDO
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderGlobe = () => (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      {/* Top Nav Overlay */}
      <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-6 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button onClick={() => setView('landing')} className="pop-button size-12 bg-accent flex items-center justify-center">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-2 bg-white neo-border px-4 py-2 shadow-neo">
            <GlobeIcon className="text-primary" size={24} />
            <h1 className="text-black text-xl font-black italic uppercase tracking-tighter font-display">Global Friends</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="hidden md:flex flex-col items-end mr-4 bg-white p-2 border-r-4 border-primary border-t border-l border-b border-black shadow-neo">
            <span className="text-black text-[8px] font-black uppercase tracking-widest opacity-60">System Online</span>
            <span className="text-primary text-xs font-black italic">14,203 USERS</span>
          </div>
          <button className="pop-button size-12 bg-secondary flex items-center justify-center">
            <User size={24} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-40">
        <div className="flex items-center bg-white neo-border px-5 h-14 shadow-neo focus-within:border-primary transition-all">
          <Search className="text-black mr-3" size={20} />
          <input className="bg-transparent border-none focus:ring-0 text-black placeholder:text-black/40 w-full text-xs font-black uppercase tracking-widest" placeholder="LOCATE FRIEND..." />
        </div>
      </div>

      {/* The 3D Globe */}
      <div className="absolute inset-0">
        <Globe onMarkerClick={(user) => setSelectedUser(user)} />
      </div>

      {/* Profile Card Overlay */}
      <div className="absolute bottom-24 left-10 z-50 max-w-sm">
        <AnimatePresence>
          {selectedUser && (
            <div className="relative">
              <ProfileCard user={selectedUser} onClose={() => setSelectedUser(null)} />
              <div className="absolute -top-12 right-0 flex gap-2">
                <button 
                  onClick={() => setShowVideoCall(true)}
                  className="pop-button size-10 bg-secondary flex items-center justify-center"
                >
                  <Video size={18} />
                </button>
                <button className="pop-button size-10 bg-primary text-white flex items-center justify-center">
                  <MessageSquare size={18} />
                </button>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-10 right-10 z-40 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <button className="pop-button size-12 bg-white flex items-center justify-center hover:bg-accent"><Plus size={20} /></button>
          <button className="pop-button size-12 bg-white flex items-center justify-center hover:bg-accent"><Minus size={20} /></button>
        </div>
        <button className="pop-button size-14 bg-secondary flex items-center justify-center"><Compass size={24} /></button>
        <button className="pop-button size-14 bg-primary text-white flex items-center justify-center"><Send size={24} /></button>
      </div>

      {/* Bottom HUD */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white neo-border shadow-neo text-black z-50">
        <button className="px-6 py-2 hover:bg-primary hover:text-white transition-all flex items-center gap-2 group">
          <Calendar size={20} />
          <span className="text-[10px] font-black uppercase italic tracking-tighter">Events</span>
        </button>
        <div className="w-px h-6 bg-black/10" />
        <button className="px-6 py-2 bg-secondary text-black flex items-center gap-2">
          <GlobeIcon size={20} />
          <span className="text-[10px] font-black uppercase italic tracking-tighter">The Globe</span>
        </button>
        <div className="w-px h-6 bg-black/10" />
        <button className="px-6 py-2 hover:bg-primary hover:text-white transition-all flex items-center gap-2 group">
          <MessageSquare size={20} />
          <span className="text-[10px] font-black uppercase italic tracking-tighter">Chats</span>
        </button>
      </div>

      <AnimatePresence>
        {showVideoCall && renderVideoCall()}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {view === 'landing' && renderLanding()}
        {view === 'register' && renderRegister()}
        {view === 'globe' && renderGlobe()}
      </AnimatePresence>
    </div>
  );
}
