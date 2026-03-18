import React from 'react';
import { Globe as GlobeIcon, Search, User, ArrowLeft, Plus, Minus, Explore, Send, MessageSquare, Calendar, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ProfileCardProps {
  user: {
    name: string;
    lang: string;
    image?: string;
  } | null;
  onClose: () => void;
}

export function ProfileCard({ user, onClose }: ProfileCardProps) {
  if (!user) return null;

  return (
    <div className="pop-card flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300 min-w-[320px]">
      <div className="flex items-stretch gap-5">
        <div 
          className="w-24 h-24 shrink-0 bg-center bg-cover neo-border shadow-neo-pink" 
          style={{ backgroundImage: `url(${user.image || 'https://picsum.photos/seed/user/200'})` }}
        />
        <div className="flex flex-col justify-between py-1">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <p className="text-black text-xl font-black italic uppercase font-display leading-tight">{user.name}</p>
              <span className="size-3 bg-green-500 neo-border rounded-full shadow-[1px_1px_0px_#000]"></span>
            </div>
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">{user.lang}</p>
          </div>
          <button className="pop-button flex items-center justify-center h-9 px-4 bg-primary text-white gap-2 text-xs font-black uppercase italic">
            <User size={14} />
            <span>Connect</span>
          </button>
        </div>
      </div>

      <div className="h-px bg-black/10" />

      <div className="space-y-3">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Language Skills</p>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] font-black italic">
            <span>ENGLISH</span>
            <span className="text-primary">85%</span>
          </div>
          <div className="w-full h-2 bg-white neo-border relative overflow-hidden">
            <div className="h-full bg-primary w-[85%]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] font-black italic">
            <span>SPANISH</span>
            <span className="text-secondary">40%</span>
          </div>
          <div className="w-full h-2 bg-white neo-border relative overflow-hidden">
            <div className="h-full bg-secondary w-[40%]" />
          </div>
        </div>
      </div>

      <button 
        onClick={onClose}
        className="absolute -top-3 -right-3 size-8 bg-white neo-border flex items-center justify-center hover:bg-accent transition-colors"
      >
        <X size={20} />
      </button>
    </div>
  );
}

export function LanguageSkill({ label, flag, percentage, color = 'primary' }: { label: string, flag: string, percentage: number, color?: 'primary' | 'secondary' }) {
  return (
    <div className="p-4 neo-border bg-slate-50 hover:bg-white transition-colors">
      <div className="flex justify-between items-center mb-3">
        <span className="font-black flex items-center gap-2 text-sm italic text-black">
          <span className="text-xl">{flag}</span> {label}
        </span>
        <span className={cn("text-lg font-black", color === 'primary' ? 'text-primary' : 'text-secondary drop-shadow-[1px_1px_0px_rgba(0,0,0,1)]')}>
          {percentage}%
        </span>
      </div>
      <div className="w-full h-3 bg-white neo-border relative overflow-hidden">
        <div 
          className={cn("h-full transition-all duration-1000", color === 'primary' ? 'bg-primary' : 'bg-secondary')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
