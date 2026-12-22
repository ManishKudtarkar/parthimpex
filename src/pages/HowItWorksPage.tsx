import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck, Users } from 'lucide-react';
import { ENGAGEMENT_MODELS, PROCESS_STEPS } from '../data/site';

interface HowItWorksPageProps {
  onOpenQuiz: () => void;
}

export function HowItWorksPage({ onOpenQuiz }: HowItWorksPageProps) {
  return (
    <div className="bg-page text-primary pt-[76px]">
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-subtle bg-[#182627] py-16 lg:py-20">
        <img
          src="/images/advisory-boardroom.jpg"
          alt="Trade consultancy boardroom"
          className="absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182627] via-[#182627]/88 to-[#182627]/65" />
        <div className="container-site relative">
          <span className="pill-tag">Engagement Models &amp; Process</span>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl">
            How We Work With Exporters
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            A clear four-phase execution timeline paired with flexible engagement options—whether
            you need a one-time compliance setup, a market launch sprint, or a monthly outsourced
            export desk.
          </p>
        </div>
      </section>

      {/* Step-by-Step Timeline */}
      <section className="section-pad bg-page border-b border-subtle">
        <div className="container-site">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow">Step-By-Step Execution</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              Export Audit → Ongoing Advisory
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.number} className="bento-card p-6 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-subtle">
                    <span className="h-10 w-10 border border-gold-border bg-gold-muted flex items-center justify-center font-mono text-sm font-extrabold text-gold">
                      {step.number}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase text-muted">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="display-title mt-5 text-2xl text-primary">{step.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-subtle">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                    Key Output
                  </p>
                  <p className="mt-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">{step.deliverable}</p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-11 -right-3 z-10 text-gold">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models Comparison */}
      <section className="section-pad bg-surface border-b border-subtle">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Clear Engagement Options</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              Choose the Model That Matches Your Stage
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              One-time Compliance Setup vs. Project-Based Launch vs. Monthly Export Desk Retainer.
              Every scope is quoted transparently after your Discovery Call.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className={`p-7 sm:p-8 flex flex-col justify-between border relative overflow-hidden ${
                  model.featured
                    ? 'bg-elevated border-gold-border shadow-gold'
                    : 'bg-elevated border-subtle shadow-md'
                }`}
              >
                {model.featured && (
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-fill" />
                )}
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-1 border ${
                        model.featured
                          ? 'border-gold-border bg-gold-muted text-gold'
                          : 'border-subtle bg-surface text-muted'
                      }`}
                    >
                      {model.tag}
                    </span>
                    <span className="font-mono text-[10px] text-secondary">{model.timeline}</span>
                  </div>

                  <h3 className="display-title mt-5 text-2xl sm:text-3xl text-primary">
                    {model.name}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{model.subtitle}</p>

                  <div className="mt-5 p-3 border border-subtle bg-surface/70 text-xs">
                    <span className="text-muted">Best for: </span>
                    <span className="font-bold text-primary">{model.bestFor}</span>
                  </div>

                  <ul className="mt-6 space-y-3 pt-5 border-t border-subtle">
                    {model.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className={`mt-8 h-12 px-6 text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all ${
                    model.featured
                      ? 'btn-primary'
                      : 'border border-elevated bg-surface text-primary hover:border-gold-border'
                  }`}
                >
                  {model.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Guarantees */}
      <section className="section-pad bg-page">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Zero Hidden Margins',
                desc: 'Clear professional fee structure separated cleanly from statutory government fees, CHA clearance charges, and third-party freight.',
              },
              {
                icon: Users,
                title: 'Licensed CHA Collaboration',
                desc: 'We partner transparently with licensed Custom House Agents—either yours or our vetted port specialists across JNPT, Mundra, and Chennai.',
              },
              {
                icon: FileCheck2,
                title: 'SLA-Backed Governance',
                desc: 'Every filing, pre-shipment cross-check, and incentive tracking milestone carries a written turnaround commitment.',
              },
            ].map((item) => (
              <div key={item.title} className="bento-card p-7">
                <item.icon className="h-6 w-6 text-gold mb-4" />
                <h3 className="display-title text-2xl text-primary">{item.title}</h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted mb-5">
              Unsure which model fits your product stage?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuiz}
                className="btn-primary h-12 px-7 text-xs uppercase tracking-wider"
              >
                Take 2-Min Readiness Check
              </button>
              <Link
                to="/contact"
                className="h-12 px-7 border border-elevated bg-elevated text-xs font-extrabold uppercase tracking-wider text-primary inline-flex items-center hover:border-gold-border"
              >
                Book Discovery Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
