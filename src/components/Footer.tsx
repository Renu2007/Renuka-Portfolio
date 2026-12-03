import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { personal, navigation } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#060B18] py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[#F8FAFC]">
            {personal.name}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {personal.degree} · {personal.university}, {personal.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#CBD5E1]">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#38BDF8] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <a
            href={personal.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={personal.linkedinProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
        </nav>

        <p className="text-xs text-[#94A3B8] tabular-nums">
          © {year} {personal.name}
        </p>
      </div>
    </footer>
  );
}
