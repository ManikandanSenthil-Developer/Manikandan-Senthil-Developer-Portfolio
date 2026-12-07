interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-2 mb-10 ${className}`}>
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#777777]">
        <span className="font-semibold tracking-widest text-[#3157D5]">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#171717]">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-[#777777] max-w-2xl leading-relaxed pt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
}
