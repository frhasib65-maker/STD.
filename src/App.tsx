import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Calendar, 
  Clock, 
  LayoutDashboard, 
  ListTodo, 
  Settings, 
  Trophy, 
  User,
  Zap,
  Flame,
  ChevronRight,
  Play,
  RotateCcw,
  Target,
  Heart,
  BookOpen
} from 'lucide-react';
import { cn } from './lib/utils';

import { SUBJECTS, RANKS } from './constants';

// --- Subcomponents ---


const OnboardingModule = ({ onComplete }: { onComplete: (name: string, subjects: string[], target: string) => void }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [tempSubjects, setTempSubjects] = useState<string[]>([]);
  const [tempTarget, setTempTarget] = useState<string>('engineering');
  const [customTargetText, setCustomTargetText] = useState('');

  const toggleSubject = (id: string) => {
    setTempSubjects(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const targets = [
    { id: 'engineering', label: 'Engineering', icon: Zap, color: 'text-blue-500', desc: 'Focus on BUET & Engineering Excellence' },
    { id: 'medical', label: 'Medical', icon: Heart, color: 'text-red-500', desc: 'Focus on Biology & Chemistry for Med-School' },
    { id: 'university', label: 'University', icon: BookOpen, color: 'text-emerald-500', desc: 'Focus on Public University A/D Units' },
  ];

  return (
    <div className="fixed inset-0 z-[1000] bg-black flex flex-col font-sans overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_50%,#0e5aa51a_0%,transparent_50%)] animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 w-full">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-md space-y-12 text-center"
            >
              <div className="space-y-4">
                <div className="w-32 h-32 bg-primary/5 rounded-[3rem] flex items-center justify-center mx-auto mb-12 relative group-hover:scale-110 transition-transform duration-700">
                   <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-full scale-150 opacity-50" />
                  <Zap className="w-16 h-16 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(14,165,233,0.8)]" />
                </div>
                <h1 className="text-7xl md:text-8xl font-black tracking-tighter text-white leading-[0.75] mb-4">
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    CHART<br/>
                  </motion.span>
                  <motion.span 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-gradient"
                    transition={{ delay: 0.4 }}
                  >
                    YOUR<br/>
                  </motion.span>
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-white/20"
                    transition={{ delay: 0.6 }}
                  >
                    FATE
                  </motion.span>
                </h1>
                <div className="flex items-center justify-center gap-4 mt-8">
                  <div className="h-[1px] w-12 bg-white/10" />
                  <p className="text-zinc-600 font-black uppercase tracking-[0.5em] text-[10px]">HSC BOARD WARFARE v2.0</p>
                  <div className="h-[1px] w-12 bg-white/10" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder="ENTER YOUR NAME"
                    className="w-full bg-zinc-900/40 border border-white/5 rounded-[2rem] p-8 text-2xl font-black text-white outline-none focus:border-primary/50 transition-all placeholder:text-zinc-800 text-center uppercase tracking-widest"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                  />
                </div>
                <button 
                  disabled={!name.trim()}
                  onClick={() => setStep(2)}
                  className="w-full bg-white text-black py-6 rounded-[2rem] font-black text-xl shadow-[0_0_40px_rgba(255,255,255,0.1)] disabled:opacity-10 transition-all active:scale-95 disabled:scale-100 uppercase tracking-widest"
                >
                  Confirm Identity
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-2xl space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-6xl font-black tracking-tighter text-white italic uppercase">DECOY<br/><span className="text-gradient">TARGETS</span></h2>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-[1px] w-8 bg-zinc-800" />
                  <p className="text-zinc-600 font-bold uppercase tracking-[0.4em] text-[10px]">Select Your Primary Admission Directive</p>
                  <div className="h-[1px] w-8 bg-zinc-800" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {targets.map(target => (
                  <button
                    key={target.id}
                    onClick={() => setTempTarget(target.id)}
                    className={cn(
                      "group relative p-8 rounded-[3rem] border-2 transition-all duration-500 flex flex-col items-center text-center gap-6 overflow-hidden",
                      tempTarget === target.id 
                        ? "bg-white/5 border-primary shadow-[0_0_50px_rgba(14,165,233,0.15)] scale-105 z-10" 
                        : "bg-zinc-900/20 border-white/5 text-zinc-600 hover:border-white/10"
                    )}
                  >
                    {tempTarget === target.id && (
                      <motion.div 
                        layoutId="target-active-bg"
                         className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" 
                      />
                    )}
                    <div className={cn(
                       "w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 relative z-10",
                       tempTarget === target.id ? "bg-primary/20 text-primary scale-110" : "bg-black/40 text-zinc-700"
                    )}>
                      <target.icon className="w-10 h-10" />
                    </div>
                    <div className="space-y-2 relative z-10">
                      <div className={cn("text-2xl font-black uppercase tracking-tighter transition-colors", tempTarget === target.id ? "text-white" : "text-zinc-700")}>{target.label}</div>
                      <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-loose">{target.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => setStep(3)}
                  className="w-full max-w-sm bg-white text-black py-6 rounded-[2.5rem] font-black text-xl shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-all active:scale-95 uppercase tracking-[0.3em]"
                >
                  Confirm Mission
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-7xl h-full flex flex-col justify-center py-12"
            >
              <div className="text-center space-y-3 mb-12">
                <h2 className="text-5xl font-black tracking-tight text-white uppercase italic">Select Arsenal</h2>
                <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs">Swipe and pick the subjects for your digitally armed routine.</p>
              </div>

              {/* Horizontal Swipeable Container */}
              <div className="flex gap-6 overflow-x-auto pb-24 px-12 snap-x snap-mandatory scroll-smooth scrollbar-hide">
                {SUBJECTS.map((sub: any) => (
                  <motion.div 
                    key={sub.id}
                    className="snap-center flex-shrink-0"
                    whileHover={{ scale: 1.02 }}
                  >
                    <button 
                      onClick={() => toggleSubject(sub.id)}
                      className={cn(
                        "w-72 md:w-80 h-[28rem] rounded-[3rem] p-8 flex flex-col justify-between border-2 transition-all relative overflow-hidden group text-left",
                        tempSubjects.includes(sub.id) 
                          ? "bg-primary/10 border-primary shadow-[0_0_60px_rgba(14,165,233,0.15)]" 
                          : "bg-zinc-900/30 border-white/5 text-zinc-500 hover:border-white/10"
                      )}
                    >
                      {/* Subject Background glow */}
                      <div 
                         className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 transition-opacity group-hover:opacity-40" 
                         style={{ backgroundColor: sub.color }} 
                      />

                      <div className="space-y-1 relative z-10">
                        <div className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30 mb-4">{sub.nameEn}</div>
                        <div className={cn("text-5xl font-black leading-tight tracking-tighter", tempSubjects.includes(sub.id) ? "text-white" : "text-zinc-800")}>
                          {sub.nameBn}
                        </div>
                      </div>

                      <div className="space-y-4 relative z-10">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                            <Zap className={cn("w-6 h-6", tempSubjects.includes(sub.id) ? "text-primary fill-current" : "text-zinc-700")} />
                          </div>
                          <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                             <div className={cn("h-full transition-all duration-700", tempSubjects.includes(sub.id) ? "bg-primary w-full" : "bg-zinc-800 w-0")} />
                          </div>
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
                          {tempSubjects.includes(sub.id) ? 'Locked In' : 'Select Command'}
                        </div>
                      </div>

                      {/* Tick Overlay */}
                      {tempSubjects.includes(sub.id) && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: 1 }} 
                          className="absolute top-8 right-8 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg"
                        >
                          <Zap className="w-6 h-6 text-white fill-current" />
                        </motion.div>
                      )}
                    </button>
                  </motion.div>
                ))}
                
                {/* Spacer for scroll padding */}
                <div className="flex-shrink-0 w-24" />
              </div>

              <div className="fixed bottom-12 left-0 right-0 px-6 flex justify-center flex-col items-center gap-4">
                <div className="flex gap-2 mb-4 text-zinc-600 font-black uppercase tracking-[0.3em] text-[10px]">
                   {tempSubjects.length} subjects deployed
                </div>
                <button 
                  disabled={tempSubjects.length === 0}
                  onClick={() => {
                    const finalTarget = targets.find(t => t.id === tempTarget)?.label || tempTarget;
                    onComplete(name, tempSubjects, finalTarget);
                  }}
                  className="w-full max-w-sm bg-primary text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/40 disabled:opacity-20 transition-all active:scale-95 flex items-center justify-center gap-4 uppercase tracking-[0.2em]"
                >
                  Initiate App <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};


const NavItem = ({ icon: Icon, label, active, onClick, isDesktop }: any) => {
  if (isDesktop) {
    return (
      <button 
        onClick={onClick}
        className={cn(
          "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300",
          active 
            ? "bg-primary/10 text-primary shadow-[0_0_15px_rgba(14,165,233,0.1)]" 
            : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
        )}
      >
        <Icon className={cn("w-6 h-6", active && "drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]")} />
        <span className="hidden lg:block font-bold tracking-tight">{label}</span>
      </button>
    );
  }
  
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 p-2 transition-all duration-300 relative",
        active ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
      )}
    >
      <Icon className={cn("w-6 h-6 z-10", active && "drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]")} />
      <span className="text-[10px] font-medium uppercase tracking-widest z-10">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-active" 
          className="w-1 h-1 rounded-full bg-primary mt-1"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </button>
  );
};

const GlassCard = ({ children, className }: any) => (
  <div className={cn("glass-morphism rounded-3xl p-6 overflow-hidden", className)}>
    {children}
  </div>
);

// --- Modules ---

const DashboardModule = ({ isActive, setIsActive, tasks, userTarget }: { isActive: boolean, setIsActive: (val: boolean) => void, tasks: any[], userTarget: string }) => {
   return (
     <div className="space-y-8">
      {/* Target Status Header */}
      <div className="relative group">
         <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
         <GlassCard className="relative border-primary/20 bg-gradient-to-br from-primary/5 to-transparent flex items-center justify-between overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Zap className="w-24 h-24 text-primary" />
            </div>
            <div className="space-y-1">
               <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 italic">Current Objective</div>
               <div className="text-3xl font-black text-white italic uppercase tracking-tighter">{userTarget}</div>
               <div className="flex items-center gap-2 text-zinc-500 font-bold uppercase text-[10px] tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  System Operational
               </div>
            </div>
         </GlassCard>
      </div>

      {/* Upcoming Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Live Focus</h2>
          {isActive && <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full font-black border border-red-500/20 animate-pulse">RECORDING</span>}
        </div>
        <GlassCard className="relative p-0 overflow-hidden border-primary/20">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className={cn("w-2 h-2 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]", isActive ? "bg-red-500 animate-pulse" : "bg-blue-500")} />
              <span className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Calculus Mastery</span>
            </div>
            <h3 className="text-xl font-bold mb-1 leading-tight">{isActive ? 'Flow State Active' : 'Ready to Start?'}</h3>
            <p className="text-zinc-500 text-xs mb-6">Integration techniques for advanced physics problems.</p>
            <div className="flex gap-3">
              <button 
                 onClick={() => setIsActive(!isActive)}
                 className={cn(
                    "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl",
                    isActive ? "bg-red-600 text-white" : "bg-white text-black"
                 )}
              >
                {isActive ? 'Stop Session' : 'Start Deep Focus'}
              </button>
              <button className="w-12 h-12 glass flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors">
                <Target className="w-4 h-4 text-zinc-400" />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const FocusModule = ({ isActive, setIsActive, seconds, setSeconds }: any) => {
  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      clearInterval(interval);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m}:${rs < 10 ? '0' : ''}${rs}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12">
      <div className="relative">
        <motion.div 
          animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="w-64 h-64 rounded-full border-4 border-primary/20 flex items-center justify-center relative z-10"
        >
          <div className="text-6xl font-display font-bold tracking-tighter">
            {formatTime(seconds)}
          </div>
        </motion.div>
        {/* Animated Orbits */}
        <div className="absolute inset-0 border border-white/5 rounded-full scale-125 animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-0 border border-white/5 rounded-full scale-150 animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Deep Work Mode</h2>
        <p className="text-zinc-400">Vector Math • Creative Practice</p>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setIsActive(!isActive)}
          className="px-12 py-4 bg-primary text-white rounded-2xl font-bold text-lg drop-shadow-[0_0_15px_rgba(14,165,233,0.4)] transition-transform active:scale-95"
        >
          {isActive ? 'Pause' : 'Focus Now'}
        </button>
        <button 
          onClick={() => { setSeconds(1500); setIsActive(false); }}
          className="w-16 h-16 glass rounded-2xl flex items-center justify-center transition-transform active:scale-95"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

const UserModule = ({ onManageSubjects, userName, onLogout }: any) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start pt-4">
        <div className="flex flex-col items-center flex-1 space-y-6">
          <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-primary to-blue-600 p-1 shadow-2xl shadow-primary/20">
            <div className="w-full h-full rounded-[2.3rem] bg-zinc-950 flex items-center justify-center p-1">
              <div className="w-full h-full rounded-[2.1rem] bg-zinc-900 flex items-center justify-center overflow-hidden">
                <User className="w-16 h-16 text-zinc-700" />
              </div>
            </div>
          </div>
          <div className="text-center space-y-1">
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">{userName || 'Tanvir Sadeek'}</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Active Board Candidate • HSC 2026</p>
          </div>
          <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest flex items-center gap-1 mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Bio-Metric Data Synced
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <GlassCard className="p-8 flex flex-col items-center justify-center text-center gap-2 bg-primary/5 border-primary/20">
          <Clock className="w-8 h-8 text-primary mb-2" />
          <div className="text-5xl font-black italic text-white">154.5</div>
          <div className="text-[10px] text-primary font-black uppercase tracking-[0.3em]">Total Mission Hours</div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <button 
          onClick={onManageSubjects}
          className="w-full p-6 glass rounded-3xl flex items-center justify-between group hover:bg-white/5 transition-all border-white/5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900/50 flex items-center justify-center">
               <BookOpen className="w-6 h-6 text-zinc-500" />
            </div>
            <div className="text-left">
               <div className="text-sm font-black uppercase tracking-widest text-zinc-300">Manage Arsenals</div>
               <div className="text-[10px] font-bold text-zinc-600 uppercase">Modify subject modules</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-primary transition-colors" />
        </button>

        <button 
          onClick={onLogout}
          className="w-full p-6 glass rounded-3xl flex items-center gap-4 hover:bg-red-500/5 transition-all group border-red-500/5"
        >
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center">
             <RotateCcw className="w-6 h-6 text-red-500 rotate-180" />
          </div>
          <div className="text-left">
             <div className="text-sm font-black uppercase tracking-widest text-red-500/80">Logout Account</div>
             <div className="text-[10px] font-bold text-zinc-700 uppercase">Sign out of current mission</div>
          </div>
        </button>
      </div>
    </div>
  );
}

// Removed StatsModule as per user request to simplify analytics to just hours in Me section
const StatsModule = () => null;

const CalendarModule = () => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('std_events');
    return saved ? JSON.parse(saved) : [
      { id: '1', date: 15, month: 4, year: 2026, type: 'exam', title: 'Physics Board MCQ' },
      { id: '2', date: 18, month: 4, year: 2026, type: 'goal', title: 'Finish Calculus Ch 3' },
      { id: '3', date: 22, month: 4, year: 2026, type: 'remark', title: 'Consultation with Mentor' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('std_events', JSON.stringify(events));
  }, [events]);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  
  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const numDays = daysInMonth(month, year);
  const startDay = firstDayOfMonth(month, year);

  const [isAdding, setIsAdding] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', type: 'task' });

  const addEvent = () => {
    if (newEvent.title) {
      setEvents([...events, { 
        ...newEvent, 
        id: Math.random().toString(36).substr(2, 9), 
        date: selectedDate, 
        month, 
        year,
        completed: false
      }]);
      setIsAdding(false);
      setNewEvent({ title: '', type: 'task' });
    }
  };

  const toggleEventStatus = (id: string) => {
    setEvents(events.map(e => e.id === id ? { ...e, completed: !e.completed } : e));
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const filteredEvents = events.filter(e => e.date === selectedDate && e.month === month && e.year === year);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-1">Calendar & Schedule</h1>
          <h2 className="text-3xl font-black text-white italic uppercase">{monthNames[month]} {year}</h2>
        </div>
        <div className="flex gap-4">
           <button onClick={() => setCurrentDate(new Date(year, month - 1))} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <ChevronRight className="w-5 h-5 rotate-180" />
           </button>
           <button onClick={() => setCurrentDate(new Date(year, month + 1))} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <ChevronRight className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Grid Calendar */}
      <GlassCard className="p-4 bg-zinc-900/20 border-white/5">
        <div className="grid grid-cols-7 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-center text-[10px] font-black text-zinc-600 uppercase tracking-widest">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: numDays }).map((_, i) => {
            const day = i + 1;
            const hasEvents = events.some(e => e.date === day && e.month === month && e.year === year);
            const isToday = day === new Date().getDate() && month === new Date().getMonth();
            
            return (
              <button 
                key={day}
                onClick={() => setSelectedDate(day)}
                className={cn(
                  "aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all group",
                  selectedDate === day ? "bg-primary text-white scale-105 shadow-lg shadow-primary/20 z-10" : "hover:bg-white/5 text-zinc-400 font-medium",
                  isToday && "border-2 border-primary/60"
                )}
              >
                <span className={cn("text-base font-black italic", selectedDate === day ? "text-white" : "group-hover:text-white")}>{day}</span>
                {hasEvents && (
                  <div className="flex gap-0.5 absolute bottom-1.5 px-1 w-full justify-center">
                    {events.filter(e => e.date === day && e.month === month && e.year === year).slice(0, 3).map((e, idx) => (
                      <div 
                        key={`${e.id}-${idx}`} 
                        className={cn(
                          "w-1 h-1 rounded-full",
                          e.type === 'exam' ? "bg-red-500" : 
                          e.type === 'goal' ? "bg-emerald-500" : "bg-primary"
                        )} 
                      />
                    ))}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </GlassCard>

      {/* Daily Summary */}
      <div className="grid grid-cols-2 gap-4">
         <GlassCard className="p-4 bg-emerald-500/5 border-emerald-500/10">
            <div className="text-[10px] font-black text-emerald-500/50 uppercase tracking-widest mb-1">Daily Target</div>
            <div className="text-xl font-black text-emerald-500 italic uppercase">Optimized</div>
         </GlassCard>
         <GlassCard className="p-4 bg-primary/5 border-primary/10">
            <div className="text-[10px] font-black text-primary/50 uppercase tracking-widest mb-1">Status</div>
            <div className="text-xl font-black text-primary italic uppercase">Locked</div>
         </GlassCard>
      </div>

      {/* Events View */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Scheduled Actions • {monthNames[month]} {selectedDate}</h2>
          <button 
            onClick={() => setIsAdding(true)}
            className="text-[10px] font-black text-primary flex items-center gap-1 uppercase tracking-widest"
          >
            Create Event +
          </button>
        </div>

        <AnimatePresence>
          {isAdding && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="overflow-hidden"
            >
              <GlassCard className="space-y-6 pt-8 p-6 mb-4 border border-primary/20 bg-black/60 shadow-2xl">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-1">Objective Title</label>
                  <input 
                    type="text" 
                    placeholder="Enter mission objective..."
                    className="w-full bg-zinc-950 border border-white/5 rounded-2xl p-4 text-sm font-bold text-white outline-none focus:border-primary/50 transition-all placeholder:text-zinc-800"
                    value={newEvent.title}
                    onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                  />
                </div>
                
                <div className="flex gap-2">
                  {['task', 'reminder', 'exam'].map(type => (
                    <button 
                      key={type}
                      onClick={() => setNewEvent({ ...newEvent, type })}
                      className={cn(
                        "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-2 transition-all",
                        newEvent.type === type 
                          ? (type === 'exam' ? "bg-red-500/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]" : type === 'task' ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]" : "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(14,165,233,0.2)]")
                          : "border-white/5 text-zinc-700 hover:border-white/10"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={addEvent}
                    className="flex-1 bg-white text-black py-4 rounded-xl font-black italic uppercase text-xs tracking-[0.2em] transition-all active:scale-95 shadow-xl"
                  >
                    Deploy Event
                  </button>
                  <button 
                    onClick={() => setIsAdding(false)}
                    className="px-6 glass rounded-xl font-black uppercase text-[10px] tracking-widest text-zinc-500"
                  >
                    Abort
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <GlassCard key={event.id} className="flex items-center gap-6 p-6 group hover:translate-x-1 transition-all border-white/5">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden",
                  event.type === 'exam' && "bg-red-500/10 text-red-500",
                  event.type === 'goal' && "bg-emerald-500/10 text-emerald-500",
                  event.type === 'remark' && "bg-primary/10 text-primary"
                )}>
                  <div className="absolute inset-0 bg-current opacity-5 blur-xl" />
                  {event.type === 'exam' && <Target className="w-5 h-5 relative z-10" />}
                  {event.type === 'task' && <Zap className="w-5 h-5 relative z-10" />}
                  {event.type === 'reminder' && <div className="w-2 h-2 rounded-full bg-primary relative z-10" />}
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-1">{event.type}</div>
                  <div className={cn(
                    "font-black text-lg italic text-white leading-tight uppercase transition-all",
                    event.completed && "line-through opacity-40"
                  )}>
                    {event.title}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleEventStatus(event.id)}
                    className={cn(
                      "w-8 h-8 rounded-full border flex items-center justify-center transition-all",
                      event.completed ? "bg-emerald-500 border-emerald-500 text-white" : "border-white/10 text-zinc-500 hover:border-white/20"
                    )}
                  >
                    <Zap className={cn("w-4 h-4", event.completed && "fill-current")} />
                  </button>
                  <button 
                    onClick={() => setEvents(events.filter(e => e.id !== event.id))}
                    className="p-2 text-zinc-700 hover:text-red-500 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </GlassCard>
            ))
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-zinc-950 rounded-[2.5rem] flex items-center justify-center mx-auto border border-white/5 shadow-inner">
                <Calendar className="w-8 h-8 text-zinc-800" />
              </div>
              <div className="space-y-1">
                <p className="text-zinc-600 font-black uppercase tracking-[0.3em] text-[10px]">Zero Objectives</p>
                <p className="text-zinc-500 text-xs font-bold leading-relaxed px-12">No critical missions scheduled for this date. Use the creator to map your trajectory.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isWarMode, setIsWarMode] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [focusSeconds, setFocusSeconds] = useState(1500);
  const [tasks, setTasks] = useState<any[]>(() => {
    const saved = localStorage.getItem('std_tasks');
    return saved ? JSON.parse(saved) : [
      { time: '08:00 AM', sub: 'Physics', task: 'Vector - Divergence', type: 'Deep Study', done: true },
      { time: '10:30 AM', sub: 'Math', task: 'Matrix Addition', type: 'Practice', done: false },
      { time: '02:00 PM', sub: 'Chemistry', task: 'Qualitative Analysis', type: 'Revision', done: false },
    ];
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(() => {
    const saved = localStorage.getItem('std_subjects');
    return saved ? JSON.parse(saved) : ['phy1', 'phy2', 'chem1', 'math1'];
  });
  const [userTarget, setUserTarget] = useState(() => localStorage.getItem('std_target') || 'Medical');
  const [userName, setUserName] = useState(() => localStorage.getItem('std_username') || '');
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('std_username'));
  const [editingTask, setEditingTask] = useState<any>(null);

  useEffect(() => {
    localStorage.setItem('std_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('std_subjects', JSON.stringify(selectedSubjects));
  }, [selectedSubjects]);

  const handleOnboardingComplete = (name: string, subjects: string[], target: string) => {
    setUserName(name);
    setSelectedSubjects(subjects);
    setUserTarget(target);
    localStorage.setItem('std_username', name);
    localStorage.setItem('std_subjects', JSON.stringify(subjects));
    localStorage.setItem('std_target', target);
    setShowOnboarding(false);
    
    // Request notification permission
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          console.log("Notification permission granted.");
        }
      });
    }
  };

  useEffect(() => {
    // Basic daily reminder logic
    if (!showOnboarding && "Notification" in window && Notification.permission === "granted") {
      const lastReminder = localStorage.getItem('std_last_reminder');
      const today = new Date().toDateString();
      
      if (lastReminder !== today) {
        // Show a reminder after a short delay
        const timer = setTimeout(() => {
          new Notification("HSC Study Session", {
            body: `Hey ${userName}, it's time for your daily study session! Let's hit the target.`,
            icon: '/favicon.ico'
          });
          localStorage.setItem('std_last_reminder', today);
        }, 5000); // Wait 5 seconds after load
        return () => clearTimeout(timer);
      }
    }
  }, [showOnboarding, userName]);

  const toggleSubject = (id: string) => {
    setSelectedSubjects(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const generateRoutine = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentData: {
            subjects: ['Physics 1st Paper', 'Math 2nd Paper'],
            targetGoal: userTarget,
            status: isWarMode ? 'War Mode' : 'General'
          }
        })
      });
      const data = await response.json();
      if (data.success && data.routine.tasks.length > 0) {
        setTasks(data.routine.tasks);
      }
    } catch (error) {
      console.error("Failed to generate routine:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleWarMode = () => {
    setIsWarMode(!isWarMode);
  };

  return (
    <div className={cn(
      "min-h-screen font-sans relative overflow-x-hidden transition-colors duration-1000",
      isWarMode ? "bg-[#0a0000]" : "bg-black text-white"
    )}>
      {/* Background Orbs - Moved outside to prevent re-renders during tab transitions */}
      <div className={cn(
        "fixed -top-24 -left-24 w-64 h-64 md:w-96 md:h-96 rounded-full blur-[100px] pointer-events-none transition-colors duration-1000 z-0",
        isWarMode ? "bg-red-600/20" : "bg-primary/20"
      )} />
      <div className={cn(
        "fixed top-1/2 -right-32 w-80 h-80 md:w-128 md:h-128 rounded-full blur-[120px] pointer-events-none transition-colors duration-1000 z-0",
        isWarMode ? "bg-red-900/10" : "bg-blue-600/10"
      )} />

      <AnimatePresence mode="wait">
        {showOnboarding ? (
          <OnboardingModule key="onboarding" onComplete={handleOnboardingComplete} />
        ) : (
          <motion.div 
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10"
          >
            {/* Responsive Layout Container */}
            <div className="flex flex-col md:flex-row min-h-screen relative">
              
              {/* Desktop Sidebar Navigation */}
              <aside className="hidden md:flex flex-col w-24 lg:w-64 glass-morphism border-r border-white/5 sticky top-0 h-screen z-50 p-6">
                <div className="mb-12 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                      <Zap className="w-6 h-6 text-white" />
                   </div>
                   <span className="hidden lg:block text-xl font-display font-black tracking-tighter text-gradient">STD</span>
                </div>

                <nav className="flex-1 space-y-4">
                  <NavItem icon={LayoutDashboard} label="Home" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isDesktop />
                  <NavItem icon={ListTodo} label="Routine" active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} isDesktop />
                  <NavItem icon={Calendar} label="Calendar" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} isDesktop />
                  <NavItem icon={User} label="Profile" active={activeTab === 'user'} onClick={() => setActiveTab('user')} isDesktop />
                </nav>

                <button 
                  onClick={() => setActiveTab('focus')}
                  className={cn(
                    "p-4 rounded-2xl flex items-center justify-center gap-3 transition-all mt-4",
                    activeTab === 'focus' ? "bg-white text-black" : "bg-primary text-white"
                  )}
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span className="hidden lg:block font-bold">Deep Focus</span>
                </button>
              </aside>

              {/* Main Content Area */}
              <main className="flex-1 p-4 md:p-8 lg:p-12 pb-32 md:pb-12 max-w-7xl mx-auto w-full relative">
                {/* Header Overlay for War Mode */}
                {isWarMode && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed top-0 left-0 right-0 z-[160] bg-red-600 text-white text-[10px] font-black tracking-[0.3em] py-1.5 text-center uppercase shadow-lg shadow-red-600/20"
                  >
                    Board War Mode Active • Extreme Discipline Required
                  </motion.div>
                )}

                <AnimatePresence mode="wait">
                  {activeTab === 'dashboard' && (
                    <motion.div 
                      key="dashboard"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-8 pt-4"
                    >
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gradient">Hello, {userName || 'Tanvir'}!</h1>
                    <p className="text-zinc-400">Target: <span className="uppercase text-primary font-black italic">{userTarget}</span> • Active Mission</p>
                  </div>
                  <button 
                    onClick={toggleWarMode}
                    className={cn(
                      "px-6 py-2.5 rounded-full text-xs font-black tracking-widest uppercase transition-all",
                      isWarMode ? "bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]" : "bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white"
                    )}
                  >
                    {isWarMode ? 'War Mode' : 'Go War Mode'}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4 lg:sticky lg:top-12 self-start space-y-6 px-1">
                    <DashboardModule isActive={isActive} setIsActive={setIsActive} tasks={tasks} userTarget={userTarget} />
                  </div>
                  <div className="lg:col-span-8 space-y-8">
                     <div className="space-y-4">
                        <h2 className="text-lg font-bold uppercase tracking-widest text-zinc-500 italic">Active Arsenals</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4">
                          {['Physics', 'Chemistry', 'Math', 'Biology'].map((subject, i) => (
                            <GlassCard key={subject} className="p-6 space-y-4 group hover:border-primary/30 transition-all cursor-pointer">
                              <div className="flex justify-between items-start">
                                <div className={cn(
                                  "w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5",
                                  i === 0 && "text-blue-400",
                                  i === 1 && "text-emerald-400",
                                  i === 2 && "text-orange-400",
                                  i === 3 && "text-pink-400"
                                )}>
                                  <Zap className="w-6 h-6" />
                                </div>
                              </div>
                              <div>
                                <div className="font-bold text-lg">{subject}</div>
                                <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">Ready for Mission</div>
                              </div>
                            </GlassCard>
                          ))}
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tasks' && (
              <motion.div 
                key="tasks"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-gradient">AI Routine Optimizer</h1>
                    <p className="text-zinc-400">Generated for May 17, 2026</p>
                  </div>
                  <button 
                    onClick={generateRoutine}
                    disabled={isGenerating}
                    className="p-3 glass rounded-2xl hover:bg-white/10 transition-colors disabled:opacity-50"
                  >
                    <RotateCcw className={cn("w-6 h-6", isGenerating && "animate-spin")} />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tasks.map((item, i) => (
                    <GlassCard key={i} className="flex items-center justify-between p-6 group relative hover:border-primary/20 transition-all">
                      <div 
                        className="flex items-center gap-6 flex-1 cursor-pointer"
                        onClick={() => setEditingTask({ ...item, index: i })}
                      >
                        <div className={cn("w-16 h-16 rounded-3xl glass flex flex-col items-center justify-center", item.done && "bg-primary/20 border-primary/30")}>
                          <span className="text-[10px] font-bold text-zinc-500 font-mono">
                            {item.time?.includes(' ') ? item.time.split(' ')[1] : 'AM'}
                          </span>
                          <span className="text-xl font-bold text-primary font-mono leading-none">
                            {item.time?.includes(' ') ? item.time.split(' ')[0] : (item.time || '08:00')}
                          </span>
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-widest font-bold text-primary/70 mb-1">{item.sub}</div>
                          <div className="text-lg font-bold text-zinc-100 group-hover:text-primary transition-colors">{item.task}</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const newTasks = [...tasks];
                          newTasks[i].done = !newTasks[i].done;
                          setTasks(newTasks);
                        }}
                        className={cn(
                          "w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all",
                          item.done ? "bg-primary border-primary scale-110" : "border-white/10 hover:border-primary/40"
                        )}
                      >
                        {item.done && <Zap className="w-5 h-5 text-white fill-current" />}
                      </button>
                    </GlassCard>
                  ))}
                  <button 
                    onClick={() => {
                      const newTask = { time: '08:00 AM', sub: 'New Subject', task: 'New Task', type: 'Deep Study', done: false };
                      setTasks([...tasks, newTask]);
                    }}
                    className="p-8 border-2 border-dashed border-white/5 rounded-[2.5rem] text-zinc-500 font-bold hover:border-primary/20 hover:text-zinc-400 transition-all flex flex-col items-center justify-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-700 flex items-center justify-center text-2xl">+</div>
                    <span>Add Custom Task</span>
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'focus' && <FocusModule isActive={isActive} setIsActive={setIsActive} seconds={focusSeconds} setSeconds={setFocusSeconds} />}
            {activeTab === 'calendar' && <CalendarModule />}
            {activeTab === 'user' && (
              <UserModule 
                onManageSubjects={() => setActiveTab('settings')} 
                userName={userName} 
                onLogout={() => {
                  if (confirm('Are you sure you want to log out? This will reset all your local data.')) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 p-6 pt-0 pointer-events-none z-[100]">
          <div className="max-w-md mx-auto w-full pointer-events-auto">
            <div className="glass-morphism rounded-[2.5rem] p-3 flex justify-around items-center shadow-2xl border-white/10">
              <NavItem icon={LayoutDashboard} label="Home" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
              <NavItem icon={ListTodo} label="Plan" active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} />
              
              <button 
                onClick={() => setActiveTab('focus')}
                className={cn(
                  "w-16 h-16 rounded-3xl flex items-center justify-center -mt-10 transition-all duration-500 shadow-xl",
                  activeTab === 'focus' ? "bg-white text-black scale-110" : "bg-primary text-white"
                )}
              >
                <Zap className={cn("w-8 h-8", activeTab === 'focus' ? "fill-current" : "")} />
              </button>

              <NavItem icon={Calendar} label="Dates" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />
              <NavItem icon={User} label="Me" active={activeTab === 'user'} onClick={() => setActiveTab('user')} />
            </div>
          </div>
        </div>
        </div>
        </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence>
        {activeTab === 'settings' && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[200] bg-black p-6 md:p-12 overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto h-full flex flex-col">
              <div className="flex items-center gap-6 mb-12 flex-shrink-0">
                <button onClick={() => setActiveTab('user')} className="w-14 h-14 glass rounded-3xl flex items-center justify-center hover:bg-white/10 transition-colors">
                  <ChevronRight className="w-8 h-8 rotate-180" />
                </button>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Focus Subjects</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-48 overflow-y-auto pr-2 scrollbar-hide">
                {SUBJECTS.map((sub: any) => (
                  <button 
                    key={sub.id}
                    onClick={() => toggleSubject(sub.id)}
                    className={cn(
                      "group p-6 rounded-3xl flex items-center justify-between border transition-all text-left",
                      selectedSubjects.includes(sub.id) 
                        ? "bg-primary/20 border-primary shadow-[0_0_20px_rgba(14,165,233,0.1)]" 
                        : "bg-white/5 border-white/5 text-zinc-500 hover:border-white/10"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sub.color }} />
                      <div>
                        <div className={cn("font-bold text-lg", selectedSubjects.includes(sub.id) ? "text-white" : "text-zinc-400")}>{sub.nameBn}</div>
                        <div className="text-[10px] uppercase tracking-[0.2em]">{sub.nameEn}</div>
                      </div>
                    </div>
                    <div className={cn(
                      "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                      selectedSubjects.includes(sub.id) ? "bg-primary border-primary scale-110" : "border-white/10"
                    )}>
                      {selectedSubjects.includes(sub.id) && <Zap className="w-3 h-3 text-white fill-current" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent flex justify-center">
                <button 
                  onClick={() => setActiveTab('user')}
                  className="w-full max-w-sm bg-primary text-white py-5 rounded-3xl font-bold text-xl shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Confirm Subject Selection
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editingTask && (
          <TaskEditModal task={editingTask} onClose={() => setEditingTask(null)} onSave={(updatedTask: any) => {
            const newTasks = [...tasks];
            newTasks[editingTask.index] = updatedTask;
            setTasks(newTasks);
            setEditingTask(null);
          }} onDelete={() => {
            setTasks(tasks.filter((_, i) => i !== editingTask.index));
            setEditingTask(null);
          }} />
        )}
      </AnimatePresence>
    </div>
  );
}

function TaskEditModal({ task, onClose, onSave, onDelete }: any) {
  const [edited, setEdited] = useState({ ...task });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
        className="w-full max-w-md glass-morphism rounded-[2.5rem] p-8 space-y-8"
      >
        <div className="flex justify-between items-center mb-8">
           <h3 className="text-2xl font-bold tracking-tight text-white">Modify Task</h3>
           <button onClick={onClose} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors">×</button>
        </div>
        
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Title</label>
            <input 
              type="text" 
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary/50 transition-all font-medium text-lg"
              value={edited.task}
              onChange={(e) => setEdited({ ...edited, task: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Subject & Paper</label>
            <input 
              type="text" 
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary/50 transition-all"
              value={edited.sub}
              onChange={(e) => setEdited({ ...edited, sub: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button 
            onClick={() => onSave(edited)}
            className="w-full bg-primary text-white py-5 rounded-3xl font-bold text-lg shadow-xl shadow-primary/30 active:scale-95 transition-transform"
          >
            Update Task
          </button>
          <button 
            onClick={onDelete}
            className="w-full bg-red-600/10 text-red-500 py-3 rounded-2xl font-bold text-sm hover:bg-red-600/20 transition-all border border-red-600/20"
          >
            Remove Task
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
