import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ExternalLink, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { ACADEMY_CONFIG } from '@/src/config/academy';

const navLinks = [
  { name: 'Programs', href: '#programs' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: '2027 Cohorts', href: '#cohorts' },
  { name: 'Pricing & Plans', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/85 backdrop-blur-xl border-b border-slate-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Logo className="w-9 h-9 group-hover:scale-105 transition-transform shrink-0" />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base sm:text-xl text-nax-navy leading-none tracking-tight">
                NAX <span className="text-blue-600">Tech Academy</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500 mt-0.5">
                The New Age X · {ACADEMY_CONFIG.parentCompany}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={ACADEMY_CONFIG.studentPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-nax-navy hover:text-blue-700 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all"
            >
              <span>Student Portal (YAB)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <a
              href="#pricing"
              onClick={(e) => handleSectionClick(e, '#pricing')}
              className="nax-btn-primary py-2.5 px-5 text-sm"
            >
              <span>Enroll Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="#pricing"
              onClick={(e) => handleSectionClick(e, '#pricing')}
              className="inline-flex items-center bg-blue-600 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-xs hover:bg-blue-700 transition-colors"
            >
              Enroll Now
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="text-slate-600 hover:text-nax-navy p-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-b border-slate-200 shadow-lg"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSectionClick(e, link.href)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={ACADEMY_CONFIG.studentPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="nax-btn-secondary w-full text-sm py-2.5"
                >
                  <span>Student Portal (YAB)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="#pricing"
                  onClick={(e) => handleSectionClick(e, '#pricing')}
                  className="nax-btn-primary w-full text-sm py-2.5"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
