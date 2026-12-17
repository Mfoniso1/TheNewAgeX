import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Edit2, Trash2, Check, X } from 'lucide-react';

export const ManageTestimonials = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ author: '', role: '', quote: '', active: true });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const { data } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    setTestimonials(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('testimonials').update(formData).eq('id', editingId);
    } else {
      await supabase.from('testimonials').insert([formData]);
    }
    setEditingId(null);
    setFormData({ author: '', role: '', quote: '', active: true });
    fetchTestimonials();
  };

  const handleEdit = (t: any) => {
    setEditingId(t.id);
    setFormData({ author: t.author, role: t.role, quote: t.quote, active: t.active });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      await supabase.from('testimonials').delete().eq('id', id);
      fetchTestimonials();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage Testimonials</h2>
        {editingId && (
          <button 
            onClick={() => {
              setEditingId(null);
              setFormData({ author: '', role: '', quote: '', active: true });
            }}
            className="text-sm text-zinc-400 hover:text-white"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
        <h3 className="text-xl mb-4">{editingId ? 'Edit Testimonial' : 'Add New Testimonial'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Author Name" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full" />
            <input required placeholder="Author Role" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full" />
          </div>
          <textarea required placeholder="Quote" value={formData.quote} onChange={e => setFormData({...formData, quote: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full h-24" />
          
          <label className="flex items-center space-x-2 text-white">
            <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="form-checkbox text-brand-green" />
            <span>Active on Website</span>
          </label>
          <button type="submit" className="bg-brand-green text-black px-6 py-2 rounded font-bold hover:bg-brand-green/90">
            {editingId ? 'Update Testimonial' : 'Create Testimonial'}
          </button>
        </form>
      </div>

      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-800">
            <tr>
              <th className="p-4">Author</th>
              <th className="p-4">Quote</th>
              <th className="p-4">Active</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map(t => (
              <tr key={t.id} className="border-t border-zinc-800">
                <td className="p-4 font-bold">{t.author}<br/><span className="text-sm font-normal text-zinc-500">{t.role}</span></td>
                <td className="p-4 text-zinc-400 text-sm max-w-xs truncate">{t.quote}</td>
                <td className="p-4">
                  {t.active ? <Check size={18} className="text-brand-green" /> : <X size={18} className="text-red-500" />}
                </td>
                <td className="p-4 text-right space-x-3">
                  <button onClick={() => handleEdit(t)} className="text-blue-400 hover:text-blue-300"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(t.id)} className="text-red-400 hover:text-red-300"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

