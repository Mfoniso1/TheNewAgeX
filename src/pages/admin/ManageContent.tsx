import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export const ManageContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  
  // Home Content
  const [homeContent, setHomeContent] = useState({ heroTitle: '', heroSubtitle: '' });
  // Manifesto
  const [manifesto, setManifesto] = useState({ title1: '', title2: '', problem: '', solution: '' });
  // Summit Info
  const [summitInfo, setSummitInfo] = useState({ dates: '', status: '', price: '' });

  const fetchContent = async () => {
    setLoading(true);
    
    const { data: homeData } = await supabase.from('site_settings').select('*').eq('key', 'home').single();
    if (homeData?.value) {
      setHomeContent({
        heroTitle: homeData.value.heroTitle || '',
        heroSubtitle: homeData.value.heroSubtitle || ''
      });
    }

    const { data: manifestoData } = await supabase.from('site_settings').select('*').eq('key', 'home_manifesto').single();
    if (manifestoData?.value) {
      setManifesto({
        title1: manifestoData.value.title1 || '',
        title2: manifestoData.value.title2 || '',
        problem: manifestoData.value.problem || '',
        solution: manifestoData.value.solution || ''
      });
    }

    const { data: summitData } = await supabase.from('site_settings').select('*').eq('key', 'home_summit_info').single();
    if (summitData?.value) {
      setSummitInfo({
        dates: summitData.value.dates || '',
        status: summitData.value.status || '',
        price: summitData.value.price || ''
      });
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSave = async (key: string, value: any) => {
    setMessage('');
    const { data: existingData } = await supabase.from('site_settings').select('value').eq('key', key).maybeSingle();
    
    const newValue = { ...(existingData?.value || {}), ...value };
    
    let error;
    if (existingData) {
      const res = await supabase.from('site_settings').update({ value: newValue }).eq('key', key);
      error = res.error;
    } else {
      const res = await supabase.from('site_settings').insert([{ key, value: newValue }]);
      error = res.error;
    }
    
    if (error) {
      setMessage(`Error saving ${key}: ` + error.message);
    } else {
      setMessage(`Content saved successfully.`);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div className="text-zinc-400">Loading CMS...</div>;

  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <h1 className="text-3xl font-bold font-space text-white">Manage CMS Content</h1>
      
      {message && (
        <div className={`p-4 rounded-lg text-sm sticky top-0 z-10 ${message.includes('success') ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
          {message}
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Homepage Hero</h2>
        <form onSubmit={(e) => { e.preventDefault(); handleSave('home', homeContent); }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Hero Title</label>
            <input 
              type="text" 
              value={homeContent.heroTitle}
              onChange={(e) => setHomeContent({...homeContent, heroTitle: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white font-space"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Hero Subtitle</label>
            <textarea 
              value={homeContent.heroSubtitle}
              onChange={(e) => setHomeContent({...homeContent, heroSubtitle: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white h-24"
            />
          </div>
          <button type="submit" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">Save Hero Content</button>
        </form>
      </div>

      {/* Summit Info */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Summit Details</h2>
        <form onSubmit={(e) => { e.preventDefault(); handleSave('home_summit_info', summitInfo); }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Dates & Description</label>
            <input 
              type="text" 
              value={summitInfo.dates}
              onChange={(e) => setSummitInfo({...summitInfo, dates: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Status (e.g. Waitlist Open)</label>
              <input 
                type="text" 
                value={summitInfo.status}
                onChange={(e) => setSummitInfo({...summitInfo, status: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Price (Numbers only, e.g. 10000)</label>
              <input 
                type="text" 
                value={summitInfo.price}
                onChange={(e) => setSummitInfo({...summitInfo, price: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white"
              />
            </div>
          </div>
          <button type="submit" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">Save Summit Info</button>
        </form>
      </div>

      {/* Manifesto Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Manifesto Section</h2>
        <form onSubmit={(e) => { e.preventDefault(); handleSave('home_manifesto', manifesto); }} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Title Line 1</label>
              <input 
                type="text" 
                value={manifesto.title1}
                onChange={(e) => setManifesto({...manifesto, title1: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Title Line 2</label>
              <input 
                type="text" 
                value={manifesto.title2}
                onChange={(e) => setManifesto({...manifesto, title2: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">The Problem</label>
            <textarea 
              value={manifesto.problem}
              onChange={(e) => setManifesto({...manifesto, problem: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white h-24"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">The Solution</label>
            <textarea 
              value={manifesto.solution}
              onChange={(e) => setManifesto({...manifesto, solution: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white h-24"
            />
          </div>
          <button type="submit" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">Save Manifesto</button>
        </form>
      </div>

    </div>
  );
};
