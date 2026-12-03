interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] tabular-nums">
          {index}
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8FAFC] text-balance">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-base text-[#94A3B8] max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
