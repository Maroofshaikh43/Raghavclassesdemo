import { MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../data/centre';

export function StickyWhatsApp() {
  return (
    <a
      href={DEFAULT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy-900 px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-navy-800 sm:right-6 sm:bottom-6 sm:h-13 sm:px-5 sm:text-base"
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-sun-300" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
