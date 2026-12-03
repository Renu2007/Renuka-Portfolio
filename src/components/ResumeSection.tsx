import { useState } from 'react';
import { Check, Download, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { buildResumePdfBlob } from '../utils/resumePdf';
import { ResumeModal } from './ResumeModal';
import { SectionHeader } from './SectionHeader';

export function ResumeSection() {
  const { personal, education, skillGroups, projects, certifications, resume } = PORTFOLIO_DATA;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleDownloadResume = () => {
    const blob = buildResumePdfBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3500);
  };

  return (
    <section id="resume" className="py-16 sm:py-20 lg:py-24 bg-[#060B18] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="06."
              title="Resume"
              description={resume.note}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-medium shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
            >
              {downloadedNotice ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-[#0B1222]/90 hover:border-[#38BDF8]/50 text-[#F8FAFC] text-sm font-medium hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
            >
              <Eye className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>
        </div>

        {/* Clean ATS-Friendly Single-Page Resume Document Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl rounded-2xl border border-white/15 bg-white p-6 sm:p-10 lg:p-12 space-y-6 text-[#0F172A] shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
        >
          {/* 1. Name and Contact Line */}
          <div className="pb-5 border-b border-[#CBD5E1] space-y-1.5">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              {personal.name}
            </h3>
            <p className="text-sm text-[#475569]">
              {personal.location} · Email: <span className="font-mono text-xs">{personal.emailPlaceholder}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#475569]">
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
              <span aria-hidden="true" className="text-[#CBD5E1]">
                |
              </span>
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

          {/* 2. Career Objective */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Career Objective
            </h4>
            <p className="text-sm text-[#334155] leading-relaxed pt-1">
              {personal.careerGoal}
            </p>
          </div>

          {/* 3. Professional Profile */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Professional Profile
            </h4>
            <p className="text-sm text-[#334155] leading-relaxed pt-1">
              {personal.professionalProfile}
            </p>
          </div>

          {/* 4. Education */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Education
            </h4>
            <div className="space-y-1 pt-1">
              <p className="text-sm sm:text-base font-semibold text-[#0F172A]">
                {education.degreeResume}
              </p>
              <p className="text-sm text-[#334155]">
                {education.institution}, {education.city} · {education.status}
              </p>
            </div>
          </div>

          {/* 5. Technical Skills */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Technical Skills
            </h4>
            <div className="space-y-1.5 pt-1 text-sm text-[#334155]">
              {skillGroups.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-[#0F172A]">{group.category}: </span>
                  <span>{group.items.join(', ')}</span>
                </p>
              ))}
            </div>
          </div>

          {/* 6. Projects */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Projects
            </h4>
            <div className="space-y-3.5 pt-1">
              {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                    <span className="font-semibold text-[#0F172A]">{project.title}</span>
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      —
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#2563EB] hover:underline break-all"
                    >
                      {project.githubUrl}
                    </a>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Certifications */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Certifications
            </h4>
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

          {/* 8. Professional Links */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
              Professional Links
            </h4>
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
        </motion.div>
      </div>

      <ResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDownload={handleDownloadResume}
      />
    </section>
  );
}
