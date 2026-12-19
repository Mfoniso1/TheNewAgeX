import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Send,
  Sparkles,
  Square,
  MessageCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  ArrowRight,
  Headphones,
  Calendar,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AgeGroupId,
  getFreeTrialWhatsAppUrl,
  getNextCohortInfo,
} from '@/src/config/academy';

export interface VoiceAgentAction {
  type:
    | 'scroll_to_section'
    | 'select_age_tier'
    | 'select_uni_track'
    | 'select_plan'
    | 'open_enrollment'
    | 'open_cohort_waitlist'
    | 'open_track_waitlist'
    | 'suggest_free_trial';
  target?: string;
}

interface MessageItem {
  role: 'user' | 'assistant';
  content: string;
  actionLabel?: string;
  showTrialCta?: boolean;
}

interface VoiceAdvisorWidgetProps {
  onExecuteAction: (action: VoiceAgentAction) => string | null;
  suppressInvite?: boolean;
}

type WidgetMode = 'tour' | 'ai';
type TourSceneId = 'welcome' | 'age-7-9' | 'age-10-13' | 'age-14-17' | 'uni-18' | 'schedule' | 'close';

interface TourScene {
  id: TourSceneId;
  stepLabel: string;
  title: string;
  script: string;
  action?: VoiceAgentAction;
}

const STARTER_CHIPS = [
  'My child is 10 years old',
  'Show 6-month plan price',
  'What if NEPA takes light?',
  'Book a free 30-min trial',
];

const AI_WELCOME =
  'Hi! Ask me any custom question by voice or text — or tap WhatsApp anytime to speak with a real NAX admissions advisor.';

function buildTourScenes(): Record<TourSceneId, TourScene> {
  const nextCohort = getNextCohortInfo();
  return {
    welcome: {
      id: 'welcome',
      stepLabel: 'Step 1 of 4 · Welcome',
      title: 'Kids (7–17) & University (18+)',
      script: `Welcome to NAX Tech Academy by Page Solutions Limited! We train kids ages 7 to 17 on Young App Builders, and university students 18 and above in Web Development and Mobile App Development. Tap an age button below — Ages 7 to 9, 10 to 13, 14 to 17, or University 18 Plus — so I can show you the right track!`,
    },
    'age-7-9': {
      id: 'age-7-9',
      stepLabel: 'Step 2 of 4 · Explorers (Ages 7–9)',
      title: 'Starter Real-World Projects + Typing Lab!',
      script:
        "Awesome! They will use our 24/7 self-paced Typing and Coding Lab on Young App Builders to build real starter solutions like a Homework and Exam Timetable Board, a School Tuck-Shop Pocket Money Guide, and a Family Lunch Tracker — earning Memory Stars without copy-pasting. Now tap 'How does it fit school and NEPA' below, or tap 'Jump straight to Fees and Discounts'.",
      action: { type: 'select_age_tier', target: '7-9' },
    },
    'age-10-13': {
      id: 'age-10-13',
      stepLabel: 'Step 2 of 4 · Builders (Ages 10–13)',
      title: 'Community Problem-Solving Projects!',
      script:
        "Great age! On our Young App Builders portal and 24/7 Typing Lab, they will build real community webpages like a Neighborhood Emergency Help Card, a Rainy-Day Road and Flood Safety Board for Port Harcourt and Lagos, and a School Lost and Found Board — earning Memory Stars from memory! Now tap 'How does it fit school and NEPA' below, or tap 'Jump straight to Fees and Discounts'.",
      action: { type: 'select_age_tier', target: '10-13' },
    },
    'age-14-17': {
      id: 'age-14-17',
      stepLabel: 'Step 2 of 4 · Innovators (Ages 14–17)',
      title: 'Creator, Champion & Capstone Portfolio!',
      script:
        "Perfect timing! Teens progress through our 10-project Research Lab and 24/7 Typing and Coding Lab to build a Clean Compound Recycling page, an Explore My City Guide, a School Football and Coding Hub with CSS Flexbox, and a custom Capstone project. Now tap 'How does it fit school and NEPA' below, or tap 'Jump straight to Fees and Discounts'.",
      action: { type: 'select_age_tier', target: '14-17' },
    },
    'uni-18': {
      id: 'uni-18',
      stepLabel: 'Step 2 · University & 18+ Tracks',
      title: 'Web, Mobile, Video Animation & Dual Bundle',
      script:
        "Awesome! For university and 18 plus students, Video Animation is 30,000 Naira monthly or 25,000 Naira monthly on our 1-Year plan. Web or Mobile App Development is 40,000 Naira monthly, 35,000 Naira on our 1-Year plan, or take BOTH Web and Mobile together for 60,000 Naira monthly on our 1-Year Dual Bundle! Portal access activates on your cohort resumption day with flexible mentor booking. Tap 'See 18+ Plans' or 'Enroll Now' below.",
      action: { type: 'select_uni_track', target: 'web-dev' },
    },
    schedule: {
      id: 'schedule',
      stepLabel: 'Step 3 of 4 · Fits School & NEPA',
      title: 'Weekend Live Classes + 100% Recorded',
      script:
        "Live classes hold Fridays and Saturdays for 2 hours each, so they never clash with weekday homework. And if NEPA takes light or network fluctuates, every single class is 100 percent recorded for easy rewatch! Tap 'See Tuition and Save up to 20 percent' below to check our plans, or tap 'Browse All 2027 Monthly Cohorts'.",
      action: { type: 'scroll_to_section', target: '#how-it-works' },
    },
    close: {
      id: 'close',
      stepLabel: 'Step 4 of 4 · Tuition & Next Step',
      title: 'Flexible Plans + 10% Sibling Off',
      script: `Tuition starts at 30,000 Naira a month, or save 12 percent on 6 months and 20 percent on a full year, plus an automatic 10 percent sibling discount. Tap 'Enroll Now' below to lock in a seat for ${nextCohort.monthYear}, tap 'Book Free 30-Min Trial' to try a class first, or tap 'Real Staff' or 'Ask NAX AI' to continue chatting with us!`,
      action: { type: 'select_plan', target: '6-months' },
    },
  };
}

export const VoiceAdvisorWidget: React.FC<VoiceAdvisorWidgetProps> = ({
  onExecuteAction,
  suppressInvite = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showInviteBanner, setShowInviteBanner] = useState(false);
  const [mode, setMode] = useState<WidgetMode>('tour');
  const [tourScene, setTourScene] = useState<TourSceneId>('welcome');

  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([
    { role: 'assistant', content: AI_WELCOME },
  ]);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const tourScenes = buildTourScenes();
  const currentScene = tourScenes[tourScene];

  const speechRecognitionSupported =
    typeof window !== 'undefined' &&
    Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  // Show intriguing 60-second audio tour invite 1.8s after Welcome Chooser is dismissed
  useEffect(() => {
    if (suppressInvite || typeof window === 'undefined') return;
    if (window.sessionStorage.getItem('nax_tour_invite_dismissed') === '1') return;

    const timer = window.setTimeout(() => {
      setShowInviteBanner(true);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [suppressInvite]);

  const dismissInvite = () => {
    setShowInviteBanner(false);
    try {
      window.sessionStorage.setItem('nax_tour_invite_dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakText = (text: string) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.01;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            /en-NG|en-GB/i.test(v.lang) &&
            /natural|google|samantha|daniel|female/i.test(v.name)
        ) ||
        voices.find(
          (v) =>
            /en-GB|en-US/i.test(v.lang) &&
            /google|natural|aria|jenny|samantha/i.test(v.name)
        ) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) utterance.voice = preferred;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop?.();
    };
  }, []);

  const goToScene = (sceneId: TourSceneId) => {
    const next = tourScenes[sceneId];
    setTourScene(sceneId);
    if (next.action) {
      onExecuteAction(next.action);
    }
    speakText(next.script);
  };

  const handleStartTour = () => {
    dismissInvite();
    setMode('tour');
    setIsOpen(true);
    goToScene('welcome');
  };

  const handleOpenLauncher = () => {
    dismissInvite();
    setIsOpen(true);
    if (mode === 'tour') {
      speakText(currentScene.script);
    }
  };

  const handleClose = () => {
    stopSpeaking();
    recognitionRef.current?.stop?.();
    setIsListening(false);
    setIsOpen(false);
  };

  const handleSelectAgeInTour = (age: AgeGroupId) => {
    if (age === '7-9') goToScene('age-7-9');
    else if (age === '10-13') goToScene('age-10-13');
    else goToScene('age-14-17');
  };

  const sendAiMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isThinking) return;

    stopSpeaking();
    setErrorMsg(null);
    setInputText('');

    const nextMessages: MessageItem[] = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setIsThinking(true);

    try {
      const res = await fetch('/api/voice-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not reach NAX AI Advisor.');
      }

      const reply: string = data.reply || 'How can I help you explore NAX Tech Academy today?';
      const action: VoiceAgentAction | null = data.action || null;

      let actionLabel: string | undefined;
      let showTrialCta = false;

      if (action) {
        if (action.type === 'suggest_free_trial') {
          showTrialCta = true;
          actionLabel = 'Free 30-Min Trial ready below';
        } else {
          const label = onExecuteAction(action);
          if (label) actionLabel = label;
          if (
            action.type === 'open_enrollment' ||
            action.type === 'open_cohort_waitlist' ||
            action.type === 'open_track_waitlist'
          ) {
            setTimeout(() => setIsOpen(false), 1200);
          }
        }
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply, actionLabel, showTrialCta },
      ]);
      speakText(reply);
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          'AI Advisor is temporarily offline. Tap below to chat with our real admissions staff on WhatsApp.'
      );
    } finally {
      setIsThinking(false);
    }
  };

  const toggleListening = () => {
    if (!speechRecognitionSupported) {
      setErrorMsg('Voice microphone is not supported in this browser — type your question below.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop?.();
      setIsListening(false);
      return;
    }

    stopSpeaking();
    setErrorMsg(null);

    try {
      const SpeechRec =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRec();
      recognition.lang = 'en-NG';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setErrorMsg('Microphone permission was blocked. Allow mic access or type below.');
        }
      };
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          sendAiMessage(transcript);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setErrorMsg('Could not start microphone. Please type your question below.');
    }
  };

  const freeTrialUrl = getFreeTrialWhatsAppUrl();
  const realStaffWhatsAppUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName} Admissions! I just listened to the parent audio tour and would like to speak with an admissions advisor.`
  )}`;

  return (
    <>
      {/* 1.5s Slide-In Intriguing Parent Audio Tour Invitation Card */}
      <AnimatePresence>
        {!isOpen && showInviteBanner && (
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:w-[340px] md:bottom-22 md:right-5 z-40 rounded-3xl bg-nax-navy text-white p-4 shadow-[0_20px_50px_rgba(11,31,58,0.34)] ring-1 ring-white/15"
          >
            <button
              type="button"
              onClick={dismissInvite}
              aria-label="Dismiss audio tour invite"
              className="absolute top-3 right-3 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-start gap-3 pr-5">
              <div className="w-10 h-10 rounded-2xl bg-amber-400/20 ring-1 ring-amber-400/40 flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  60-Second Parent Audio Guide
                </p>
                <p className="text-sm font-bold text-white leading-snug mt-0.5">
                  Busy parent? Let me walk you through NAX Tech Academy.
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleStartTour}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 px-3.5 shadow-sm transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Audio Tour</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissInvite();
                  setMode('ai');
                  setIsOpen(true);
                }}
                className="rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold py-2.5 px-3 transition-colors cursor-pointer"
              >
                Ask AI
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Launcher (when invite is dismissed & panel is closed) */}
      {!isOpen && !showInviteBanner && (
        <motion.button
          type="button"
          onClick={handleOpenLauncher}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          aria-label="Open NAX Parent Audio Guide"
          className="fixed bottom-20 right-4 md:bottom-22 md:right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-nax-navy text-white shadow-[0_12px_32px_rgba(11,31,58,0.3)] ring-2 ring-white/20 px-4 py-3 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <Headphones className="w-4 h-4 text-sky-300 shrink-0" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">Audio Guide</span>
        </motion.button>
      )}

      {/* Unified Guided Audio Marketer + Optional AI Advisor Sheet */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[95] pointer-events-none flex items-end justify-end sm:p-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="sm:hidden fixed inset-0 bg-nax-navy/40 backdrop-blur-[2px] pointer-events-auto"
            />

            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', damping: 30, stiffness: 360 }}
              className="pointer-events-auto relative w-full sm:w-[410px] max-h-[84vh] bg-white rounded-t-[28px] sm:rounded-3xl shadow-[0_24px_70px_rgba(11,31,58,0.28)] ring-1 ring-slate-900/10 flex flex-col overflow-hidden"
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden flex justify-center pt-2.5 pb-0.5 bg-nax-navy">
                <div className="w-10 h-1 rounded-full bg-white/25" />
              </div>

              {/* Header + Mode Switcher (Guided Tour | Ask AI) */}
              <div className="bg-nax-navy text-white px-5 pt-4 pb-3 space-y-3 shrink-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-blue-600/30 ring-1 ring-sky-400/40 flex items-center justify-center shrink-0">
                      {isListening || isSpeaking ? (
                        <div className="flex items-end gap-0.5 h-4">
                          {[0, 1, 2, 3].map((bar) => (
                            <motion.span
                              key={bar}
                              animate={{ height: ['35%', '100%', '45%'] }}
                              transition={{
                                repeat: Infinity,
                                duration: 0.6,
                                delay: bar * 0.12,
                              }}
                              className={`w-1 rounded-full ${
                                isListening ? 'bg-amber-400' : 'bg-sky-300'
                              }`}
                            />
                          ))}
                        </div>
                      ) : mode === 'tour' ? (
                        <Headphones className="w-5 h-5 text-amber-300" />
                      ) : (
                        <Sparkles className="w-5 h-5 text-sky-300" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-white truncate">
                        {mode === 'tour' ? 'NAX Parent Audio Guide' : 'NAX AI Voice Advisor'}
                      </h3>
                      <p className="text-[11px] text-sky-200/90">
                        {isListening
                          ? 'Listening...'
                          : isThinking
                          ? 'Thinking...'
                          : isSpeaking
                          ? 'Speaking aloud...'
                          : mode === 'tour'
                          ? currentScene.stepLabel
                          : 'Ask any custom question'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {isSpeaking && (
                      <button
                        type="button"
                        onClick={stopSpeaking}
                        title="Stop speaking"
                        className="p-2 rounded-xl text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <Square className="w-4 h-4 fill-current" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (!isMuted) stopSpeaking();
                        setIsMuted(!isMuted);
                      }}
                      title={isMuted ? 'Unmute voice' : 'Mute voice'}
                      className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Close guide"
                      className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 2-Tab Switcher: Guided Audio Tour (Zero AI) | Ask AI */}
                <div className="grid grid-cols-2 gap-1 bg-white/10 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setMode('tour');
                    }}
                    className={`rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      mode === 'tour' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    60s Guided Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setMode('ai');
                    }}
                    className={`rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      mode === 'ai' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Ask AI Advisor
                  </button>
                </div>
              </div>

              {/* MODE 1: ZERO-AI GUIDED AUDIO MARKETER */}
              {mode === 'tour' ? (
                <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar bg-nax-surface">
                  {/* Live Caption Card */}
                  <div className="rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-900/5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        {currentScene.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(currentScene.script)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Replay
                      </button>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentScene.script}
                    </p>
                  </div>

                  {/* Interactive Scene Choices */}
                  {tourScene === 'welcome' && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Who Is Enrolling? Tap Below:
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {(['7-9', '10-13', '14-17'] as AgeGroupId[]).map((age) => (
                          <button
                            key={age}
                            type="button"
                            onClick={() => handleSelectAgeInTour(age)}
                            className="rounded-xl bg-white hover:bg-blue-600 hover:text-white text-nax-navy ring-1 ring-slate-200 hover:ring-blue-600 py-3 px-2 text-xs font-extrabold transition-all cursor-pointer shadow-2xs"
                          >
                            Ages {age}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => goToScene('uni-18')}
                        className="w-full rounded-xl bg-nax-navy hover:bg-blue-700 text-white py-3 px-3 text-xs font-extrabold transition-all cursor-pointer shadow-xs"
                      >
                        University &amp; 18+ (Web &amp; Mobile App Dev)
                      </button>
                    </div>
                  )}

                  {tourScene === 'uni-18' && (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          onExecuteAction({ type: 'select_plan', target: 'uni-12-months' });
                          handleClose();
                        }}
                        className="nax-btn-primary w-full py-3 text-sm"
                      >
                        <span>See 18+ Plans (₦35k/mo 1-Year)</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          onExecuteAction({ type: 'open_enrollment', target: 'uni-1-month' });
                          setIsOpen(false);
                        }}
                        className="nax-btn-secondary w-full py-2.5 text-xs"
                      >
                        Enroll Now (Polaris Bank / WhatsApp)
                      </button>
                    </div>
                  )}

                  {(tourScene === 'age-7-9' ||
                    tourScene === 'age-10-13' ||
                    tourScene === 'age-14-17') && (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => goToScene('schedule')}
                        className="nax-btn-primary w-full py-3 text-sm"
                      >
                        <span>How does it fit school &amp; NEPA?</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goToScene('close')}
                        className="nax-btn-secondary w-full py-2.5 text-xs"
                      >
                        Jump straight to Fees &amp; Discounts
                      </button>
                    </div>
                  )}

                  {tourScene === 'schedule' && (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => goToScene('close')}
                        className="nax-btn-primary w-full py-3 text-sm"
                      >
                        <span>See Tuition &amp; Save up to 20%</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onExecuteAction({ type: 'scroll_to_section', target: '#cohorts' });
                          handleClose();
                        }}
                        className="nax-btn-secondary w-full py-2.5 text-xs"
                      >
                        <Calendar className="w-3.5 h-3.5 text-blue-600" />
                        <span>Browse All 2027 Monthly Cohorts</span>
                      </button>
                    </div>
                  )}

                  {tourScene === 'close' && (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          onExecuteAction({ type: 'open_enrollment', target: 'current' });
                          setIsOpen(false);
                        }}
                        className="nax-btn-primary w-full py-3 text-sm"
                      >
                        <span>Enroll Now (Polaris Bank / WhatsApp)</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <a
                        href={freeTrialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nax-btn-whatsapp w-full py-3 text-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Book Free 30-Min Trial</span>
                      </a>
                    </div>
                  )}

                  {/* Always-Available Referral Footer: Real Admissions Staff OR AI */}
                  <div className="pt-3 border-t border-slate-200/80 space-y-2">
                    <p className="text-[11px] font-semibold text-slate-500 text-center">
                      Have a specific question? Choose who you&apos;d like to talk to:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={realStaffWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200 py-2.5 px-3 text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Real Staff</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          setMode('ai');
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 ring-1 ring-blue-200 py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>Ask NAX AI</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* MODE 2: OPTIONAL OPENROUTER AI VOICE & TEXT ADVISOR */
                <>
                  <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3 bg-nax-surface">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col ${
                          msg.role === 'user' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-blue-600 text-white rounded-br-md'
                              : 'bg-white text-slate-700 ring-1 ring-slate-900/5 shadow-2xs rounded-bl-md'
                          }`}
                        >
                          {msg.content}
                        </div>

                        {msg.actionLabel && (
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 bg-teal-50 ring-1 ring-teal-200/80 px-2.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                            {msg.actionLabel}
                          </span>
                        )}

                        {msg.showTrialCta && (
                          <a
                            href={freeTrialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Book Free 30-Min Trial on WhatsApp</span>
                          </a>
                        )}
                      </div>
                    ))}

                    {isThinking && (
                      <div className="flex items-start">
                        <div className="rounded-2xl rounded-bl-md bg-white ring-1 ring-slate-900/5 px-4 py-2.5 text-xs text-slate-500">
                          Thinking...
                        </div>
                      </div>
                    )}

                    {errorMsg && (
                      <div className="rounded-xl bg-rose-50 ring-1 ring-rose-200 text-rose-800 px-3 py-2.5 text-xs space-y-2">
                        <p>{errorMsg}</p>
                        <a
                          href={realStaffWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-emerald-700 underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Chat with Real Admissions Staff on WhatsApp
                        </a>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {messages.length <= 2 && (
                    <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
                      {STARTER_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => sendAiMessage(chip)}
                          className="shrink-0 rounded-full bg-nax-sky/80 hover:bg-blue-100 text-nax-navy text-[11px] font-semibold px-3 py-1.5 transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendAiMessage(inputText);
                    }}
                    className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={toggleListening}
                      aria-label={isListening ? 'Stop listening' : 'Tap to speak'}
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                        isListening
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30 animate-pulse'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/25'
                      }`}
                    >
                      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>

                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={isListening ? 'Listening...' : 'Ask NAX AI or tap mic...'}
                      className="flex-1 rounded-xl bg-slate-50 ring-1 ring-slate-200 px-3.5 py-2.5 text-sm text-nax-navy placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <button
                      type="submit"
                      disabled={!inputText.trim() || isThinking}
                      aria-label="Send message"
                      className="w-10 h-10 rounded-xl bg-nax-navy text-white flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-slate-900 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
