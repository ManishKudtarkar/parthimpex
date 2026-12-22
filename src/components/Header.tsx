import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Phone, Sun, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from './ThemeContext';
import { SERVICE_PILLARS, SITE } from '../data/site';

interface HeaderProps {
  onOpenQuiz: () => void;
}

export function Header({ onOpenQuiz }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navTransparent = isHome && !scrolled && !mobileOpen;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] font-semibold tracking-wide transition-colors ${
      isActive
        ? navTransparent
          ? 'text-[#9ed1cb]'
          : 'text-gold'
        : navTransparent
        ? 'text-slate-100 hover:text-white'
        : 'text-secondary hover:text-primary'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[200] transition-colors duration-200 isolate ${
        navTransparent
          ? 'bg-gradient-to-b from-[#162224]/82 via-[#162224]/45 to-transparent border-b border-white/10'
          : 'backdrop-blur-xl border-b border-subtle shadow-md'
      }`}
      style={navTransparent ? undefined : { backgroundColor: 'var(--header-bg)' }}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-4">
        <Link to="/" className="shrink-0" aria-label={SITE.name}>
          <Logo inverted={navTransparent} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <div ref={megaRef} className="relative flex items-center gap-1.5">
            <NavLink to="/services" className={linkClass}>
              <span className="inline-flex items-center gap-2">
                Services
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
                    navTransparent
                      ? 'bg-[#9ed1cb]/15 border-[#9ed1cb]/45 text-[#bfe3df]'
                      : 'bg-gold/15 border-gold/40 text-gold'
                  }`}
                >
                  4 Pillars
                </span>
              </span>
            </NavLink>
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              aria-label="Toggle services menu"
              aria-expanded={megaOpen}
              className={`p-1 transition-colors ${
                navTransparent
                  ? 'text-slate-300 hover:text-white'
                  : 'text-muted hover:text-primary'
              }`}
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180 text-gold' : ''
                }`}
              />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 top-full mt-5 w-[640px] -translate-x-1/2 bg-elevated border border-elevated shadow-xl p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-subtle">
                  <div>
                    <p className="eyebrow">Core Advisory Catalog</p>
                    <p className="text-xs text-muted mt-1">
                      Structured across four export consulting pillars
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      onOpenQuiz();
                    }}
                    className="pill-tag hover:brightness-110 transition"
                  >
                    2-Min Readiness Check
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {SERVICE_PILLARS.map((pillar) => (
                    <Link
                      key={pillar.id}
                      to={`/services?pillar=${pillar.id}`}
                      className="group p-3.5 border border-subtle bg-surface/60 hover:border-gold-border transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-gold">
                          {pillar.number}
                        </span>
                        <span className="font-mono text-[10px] text-muted">{pillar.sla}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-primary group-hover:text-gold transition-colors">
                        {pillar.shortTitle}
                      </p>
                      <p className="mt-1 text-xs text-muted line-clamp-2">{pillar.tagline}</p>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-subtle flex items-center justify-between">
                  <span className="text-xs text-muted">
                    Need help with IEC, RoDTEP, LC checks or market entry?
                  </span>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gold hover:underline"
                  >
                    Explore all services <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/how-it-works" className={linkClass}>
            How It Works
          </NavLink>
          <NavLink to="/resources" className={linkClass}>
            Resources
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`h-10 w-10 flex items-center justify-center border transition-colors ${
              navTransparent
                ? 'border-white/20 bg-white/5 text-slate-200 hover:bg-white/15'
                : 'border-subtle bg-elevated text-secondary hover:text-primary hover:border-elevated'
            }`}
          >
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href={`tel:${SITE.phoneRaw}`}
            className={`hidden xl:inline-flex items-center gap-2 text-[13px] font-bold tracking-tight transition-colors ${
              navTransparent
                ? 'text-slate-100 hover:text-gold-soft'
                : 'text-primary hover:text-gold'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            {SITE.phone}
          </a>

          <Link to="/contact" className="hidden sm:inline-flex btn-primary h-10 px-5 text-[13px]">
            Book Assessment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className={`lg:hidden h-10 w-10 flex items-center justify-center border ${
              navTransparent
                ? 'border-white/20 bg-white/5 text-white'
                : 'border-subtle bg-elevated text-primary'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-subtle bg-elevated shadow-xl">
          <div className="container-site py-5 flex flex-col gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/services', label: 'Services (4 Pillars)' },
              { to: '/how-it-works', label: 'How It Works' },
              { to: '/resources', label: 'Resources & Trade Guides' },
              { to: '/about', label: 'About & Case Studies' },
              { to: '/contact', label: 'Book a Consultation' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 px-2 border-b border-subtle text-sm font-semibold ${
                    isActive ? 'text-gold' : 'text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuiz();
                }}
                className="h-11 px-4 border border-gold-border bg-gold-muted text-gold text-xs font-extrabold uppercase tracking-wider"
              >
                2-Min Readiness Check
              </button>
              <Link to="/contact" className="btn-primary h-11 px-4 text-xs uppercase tracking-wider">
                Book Free Assessment
              </Link>
            </div>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-secondary"
            >
              <Phone className="h-4 w-4 text-gold" /> {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
