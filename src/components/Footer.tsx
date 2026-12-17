import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MessageCircle, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';
import { ACADEMY_CONFIG } from '@/src/config/academy';

export const Footer = () => {
  const whatsappUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${ACADEMY_CONFIG.parentCompany} / NAX Academy! I would like to learn more about enrolling my child in Young App Builders.`
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Legal Trust Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="w-9 h-9 text-emerald-500 shrink-0" />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl text-white leading-none">
                  NAX <span className="text-emerald-400">Academy</span>
                </span>
                <span className="text-xs text-slate-400 mt-0.5">The New Age X</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Live, structured online tech education for ages 7–17 — empowering students to build
              real apps, animations, and smart systems.
            </p>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {ACADEMY_CONFIG.parentCompany} ({ACADEMY_CONFIG.rcNumber})
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{ACADEMY_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Learning Portals */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              NAX Software Ecosystem
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between gap-2">
                <a
                  href={ACADEMY_CONFIG.studentPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>Young App Builders (YAB)</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                  Live
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <a href="#programs" className="hover:text-violet-300 transition-colors">
                  NAX Animation Studio
                </a>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                  Soon
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <a href="#programs" className="hover:text-amber-300 transition-colors">
                  Buildray Robotics
                </a>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                  Soon
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              For Parents &amp; Students
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#track-matcher" className="hover:text-emerald-400 transition-colors">
                  Find Your Child&apos;s Track
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">
                  How Online Classes Work
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-emerald-400 transition-colors">
                  Pricing &amp; Multi-Month Plans
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-emerald-400 transition-colors">
                  Parent FAQ
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_CONFIG.studentPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>Student Portal (YAB)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Parent Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Admissions &amp; Support
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {ACADEMY_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={`tel:${ACADEMY_CONFIG.callPhoneDisplay}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-sm font-medium px-4 py-2.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call: {ACADEMY_CONFIG.callPhoneDisplay}</span>
              </a>
              <a
                href={`mailto:${ACADEMY_CONFIG.admissionsEmail}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{ACADEMY_CONFIG.admissionsEmail}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} NAX Academy (The New Age X). A Product of{' '}
            <span className="text-slate-300 font-medium">
              {ACADEMY_CONFIG.parentCompany} ({ACADEMY_CONFIG.rcNumber})
            </span>
            .
          </p>
          <p className="text-slate-400">
            100% Online · Fri &amp; Sat Live (2 hrs) · Recorded Replays Included
          </p>
        </div>
      </div>
    </footer>
  );
};
