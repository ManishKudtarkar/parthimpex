import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { SERVICE_PILLARS, SERVICES_CATALOG, SITE } from '../data/site';

export function Footer() {
  return (
    <footer className="navy-panel text-slate-200 border-t border-white/10">
      <div className="container-site pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Logo inverted />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {SITE.name} is an independent export consulting and global trade advisory firm
              helping Indian manufacturers navigate compliance, buyer strategy, incentives, and
              cross-border risk without costly mistakes.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <a href={`tel:${SITE.phoneRaw}`} className="hover:text-white transition-colors">
                  {SITE.phone} / {SITE.phoneSecondary}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span className="text-slate-400">{SITE.hours}</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services Breakdown' },
                { to: '/how-it-works', label: 'Process & Models' },
                { to: '/resources', label: 'Resources & Guides' },
                { to: '/about', label: 'About & Case Studies' },
                { to: '/contact', label: 'Book a Consultation' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: 4 Core Pillars */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-5">
              Core Advisory Pillars
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    to={`/services?pillar=${pillar.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Key Deliverables */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-5">
              Key Deliverables
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_CATALOG.slice(0, 7).map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/services?pillar=${item.pillarId}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 pr-0 sm:pr-20 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2 text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Serving Indian exporters PAN India · Transparent SLA-backed advisory
          </p>
        </div>
      </div>
    </footer>
  );
}
