import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Search, X } from 'lucide-react';
import {
  type PillarId,
  SERVICE_PILLARS,
  SERVICES_CATALOG,
  type ServiceItem,
} from '../data/site';

interface ServicesPageProps {
  onOpenQuiz: () => void;
}

export function ServicesPage({ onOpenQuiz }: ServicesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPillar = (searchParams.get('pillar') as PillarId | 'all') || 'all';
  const [activePillar, setActivePillar] = useState<PillarId | 'all'>(initialPillar);
  const [query, setQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const selectPillar = (pillar: PillarId | 'all') => {
    setActivePillar(pillar);
    if (pillar === 'all') {
      searchParams.delete('pillar');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ pillar }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    return SERVICES_CATALOG.filter((item) => {
      const matchesPillar = activePillar === 'all' || item.pillarId === activePillar;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.pillarLabel.toLowerCase().includes(q) ||
        item.deliverables.some((d) => d.toLowerCase().includes(q));
      return matchesPillar && matchesQuery;
    });
  }, [activePillar, query]);

  return (
    <div className="bg-page text-primary pt-[76px]">
      {/* Dark Banner (matching welcomeconsultancy.in /services) */}
      <section className="relative overflow-hidden border-b border-subtle bg-[#182627] py-16 lg:py-20">
        <img
          src="/images/hero-port.jpg"
          alt="Export services maritime terminal"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182627] via-[#182627]/88 to-[#182627]/65" />
        <div className="container-site relative">
          <span className="pill-tag">Comprehensive Export Advisory Portfolio</span>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl">
            Services Breakdown
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Dedicated, scannable deliverables across all four pillars: Market &amp; Buyer Strategy,
            Licensing &amp; Compliance, Incentives &amp; Risk Control, and Training &amp; Outsourced
            Export Desk.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-subtle bg-surface sticky top-[76px] z-30">
        <div className="container-site py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectPillar('all')}
              className={`h-9 px-3 whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wider border transition-colors ${
                activePillar === 'all'
                  ? 'bg-gold-fill border-gold-fill text-white shadow-gold'
                  : 'bg-elevated border-subtle text-secondary hover:border-gold-border hover:text-primary'
              }`}
            >
              All ({SERVICES_CATALOG.length})
            </button>
            {SERVICE_PILLARS.map((p) => {
              const count = SERVICES_CATALOG.filter((s) => s.pillarId === p.id).length;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectPillar(p.id)}
                  className={`h-9 px-3 whitespace-nowrap text-xs font-bold border transition-colors ${
                    activePillar === p.id
                      ? 'bg-gold-fill border-gold-fill text-white shadow-gold'
                      : 'bg-elevated border-subtle text-secondary hover:border-gold-border hover:text-primary'
                  }`}
                >
                  {p.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-72">
            <Search className="h-4 w-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search IEC, RoDTEP, LC, HS..."
              className="field-input h-9 pl-9 pr-3 text-xs"
            />
          </div>
        </div>
      </section>

      {/* Pillar Overview Strip */}
      <section className="py-10 border-b border-subtle bg-page">
        <div className="container-site grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICE_PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPillar(p.id)}
              className={`text-left p-5 border transition-colors ${
                activePillar === p.id
                  ? 'border-gold-border bg-gold-muted'
                  : 'border-subtle bg-elevated hover:border-elevated'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-gold">{p.number}</span>
                <span className="font-mono text-[10px] text-muted">{p.sla}</span>
              </div>
              <h2 className="text-sm font-bold text-primary mt-2">{p.title}</h2>
              <p className="text-xs text-muted mt-1 leading-relaxed">{p.outcomes}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Services Card Grid */}
      <section className="section-pad bg-page">
        <div className="container-site">
          {filtered.length === 0 ? (
            <div className="p-12 text-center border border-subtle bg-elevated">
              <p className="display-title text-2xl text-primary">No matching services found</p>
              <p className="text-sm text-muted mt-2">
                Try clearing your search or switching back to all pillars.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  selectPillar('all');
                }}
                className="btn-primary h-10 px-6 mt-5 text-xs uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bento-card group overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#182627]/85 via-transparent to-[#182627]/40" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest bg-[#182627]/85 text-[#e8eceb] border border-white/15 backdrop-blur-sm">
                      {item.pillarLabel}
                    </span>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-white">
                      <Clock className="h-3 w-3 text-gold" />
                      {item.sla}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="display-title text-2xl text-primary group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed">
                      {item.shortDescription}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-subtle space-y-2 flex-1">
                      {item.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-secondary">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-subtle flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedService(item)}
                        className="text-xs font-extrabold text-gold hover:underline inline-flex items-center gap-1.5"
                      >
                        View Details <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <Link
                        to="/contact"
                        className="text-[11px] font-bold text-muted hover:text-primary"
                      >
                        Inquire →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom helper strip */}
          <div className="mt-14 bento-card p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
            <div className="ambient-crimson pointer-events-none absolute inset-0" />
            <div className="relative max-w-2xl">
              <p className="eyebrow">Not Sure Where to Start?</p>
              <h3 className="display-title mt-2 text-2xl sm:text-3xl text-primary">
                Take our 2-minute Export Readiness Check
              </h3>
              <p className="mt-2 text-sm text-muted">
                Get an instant score and see which compliance, pricing, or market validation
                deliverable matters most for your product right now.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuiz}
                className="btn-primary h-12 px-6 text-xs uppercase tracking-wider"
              >
                Start 2-Min Quiz
              </button>
              <Link
                to="/contact"
                className="h-12 px-6 border border-elevated bg-surface text-xs font-extrabold uppercase tracking-wider text-primary inline-flex items-center hover:border-gold-border"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl bg-elevated border border-elevated shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="relative h-48 overflow-hidden">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#182627] via-[#182627]/50 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 h-9 w-9 bg-black/70 border border-white/25 text-white flex items-center justify-center hover:bg-gold-fill transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="pill-tag">{selectedService.pillarLabel}</span>
                <h2 className="display-title text-2xl sm:text-3xl text-white mt-2">
                  {selectedService.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm text-secondary leading-relaxed">
                {selectedService.shortDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border border-subtle bg-surface">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                    Typical Turnaround / SLA
                  </p>
                  <p className="font-mono text-sm font-bold text-gold mt-1">
                    {selectedService.sla}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                    Ideal For
                  </p>
                  <p className="text-xs text-primary mt-1">{selectedService.idealFor}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-muted mb-3">
                  Exact Deliverables Included
                </h3>
                <ul className="space-y-2.5">
                  {selectedService.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-secondary">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-subtle flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  onClick={() => setSelectedService(null)}
                  className="btn-primary h-11 px-6 text-xs uppercase tracking-wider"
                >
                  Book Assessment for This Service <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="h-11 px-5 border border-subtle bg-surface text-xs font-bold text-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
