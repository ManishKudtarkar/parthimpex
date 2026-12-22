import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Download, FileText, X } from 'lucide-react';
import { TRADE_RESOURCES, type TradeResource } from '../data/site';

interface ResourcesPageProps {
  onOpenChecklist: () => void;
}

export function ResourcesPage({ onOpenChecklist }: ResourcesPageProps) {
  const categories = ['All', ...Array.from(new Set(TRADE_RESOURCES.map((r) => r.category)))];
  const [activeCat, setActiveCat] = useState('All');
  const [reading, setReading] = useState<TradeResource | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const visible = useMemo(
    () =>
      activeCat === 'All'
        ? TRADE_RESOURCES
        : TRADE_RESOURCES.filter((r) => r.category === activeCat),
    [activeCat]
  );

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-page text-primary pt-[76px]">
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-subtle bg-[#182627] py-16 lg:py-20">
        <img
          src="/images/trade-desk.jpg"
          alt="Export documentation and trade guides"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182627] via-[#182627]/88 to-[#182627]/65" />
        <div className="container-site relative flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="pill-tag">Resources &amp; Trade Guides</span>
            <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl">
              Checklists, Guides &amp; Playbooks
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Practical, SEO-friendly briefings built for Indian manufacturers and first-time
              exporters—HS code validation, RoDTEP checklists, Incoterms cheat sheets, and customs
              recovery steps.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenChecklist}
            className="btn-primary h-12 px-6 shrink-0 text-xs uppercase tracking-wider"
          >
            <Download className="h-4 w-4" /> Download Master PDF
          </button>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="border-b border-subtle bg-surface">
        <div className="container-site py-4 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`h-9 px-4 text-xs font-extrabold uppercase tracking-wider border transition-colors ${
                activeCat === cat
                  ? 'bg-gold-fill border-gold-fill text-white shadow-gold'
                  : 'bg-elevated border-subtle text-secondary hover:border-gold-border hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Resource Cards */}
      <section className="section-pad bg-page">
        <div className="container-site grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((res) => (
            <article key={res.id} className="bento-card group overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                <img
                  src={res.image}
                  alt={res.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest bg-[#182627]/85 text-white border border-white/15">
                  {res.badge}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                  <span className="text-gold font-bold uppercase">{res.category}</span>
                  <span>
                    {res.date} · {res.readTime}
                  </span>
                </div>
                <h2 className="display-title mt-3 text-2xl sm:text-[1.75rem] text-primary group-hover:text-gold transition-colors">
                  {res.title}
                </h2>
                <p className="mt-3 text-sm text-muted leading-relaxed">{res.excerpt}</p>

                <ul className="mt-4 pt-4 border-t border-subtle space-y-2 flex-1">
                  {res.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-secondary">
                      <FileText className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setReading(res)}
                  className="mt-6 h-11 px-5 border border-elevated bg-surface text-xs font-extrabold uppercase tracking-wider text-primary hover:border-gold-border hover:text-gold transition-colors inline-flex items-center justify-center gap-2 self-start"
                >
                  Open Full Guide &amp; Checklist <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Lead Magnet Banner */}
        <div className="container-site mt-14">
          <div className="navy-panel border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="pill-tag">Free Email Download</span>
              <h3 className="display-title mt-3 text-2xl sm:text-3xl text-white">
                Get the 2026 Indian Exporter Readiness Brochure
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Includes printable IEC/RCMC/AD Code checklist, HSN parity rules, and Incoterms 2020
                quote reference sheet.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenChecklist}
              className="btn-primary h-12 px-7 shrink-0 text-xs uppercase tracking-wider"
            >
              <Download className="h-4 w-4" /> Download Free PDF
            </button>
          </div>
        </div>
      </section>

      {/* Guide Reader Modal */}
      {reading && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl bg-elevated border border-elevated shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-subtle bg-elevated">
              <span className="pill-tag">
                {reading.badge} · {reading.readTime}
              </span>
              <button
                type="button"
                onClick={() => setReading(null)}
                aria-label="Close guide"
                className="h-9 w-9 border border-subtle flex items-center justify-center text-muted hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <h2 className="display-title text-2xl sm:text-3xl text-primary">{reading.title}</h2>
              <div className="space-y-4 text-sm text-secondary leading-relaxed">
                {reading.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {reading.checklist && (
                <div className="mt-6 p-5 border border-subtle bg-surface">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gold mb-3">
                    Interactive Pre-Shipment Checklist
                  </p>
                  <div className="space-y-2.5">
                    {reading.checklist.map((item, idx) => {
                      const key = `${reading.id}-${idx}`;
                      const checked = !!checkedItems[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleCheck(key)}
                          className="w-full text-left flex items-start gap-2.5 text-xs sm:text-sm p-2 border border-transparent hover:border-subtle transition-colors"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 transition-colors ${
                              checked ? 'text-emerald-700 dark:text-emerald-400' : 'text-faint'
                            }`}
                          />
                          <span className={checked ? 'line-through text-muted' : 'text-primary'}>
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-subtle flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setReading(null);
                    onOpenChecklist();
                  }}
                  className="btn-primary h-11 px-6 text-xs uppercase tracking-wider"
                >
                  <Download className="h-4 w-4" /> Save Printable Version
                </button>
                <button
                  type="button"
                  onClick={() => setReading(null)}
                  className="h-11 px-5 border border-subtle bg-surface text-xs font-bold text-primary"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
