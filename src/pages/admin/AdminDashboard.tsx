import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Users, FolderKanban, FileText } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    projects: 0,
    summits: 0,
    students: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [{ count: pCount }, { count: sCount }, { count: uCount }] = await Promise.all([
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('summit_registrations').select('*', { count: 'exact', head: true }),
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
      ]);

      setStats({
        projects: pCount || 0,
        summits: sCount || 0,
        students: uCount || 0,
      });
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold font-space text-white mb-8">Admin Overview</h1>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex items-center space-x-4">
          <div className="bg-primary-500/20 p-4 rounded-lg">
            <FolderKanban className="text-primary-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Total Projects</p>
            <p className="text-2xl font-bold text-white">{stats.projects}</p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex items-center space-x-4">
          <div className="bg-blue-500/20 p-4 rounded-lg">
            <Users className="text-blue-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Summit Registrations</p>
            <p className="text-2xl font-bold text-white">{stats.summits}</p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex items-center space-x-4">
          <div className="bg-green-500/20 p-4 rounded-lg">
            <FileText className="text-green-500 w-8 h-8" />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Registered Students</p>
            <p className="text-2xl font-bold text-white">{stats.students}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

