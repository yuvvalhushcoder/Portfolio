import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject?: string;
}

const STUDIO_EMAIL = 'hello@yuvval.studio';

export function ContactModal({
  isOpen,
  onClose,
  initialProject = '',
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('3D Modeling & Rendering');
  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const defaultMessage = initialProject
    ? `Hi Yuvval — I loved ${initialProject} and would like to discuss a project together.`
    : '';
  const message = customMessage ?? defaultMessage;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCustomMessage(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#B600A8]" />
                <span>Start a Project</span>
              </div>
              <h3
                id="contact-modal-title"
                className="hero-heading font-black uppercase tracking-tight leading-none text-3xl sm:text-4xl"
              >
                Let’s Collaborate
              </h3>
            </div>

            {submitted ? (
              <div className="py-8 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#B600A8]/20 border border-[#B600A8]/60 flex items-center justify-center">
                  <Check className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-medium uppercase tracking-wide text-white">
                  Inquiry Received
                </h4>
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 max-w-sm leading-relaxed">
                  Thanks {name || 'there'} — your brief for{' '}
                  <span className="text-white font-medium">{service}</span> has
                  been captured. Expect a reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                >
                  Back to Portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:border-[#D7E2EA] focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    Email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:border-[#D7E2EA] focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  Service Focus
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="rounded-2xl border border-[#D7E2EA]/20 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#D7E2EA] focus:outline-none transition-colors"
                  >
                    <option value="3D Modeling & Rendering">
                      01–02 / 3D Modeling & Rendering
                    </option>
                    <option value="Motion Design">03 / Motion Design</option>
                    <option value="Branding">04 / Branding</option>
                    <option value="Web Design">05 / Web Design</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  Project Brief
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Tell me about your timeline, goals, and visual direction..."
                    className="rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:border-[#D7E2EA] focus:outline-none transition-colors resize-none"
                  />
                </label>

                <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 text-xs text-[#D7E2EA]/70 hover:text-white transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{STUDIO_EMAIL}</span>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 text-xs sm:text-sm transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    <span>Send Brief</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
