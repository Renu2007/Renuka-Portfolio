import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type CertificateItem } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="certificate-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020617]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="certificate-modal-panel"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0B1222] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 sm:px-6 bg-[#0B1222]/95 backdrop-blur-md border-b border-white/10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#94A3B8] mb-1">
                  <span className="text-[#38BDF8]">{certificate.issuer}</span>
                  {certificate.date && (
                    <>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span>{certificate.date}</span>
                    </>
                  )}
                </div>
                <h3
                  id="certificate-modal-title"
                  className="text-base sm:text-lg font-semibold text-[#F8FAFC]"
                >
                  {certificate.title}
                </h3>
                {certificate.details && (
                  <p className="text-xs text-[#94A3B8] mt-0.5">{certificate.details}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {certificate.verificationUrl && (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-[#0F172A] hover:border-[#38BDF8] text-xs font-medium text-[#F8FAFC] hover:text-[#38BDF8] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate view"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[#060B18]">
              <MediaFrame
                src={certificate.imageSrc}
                alt={certificate.imageAlt}
                fallbackTitle={certificate.title}
                fit="contain"
                className="w-full rounded-xl border border-white/15 bg-white"
                imgClassName="w-full h-auto max-h-[72vh]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
