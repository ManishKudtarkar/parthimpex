import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SITE } from '../data/site';

export function ContactPage() {
  const [form, setForm] = useState({
    company: '',
    name: '',
    productHs: '',
    targetCountries: '',
    primaryNeed: 'Licensing & Compliance Setup',
    email: '',
    whatsapp: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('Tomorrow · 11:00 AM IST');
  const [slotBooked, setSlotBooked] = useState(false);

  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    `Hello Meridian Trade Advisory, I am ${form.name || '[Name]'} from ${
      form.company || '[Company]'
    }. Primary need: ${form.primaryNeed}. Product/HS: ${form.productHs || 'To discuss'}.`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-page text-primary pt-[76px]">
      {/* Compact Dark Hero Banner (matching welcomeconsultancy.in /contact-us) */}
      <section className="relative overflow-hidden border-b border-subtle bg-[#182627] py-16 lg:py-20">
        <img
          src="/images/hero-port.jpg"
          alt="Maritime port advisory banner"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182627] via-[#182627]/88 to-[#182627]/65" />
        <div className="container-site relative">
          <span className="pill-tag">Direct Trade Advisory Access</span>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl text-white">
            Book a Consultation
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Tell us about your product, HS code, target markets, and compliance goals. After
            submitting, pick a preferred Discovery Call slot immediately.
          </p>
        </div>
      </section>

      {/* Main 2-Column Split */}
      <section className="section-pad bg-page border-b border-subtle">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Office Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bento-card overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/advisory-boardroom.jpg"
                  alt="Mumbai BKC Trade Advisory Office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182627] via-[#182627]/72 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-gold">
                      Head Advisory Office · Mumbai
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      Bandra Kurla Complex (BKC)
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3 text-sm text-secondary">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <span>{SITE.address}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-secondary">
                  <Clock className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <span>{SITE.hours}</span>
                </div>
                <div className="pt-4 border-t border-subtle grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 border border-subtle bg-surface">
                    <p className="font-mono font-bold text-gold">1 Business Day</p>
                    <p className="text-muted mt-0.5">Written response SLA</p>
                  </div>
                  <div className="p-3 border border-subtle bg-surface">
                    <p className="font-mono font-bold text-emerald-700 dark:text-emerald-400">PAN India</p>
                    <p className="text-muted mt-0.5">Video &amp; port-level support</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 p-5 border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="h-11 w-11 rounded-full flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: '#2b9a66' }}
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">WhatsApp Business Instant Desk</p>
                  <p className="text-xs text-muted">Pre-filled for quick trade inquiries</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            </a>
          </div>

          {/* Right Qualified Intake Form */}
          <div className="lg:col-span-7">
            <div className="bento-card p-6 sm:p-9 relative overflow-hidden">
              <div className="ambient-crimson pointer-events-none absolute -top-12 -right-12 h-64 w-64" />
              <div className="relative">
                <span className="pill-tag">Qualified Intake Form</span>
                <h2 className="display-title mt-3 text-3xl text-primary">
                  Request a Free Export Assessment
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Sharing basic product and destination details helps our senior officer prepare
                  tariff &amp; scheme notes before we speak.
                </p>

                {submitted ? (
                  <div className="mt-7 space-y-6">
                    <div className="p-5 border border-emerald-500/40 bg-emerald-500/10 flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-base font-bold text-primary">
                          Intake Submitted — Now Lock Your Discovery Call Slot
                        </p>
                        <p className="text-xs sm:text-sm text-secondary mt-1">
                          Logged for <strong>{form.company}</strong> ({form.primaryNeed}). Select a
                          calendar slot below (Calendly / Cal.com ready integration):
                        </p>
                      </div>
                    </div>

                    {slotBooked ? (
                      <div className="p-6 border border-gold-border bg-gold-muted space-y-2">
                        <p className="text-sm font-bold text-primary flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gold" />
                          Slot Confirmed: {selectedSlot}
                        </p>
                        <p className="text-xs text-secondary">
                          Confirmation and meeting link details will be sent to{' '}
                          <strong>{form.email}</strong> and WhatsApp{' '}
                          <strong>{form.whatsapp}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setSlotBooked(false);
                          }}
                          className="mt-3 text-xs font-extrabold text-gold hover:underline"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    ) : (
                      <div className="p-5 border border-subtle bg-surface space-y-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-muted">
                          Select a 30-Minute Calendar Slot (IST)
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            'Tomorrow · 11:00 AM IST',
                            'Tomorrow · 03:30 PM IST',
                            'Day After · 10:30 AM IST',
                            'Day After · 04:00 PM IST',
                          ].map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`p-3 text-xs font-mono font-bold border text-left transition-colors ${
                                selectedSlot === slot
                                  ? 'border-gold-border bg-gold-muted text-gold'
                                  : 'border-subtle bg-elevated text-secondary hover:border-elevated'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setSlotBooked(true)}
                          className="btn-primary h-11 px-7 text-xs uppercase tracking-wider"
                        >
                          Confirm Calendar Slot
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="e.g. Apex Precision Exports Pvt Ltd"
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g. Rajeshwar Kulkarni"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Product Category / HS Code (if known) *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.productHs}
                          onChange={(e) => setForm({ ...form, productHs: e.target.value })}
                          placeholder="e.g. Auto Parts / HSN 8708"
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Target Countries
                        </label>
                        <input
                          type="text"
                          value={form.targetCountries}
                          onChange={(e) => setForm({ ...form, targetCountries: e.target.value })}
                          placeholder="e.g. Germany, UAE, USA"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        Primary Need *
                      </label>
                      <select
                        value={form.primaryNeed}
                        onChange={(e) => setForm({ ...form, primaryNeed: e.target.value })}
                        className="field-input"
                      >
                        <option>Buyer Leads &amp; Market Strategy</option>
                        <option>Licensing &amp; Compliance Setup</option>
                        <option>Incentives (RoDTEP / Drawback / DFIA)</option>
                        <option>Full Export Desk Retainer</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.whatsapp}
                          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                          placeholder="+91 98200 44110"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        Brief Context (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Mention any urgent shipment deadlines, stuck shipping bills, or certification questions..."
                        className="w-full p-3.5 bg-surface border border-subtle text-sm text-primary placeholder:text-faint outline-none focus:border-gold focus:shadow-[0_0_0_1px_var(--gold-border)]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full h-12 sm:h-14 text-xs sm:text-sm uppercase tracking-wider"
                    >
                      Submit &amp; Pick Calendar Slot <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-[11px] text-faint flex items-center justify-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                      Confidential review by senior trade advisors · No obligation
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Advisory Desks */}
      <section className="py-16 bg-surface">
        <div className="container-site">
          <h2 className="display-title text-2xl sm:text-3xl text-primary mb-8">
            Direct Advisory Desks &amp; Channels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Phone,
                label: 'Direct Phone Lines',
                value: `${SITE.phone}`,
                sub: `Secondary: ${SITE.phoneSecondary}`,
                href: `tel:${SITE.phoneRaw}`,
              },
              {
                icon: MessageCircle,
                label: 'WhatsApp Desk',
                value: 'Instant Trade Chat',
                sub: 'Pre-filled compliance inquiry',
                href: whatsappUrl,
              },
              {
                icon: Mail,
                label: 'Official Email Desk',
                value: SITE.email,
                sub: 'Attach draft invoices/shipping bills',
                href: `mailto:${SITE.email}`,
              },
              {
                icon: Clock,
                label: 'Working Hours',
                value: 'Mon – Sat · 9:30–6:30',
                sub: 'IST · Closed on Sundays',
                href: undefined,
              },
            ].map((card) => (
              <div key={card.label} className="bento-card p-5">
                <card.icon className="h-5 w-5 text-gold mb-3" />
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                  {card.label}
                </p>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block mt-1 text-sm font-bold text-primary hover:text-gold transition-colors"
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-bold text-primary">{card.value}</p>
                )}
                <p className="mt-1 text-xs text-muted">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
