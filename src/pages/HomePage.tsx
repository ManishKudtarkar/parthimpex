import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  Download,
  FileCheck2,
  Globe2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  CREDIBILITY_SCHEMES,
  FAQS,
  HERO_STATS,
  INDUSTRIES_SERVED,
  PROCESS_STEPS,
  SERVICE_PILLARS,
  SERVICES_CATALOG,
  SITE,
  TESTIMONIALS,
  TRADE_RESOURCES,
} from '../data/site';

interface HomePageProps {
  onOpenQuiz: () => void;
  onOpenChecklist: () => void;
}

const SLA_STYLES = {
  emerald: 'text-emerald-700 dark:text-emerald-400 border-emerald-600/35 dark:border-emerald-500/40 bg-emerald-500/10',
  sky: 'text-sky-700 dark:text-sky-400 border-sky-600/35 dark:border-sky-500/40 bg-sky-500/10',
  amber: 'text-amber-700 dark:text-amber-400 border-amber-600/40 dark:border-amber-500/40 bg-amber-500/10',
  crimson: 'text-gold border-gold-border bg-gold-muted',
};

export function HomePage({ onOpenQuiz, onOpenChecklist }: HomePageProps) {
  // Lead evaluation form
  const [evalForm, setEvalForm] = useState({
    product: '',
    turnover: '₹1 Crore – ₹5 Crore',
    need: 'Licensing & Compliance Setup',
    targetCountries: '',
    name: '',
    phone: '',
    email: '',
    company: '',
  });
  const [evalDone, setEvalDone] = useState(false);

  // Appointment scheduler
  const todayStr = new Date().toISOString().split('T')[0];
  const [slotForm, setSlotForm] = useState({
    date: todayStr,
    time: '10:30 AM IST',
    name: '',
    phone: '',
    topic: 'Export Readiness & Market Entry',
  });
  const [slotDone, setSlotDone] = useState(false);

  // Testimonials pagination (3 per page)
  const [testiPage, setTestiPage] = useState(0);
  const perPage = 3;
  const totalTestiPages = Math.ceil(TESTIMONIALS.length / perPage);
  const visibleTestimonials = TESTIMONIALS.slice(
    testiPage * perPage,
    testiPage * perPage + perPage
  );

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Expandable SEO block
  const [seoExpanded, setSeoExpanded] = useState(false);

  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappDefaultMsg
  )}`;

  const compactHighlights = SERVICES_CATALOG.filter((s) => s.featured === 'compact');

  return (
    <div className="bg-page text-primary">
      {/* ─── SECTION 1: FULL-VIEWPORT HERO + CREDIBILITY STRIP ─── */}
      <section className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#182627]">
        <img
          src="/images/hero-port.jpg"
          alt="Container ship approaching maritime port terminal at dusk"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />
        <div className="hero-visual__scrim absolute inset-0" />

        {/* Main Hero Copy */}
        <div className="relative z-10 container-site w-full pt-32 pb-12 sm:pt-36 lg:pt-32">
          <div className="max-w-3xl">
            <p className="eyebrow inline-flex items-center gap-2 text-[#9ed1cb]">
              <Sparkles className="h-3.5 w-3.5" />
              {SITE.estLine}
            </p>
            <h1 className="display-title mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] text-[#f8fafc]">
              Navigate Global Markets Without Costly Compliance or Buyer Mistakes
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate-200/90 leading-relaxed">
              Credible export consulting for Indian manufacturers and growing exporters—combining
              HS-code market validation, DGFT &amp; customs compliance, RoDTEP &amp; Drawback
              recovery, and an outsourced export desk.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link to="/contact" className="btn-primary h-12 sm:h-14 px-6 sm:px-8">
                <Calendar className="h-4 w-4" />
                Book a Free Export Assessment
              </Link>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="btn-gold-outline h-12 sm:h-14 px-6 sm:px-7"
              >
                <ClipboardCheck className="h-4 w-4 text-[#d4c1a5]" />
                2-Min Readiness Check
              </button>
              <Link to="/services" className="btn-glass h-12 sm:h-14 px-6 sm:px-7">
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Integrated 4-Stat Credibility Strip */}
        <div className="relative z-10 border-t border-white/15 bg-[#182627]/55 backdrop-blur-md">
          <div className="container-site py-6 sm:py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="border-l border-white/15 first:border-l-0 pl-0 lg:first:pl-0 lg:pl-6">
                  <div className="display-title text-3xl sm:text-4xl text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: CREDIBILITY SCHEMES & BENCHMARKS DESK ─── */}
      <section className="relative border-b border-subtle bg-gradient-to-b from-page via-surface to-page py-16 lg:py-24 overflow-hidden">
        <div className="ambient-crimson pointer-events-none absolute -top-24 -right-24 h-96 w-96" />
        <div className="container-site relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Schemes, Registrations &amp; Trade Risk Frameworks
            </span>
            <h2 className="display-title mt-5 text-3xl sm:text-4xl md:text-[2.85rem] text-primary">
              One Trusted Trade Navigator Across Every Export Stage
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              An export consultant isn’t selling a physical box—we protect your trust, compliance
              accuracy, and contribution margin across key Indian Foreign Trade Policy schemes and
              international shipping frameworks.
            </p>

            {/* Key Schemes Handled */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CREDIBILITY_SCHEMES.map((scheme) => (
                <span
                  key={scheme}
                  className="px-3 py-1.5 text-[11px] font-mono font-bold border border-subtle bg-elevated text-secondary"
                >
                  {scheme}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuiz}
                className="btn-primary h-12 px-6 text-xs uppercase tracking-wider"
              >
                Take 2-Min Export Readiness Check
              </button>
              <button
                type="button"
                onClick={onOpenChecklist}
                className="h-12 px-6 border border-elevated bg-elevated text-primary text-xs font-extrabold uppercase tracking-wider hover:border-gold-border transition-colors inline-flex items-center gap-2"
              >
                <Download className="h-4 w-4 text-gold" />
                Download Free Checklist
              </button>
            </div>
          </div>

          {/* Right Benchmark Card */}
          <div className="lg:col-span-5">
            <div className="bento-card p-6 sm:p-7 relative overflow-hidden">
              <div className="ambient-crimson pointer-events-none absolute inset-0" />
              <div className="relative">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-subtle">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-muted">
                    Advisory Impact Desk
                  </span>
                  <span className="font-mono text-[10px] font-bold px-2.5 py-1 border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    Updated FY 2026–27
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 border border-gold-border bg-gold-muted">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold">
                      Incentive Recovery
                    </p>
                    <p className="display-title text-3xl text-primary mt-1">2% – 5%</p>
                    <p className="text-xs text-muted mt-1">Typical FOB margin via RoDTEP &amp; DBK</p>
                  </div>
                  <div className="p-4 border border-emerald-500/35 bg-emerald-500/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                      Pre-Shipment QA
                    </p>
                    <p className="display-title text-3xl text-primary mt-1">24 Hours</p>
                    <p className="text-xs text-muted mt-1">Invoice &amp; draft shipping bill check</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-subtle">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted mb-2.5">
                    Industries Served
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-secondary">
                    {INDUSTRIES_SERVED.slice(0, 6).map((ind) => (
                      <span key={ind} className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 bg-gold" />
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: 4 CORE SERVICE PILLARS BENTO ─── */}
      <section id="services" className="section-pad bg-page relative overflow-hidden">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow">4 Core Service Pillars</p>
              <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
                End-to-End Export Advisory &amp; Compliance
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                Modular support spanning market entry, statutory registrations, margin recovery, and
                day-to-day outsourced export desk operations.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-gold hover:underline shrink-0"
            >
              Explore Full Services Breakdown <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Primary 2x2 Pillar Cards (Featured Architectural Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                to={`/services?pillar=${pillar.id}`}
                className="bento-card group p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="ambient-crimson opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none absolute inset-0" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="pill-tag">{pillar.eyebrow}</span>
                    <span
                      className={`font-mono text-[10px] font-bold px-2.5 py-1 border ${
                        SLA_STYLES[pillar.slaTone]
                      }`}
                    >
                      {pillar.sla}
                    </span>
                  </div>

                  <h3 className="display-title mt-5 text-2xl sm:text-[1.85rem] text-primary group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{pillar.tagline}</p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-subtle">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-secondary">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-6 pt-4 border-t border-subtle flex items-center justify-between text-xs font-extrabold text-gold">
                  <span>View pillar deliverables</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom 4 Compact Deliverable Cards (matching welcomeconsultancy.in Bento Row 2) */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {compactHighlights.map((item) => (
              <Link
                key={item.id}
                to={`/services?pillar=${item.pillarId}`}
                className="bento-card group p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                    {item.eyebrow}
                  </p>
                  <h4 className="display-title mt-2.5 text-xl text-primary group-hover:text-gold transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-xs text-muted leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-gold">
                  Details <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: HOW WE WORK (PROCESS TIMELINE + BOARDROOM PHOTO) ─── */}
      <section className="section-pad bg-surface border-y border-subtle relative overflow-hidden">
        <div className="ambient-crimson pointer-events-none absolute top-0 left-0 h-96 w-96 opacity-60" />
        <div className="container-site relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Timeline Stack */}
          <div className="lg:col-span-6">
            <p className="eyebrow">How We Work</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              From Export Audit to Ongoing Execution
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-xl">
              Clear milestones, named deliverables, and licensed CHA coordination—so every step
              from compliance setup to global buyer orders stays predictable.
            </p>

            <div className="mt-8 space-y-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="flow-card p-5 flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 border border-gold-border bg-gold-muted flex items-center justify-center font-mono text-sm font-extrabold text-gold">
                    {step.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                      {step.phase}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-primary mt-0.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-gold hover:underline"
              >
                Compare engagement models &amp; SLAs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Framed Boardroom Photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative border border-elevated overflow-hidden shadow-xl">
              <img
                src="/images/advisory-boardroom.jpg"
                alt="Senior trade advisory boardroom overlooking twilight port skyline"
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#182627]/95 via-[#182627]/75 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-white">Advisory Boardroom · Mumbai BKC</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Direct DGFT, Compliance &amp; Market Strategy Desk
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live Case Desk
                </span>
              </div>
            </div>

            <div className="bento-card p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 border border-gold-border bg-gold-muted flex items-center justify-center text-gold">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Dedicated Senior Trade Officer</p>
                  <p className="text-xs text-muted">
                    Assigned to every export docket alongside licensed CHAs
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block font-mono text-[10px] font-bold px-2.5 py-1 border border-subtle bg-surface text-secondary">
                12+ Yrs Exp
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: RESOURCES & TRADE GUIDES PREVIEW ─── */}
      <section className="section-pad bg-page border-b border-subtle">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Resources &amp; Trade Guides</p>
              <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
                Practical Checklists &amp; Policy Briefings
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted">
                Actionable HS code guides, RoDTEP verification checklists, and Incoterms cheat
                sheets written for Indian manufacturers and first-time exporters.
              </p>
            </div>
            <Link
              to="/resources"
              className="h-11 px-5 border border-elevated bg-elevated text-primary text-xs font-extrabold uppercase tracking-wider hover:border-gold-border transition-colors inline-flex items-center gap-2 shrink-0"
            >
              View all guides <ArrowRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRADE_RESOURCES.map((res) => (
              <Link
                key={res.id}
                to="/resources"
                className="bento-card group overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={res.image}
                    alt={res.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2 py-1 text-[9px] font-extrabold uppercase tracking-widest bg-[#182627]/80 backdrop-blur-sm text-white border border-white/15">
                    {res.badge}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                    <span className="text-gold font-bold uppercase">{res.category}</span>
                    <span>{res.readTime}</span>
                  </div>
                  <h3 className="display-title mt-2.5 text-lg text-primary group-hover:text-gold transition-colors line-clamp-2">
                    {res.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed line-clamp-3 flex-1">
                    {res.excerpt}
                  </p>
                  <div className="mt-4 pt-3 border-t border-subtle inline-flex items-center gap-1.5 text-xs font-extrabold text-gold">
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: TRANSPARENCY CALLOUT SPLIT ("COMPLIANCE WITHOUT THE FOG") ─── */}
      <section className="bg-surface border-b border-subtle">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[380px] lg:min-h-[600px] overflow-hidden">
            <img
              src="/images/jnpt-terminal.jpg"
              alt="Export compliance specialists inspecting vessel operations at container terminal"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#182627]/95 via-[#182627]/65 to-transparent">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-200">
                Independent Trade Counsel · Licensed CHA Network
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center">
            <div className="max-w-xl">
              <span className="pill-tag">How We Differ</span>
              <h2 className="display-title mt-5 text-3xl sm:text-4xl md:text-5xl text-primary">
                Compliance without the fog.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                Most export headaches begin with vague promises, unchecked shipping bills, or
                hidden brokerage margins. We build long-term advisory relationships on three
                non-negotiables:
              </p>

              <div className="mt-7 space-y-3">
                {[
                  {
                    dot: 'bg-gold',
                    title: 'Transparent Credentials & Honest Scope',
                    desc: 'Named senior practitioners, written deliverables, and zero unrealistic buyer or payout guarantees.',
                  },
                  {
                    dot: 'bg-emerald-400',
                    title: 'Working Alongside Licensed CHAs',
                    desc: 'We integrate smoothly with your existing customs broker or deploy our vetted port-level CHA partners.',
                  },
                  {
                    dot: 'bg-sky-400',
                    title: 'Realistic, SLA-Backed Deliverables',
                    desc: '24-hour pre-shipment document reviews, clear filing timelines, and monthly incentive reconciliation.',
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="p-4 border border-subtle bg-elevated flex items-start gap-3.5"
                  >
                    <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 ${row.dot}`} />
                    <div>
                      <p className="text-sm font-bold text-primary">{row.title}</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">{row.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/about"
                  className="h-12 px-6 border border-elevated bg-elevated text-primary text-xs font-extrabold uppercase tracking-wider hover:border-gold-border transition-colors inline-flex items-center gap-2"
                >
                  Our Story &amp; Case Studies <ArrowRight className="h-3.5 w-3.5 text-gold" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-primary h-12 px-6 text-xs uppercase tracking-wider"
                >
                  Book Discovery Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: LEAD MAGNET / EXPORT READINESS EVALUATION FORM ─── */}
      <section id="intelligence-desk" className="section-pad bg-page relative overflow-hidden">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="eyebrow">Free Assessment Desk</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              Check Your Export Readiness &amp; Incentives
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              Not sure if your product is export-ready? Share your HSN code and target market for an
              honest gap review—or take our instant 2-minute scorecard.
            </p>
          </div>

          <div className="bento-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
            <div className="ambient-crimson pointer-events-none absolute -top-12 -right-12 h-80 w-80" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Info Pane */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="pill-tag">Export Readiness Audit</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Free Evaluation
                  </span>
                </div>
                <h3 className="display-title mt-5 text-3xl sm:text-4xl text-primary">
                  Evaluate Your Export Potential
                </h3>
                <p className="mt-4 text-sm text-muted leading-relaxed">
                  Our senior trade desk reviews your product tariff line, statutory requirements,
                  current RoDTEP/Drawback eligibility, and target country risks before you commit
                  capital.
                </p>

                <ul className="mt-7 space-y-4">
                  {[
                    {
                      title: 'Tariff Line & HS Code Mapping',
                      desc: 'Verified against current FTP schedules and destination duty structures.',
                    },
                    {
                      title: 'Strict Confidentiality',
                      desc: 'Buyer data, pricing, and product specs stay private under NDA posture.',
                    },
                    {
                      title: 'Actionable Advisory Response',
                      desc: 'Clear next steps returned within one business day.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                      <div>
                        <p className="text-sm font-bold text-primary">{item.title}</p>
                        <p className="text-xs text-muted mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-subtle">
                  <button
                    type="button"
                    onClick={onOpenQuiz}
                    className="h-11 w-full sm:w-auto px-5 border border-gold-border bg-gold-muted text-gold text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition inline-flex items-center justify-center gap-2"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Take 2-Minute Instant Quiz Instead
                  </button>
                </div>
              </div>

              {/* Right Form Pane */}
              <div className="lg:col-span-7">
                {evalDone ? (
                  <div className="p-8 border border-emerald-500/40 bg-emerald-500/10 space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-7 w-7 text-emerald-700 dark:text-emerald-400" />
                      <h4 className="display-title text-2xl text-primary">
                        Assessment Request Received
                      </h4>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Thank you, <strong>{evalForm.name}</strong>. Our trade desk is reviewing{' '}
                      <strong>{evalForm.product || 'your product details'}</strong> for{' '}
                      <strong>{evalForm.need}</strong> and will reach out to{' '}
                      <strong>{evalForm.phone || evalForm.email}</strong> within one business day.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a href="#book-a-meeting" className="btn-primary h-11 px-6 text-xs uppercase tracking-wider">
                        Pick a Call Slot Now
                      </a>
                      <button
                        type="button"
                        onClick={() => setEvalDone(false)}
                        className="h-11 px-5 border border-subtle bg-elevated text-xs font-bold text-primary"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setEvalDone(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                          Product Category &amp; HS Code (if known) *
                        </label>
                        <span className="text-[10px] font-mono text-gold">multiple products ok</span>
                      </div>
                      <input
                        type="text"
                        required
                        value={evalForm.product}
                        onChange={(e) => setEvalForm({ ...evalForm, product: e.target.value })}
                        placeholder="e.g. Stainless Steel Flanges (HSN 7307), Cotton Fabrics (HSN 5208)"
                        className="field-input"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Primary Advisory Need *
                        </label>
                        <select
                          value={evalForm.need}
                          onChange={(e) => setEvalForm({ ...evalForm, need: e.target.value })}
                          className="field-input"
                        >
                          <option>Buyer Leads &amp; Market Strategy</option>
                          <option>Licensing &amp; Compliance Setup</option>
                          <option>RoDTEP / Drawback / Incentives</option>
                          <option>Full Export Desk Retainer</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Annual Export Turnover
                        </label>
                        <select
                          value={evalForm.turnover}
                          onChange={(e) => setEvalForm({ ...evalForm, turnover: e.target.value })}
                          className="field-input"
                        >
                          <option>Pre-Export (Starting Out)</option>
                          <option>Under ₹1 Crore</option>
                          <option>₹1 Crore – ₹5 Crore</option>
                          <option>₹5 Crore – ₹25 Crore</option>
                          <option>₹25 Crore+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        Target Countries / Regions
                      </label>
                      <input
                        type="text"
                        value={evalForm.targetCountries}
                        onChange={(e) =>
                          setEvalForm({ ...evalForm, targetCountries: e.target.value })
                        }
                        placeholder="e.g. UAE, Germany, USA, UK"
                        className="field-input"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={evalForm.name}
                          onChange={(e) => setEvalForm({ ...evalForm, name: e.target.value })}
                          placeholder="e.g. Ramesh Patel"
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          WhatsApp / Mobile *
                        </label>
                        <input
                          type="tel"
                          required
                          value={evalForm.phone}
                          onChange={(e) => setEvalForm({ ...evalForm, phone: e.target.value })}
                          placeholder="e.g. +91 98200 44110"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={evalForm.email}
                          onChange={(e) => setEvalForm({ ...evalForm, email: e.target.value })}
                          placeholder="you@company.com"
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={evalForm.company}
                          onChange={(e) => setEvalForm({ ...evalForm, company: e.target.value })}
                          placeholder="e.g. Apex Exports Pvt Ltd"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full h-12 sm:h-14 text-xs sm:text-sm uppercase tracking-wider mt-2"
                    >
                      Submit for Expert Export Evaluation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-[11px] text-faint flex items-center justify-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                      Handled directly by senior trade consultants · Data privacy guaranteed
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-secondary">
            <Link to="/services" className="inline-flex items-center gap-1.5 hover:text-gold">
              <FileCheck2 className="h-3.5 w-3.5 text-gold" /> Explore 4-Pillar Services Catalog
            </Link>
            <button
              type="button"
              onClick={onOpenChecklist}
              className="inline-flex items-center gap-1.5 hover:text-gold"
            >
              <Download className="h-3.5 w-3.5 text-gold" /> Download Free Export Checklist
            </button>
          </div>
        </div>
      </section>

      {/* ─── SECTION 8: PICK A SLOT SCHEDULER ─── */}
      <section id="book-a-meeting" className="section-pad bg-surface border-t border-subtle">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-elevated bg-elevated text-secondary text-[11px] font-bold">
              <Sparkles className="h-3.5 w-3.5 text-accent-gold" /> Free Export Readiness Call
            </span>
            <h2 className="display-title mt-5 text-3xl sm:text-4xl md:text-5xl text-primary">
              Pick a slot. Talk to an expert.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              No cost, no obligation — schedule a 30-minute Discovery Call with a senior trade
              advisor to assess licensing, target markets, pending incentives, or customs notices.
            </p>

            <ul className="mt-7 space-y-4 pt-6 border-t border-subtle">
              {[
                {
                  title: '30-Minute Technical Session',
                  desc: 'Direct conversation with an experienced export compliance practitioner.',
                },
                {
                  title: 'Tailored Action Roadmap',
                  desc: 'Clear scheme, pricing, and certification path matched to your HS code.',
                },
                {
                  title: 'Immediate Confirmation',
                  desc: 'Calendar invite & WhatsApp reminder sent right after booking.',
                },
              ].map((b) => (
                <li key={b.title} className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-bold text-primary">{b.title}</p>
                    <p className="text-xs text-muted mt-0.5">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 p-4 border border-subtle bg-elevated">
              <p className="text-xs font-bold text-primary">
                Urgent Customs Notice or Stuck Shipping Bill?
              </p>
              <p className="text-xs text-muted mt-1">
                Call our senior advisory desk directly without waiting for a slot.
              </p>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-gold hover:underline"
              >
                Direct: {SITE.phone} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bento-card p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-subtle">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-muted">
                    Direct Expert Advisory
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mt-1">
                    Schedule 1-on-1 Discovery Call
                  </h3>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 border border-gold-border bg-gold-muted text-gold">
                  Free · No obligation
                </span>
              </div>

              {slotDone ? (
                <div className="mt-6 p-6 border border-emerald-500/40 bg-emerald-500/10 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
                    <h4 className="text-lg font-bold text-primary">Discovery Call Reserved</h4>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed">
                    Your slot for <strong>{slotForm.date}</strong> at{' '}
                    <strong>{slotForm.time}</strong> regarding <strong>{slotForm.topic}</strong> is
                    logged for <strong>{slotForm.name}</strong> ({slotForm.phone}).
                  </p>
                  <button
                    type="button"
                    onClick={() => setSlotDone(false)}
                    className="h-10 px-4 border border-subtle bg-elevated text-xs font-bold text-primary"
                  >
                    Change Slot
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSlotDone(true);
                  }}
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        1. Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        min={todayStr}
                        value={slotForm.date}
                        onChange={(e) => setSlotForm({ ...slotForm, date: e.target.value })}
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        2. Your Name / Company *
                      </label>
                      <input
                        type="text"
                        required
                        value={slotForm.name}
                        onChange={(e) => setSlotForm({ ...slotForm, name: e.target.value })}
                        placeholder="e.g. Rajesh Kumar (Apex Exports)"
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        3. Available Time Slot (IST)
                      </label>
                      <select
                        value={slotForm.time}
                        onChange={(e) => setSlotForm({ ...slotForm, time: e.target.value })}
                        className="field-input"
                      >
                        <option>10:30 AM IST</option>
                        <option>12:00 PM IST</option>
                        <option>03:00 PM IST</option>
                        <option>04:30 PM IST</option>
                        <option>06:00 PM IST</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        4. Mobile Number (WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={slotForm.phone}
                        onChange={(e) => setSlotForm({ ...slotForm, phone: e.target.value })}
                        placeholder="e.g. +91 98200 44110"
                        className="field-input"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        5. Consultation Topic
                      </label>
                      <select
                        value={slotForm.topic}
                        onChange={(e) => setSlotForm({ ...slotForm, topic: e.target.value })}
                        className="field-input"
                      >
                        <option>Export Readiness &amp; Market Entry</option>
                        <option>IEC / RCMC / AD Code / Certifications</option>
                        <option>RoDTEP / Duty Drawback / Stuck Shipping Bills</option>
                        <option>LC Vetting / ECGC / Landed-Cost Pricing</option>
                        <option>Monthly Outsourced Export Desk Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-muted">
                      Selected Slot:{' '}
                      <span className="font-mono font-bold text-primary">{slotForm.date}</span> at{' '}
                      <span className="font-mono font-bold text-gold">{slotForm.time}</span>
                    </div>
                    <button type="submit" className="btn-primary h-11 px-7 shrink-0">
                      Confirm Appointment
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: TESTIMONIALS & VERIFIED STATS ─── */}
      <section className="section-pad bg-page border-y border-subtle">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="eyebrow">Institutional Exporter Trust</p>
              <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
                Trusted by Manufacturers &amp; Exporters Across India
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted max-w-xl">
                Over a decade of shipping bill audits, market launches, incentive recoveries, and
                customs dispute defense—measured in clean clearances and realized margin.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative border border-elevated overflow-hidden">
                <img
                  src="/images/container-yard.jpg"
                  alt="Container terminal operations at twilight"
                  className="w-full h-44 object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-[#182627]/95 to-transparent flex items-center justify-between text-[11px]">
                  <span className="font-bold text-white">JNPT &amp; Mundra Dispatches</span>
                  <span className="font-bold text-gold">Verified Trade Dockets</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              { icon: Users, value: '350+', label: 'Exporters & SMEs Advised' },
              { icon: Award, value: '42+', label: 'Destination Markets Mapped' },
              { icon: Building2, value: '₹180+ Cr', label: 'Incentives & Claims Tracked' },
            ].map((s) => (
              <div key={s.label} className="bento-card p-6 relative overflow-hidden">
                <div className="ambient-crimson pointer-events-none absolute -top-10 -right-10 h-40 w-40" />
                <div className="relative">
                  <s.icon className="h-5 w-5 text-gold mb-4" />
                  <div className="display-title text-4xl text-primary">{s.value}</div>
                  <div className="mt-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 3-Column Testimonial Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleTestimonials.map((t) => (
              <article key={t.id} className="bento-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">
                      <TrendingUp className="h-3 w-3" />
                      {t.highlight}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-700 dark:text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed">“{t.quote}”</p>
                </div>

                <div className="mt-6 pt-4 border-t border-subtle flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 border border-gold-border bg-gold-muted flex items-center justify-center font-display font-bold text-gold">
                    {t.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-primary truncate">{t.name}</p>
                    <p className="text-xs text-muted truncate">
                      {t.company} · {t.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalTestiPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show testimonial page ${idx + 1}`}
                  onClick={() => setTestiPage(idx)}
                  className={`h-1.5 transition-all ${
                    idx === testiPage ? 'w-7 bg-gold-fill' : 'w-3 bg-elevated border border-subtle'
                  }`}
                />
              ))}
              <span className="ml-2 font-mono text-[11px] text-muted">
                {testiPage + 1} of {totalTestiPages}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={() =>
                  setTestiPage((p) => (p - 1 + totalTestiPages) % totalTestiPages)
                }
                className="h-9 w-9 border border-subtle bg-elevated flex items-center justify-center text-secondary hover:text-primary hover:border-gold-border"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={() => setTestiPage((p) => (p + 1) % totalTestiPages)}
                className="h-9 w-9 border border-subtle bg-elevated flex items-center justify-center text-secondary hover:text-primary hover:border-gold-border"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 10: FAQ ACCORDION ─── */}
      <section className="section-pad bg-surface">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative border border-elevated overflow-hidden shadow-xl">
              <img
                src="/images/port-specialist.jpg"
                alt="Senior export advisor overlooking harbor terminal"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#182627]/95 via-[#182627]/70 to-transparent">
                <p className="inline-flex items-center gap-2 text-xs font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Export Compliance &amp; Tariff Audit Desk
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-300">
                  Instant Clarifications
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">Clarity</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              Questions, answered.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              Straightforward answers on how we work with manufacturers, CHAs, banks, and Indian
              Foreign Trade Policy schemes.
            </p>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`border transition-colors bg-elevated ${
                      isOpen ? 'border-gold-border' : 'border-subtle'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm sm:text-base font-bold text-primary">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-gold' : 'text-muted'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-subtle pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: BOTTOM CONVERSION BANNER ─── */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-surface via-elevated to-surface border-t border-subtle">
        <div className="container-site text-center max-w-3xl mx-auto">
          <span className="pill-tag">Next Step · Priority Exporter Onboarding</span>
          <h2 className="display-title mt-5 text-3xl sm:text-4xl md:text-5xl text-primary">
            Ready to enter global markets with confidence?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted">
            Book a free 30-minute Export Readiness Assessment or message our trade desk directly
            on WhatsApp Business.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/contact" className="btn-primary h-12 sm:h-14 px-8">
              Book Free Export Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 sm:h-14 px-7 border border-elevated bg-surface hover:border-emerald-500/50 text-primary font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              Quick WhatsApp Chat
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" /> Response within 1 business day
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 text-gold" /> Serving exporters PAN India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gold" /> {SITE.phone}
            </span>
          </div>
        </div>
      </section>

      {/* ─── SECTION 12: EXPANDABLE SEO ADVISORY BLOCK ─── */}
      <section className="py-16 lg:py-20 bg-surface border-t border-subtle">
        <div className="container-site max-w-4xl mx-auto text-center">
          <p className="eyebrow">National Trade Advisory</p>
          <h2 className="display-title mt-3 text-2xl sm:text-3xl md:text-4xl text-primary">
            Expert Export Consultancy for Manufacturers Across India
          </h2>
          <p className="mt-5 text-sm text-muted leading-relaxed">
            Whether you are dispatching your first trial container or managing multi-port operations
            across Europe, North America, and the Middle East, Meridian Trade Advisory bridges the
            gap between domestic manufacturing strength and compliant global execution. Our team
            supports IEC registration, RCMC memberships, AD Code port linkage, BIS/CDSCO/FSSAI
            clearances, HS code demand validation, Incoterms 2020 landed-cost modeling, RoDTEP &amp;
            Duty Drawback recovery, Letter of Credit vetting, and ECGC credit insurance.
          </p>
          {seoExpanded && (
            <div className="mt-4 space-y-4 text-sm text-muted leading-relaxed text-left sm:text-center">
              <p>
                From industrial corridors in Pune, Surat, Vadodara, Ahmedabad, Ludhiana, and
                Panipat to port hubs in Mumbai (JNPT), Mundra, Chennai, Kochi, and Vizag, we work
                collaboratively alongside your internal dispatch staff and licensed Custom House
                Agents (CHAs). Every engagement runs on transparent credentials, written SLAs, and
                pre-shipment QA cross-checks designed to prevent shipping bill mismatches, frozen
                IGST refunds, and buyer payment disputes.
              </p>
              <p>
                Explore our dedicated <Link to="/services" className="text-gold font-semibold hover:underline">Services Breakdown</Link>,
                compare engagement options on <Link to="/how-it-works" className="text-gold font-semibold hover:underline">How It Works</Link>,
                or download practical checklists inside our <Link to="/resources" className="text-gold font-semibold hover:underline">Resources &amp; Trade Guides</Link>.
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => setSeoExpanded((e) => !e)}
            className="mt-6 h-10 px-6 rounded-full border border-elevated bg-elevated text-xs font-extrabold text-primary hover:border-gold-border transition-colors inline-flex items-center gap-2"
          >
            {seoExpanded ? 'Read less' : 'Read more'}
            <ChevronDown
              className={`h-3.5 w-3.5 text-gold transition-transform ${
                seoExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </section>
    </div>
  );
}
