import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { FolderKanban, Users } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [summits, setSummits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Fetch projects the user has joined
        const { data: memberData } = await supabase
          .from('project_members')
          .select(`
            project_id,
            projects ( id, name, description, category )
          `)
          .eq('user_id', user.id);

        if (memberData) {
          setProjects(memberData.map((m: any) => m.projects));
        }

        // Fetch summit registrations
        const { data: summitData } = await supabase
          .from('summit_registrations')
          .select('*')
          .eq('email', user.email);

        if (summitData) setSummits(summitData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) return <div className="p-8 text-zinc-400">Loading dashboard...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold font-space text-white mb-8">Dashboard Overview</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* My Projects */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <FolderKanban className="text-primary-500 w-6 h-6" />
            <h2 className="text-xl font-bold text-white">My Projects</h2>
          </div>
          
          {projects.length === 0 ? (
            <p className="text-zinc-500">You haven't joined any projects yet.</p>
          ) : (
            <ul className="space-y-4">
              {projects.map((project: any) => (
                <li key={project.id} className="bg-zinc-950 p-4 rounded-lg border border-zinc-800">
                  <h3 className="font-semibold text-white">{project.name}</h3>
                  <p className="text-sm text-zinc-400 mt-1 line-clamp-2">{project.description}</p>
                  <span className="inline-block mt-2 text-xs font-mono text-primary-400 bg-primary-500/10 px-2 py-1 rounded">
                    {project.category}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* My Summits */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Users className="text-primary-500 w-6 h-6" />
            <h2 className="text-xl font-bold text-white">Summit Registrations</h2>
          </div>

          {summits.length === 0 ? (
            <p className="text-zinc-500">You haven't registered for any summits.</p>
          ) : (
            <ul className="space-y-4">
              {summits.map((summit: any) => (
                <li key={summit.id} className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-white">{summit.name}</h3>
                    <p className="text-sm text-zinc-400 mt-1">{new Date(summit.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded uppercase tracking-wider ${
                    summit.status === 'confirmed' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {summit.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

