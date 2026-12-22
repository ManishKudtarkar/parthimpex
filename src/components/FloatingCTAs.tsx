import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';

export function FloatingCTAs() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappDefaultMsg
  )}`;

  return (
    <div className="sticky-ctas" aria-label="Quick Contact Actions">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp Business"
        title="Quick trade inquiry on WhatsApp"
        className="h-14 w-14 rounded-full flex items-center justify-center text-white shadow-[0_8px_24px_rgba(43,154,102,0.32)] hover:scale-105 transition-transform"
        style={{ backgroundColor: '#2b9a66' }}
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>
      <a
        href={`tel:${SITE.phoneRaw}`}
        aria-label="Call senior trade advisor"
        title={`Call ${SITE.phone}`}
        className="h-14 w-14 rounded-full flex items-center justify-center text-white shadow-gold-lg hover:scale-105 transition-transform"
        style={{ backgroundImage: 'linear-gradient(135deg, #2f6f6a, #245753)' }}
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
