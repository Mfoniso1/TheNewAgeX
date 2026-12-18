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
} from 'lucide-react';
import { ACADEMY_CONFIG, getFreeTrialWhatsAppUrl } from '@/src/config/academy';

export interface VoiceAgentAction {
  type:
    | 'scroll_to_section'
    | 'select_age_tier'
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
}

const STARTER_CHIPS = [
  'My child is 10 years old',
  'Show 6-month plan price',
  'What if NEPA takes light?',
  'Book a free 30-min trial',
];

const WELCOME_MESSAGE =
  'Hello! Welcome to NAX Tech Academy. Tap the mic or ask me anything — how old is your child so I can show you the best coding track?';

export const VoiceAdvisorWidget: React.FC<VoiceAdvisorWidgetProps> = ({
  onExecuteAction,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([
    { role: 'assistant', content: WELCOME_MESSAGE },
  ]);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const speechRecognitionSupported =
    typeof window !== 'undefined' &&
    Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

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
      utterance.rate = 1.02;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-NG|en-GB/i.test(v.lang) && /natural|google|samantha|daniel|female/i.test(v.name)) ||
        voices.find((v) => /en-GB|en-US/i.test(v.lang) && /google|natural|aria|jenny|samantha/i.test(v.name)) ||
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

  const handleOpen = () => {
    setIsOpen(true);
    if (!hasGreeted) {
      setHasGreeted(true);
      speakText(WELCOME_MESSAGE);
    }
  };

  const handleClose = () => {
    stopSpeaking();
    recognitionRef.current?.stop?.();
    setIsListening(false);
    setIsOpen(false);
  };

  const sendMessage = async (rawText: string) => {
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
        throw new Error(data?.error || 'Could not reach NAX Voice Advisor.');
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
          // If opening a full modal/sheet, minimize the voice card gently so parent sees the sheet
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
          'Voice Advisor is temporarily unavailable. You can chat with admissions directly on WhatsApp.'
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
          sendMessage(transcript);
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

  return (
    <>
      {/* Floating Voice Advisor Launcher (Clears Mobile Sticky Bar & Desktop WhatsApp Button) */}
      {!isOpen && (
        <motion.button
          type="button"
          onClick={handleOpen}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          aria-label="Open NAX Tech Academy Voice Advisor"
          className="fixed bottom-20 right-4 md:bottom-22 md:right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-nax-navy text-white shadow-[0_12px_32px_rgba(11,31,58,0.3)] ring-2 ring-white/20 px-4 py-3 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <Mic className="w-4 h-4 text-sky-300 shrink-0" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">Ask NAX Voice</span>
        </motion.button>
      )}

      {/* Voice Advisor Sheet (Bottom Sheet on Mobile, Floating Card on Desktop) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[95] pointer-events-none flex items-end justify-end sm:p-5">
            {/* Mobile subtle backdrop */}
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
              className="pointer-events-auto relative w-full sm:w-[400px] max-h-[82vh] bg-white rounded-t-[28px] sm:rounded-3xl shadow-[0_24px_70px_rgba(11,31,58,0.28)] ring-1 ring-slate-900/10 flex flex-col overflow-hidden"
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden flex justify-center pt-2.5 pb-0.5 bg-nax-navy">
                <div className="w-10 h-1 rounded-full bg-white/25" />
              </div>

              {/* Header */}
              <div className="bg-nax-navy text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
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
                              duration: 0.65,
                              delay: bar * 0.12,
                            }}
                            className={`w-1 rounded-full ${
                              isListening ? 'bg-amber-400' : 'bg-sky-300'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <Sparkles className="w-5 h-5 text-amber-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-white truncate">
                      {ACADEMY_CONFIG.brandName} Voice Advisor
                    </h3>
                    <p className="text-[11px] text-sky-200/90">
                      {isListening
                        ? 'Listening to you...'
                        : isThinking
                        ? 'Finding the best answer...'
                        : isSpeaking
                        ? 'Speaking...'
                        : 'Ask by voice or tap a question'}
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
                    aria-label="Close voice advisor"
                    className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Conversation Feed */}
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
                  <div className="rounded-xl bg-rose-50 ring-1 ring-rose-200 text-rose-800 px-3 py-2 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick-Tap Parent Starter Chips */}
              {messages.length <= 2 && (
                <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
                  {STARTER_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="shrink-0 rounded-full bg-nax-sky/80 hover:bg-blue-100 text-nax-navy text-[11px] font-semibold px-3 py-1.5 transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Bottom Voice Mic + Type Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(inputText);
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
                  placeholder={isListening ? 'Listening...' : 'Tap mic or type a question...'}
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
