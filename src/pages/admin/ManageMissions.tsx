import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';

export const ManageMissions = () => {
  const [missions, setMissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ category: '', name: '', description: '', impact: '', prompt: '', active: true });

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    const { data } = await supabase.from('missions').select('*').order('created_at', { ascending: false });
    setMissions(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('missions').update(formData).eq('id', editingId);
    } else {
      await supabase.from('missions').insert([formData]);
    }
    setEditingId(null);
    setFormData({ category: '', name: '', description: '', impact: '', prompt: '', active: true });
    fetchMissions();
  };

  const handleEdit = (mission: any) => {
    setEditingId(mission.id);
    setFormData({ 
      category: mission.category, 
      name: mission.name, 
      description: mission.description, 
      impact: mission.impact, 
      prompt: mission.prompt, 
      active: mission.active 
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this mission?')) {
      await supabase.from('missions').delete().eq('id', id);
      fetchMissions();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage Missions</h2>
        {editingId && (
          <button 
            onClick={() => {
              setEditingId(null);
              setFormData({ category: '', name: '', description: '', impact: '', prompt: '', active: true });
            }}
            className="text-sm text-zinc-400 hover:text-white"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
        <h3 className="text-xl mb-4">{editingId ? 'Edit Mission' : 'Add New Mission'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full" />
            <input required placeholder="Mission Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full" />
          </div>
          <textarea required placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full h-24" />
          <textarea required placeholder="Impact" value={formData.impact} onChange={e => setFormData({...formData, impact: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full h-24" />
          <textarea required placeholder="AI Prompt" value={formData.prompt} onChange={e => setFormData({...formData, prompt: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full h-32" />
          
          <label className="flex items-center space-x-2 text-white">
            <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="form-checkbox text-brand-green" />
            <span>Active on Website</span>
          </label>
          <button type="submit" className="bg-brand-green text-black px-6 py-2 rounded font-bold hover:bg-brand-green/90">
            {editingId ? 'Update Mission' : 'Create Mission'}
          </button>
        </form>
      </div>

      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-800">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Active</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {missions.map(mission => (
              <tr key={mission.id} className="border-t border-zinc-800">
                <td className="p-4 font-bold">{mission.name}</td>
                <td className="p-4 text-zinc-400">{mission.category}</td>
                <td className="p-4">
                  {mission.active ? <Check size={18} className="text-brand-green" /> : <X size={18} className="text-red-500" />}
                </td>
                <td className="p-4 text-right space-x-3">
                  <button onClick={() => handleEdit(mission)} className="text-blue-400 hover:text-blue-300"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(mission.id)} className="text-red-400 hover:text-red-300"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

