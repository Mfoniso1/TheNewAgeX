import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Edit2, Trash2, Check, X } from 'lucide-react';

export const ManageFaqs = () => {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ question: '', answer: '', active: true });

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    const { data } = await supabase.from('faqs').select('*').order('created_at', { ascending: true });
    setFaqs(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('faqs').update(formData).eq('id', editingId);
    } else {
      await supabase.from('faqs').insert([formData]);
    }
    setEditingId(null);
    setFormData({ question: '', answer: '', active: true });
    fetchFaqs();
  };

  const handleEdit = (faq: any) => {
    setEditingId(faq.id);
    setFormData({ question: faq.question, answer: faq.answer, active: faq.active });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this FAQ?')) {
      await supabase.from('faqs').delete().eq('id', id);
      fetchFaqs();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage FAQs</h2>
        {editingId && (
          <button 
            onClick={() => {
              setEditingId(null);
              setFormData({ question: '', answer: '', active: true });
            }}
            className="text-sm text-zinc-400 hover:text-white"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
        <h3 className="text-xl mb-4">{editingId ? 'Edit FAQ' : 'Add New FAQ'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Question" value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full" />
          <textarea required placeholder="Answer" value={formData.answer} onChange={e => setFormData({...formData, answer: e.target.value})} className="bg-zinc-800 p-3 rounded text-white w-full h-24" />
          
          <label className="flex items-center space-x-2 text-white">
            <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="form-checkbox text-brand-green" />
            <span>Active on Website</span>
          </label>
          <button type="submit" className="bg-brand-green text-black px-6 py-2 rounded font-bold hover:bg-brand-green/90">
            {editingId ? 'Update FAQ' : 'Create FAQ'}
          </button>
        </form>
      </div>

      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-800">
            <tr>
              <th className="p-4">Question</th>
              <th className="p-4">Active</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map(faq => (
              <tr key={faq.id} className="border-t border-zinc-800">
                <td className="p-4 font-bold max-w-sm truncate">{faq.question}</td>
                <td className="p-4">
                  {faq.active ? <Check size={18} className="text-brand-green" /> : <X size={18} className="text-red-500" />}
                </td>
                <td className="p-4 text-right space-x-3">
                  <button onClick={() => handleEdit(faq)} className="text-blue-400 hover:text-blue-300"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(faq.id)} className="text-red-400 hover:text-red-300"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

