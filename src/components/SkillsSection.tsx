import { Code2, Database, Globe, Rocket, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'web-development': Globe,
  database: Database,
  tools: Wrench,
  deployment: Rocket,
};

export function SkillsSection() {
  const { skillGroups } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#080F20] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="03."
          title="Technical Skills"
          description="Programming, web development, databases, developer tools, and deployment platforms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIndex) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: groupIndex * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:border-[#38BDF8]/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.16)] transition-all duration-200 p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg border border-white/10 bg-[#0F172A] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[#F8FAFC]">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg border border-white/10 bg-[#0F172A]/85 text-sm font-medium text-[#E2E8F0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
