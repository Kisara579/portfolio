type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
};

function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="section-heading mb-12">
      <div className="section-heading__eyebrow flex items-center gap-2.5 text-xs font-mono text-minimal-accent-ink uppercase tracking-[0.14em]">
        <span className="section-index tabular-nums text-minimal-accent-ink">{index}</span>
        <span className="text-minimal-border-hover">/</span>
        <span>{label}</span>
      </div>
      <h2 className="section-heading__title font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-minimal-text mt-3">
        {title}
      </h2>
      <div className="section-heading__rule mt-4 h-[2px] w-8 rounded-full bg-minimal-accent/70" />
      {description && (
        <p className="text-sm sm:text-base text-minimal-text-secondary mt-4 max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
