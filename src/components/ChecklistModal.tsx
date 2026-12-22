import { useState } from 'react';
import { CheckCircle2, Download, FileText, X } from 'lucide-react';

interface ChecklistModalProps {
  open: boolean;
  onClose: () => void;
}

export function ChecklistModal({ open, onClose }: ChecklistModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
    >
      <div className="relative w-full max-w-lg bg-elevated border border-elevated shadow-xl overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-fill" />
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-subtle">
          <div>
            <span className="pill-tag">Free Trade Guide</span>
            <h2 id="checklist-modal-title" className="display-title text-2xl text-primary mt-2">
              Download Export Readiness Checklist
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="h-9 w-9 flex items-center justify-center border border-subtle text-muted hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <div className="p-4 border border-emerald-500/40 bg-emerald-500/10 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-primary">
                    Thank you, {name} — your checklist is ready.
                  </p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    We have logged a copy for <span className="text-primary">{email}</span>. Use
                    the quick summary below right away before your next shipment.
                  </p>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-secondary border border-subtle bg-surface p-4">
                <li className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-gold" /> IEC, RCMC, Port AD Code &amp; GST LUT checklist
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-gold" /> 8-digit HSN parity &amp; RoDTEP declaration check
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-gold" /> Incoterms 2020 cost split &amp; LC red flags
                </li>
              </ul>
              <button type="button" onClick={onClose} className="btn-primary w-full h-11">
                Close &amp; Continue Exploring
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-muted leading-relaxed">
                Not ready to book a call yet? Grab our practical 2026 PDF covering licensing,
                HS code checks, RoDTEP declarations, and Incoterms pricing traps.
              </p>
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Patel"
                  className="field-input"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-muted mb-1.5">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="field-input"
                />
              </div>
              <button type="submit" className="btn-primary w-full h-12">
                <Download className="h-4 w-4" /> Get Instant Checklist
              </button>
              <p className="text-[11px] text-faint text-center">
                Zero spam · Unsubscribe anytime · Prepared by senior trade officers
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
