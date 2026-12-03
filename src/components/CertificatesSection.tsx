import { useState } from 'react';
import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type CertificateItem } from '../data/portfolio';
import { CertificateModal } from './CertificateModal';
import { MediaFrame } from './MediaFrame';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

export function CertificatesSection() {
  const { certifications } = PORTFOLIO_DATA;
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="py-16 sm:py-20 lg:py-24 bg-[#080F20] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="05."
          title="Certifications"
          description="Verified course and program certificates."
        />

        {certifications.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <TiltCard className="w-full flex">
                  <article className="group w-full flex flex-col rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:border-[#38BDF8]/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.16)] overflow-hidden transition-all duration-200">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                      aria-label={`View ${cert.title} certificate`}
                    >
                      <div className="relative w-full border-b border-white/10 bg-white">
                        <MediaFrame
                          src={cert.imageSrc}
                          alt={cert.imageAlt}
                          fallbackTitle={cert.title}
                          fit="contain"
                          className="aspect-[4/3] w-full bg-white p-2.5"
                          imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0B1222]/90 backdrop-blur-xs border border-white/15 text-xs font-medium text-[#F8FAFC] shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                          <span>Preview</span>
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#94A3B8] mb-2.5">
                            <Award className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                            <span className="text-[#38BDF8]">{cert.issuer}</span>
                            {cert.date && (
                              <>
                                <span aria-hidden="true" className="text-white/25">
                                  ·
                                </span>
                                <span>{cert.date}</span>
                              </>
                            )}
                          </div>

                          <h3 className="text-lg font-semibold tracking-tight text-[#F8FAFC] leading-snug">
                            {cert.title}
                          </h3>

                          {cert.details && (
                            <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                              {cert.details}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>

                    <div className="px-6 py-3.5 border-t border-white/10 bg-[#080F20]/50 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(cert)}
                        className="text-xs font-medium text-[#CBD5E1] hover:text-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                      >
                        View Full Certificate
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] hover:underline whitespace-nowrap"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#0B1222]/90 p-8 text-center">
            <p className="text-sm font-medium text-[#F8FAFC]">
              No certificate files have been uploaded yet.
            </p>
            <p className="text-xs text-[#94A3B8] mt-1">
              Upload your certificate images or PDFs to display verified cards and full-size previews here.
            </p>
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
