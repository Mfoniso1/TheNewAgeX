import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Trash2, CheckCircle } from 'lucide-react';

export const ManageSummits: React.FC = () => {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = async () => {
    setLoading(true);
    const { data } = await supabase.from('summit_registrations').select('*').order('created_at', { ascending: false });
    if (data) setRegistrations(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this registration?')) return;
    await supabase.from('summit_registrations').delete().eq('id', id);
    fetchRegistrations();
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    await supabase.from('summit_registrations').update({ status: newStatus }).eq('id', id);
    fetchRegistrations();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold font-space text-white mb-8">Manage Summit Registrations</h1>

      {loading ? (
        <p className="text-zinc-400">Loading registrations...</p>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 font-medium text-white">{reg.name}</td>
                  <td className="p-4 text-zinc-400">{reg.email}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded uppercase tracking-wider ${
                      reg.status === 'confirmed' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {reg.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-zinc-400">{new Date(reg.created_at).toLocaleDateString()}</td>
                  <td className="p-4 text-right space-x-2">
                    {reg.status !== 'confirmed' && (
                      <button onClick={() => handleUpdateStatus(reg.id, 'confirmed')} className="text-green-400 hover:bg-green-400/10 p-2 rounded transition-colors" title="Confirm">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    )}
                    <button onClick={() => handleDelete(reg.id)} className="text-red-400 hover:bg-red-400/10 p-2 rounded transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {registrations.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-zinc-500">No registrations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

