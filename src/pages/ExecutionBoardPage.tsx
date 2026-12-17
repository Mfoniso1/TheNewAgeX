import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sheetDB } from '../services/sheetDB';

interface Mission {
  id: string;
  category: string;
  name: string;
  description: string;
  impact: string;
  prompt: string;
}

export const ExecutionBoardPage = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTier, setActiveTier] = useState<'tier1' | 'tier2'>('tier1');
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [copied, setCopied] = useState(false);
  const [notes, setNotes] = useState('');

  React.useEffect(() => {
    const fetchMissions = async () => {
      const data = await sheetDB.getExecutionMissions();
      setMissions(data);
      setLoading(false);
    };
    fetchMissions();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 border border-brand-green/30 bg-brand-green/5 mb-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-green">
              Mission Control // Active Operations
            </span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl mb-4 uppercase tracking-tighter">Execution Board</h1>
          <p className="font-mono text-zinc-500 uppercase tracking-widest max-w-2xl mx-auto">
            Select a mission. Build the solution. Join the elite.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setActiveTier('tier1')}
              className={`px-8 py-3 font-mono text-xs uppercase tracking-widest transition-all ${
                activeTier === 'tier1' 
                  ? 'bg-brand-green text-black font-bold' 
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              Tier 1 Practice
            </button>
            <button
              onClick={() => setActiveTier('tier2')}
              className={`px-8 py-3 font-mono text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
                activeTier === 'tier2' 
                  ? 'bg-brand-green text-black font-bold' 
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              Tier 2
              <Lock size={12} />
            </button>
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTier === 'tier1' ? (
            <motion.div
              key="tier1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {loading ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-24 text-zinc-500 font-mono">
                  Loading missions...
                </div>
              ) : missions.map((mission, index) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card p-8 flex flex-col justify-between group hover:border-brand-green/40 transition-all duration-500"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-brand-green px-2 py-1 bg-brand-green/10 border border-brand-green/20">
                        {mission.category}
                      </span>
                      <Terminal size={16} className="text-zinc-700 group-hover:text-brand-green transition-colors" />
                    </div>
                    <h3 className="text-2xl mb-4 group-hover:text-brand-green transition-colors">{mission.name}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                      {mission.description}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setSelectedMission(mission)}
                    className="w-full py-4 bg-brand-green text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Zap size={14} />
                    <span>Accept This Mission</span>
                  </button>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="tier2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center py-32 glass-card border-dashed border-zinc-800"
            >
              <Lock size={48} className="text-zinc-700 mb-6" />
              <h3 className="text-3xl uppercase tracking-tighter mb-2">Coming Soon</h3>
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                Tier 2 Advanced Missions are currently under development.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Overlay (Same as before) */}
        <AnimatePresence>
          {selectedMission && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMission(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/50">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-brand-green mb-1">Mission Accepted</p>
                    <h3 className="text-xl md:text-2xl uppercase tracking-tight">{selectedMission.name}</h3>
                    <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest mt-1 italic">{selectedMission.impact}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedMission(null)}
                    className="p-2 hover:bg-zinc-800 text-zinc-500 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  {/* Step 1 */}
                  <div className="mb-12">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-8 h-8 rounded-full bg-brand-green text-black flex items-center justify-center font-bold text-sm">1</div>
                      <h4 className="text-lg uppercase tracking-tight">The Starter Prompt</h4>
                    </div>
                    
                    <div className="relative group">
                      <div className="absolute -inset-px bg-gradient-to-r from-brand-green/20 to-transparent opacity-50" />
                      <div className="relative bg-black p-6 font-mono text-sm text-zinc-400 leading-relaxed border border-zinc-800">
                        <div className="flex justify-between items-center mb-4 pb-4 border-b border-zinc-900">
                          <span className="text-[10px] text-zinc-600 uppercase">System Prompt // Industry: {selectedMission.category}</span>
                          <button 
                            onClick={() => copyToClipboard(selectedMission.prompt)}
                            className="flex items-center space-x-2 text-brand-green hover:text-white transition-colors"
                          >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            <span className="text-[10px] uppercase tracking-widest">{copied ? 'Copied' : 'Copy Prompt'}</span>
                          </button>
                        </div>
                        {selectedMission.prompt}
                      </div>
                    </div>
                    <div className="mt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest flex items-center">
                        <ExternalLink size={10} className="mr-2" />
                        Paste this into Google AI Studio to begin building.
                      </p>
                      <a 
                        href="https://aistudio.google.com/apps/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-[10px] uppercase tracking-widest flex items-center transition-colors"
                      >
                        <ExternalLink size={12} className="mr-2" />
                        Open AI Studio
                      </a>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-8 h-8 rounded-full bg-brand-green text-black flex items-center justify-center font-bold text-sm">2</div>
                      <h4 className="text-lg uppercase tracking-tight">Prepare for the Summit</h4>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="glass-card p-6 border-brand-green/10 bg-brand-green/5">
                        <p className="text-zinc-300 text-sm leading-relaxed">
                          <span className="text-white font-bold">Next Step:</span> Paste this prompt into your AI builder. Test the output. If you get stuck or want to know how to deploy this to the web, write down your exact errors right now. Bring these questions to our Live Q&A session so we can debug it together.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Mission Notes / Error Logs</label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Type your errors or questions here..."
                          className="w-full h-32 bg-black border border-zinc-800 p-4 text-zinc-300 text-sm focus:border-brand-green outline-none transition-colors resize-none font-mono"
                        />
                        <p className="text-[10px] text-zinc-700 font-mono uppercase">Notes are saved locally in your browser session.</p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="mt-12">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-8 h-8 rounded-full bg-brand-green text-black flex items-center justify-center font-bold text-sm">3</div>
                      <h4 className="text-lg uppercase tracking-tight">Broadcast Your Win</h4>
                    </div>
                    
                    <div className="glass-card p-6 border-brand-green/10 bg-brand-green/5 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex-1">
                        <p className="text-zinc-300 text-sm leading-relaxed mb-2">
                          Built something impressive? Share your progress with the community and inspire others.
                        </p>
                        <p className="text-brand-green font-mono text-xs uppercase tracking-widest">
                          #BuildWithGeminiNG #GoogleAIStudioNigeria
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          const text = encodeURIComponent(`I just accepted the "${selectedMission.name}" mission on the Google AI Studio Nigeria Execution Board! 🚀\n\nBuilding solutions for ${selectedMission.category} using Gemini. #BuildWithGeminiNG #GoogleAIStudioNigeria`);
                          window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
                        }}
                        className="whitespace-nowrap px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-[10px] uppercase tracking-widest flex items-center transition-colors border border-zinc-700"
                      >
                        <Twitter size={14} className="mr-2" />
                        Share on X
                      </button>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-zinc-900 bg-zinc-900/30 flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => setSelectedMission(null)}
                    className="flex-1 py-4 border border-zinc-800 text-white font-bold uppercase tracking-widest text-xs hover:bg-zinc-800 transition-all"
                  >
                    Close Mission
                  </button>
                  <a 
                    href="https://wa.me/2348123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 border border-brand-green/30 text-brand-green font-bold uppercase tracking-widest text-xs hover:bg-brand-green/10 transition-all text-center flex items-center justify-center space-x-2"
                  >
                    <MessageSquare size={14} />
                    <span>Reach Lead Supervision</span>
                  </a>
                  <a 
                    href="/register"
                    className="flex-1 py-4 bg-brand-green text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all text-center"
                  >
                    Join the Q&A Session
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
