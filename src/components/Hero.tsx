import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';
import { RoleRotator } from './RoleRotator';

export function Hero() {
  const { personal, heroSummaryStrip } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-white/10"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(37,99,235,0.06)_45%,transparent_72%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              {/* Unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#94A3B8] mb-5">
                <span className="text-[#38BDF8]">{personal.shortTitle}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{personal.university}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{personal.location}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#F8FAFC] leading-[1.1] text-balance mb-4">
                {personal.heroHeadline}
              </h1>

              <div className="mb-6">
                <RoleRotator />
              </div>

              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl mb-8">
                {personal.heroWelcome}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-medium shadow-[0_0_24px_rgba(37,99,235,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 bg-[#0B1222] hover:border-[#38BDF8]/60 hover:bg-[#0F172A] text-[#F8FAFC] text-sm font-medium hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
              >
                <span>Resume</span>
                <ArrowDownRight className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Three.js AI Neural Network Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative h-72 sm:h-88 lg:h-full min-h-[340px] rounded-2xl border border-white/10 bg-[#0B1222]/60 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.14)_0%,transparent_68%)]"
              />
              <HeroNeuralCanvas />
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {heroSummaryStrip.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-[#94A3B8] tracking-wide">
                {item.label}
              </p>
              <p className="text-base font-semibold text-[#F8FAFC]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
