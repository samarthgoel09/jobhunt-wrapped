'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';

const SLIDES = [
  'intro',
  'totalApps',
  'statusBreakdown',
  'ghostedReveal',
  'topRoles',
  'topCompanies',
  'luckyDay',
  'peakMonth',
  'streak',
  'funnel',
  'personality',
  'summary',
];

export default function WrappedSlides({ stats, onReset }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const slideRef = useRef(null);

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const downloadSlide = async () => {
    if (slideRef.current) {
      try {
        const canvas = await html2canvas(slideRef.current, {
          backgroundColor: '#0a0a0f',
          scale: 2,
          logging: false,
        });
        const link = document.createElement('a');
        link.download = `jobhunt-wrapped-${SLIDES[currentSlide]}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) {
        console.error('Failed to capture slide:', err);
      }
    }
  };

  const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? '100%' : '-100%', opacity: 0 }),
  };

  const renderSlide = () => {
    switch (SLIDES[currentSlide]) {
      case 'intro': return <IntroSlide />;
      case 'totalApps': return <TotalAppsSlide total={stats.total} />;
      case 'statusBreakdown': return <StatusBreakdownSlide stats={stats} />;
      case 'ghostedReveal': return <GhostedRevealSlide percent={stats.ghostedPercent} />;
      case 'topRoles': return <TopRolesSlide roles={stats.topRoles} />;
      case 'topCompanies': return <TopCompaniesSlide companies={stats.topCompanies} />;
      case 'luckyDay': return <LuckyDaySlide day={stats.luckyDay} count={stats.luckyDayCount} dayCounts={stats.dayCounts} dayNames={stats.dayNames} />;
      case 'peakMonth': return <PeakMonthSlide month={stats.peakMonth} count={stats.peakMonthCount} />;
      case 'streak': return <StreakSlide streak={stats.maxStreak} />;
      case 'funnel': return <FunnelSlide stats={stats} />;
      case 'personality': return <PersonalitySlide personality={stats.personality} roast={stats.roast} />;
      case 'summary': return <SummarySlide stats={stats} onReset={onReset} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <div className="max-w-lg mx-auto flex gap-1">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-1 flex-1 rounded-full transition-all cursor-pointer ${i <= currentSlide ? 'bg-white' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </div>

      <div 
        className="flex-1 flex items-center justify-center p-6 pt-16 overflow-hidden"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x > rect.width / 2) nextSlide();
          else prevSlide();
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            ref={slideRef}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-full max-w-lg"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 z-50">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full transition-all ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-white/10 hover:bg-white/20'}`}
          >
            ←
          </button>
          <div className="flex items-center gap-4">
            <button onClick={downloadSlide} className="btn-secondary text-sm flex items-center gap-2">
              <span>📸</span><span>Save</span>
            </button>
            <span className="text-white/50 text-sm">{currentSlide + 1} / {SLIDES.length}</span>
          </div>
          <button
            onClick={nextSlide}
            disabled={currentSlide === SLIDES.length - 1}
            className={`p-3 rounded-full transition-all ${currentSlide === SLIDES.length - 1 ? 'opacity-30 cursor-not-allowed' : 'bg-white/10 hover:bg-white/20'}`}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

function IntroSlide() {
  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="text-6xl mb-6">🎯</motion.div>
      <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="font-display text-4xl font-black mb-3">Your 2024</motion.h1>
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="font-display text-5xl font-black gradient-text mb-6">JobHunt Wrapped</motion.h2>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="text-white/60">Let's see how your application season went...</motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 text-white/40 text-sm">Tap to continue →</motion.div>
    </div>
  );
}

function TotalAppsSlide({ total }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000, steps = 60, increment = total / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= total) { setCount(total); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-wrapped-purple/20 to-wrapped-pink/20">
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-white/70 text-xl mb-4">This year, you sent out</motion.p>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', delay: 0.3 }} className="stat-number text-8xl sm:text-9xl font-black gradient-text mb-4">{count}</motion.div>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="text-white/70 text-2xl">applications</motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 text-white/40 text-sm">
        {total >= 100 ? "That's dedication. Or desperation. Same thing, really." : total >= 50 ? "Solid effort! Quality over quantity, right?" : "A focused approach. Bold strategy."}
      </motion.p>
    </div>
  );
}

function StatusBreakdownSlide({ stats }) {
  const statuses = [
    { name: 'Ghosted', count: stats.statusCounts.Ghosted, color: 'bg-gray-500', emoji: '👻' },
    { name: 'Rejected', count: stats.statusCounts.Rejected, color: 'bg-red-500', emoji: '❌' },
    { name: 'Interview', count: stats.statusCounts.Interview, color: 'bg-yellow-500', emoji: '📞' },
    { name: 'Offer', count: stats.statusCounts.Offer, color: 'bg-green-500', emoji: '🎉' },
  ];
  const maxCount = Math.max(...statuses.map(s => s.count));

  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-center mb-8">Here's how they responded...</motion.h2>
      <div className="space-y-6">
        {statuses.map((status, i) => (
          <motion.div key={status.name} initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.15 }}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2"><span>{status.emoji}</span><span className="text-white/80">{status.name}</span></span>
              <span className="font-mono font-bold">{status.count}</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${maxCount > 0 ? (status.count / maxCount) * 100 : 0}%` }} transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: 'easeOut' }} className={`h-full rounded-full ${status.color}`} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GhostedRevealSlide({ percent }) {
  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-gray-800/30 to-gray-900/30">
      <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.2 }} className="text-8xl mb-6">👻</motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-white/70 text-xl mb-4">You were ghosted by</motion.p>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.7 }} className="stat-number text-8xl font-black text-gray-400 mb-2">{percent}%</motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="text-white/70 text-xl mb-6">of companies</motion.p>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="text-white/50 text-sm max-w-xs">
        {percent >= 70 ? "That's a lot of silence. Your inbox must be so peaceful." : percent >= 50 ? "Classic. At least the silence is consistent." : "Actually not bad! Some companies do have manners."}
      </motion.p>
    </div>
  );
}

function TopRolesSlide({ roles }) {
  if (roles.length === 0) {
    return <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center"><div className="text-6xl mb-4">📋</div><p className="text-white/60">No role data available</p></div>;
  }
  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center bg-gradient-to-br from-wrapped-blue/20 to-wrapped-purple/20">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-center mb-2">Your Top Roles</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/50 text-center text-sm mb-8">The positions you applied for most</motion.p>
      <div className="space-y-4">
        {roles.slice(0, 5).map((role, i) => (
          <motion.div key={role.role} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${i === 0 ? 'bg-yellow-500 text-black' : i === 1 ? 'bg-gray-300 text-black' : i === 2 ? 'bg-orange-600 text-white' : 'bg-white/10 text-white'}`}>{i + 1}</div>
            <div className="flex-1 min-w-0"><p className="font-medium truncate">{role.role}</p></div>
            <div className="font-mono text-white/60">{role.count}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TopCompaniesSlide({ companies }) {
  if (companies.length === 0 || companies.every(c => c.count <= 1)) {
    return <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center"><div className="text-6xl mb-4">🏢</div><p className="text-white/60 mb-2">No repeat applications</p><p className="text-white/40 text-sm">Spreading the love evenly!</p></div>;
  }
  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center bg-gradient-to-br from-wrapped-accent/20 to-wrapped-blue/20">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-center mb-2">Companies You Targeted</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/50 text-center text-sm mb-8">Applied multiple times to these</motion.p>
      <div className="space-y-4">
        {companies.filter(c => c.count > 1).slice(0, 5).map((company, i) => (
          <motion.div key={company.company} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${i === 0 ? 'bg-wrapped-accent text-black' : 'bg-white/10 text-white'}`}>{i + 1}</div>
            <div className="flex-1 min-w-0"><p className="font-medium truncate">{company.company}</p></div>
            <div className="font-mono text-white/60">{company.count}x</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function LuckyDaySlide({ day, count, dayCounts, dayNames }) {
  const maxCount = Math.max(...dayCounts);
  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center bg-gradient-to-br from-wrapped-yellow/20 to-wrapped-orange/20">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-xl font-bold text-center mb-2">Your Lucky Day</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/50 text-center text-sm mb-6">When you applied the most</motion.p>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }} className="text-center mb-6">
        <div className="stat-number text-5xl font-black text-wrapped-yellow mb-2">{day}</div>
        <p className="text-white/60">{count} applications</p>
      </motion.div>
      <div className="flex items-end justify-center gap-2 h-24">
        {dayCounts.map((dayCount, i) => (
          <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${maxCount > 0 ? (dayCount / maxCount) * 100 : 0}%` }} transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }} className="w-8 bg-white/20 rounded-t-md flex flex-col items-center justify-end relative">
            <div className={`absolute bottom-full mb-1 text-xs ${dayNames[i] === day ? 'text-wrapped-yellow font-bold' : 'text-white/40'}`}>{dayNames[i].slice(0, 2)}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PeakMonthSlide({ month, count }) {
  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-wrapped-orange/20 to-wrapped-red/20">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/70 text-lg mb-4">Your grindiest month was</motion.p>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }} className="stat-number text-5xl sm:text-6xl font-black text-wrapped-orange mb-4">{month}</motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-2 text-white/70">
        <span className="text-3xl">📨</span><span className="text-2xl font-bold">{count}</span><span>applications sent</span>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 text-white/40 text-sm">
        {count >= 50 ? "That's serious grind mode. Hope you remembered to eat." : count >= 30 ? "A solid month of hustle!" : "Steady and consistent. Nice."}
      </motion.p>
    </div>
  );
}

function StreakSlide({ streak }) {
  const flames = Array(Math.min(streak, 10)).fill('🔥');
  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-orange-600/20 to-red-600/20">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/70 text-lg mb-4">Your longest application streak</motion.p>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }} className="relative">
        <div className="stat-number text-9xl font-black text-orange-500">{streak}</div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="absolute -top-4 -right-4 text-4xl">🔥</motion.div>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-white/70 text-xl mt-4">consecutive days</motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 text-3xl">
        {flames.join('')}{streak > 10 && <span className="text-white/50 text-sm ml-2">+{streak - 10} more</span>}
      </motion.div>
    </div>
  );
}

function FunnelSlide({ stats }) {
  const stages = [
    { name: 'Applied', count: stats.total, color: 'bg-blue-500' },
    { name: 'Response', count: stats.statusCounts.Rejected + stats.statusCounts.Interview + stats.statusCounts.Offer, color: 'bg-purple-500' },
    { name: 'Interview', count: stats.statusCounts.Interview + stats.statusCounts.Offer, color: 'bg-yellow-500' },
    { name: 'Offer', count: stats.statusCounts.Offer, color: 'bg-green-500' },
  ];
  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center bg-gradient-to-br from-wrapped-blue/20 to-wrapped-accent/20">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-center mb-2">Your Funnel</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/50 text-center text-sm mb-8">The conversion journey</motion.p>
      <div className="space-y-4 flex flex-col items-center">
        {stages.map((stage, i) => {
          const widthPercent = stats.total > 0 ? Math.max((stage.count / stats.total) * 100, 15) : 15;
          return (
            <motion.div key={stage.name} initial={{ width: 0, opacity: 0 }} animate={{ width: `${widthPercent}%`, opacity: 1 }} transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }} className={`h-14 ${stage.color} rounded-lg flex items-center justify-between px-4 min-w-[120px]`}>
              <span className="text-black font-semibold text-sm">{stage.name}</span>
              <span className="text-black font-bold">{stage.count}</span>
            </motion.div>
          );
        })}
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-center text-white/50 text-sm mt-8">
        Interview rate: <span className="text-wrapped-accent font-bold">{stats.interviewRate}%</span>
      </motion.p>
    </div>
  );
}

function PersonalitySlide({ personality, roast }) {
  return (
    <div className="glass-card p-10 text-center aspect-[9/16] sm:aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-wrapped-pink/20 to-wrapped-purple/20">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/60 text-sm uppercase tracking-wider mb-4">Your Job Hunt Personality</motion.p>
      <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.3 }} className="text-7xl mb-4">{personality.emoji}</motion.div>
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="font-display text-3xl font-black gradient-text mb-3">{personality.title}</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-white/70 mb-8">{personality.desc}</motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="bg-black/30 rounded-xl p-4 max-w-xs">
        <p className="text-white/50 text-sm italic">"{roast}"</p>
      </motion.div>
    </div>
  );
}

function SummarySlide({ stats, onReset }) {
  const shareText = `My 2024 JobHunt Wrapped:\n📨 ${stats.total} applications\n👻 ${stats.ghostedPercent}% ghosted\n📞 ${stats.interviewRate}% interview rate\n🎭 I'm "${stats.personality.title}"\n\nGet yours at jobhuntwrapped.vercel.app`;

  const handleShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'My JobHunt Wrapped 2024', text: shareText }); }
      catch { copyToClipboard(); }
    } else { copyToClipboard(); }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareText);
    alert('Copied to clipboard!');
  };

  return (
    <div className="glass-card p-8 aspect-[9/16] sm:aspect-square flex flex-col justify-center">
      <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-bold text-center mb-6 gradient-text">Your 2024 Summary</motion.h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[
          { label: 'Applications', value: stats.total, emoji: '📨' },
          { label: 'Ghosted', value: `${stats.ghostedPercent}%`, emoji: '👻' },
          { label: 'Interview Rate', value: `${stats.interviewRate}%`, emoji: '📞' },
          { label: 'Offers', value: stats.statusCounts.Offer, emoji: '🎉' },
          { label: 'Best Day', value: stats.luckyDay.slice(0, 3), emoji: '📅' },
          { label: 'Max Streak', value: `${stats.maxStreak} days`, emoji: '🔥' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 + i * 0.1 }} className="bg-white/5 rounded-xl p-3 text-center">
            <div className="text-2xl mb-1">{stat.emoji}</div>
            <div className="font-bold text-lg">{stat.value}</div>
            <div className="text-white/50 text-xs">{stat.label}</div>
          </motion.div>
        ))}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-center mb-6">
        <div className="text-4xl mb-2">{stats.personality.emoji}</div>
        <div className="font-display font-bold text-lg">{stats.personality.title}</div>
      </motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 }} className="flex flex-col gap-3">
        <button onClick={handleShare} className="btn-primary w-full flex items-center justify-center gap-2"><span>📤</span><span>Share Your Wrapped</span></button>
        <button onClick={onReset} className="btn-secondary w-full">Start Over</button>
      </motion.div>
    </div>
  );
}
