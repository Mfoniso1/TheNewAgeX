import React from 'react';
import { MessageCircle } from 'lucide-react';
import { ACADEMY_CONFIG } from '@/src/config/academy';

export const FloatingWhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName}! I have a quick question about Young App Builders for my child.`
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NAX Tech Academy Admissions on WhatsApp"
      className="hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/25 px-5 py-3.5 transition-all hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-sm font-semibold">Chat on WhatsApp</span>
    </a>
  );
};
