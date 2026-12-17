import React, { useEffect, useState } from 'react';
import { Quote, ExternalLink, Sparkles, UserCheck } from 'lucide-react';
import {
  AcademyInstructor,
  AcademyStudentProject,
  AcademyTestimonial,
  academyService,
} from '@/src/services/academyService';

export const SocialProofSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<AcademyTestimonial[]>([]);
  const [projects, setProjects] = useState<AcademyStudentProject[]>([]);
  const [instructors, setInstructors] = useState<AcademyInstructor[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    academyService.getPublicSocialProof().then((data) => {
      if (!active) return;
      setTestimonials(data.testimonials);
      setProjects(data.projects);
      setInstructors(data.instructors);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (
    !loaded ||
    (testimonials.length === 0 && projects.length === 0 && instructors.length === 0)
  ) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Sample Student Projects */}
        {projects.length > 0 && (
          <div>
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Student Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Real Projects Built by Young App Builders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="nax-card p-6 flex flex-col justify-between hover:border-emerald-300"
                >
                  <div>
                    {proj.image_url && (
                      <img
                        src={proj.image_url}
                        alt={proj.title}
                        className="w-full h-40 object-cover rounded-xl mb-4 border border-slate-100"
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        {proj.tier}
                      </span>
                      {proj.student_age && (
                        <span className="text-xs text-slate-500">Age {proj.student_age}</span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-950">{proj.title}</h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      Built by {proj.student_name}
                    </p>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {proj.demo_url && (
                    <a
                      href={proj.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Parent Testimonials */}
        {testimonials.length > 0 && (
          <div>
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                <Quote className="w-3.5 h-3.5" />
                What Parents Say
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Trusted by Families
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="nax-card p-6 flex flex-col justify-between bg-slate-50/50">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200/80">
                    <p className="font-bold text-slate-950 text-sm">{t.parent_name}</p>
                    <p className="text-xs text-slate-500">
                      {t.location_or_role}
                      {t.child_tier ? ` · ${t.child_tier}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructors / Founder Bio */}
        {instructors.length > 0 && (
          <div>
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                <UserCheck className="w-3.5 h-3.5" />
                Meet the Team
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Led by Dedicated Educators &amp; Engineers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {instructors.map((inst) => (
                <div key={inst.id} className="nax-card p-6 flex items-start gap-4">
                  {inst.photo_url ? (
                    <img
                      src={inst.photo_url}
                      alt={inst.name}
                      className="w-14 h-14 rounded-2xl object-cover shrink-0 border border-slate-200"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 font-extrabold text-lg flex items-center justify-center shrink-0">
                      {inst.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3 className="text-base font-extrabold text-slate-950">{inst.name}</h3>
                    <p className="text-xs font-semibold text-emerald-700">{inst.role}</p>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{inst.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
