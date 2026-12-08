type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
};

function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-2.5 text-xs font-mono text-minimal-accent uppercase tracking-[0.14em]">
        <span className="tabular-nums text-minimal-accent/70">{index}</span>
        <span className="text-minimal-border-hover">/</span>
        <span>{label}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-minimal-text mt-2">
        {title}
      </h2>
      <div className="mt-4 h-[2px] w-8 rounded-full bg-minimal-accent/70" />
      {description && (
        <p className="text-sm sm:text-base text-minimal-text-secondary mt-4 max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
