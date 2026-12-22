import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';
import { CASE_STUDIES, CREDIBILITY_SCHEMES, INDUSTRIES_SERVED } from '../data/site';

export function AboutPage() {
  return (
    <div className="bg-page text-primary pt-[76px]">
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-subtle bg-[#182627] py-16 lg:py-20">
        <img
          src="/images/container-yard.jpg"
          alt="Global container port"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182627] via-[#182627]/88 to-[#182627]/65" />
        <div className="container-site relative">
          <span className="pill-tag">About &amp; Trust</span>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl">
            Credible Trade Counsel Built on Accuracy
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            An export consultant isn’t selling a physical box—we sell trust, regulatory precision,
            and lower cross-border risk. Meet the practitioners behind Meridian Trade Advisory.
          </p>
        </div>
      </section>

      {/* Principal Profile Split */}
      <section className="section-pad bg-page border-b border-subtle">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative border border-elevated overflow-hidden shadow-xl">
              <img
                src="/images/executive-counsel.jpg"
                alt="Senior export compliance advisors reviewing tariff schedules"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 bg-elevated border-t border-subtle flex items-center justify-between text-xs">
                <span className="font-bold text-primary">Senior Trade Compliance Desk</span>
                <span className="font-mono text-gold">Est. 2012 · Mumbai</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">Consultant Profile &amp; Credentials</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl text-primary">
              Over a Decade Guiding Indian Manufacturers Into Global Markets
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              Founded in 2012 by former trade compliance and foreign exchange specialists, Meridian
              Trade Advisory partners with SMEs, mid-market manufacturers, and merchant exporters
              across India to turn sporadic shipments into repeatable, protected export revenue.
            </p>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Rather than replacing your freight forwarder or customs broker, we work beside
              licensed CHAs to audit tariff classifications, validate target markets, safeguard
              Letter of Credit terms, and ensure every RoDTEP and Drawback rupee is recovered
              cleanly.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                'Foreign Trade Policy (FTP 2023) advisory specialists',
                'Direct coordination with licensed CHAs at JNPT, Mundra & Chennai',
                'Banking & LC discrepancy review + ECGC risk structuring',
                'Written SOPs, transparent fees & SLA-backed response times',
              ].map((cred) => (
                <div key={cred} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{cred}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-pad bg-surface border-b border-subtle">
        <div className="container-site">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow">Selected Case Studies</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl md:text-5xl text-primary">
              Verified Compliance &amp; Export Outcomes
            </h2>
          </div>

          <div className="space-y-6">
            {CASE_STUDIES.map((cs) => (
              <article key={cs.id} className="bento-card p-7 sm:p-9 relative overflow-hidden">
                <div className="ambient-crimson pointer-events-none absolute top-0 right-0 h-56 w-56 opacity-60" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="pill-tag">{cs.tag}</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {cs.metric}
                    </span>
                  </div>

                  <h3 className="display-title mt-4 text-2xl sm:text-3xl text-primary max-w-3xl">
                    {cs.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-mono text-gold">{cs.client}</p>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-subtle">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        The Challenge
                      </p>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                        {cs.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                        Our Approach
                      </p>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                        {cs.approach}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-1.5">
                        Measured Outcome
                      </p>
                      <p className="text-xs sm:text-sm text-primary font-semibold leading-relaxed">
                        {cs.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Schemes */}
      <section className="section-pad bg-page">
        <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bento-card p-7">
            <Award className="h-5 w-5 text-gold mb-3" />
            <h3 className="display-title text-2xl text-primary">Industries Served</h3>
            <p className="text-sm text-muted mt-2 mb-5">
              Sector-specific HSN familiarity and destination certification experience across
              high-growth Indian export verticals.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INDUSTRIES_SERVED.map((ind) => (
                <div
                  key={ind}
                  className="p-3 border border-subtle bg-surface text-xs font-semibold text-secondary flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 bg-gold shrink-0" />
                  {ind}
                </div>
              ))}
            </div>
          </div>

          <div className="bento-card p-7 flex flex-col justify-between">
            <div>
              <ShieldCheck className="h-5 w-5 text-gold mb-3" />
              <h3 className="display-title text-2xl text-primary">Schemes &amp; Frameworks</h3>
              <p className="text-sm text-muted mt-2 mb-5">
                Day-to-day operational experience handling Indian Foreign Trade Policy claims and
                international shipping standards.
              </p>
              <div className="flex flex-wrap gap-2">
                {CREDIBILITY_SCHEMES.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 font-mono text-xs font-bold border border-subtle bg-surface text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-subtle flex items-center justify-between gap-4 flex-wrap">
              <p className="text-xs text-muted">Want to review a similar shipping docket?</p>
              <Link to="/contact" className="btn-primary h-11 px-6 text-xs uppercase tracking-wider">
                Book Discovery Call <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
