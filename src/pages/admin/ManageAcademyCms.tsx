import React, { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Trash2, CheckCircle2, Users, MessageSquare, FolderKanban, UserCheck } from 'lucide-react';
import type {
  AcademyInstructor,
  AcademyStudentProject,
  AcademyTestimonial,
} from '@/src/services/academyService';

type TabId = 'enrollments' | 'waitlist' | 'testimonials' | 'projects' | 'instructors';

export const ManageAcademyCms: React.FC = () => {
  const [tab, setTab] = useState<TabId>('enrollments');
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [waitlist, setWaitlist] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<AcademyTestimonial[]>([]);
  const [projects, setProjects] = useState<AcademyStudentProject[]>([]);
  const [instructors, setInstructors] = useState<AcademyInstructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  // Forms
  const [tForm, setTForm] = useState({ quote: '', parent_name: '', location_or_role: 'Parent, Port Harcourt', child_tier: 'Builders (10–13)' });
  const [pForm, setPForm] = useState({ title: '', student_name: '', student_age: '11', tier: 'Builders (10–13)', description: '', demo_url: '', image_url: '' });
  const [iForm, setIForm] = useState({ name: '', role: 'Lead Instructor / Founder', bio: '', photo_url: '' });

  const loadAll = async () => {
    setLoading(true);
    const [eRes, wRes, tRes, pRes, iRes] = await Promise.all([
      supabase.from('academy_enrollments').select('*').order('created_at', { ascending: false }),
      supabase.from('academy_waitlist').select('*').order('created_at', { ascending: false }),
      supabase.from('academy_testimonials').select('*').order('created_at', { ascending: false }),
      supabase.from('academy_student_projects').select('*').order('created_at', { ascending: false }),
      supabase.from('academy_instructors').select('*').order('display_order', { ascending: true }),
    ]);

    if (eRes.error?.code === '42P01') {
      setNotice('Run supabase_academy_schema.sql in your Supabase SQL Editor first to enable the NAX Academy CMS tables.');
    } else {
      setNotice(null);
    }

    setEnrollments(eRes.data || []);
    setWaitlist(wRes.data || []);
    setTestimonials((tRes.data as AcademyTestimonial[]) || []);
    setProjects((pRes.data as AcademyStudentProject[]) || []);
    setInstructors((iRes.data as AcademyInstructor[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tForm.quote.trim() || !tForm.parent_name.trim()) return;
    await supabase.from('academy_testimonials').insert({ ...tForm, active: true });
    setTForm({ quote: '', parent_name: '', location_or_role: 'Parent, Port Harcourt', child_tier: 'Builders (10–13)' });
    loadAll();
  };

  const addProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pForm.title.trim() || !pForm.student_name.trim()) return;
    await supabase.from('academy_student_projects').insert({
      title: pForm.title,
      student_name: pForm.student_name,
      student_age: pForm.student_age ? Number(pForm.student_age) : null,
      tier: pForm.tier,
      description: pForm.description,
      demo_url: pForm.demo_url || null,
      image_url: pForm.image_url || null,
      active: true,
    });
    setPForm({ title: '', student_name: '', student_age: '11', tier: 'Builders (10–13)', description: '', demo_url: '', image_url: '' });
    loadAll();
  };

  const addInstructor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!iForm.name.trim() || !iForm.bio.trim()) return;
    await supabase.from('academy_instructors').insert({
      name: iForm.name,
      role: iForm.role,
      bio: iForm.bio,
      photo_url: iForm.photo_url || null,
      active: true,
    });
    setIForm({ name: '', role: 'Lead Instructor / Founder', bio: '', photo_url: '' });
    loadAll();
  };

  const deleteItem = async (table: string, id: string) => {
    await supabase.from(table).delete().eq('id', id);
    loadAll();
  };

  const updateEnrollmentStatus = async (id: string, status: 'pending' | 'verified' | 'cancelled') => {
    await supabase.from('academy_enrollments').update({ payment_status: status }).eq('id', id);
    loadAll();
  };

  const tabs: { id: TabId; label: string; count: number; icon: React.ElementType }[] = [
    { id: 'enrollments', label: 'Enrollments', count: enrollments.length, icon: Users },
    { id: 'waitlist', label: 'Waitlist', count: waitlist.length, icon: CheckCircle2 },
    { id: 'testimonials', label: 'Parent Testimonials', count: testimonials.length, icon: MessageSquare },
    { id: 'projects', label: 'Student Projects', count: projects.length, icon: FolderKanban },
    { id: 'instructors', label: 'Instructors / Founder', count: instructors.length, icon: UserCheck },
  ];

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold text-white">NAX Tech Academy CMS &amp; Leads</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Manage parent enrollments, waitlist signups, testimonials, student project showcases, and instructor bios.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 px-4 py-3 text-sm">
          {notice}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full">{item.count}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <p className="text-zinc-400 text-sm">Loading NAX Academy data...</p>
      ) : (
        <>
          {/* Enrollments */}
          {tab === 'enrollments' && (
            <div className="space-y-3">
              {enrollments.length === 0 ? (
                <p className="text-zinc-500 text-sm">No parent enrollments recorded yet.</p>
              ) : (
                enrollments.map((item) => (
                  <div key={item.id} className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-white">{item.parent_name}</p>
                      <p className="text-xs text-zinc-400">
                        WhatsApp: {item.parent_whatsapp} · Email: {item.parent_email}
                      </p>
                      <p className="text-xs text-emerald-400 mt-1">
                        {item.plan_label} · {item.student_count} student(s) · {item.cohort_label} · ₦{Number(item.total_payable).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 self-start">
                      <select
                        value={item.payment_status}
                        onChange={(e) =>
                          updateEnrollmentStatus(
                            item.id,
                            e.target.value as 'pending' | 'verified' | 'cancelled'
                          )
                        }
                        className="text-xs uppercase font-mono px-2.5 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 cursor-pointer"
                      >
                        <option value="pending">pending</option>
                        <option value="verified">verified</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteItem('academy_enrollments', item.id)}
                        className="p-1.5 text-zinc-500 hover:text-rose-400 cursor-pointer"
                        title="Delete enrollment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Waitlist */}
          {tab === 'waitlist' && (
            <div className="space-y-3">
              {waitlist.length === 0 ? (
                <p className="text-zinc-500 text-sm">No waitlist entries yet.</p>
              ) : (
                waitlist.map((item) => (
                  <div key={item.id} className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">{item.parent_name}</p>
                      <p className="text-xs text-zinc-400">
                        {item.track_name} · Contact: {item.contact} · Child Age: {item.child_age ?? 'N/A'}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Testimonials */}
          {tab === 'testimonials' && (
            <div className="space-y-6">
              <form onSubmit={addTestimonial} className="rounded-xl bg-zinc-900 border border-zinc-800 p-5 space-y-3">
                <h3 className="font-bold text-sm text-emerald-400">Add Parent Testimonial</h3>
                <textarea
                  required
                  value={tForm.quote}
                  onChange={(e) => setTForm({ ...tForm, quote: e.target.value })}
                  placeholder="Parent quote..."
                  rows={3}
                  className="w-full rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    value={tForm.parent_name}
                    onChange={(e) => setTForm({ ...tForm, parent_name: e.target.value })}
                    placeholder="Parent Name (e.g. Mrs. Chidinma)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    value={tForm.location_or_role}
                    onChange={(e) => setTForm({ ...tForm, location_or_role: e.target.value })}
                    placeholder="City / Role (e.g. Parent, Port Harcourt)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    value={tForm.child_tier}
                    onChange={(e) => setTForm({ ...tForm, child_tier: e.target.value })}
                    placeholder="Tier (e.g. Builders 10-13)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer">
                  <Plus className="w-4 h-4" /> Publish Testimonial
                </button>
              </form>

              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div key={t.id} className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-zinc-200">&ldquo;{t.quote}&rdquo;</p>
                      <p className="text-xs text-zinc-400 mt-1">
                        — {t.parent_name} ({t.location_or_role})
                      </p>
                    </div>
                    <button onClick={() => deleteItem('academy_testimonials', t.id)} className="text-zinc-500 hover:text-rose-400 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Student Projects */}
          {tab === 'projects' && (
            <div className="space-y-6">
              <form onSubmit={addProject} className="rounded-xl bg-zinc-900 border border-zinc-800 p-5 space-y-3">
                <h3 className="font-bold text-sm text-emerald-400">Add Sample Student Project</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    value={pForm.title}
                    onChange={(e) => setPForm({ ...pForm, title: e.target.value })}
                    placeholder="Project Title"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    required
                    value={pForm.student_name}
                    onChange={(e) => setPForm({ ...pForm, student_name: e.target.value })}
                    placeholder="Student First Name"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    type="number"
                    value={pForm.student_age}
                    onChange={(e) => setPForm({ ...pForm, student_age: e.target.value })}
                    placeholder="Age"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                </div>
                <textarea
                  required
                  value={pForm.description}
                  onChange={(e) => setPForm({ ...pForm, description: e.target.value })}
                  placeholder="Short description of what the student built..."
                  rows={2}
                  className="w-full rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    value={pForm.demo_url}
                    onChange={(e) => setPForm({ ...pForm, demo_url: e.target.value })}
                    placeholder="Live Demo URL (optional)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    value={pForm.image_url}
                    onChange={(e) => setPForm({ ...pForm, image_url: e.target.value })}
                    placeholder="Screenshot Image URL (optional)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer">
                  <Plus className="w-4 h-4" /> Publish Student Project
                </button>
              </form>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold text-white">{p.title} <span className="text-xs text-emerald-400">({p.student_name}, Age {p.student_age})</span></p>
                      <p className="text-xs text-zinc-400 mt-1">{p.description}</p>
                    </div>
                    <button onClick={() => deleteItem('academy_student_projects', p.id)} className="text-zinc-500 hover:text-rose-400 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructors / Founder */}
          {tab === 'instructors' && (
            <div className="space-y-6">
              <form onSubmit={addInstructor} className="rounded-xl bg-zinc-900 border border-zinc-800 p-5 space-y-3">
                <h3 className="font-bold text-sm text-emerald-400">Add Lead Instructor / Founder Bio</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={iForm.name}
                    onChange={(e) => setIForm({ ...iForm, name: e.target.value })}
                    placeholder="Full Name"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                  <input
                    required
                    value={iForm.role}
                    onChange={(e) => setIForm({ ...iForm, role: e.target.value })}
                    placeholder="Role (e.g. Founder & Lead Instructor)"
                    className="rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                  />
                </div>
                <textarea
                  required
                  value={iForm.bio}
                  onChange={(e) => setIForm({ ...iForm, bio: e.target.value })}
                  placeholder="Short parent-friendly bio..."
                  rows={3}
                  className="w-full rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                />
                <input
                  value={iForm.photo_url}
                  onChange={(e) => setIForm({ ...iForm, photo_url: e.target.value })}
                  placeholder="Photo URL (optional)"
                  className="w-full rounded-lg bg-black border border-zinc-700 px-3 py-2 text-sm text-white"
                />
                <button type="submit" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer">
                  <Plus className="w-4 h-4" /> Publish Instructor Bio
                </button>
              </form>

              <div className="space-y-3">
                {instructors.map((i) => (
                  <div key={i.id} className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold text-white">{i.name} <span className="text-xs text-emerald-400">· {i.role}</span></p>
                      <p className="text-xs text-zinc-400 mt-1">{i.bio}</p>
                    </div>
                    <button onClick={() => deleteItem('academy_instructors', i.id)} className="text-zinc-500 hover:text-rose-400 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
