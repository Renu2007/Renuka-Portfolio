import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ isOpen, onClose, onDownload }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const { personal, education, skillGroups, projects, certifications } = PORTFOLIO_DATA;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020617]/80 backdrop-blur-sm print:static print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="resume-modal-panel"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0B1222] shadow-[0_24px_64px_rgba(0,0,0,0.65)] print:max-h-none print:border-0 print:shadow-none print:bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#0B1222]/95 backdrop-blur-md border-b border-white/10 print:hidden">
              <div>
                <h3 id="resume-modal-title" className="text-lg font-semibold text-[#F8FAFC]">
                  Renuka M. — One-Page A4 Resume
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  ATS-friendly format synchronized with Renuka_M_Resume.pdf
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-[#0F172A] hover:border-[#38BDF8] text-xs font-medium text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ATS-Friendly One-Page A4 Resume Sheet */}
            <div className="p-4 sm:p-6 bg-[#060B18] print:p-0 print:bg-white">
              <div className="rounded-xl bg-white p-6 sm:p-10 space-y-6 text-[#0F172A] print:rounded-none print:p-6">
                <div className="pb-4 border-b border-[#CBD5E1] space-y-1.5">
                  <h4 className="text-2xl font-bold tracking-tight">{personal.name}</h4>
                  <p className="text-xs sm:text-sm text-[#475569]">
                    {personal.location} · Email: <span className="font-mono text-xs">{personal.emailPlaceholder}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475569]">
                    <span>
                      GitHub:{' '}
                      <a
                        href={personal.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline font-medium"
                      >
                        {personal.githubProfileUrl}
                      </a>
                    </span>
                    <span aria-hidden="true">|</span>
                    <span>
                      LinkedIn:{' '}
                      <a
                        href={personal.linkedinProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline font-medium break-all"
                      >
                        {personal.linkedinProfileUrl}
                      </a>
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Career Objective
                  </h5>
                  <p className="text-sm text-[#334155] leading-relaxed pt-1">{personal.careerGoal}</p>
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Professional Profile
                  </h5>
                  <p className="text-sm text-[#334155] leading-relaxed pt-1">
                    {personal.professionalProfile}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Education
                  </h5>
                  <p className="text-sm font-semibold pt-1">{education.degreeResume}</p>
                  <p className="text-sm text-[#334155]">
                    {education.institution}, {education.city} · {education.status}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Technical Skills
                  </h5>
                  <div className="space-y-1 pt-1 text-sm text-[#334155]">
                    {skillGroups.map((group) => (
                      <p key={group.id}>
                        <span className="font-semibold text-[#0F172A]">{group.category}: </span>
                        <span>{group.items.join(', ')}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Projects
                  </h5>
                  <div className="space-y-3 pt-1">
                    {projects.map((proj) => (
                      <div key={proj.id} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                          <span className="font-semibold">{proj.title}</span>
                          <span aria-hidden="true" className="text-[#94A3B8]">
                            —
                          </span>
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-[#2563EB] hover:underline break-all"
                          >
                            {proj.githubUrl}
                          </a>
                        </div>
                        <p className="text-sm text-[#334155] leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Certifications
                  </h5>
                  {certifications.length > 0 ? (
                    <ul className="space-y-1.5 pt-1 text-sm text-[#0F172A]">
                      {certifications.map((cert) => (
                        <li key={cert.id}>
                          {cert.issuer} – {cert.title}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#64748B] pt-1">
                      Certificate files pending upload.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
                    Professional Links
                  </h5>
                  <div className="space-y-1 pt-1 text-sm text-[#334155]">
                    <p>
                      <span className="font-semibold text-[#0F172A]">GitHub: </span>
                      <a
                        href={personal.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline break-all"
                      >
                        {personal.githubProfileUrl}
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-[#0F172A]">LinkedIn: </span>
                      <a
                        href={personal.linkedinProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline break-all"
                      >
                        {personal.linkedinProfileUrl}
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-[#0F172A]">Portfolio: </span>
                      <a
                        href={personal.livePortfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline break-all"
                      >
                        {personal.livePortfolioUrl}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
