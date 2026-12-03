import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#080F20] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="01."
          title="About Me"
          description="Academic background, career goal, and engineering interests."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-base text-[#CBD5E1] leading-[1.7] max-w-prose"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 divide-y divide-white/10 border-t border-b border-white/10"
          >
            {about.focusAreas.map((area) => (
              <div key={area.title} className="py-5">
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-1.5">
                  {area.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {area.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
