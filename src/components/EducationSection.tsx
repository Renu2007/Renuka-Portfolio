import { GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-[#060B18] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="02."
          title="Education"
          description="Academic enrollment and undergraduate specialization."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:border-[#38BDF8]/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.16)] transition-all duration-200 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#94A3B8]">
                <span className="text-[#38BDF8]">{education.status}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{education.specialization}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F8FAFC] text-balance">
                {education.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#CBD5E1] pt-1">
                <span className="inline-flex items-center gap-2 font-medium text-[#F8FAFC]">
                  <GraduationCap className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{education.institution}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                  <MapPin className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                  <span>{education.city}</span>
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <p className="text-xs font-medium text-[#94A3B8] mb-1">Academic Year</p>
              <p className="text-sm font-semibold text-[#F8FAFC]">{education.status}</p>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl">
              {education.summary}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
