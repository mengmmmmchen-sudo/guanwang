interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  children,
  subtitle,
  dark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2
        className={`font-serif text-3xl leading-tight tracking-tight md:text-4xl lg:text-[2.75rem] ${
          dark ? "text-yuri-text-on-deep" : "text-yuri-text"
        }`}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            dark ? "text-yuri-text-on-deep-muted" : "text-yuri-text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
