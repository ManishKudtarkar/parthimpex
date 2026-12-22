import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { QUIZ_QUESTIONS, SITE } from '../data/site';

interface ReadinessQuizModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReadinessQuizModal({ open, onClose }: ReadinessQuizModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const isComplete = step >= QUIZ_QUESTIONS.length;
  const totalScore = answers.reduce((sum, val) => sum + val, 0);

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setEmail('');
    setSent(false);
  };

  const handleSelect = (score: number) => {
    const next = [...answers];
    next[step] = score;
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const verdict =
    totalScore >= 80
      ? {
          badge: 'STRONG READINESS',
          title: 'Ready to Scale Globally',
          tone: 'text-emerald-700 dark:text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
          summary:
            'Your foundations are solid. Focus next on HS-code market expansion, unclaimed RoDTEP/Drawback optimization, and ECGC credit protection.',
          plan: 'Monthly Export Desk Retainer',
        }
      : totalScore >= 45
      ? {
          badge: 'DEVELOPING FOUNDATION',
          title: 'Key Margin & Compliance Gaps Found',
          tone: 'text-amber-700 dark:text-amber-400 border-amber-500/40 bg-amber-500/10',
          summary:
            'You can export soon—or already do—but unverified pricing, documentation parity, or scheme flags may be silently eroding 2%–5% margin.',
          plan: 'Project-Based Market Launch',
        }
      : {
          badge: 'FOUNDATION STAGE',
          title: 'Start With Statutory Setup & Market Validation',
          tone: 'text-gold border-gold-border bg-gold-muted',
          summary:
            'Before committing trade fair spend or buyer quotes, lock in IEC/RCMC/AD Code registrations, exact 8-digit HSN mapping, and a realistic FOB landed-cost sheet.',
          plan: 'Compliance & Licensing Setup',
        };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-elevated border border-elevated shadow-xl overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold-fill via-gold-soft to-accent-gold" />
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-subtle">
          <div>
            <span className="pill-tag">2-Minute Export Readiness Check</span>
            <h2 id="quiz-modal-title" className="display-title text-2xl sm:text-3xl text-primary mt-2">
              {isComplete ? 'Your Readiness Score' : 'Is Your Product Export-Ready?'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assessment modal"
            className="h-9 w-9 flex items-center justify-center border border-subtle text-muted hover:text-primary hover:border-elevated transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!isComplete ? (
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-mono font-bold text-gold">
                  Question {step + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-muted">{QUIZ_QUESTIONS[step].hint}</span>
              </div>
              <div className="h-1 w-full bg-surface mb-6 overflow-hidden">
                <div
                  className="h-full bg-gold-fill transition-all duration-300"
                  style={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-primary mb-5">
                {QUIZ_QUESTIONS[step].question}
              </h3>

              <div className="space-y-3">
                {QUIZ_QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelect(opt.score)}
                    className="w-full text-left p-4 border border-subtle bg-surface/60 hover:border-gold hover:bg-gold-muted transition-all flex items-center justify-between gap-4 group"
                  >
                    <span className="text-sm font-semibold text-primary">{opt.label}</span>
                    <ArrowRight className="h-4 w-4 text-muted group-hover:text-gold shrink-0 transition-colors" />
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" /> Instant score · No spam
                </span>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="font-bold text-secondary hover:text-primary"
                  >
                    ← Back
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 border border-subtle bg-surface/70">
                <div className="shrink-0 h-24 w-24 border border-gold-border bg-elevated flex flex-col items-center justify-center">
                  <span className="display-title text-4xl text-primary">{totalScore}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    / 100
                  </span>
                </div>
                <div>
                  <span
                    className={`inline-block px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest border ${verdict.tone}`}
                  >
                    {verdict.badge}
                  </span>
                  <h3 className="text-lg font-bold text-primary mt-2">{verdict.title}</h3>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{verdict.summary}</p>
                </div>
              </div>

              <div className="mt-4 p-4 border border-subtle bg-elevated flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                    Recommended Starting Model
                  </p>
                  <p className="text-sm font-bold text-primary mt-0.5">{verdict.plan}</p>
                </div>
                <Link
                  to="/how-it-works"
                  onClick={onClose}
                  className="text-xs font-extrabold text-gold hover:underline inline-flex items-center gap-1"
                >
                  View deliverables <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {sent ? (
                <div className="mt-5 p-4 border border-emerald-500/40 bg-emerald-500/10 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold text-primary">Scorecard &amp; Checklist Reserved</p>
                    <p className="text-muted mt-0.5">
                      We will share your custom Export Readiness Checklist to{' '}
                      <span className="text-primary font-semibold">{email}</span>. For urgent
                      queries call {SITE.phone}.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setSent(true);
                  }}
                  className="mt-5 flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email for your PDF readiness checklist"
                    className="field-input flex-1"
                  />
                  <button type="submit" className="btn-primary h-[2.85rem] px-6 shrink-0">
                    Send Scorecard
                  </button>
                </form>
              )}

              <div className="mt-6 pt-4 border-t border-subtle flex items-center justify-between gap-3 flex-wrap">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Retake Assessment
                </button>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="btn-primary h-10 px-5 text-xs uppercase tracking-wider"
                >
                  Book Free Assessment Call <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
