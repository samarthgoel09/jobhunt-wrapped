'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { parseCSV, parseJSON, normalizeStatus } from './utils';

export default function DataInput({ onSubmit, onBack, onTryDemo }) {
  const [mode, setMode] = useState('upload'); // upload, manual
  const [error, setError] = useState('');
  const [parsedData, setParsedData] = useState(null);
  
  // Manual entry state
  const [manualStats, setManualStats] = useState({
    total: '',
    ghosted: '',
    rejected: '',
    interviews: '',
    offers: '',
  });

  const onDrop = useCallback((acceptedFiles) => {
    setError('');
    const file = acceptedFiles[0];
    
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      let data = [];
      
      if (file.name.endsWith('.json')) {
        data = parseJSON(text);
      } else {
        data = parseCSV(text);
      }
      
      if (data.length === 0) {
        setError('Could not parse any applications from this file. Check the format!');
        return;
      }
      
      setParsedData(data);
    };
    
    reader.onerror = () => {
      setError('Error reading file. Please try again.');
    };
    
    reader.readAsText(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });

  const handleManualSubmit = () => {
    const total = parseInt(manualStats.total) || 0;
    const ghosted = parseInt(manualStats.ghosted) || 0;
    const rejected = parseInt(manualStats.rejected) || 0;
    const interviews = parseInt(manualStats.interviews) || 0;
    const offers = parseInt(manualStats.offers) || 0;
    
    if (total === 0) {
      setError('Please enter the total number of applications');
      return;
    }
    
    // Generate synthetic data based on manual stats
    const data = [];
    const statuses = [
      ...Array(ghosted).fill('Ghosted'),
      ...Array(rejected).fill('Rejected'),
      ...Array(interviews).fill('Interview'),
      ...Array(offers).fill('Offer'),
    ];
    
    // Fill remaining with ghosted
    const remaining = total - statuses.length;
    if (remaining > 0) {
      statuses.push(...Array(remaining).fill('Ghosted'));
    }
    
    // Create synthetic entries
    const companies = ['Company A', 'Company B', 'Company C', 'Company D', 'Company E'];
    const roles = ['Software Engineer', 'SWE Intern', 'Developer', 'Engineer'];
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 4);
    
    for (let i = 0; i < Math.min(statuses.length, total); i++) {
      const date = new Date(startDate.getTime() + Math.random() * (Date.now() - startDate.getTime()));
      data.push({
        company: companies[i % companies.length],
        role: roles[i % roles.length],
        location: 'Unknown',
        date: date.toISOString().split('T')[0],
        status: statuses[i],
        responseDate: null,
      });
    }
    
    onSubmit(data);
  };

  const handleFileSubmit = () => {
    if (parsedData && parsedData.length > 0) {
      onSubmit(parsedData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10"
    >
      <div className="w-full max-w-2xl">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
        >
          <span>←</span>
          <span>Back</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-4xl font-bold mb-3">
            Add Your Data
          </h2>
          <p className="text-white/60">
            Upload a file or enter your stats manually
          </p>
        </motion.div>

        {/* Mode toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-8"
        >
          <button
            onClick={() => { setMode('upload'); setError(''); }}
            className={`px-6 py-3 rounded-full transition-all ${
              mode === 'upload' 
                ? 'bg-white text-black font-semibold' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            📄 Upload File
          </button>
          <button
            onClick={() => { setMode('manual'); setError(''); }}
            className={`px-6 py-3 rounded-full transition-all ${
              mode === 'manual' 
                ? 'bg-white text-black font-semibold' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✏️ Manual Entry
          </button>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8"
        >
          {mode === 'upload' ? (
            <div>
              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`dropzone p-12 text-center cursor-pointer transition-all ${
                  isDragActive ? 'active border-wrapped-accent bg-wrapped-accent/5' : ''
                } ${parsedData ? 'border-wrapped-accent' : ''}`}
              >
                <input {...getInputProps()} />
                
                {parsedData ? (
                  <div>
                    <div className="text-5xl mb-4">✅</div>
                    <p className="text-xl font-semibold text-wrapped-accent mb-2">
                      {parsedData.length} applications found!
                    </p>
                    <p className="text-white/60 text-sm">
                      Drop another file to replace
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="text-5xl mb-4">📁</div>
                    <p className="text-xl font-medium mb-2">
                      {isDragActive ? 'Drop it here!' : 'Drag & drop your file'}
                    </p>
                    <p className="text-white/50 text-sm">
                      Supports CSV and JSON files
                    </p>
                  </div>
                )}
              </div>

              {/* Preview */}
              {parsedData && parsedData.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-white/70 mb-3">Preview</h4>
                  <div className="bg-black/30 rounded-lg p-4 max-h-48 overflow-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-white/50 border-b border-white/10">
                          <th className="text-left pb-2">Company</th>
                          <th className="text-left pb-2">Role</th>
                          <th className="text-left pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parsedData.slice(0, 5).map((app, i) => (
                          <tr key={i} className="border-b border-white/5">
                            <td className="py-2">{app.company}</td>
                            <td className="py-2 text-white/70">{app.role}</td>
                            <td className={`py-2 status-${app.status.toLowerCase()}`}>
                              {app.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {parsedData.length > 5 && (
                      <p className="text-white/40 text-xs mt-2 text-center">
                        ...and {parsedData.length - 5} more
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Format help */}
              <details className="mt-6 text-sm">
                <summary className="cursor-pointer text-white/50 hover:text-white/70">
                  📋 Expected file format
                </summary>
                <div className="mt-3 bg-black/30 rounded-lg p-4 font-mono text-xs">
                  <p className="text-white/70 mb-2">CSV format:</p>
                  <pre className="text-wrapped-accent overflow-x-auto">
{`company,role,location,date,status
Google,SWE Intern,Mountain View,2024-09-15,Ghosted
Meta,Software Engineer,Menlo Park,2024-09-20,Rejected
Amazon,SDE Intern,Seattle,2024-10-01,Interview`}
                  </pre>
                </div>
              </details>

              {/* Submit button */}
              {parsedData && (
                <button
                  onClick={handleFileSubmit}
                  className="btn-primary w-full mt-6 text-lg"
                >
                  Generate My Wrapped →
                </button>
              )}
            </div>
          ) : (
            <div>
              {/* Manual entry form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">
                    Total Applications
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={manualStats.total}
                    onChange={(e) => setManualStats({ ...manualStats, total: e.target.value })}
                    placeholder="e.g., 150"
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-wrapped-accent transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      👻 Ghosted / No Response
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={manualStats.ghosted}
                      onChange={(e) => setManualStats({ ...manualStats, ghosted: e.target.value })}
                      placeholder="0"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-wrapped-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      ❌ Rejected
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={manualStats.rejected}
                      onChange={(e) => setManualStats({ ...manualStats, rejected: e.target.value })}
                      placeholder="0"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-wrapped-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      📞 Interviews
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={manualStats.interviews}
                      onChange={(e) => setManualStats({ ...manualStats, interviews: e.target.value })}
                      placeholder="0"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-wrapped-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      🎉 Offers
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={manualStats.offers}
                      onChange={(e) => setManualStats({ ...manualStats, offers: e.target.value })}
                      placeholder="0"
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-wrapped-accent transition-colors"
                    />
                  </div>
                </div>

                <p className="text-white/40 text-sm text-center">
                  Note: Some slides require detailed data (dates, companies) and will show limited info with manual entry
                </p>

                <button
                  onClick={handleManualSubmit}
                  className="btn-primary w-full mt-4 text-lg"
                >
                  Generate My Wrapped →
                </button>
              </div>
            </div>
          )}

          {/* Error display */}
          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
        </motion.div>

        {/* Demo button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <button
            onClick={onTryDemo}
            className="text-white/50 hover:text-white transition-colors text-sm"
          >
            ✨ Just want to see how it looks? <span className="underline">Try demo data</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
