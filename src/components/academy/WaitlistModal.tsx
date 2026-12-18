import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, CheckCircle2, MessageCircle, Calendar } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AgeGroupId,
  MonthlyCohort,
  PROGRAM_TRACKS,
  TrackId,
} from '@/src/config/academy';
import { academyService } from '@/src/services/academyService';

export type WaitlistTarget =
  | { kind: 'track'; trackId: TrackId }
  | { kind: 'cohort'; cohort: MonthlyCohort };

interface WaitlistModalProps {
  isOpen: boolean;
  target: WaitlistTarget | null;
  defaultAgeGroup: AgeGroupId;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  target,
  defaultAgeGroup,
  onClose,
}) => {
  const isCohort = target?.kind === 'cohort';
  const cohort = isCohort ? target.cohort : null;
  const track =
    !isCohort && target?.kind === 'track'
      ? PROGRAM_TRACKS.find((t) => t.id === target.trackId) || PROGRAM_TRACKS[1]
      : PROGRAM_TRACKS[1];

  const headerSubtitle = isCohort ? '2027 Cohort Waitlist' : 'Priority Track Waitlist';
  const headerTitle = isCohort && cohort ? `${cohort.monthYear} Cohort` : track.softwareName;
  const dbTrackId = isCohort && cohort ? cohort.id : track.id;
  const dbTrackName =
    isCohort && cohort
      ? `Young App Builders — ${cohort.monthYear} Cohort (${cohort.openingWeekend})`
      : track.softwareName;

  const [parentName, setParentName] = useState('');
  const [contact, setContact] = useState('');
  const [childAge, setChildAge] = useState(
    defaultAgeGroup === '7-9' ? '8' : defaultAgeGroup === '10-13' ? '11' : '15'
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    setSubmitted(false);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, dbTrackId, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !contact.trim()) return;

    setSubmitting(true);
    await academyService.submitWaitlist({
      track_id: dbTrackId,
      track_name: dbTrackName,
      parent_name: parentName.trim(),
      contact: contact.trim(),
      child_age: childAge ? Number(childAge) : null,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  const waMessage =
    isCohort && cohort
      ? `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName}! Please reserve a waitlist seat for my child (Age ${childAge}) in the ${cohort.monthYear} Cohort (${cohort.openingWeekend}) for Young App Builders. Parent: ${parentName}, Contact: ${contact}.`
      : `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName}! Please add my child (Age ${childAge}) to the priority waitlist for ${track.title} (${track.softwareName}). Parent: ${parentName}, Contact: ${contact}.`;

  const waUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    waMessage
  )}`;

  return (
    <AnimatePresence>
      {isOpen && target && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-nax-navy/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: 'spring', damping: 30, stiffness: 340 }}
            className="relative w-full sm:max-w-md rounded-t-[28px] sm:rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/5 overflow-hidden z-10"
          >
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-11 h-1.5 rounded-full bg-slate-200" />
            </div>

            <div className="px-6 py-4 sm:py-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-nax-navy text-white flex items-center justify-center">
                  {isCohort ? <Calendar className="w-4 h-4 text-amber-400" /> : <Bell className="w-4 h-4 text-sky-400" />}
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {headerSubtitle}
                  </p>
                  <h3 className="text-lg font-extrabold text-nax-navy">{headerTitle}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close waitlist modal"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="text-center space-y-4 py-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-nax-navy">
                      Waitlist Spot Reserved!
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">
                      {isCohort && cohort ? (
                        <>
                          We&apos;ll notify you first before <strong>{cohort.monthYear}</strong>{' '}
                          ({cohort.openingWeekend}) opens for final seat confirmation.
                        </>
                      ) : (
                        <>
                          We&apos;ll notify you first when <strong>{track.title}</strong> opens for
                          enrollment on {track.softwareName}.
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nax-btn-whatsapp w-full text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm on WhatsApp (Optional)</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="nax-btn-secondary w-full text-sm"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isCohort && cohort ? (
                      <>
                        Reserve priority notice for the{' '}
                        <strong className="text-nax-navy">{cohort.monthYear} Cohort</strong>{' '}
                        (<strong>{cohort.openingWeekend}</strong> · {cohort.schoolContext}).
                      </>
                    ) : (
                      <>
                        Reserve early access and launch discounts for{' '}
                        <strong className="text-nax-navy">{track.title}</strong> powered by{' '}
                        <strong className="text-nax-navy">{track.softwareName}</strong>.
                      </>
                    )}
                  </p>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Parent Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-nax-navy focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      WhatsApp Number or Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+234... or parent@email.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-nax-navy focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Child&apos;s Age *
                    </label>
                    <input
                      type="number"
                      min={6}
                      max={18}
                      required
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-nax-navy focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="nax-btn-primary w-full py-3.5 text-sm"
                  >
                    <Bell className="w-4 h-4" />
                    <span>
                      {submitting
                        ? 'Reserving...'
                        : isCohort && cohort
                        ? `Reserve ${cohort.monthName} 2027 Waitlist`
                        : `Join ${track.softwareName} Waitlist`}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
