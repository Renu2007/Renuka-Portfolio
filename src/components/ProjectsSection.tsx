import { ArrowUpRight, FolderGit2, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-[#060B18] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="04."
          title="Projects"
          description="Full-stack, task management, and responsive web applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <TiltCard className="w-full flex">
                <article className="group w-full flex flex-col rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:border-[#38BDF8]/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.16)] overflow-hidden transition-all duration-200">
                  <MediaFrame
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="aspect-[4/3] w-full border-b border-white/10"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#38BDF8] mb-2">
                        {project.category}
                      </p>

                      <h3 className="text-xl font-semibold tracking-tight text-[#F8FAFC] mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-0.5 rounded-md border border-white/10 bg-[#0F172A] font-mono text-xs text-[#93C5FD]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-medium shadow-[0_0_16px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] hover:underline whitespace-nowrap"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Site</span>
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#94A3B8] truncate">
                          {project.repositoryLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
