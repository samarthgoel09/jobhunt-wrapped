'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DataInput from '../components/DataInput';
import WrappedSlides from '../components/WrappedSlides';
import { calculateStats } from '../components/utils';

export default function Home() {
  const [stage, setStage] = useState('landing'); // landing, input, wrapped
  const [stats, setStats] = useState(null);

  const handleDataSubmit = (data) => {
    const calculatedStats = calculateStats(data);
    setStats(calculatedStats);
    setStage('wrapped');
  };

  const handleReset = () => {
    setStats(null);
    setStage('landing');
  };

  const handleTryDemo = () => {
    const demoData = generateDemoData();
    handleDataSubmit(demoData);
  };

  return (
    <main className="min-h-screen bg-wrapped-bg relative overflow-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-wrapped-accent/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-wrapped-purple/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-wrapped-pink/10 rounded-full blur-[150px]" />
      </div>

      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <LandingPage 
            key="landing"
            onGetStarted={() => setStage('input')} 
            onTryDemo={handleTryDemo}
          />
        )}
        {stage === 'input' && (
          <DataInput 
            key="input"
            onSubmit={handleDataSubmit} 
            onBack={() => setStage('landing')}
            onTryDemo={handleTryDemo}
          />
        )}
        {stage === 'wrapped' && (
          <WrappedSlides 
            key="wrapped"
            stats={stats} 
            onReset={handleReset} 
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function LandingPage({ onGetStarted, onTryDemo }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10"
    >
      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 text-6xl opacity-20"
      >
        📄
      </motion.div>
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-20 text-5xl opacity-20"
      >
        💼
      </motion.div>
      <motion.div
        animate={{ y: [-5, 15, -5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 left-20 text-5xl opacity-20"
      >
        👻
      </motion.div>
      <motion.div
        animate={{ y: [5, -15, 5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 text-6xl opacity-20"
      >
        🎯
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center max-w-3xl"
      >
        {/* Logo/Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-wrapped-accent animate-pulse" />
          <span className="text-sm text-white/70">2024 Edition</span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tight"
        >
          <span className="gradient-text">JobHunt</span>
          <br />
          <span className="text-white">Wrapped</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-white/60 mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Turn your rejection emails into{' '}
          <span className="text-wrapped-pink">beautiful insights</span>.
          <br />
          Like Spotify Wrapped, but for your job search.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={onGetStarted}
            className="btn-primary text-lg px-8 py-4 flex items-center gap-2 group"
          >
            <span>Get Your Wrapped</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </button>
          
          <button
            onClick={onTryDemo}
            className="btn-secondary flex items-center gap-2"
          >
            <span>✨</span>
            <span>Try with Demo Data</span>
          </button>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { icon: '🔒', label: '100% Private' },
            { icon: '📊', label: '12 Slides' },
            { icon: '📤', label: 'Shareable' },
          ].map((feature, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl mb-2">{feature.icon}</div>
              <div className="text-sm text-white/50">{feature.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 text-center text-white/30 text-sm"
      >
        Built by{' '}
        <a
          href="https://linkedin.com/in/samarth-goel-417177170"
          target="_blank"
          rel="noopener noreferrer"
          className="text-wrapped-accent hover:underline"
        >
          Samarth Goel
        </a>
        {' '}• Your data never leaves your browser
      </motion.div>
    </motion.div>
  );
}

function generateDemoData() {
  const companies = [
    'Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix', 'Stripe', 
    'Airbnb', 'Uber', 'Lyft', 'Spotify', 'Twitter', 'LinkedIn', 'Salesforce',
    'Adobe', 'Atlassian', 'Dropbox', 'Slack', 'Zoom', 'Figma', 'Notion',
    'Coinbase', 'Robinhood', 'Plaid', 'Ramp', 'Brex', 'Square', 'Shopify',
    'DoorDash', 'Instacart', 'Palantir', 'Snowflake', 'Databricks', 'MongoDB'
  ];
  
  const roles = [
    'Software Engineer Intern',
    'SWE Intern',
    'Software Development Intern',
    'Backend Engineer Intern',
    'Full Stack Intern',
    'Frontend Engineer Intern',
    'Data Engineer Intern',
    'ML Engineer Intern',
    'Product Engineer Intern',
  ];
  
  const locations = [
    'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX',
    'Boston, MA', 'Remote', 'Los Angeles, CA', 'Chicago, IL', 'Denver, CO'
  ];
  
  const data = [];
  const startDate = new Date('2024-08-01');
  const endDate = new Date('2024-12-15');
  
  // Generate 150 applications
  for (let i = 0; i < 150; i++) {
    const date = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    
    // Weighted status distribution (realistic)
    const rand = Math.random();
    let status;
    if (rand < 0.55) status = 'Ghosted';
    else if (rand < 0.85) status = 'Rejected';
    else if (rand < 0.97) status = 'Interview';
    else status = 'Offer';
    
    let responseDate = null;
    if (status === 'Rejected' || status === 'Interview' || status === 'Offer') {
      const daysToRespond = Math.floor(Math.random() * 45) + 3;
      responseDate = new Date(date.getTime() + daysToRespond * 24 * 60 * 60 * 1000);
      if (responseDate > new Date()) responseDate = null;
    }
    
    data.push({
      company: companies[Math.floor(Math.random() * companies.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      date: date.toISOString().split('T')[0],
      status: status,
      responseDate: responseDate ? responseDate.toISOString().split('T')[0] : null,
    });
  }
  
  return data;
}
